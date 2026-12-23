# Security Policy

This covers the Bin to Better website (https://bintobetter.org) and this repository.

## Reporting a vulnerability

**Do not open a public issue.** Report privately in one of these ways:

- **Preferred:** [GitHub private vulnerability reporting](https://github.com/FreeForCharity/FFC-EX-bintobetter.org/security/advisories/new) for this repository
- **Alternative:** email clarkemoyer@freeforcharity.org with the subject line "Security Vulnerability Report"

Please include a description, steps to reproduce, the affected page or file, the potential impact, and a suggested fix if you have one.

### Response timeline

- **Initial response:** within 48 hours
- **Assessment:** within 5 business days
- **Fix:** depends on severity. Critical within 7 days, high within 14 days, medium within 30 days, low on a best-effort basis.
- **Public disclosure:** after the fix is deployed

### Supported versions

Only the live site, deployed from the latest `main`, is supported. There are no maintained release branches.

### Security contact

**Primary contact:** Clarke Moyer, Founder, Free For Charity
**Email:** clarkemoyer@freeforcharity.org
**Phone:** 520-222-8104 (text preferred)

## What's in scope

The site is a static export served by GitHub Pages. There is no server-side code, no database, no user accounts, and no forms that submit to this site. Sign-ups and donations happen on external services the site links to (see [EXTERNAL_DEPENDENCIES.md](./EXTERNAL_DEPENDENCIES.md)). Their vulnerabilities belong with those providers.

Things worth reporting here include:

- Script injection or content that could be altered through anything in this repository
- A link on the site that points somewhere malicious or has been hijacked, such as an expired short link
- Third-party code, trackers or embeds appearing on the site, which the privacy policy says it doesn't have
- Leaked secrets or credentials in the repository or its history
- Weaknesses in the GitHub Actions workflows, such as untrusted input reaching a `run:` step or over-broad permissions
- Vulnerable dependencies that are actually bundled into the site

## How the repository is protected

### Branch rules on `main`

Two rulesets apply: the repository's **Protect Main** and the organization's **FFC Branch Protection - Default Branch**. Together they:

- block deletion of `main` and force pushes to it
- require a pull request for every change, with review threads resolved
- require the **Test and Build** status check (lint, tests, build, repository hygiene) to pass
- route merges through a merge queue
- run an automatic Copilot code review on every pull request
- require code scanning (CodeQL) results, blocking on high-severity security alerts or errors

A separate organization ruleset prevents the repository from being deleted, transferred or renamed outside the `FFC-IN`/`FFC-EX` naming scheme.

### Automated checks

| Check | Workflow | When |
|---|---|---|
| Lint, tests, build, hygiene scan (oversized files, invalid JSON/YAML, merge-conflict markers) | `test-and-build.yml`, `ci.yml` | Every PR and push to `main` |
| CodeQL for JavaScript/TypeScript and GitHub Actions | `codeql.yml` | Every PR, push to `main`, and weekly |
| `pnpm audit` of production dependencies (high and critical) | `security-audit.yml` | Daily, and on PRs that change dependencies |
| Dependabot version updates (npm and GitHub Actions) | `.github/dependabot.yml` | Weekly |
| Live-site smoke test: HTTPS, CNAME, every sitemap URL, cookies/trackers on first load | `post-deploy-smoke.yml` | After every deploy, and daily |

### Supply chain

- `pnpm-lock.yaml` is committed, and CI installs with `--frozen-lockfile`.
- `pnpm-workspace.yaml` sets `minimumReleaseAge` to 7 days. pnpm won't resolve a package version published less than a week ago, which keeps freshly compromised releases out of the lockfile.
- pnpm 10 blocks dependency lifecycle (install) scripts by default.
- `package.json` pins overrides for known-vulnerable transitive versions (`pnpm.overrides`).

### On the site itself

- No third-party scripts, analytics, cookies, browser storage or iframes. `__tests__/legal.test.tsx` fails the build if any appear in the source, and the smoke test checks the live page.
- External links open with `rel="noopener noreferrer"`.
- HTTPS is enforced on the custom domain.
- GitHub Pages doesn't allow custom response headers, so there is no Content-Security-Policy header. The no-third-party-code rule above is the main defence.

## For contributors

- Never commit secrets. `.env*` files are git-ignored. The site needs no secrets to build.
- Run `pnpm lint`, `pnpm test` and `pnpm build` before opening a PR.
- To check dependencies locally, run `pnpm audit:high` (what CI runs) or `pnpm audit` for everything.
- Don't add a dependency or a third-party service without saying why in the PR. Anything that runs in the visitor's browser needs a privacy policy update too.
