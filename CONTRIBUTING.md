# Contributing to the Bin to Better website

Thanks for helping. This repository is the website for [Bin to Better](https://bintobetter.org). It is maintained with [Free For Charity](https://freeforcharity.org), which hosts the repository.

By taking part you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Ways to contribute

- **Report a problem or suggest an improvement:** open an [issue](https://github.com/FreeForCharity/FFC-EX-bintobetter.org/issues/new/choose) using one of the templates.
- **Review the live site:** the "Reviewer Onboarding - Fresh Review" issue template walks through a fresh review of https://bintobetter.org. It's a good first contribution if you're new.
- **Change content** (team, events, FAQs, partners, photos): almost all of it lives in `content/` (see the table below).
- **Change code:** read on.

## Setup

Prerequisites:

- Node.js 24 (what CI uses)
- pnpm 10. The exact version is pinned in `package.json` (`packageManager`), so `corepack enable` installs it for you.
- Git

```bash
git clone https://github.com/FreeForCharity/FFC-EX-bintobetter.org.git
cd FFC-EX-bintobetter.org
pnpm install
pnpm dev            # http://localhost:3000
```

If you don't have write access, fork the repository first and clone your fork.

`pnpm-workspace.yaml` sets a 7-day `minimumReleaseAge`, so pnpm will refuse to resolve a package version published less than a week ago. That is intentional supply-chain hardening, not a bug.

## Where things live

| Path | What it holds |
|---|---|
| `app/` | One folder per route (`page.tsx`), plus `layout.tsx`, `sitemap.ts`, `robots.ts`, `globals.css` |
| `components/` | `layout/` (Nav, Footer), `motion/` (animation wrappers), `ui/` (shared UI), `seo/` (JSON-LD) |
| `content/` | All copy and data as typed TypeScript. Most content edits happen here |
| `public/` | Images and static files, served from the site root |
| `__tests__/` | Test suite |
| `scripts/` | Image tooling (`pnpm og`, `pnpm optimize:images`) |

## Making a change

1. Branch from an up-to-date `main`, named `<type>/<short-description>`, for example `fix/nav-focus-ring` or `content/spring-events`.
2. Make one focused change per pull request.
3. Run the checks:

   ```bash
   pnpm lint
   pnpm test
   pnpm exec tsc --noEmit -p .
   pnpm build          # needed for route, metadata, config or public/ changes
   ```

4. For visual changes, look at the result in `pnpm dev` (or `pnpm build && pnpm preview`) at desktop and mobile widths, with keyboard navigation and with reduced motion turned on.
5. Commit and open a pull request against `main`. The PR template has the checklist.

### What the tests protect

The suite in `__tests__/` is small, but some tests guard rules that matter beyond code:

- **`legal.test.tsx`:** the privacy policy says the site sets no cookies and loads no analytics. The test fails if a tracker, pixel, `<iframe>`, `document.cookie`, `localStorage` or `sessionStorage` appears in `app/`, `components/`, `content/`, `lib/` or `public/`. It also fails if a sponsoring entity's name or a tax ID appears in the page layer. If you have a real reason to add one of these, the policy text has to change in the same PR.
- **`seo.test.ts`:** every page needs exactly one `<h1>`, its own canonical and social card (use `pageMetadata()` from `content/site.ts`), a title of 70 characters or fewer, and a unique description of 50 to 200 characters. It must also appear in `app/sitemap.ts`. When you add a page, add it to the `PAGES` map at the top of that test too.

Update a test only when your change intentionally changes the behaviour it checks, and say so in the PR.

### Conventions

- Route folders are kebab-case (`officers-and-team`); the folder name becomes the URL. Component files are PascalCase.
- Copy belongs in `content/`, not in JSX.
- Images go in `public/` as WebP where possible, sized for how they're displayed. `pnpm optimize:images` re-encodes large photos. Reference them by root-relative path (`"/members/Jane Doe.webp"`).
- Comments explain *why* something is the way it is. Don't add comments that restate the code.
- Don't state facts about the organization (dates, numbers, names, awards, partners) that didn't come from the organization.

## Commit messages and PR titles

Use a conventional prefix, imperative mood, lowercase after the colon:

```
fix: keep the mobile menu out of the tab order when closed
content: add the spring cleanup to the impact timeline
docs: explain how to add a team member
```

Common prefixes here: `feat`, `fix`, `content`, `design`, `a11y`, `seo`, `perf`, `docs`, `test`, `refactor`, `chore`, `ci`. Use the same format for the PR title.

## Review and merge

- `main` is protected. Every change goes through a pull request.
- The **Test and Build** check (lint, test, build, repository hygiene) must pass. CodeQL scanning and an automated Copilot review also run on PRs.
- Resolve review threads before merging. Maintainers merge PRs through the merge queue.
- `@clarkemoyer` is requested automatically as code owner.
- Every merge to `main` deploys to https://bintobetter.org. The build and deploy steps are defined in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

## Getting help

- Questions about the code: open an issue, or ask on your pull request.
- Security problems: follow [SECURITY.md](./SECURITY.md) and don't open a public issue.
- Anything about the organization itself: outreach@bintobetter.org

Contributors are listed in [CONTRIBUTORS.md](./CONTRIBUTORS.md).
