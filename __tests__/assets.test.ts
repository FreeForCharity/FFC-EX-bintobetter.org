import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const pub = (p: string) => path.join(process.cwd(), "public", p);

describe("required assets", () => {
  it("has both logo variants", () => {
    expect(fs.existsSync(pub("logo.webp"))).toBe(true);
    expect(fs.existsSync(pub("logo-white.png"))).toBe(true);
  });
  it("has member, partner, and bounce-back image folders with files", () => {
    for (const dir of ["members", "partners-logos", "bounce-back-logos"]) {
      const files = fs.readdirSync(pub(dir));
      expect(files.length).toBeGreaterThan(0);
    }
  });
  it("has an Apache LICENSE with FFC attribution", () => {
    const txt = fs.readFileSync(path.join(process.cwd(), "LICENSE"), "utf8");
    expect(txt).toContain("Free For Charity");
    expect(txt).toContain("EIN: 46-2471893");
    expect(txt).toContain("Apache License");
  });
});

/**
 * Every image path the source refers to must exist under public/ — with the
 * exact case. The site is a static export with `images: { unoptimized: true }`,
 * so nothing at build time checks that "/members/Anika Batra.webp" is a real
 * file: a typo, a rename, or a PNG converted to WebP without updating its
 * reference builds cleanly and ships a broken image. And because macOS and
 * Windows file systems are case-insensitive while GitHub Pages is not, a plain
 * existsSync would pass locally for "/Members/…" and 404 in production; the
 * lookup below compares each path segment against the real directory listing.
 */
const IMAGE_EXT = "(?:webp|png|jpe?g|gif|svg|avif|ico)";
// A quoted root-relative path ending in an image extension: "/og/home.jpg",
// '/members/Anika Batra.webp', `/sponsors/image1.png`. Interpolated template
// strings are skipped — they cannot be resolved statically.
const ROOTED_IMAGE = new RegExp(`(["'\`])(/(?!/)[^"'\`\\n$]*?\\.${IMAGE_EXT})\\1`, "gi");

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

function existsWithExactCase(relative: string): boolean {
  let dir = path.join(process.cwd(), "public");
  for (const segment of relative.split("/").filter(Boolean)) {
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return false;
    if (!fs.readdirSync(dir).includes(segment)) return false;
    dir = path.join(dir, segment);
  }
  return fs.statSync(dir).isFile();
}

describe("referenced images", () => {
  const refs = ["app", "components", "content", "lib"]
    .flatMap((d) => sourceFiles(path.join(process.cwd(), d)))
    .flatMap((file) => {
      const text = fs.readFileSync(file, "utf8");
      return [...text.matchAll(ROOTED_IMAGE)].map((m) => ({
        file: path.relative(process.cwd(), file).replace(/\\/g, "/"),
        src: m[2],
      }));
    });

  it("finds the image references it is meant to check", () => {
    // Guards the regex: if it silently stopped matching, the test below would
    // pass on an empty list.
    expect(refs.length).toBeGreaterThan(50);
    expect(refs.map((r) => r.src)).toContain("/og/home.jpg");
  });

  it("every root-relative image path in app/, components/, content/ and lib/ exists in public/", () => {
    const missing = refs
      .filter(({ src }) => !existsWithExactCase(decodeURI(src)))
      .map(({ file, src }) => `${file}: ${src}`);
    expect(missing).toEqual([]);
  });

  it("every source photo the social-card script crops from exists in public/", () => {
    // scripts/generate-og-images.mjs names its sources relative to public/
    // ("workshops/group-photo.webp"). Renaming one of those photos breaks
    // `pnpm og` only the next time someone runs it.
    const script = fs.readFileSync(
      path.join(process.cwd(), "scripts", "generate-og-images.mjs"),
      "utf8"
    );
    const sources = [...script.matchAll(/\bsrc:\s*"([^"]+)"/g)].map((m) => m[1]);
    expect(sources.length).toBeGreaterThan(0);
    expect(sources.filter((src) => !existsWithExactCase(src))).toEqual([]);
  });
});
