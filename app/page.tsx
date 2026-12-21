import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RevealWords } from "@/components/motion/RevealWords";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { CursorSpotlight } from "@/components/motion/CursorSpotlight";
import { Magnetic } from "@/components/motion/Magnetic";
import { DrawLine } from "@/components/motion/DrawLine";
import { StatReveal } from "@/components/motion/StatReveal";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Globe } from "@/components/ui/globe";
import { ArrowRight } from "@/components/ui/icons";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { InstagramEmbeds } from "@/components/ui/InstagramEmbeds";
import { instagramPosts } from "@/content/instagram";
import { Highlighter } from "@/components/ui/highlighter"
import { site, pageMetadata } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { programListSchema } from "@/content/structured-data";
import { recentImpact, upcomingEvents } from "@/content/events";

import {
  stats,
  programsPreview,
  testimonials,
  mission,
  projectsBlurb,
  contactPara,
} from "@/content/home";

export const metadata: Metadata = pageMetadata({
  route: "/",
  title: "Turning Waste into Opportunity in the Bay Area",
  description:
    "Student-led reuse from the Bay Area to 26 chapters across eight countries: free tennis balls for classroom chair legs, hands-on e-waste workshops, and plastic made into 3D filament.",
});

// Program photos shown as a compact 2-column bento under the mission heading.
// Shapes are matched to cells: portrait → tall tile, landscape → wide tile.
//
// `position` sets the object-position of the crop. The tiles are much wider than
// they are tall, so a centre crop takes a horizontal band out of the middle of
// the frame and throws away everything above it — which on a photograph of
// people standing up means their heads. Every tile here is anchored to the top
// instead: where a photo has faces it keeps them, and where it does not the
// choice costs nothing.
//
// The crop is only half of it. A 175x138 tile out of a roughly square photo
// discards a quarter of its height before anything else happens, so the rows
// are taller than they were as well — the two together are what keep a face
// inside the frame rather than near its edge.
const missionPhotos = [
  {
    src: "/bounce-back-logos/page-30-xref-120.webp",
    alt: "Two volunteers fitting cut tennis balls onto the legs of a classroom chair",
    span: "col-span-1 row-span-1",
    sizes: "(max-width: 1024px) 45vw, 18vw",
    position: "object-top",
  },
  {
    src: "/bounce-back-logos/page-31-xref-123.webp",
    alt: "A volunteer emptying boxes of used tennis balls into collection bags beside a loaded car",
    span: "col-span-1 row-span-2",
    sizes: "(max-width: 1024px) 45vw, 18vw",
    position: "object-top",
  },
  {
    src: "/bounce-back-logos/page-28-xref-114.webp",
    alt: "Bin to Better volunteers handing a teacher a bag of repurposed tennis balls for her classroom",
    span: "col-span-1 row-span-1",
    sizes: "(max-width: 1024px) 45vw, 18vw",
    position: "object-top",
  },
  {
    src: "/bounce-back-logos/page-29-xref-117.webp",
    alt: "Two volunteers and a teacher holding up a bag of tennis balls delivered to his classroom",
    span: "col-span-2 row-span-1",
    sizes: "(max-width: 1024px) 92vw, 38vw",
    position: "object-top",
  },
];

export default function Home() {
  const [lead, ...missionRest] = mission;
  // Newest first, straight from the timeline — see content/events.ts.
  const recentMilestones = recentImpact(6);

  return (
    <>
      <Nav />

      <main id="main-content">
      {/* The three programmes as a list. The organisation and website nodes
          come from the layout; this is the homepage's own contribution to the
          entity graph, and it is what sitelinks get built from. */}
      <JsonLd data={programListSchema(programsPreview)} />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <Section className="relative overflow-hidden bg-mesh text-paper">
        {/* Decorative depth layers, back-to-front */}
        <DotPattern
          width={26}
          height={26}
          className="[mask-image:radial-gradient(70%_70%_at_50%_30%,black,transparent)]"
        />
        <div className="grain pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
        <CursorSpotlight />
        <div
          className="glow-court pointer-events-none absolute -left-20 top-4 z-0 h-[28rem] w-[28rem]"
          aria-hidden="true"
        />

        <div className="relative z-10">

          <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.92] tracking-tight">
            <RevealWords text="Turning waste into" stagger={70} initialDelay={120} />{" "}
            <Highlighter
              action="underline"
              color="#97b536"
              strokeWidth={4}
              animationDuration={900}
              isView
            >
              <span className="text-court z-100">opportunity.</span>
            </Highlighter>
          </h1>

          <Reveal delay={520}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/70">
              One item at a time, one community at a time.
            </p>
          </Reveal>

          <Reveal delay={620}>
            {/* On a phone the two buttons are too wide to share a row, so
                they used to wrap into a ragged pair of different widths.
                Below `sm` they now stack as two full-width, equal targets
                (44px tall, the minimum comfortable tap size); from `sm` they
                sit side by side at their natural width as before. */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Magnetic className="w-full sm:w-auto">
                <Button
                  href="#programs"
                  variant="light"
                  withArrow
                  className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                >
                  Explore Our Projects
                </Button>
              </Magnetic>
              <Button
                href="/get-involved"
                variant="onDark"
                className="min-h-11 w-full sm:min-h-0 sm:w-auto"
              >
                Get Involved
              </Button>
            </div>
          </Reveal>

          {/* Impact row. Two columns from the smallest screens up: stacked,
              the two figures and their 32px gap took about 200px of the
              first screen to say two numbers. */}
          <Reveal delay={720}>
            <div className="mt-12 pt-8 relative sm:mt-14">
              <DrawLine className="divider-fade absolute left-0 top-0 h-px w-full" delay={120} />
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:flex sm:flex-wrap sm:gap-x-12">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-mono text-3xl font-medium tabular-nums text-court sm:text-4xl">
                      <StatReveal value={s.value} />
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-paper/60 uppercase tracking-[0.1em]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

      </Section>

      {/* ── Mission ───────────────────────────────────────────── */}
      <Section className="bg-paper">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                eyebrow="Our Mission"
                title="Waste Is an Opportunity"
                tone="light"
                align="left"
              />
            </Reveal>

            {/* Program photos — bento grid */}
            <Reveal delay={120}>
              <div className="mt-2 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[178px]">
                {missionPhotos.map((photo) => (
                  <div
                    key={photo.src}
                    className={`group relative overflow-hidden rounded-md border border-ink/10 ${photo.span}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={photo.sizes}
                      className={`object-cover ${photo.position} transition-transform duration-500 ease-[var(--ease-out-hover)] group-hover:scale-105`}
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="text-xl leading-relaxed text-ink sm:text-2xl">{lead}</p>
            </Reveal>

            <RevealGroup className="mt-6 space-y-5" stagger={90}>
              {missionRest.map((para, i) =>
                i === 0 ? (
                  <blockquote
                    key={i}
                    className="border-l-2 border-court pl-5 text-base leading-relaxed text-ink/80"
                  >
                    {para}
                  </blockquote>
                ) : (
                  <p key={i} className="text-base leading-relaxed text-ink/80">
                    {para}
                  </p>
                )
              )}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* ── Programs ──────────────────────────────────────────── */}
      <Section id="programs" className="bg-field">
        <Reveal>
          <SectionHeading
            eyebrow="What We Do"
            title="Projects"
            tone="dark"
            align="left"
          />
        </Reveal>

        <Reveal delay={40}>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-paper/70">
            {projectsBlurb}
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-4">
          {programsPreview.map((p, i) => (
            <Reveal key={p.href} delay={i * 80}>
              {/* The card lifts and glows on hover, which promises a click, but
                  only the small mono link under the blurb used to respond. The
                  link's ::after now stretches over the whole card (the card is
                  `relative`), so anywhere on it goes to the programme, while
                  the accessible name stays the link's own descriptive text.
                  Keyboard focus is drawn around the card rather than around
                  the small link text, so the ring matches the target. */}
              <Card
                tone="dark"
                interactive
                glow
                className="group/preview relative overflow-hidden has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-court"
              >
                <span
                  className="divider-fade absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-5 sm:gap-8">
                  <span className="font-mono text-sm font-medium tabular-nums text-court/70 pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl font-bold text-paper transition-colors duration-200 group-hover/preview:text-court">
                      {p.title}
                    </h3>
                    {/* Capped at a readable measure: on desktop the blurb ran
                        the full card width, well past 100 characters a line. */}
                    <p className="max-w-prose text-sm leading-relaxed text-paper/70">{p.blurb}</p>
                    <Link
                      href={p.href}
                      className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-medium text-court transition-colors after:absolute after:inset-0 after:content-[''] group-hover/preview:underline focus-visible:outline-none"
                    >
                      {p.cta}
                      <ArrowRight className="size-3.5 transition-transform duration-200 ease-[var(--ease-out-hover)] group-hover/preview:translate-x-[3px]" />
                    </Link>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-paper">
        <Reveal>
          <SectionHeading
            eyebrow="Proof of Impact"
            title="Recent Momentum"
            subtitle="What is coming up next, and what our three programs have done most recently."
            tone="light"
            align="left"
          />
        </Reveal>
        <div className="mt-6 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left rail: what is coming, then what we have been recognised for.
              The right rail is the record of what already happened. Someone
              landing here should be able to tell in one glance which programme
              has something they could turn up to. */}
          <div className="flex flex-col gap-5">
          <Reveal delay={40}>
            {/* A left accent rather than an override of Card's own border and
                background: `border-court/40 bg-court/[0.06]` would collide with
                the palette Card already sets, and which one wins then depends
                on Tailwind's output order rather than on anything written here.
                `border-l-*` sets a different property, so it simply applies. */}
            <Card tone="light" className="border-l-2 border-l-court">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
                Up Next
              </p>
              <ul className="mt-4 space-y-5">
                {upcomingEvents.map((event) => (
                  <li key={event.title}>
                    <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink/60">
                      {event.branch}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold leading-snug text-ink">
                      {event.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-sage">
                      {event.when} &middot; {event.location}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/65">
                      {event.detail}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-ink/60">
                Dates go out on the mailing list first.
              </p>
              <Link
                href="/get-involved"
                className="mt-3 inline-flex font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage underline underline-offset-4 transition-colors hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Get told when a date lands
              </Link>
            </Card>
          </Reveal>
          <Reveal delay={60}>
            <Card tone="light" className="h-full">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
                Latest award
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-ink text-balance">
                2026 UNA-USA East Bay Global Citizen Award
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                The first high school nonprofit ever to receive it, selected
                from more than 800 nonprofits across the award&apos;s 21-year
                history.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                Also in 2026: the CRRA Outstanding School Recycling Program
                Award and a letter of recognition from the White House.
              </p>
              <Link
                href="/achievements"
                className="mt-5 inline-flex font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage underline underline-offset-4 transition-colors hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                View all awards
              </Link>
            </Card>
          </Reveal>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 sm:content-start">
            {recentMilestones.map((item, i) => (
              <Reveal key={`${item.date}-${item.title}`} delay={100 + i * 50}>
                <div className="flex h-full flex-col border border-ink/10 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
                      {item.date}
                    </p>
                    <span className="rounded-[2px] border border-ink/15 px-1.5 py-0.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.1em] text-ink/60">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">
                    {item.result}
                  </p>
                  <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink/60">
                    {item.location}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={220}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/donate" variant="secondary">
              Support the Work
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <Section id="testimonials" className="bg-paper" continues>
        <Reveal>
          <SectionHeading
            eyebrow="Community Voice"
            title="Testimonials"
            tone="light"
            align="left"
          />
        </Reveal>
        {/* The slider draws its own card around the quote. It used to sit
            inside a second bordered card here as well, which on a phone
            spent 48px of a 327px column on nested padding and squeezed the
            quote to about 210px wide. */}
        <Reveal delay={80}>
          <div className="max-w-4xl">
            <TestimonialSlider items={testimonials} />
          </div>
        </Reveal>
      </Section>

      {/* ── Instagram ─────────────────────────────────────────── */}
      <Section id="instagram" className="border-t border-ink/10 bg-paper">
        <Reveal>
          <SectionHeading
            eyebrow="Follow Along"
            title="From Our Instagram"
            subtitle="Awards, workshops, cleanups, and new chapters, as they happen."
            tone="light"
            align="left"
          />
        </Reveal>
        <Reveal delay={80}>
          <InstagramEmbeds posts={instagramPosts} />
        </Reveal>
      </Section>

      {/* ── Contact ───────────────────────────────────────────── */}
      <Section className="relative overflow-hidden bg-mesh text-paper">
        <DotPattern className="opacity-60 [mask-image:radial-gradient(80%_80%_at_50%_50%,black,transparent)]" />
        <div className="grain pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

        {/* Spinning globe — bottom-right accent */}
       <div
          className="pointer-events-none absolute -bottom-27 -right-22 z-0 h-[22rem] w-[22rem] opacity-50 sm:h-[28rem] sm:w-[28rem]"
          aria-hidden="true"
        >
          <Globe className="max-w-none" />
        </div>
        

        <div className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Get in Touch"
              title="Contact Us"
              tone="dark"
              align="left"
            />
          </Reveal>

          <Reveal delay={80}>
            <p className="max-w-prose text-base leading-relaxed text-paper/70">
              {contactPara}
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              {/* Email */}
              <a
                href={`mailto:${site.email}`}
                className="group flex flex-col gap-1.5 rounded-[3px] border border-paper/15 px-6 py-5 transition-[transform,translate,scale,border-color,box-shadow] duration-200 ease-[var(--ease-out-hover)] will-change-transform hover:-translate-y-[2px] hover:border-court hover:shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
              >
                <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
                  Email
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-paper transition-colors group-hover:text-court">
                  {site.email}
                  <ArrowRight className="size-4 opacity-0 transition-[opacity,transform,translate,scale] duration-200 ease-[var(--ease-out-hover)] group-hover:opacity-100 group-hover:translate-x-[3px]" />
                </span>
              </a>

              {/* Instagram */}
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1.5 rounded-[3px] border border-paper/15 px-6 py-5 transition-[transform,translate,scale,border-color,box-shadow] duration-200 ease-[var(--ease-out-hover)] will-change-transform hover:-translate-y-[2px] hover:border-court hover:shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
              >
                <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
                  Instagram
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-paper transition-colors group-hover:text-court">
                  @_bintobetter
                  <ArrowRight className="size-4 opacity-0 transition-[opacity,transform,translate,scale] duration-200 ease-[var(--ease-out-hover)] group-hover:opacity-100 group-hover:translate-x-[3px]" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <BackToTop />
      </main>


      <Footer />
    </>
  );
}
