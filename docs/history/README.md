# Historical documents

**These are records, not instructions.** Nothing in this folder describes how the site works today. Several files give steps that would break the current site if followed, such as moving `CNAME`, editing `html-site/`, or adding analytics.

For current documentation, start at the [README](../../README.md) and [CONTRIBUTING.md](../../CONTRIBUTING.md). For how the site is built and deployed today, the source of truth is [`.github/workflows/deploy.yml`](../../.github/workflows/deploy.yml); the root `DEPLOYMENT.md` still describes the old `html-site/` setup and should not be followed until it is rewritten.

They are kept because they explain past decisions and incidents. They were moved out of the repository root, where they were easy to mistake for live guidance. Their content is unchanged apart from links to root files, which now point two levels up.

## Context

- **December 2025:** the repository was created from a Free For Charity template. The template's Next.js app had been converted to a static HTML site in `html-site/`.
- **January 2026:** the HTML site was rebuilt for Bin to Better, and GitHub Pages and the custom domain were set up and debugged.
- **February 2026:** the site was migrated back to Next.js (App Router, static export). `html-site/` and the Playwright tests were removed.
- **August 2026:** the site was replaced with the current redesign.

## Index

### Inherited from the template (added in the initial commit, December 2025)

These describe the Free For Charity template or other Free For Charity sites, not Bin to Better.

| File | What it records |
|---|---|
| [HTML_CONVERSION_ASSESSMENT.md](./HTML_CONVERSION_ASSESSMENT.md) | Assessment of the template's React to HTML conversion |
| [HTML_CONVERSION_SUMMARY.md](./HTML_CONVERSION_SUMMARY.md) | Summary of that conversion and the `html-site/` structure |
| [HTML_CONVERSION_VERIFICATION.md](./HTML_CONVERSION_VERIFICATION.md) | Line-by-line verification of the conversion |
| [MOBILE_RESPONSIVE_ANALYSIS.md](./MOBILE_RESPONSIVE_ANALYSIS.md) | Breakpoint differences between two FFC test sites |
| [RESPONSIVE_DIFFERENCES_SUMMARY.md](./RESPONSIVE_DIFFERENCES_SUMMARY.md) | Quick reference for the same |
| [COOKIE_IMPLEMENTATION.md](./COOKIE_IMPLEMENTATION.md) | The template's cookie banner with Clarity, GA and Meta Pixel loading. This site has none of these. |
| [COOKIE_COMPARISON.md](./COOKIE_COMPARISON.md) | Before and after of that cookie banner |
| [FACEBOOK_EVENTS_REQUIREMENTS.md](./FACEBOOK_EVENTS_REQUIREMENTS.md) | Requirements for a Facebook events widget on the FFC homepage. Never built here. |
| [FACEBOOK_EVENTS_SETUP.md](./FACEBOOK_EVENTS_SETUP.md) | Setup guide for the same |
| [FACEBOOK_EVENTS_SUMMARY.md](./FACEBOOK_EVENTS_SUMMARY.md) | Executive summary for the same |
| [MICROSOFT_FORM_SETUP.md](./MICROSOFT_FORM_SETUP.md) | A Microsoft Forms application button (`ApplicationFormButton.tsx`) that doesn't exist in this repo |
| [CLOUDFLARE_SETUP.md](./CLOUDFLARE_SETUP.md) | Cloudflare caching guide written for `ffcworkingsite1.org` |
| [COMMUNITY_HEALTH_FILES.md](./COMMUNITY_HEALTH_FILES.md) | Overview of the template's community health files |

### Bin to Better static HTML era (January 2026)

| File | What it records |
|---|---|
| [GITHUB_PAGES_FIX.md](./GITHUB_PAGES_FIX.md) | Pages served the README because of a root `CNAME` (fixed in #10) |
| [ROOT_CNAME_FIX.md](./ROOT_CNAME_FIX.md) | The same problem recurring after GitHub auto-created a root `CNAME` |
| [TROUBLESHOOTING_404.md](./TROUBLESHOOTING_404.md) | 404 and README-served troubleshooting for the `html-site/` deployment |
| [GITHUB_PAGES_SETUP.md](./GITHUB_PAGES_SETUP.md) | First-time Pages setup for `html-site/` |
| [PR_SUMMARY.md](./PR_SUMMARY.md) | Write-up of the PR that added the two documents above |
| [PDF_TO_SITE_MIGRATION_STEPS.md](./PDF_TO_SITE_MIGRATION_STEPS.md) | How the HTML site was rebuilt from the Bin to Better content outline PDF (#18) |

Since the Next.js migration, `CNAME` lives in `public/CNAME` and must stay there. The deploy and smoke workflows depend on it (see [`deploy.yml`](../../.github/workflows/deploy.yml) and [`post-deploy-smoke.yml`](../../.github/workflows/post-deploy-smoke.yml)).
