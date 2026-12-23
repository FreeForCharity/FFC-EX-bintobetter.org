/**
 * Instagram posts shown in the homepage "From our Instagram" section.
 *
 * Each entry is a real post on @_bintobetter. `excerpt` is the opening of its
 * caption, shortened, and is what a visitor sees before choosing to load the
 * post itself (see components/ui/InstagramEmbeds.tsx for why posts are not
 * loaded automatically).
 *
 * To swap a post: copy the code from its URL (instagram.com/p/<code>/ or
 * instagram.com/reel/<code>/), set `kind` to match, and update the date and
 * excerpt.
 */

export type InstagramPost = {
  code: string;
  kind: "p" | "reel";
  /** Human date line, as Instagram shows it. */
  date: string;
  excerpt: string;
};

export const instagramPosts: InstagramPost[] = [
  {
    code: "DfqV4q9gZjV",
    kind: "p",
    date: "November 12, 2026",
    excerpt:
      "Honored to receive the 2026 United Nations Association Global Citizen Award! Bin to Better is the first high school nonprofit ever to receive this recognition.",
  },
  {
    code: "Df-Sv6GGN55",
    kind: "p",
    date: "November 20, 2026",
    excerpt:
      "Thank you to everyone who joined us for our Tech to Treasure workshop this past weekend! We had an amazing time exploring the inside of PCs.",
  },
  {
    code: "Dd7tExvK0Xp",
    kind: "reel",
    date: "September 30, 2026",
    excerpt:
      "We're excited to share that Bin to Better was featured on NBC Bay Area! It's amazing to see our work and mission highlighted in the community.",
  },
];

export function instagramPostUrl(post: InstagramPost): string {
  return `https://www.instagram.com/${post.kind}/${post.code}/`;
}

export function instagramEmbedUrl(post: InstagramPost): string {
  return `${instagramPostUrl(post)}embed/`;
}
