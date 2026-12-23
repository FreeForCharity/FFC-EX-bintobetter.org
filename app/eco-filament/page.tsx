import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  programServiceSchema,
} from "@/content/structured-data";
import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { DiscordButton } from "@/components/ui/DiscordButton";
import { PhotoGrid } from "@/components/ui/PhotoGrid";
import { pageMetadata } from "@/content/site";

const cleanupPhotos = [
  { src: "/cleanups/check-in.webp", alt: "Volunteers signing in at the cleanup check-in table" },
  { src: "/cleanups/grabber-handout.webp", alt: "Volunteers pulling litter grabbers from a bag of supplies before a park cleanup" },
  { src: "/cleanups/picking-litter.webp", alt: "A volunteer using a grabber to collect litter from the brush" },
  { src: "/cleanups/bagging-litter.webp", alt: "Two volunteers bagging litter collected along the creek" },
  { src: "/cleanups/trailside.webp", alt: "Volunteers clearing trash from bushes beside the trail" },
  { src: "/cleanups/full-bag.webp", alt: "A volunteer carrying a full bag of collected litter down the path" },
];

export const metadata: Metadata = pageMetadata({
  route: "/eco-filament",
  title: "Eco-Filament: Plastic to 3D-Printed Sensory Toys",
  description:
    "Cleaned, sorted plastic waste becomes 3D printer filament for sensory toys and tools donated to students with sensory needs. Join a Bay Area park or creek cleanup.",
  image: "/og/eco-filament.jpg",
  imageAlt:
    "Two cleanup volunteers with a litter grabber and collection bags in a grassy field",
});

export default function EcoFilamentPage() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <JsonLd
        data={[
          breadcrumbSchema("Eco-Filament", "/eco-filament"),
          programServiceSchema({
            name: "Eco-Filament: plastic waste into 3D printer filament",
            description:
              "Suitable plastic waste collected at community cleanups and drop-offs, processed into 3D printer filament, and printed into sensory toys and tools that are donated to students with sensory needs.",
            route: "/eco-filament",
            serviceType: "Plastic recycling and 3D printing",
            audience: "Students with sensory needs, schools, community groups, and volunteers",
          }),
        ]}
      />

      {/* Hero — dark canvas band */}
      <Section className="bg-canvas">
        <Reveal>
          <SectionHeading
            eyebrow="Project Spotlight"
            title="Eco-Filament"
            as="h1"
            standalone
            subtitle="Repurposing plastic waste into 3D printer filament for tools and toys."
            align="left"
            tone="dark"
          />
        </Reveal>
      </Section>

      {/* Program overview */}
      <Section className="bg-paper">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-ink mb-5 text-balance">
              From Plastic Waste to Useful Products
            </h2>
            <p className="text-ink/70 leading-relaxed text-base sm:text-lg mb-8">
              Eco-Filament repurposes suitable, cleaned, and sorted plastic
              waste into 3D printer filament used to develop toys and tools for
              students with sensory needs. Plastic that is not safe or suitable
              for filament is handled through appropriate cleanup and recycling
              channels instead of being presented as filament-ready material.
            </p>

            {/* Discord callout — bordered block, no pill */}
            <div className="border border-ink/10 bg-paper p-6 mb-8">
              <p className="text-ink/80 text-base">
                Volunteers can help with cleanups, sorting, and outreach.
                Volunteer-hour documentation is available for eligible,
                supervised activities after participation is confirmed. Parents
                and guardians can use the Get Involved page or email us.
                Discord is only for participants age 13 and older.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/get-involved"
                className="inline-flex items-center rounded-[3px] border border-ink/25 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                View Volunteer Options
              </Link>
              <DiscordButton href="https://tinyurl.com/b2bdisc">
                Join Discord, 13+
              </DiscordButton>
            </div>

            {/* In-copy links to the sibling programmes and to chapters, with
                link text that names what is on the other end. This page had no
                route to either, so a visitor (or crawler) arriving here from a
                plastic-recycling search reached the rest of the site only
                through the nav. */}
            <p className="mt-8 text-sm leading-relaxed text-ink/65">
              Eco-Filament is one of three Bin to Better programs, alongside{" "}
              <Link href="/bounce-back" className="text-ink underline underline-offset-4 hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                Bounce Back tennis-ball reuse for classrooms
              </Link>{" "}
              and{" "}
              <Link href="/tech-to-treasure" className="text-ink underline underline-offset-4 hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                Tech to Treasure e-waste workshops
              </Link>
              . Want to run cleanups where you live?{" "}
              <Link href="/chapter" className="text-ink underline underline-offset-4 hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                Start a Bin to Better chapter
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </Section>

      <Section className="bg-canvas">
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            /* Non-breaking hyphen (U+2011): at 375px the heading otherwise
               breaks inside the programme's name, "How Eco- / Filament Works". */
            title="How Eco‑Filament Works"
            align="left"
            tone="dark"
          />
        </Reveal>
        {/* Four steps in order, so an ordered list in one frame with hairline
            dividers, a 2×2 block on phones and a single row from `sm`. They
            were four loose boxes stacked full width on a phone, over 400px
            for four two-word titles, with nothing to say they were a sequence.
            The court rule after each number points on to the next step. */}
        <Reveal delay={60}>
          <ol className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-paper/15 bg-paper/15 sm:grid-cols-4">
            {["Collect Safely", "Sort and Clean", "Test Material", "Print Tools"].map((step, i, all) => (
              <li key={step} className="flex flex-col bg-canvas p-5 sm:p-6">
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="font-mono text-xs font-medium tabular-nums text-court">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < all.length - 1 ? (
                    <span className="h-px flex-1 bg-gradient-to-r from-court/50 to-transparent" />
                  ) : null}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-paper sm:text-xl">
                  {step}
                </h3>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={220}>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-paper/60">
            Cleanup work can involve sharp litter, heat, and machinery.
            Participants follow event-specific safety instructions, PPE
            guidance, and adult-supervision requirements.
          </p>
        </Reveal>
      </Section>

      {/* Cleanup photos — dark field band. Drop images into the slots below. */}
      <Section className="bg-field">
        <Reveal>
          <SectionHeading
            eyebrow="From the Cleanups"
            title="Out in the Parks"
            subtitle="Photos from park cleanups that collect and sort candidate material for reuse."
            align="left"
            tone="dark"
          />
        </Reveal>
        <Reveal delay={100}>
          <PhotoGrid photos={cleanupPhotos} aspect="portrait" tone="dark" />
        </Reveal>
      </Section>

      </main>


      <Footer />
    </>
  );
}
