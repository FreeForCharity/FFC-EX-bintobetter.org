import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/content/structured-data";
import Image from "next/image";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Mail } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { site, pageMetadata } from "@/content/site";
import {
  partnerLogos,
  whyPartner,
  corporatePartners,
  tennisClubs,
  animalShelters,
} from "@/content/partners";

export const metadata: Metadata = pageMetadata({
  route: "/partners",
  title: "Partners: Tennis Clubs, Schools & Shelters",
  description:
    "The tennis clubs, academies, schools, animal shelters, and businesses that collect and receive materials with Bin to Better. Partner with us or host a collection.",
  image: "/og/partners.jpg",
  imageAlt:
    "A bag of collected tennis balls being handed over at a partner drop-off",
});

const CONTACT_EMAIL = site.email;

export default function Partners() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <JsonLd data={breadcrumbSchema("Partners", "/partners")} />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <Section className="bg-canvas text-paper">
        <Reveal>
          <SectionHeading
            eyebrow="Our Partners"
            title="Partners"
            as="h1"
            standalone
            subtitle="Our mission wouldn't be possible without the support of our partners. We collaborate with tennis clubs, academies, schools, and animal shelters to collect materials and ensure they are put to good use."
            tone="dark"
            align="left"
          />
        </Reveal>
      </Section>

      <Section className="bg-paper">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-6 shrink-0 bg-sage" aria-hidden="true" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
              Our Partners
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          {/* Column counts are all divisors of the twelve logos (2/3/4/6), so
              every breakpoint ends on a full row; five-up left two tiles
              stranded under a row of five. Each logo is fitted into the same
              box rather than capped by height alone, which let wide marks run
              tiny and square ones loom.

              On devices that can hover, the wall sits in greyscale and a tile
              comes into colour when pointed at: a dozen unrelated palettes
              side by side otherwise compete with each other and with the page.
              Touch devices have no hover to undo it, so they always get colour. */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
            {partnerLogos.map((logo) => (
              <div
                key={logo.src}
                className="group flex h-full flex-col items-center justify-between gap-4 rounded-md border border-ink/10 bg-paper p-4 transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out-hover)] hover:border-ink/25 hover:shadow-[0_10px_28px_-16px_rgba(0,0,0,0.22)]"
              >
                <div className="relative h-20 w-full">
                  {/* Empty alt in both cases. A named logo has its name printed
                      right underneath, so alt text repeating it made screen
                      readers say every partner twice in a row; an unnamed
                      one is decorative until it is identified (see
                      content/partners.ts). */}
                  <Image
                    src={logo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 160px, (min-width: 640px) 25vw, 45vw"
                    className="object-contain transition-[filter,opacity,transform,translate,scale] duration-300 ease-[var(--ease-out-hover)] group-hover:scale-[1.04] [@media(hover:hover)]:opacity-75 [@media(hover:hover)]:grayscale group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
                {logo.name ? (
                  <p className="text-center text-xs font-medium leading-snug text-ink/65 transition-colors duration-200 group-hover:text-ink">
                    {logo.name}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* ── Business Partners ─────────────────────────────────── */}
      <Section className="bg-paper" continues>
        <Reveal>
          <SectionHeading
            eyebrow="Corporate Partners"
            title="Business Partners"
            tone="light"
            align="left"
          />
        </Reveal>

        {corporatePartners.map((partner, i) => (
          <Reveal key={partner.name} delay={i * 100}>
            <div className="mt-6 flex flex-col gap-6 rounded-md border border-ink/10 p-6 sm:p-8 md:flex-row md:items-center md:gap-10">
              {/* Logo — large and prominent, but inside a fixed frame. Sized by
                  width alone, a square mark (Sun Dragon) rendered at the full
                  column width and came out nearly 300px tall, making its card
                  twice the height of the wordmark cards beside it. Every logo
                  now fits the same box, so the three cards share a rhythm.
                  Empty alt: the heading beside it names the partner, and the
                  logo adds nothing a screen reader user does not hear from
                  that heading a moment later. */}
              <div className="relative h-28 w-full shrink-0 sm:h-32 md:h-36 md:w-72">
                <Image
                  src={partner.logo}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 288px, 90vw"
                  className="object-contain object-left md:object-center"
                />
              </div>

              {/* Text */}
              <div className="flex-1">
                {partner.sponsorUrl ? (
                  <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
                    Sponsor
                  </p>
                ) : null}
                <h3 className="font-display text-2xl font-bold text-ink">
                  {partner.sponsorUrl ? (
                    <a
                      href={partner.sponsorUrl}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="underline underline-offset-4 hover:text-canvas transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      {partner.name}
                    </a>
                  ) : (
                    partner.name
                  )}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/60 italic">
                  {/* Linkify the contact email only when the note actually
                      mentions it — otherwise render the note verbatim. */}
                  {partner.note.includes(CONTACT_EMAIL) ? (
                    <>
                      {partner.note.split(CONTACT_EMAIL)[0]}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-ink underline underline-offset-4 hover:text-canvas transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      {partner.note.split(CONTACT_EMAIL)[1]}
                    </>
                  ) : (
                    partner.note
                  )}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </Section>

      {/* ── Tennis Clubs & Animal Shelters ────────────────────── */}
      <Section className="bg-canvas text-paper">
        <div className="grid gap-10 md:grid-cols-2">
          {/* Tennis Clubs */}
          <Reveal>
            <div className="border border-paper/10 rounded-[3px] p-8 h-full">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
                  Collection Partners
                </p>
              </div>
              <h3 className="font-display text-2xl font-bold text-paper mb-6">
                Tennis Clubs &amp; Academies
              </h3>
              <ul className="flex flex-col divide-y divide-paper/10">
                {tennisClubs.map((club) => (
                  <li
                    key={club}
                    className="py-3 text-sm leading-relaxed text-paper/70"
                  >
                    {club}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Animal Shelters */}
          <Reveal delay={100}>
            <div className="border border-paper/10 rounded-[3px] p-8 h-full">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
                  Distribution Partners
                </p>
              </div>
              <h3 className="font-display text-2xl font-bold text-paper mb-6">
                Animal Shelters &amp; Pet Services
              </h3>
              <ul className="flex flex-col divide-y divide-paper/10">
                {animalShelters.map((shelter) => (
                  <li
                    key={shelter}
                    className="py-3 text-sm leading-relaxed text-paper/70"
                  >
                    {shelter}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-field">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Why Partner"
                title="Why partner with us"
                tone="dark"
                align="left"
              />
            </Reveal>
            <Reveal delay={80}>
              <ul className="mt-2 flex max-w-2xl flex-col gap-4">
                {whyPartner.map((bullet, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-[2rem_1fr] gap-4 border-t border-paper/15 pt-4"
                  >
                    <span className="mt-1 font-mono text-xs font-medium tabular-nums text-court">
                      0{i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-paper/80">
                      {bullet}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="border border-paper/10 rounded-[3px] p-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
                  Get Involved
                </p>
              </div>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-paper leading-tight text-balance">
                Become a partner
              </h2>
              <p className="mt-4 text-base leading-relaxed text-paper/70">
                Write to us to coordinate collections, donations, workshops, or
                reuse opportunities. We usually reply within a few school days.
              </p>
              <div className="mt-8">
                <Button
                  href={`mailto:${site.email}?subject=${encodeURIComponent("Partnership Inquiry")}`}
                  variant="light"
                  icon={<Mail className="size-4" />}
                >
                  Get in Touch
                </Button>
                <CopyEmail
                  tone="dark"
                  className="mt-4"
                  label="Click to copy our address:"
                />
              </div>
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
