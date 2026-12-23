import { describe, it, expect } from "vitest";
import { buildLlmsTxt } from "@/content/llms";
import { routes } from "@/app/sitemap";
import { absoluteUrl, site } from "@/content/site";
import { programsPreview } from "@/content/home";

describe("llms.txt", () => {
  const text = buildLlmsTxt();

  it("opens with the site name as its only h1 and a summary blockquote", () => {
    const lines = text.split("\n");
    expect(lines[0]).toBe(`# ${site.name}`);
    expect(lines.filter((l) => l.startsWith("# "))).toHaveLength(1);
    expect(lines[2].startsWith("> ")).toBe(true);
  });

  it("links only to pages that exist, at their canonical URLs", () => {
    const known = new Set(routes.map((r) => absoluteUrl(`${r}/`)));
    const linked = [...text.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    expect(linked.length).toBeGreaterThan(0);
    for (const url of linked) expect(known, url).toContain(url);
  });

  it("describes every programme with the blurb the homepage shows", () => {
    for (const p of programsPreview) expect(text).toContain(p.blurb);
  });
});
