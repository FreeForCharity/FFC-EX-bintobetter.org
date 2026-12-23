import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  programServiceSchema,
} from "@/content/structured-data";
import { bounceBackFaq, bounceBackFaqSchema } from "@/content/bounce-back-faq";
import Link from "next/link";
import { PhotoGrid } from "@/components/ui/PhotoGrid";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmailActions } from "@/components/ui/EmailActions";
import { Reveal } from "@/components/motion/Reveal";
import { StatReveal } from "@/components/motion/StatReveal";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  route: "/bounce-back",
  title: "Free Tennis Balls for Classroom Chair Legs",
  description:
    "Teachers can request free repurposed tennis balls for chair legs — quieter classrooms, protected floors. Over 74,000 balls repurposed for schools and shelters.",
  image: "/og/bounce-back.jpg",
  imageAlt:
    "A Bin to Better volunteer and a teacher in front of the Grimmer Elementary welcome banner",
});

const whatWeDo = [
  {
    title: "Collection",
    desc: "During active collection months, our team collects used balls from local clubs and academies.",
  },
  {
    title: "Reuse",
    desc: "Usable balls are prepared for schools as chair-leg covers, animal shelters as enrichment toys, and assisted living centers as walker-leg covers.",
  },
  {
    title: "Impact",
    desc: "The project has repurposed more than 74,000 tennis balls and donated more than 30,000 to organizations that can use them effectively.",
  },
];

// Google Photos albums with the full sets of collection & donation photos.
const ALBUMS = [
  { label: "Shelter drop-offs", href: "https://photos.app.goo.gl/jUviwYsVCJvxj58V9" },
  { label: "School drop-offs", href: "https://photos.app.goo.gl/iqMFCXFXN2S3SBaGA" },
  { label: "Club pickups", href: "https://photos.app.goo.gl/L71iBGJFoewJBT316" },
];

// Two photos pulled from each album above.
const projectPhotos = [
  { src: "/bounce-back/club-court-pickup.webp", alt: "A volunteer tying off a bag of used tennis balls collected courtside at a tennis club" },
  { src: "/bounce-back/club-clubhouse-pickup.webp", alt: "A volunteer carrying a full bag of collected tennis balls out of a club clubhouse" },
  { src: "/bounce-back/shelter-collected-bag.webp", alt: "A volunteer holding a bag of collected tennis balls before an animal shelter drop-off" },
  { src: "/bounce-back/shelter-intake-bin.webp", alt: "Bags of tennis balls being unloaded into an intake bin at an animal shelter front desk" },
  { src: "/bounce-back/school-teacher-box.webp", alt: "A volunteer handing a box of tennis balls to a teacher at an elementary school" },
  { src: "/bounce-back/school-classroom-handoff.webp", alt: "A volunteer and a teacher with a bag of tennis balls delivered to her classroom" },
];

export default function BounceBackPage() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <JsonLd
        data={[
          breadcrumbSchema("Bounce Back Project", "/bounce-back"),
          bounceBackFaqSchema(),
          programServiceSchema({
            name: "Bounce Back: free repurposed tennis balls",
            description:
              "Used tennis balls collected from clubs and academies, cut to fit chair legs, and donated free to schools, animal shelters, and assisted living centers.",
            route: "/bounce-back",
            serviceType: "Material reuse and donation",
            audience: "Teachers, schools, animal shelters, and assisted living centers",
            // Matches the "Where do you deliver tennis balls?" answer below.
            areas: [
              "San Francisco Bay Area, California",
              "San Diego, California",
              "College Station, Texas",
            ],
          }),
        ]}
      />

      {/* ── Hero ───────────────────────────────────────────── */}
      <Section className="bg-canvas text-paper">
        <Reveal>
          <SectionHeading
            eyebrow="Project Spotlight"
            title="Bounce Back Project"
            as="h1"
            subtitle="Giving used tennis balls a second life in schools, animal shelters, and assisted living."
            align="left"
            tone="dark"
          />
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* Left — text content */}
          <div className="space-y-10">
            <Reveal delay={100}>
              <div>
                <h2 className="font-display text-2xl font-bold text-paper mb-3">
                  The Focus of Our Efforts
                </h2>
                <p className="text-paper/70 leading-relaxed">
                  Tennis balls are often discarded while they still have useful
                  life left in them. The Bounce Back Project reduces waste by
                  collecting used balls, sorting them, and donating usable
                  materials to organizations that can put them to work.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div>
                <h2 className="font-display text-2xl font-bold text-paper mb-4">
                  What We Do
                </h2>
                <ul className="space-y-5">
                  {whatWeDo.map((item) => (
                    <li key={item.title} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-court"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2.5 8.5L6.5 12.5L13.5 4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="text-paper/70 leading-relaxed">
                        <strong className="text-paper">{item.title}:</strong>{" "}
                        {item.desc}
                      </p>
                    </li>
                  ))}
                  <li className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-court"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2.5 8.5L6.5 12.5L13.5 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <p className="text-paper/70 leading-relaxed">
                      <strong className="text-paper">Get Involved:</strong> Clubs
                      interested in participating can visit the{" "}
                      <Link
                        href="/partners"
                        className="text-court underline underline-offset-4 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
                      >
                        Partners page
                      </Link>{" "}
                      or contact us directly to arrange a pickup.
                    </p>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* The NBC Bay Area report is about this programme, but it was
                only reachable from /achievements, which nothing on this page
                linked to. The sibling programmes had no in-content link
                either. Link text names the destination, so it still makes
                sense read out of context. */}
            <Reveal delay={240}>
              <p className="text-paper/70 leading-relaxed">
                NBC Bay Area featured Bounce Back in September 2026:{" "}
                <Link href="/achievements" className="text-court underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court">
                  see the NBC Bay Area feature and our awards
                </Link>
                . Bounce Back is one of three Bin to Better programs, with{" "}
                <Link href="/tech-to-treasure" className="text-court underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court">
                  Tech to Treasure e-waste workshops
                </Link>{" "}
                and{" "}
                <Link href="/eco-filament" className="text-court underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court">
                  Eco-Filament plastic recycling
                </Link>
                .
              </p>
            </Reveal>

            <Reveal delay={280}>
              <EmailActions
                tone="dark"
                actions={[
                  {
                    label: "Request a Pickup",
                    subject: "Bounce Back Pickup Request",
                    variant: "light",
                  },
                  {
                    label: "Request Tennis Balls",
                    subject: "Tennis Ball Recipient Request",
                    variant: "onDark",
                  },
                ]}
              />
            </Reveal>
          </div>

          {/* Right - impact summary */}
          <Reveal delay={300}>
            <div className="border border-paper/15 bg-field rounded-[3px] p-8 text-center flex min-h-80 flex-col items-center justify-center gap-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
                Impact to Date
              </p>
              <p className="font-mono text-[clamp(3rem,8vw,5rem)] font-medium tabular-nums text-court leading-none">
                <StatReveal value="74k+" />
              </p>
              <p className="font-mono text-sm font-medium uppercase tracking-[0.1em] text-paper/70">
                Tennis Balls Repurposed
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ── For Teachers ───────────────────────────────────── */}
      {/* Placed directly after the hero, above the photo gallery: teachers
          landing from a search are here to find out whether they can get balls
          and how, and that answer should not be below a gallery. */}
      <Section className="bg-paper">
        <Reveal>
          <SectionHeading
            eyebrow="For Teachers"
            title="Free Tennis Balls for Classroom Chair Legs"
            subtitle="Chair legs dragging across the floor are a constant source of classroom noise. We cut used tennis balls to fit chair legs and donate them to schools, animal shelters, and assisted living centers."
            tone="light"
            align="left"
          />
        </Reveal>

        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
          {bounceBackFaq.map((item, i) => (
            <Reveal key={item.question} delay={60 + i * 40}>
              <div>
                <h3 className="text-lg font-bold leading-snug text-ink">
                  {item.question}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/70">{item.answer}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={320}>
          <div className="mt-12">
            <EmailActions
              actions={[
                {
                  label: "Request Tennis Balls for Your Classroom",
                  subject: "Tennis Ball Request for My Classroom",
                },
              ]}
              note="Click to copy our address and the subject line to use. You can also write to us directly:"
            />
          </div>
        </Reveal>
      </Section>

      {/* ── Photo Gallery ──────────────────────────────────── */}
      <Section className="bg-paper" continues>
        <Reveal>
          <SectionHeading
            eyebrow="In the Field"
            title="Project Photos"
            tone="light"
            align="left"
          />
        </Reveal>
        <Reveal delay={80}>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
              Pickups &amp; Drop-offs
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {ALBUMS.map((album) => (
                <a
                  key={album.href}
                  href={album.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-ink underline underline-offset-4 transition-colors hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {album.label}
                </a>
              ))}
            </div>
          </div>
          <PhotoGrid photos={projectPhotos} aspect="portrait" />
        </Reveal>
      </Section>

      <BackToTop />
      </main>


      <Footer />
    </>
  );
}
