import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { programsPreview } from "@/content/home";

// Someone landing here followed an old link or mistyped one, and almost
// always wanted one of a handful of places: a programme, a way to help, or the
// donation page. The page used to offer only "Home" and "Get Involved", which
// sends the visitor back to the top of the funnel to start over. It now lays
// out the destinations people actually come for, so a dead link costs one
// click rather than a hunt through the nav.
export default function NotFound() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <Section className="bg-canvas">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
              Error 404
            </p>
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.02] tracking-tight text-paper">
            Page not found
          </h1>
          <p className="mt-5 text-base leading-relaxed text-paper/70 sm:text-lg">
            The link may be out of date: the site was reorganized around our
            programs, impact, getting involved, and support. Pick up from one of
            the places below.
          </p>
        </div>

        {/* The three programmes, as a numbered list of whole-card links. */}
        <nav aria-label="Our programs" className="mt-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-paper/50">
            Our programs
          </p>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {programsPreview.map((p, i) => (
              <li key={p.href} className="h-full">
                <Link
                  href={p.href}
                  className="group flex h-full flex-col rounded-md border border-paper/15 bg-field p-5 transition-[transform,translate,scale,border-color,box-shadow] duration-200 ease-[var(--ease-out-hover)] hover:-translate-y-[2px] hover:border-court/50 hover:shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-court/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-3 font-display text-xl font-bold text-paper">
                    {p.title}
                  </span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-paper/65">
                    {p.blurb}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-court">
                    {p.cta}
                    <ArrowRight className="size-3.5 transition-transform duration-200 ease-[var(--ease-out-hover)] group-hover:translate-x-[3px]" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/get-involved" withArrow>
            Get Involved
          </Button>
          <Button href="/donate" variant="onDark">
            Donate
          </Button>
          <Button href="/" variant="onDark">
            Back to the homepage
          </Button>
        </div>
      </Section>
      </main>

      <Footer />
    </>
  );
}
