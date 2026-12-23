import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import manifest from "@/app/manifest";
import { site, THEME_COLOR } from "@/content/site";

describe("web app manifest", () => {
  const m = manifest();

  it("names the site and starts at its root", () => {
    expect(m.short_name).toBe(site.name);
    expect(m.start_url?.endsWith("/")).toBe(true);
  });

  it("uses the brand colours, and the same theme colour as the viewport", () => {
    const css = fs.readFileSync(path.join(process.cwd(), "app", "globals.css"), "utf8");
    expect(css).toContain(`--canvas: ${m.theme_color}`);
    expect(css).toContain(`--paper:  ${m.background_color}`);
    expect(m.theme_color).toBe(THEME_COLOR);
    // The root layout's viewport export uses the same constant.
    const layout = fs.readFileSync(path.join(process.cwd(), "app", "layout.tsx"), "utf8");
    expect(layout).toMatch(/themeColor:\s*THEME_COLOR/);
  });

  it("points every icon at a file that exists", () => {
    for (const icon of m.icons ?? []) {
      const file = icon.src.replace(/^.*\//, "");
      const inPublic = fs.existsSync(path.join(process.cwd(), "public", file));
      const inApp = fs.existsSync(path.join(process.cwd(), "app", file));
      expect(inPublic || inApp, icon.src).toBe(true);
    }
  });
});
