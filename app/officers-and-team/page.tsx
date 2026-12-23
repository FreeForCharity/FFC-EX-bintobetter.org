import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/content/structured-data";
import Image from "next/image";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { FormGate } from "@/components/ui/FormGate";
import { teamGroups } from "@/content/team";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  route: "/officers-and-team",
  title: "Officers & Student Volunteer Team",
  description:
    "Meet the students and volunteers who run Bin to Better across the Bay Area: the Bounce Back, Tech to Treasure, and Eco-Filament programs, plus outreach and fundraising.",
  image: "/og/officers-and-team.jpg",
  imageAlt:
    "Students seated at the station tables during a Tech to Treasure workshop",
});

export default function OfficersAndTeam() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <JsonLd data={breadcrumbSchema("Officers & Team", "/officers-and-team")} />

      {/* Hero — dark canvas band */}
      <Section className="bg-canvas">
        <Reveal>
          {/* A bare <div>, not a <p>: FormGate renders a native <dialog> as a
              sibling of its link, and <dialog> is not phrasing content, so a
              <p> wrapper gets force-closed by the HTML parser and the server
              and client trees disagree (hydration error). The eyebrow's mono /
              uppercase styling lives on the line itself rather than on this
              wrapper, so the dialog inside does not inherit a text-transform. */}
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-paper/60">
              Interested in being an officer?{" "}
            </span>
            <FormGate
              href="https://forms.gle/Pf9kCT1HbYm9Nobt7"
              what="the officer application"
              className="font-mono text-xs uppercase tracking-[0.12em] text-court underline underline-offset-4 hover:brightness-90 transition-[filter]"
            >
              Apply here
            </FormGate>
          </div>

          {/* Eyebrow hairline + h1 */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
              Who We Are
            </p>
          </div>
          <h1 className="font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.95] tracking-tight text-paper text-balance">
            Officers &amp; Team
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-paper/70 leading-relaxed">
            Our organization is led by a dedicated group of students and
            volunteers. The officers work together across various teams to ensure
            the success of each program.
          </p>
        </Reveal>
      </Section>

      {/* Team groups — alternating bg-paper / bg-field bands */}
      {teamGroups.map((group, groupIndex) => {
        const isDark = groupIndex % 2 === 0;
        const bandBg = isDark ? "bg-field" : "bg-paper";

        return (
          <Section key={group.category} className={bandBg}>
            <Reveal delay={60}>
              {/* Category header: mono eyebrow + hairline + display heading */}
              {/* Hairline + display heading. The mono eyebrow that used to sit
                  above the heading rendered {group.category} as well, so every
                  band showed its name twice in a row. */}
              <div className="mb-10">
                <span
                  className={`mb-3 block h-px w-6 ${isDark ? "bg-court" : "bg-sage"}`}
                  aria-hidden="true"
                />
                <h2
                  className={`font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight text-balance ${isDark ? "text-paper" : "text-ink"}`}
                >
                  {group.category}
                </h2>
              </div>

              {/* Member grid */}
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                {group.members.map((m) => (
                  <Reveal key={`${group.category}-${m.name}`} delay={80} className="h-full">
                    <div
                      className={`group flex h-full flex-col items-start border p-5 rounded-[3px] transition-[translate,border-color,box-shadow] duration-300 ease-[var(--ease-out-hover)] hover:-translate-y-[3px] ${
                        isDark
                          ? "border-paper/15 bg-canvas/40 hover:border-court/50 hover:shadow-[var(--shadow-glow)]"
                          : "border-ink/10 bg-paper hover:border-ink/25 hover:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.18)]"
                      }`}
                    >
                      {/* Large circular photo (initials fallback when no photo).
                          The ring picks up the card's hover so the photo and
                          the card read as one object. */}
                      <div
                        className={`relative mb-5 aspect-square w-full max-w-40 overflow-hidden rounded-full self-center shrink-0 ring-2 ring-offset-4 transition-shadow duration-300 ${
                          isDark
                            ? "ring-paper/10 ring-offset-canvas group-hover:ring-court/70"
                            : "ring-ink/5 ring-offset-paper group-hover:ring-court"
                        }`}
                      >
                        {m.photo ? (
                          <Image
                            src={m.photo}
                            alt={m.name}
                            width={176}
                            height={176}
                            className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-hover)] group-hover:scale-[1.04]"
                            style={
                              m.imagePosition
                                ? { objectPosition: m.imagePosition }
                                : { objectPosition: "center top" }
                            }
                          />
                        ) : (
                          <div
                            role="img"
                            aria-label={m.name}
                            className="flex h-full w-full items-center justify-center bg-field font-display text-4xl font-bold text-court"
                          >
                            {m.name
                              .split(" ")
                              .map((w) => w[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                        )}
                      </div>

                      {/* Name */}
                      <h3
                        className={`font-display text-lg font-bold leading-snug tracking-tight text-balance ${isDark ? "text-paper" : "text-ink"}`}
                      >
                        {m.name}
                      </h3>

                      {/* Role — DM Mono uppercase; court on dark bands, sage on
                          light bands so the label stays legible (bright lime on
                          near-white paper is too low-contrast to read). */}
                      <p
                        className={`mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${isDark ? "text-court" : "text-sage"}`}
                      >
                        {m.role}
                      </p>

                      {/* School */}
                      {m.school && (
                        <p
                          className={`mt-1 text-sm leading-snug ${isDark ? "text-paper/55" : "text-ink/55"}`}
                        >
                          {m.school}
                        </p>
                      )}

                      {/* Fun fact — no emoji; hairline divider + "FACT" mono
                          label. Pinned to the card bottom (mt-auto) so every
                          card in a row lines up regardless of name/school length. */}
                      <div
                        className={`mt-auto min-h-24 w-full border-t pt-4 ${isDark ? "border-paper/10" : "border-ink/8"}`}
                      >
                        <p
                          className={`font-mono text-[10px] uppercase tracking-[0.12em] mb-1 ${isDark ? "text-court/70" : "text-sage"}`}
                        >
                          Fact
                        </p>
                        <p
                          className={`text-sm italic leading-snug ${isDark ? "text-paper/60" : "text-ink/55"}`}
                        >
                          {m.fact || "Profile update coming soon."}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </Section>
        );
      })}

      </main>


      <Footer />
    </>
  );
}
