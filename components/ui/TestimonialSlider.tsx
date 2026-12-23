"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

interface TestimonialSliderProps {
  items: TestimonialItem[];
}

export function TestimonialSlider({ items }: TestimonialSliderProps) {
  const [current, setCurrent] = useState(0);
  const reduced = usePrefersReducedMotion();
  // `hovered` is incidental (pointer/focus is over the carousel); `playing` is
  // the visitor's explicit choice via the pause control. WCAG 2.2.2 requires
  // the second: hover-to-pause is not a mechanism a keyboard or touch user can
  // rely on, and the rotation starts automatically and lasts more than 5s.
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      setCurrent((index + items.length) % items.length);
    },
    [items.length]
  );

  const prev = () => goTo(current - 1);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  const rotating = playing && !hovered && !reduced;

  useEffect(() => {
    if (!rotating) return;
    intervalRef.current = setInterval(next, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [rotating, next]);

  const item = items[current];
  if (!item) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Testimonials"
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      // React focus events bubble, so tabbing between the carousel's own
      // controls fires blur-then-focus and would momentarily clear `hovered` —
      // re-arming rotation and resetting the 6s interval mid-interaction.
      // Only treat focus that actually leaves the section as leaving.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false);
      }}
    >
      {/* Every testimonial is also laid out, invisibly, in the same grid cell
          as the one on show, so the panel is always as tall as the longest
          quote. Without that the panel resized on every rotation (the quotes
          differ in height by hundreds of pixels on a phone), and the controls
          and the whole page below them jumped every six seconds. The sizers
          are `invisible` and aria-hidden, so they are neither seen, announced,
          nor part of the live region's text; the visible slide is the only
          blockquote in the accessibility tree, exactly as before. */}
      {/* ARIA APG carousel pattern: announce slide changes only while rotation
          is stopped. A live region that fires during auto-rotation talks over
          the visitor every 6 seconds. */}
      <div
        className="grid rounded-md border border-ink/10 bg-paper px-6 py-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:px-8 sm:py-10"
        aria-live={rotating ? "off" : "polite"}
        aria-atomic="true"
      >
        {items.map((sizer, i) => (
          <div
            key={`sizer-${i}`}
            aria-hidden="true"
            className="invisible col-start-1 row-start-1 flex flex-col gap-6"
          >
            <p className="text-base leading-relaxed sm:text-lg lg:text-xl">
              &ldquo;{sizer.quote}&rdquo;
            </p>
            <div className="border-t pt-5">
              <p className="font-mono text-sm font-medium">{sizer.author}</p>
              <p className="mt-0.5 font-mono text-xs">{sizer.role}</p>
            </div>
          </div>
        ))}
        {/* Keyed on the index so each new slide mounts and fades in (200ms,
            opacity only; the global reduced-motion rule removes it). */}
        <blockquote
          key={current}
          className="col-start-1 row-start-1 flex flex-col justify-between gap-6 animate-in fade-in duration-200"
        >
          <p className="text-base leading-relaxed text-ink/80 sm:text-lg lg:text-xl">
            &ldquo;{item.quote}&rdquo;
          </p>
          <footer className="border-t border-ink/10 pt-5">
            <p className="font-mono text-sm font-medium text-ink">{item.author}</p>
            <p className="mt-0.5 font-mono text-xs text-sage">{item.role}</p>
          </footer>
        </blockquote>
      </div>

      <div className="mt-6 flex items-center justify-start gap-4">
        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="rounded-[3px] border border-ink/20 p-2 text-ink transition-colors hover:border-court hover:text-court focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 12L6 8l4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Each dot is a 24x24 button with the visible bar drawn inside it.
            The buttons used to BE the bars: 6px tall, 6px wide (24px when
            current), 8px apart — far under the 24x24 CSS px minimum target
            of WCAG 2.5.8, and too close together for the spacing exception,
            so on a phone a tap easily landed on the neighbouring dot. Sized
            this way the buttons sit edge to edge with no gap, which puts the
            dots' centres exactly 24px apart; the bar look is unchanged. */}
        <div className="flex">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              className="group/dot flex size-6 items-center justify-center rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-court"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-[2px] transition-[width,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  i === current ? "w-6 bg-court" : "w-1.5 bg-ink/20 group-hover/dot:bg-ink/40"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next testimonial"
          className="rounded-[3px] border border-ink/20 p-2 text-ink transition-colors hover:border-court hover:text-court focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* WCAG 2.2.2 (Pause, Stop, Hide). Hidden when prefers-reduced-motion
            is set, because nothing is rotating for it to stop. */}
        {!reduced && (
          <button
            onClick={() => setPlaying((p) => !p)}
            aria-label={
              playing ? "Pause testimonial rotation" : "Resume testimonial rotation"
            }
            aria-pressed={!playing}
            className="ml-auto rounded-[3px] border border-ink/20 p-2 text-ink transition-colors hover:border-court hover:text-court focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              {playing ? (
                <path
                  d="M6 3v10M10 3v10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M5 3l8 5-8 5V3z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
