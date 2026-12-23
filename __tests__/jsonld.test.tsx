import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/content/structured-data";

/**
 * JsonLd writes JSON into a <script> through dangerouslySetInnerHTML. Its one
 * safety property is that no string inside the payload can close the script
 * element early — the component's own comment explains why the `\\u003c`
 * replacement is load-bearing and how a single-backslash typo turns it into a
 * silent no-op. Nothing exercised it until now; every schema on the site today
 * happens to contain no `<`.
 */
function renderScript(data: Parameters<typeof JsonLd>[0]["data"]) {
  const { container } = render(<JsonLd data={data} />);
  const script = container.querySelector('script[type="application/ld+json"]');
  if (!script) throw new Error("JsonLd rendered no ld+json script");
  return script;
}

describe("JsonLd", () => {
  it("renders an application/ld+json script whose body parses back to the input", () => {
    const data = { "@context": "https://schema.org", "@type": "Thing", name: "Bin to Better" };
    expect(JSON.parse(renderScript(data).innerHTML)).toEqual(data);
  });

  it("cannot be broken out of by a </script> inside a string", () => {
    const hostile = "</script><script>alert(1)</script>";
    const script = renderScript({ name: hostile });

    // No literal "<" survives into the markup, so the HTML parser never sees a
    // closing tag...
    expect(script.innerHTML).not.toContain("<");
    expect(script.innerHTML).toContain("\\u003c/script>");
    // ...and the JSON escape decodes back to the original text for consumers.
    expect(JSON.parse(script.innerHTML).name).toBe(hostile);
  });

  it("also blocks an HTML comment opener, which changes how <script> content is tokenised", () => {
    const script = renderScript({ description: "<!-- not a comment -->" });
    expect(script.innerHTML).not.toContain("<!--");
    expect(JSON.parse(script.innerHTML).description).toBe("<!-- not a comment -->");
  });

  it("leaves characters React would entity-encode as plain JSON", () => {
    // The reason for dangerouslySetInnerHTML at all: as a text child, `&` and
    // quotes would come out as &amp; / &quot; and the JSON would not parse.
    const data = { name: `Tom & Jerry's "Shop"` };
    const script = renderScript(data);
    expect(script.innerHTML).not.toContain("&amp;");
    expect(JSON.parse(script.innerHTML)).toEqual(data);
  });

  it("accepts an array of schema nodes", () => {
    const data = [{ "@type": "A" }, { "@type": "B" }];
    expect(JSON.parse(renderScript(data).innerHTML)).toEqual(data);
  });

  it.each([
    ["organizationSchema", organizationSchema],
    ["websiteSchema", websiteSchema],
  ])("round-trips the site's %s unchanged", (_, schema) => {
    expect(JSON.parse(renderScript(schema).innerHTML)).toEqual(
      JSON.parse(JSON.stringify(schema))
    );
  });
});
