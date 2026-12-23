import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { chapterFaq, chapterFaqSchema } from "@/content/chapter-faq";

/**
 * FAQ markup that answers a question the page does not visibly answer is a
 * structured-data violation, so the chapter FAQ schema must stay a mirror of
 * the list rendered on /chapter. Kept in its own file, mirroring the Bounce
 * Back check in seo.test.ts.
 */
describe("chapter FAQ", () => {
  it("schema matches the questions rendered on the page", () => {
    const schema = chapterFaqSchema();
    expect(chapterFaq.length).toBeGreaterThan(0);
    expect(schema.mainEntity).toHaveLength(chapterFaq.length);

    for (const [i, item] of chapterFaq.entries()) {
      expect(schema.mainEntity[i].name).toBe(item.question);
      expect(schema.mainEntity[i].acceptedAnswer.text).toBe(item.answer);
    }

    // The page maps over this same array; the only way the two drift is
    // someone hard-coding a question into the JSX.
    const page = fs.readFileSync(
      path.join(process.cwd(), "app", "chapter", "page.tsx"),
      "utf8"
    );
    expect(page).toContain("chapterFaq.map");
    expect(page).toContain("chapterFaqSchema()");
  });
});
