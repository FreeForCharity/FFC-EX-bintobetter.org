import { site, absoluteUrl } from "@/content/site";
import { programsPreview, stats } from "@/content/home";

/**
 * /llms.txt: a plain-text map of the site for AI assistants and answer
 * engines (https://llmstxt.org).
 *
 * People increasingly find organisations by asking an assistant ("where can my
 * school get tennis balls for chair legs?") rather than by searching. This file
 * gives those tools the short, factual version of who we are and which page
 * answers which question. No search engine has committed to reading it, so it
 * is a cheap hint, not a ranking lever, and it carries nothing the pages do
 * not already say.
 *
 * Built from the same content modules as the pages, so the programme blurbs
 * and headline numbers cannot drift from what the site shows.
 */
export function buildLlmsTxt(): string {
  const link = (label: string, route: string, note: string) =>
    `- [${label}](${absoluteUrl(`${route.replace(/\/$/, "")}/`)}): ${note}`;

  return [
    `# ${site.name}`,
    "",
    `> Student-led nonprofit in the San Francisco Bay Area that keeps tennis balls, electronics, and plastics out of landfills by getting them to schools, shelters, and community organizations that can still use them. ${stats
      .map((s) => `${s.value} ${s.label.toLowerCase()}`)
      .join("; ")}.`,
    "",
    `Contact: ${site.email}. Instagram: ${site.instagram}. LinkedIn: ${site.linkedin}.`,
    "",
    "## Programs",
    "",
    ...programsPreview.map((p) => link(p.title, p.href, p.blurb)),
    "",
    "## About",
    "",
    link("Home", "/", "Mission, programs, recent impact, and contact details"),
    link("Officers & Team", "/officers-and-team", "The student officers who run each program"),
    link("Awards", "/achievements", "Awards, recognition, and press coverage"),
    link("Partners", "/partners", "Tennis clubs, schools, shelters, and sponsors we work with"),
    "",
    "## Get involved",
    "",
    link("Get Involved", "/get-involved", "Volunteer, join the mailing list, or donate materials"),
    link("Start a chapter", "/chapter", "How students can start a Bin to Better chapter in their own community"),
    link("Donate", "/donate", "Support the programs financially"),
    "",
    "## Optional",
    "",
    link("Privacy Policy", "/privacy-policy", "What the site collects (nothing by default) and how photos are handled"),
    link("Terms of Service", "/terms-of-service", "Terms for using the site"),
    "",
  ].join("\n");
}
