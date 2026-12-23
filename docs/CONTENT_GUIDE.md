# Updating site content

This guide is for people who need to change what the Bin to Better website says, such as adding a team member, logging an event or fixing an FAQ answer, without learning the codebase. Most changes are a few lines in one file under `content/`.

## The basics

- **Copy and data live in `content/`.** These are TypeScript files, but in practice you edit text between quotes and copy existing entries. Keep the commas, braces and quote marks exactly as the neighbouring entries have them.
- **Images live in `public/`.** A file at `public/members/Jane Doe.webp` is referred to in `content/` as `"/members/Jane Doe.webp"`. Spaces are fine. Capitals must match exactly, because the live server is case-sensitive.
- **Only publish facts that came from the organization.** Dates, numbers, names, awards and partners all appear on the public site, and some also go into data that search engines read. If you're not sure, leave it out and ask.
- **Every merge to `main` goes live** at https://bintobetter.org within a few minutes.

## Making a change without installing anything

You can do all of this in the browser on GitHub:

1. Open the file on GitHub, for example `content/team.ts`, and click the pencil icon (**Edit this file**).
2. Make your change.
3. Click **Commit changes…**, choose **Create a new branch for this commit and start a pull request**, and give it a short title such as `content: add Jane Doe to the Outreach team`.
4. Open the pull request. The automated checks run on it: lint, tests and a full build. If the **Test and Build** check goes red, open its details. The failing test's name usually says what's wrong, such as a missing photo or a page title that's too long.
5. Once the checks are green and a maintainer merges it, the site updates.

To upload a photo, open the folder on GitHub (for example `public/members/`) and use **Add file → Upload files**. Do this on the same branch as your text change.

## Common changes

### Team roster: `content/team.ts`

The Officers & Team page reads `teamGroups`. Each group has a `category` (Executives, Eco-Filament, Tech to Treasure, Bounce Back, Outreach, Fundraising, Leadership) and a list of `members`, shown in the order written.

To add someone, copy an existing member block inside the right group and change the fields:

```ts
{
  name: "Jane Doe",
  role: "Outreach Officer",
  school: "American High School; Grade 10",
  fact: "One sentence about them, in their words.",
  photo: "/members/Jane Doe.webp",
},
```

- **Photo:** put a square-ish headshot in `public/members/`. It shows as a 176px circle. Large photos should be shrunk (see [Photos](#photos) below).
- **`imagePosition`** (optional) moves the crop if a face sits off-centre, for example `imagePosition: "center 30%"` to show more of the top. See Hala Amer's entry for an example.
- To remove someone, delete their whole `{ … },` block. Some people appear in more than one group and share one photo (Clovis Zhang and Yuvraj Dar do today), so delete the photo file only if no other entry in `content/team.ts` still uses it.

### Impact timeline: `content/events.ts` → `impactTimeline`

This is the record of what has happened, **oldest first**. Add new entries at the **end** of the list:

```ts
{
  date: "December 6, 2026",
  category: "Donation",
  title: "Short headline of what happened",
  location: "Fremont, CA",
  result: "One or two sentences on the outcome.",
},
```

- `category` should be one already in use: Collection, Donation, Workshop, Bootcamp, Cleanup, Outreach or Award.
- The homepage's recent-milestones list is built from the last six non-Award entries automatically. Don't edit the homepage separately.

### Upcoming events: `content/events.ts` → `upcomingEvents`

These are shown on the homepage, labelled by program. `when` is free text on purpose: leave it as "Date to be confirmed" until there's a real date, and never guess one. Once the event has happened, remove it here and add it to `impactTimeline`.

### FAQs: `content/bounce-back-faq.ts` and `content/tech-to-treasure-faq.ts`

Each FAQ is a list of `{ question, answer }` pairs, shown on the Bounce Back and Tech to Treasure pages. The same text is also published as FAQ data that Google reads, so **only answer what the page itself backs up**. The comment at the top of each file explains the rules. Don't promise dates, prices or services the organization hasn't confirmed.

### Partners: `content/partners.ts`

| List | What it is |
|---|---|
| `partnerLogos` | The logo wall. Each entry is `{ src, name }`. `name` becomes the logo's alt text for screen readers. Logo files go in `public/partners-logos/`. |
| `corporatePartners` | Partners with a logo and a paragraph. Add `sponsorUrl` only for a paid sponsorship; it shows a "Sponsor" label. |
| `tennisClubs`, `animalShelters` | Plain name lists. |
| `whyPartner` | The bullet points pitching partnership. |

### Other text

| What | Where |
|---|---|
| Homepage headline numbers, program blurbs, testimonials, mission | `content/home.ts` |
| Donate page text, impact tiers, donation link, tennis lessons | `content/donate.ts` |
| Navigation menu | `content/nav.ts` |
| Contact email, Instagram, LinkedIn | `content/site.ts` |
| Privacy policy and terms | `content/legal.ts`. Talk to a maintainer first: these are legal statements and a test checks them. |

Photo galleries aren't in `content/`. The program page photos are listed near the top of `app/bounce-back/page.tsx`, `app/eco-filament/page.tsx` and `app/tech-to-treasure/page.tsx`, and the homepage photo tiles in `app/page.tsx`, each with its alt text. Edit them there.

## Photos

| Folder | Used for |
|---|---|
| `public/members/` | Team headshots |
| `public/partners-logos/` | Partner and sponsor logos |
| `public/bounce-back/` | Bounce Back page photos |
| `public/bounce-back-logos/` | Homepage photo tiles (also sources for social cards) |
| `public/cleanups/` | Eco-Filament cleanup photos |
| `public/workshops/` | Tech to Treasure workshop photos |
| `public/og/` | Link-preview images, generated by `pnpm og`. Don't edit by hand. |

Everything in `public/` is downloaded as-is by visitors, so a 5 MB phone photo stays 5 MB. Before committing large photos:

- If you can run commands (see below), drop the `.jpg` or `.png` into `public/members/`, `public/partners-logos/` or `public/bounce-back-logos/` and run `pnpm optimize:images`. It shrinks each one to WebP and deletes the original, then prints what it did for each file. If a line says `kept`, WebP would not have been smaller, so the original stays and is the file to use. Refer in `content/` to the filename the script left in the folder (usually the `.webp`).
- Otherwise, resize the photo before uploading (around 500px wide is plenty for a headshot) and say in the pull request that it's unoptimized. A maintainer can run the script.

Every photo of a person needs alt text that describes it, where the code asks for one (`alt`, or `name` for logos).

## Checking your change locally (optional)

If you have Node.js 24 and pnpm installed:

```bash
pnpm install
pnpm dev          # preview at http://localhost:3000, updates as you save
pnpm test         # the same tests CI runs, about 10 seconds
pnpm build        # the full production build
```

### When a test fails

The test names describe the rule. The ones content edits most often trip:

- **"every page has a distinct, search-result-sized title and description"**: a page title is over 70 characters, or a description isn't between 50 and 200 characters, or two pages share one.
- **"every page renders exactly one h1"**: a page gained or lost its main heading.
- **"the … FAQ schema matches the questions rendered on the page"**: the FAQ data and the page disagree. Edit the FAQ file rather than the page.
- **"no analytics, pixel, or embed exists…"**: something added a tracker, an `<iframe>` or browser storage. Embeds (videos, maps, social posts) can't be pasted in; ask a maintainer.
- **"names no sponsoring entity or tax ID…"**: the site must not mention Free For Charity, a tax ID or EIN, or 501(c) status. The existing note on the donate page that PledgeIt's checkout may show Ecologistics as the fiscal sponsor is intentional donor information, so leave it in place.

A photo that shows as broken on the preview or live site usually means its path in `content/` doesn't match the file in `public/`. Check spelling, spaces, capitals and the extension (`.webp` vs `.png`). The tests don't catch this.

Stuck? Open the pull request anyway and ask in it. A maintainer can help.
