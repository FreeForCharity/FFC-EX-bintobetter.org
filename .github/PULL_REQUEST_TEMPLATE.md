## Summary

<!-- What changed and why. Link related issues with "Fixes #123" or "Relates to #123". -->

## Screenshots

<!-- For visual changes: before and after, desktop and mobile. Delete this section otherwise. -->

## Test plan

<!-- Tick what you actually did. CI runs lint, test and build on every PR. -->

- [ ] `pnpm lint` passes
- [ ] `pnpm test` passes
- [ ] `pnpm exec tsc --noEmit -p .` passes
- [ ] `pnpm build` completes (required for changes to routes, metadata, `next.config.ts` or anything under `public/`)
- [ ] Checked the change in `pnpm dev` or `pnpm preview` at desktop and mobile widths (visual changes)
- [ ] Keyboard navigation and reduced motion still work (interactive or animated changes)

## Checklist

- [ ] Copy and data changes are in `content/`, not hard-coded in components
- [ ] New or changed facts about the organization (dates, numbers, names, partners, awards) come from the organization, and are not guessed
- [ ] New images are in `public/`, sized for how they are displayed (`pnpm optimize:images` for large photos), and referenced by root-relative path
- [ ] New page: kebab-case folder, `pageMetadata()`, one `<h1>`, an entry in `app/sitemap.ts` and in the `PAGES` map in `__tests__/seo.test.ts`, and a social card in `public/og/` (add it to the list in `scripts/generate-og-images.mjs`, then `pnpm og`)
- [ ] No analytics, tracking pixels, cookies, browser storage or `<iframe>` embeds (the privacy policy says the site has none; `__tests__/legal.test.tsx` enforces it)
- [ ] Commit messages use a conventional prefix (`fix:`, `feat:`, `docs:`, `content:`, `seo:`, `chore:`…)
