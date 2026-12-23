import { buildLlmsTxt } from "@/content/llms";

// Written once at build time into out/llms.txt, like sitemap.xml and robots.txt.
// The text itself is built in content/llms.ts.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
