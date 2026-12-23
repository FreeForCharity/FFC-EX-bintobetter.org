# External dependencies and third-party services

This lists every outside service the Bin to Better website links to or depends on, as of the current `main`. Update it in the same PR whenever you add or remove one.

## The short version

**A page view makes no third-party requests.** The site is static HTML, CSS, JavaScript, fonts and images, all served from `bintobetter.org`. It sets no cookies, uses no browser storage, and loads no analytics, pixels, embeds or iframes. The privacy policy (`content/legal.ts`) promises this. `__tests__/legal.test.tsx` fails the build if a tracker or iframe appears in the source, and the post-deploy smoke test checks the live page for cookies, storage and third-party requests.

Everything else below is either a **link** the visitor chooses to follow, or a service used to **build and host** the site.

## Hosting and delivery

| Service | Used for | Where configured |
|---|---|---|
| GitHub Pages | Serves the static export at `bintobetter.org` with HTTPS | `.github/workflows/deploy.yml`, `public/CNAME`, Settings → Pages |
| GitHub Actions | Lint, test, build, deploy, smoke tests, CodeQL, dependency audit | `.github/workflows/` |
| DNS for `bintobetter.org` | Points the domain at GitHub Pages | Managed outside this repository |

## Outbound links

These open the other service in a new tab. That service's own cookies and privacy policy apply once the visitor arrives. The cookie section of the privacy policy says so and names them.

| Service | What for | Where in the code |
|---|---|---|
| **PledgeIt** (`charity.pledgeit.org`) | Donations | `content/donate.ts` (`donateHref`) |
| **Google Forms** (`forms.gle`) | Mailing list sign-up, chapter application, officer application | `app/get-involved/page.tsx`, `app/chapter/page.tsx`, `app/officers-and-team/page.tsx` |
| **Discord** (via `tinyurl.com/b2bdisc`) | Community server invite | `app/get-involved/page.tsx`, `app/eco-filament/page.tsx`, `app/tech-to-treasure/page.tsx` |
| **TinyURL** (`tinyurl.com/tennisregis`) | Short link to the tennis lessons registration form | `content/donate.ts` (`tennis.href`) |
| **Google Photos** (`photos.app.goo.gl`) | Shared photo albums | `app/bounce-back/page.tsx` (three albums), `app/tech-to-treasure/page.tsx` (`WORKSHOP_ALBUM`) |
| **GitHub** | Bootcamp final-projects repository | `app/tech-to-treasure/page.tsx` |
| **Instagram** | Organization profile | `content/site.ts` (`site.instagram`), shown in the footer |
| **LinkedIn** | Organization page | `content/site.ts` (`site.linkedin`), shown in the footer |
| **Email** (`mailto:outreach@bintobetter.org`) | Contact. Opens the visitor's own mail app | `content/site.ts` (`site.email`), footer, `EmailActions`, `CopyEmail`, `FormGate` |
| Press and award pages (NBC Bay Area, UNA-USA East Bay) | Source links for recognition | `app/achievements/page.tsx` |
| Sponsor site (Anakin.io) | Sponsor credit | `content/partners.ts` (`sponsorUrl`) |

The three Google Forms, and the Discord link on `/get-involved`, open through `components/ui/FormGate.tsx`. It asks the visitor to confirm they are at least `MIN_UNSUPERVISED_AGE` (13, in `content/site.ts`) and routes younger visitors to a parent or guardian instead. The Discord buttons on `/eco-filament` and `/tech-to-treasure` (`DiscordButton`) link directly.

`content/events.ts` also holds a list of hackathon sponsors with links. That list isn't rendered on any page right now; the Impact & Events route was pulled (see the comment in `content/nav.ts`).

## Build-time services

These run on the build machine, not in the visitor's browser.

| Service | Used for | Notes |
|---|---|---|
| **Google Fonts** via `next/font/google` | Hanken Grotesk, DM Mono and Geist (`app/layout.tsx`) | Downloaded during `pnpm build` and served from `bintobetter.org`. The visitor's browser never contacts Google. A build with no network access to Google Fonts will fail. |
| **npm registry** via pnpm | Installing dependencies | `pnpm-workspace.yaml` refuses package versions less than 7 days old (`minimumReleaseAge`) |
| **Playwright / Chromium** | Headless browser in `post-deploy-smoke.yml` | Installed on the CI runner only; not a project dependency |

## Runtime JavaScript libraries

These are npm packages bundled into the site and served from `bintobetter.org`. They don't contact any outside service.

| Package | Used for |
|---|---|
| `next`, `react`, `react-dom` | Framework |
| `motion` | Animations (`components/motion/`) |
| `cobe` | The WebGL globe (`components/ui/globe.tsx`) |
| `rough-notation` | Hand-drawn highlight (`components/ui/highlighter.tsx`) |
| `clsx`, `tailwind-merge` | Class name helper (`lib/utils.ts`) |
| `tw-animate-css` | Tailwind animation utilities |

`components/ui/dot-pattern.tsx` and `components/ui/ripple.tsx` are adapted from [Magic UI](https://magicui.design). They are copied source, not a dependency.

## Adding a new service

- **A plain link** (form, social profile, partner site): put the URL in `content/` where possible, open it in a new tab, and add a row above. If it collects personal information from students, route it through `FormGate`.
- **Anything that loads in the page** (an embed, widget, analytics, font CDN, map, video): this changes the privacy policy's promise and will fail `__tests__/legal.test.tsx`. It needs the policy text in `content/legal.ts` updated, and a consent mechanism if it sets cookies, all in the same PR. Discuss it in an issue first.
