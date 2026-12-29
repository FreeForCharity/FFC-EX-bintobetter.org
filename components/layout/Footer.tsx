import Link from "next/link";
import Image from "next/image";
import { site, copyright } from "@/content/site";
import { navLinks, programLinks } from "@/content/nav";

export function Footer() {
  return (
    // `role="contentinfo"` is explicit rather than implied. A <footer> scoped to
    // a <blockquote>/<article>/<section> is NOT contentinfo per HTML-AAM, and
    // the testimonial slider renders exactly that (a <footer> for quote
    // attribution) earlier in the DOM — so anything selecting the page footer
    // by tag alone finds the wrong element. Naming the role makes the real
    // site footer unambiguous to assistive tech and to the compliance smoke.
    <footer role="contentinfo" className="bg-canvas text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-3">
        {/* Brand */}
        <div>
          <span className="inline-flex rounded-md bg-paper p-2 transition-transform duration-300 ease-[var(--ease-out-hover)] hover:scale-[1.03]">
            {/* True intrinsic size — see the note in Nav.tsx. */}
            <Image
              src="/logo.webp"
              alt="Bin to Better"
              width={666}
              height={375}
              className="h-[30px] w-auto"
            />
          </span>
          <p className="mt-4 max-w-xs text-sm text-paper/60 leading-relaxed">
            {site.tagline}
          </p>
        </div>

        {/* Explore.
            The column headings are <h2>, not the <h4> they used to be. The
            footer is a top-level landmark, a sibling of <main> rather than a
            subsection of whatever the page's last <h2> was, so its headings sit
            at the same level as the page's own sections. An <h4> here skipped
            a level on every page; screen-reader users moving by heading read
            that as content missing in between. The look is set entirely by the
            classes, so the change is invisible. */}
        <div>
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court mb-4">
            Explore
          </h2>
          <ul className="space-y-2 text-sm text-paper/70">
            {[
              ...navLinks,
              ...programLinks,
              { label: "Donate", href: "/donate" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="link-underline inline-block transition-colors hover:text-court"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court mb-4">
            Contact
          </h2>
          <ul className="space-y-2 text-sm text-paper/70">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="link-underline inline-block transition-colors hover:text-court"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-block transition-colors hover:text-court"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-block transition-colors hover:text-court"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/*
        Policy links live in their own row rather than the Explore column so
        they are present in every footer regardless of how Explore is edited.
        The upstream post-deploy compliance smoke asserts a footer containing
        /privacy-policy and /terms-of-service — see post-deploy-smoke.yml.
      */}
      <div className="border-t border-paper/10 px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center font-mono text-xs tracking-wide text-paper/60">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Service", href: "/terms-of-service" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="transition-colors hover:text-court focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/*
            No sponsoring-entity or tax-identification line here on purpose. Donations run
            through PledgeIt, whose checkout names the payment recipient; a
            second, possibly different entity stated in the footer would be a
            tax claim we cannot stand behind. /terms-of-service points at the
            checkout language instead.
          */}
          <p>{copyright}</p>
          <p>
            Website supported by{" "}
            <a href="https://freeforcharity.org" target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-court">
              Free For Charity
            </a>
            {" | "}
            <a href="https://github.com/FreeForCharity/FFC-EX-bintobetter.org#manage-this-site" rel="noopener" className="underline transition-colors hover:text-court">
              Manage this site
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
