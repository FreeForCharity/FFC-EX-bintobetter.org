"use client";

import { useEffect, useRef } from "react";

interface CursorSpotlightProps {
  /** Radius of the spotlight glow */
  radius?: number;
  /** Glow color (CSS color). Defaults to brand court. */
  color?: string;
  className?: string;
}

/**
 * Pointer-following radial glow overlay. Mount inside a `relative` parent.
 * Disabled on touch-only devices and when prefers-reduced-motion is set.
 *
 * The glow is absolutely positioned, so it covers its containing block (the
 * nearest positioned ancestor), not necessarily its DOM parent. On the
 * homepage those differ: <Section> wraps its children in a centred,
 * max-width column, so the parent is that column while the glow spans the
 * whole hero. Listening on the parent meant the glow only reacted inside the
 * column, and measuring from the parent offset it sideways by the column's
 * margin. Both now use the glow's own box: events come from its containing
 * block, and coordinates are measured from the glow itself.
 */
export function CursorSpotlight({
  radius = 320,
  color = "var(--court)",
  className = "",
}: CursorSpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !hover) return;

    const el = ref.current;
    // offsetParent is the containing block the glow is laid out against. Fall
    // back to the DOM parent if it is somehow unpositioned.
    const parent = (el?.offsetParent as HTMLElement | null) ?? el?.parentElement;
    if (!el || !parent) return;

    let raf = 0;
    let active = false;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        if (!active) {
          el.style.opacity = "1";
          active = true;
        }
      });
    };

    const onLeave = () => {
      // Cancel any frame still queued by onMove. Without this, a pointermove
      // immediately before the pointer leaves runs its callback *after*
      // onLeave, sees `active === false`, and turns the glow back on — leaving
      // it stuck until the next pointermove.
      cancelAnimationFrame(raf);
      el.style.opacity = "0";
      active = false;
    };

    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
      style={{
        opacity: 0,
        transition: "opacity 350ms var(--ease-out-soft)",
        background: `radial-gradient(${radius}px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, ${color} 22%, transparent), transparent 70%)`,
      }}
    />
  );
}
