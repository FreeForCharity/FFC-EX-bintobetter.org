import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/content/structured-data";
import { chapterFaq, chapterFaqSchema } from "@/content/chapter-faq";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { FormGate } from "@/components/ui/FormGate";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  route: "/chapter",
  title: "Start a Chapter at Your School",
  description:
    "Bring Bin to Better to your school or community. Chapters now run from Mountain House, CA to Kano City and Delhi. Apply to lead local collections, workshops, and cleanups.",
  image: "/og/chapter.jpg",
  imageAlt:
    "Students and parents gathered around a table as a volunteer shows them parts at a Tech to Treasure workshop",
});

// The three things an applicant has to square away, in the order they come up.
// They were three identical boxes in a row, which read as parallel options
// rather than as a sequence; numbering them and putting them on their own band
// lets the hero stay about the ask and the steps read as steps.
const steps = [
  {
    title: "Eligibility",
    body: "Students should have guardian or school-advisor support when required locally.",
  },
  {
    title: "Commitment",
    body: "Chapters coordinate projects, report impact, follow logo/name rules, and communicate monthly during active periods.",
  },
  {
    title: "Application",
    body: "The Google Form asks about location, team, program interests, advisor support, and expected launch timeline.",
  },
];

// What a new chapter gets from us. Previously the tail of the hero paragraph;
// as a list it is something an applicant can scan.
const support = [
  "Onboarding",
  "Templates",
  "Impact tracking",
  "Partner outreach materials",
  "Regular check-ins",
];

const applyButtonClass =
  "inline-flex items-center rounded-[3px] bg-court px-5 py-2.5 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-[transform,translate,scale,box-shadow,filter] duration-200 ease-[var(--ease-out-hover)] hover:-translate-y-[1px] hover:brightness-95 hover:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.18)] active:translate-y-[1px] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2";

// The newest chapters, as each launch was announced on the organisation's
// Instagram. Deliberately framed on the page as "newest", not as the full list:
// the homepage counts 26 chapters, and listing only these five as though they
// were all of them would contradict it. Cities only — the student directors
// are minors and their names are not published here.
const newestChapters = [
  { city: "Mountain House, California", note: "Announced September 2026" },
  { city: "Kano City, Nigeria", note: "Announced September 2026" },
  { city: "Delhi, India", note: "Announced November 2026" },
  { city: "San Diego, California", note: "Runs Bounce Back · November 2026" },
  { city: "College Station, Texas", note: "Runs Bounce Back · December 2026" },
];

export default function Chapter() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <JsonLd
        data={[
          breadcrumbSchema("Start a Chapter", "/chapter"),
          chapterFaqSchema(),
        ]}
      />

      <Section className="bg-canvas">
        <Reveal>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
              Start a Chapter
            </p>
          </div>
          <h1 className="font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.95] tracking-tight text-paper text-balance">
            Chapter Applications
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-paper/70 leading-relaxed">
            Want to bring Bin to Better to your own community? Become a Chapter
            Director and lead local collection drives, workshops, and outreach.
          </p>
          <div className="mt-8">
            <FormGate
              href="https://forms.gle/uYgLC6x7NCxwbada9"
              what="the chapter application"
              className={`${applyButtonClass} focus-visible:outline-paper`}
            >
              Apply to lead a chapter
            </FormGate>
          </div>
          <div className="mt-10 max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-paper">
              Where We Are
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-paper/65">
              Bin to Better started in the San Francisco Bay Area, which is
              still home base for our collections, workshops, and cleanups.
              Chapters have since started across the United States and abroad.
              Our newest:
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {newestChapters.map((chapter) => (
                <li key={chapter.city} className="border-l-2 border-court pl-4">
                  <p className="font-medium text-paper">{chapter.city}</p>
                  <p className="mt-0.5 font-mono text-xs text-paper/55">
                    {chapter.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      <Section className="bg-paper">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-6 shrink-0 bg-sage" aria-hidden="true" />
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
                  Before you apply
                </p>
              </div>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
                Three things to have in place
              </h2>
            </Reveal>

            {/* role="list": Tailwind removes list markers, and Safari/VoiceOver then
                drops list semantics; the explicit role restores them. */}
            <ol role="list" className="mt-8 grid gap-px overflow-hidden rounded-md border border-ink/10 bg-ink/10 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title} className="h-full">
                  <Reveal delay={i * 70} className="h-full">
                    <div className="flex h-full flex-col bg-paper p-6">
                      <span
                        className="font-mono text-xs font-medium tabular-nums text-sage"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/65">
                        {step.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Bottom-aligned so the panel lines up with the step row rather
              than with the heading above it. */}
          <Reveal delay={120} className="lg:self-end">
            <aside className="rounded-md border-l-2 border-l-court bg-ink/[0.03] p-6">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink">
                What we provide
              </h2>
              <ul role="list" className="mt-4 space-y-3">
                {support.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink/80">
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-0.5 shrink-0 text-sage"
                    >
                      <path
                        d="M2.5 8.5L6.5 12.5L13.5 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-14 flex flex-col gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-ink/60">
              Applications are currently open. Reviews are handled by the Bin to
              Better leadership team. If you cannot use Google Forms, email us at{" "}
              <a
                href="mailto:outreach@bintobetter.org"
                className="text-ink underline underline-offset-4 hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                outreach@bintobetter.org
              </a>
              .
            </p>
            <div className="shrink-0">
              <FormGate
                href="https://forms.gle/uYgLC6x7NCxwbada9"
                what="the chapter application"
                className={`${applyButtonClass} focus-visible:outline-ink`}
              >
                Apply to lead a chapter
              </FormGate>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Questions people search before applying. The FAQPage markup above is
          built from the same array, so what is marked up is exactly what is
          shown — see content/chapter-faq.ts. */}
      <Section className="bg-paper">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="Starting a Chapter: FAQ"
            tone="light"
            align="left"
          />
        </Reveal>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
          {chapterFaq.map((item, i) => (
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
      </Section>

      </main>


      <Footer />
    </>
  );
}
