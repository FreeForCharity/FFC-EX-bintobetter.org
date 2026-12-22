# Bin to Better

The website for **Bin to Better**, a student-led initiative that keeps tennis balls, electronics, and plastics out of landfills by getting them to schools, shelters, and community organizations that can still use them.

- **Live site:** [https://bintobetter.org](https://bintobetter.org)
- **Contact:** outreach@bintobetter.org

The site is a Next.js App Router project exported as static files and served by GitHub Pages.

## Manage this site

The "Manage this site" link in the website footer points here. Anyone on the charity's team who
wants to change the website starts with this section.

### Site owners: the charity's staff and board

You decide what the site says. You do not need to know any code. You describe a change in plain
English to an AI assistant, check the preview, and approve it.

1. **Get access.** Create a free GitHub account with two-factor sign-in turned on, then ask FFC
   to add you to this repository. Then
   [accept the repository invitation](https://ffcadmin.org/site-owner/accept-invitation/).
2. **Set up your AI assistant once.** Follow
   [Edit your charity's website](https://ffcadmin.org/site-owner/). It covers the one-time AI assistant and GitHub
   setup. When it asks which repository to use, give it `FreeForCharity/FFC-EX-bintobetter.org`.
3. **Take the training.** [Site owner training](https://ffcadmin.org/site-owner/training/) covers making a first edit,
   previewing it and publishing it safely.
4. **Look up common changes.** The [common edits cookbook](https://ffcadmin.org/site-owner/common-edits/) shows how to update
   contact details, add an event, or swap a photo.

The optional FFC helper skills give your assistant FFC's rules and steps:

- Claude: <https://github.com/FreeForCharity/FFC-IN-Claude-Plugins>
- Gemini: <https://github.com/FreeForCharity/FFC-IN-Gemini-Gems/releases/download/latest/free-for-charity-helper.zip>

### Site managers: volunteers who make larger changes

You work in this repository directly, with an AI coding assistant or by hand.

- [Web developer training](https://ffcadmin.org/training/web-developer/)
- [Developer environment setup](https://ffcadmin.org/developer-environment-setup/), with separate guides for each AI coding
  tool
- [All FFC guides](https://ffcadmin.org/guides/)

### Getting help

The help section of [Edit your charity's website](https://ffcadmin.org/site-owner/) explains how to reach FFC,
including by text message. Please don't post personal details in GitHub issues; this repository
is public.

## Getting started

You need Node.js (CI uses Node 24) and pnpm 10. The exact pnpm version is pinned in `package.json` (`packageManager`), so `corepack enable` will pick it up.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Development server with hot reload |
| `pnpm build` | Static export to `out/` (this is exactly what gets deployed) |
| `pnpm preview` | Serve `out/` locally to check a production build |
| `pnpm test` | Run the test suite once (vitest + Testing Library) |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm lint` | ESLint (`eslint-config-next`) |
| `pnpm og` | Regenerate the 1200x630 social cards in `public/og/` from site photos (`scripts/generate-og-images.mjs`) |
| `pnpm optimize:images` | Re-encode oversized images in `public/` to WebP at display size, in place (`scripts/optimize-images.mjs`); update the paths in `content/` in the same commit |
| `pnpm audit:high` | Fail on high/critical advisories in production dependencies |

Before opening a pull request, run `pnpm lint`, `pnpm test`, and `pnpm build`. CI runs the same three on every PR.

## Technology stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) with `output: "export"`
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation:** [Motion](https://motion.dev/) (the `motion` package)
- **Testing:** [Vitest](https://vitest.dev/) with [Testing Library](https://testing-library.com/) in jsdom
- **Package manager:** [pnpm](https://pnpm.io/) 10
- **Hosting:** GitHub Pages

## Project layout

```
app/          One folder per route (page.tsx), plus layout.tsx, sitemap.ts, robots.ts, not-found.tsx, globals.css
components/
  layout/     Nav and Footer, rendered on every page
  motion/     Scroll and hover animation wrappers built on motion
  seo/        JsonLd (structured data)
  ui/         Buttons, cards, sections, email/Discord actions, form gate, etc.
content/      All site copy and data as typed TypeScript (team, events, FAQs, partners, nav, legal text, site config)
lib/          Small shared helpers
public/       Images and static files, copied to the site root as-is; also CNAME and redirect stubs
scripts/      Image tooling (og, optimize:images) and a CI helper
__tests__/    Test suite, including SEO and legal/compliance checks
```

Most copy changes only touch `content/`. For example, the team roster is in `content/team.ts` and the impact timeline in `content/events.ts`.

Images are referenced by plain root-relative paths such as `"/members/Jane Doe.webp"`, which map to files under `public/`. There is no path helper.

The `@/` import alias points at the repo root (`@/content/site`, `@/components/ui/Button`).

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: install, `pnpm build`, add `.nojekyll`, and deploy `out/` to GitHub Pages. A follow-up workflow (`post-deploy-smoke.yml`) then checks the live site: HTTPS status, every URL in the sitemap, and a browser check of the page. A failed deploy opens an `incident` issue automatically.

- **Production:** https://bintobetter.org, the custom domain set by `public/CNAME`. Don't delete that file; the smoke test fails if it stops matching the Pages setting.
- **`github.io` URL:** https://freeforcharity.github.io/FFC-EX-bintobetter.org/ redirects to the custom domain while the custom domain is configured. It is not a separate copy of the site.

The production build uses no base path. `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH` for a project-page build, and `content/site.ts` uses the same variable for canonical and sitemap URLs. Image paths in `content/` are root-relative, so a base-path build would also need those prefixed.

`NEXT_PUBLIC_SITE_URL` overrides the origin used for canonical URLs, the sitemap, and robots. It defaults to `https://bintobetter.org`. Any other origin is treated as a test deployment and marked `noindex`.

## Project governance and policies

- [LICENSE](./LICENSE): Apache 2.0
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md): community standards (Contributor Covenant 2.1)
- [CONTRIBUTING.md](./CONTRIBUTING.md): how to contribute
- [GOVERNANCE.md](./GOVERNANCE.md): decision-making
- [MAINTAINERS.md](./MAINTAINERS.md): maintainers and roles
- [CONTRIBUTORS.md](./CONTRIBUTORS.md): contributors
- [SECURITY.md](./SECURITY.md): reporting vulnerabilities
- [THREAT-MODEL.md](./THREAT-MODEL.md): security threat analysis
- [SUPPORT.md](./SUPPORT.md): getting help
- [EXTERNAL_DEPENDENCIES.md](./EXTERNAL_DEPENDENCIES.md): third-party services
- [ADOPTERS.md](./ADOPTERS.md): organizations using the Free For Charity template
- [CITATION.cff](./CITATION.cff): citation metadata
- [CHANGELOG.md](./CHANGELOG.md): release notes

## License

Apache License 2.0. See [LICENSE](./LICENSE).

## History

This repository started from a Free For Charity static HTML template and was rebuilt as a Next.js application in February 2026. The site was replaced again with the current Bin to Better redesign in August 2026.
