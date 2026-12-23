import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

/**
 * Internal links resolve. Next's static export does not check that an <a
 * href="/foo"> or a nav entry points anywhere — a renamed or removed route
 * (the Impact & Events page was pulled once already) leaves every link to it
 * building cleanly and 404ing on the live site. These read the source rather
 * than the build, so they run in the normal test pass.
 */
const root = process.cwd();
const rel = (file: string) => path.relative(root, file).replace(/\\/g, "/");

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

const files = ["app", "components", "content", "lib"].flatMap((d) =>
  sourceFiles(path.join(root, d))
);

/** Metadata routes that app/ generates as files rather than pages. */
const METADATA_ROUTES: Record<string, string> = {
  "/robots.txt": "robots.ts",
  "/sitemap.xml": "sitemap.ts",
  "/manifest.webmanifest": "manifest.ts",
};

/**
 * True when `pathname` is served by the export: an app/ page, an app/
 * metadata route, a file in public/, or a public/ directory with an
 * index.html (the /workshop and /privacy redirect stubs). `pagesOnly` limits
 * it to app/ pages and metadata routes.
 */
function resolves(pathname: string, { pagesOnly = false } = {}): boolean {
  const clean = decodeURI(pathname).replace(/\/+$/, "");
  if (clean === "") return fs.existsSync(path.join(root, "app", "page.tsx"));
  if (METADATA_ROUTES[clean]) {
    return fs.existsSync(path.join(root, "app", METADATA_ROUTES[clean]));
  }
  const segments = clean.split("/").filter(Boolean);
  if (fs.existsSync(path.join(root, "app", ...segments, "page.tsx"))) return true;
  if (pagesOnly) return false;
  const pub = path.join(root, "public", ...segments);
  if (fs.existsSync(pub) && fs.statSync(pub).isFile()) return true;
  return fs.existsSync(path.join(pub, "index.html"));
}

// href="/x", href: "/x", href={"/x"} and the canonical `route: "/x"` passed to
// pageMetadata/breadcrumbSchema. Protocol-relative "//host" is not internal.
const INTERNAL_LINK = /\b(?:href|route)\s*(?:=\s*\{?|:\s*)(["'`])(\/(?!\/)[^"'`$\s]*)\1/g;

describe("internal links", () => {
  const links = files.flatMap((file) =>
    [...fs.readFileSync(file, "utf8").matchAll(INTERNAL_LINK)].map((m) => ({
      file: rel(file),
      href: m[2],
    }))
  );

  it("finds the links it is meant to check", () => {
    // Guards the pattern: an empty list would make the next test pass vacuously.
    expect(links.length).toBeGreaterThan(20);
    expect(links.map((l) => l.href)).toContain("/donate");
  });

  it("every root-relative href and route points at a page or a public file", () => {
    const broken = links
      .filter(({ href }) => !resolves(href.split(/[?#]/)[0]))
      .map(({ file, href }) => `${file}: ${href}`);
    expect(broken).toEqual([]);
  });

  it("every in-page #anchor has a matching id in the same file", () => {
    // "#programs", "#impact", "#ways": a button that scrolls nowhere is a dead
    // button. The target id is always declared in the same page file today.
    const broken = files.flatMap((file) => {
      const text = fs.readFileSync(file, "utf8");
      return [...text.matchAll(/\bhref\s*=\s*\{?(["'`])#([\w-]+)\1/g)]
        .map((m) => m[2])
        .filter((id) => id !== "main-content") // the skip link, checked below
        .filter((id) => !new RegExp(`\\bid\\s*=\\s*\\{?["'\`]${id}["'\`]`).test(text))
        .map((id) => `${rel(file)}: #${id}`);
    });
    expect(broken).toEqual([]);
  });

  it("every file that renders <Nav /> provides the #main-content skip-link target", () => {
    // Nav's first focusable element is "Skip to content" → #main-content. A
    // page that renders the nav without that id leaves keyboard users a skip
    // link that does nothing.
    const missing = files
      .filter((file) => /<Nav\b/.test(fs.readFileSync(file, "utf8")))
      .filter((file) => !/\bid="main-content"/.test(fs.readFileSync(file, "utf8")))
      .map(rel);
    expect(missing).toEqual([]);
  });

  it("every public/ redirect stub points at a page that exists", () => {
    // public/workshop, public/privacy and public/mailing-list are hand-written
    // meta-refresh pages. Their targets are relative ("../privacy-policy/") so
    // they work under a basePath, which also means nothing else checks them.
    const stubs = fs
      .readdirSync(path.join(root, "public"), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => path.join(root, "public", d.name, "index.html"))
      .filter((f) => fs.existsSync(f));
    expect(stubs.length).toBeGreaterThan(0);

    const broken = stubs.flatMap((stub) => {
      const html = fs.readFileSync(stub, "utf8");
      const target = html.match(/http-equiv="refresh"\s+content="\d+;\s*url=([^"]+)"/i)?.[1];
      if (!target) return [`${rel(stub)}: no meta refresh target`];
      if (/^https?:/.test(target)) return [];
      // Resolve the relative target against the stub's own URL path.
      const from = "/" + path.relative(path.join(root, "public"), path.dirname(stub)).replace(/\\/g, "/") + "/";
      const pathname = new URL(target, `https://example.invalid${from}`).pathname;
      // Pages only: a stub that points at another stub (or at itself) is a
      // redirect chain or loop, not a fix.
      return resolves(pathname, { pagesOnly: true }) ? [] : [`${rel(stub)}: ${target}`];
    });
    expect(broken).toEqual([]);
  });
});
