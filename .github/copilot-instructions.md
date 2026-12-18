# Copilot instructions: Bin to Better website

The website for Bin to Better (https://bintobetter.org), a student-led reuse and recycling initiative. It is a Next.js 16 App Router project, exported as static files (`output: "export"`) and deployed to GitHub Pages under the custom domain in `public/CNAME`.

Trust these instructions. Search the repo only if something here turns out to be wrong.

## Commands

pnpm 10 is required (version pinned in `package.json` `packageManager`). CI uses Node 24.

```bash
pnpm install --frozen-lockfile
pnpm dev               # http://localhost:3000
pnpm lint              # ESLint (eslint-config-next core-web-vitals + typescript)
pnpm test              # vitest run (jsdom + Testing Library), about 10 seconds
pnpm exec tsc --noEmit -p .
pnpm build             # static export to out/
pnpm preview           # serve out/
pnpm og                # regenerate public/og/*.jpg social cards
pnpm optimize:images   # re-encode oversized images in public/ to WebP
```

CI (`ci.yml`, `test-and-build.yml`) runs lint, test and build on every PR. Run all three before pushing. There are no Playwright or end-to-end tests in the repo. The post-deploy smoke workflow installs Playwright on the runner for its own checks.

## Layout

- `app/`: one folder per route, each with a `page.tsx` that exports `metadata`. Also `layout.tsx`, `sitemap.ts`, `robots.ts`, `not-found.tsx`, `globals.css` (Tailwind v4 `@import "tailwindcss"` / `@theme` syntax).
- `components/layout/`: `Nav.tsx`, `Footer.tsx`. `components/motion/`: animation wrappers built on the `motion` package (not `framer-motion`). `components/ui/`: shared UI. `components/seo/JsonLd.tsx`.
- `content/`: all copy and data as typed TypeScript. Edit copy here, not in JSX. `site.ts` holds the site URL, contact email, `BASE_PATH`, `absoluteUrl`, `canonicalFor` and `pageMetadata`. `nav.ts` is the single source for nav links.
- `lib/`: `cn()` helper and `usePrefersReducedMotion`.
- `public/`: images, copied to the site root as-is. Reference them with plain root-relative strings (`"/members/Jane Doe.webp"`). There is no `assetPath` helper. `public/workshop/`, `public/privacy/` and `public/mailing-list/` are meta-refresh redirect stubs.
- `scripts/`: image tooling and a helper used by the smoke workflow.
- `__tests__/`: the test suite.

The `@/` alias points at the repo root (`@/content/site`).

## Static export constraints

GitHub Pages serves files only. No middleware, server actions, runtime route handlers, ISR, server redirects, or image optimization (`images.unoptimized` is on). A route handler must be `force-static`, like `app/sitemap.ts` and `app/robots.ts`. `trailingSlash: true` means every URL ends in `/`.

## Rules the tests enforce

- **Legal tripwire** (`__tests__/legal.test.tsx`): no analytics, pixels, `<iframe>`, `document.cookie`, `localStorage` or `sessionStorage` anywhere in `app/`, `components/`, `content/`, `lib/` or `public/`. The published cookie policy says the site sets none. The one sanctioned exception is `components/ui/InstagramEmbeds.tsx`: its Instagram frames are created only after the visitor clicks "Show posts from Instagram" (pinned by `__tests__/instagram.test.tsx`), the cookie policy discloses this opt-in, and the tripwire exempts that file from the `<iframe>` check only. Keep that feature; do not add frames anywhere else. Also no sponsoring entity name or tax ID in the page layer.
- **SEO** (`__tests__/seo.test.ts`): every page has exactly one `<h1>`, its own canonical, and its own Open Graph/Twitter card via `pageMetadata()`. Titles must be 70 characters or fewer, and descriptions between 50 and 200 characters, all unique. Every page route is in `app/sitemap.ts` exactly once. Each page's OG image exists in `public/og/` at 1200x630.

Adding a page means: a kebab-case folder in `app/` with `page.tsx` using `pageMetadata()`, an entry in the `routes` array in `app/sitemap.ts`, an entry in the `PAGES` map in `__tests__/seo.test.ts`, and a nav entry in `content/nav.ts` if it belongs in the menu.

## Conventions

- **Route folders are kebab-case** (`officers-and-team`, `tech-to-treasure`). The folder name is the URL, and search engines treat hyphens as word separators ([Google Search Central: URL structure](https://developers.google.com/search/docs/crawling-indexing/url-structure)). `/tech-to-treasure` is readable, `/TechToTreasure` and `/techtotreasure` are not. Component files are PascalCase (`Nav.tsx`).
- Code comments explain *why* a choice was made, often at length. Keep that tone for non-obvious changes and don't add comments that restate the code.
- Animations must respect reduced motion, as the wrappers in `components/motion/` do (`lib/usePrefersReducedMotion.ts` or motion's `useReducedMotion`).
- Don't invent facts about the organization (dates, numbers, names, partners, awards). Copy must come from the existing content or from the organization.
- Commit messages use a conventional prefix (`fix:`, `feat:`, `docs:`, `content:`, `seo:`, `chore:` and so on).
