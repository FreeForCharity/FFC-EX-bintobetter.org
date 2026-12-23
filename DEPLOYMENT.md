# Deployment

The site is a static export of a Next.js app, served by GitHub Pages at **https://bintobetter.org**. Every push to `main` deploys automatically. There is no manual deploy step and no server.

| | |
|---|---|
| Production | https://bintobetter.org (custom domain, HTTPS enforced) |
| `github.io` URL | https://freeforcharity.github.io/FFC-EX-bintobetter.org/ redirects to the custom domain |
| Pages source | GitHub Actions (not a `gh-pages` branch) |
| Custom domain file | `public/CNAME`, copied into the build output |

## How a change reaches production

1. **Pull request.** The required **Test and Build** check (`test-and-build.yml`) runs `pnpm lint`, `pnpm test`, `pnpm build` and a repository hygiene scan. `ci.yml` runs lint, test and build as well, and `codeql.yml` scans the code. PRs that touch `package.json`, `pnpm-lock.yaml` or `pnpm-workspace.yaml` also run `security-audit.yml` (`pnpm audit:high`).
2. **Merge to `main`.** `deploy.yml` ("Deploy to GitHub Pages") runs:
   1. `pnpm install --frozen-lockfile` on Node 24
   2. `pnpm run build`, which writes the static site to `out/` (`output: "export"` in `next.config.ts`)
   3. `touch out/.nojekyll`, so Pages serves the `_next/` folder instead of hiding it as a Jekyll file
   4. Uploads `out/` and deploys it with `actions/deploy-pages`
   5. A quick smoke check: GETs the deployed URL until it responds, for up to 3 minutes
3. **If the deploy job fails**, the `notify-failure` job opens an issue titled "Production deployment failed (main)", labelled `incident` and `deployment`. If one is already open, it comments on that issue instead.
4. **Post-deploy smoke test.** When the deploy workflow succeeds, `post-deploy-smoke.yml` runs against the live site. See below.

Deploys share the `pages` concurrency group with `cancel-in-progress: false`, so a running deploy is never cancelled midway. That is not a queue, though: the group holds one running and one pending run, and a newer run replaces the pending one. If several merges land close together, the running deploy finishes and then only the latest pending run deploys; intermediate merges may never deploy on their own, but the final state of `main` always does.

## Post-deploy smoke test

`post-deploy-smoke.yml` runs after every successful deploy, daily at 05:17 UTC as an uptime check, and on demand from the Actions tab. A manual run can be pointed at a different URL. It:

- Reads the custom domain from the GitHub Pages API and **fails if `public/CNAME` doesn't match it**. This is a configuration drift check only. With this Actions-based Pages deployment, the served hostname is the custom domain set in **Settings → Pages** (the Pages API); the `CNAME` file in the artifact does not configure that binding. Nor does it set the origin the build writes into canonical, Open Graph and sitemap URLs, which comes from `NEXT_PUBLIC_SITE_URL` or `PRODUCTION_URL` in `content/site.ts`.
- Probes the site over HTTPS for up to 20 minutes, which allows for certificate provisioning.
- Fails if the page still carries the Free For Charity template's default title.
- Fetches `sitemap.xml` and checks that every listed URL returns 200.
- Opens the page in headless Chromium. It takes full-page and viewport screenshots, uploaded as the `smoke-visual-<run>` artifact. It then checks:
  - the footer links to `/privacy-policy` and `/terms-of-service`
  - no cookies, web storage or third-party trackers are used on first load without a consent UI. This site uses none, so no banner is needed.
  - a donation link is present and reachable. `scripts/classify-donation-response.cjs` treats a provider's bot challenge as "unverified" rather than as a failure.
- On failure, opens a single issue labelled `smoke-failure` and `priority: high`. It closes that issue automatically when a later run passes.

The checks can be tuned with repository variables (`SMOKE_EXPECTED_TITLE`, `SMOKE_REQUIRED_FOOTER_LINKS`, `SMOKE_DONATION_SCOPE` and others, documented in the workflow). None are set for this repo, so the defaults above apply.

## Build-time environment variables

None are set in `deploy.yml`, so production uses the defaults.

| Variable | Default | Effect |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://bintobetter.org` | Origin for canonical URLs, Open Graph URLs, the sitemap and robots.txt (`content/site.ts`). Any other value marks the build as a test deployment: robots.txt disallows crawling and every page gets `noindex`. |
| `NEXT_PUBLIC_BASE_PATH` | empty | Path prefix for serving from a subfolder, used by `basePath` in `next.config.ts` and by `absoluteUrl` / `canonicalFor`. Image paths in `content/` are plain root-relative strings and are **not** prefixed, so a subfolder build also needs those updated. Production doesn't use it. |

## Checking a production build locally

```bash
pnpm build
pnpm preview      # serves out/ with `serve`
```

To see what a test deployment produces:

```bash
NEXT_PUBLIC_SITE_URL=https://example.test pnpm build
# out/robots.txt now disallows everything and pages carry noindex
```

## Custom domain

- `public/CNAME` contains `bintobetter.org`. Committing a different value does not move the site; it only makes the smoke test fail on the mismatch. Keep it equal to the Pages custom domain.
- Changing the production domain means changing three things together: the custom domain in Settings → Pages (this is what actually moves the site), `public/CNAME` (so the drift check passes), and `PRODUCTION_URL` in `content/site.ts`. Updating only the first two leaves canonical and sitemap URLs pointing at the old domain.
- The domain binding and HTTPS are set under **Settings → Pages**. DNS for `bintobetter.org` is managed outside this repository.
- `trailingSlash: true` makes every route an `index.html` in its own folder (`/partners/` → `out/partners/index.html`). That is what Pages expects.
- Old URLs are kept alive by redirect stubs in `public/`: `/workshop/` → `/tech-to-treasure/`, `/privacy/` → `/privacy-policy/`, `/mailing-list/` → `/get-involved/#ways`. Pages can't do server redirects, so these are meta-refresh pages.

## Rolling back

`main` doesn't allow force pushes, so roll back by reverting:

```bash
git revert <bad-commit-sha>        # or: git revert -m 1 <merge-commit-sha>
```

Open a PR with the revert. Merging it redeploys the previous state. **Run workflow** on "Deploy to GitHub Pages" (`workflow_dispatch`) rebuilds the branch or tag you select in the dialog. The workflow does not force `main`, so select `main` explicitly when retrying a production deploy. Use it to retry a deploy that failed for a transient reason, not to roll back.

## Troubleshooting

| Symptom | Where to look |
|---|---|
| Deploy failed | The open `incident` issue links to the run; start from the step that failed. `deploy.yml` itself runs no lint or tests (those are separate PR checks), so a failure is in install, build, artifact upload, the Pages publish, or the post-deploy URL check. If it failed at publish or the URL check, the new site may already be live. Reproduce a build failure locally with `pnpm build`. |
| Smoke failed on CNAME mismatch | Compare `public/CNAME` with Settings → Pages → Custom domain. |
| Smoke failed on a sitemap route | A route in `app/sitemap.ts` doesn't exist in `out/`, or the page was removed without updating the sitemap. `__tests__/seo.test.ts` normally catches this first. |
| Page loads but images are missing | Check that the path in `content/` matches the file name in `public/` exactly, including case and spaces. Linux hosting is case-sensitive even if your machine isn't. |
| Change merged but not visible | Check that the deploy run finished, then hard-refresh. Pages' CDN can serve the old copy for a few minutes. |
