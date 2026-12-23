"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

// A page has to be at least this many screens tall before the button is worth
// having, and the visitor has to have scrolled this many screens down before it
// appears. Measured live rather than decided per page, because the same page
// can be a short scroll on a desktop and a very long one on a phone: Tech to
// Treasure is about nine desktop screens but sixteen phone screens, while
// Bounce Back only crosses the line on a phone.
const MIN_PAGE_SCREENS = 5;
const SHOW_AFTER_SCREENS = 1.5;

/**
 * A "back to top" control for the site's longest pages.
 *
 * Fixed bottom-right, 44px square (the minimum comfortable touch target), in
 * the canvas/court palette with a lift shadow so it reads on both the paper
 * and the dark bands it floats over. It fades and rises into place (200ms,
 * opacity and transform only); reduced-motion visitors get no transition and
 * an instant jump rather than a smooth scroll.
 *
 * While it is hidden it is also out of the tab order and the accessibility
 * tree. Once used it stays visible for as long as it has focus, so a keyboard
 * user's focus is never left on an element that has just vanished; it hides
 * as soon as focus moves on.
 */
export function BackToTop() {
  const reduced = usePrefersReducedMotion();
  const [scrolledFar, setScrolledFar] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const screen = window.innerHeight;
      const longPage =
        document.documentElement.scrollHeight >= screen * MIN_PAGE_SCREENS;
      setScrolledFar(longPage && window.scrollY > screen * SHOW_AFTER_SCREENS);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const visible = scrolledFar || focused;

  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? 0 : -1}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onClick={() =>
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
      }
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 inline-flex size-11 items-center justify-center rounded-[3px] border border-paper/15 bg-canvas text-court shadow-[var(--shadow-lift)] transition-[opacity,transform,translate,scale,border-color] duration-200 ease-[var(--ease-out-hover)] hover:-translate-y-[2px] hover:border-court/60 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court sm:right-8 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 13V3.5M3.75 7.5 8 3.25l4.25 4.25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
