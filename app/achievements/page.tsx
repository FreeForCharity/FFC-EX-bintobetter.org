import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/content/structured-data";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { pageMetadata } from "@/content/site";
import { awards, press, type Award } from "@/content/awards";

export const metadata: Metadata = pageMetadata({
  route: "/achievements",
  title: "Awards and Media Recognition",
  description:
    "Bin to Better's 2026 UNA-USA Global Citizen Award, a letter of recognition from the White House, the CRRA recycling award, and NBC Bay Area coverage.",
  image: "/og/achievements.jpg",
  imageAlt:
    "A tennis ball being cut to fit a classroom chair leg",
});

const linkClass =
  "inline-flex text-sm font-medium underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

/** The links under an entry: the primary source, then the Instagram post. */
function AwardLinks({ award, tone }: { award: Award; tone: "light" | "dark" }) {
  if (!award.link && !award.source) return null;
  const color =
    tone === "dark"
      ? "text-paper hover:text-court focus-visible:outline-paper"
      : "text-ink hover:text-sage focus-visible:outline-ink";
  return (
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
      {award.link ? (
        <a
          href={award.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} ${color}`}
        >
          {award.link.label}
        </a>
      ) : null}
      {award.source ? (
        <a
          href={award.source}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} ${color}`}
        >
          See the post on Instagram
        </a>
      ) : null}
    </div>
  );
}

function Eyebrow({ award, tone }: { award: Award; tone: "light" | "dark" }) {
  return (
    <p
      className={`font-mono text-xs font-medium uppercase tracking-[0.12em] ${
        tone === "dark" ? "text-court" : "text-sage"
      }`}
    >
      {award.when} · {award.from}
    </p>
  );
}

export default function Achievements() {
  const featured = awards.filter((a) => a.featured);
  const rest = awards.filter((a) => !a.featured);

  return (
    <>
      <Nav />

      <main id="main-content">
      <JsonLd data={breadcrumbSchema("Awards", "/achievements")} />

      <Section className="relative overflow-hidden bg-canvas">
        <div
          className="glow-court pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem]"
          aria-hidden="true"
        />
        <Reveal>
          <div className="relative">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
                Recognition
              </p>
            </div>
            <h1 className="font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.95] tracking-tight text-paper text-balance">
              Awards and Recognition
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">
              Honors and media coverage for student-led recycling, reuse, and
              community education across Bin to Better programs.
            </p>

            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-paper/10 pt-8">
              <div className="flex flex-col gap-1.5">
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-paper/50">
                  Honors in 2026
                </dt>
                <dd className="order-first font-mono text-3xl font-medium tabular-nums text-court sm:text-4xl">
                  {awards.length}
                </dd>
              </div>
              <div className="flex flex-col gap-1.5">
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-paper/50">
                  Nonprofits considered for the Global Citizen Award
                </dt>
                <dd className="order-first font-mono text-3xl font-medium tabular-nums text-court sm:text-4xl">
                  800+
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </Section>

      <Section className="bg-paper">
        <div className="space-y-6">
          {featured.map((award) => (
            <Reveal key={award.title}>
              <Card tone="dark" className="relative overflow-hidden border-court/30 p-8 md:p-12">
                <span
                  className="absolute inset-y-0 left-0 w-1 bg-court"
                  aria-hidden="true"
                />
                <Eyebrow award={award} tone="dark" />
                <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-balance">
                  {award.title}
                </h2>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-paper/80">
                  {award.summary}
                </p>
                {award.detail ? (
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-paper/65">
                    {award.detail}
                  </p>
                ) : null}
                <AwardLinks award={award} tone="dark" />
              </Card>
            </Reveal>
          ))}

          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((award, i) => (
              <Reveal key={award.title} delay={80 + i * 60} className="h-full">
                <Card tone="light" interactive className="flex h-full flex-col p-8">
                  <Eyebrow award={award} tone="light" />
                  <h2 className="mt-3 font-display text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold leading-tight text-ink text-balance">
                    {award.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/70">
                    {award.summary}
                  </p>
                  {award.detail ? (
                    <p className="mt-3 text-base leading-relaxed text-ink/70">
                      {award.detail}
                    </p>
                  ) : null}
                  <div className="mt-auto">
                    <AwardLinks award={award} tone="light" />
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-field text-paper">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
              In the press
            </p>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {press.map((item) => (
            <Reveal key={item.title} className="h-full">
              <Card tone="dark" className="flex h-full flex-col bg-canvas p-8">
                <Eyebrow award={item} tone="dark" />
                <h2 className="mt-3 font-display text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold leading-tight text-balance">
                  {item.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-paper/70">{item.summary}</p>
                <div className="mt-auto">
                  <AwardLinks award={item} tone="dark" />
                </div>
              </Card>
            </Reveal>
          ))}
          <Reveal delay={80} className="h-full">
            <div className="flex h-full flex-col justify-center rounded-md border border-paper/15 p-8">
              <p className="font-display text-2xl font-bold leading-tight text-balance">
                Help us earn the next one.
              </p>
              <p className="mt-3 text-base leading-relaxed text-paper/70">
                Every award on this page came from students, schools, and
                partners doing the work. Join a program or start a chapter.
              </p>
              <div className="mt-6">
                <Button href="/get-involved" variant="light" withArrow>
                  Get Involved
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      </main>

      <Footer />
    </>
  );
}
