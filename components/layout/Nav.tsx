"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks, programLinks } from "@/content/nav";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const programsButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Escape closes the open mobile menu and puts focus back on the toggle. The
  // panel is a disclosure that pushes the page down, not a modal, so it does
  // not trap focus; but it fills most of a phone's screen, and without this a
  // keyboard or switch user had to find the toggle again to put it away. The
  // listener is on the document because focus is usually on one of the links
  // inside the panel, not on the toggle, when someone wants out.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // usePathname is typed `string` but yields null outside a router context.
  const isActive = (href: string) => {
    if (!pathname) return false;
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");
  };

  const linkClass = (href: string) =>
    `link-underline text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas ${
      isActive(href) ? "text-canvas" : "text-ink hover:text-canvas"
    }`;

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="sticky top-0 z-50 border-b border-ink/10 bg-paper transition-[background-color,backdrop-filter,box-shadow] duration-300 ease-[var(--ease-out-hover)] data-[scrolled]:bg-paper/80 data-[scrolled]:backdrop-blur-md data-[scrolled]:shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
    >
      {/* Skip link — first focusable element on every page, so a keyboard or
          screen-reader user can jump the nav instead of tabbing the logo, the
          Programs menu, and every destination on each page load. Off-screen
          until focused. Targets the <main id="main-content"> each page renders. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-court focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
      >
        Skip to main content
      </a>

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 transition-[height] duration-300 ease-[var(--ease-out-hover)] data-[scrolled]:h-14 h-16">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 transition-transform duration-200 ease-[var(--ease-out-hover)] hover:scale-[1.04]"
        >
          {/* width/height are logo.webp's true intrinsic size (666x375). They
              were 120x30 — a 4:1 ratio the image does not have — so the box
              reserved before the file loaded was the wrong shape and the header
              shifted on every first paint. `images.unoptimized` is set, so
              these serve purely as the aspect-ratio hint; CSS does the sizing. */}
          <Image
            src="/logo.webp"
            alt="Bin to Better"
            width={666}
            height={375}
            priority
            className="h-[60px] w-auto"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex">
          {/* Programs dropdown — a disclosure: it opens on hover for pointer
              users and on click / Enter / Space for everyone, so it is
              reachable without a pointer. Closing is handled by Escape, by
              focus leaving the group, and by navigation.

              It deliberately does NOT open on focus. It used to, and that made
              the button fight itself: tabbing onto it expanded the menu, so the
              Enter press a keyboard or screen-reader user makes to open it
              collapsed it instead. Escape was broken by the same handler:
              moving focus from a menu link back to the button is a focus event
              inside the group, which re-opened the menu Escape had just
              closed. No `aria-haspopup` either: that announces a menu widget
              with arrow-key navigation, and this is a plain list of links. */}
          <div
            className="relative"
            onMouseEnter={() => setProgramsOpen(true)}
            onMouseLeave={() => setProgramsOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setProgramsOpen(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && programsOpen) {
                setProgramsOpen(false);
                programsButtonRef.current?.focus();
              }
            }}
          >
            <button
              ref={programsButtonRef}
              type="button"
              className="link-underline inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
              aria-expanded={programsOpen}
              aria-controls="programs-menu"
              onClick={() => setProgramsOpen((v) => !v)}
            >
              Programs
              {/* A real chevron. This was previously the literal letter "v",
                  which rendered in the body font as a lowercase v sitting next
                  to the label rather than as a disclosure arrow. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`size-3 transition-transform duration-200 ease-[var(--ease-out-hover)] ${
                  programsOpen ? "rotate-180" : ""
                }`}
              >
                <path d="M3 4.5 6 7.5 9 4.5" />
              </svg>
            </button>
            <div
              id="programs-menu"
              className={`absolute left-0 top-full pt-2 transition-[opacity,transform,translate,scale] duration-200 ease-[var(--ease-out-hover)] ${
                programsOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-1 opacity-0"
              }`}
            >
              <div className="w-52 rounded-[3px] border border-ink/10 bg-paper p-2 shadow-lg">
                {programLinks.map((p, i) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="block rounded-[2px] px-3 py-2 text-sm text-ink transition-all duration-200 ease-[var(--ease-out-hover)] hover:bg-canvas/5 hover:text-canvas hover:translate-x-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
                    style={{ transitionDelay: `${i * 30}ms` }}
                    onClick={() => setProgramsOpen(false)}
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}

          <Link
            href="/donate"
            className="inline-flex items-center rounded-[3px] bg-court px-4 py-2 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-[transform,translate,scale,box-shadow,filter] duration-200 ease-[var(--ease-out-hover)] hover:-translate-y-[1px] hover:brightness-95 hover:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.18)] active:translate-y-[1px] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
          >
            Donate
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          className="relative flex h-10 w-10 items-center justify-center md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className="absolute block h-[2px] w-6 bg-ink transition-transform duration-300 ease-[var(--ease-out-hover)]"
            style={{ transform: open ? "translateY(0) rotate(45deg)" : "translateY(-6px)" }}
          />
          <span
            className="absolute block h-[2px] w-6 bg-ink transition-opacity duration-200"
            style={{ opacity: open ? 0 : 1 }}
          />
          <span
            className="absolute block h-[2px] w-6 bg-ink transition-transform duration-300 ease-[var(--ease-out-hover)]"
            style={{ transform: open ? "translateY(0) rotate(-45deg)" : "translateY(6px)" }}
          />
        </button>
      </nav>

      {/* Mobile panel. `inert` while collapsed: the panel is only visually
          hidden (0fr rows + opacity), so without it every link inside stays in
          the tab order and keyboard users tab into an invisible menu. */}
      <div
        id="mobile-menu"
        inert={!open}
        className="grid overflow-hidden border-t border-ink/10 transition-[grid-template-rows] duration-300 ease-[var(--ease-out-hover)] md:hidden"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="min-h-0">
          <div className="bg-paper px-6 py-4">
            {[
              ...programLinks,
              ...navLinks,
            ].map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className="block py-2.5 text-sm text-ink transition-all duration-300 ease-[var(--ease-out-hover)] hover:text-canvas"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(-4px)",
                  transitionDelay: open ? `${i * 30}ms` : "0ms",
                }}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/donate"
                className="inline-flex items-center rounded-[3px] bg-court px-4 py-2 text-sm font-medium text-ink transition-[transform,translate,scale,filter] duration-200 ease-[var(--ease-out-hover)] hover:-translate-y-[1px] hover:brightness-95 active:translate-y-[1px] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
              >
                Donate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
