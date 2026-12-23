import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { Reveal } from "@/components/motion/Reveal";
import { RevealWords } from "@/components/motion/RevealWords";
import { StatReveal } from "@/components/motion/StatReveal";

/**
 * The scroll-reveal components start content at opacity 0. Their failure mode
 * is not "the animation looks wrong" but "the content is invisible": that has
 * happened to reduced-motion visitors before (see usePrefersReducedMotion),
 * and StatReveal once left its digits transparent for good. These pin the
 * guarantees that keep text on screen.
 */

// jsdom has neither matchMedia nor IntersectionObserver. The observer stub
// records instances so a test can fire an intersection by hand — or never
// fire one, which is the case the failsafes exist for.
let observers: { callback: IntersectionObserverCallback; disconnected: boolean }[] = [];

function setup({ reduce = false } = {}) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: reduce && query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  );
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      record: (typeof observers)[number];
      constructor(callback: IntersectionObserverCallback) {
        this.record = { callback, disconnected: false };
        observers.push(this.record);
      }
      observe() {}
      disconnect() {
        this.record.disconnected = true;
      }
    }
  );
}

function intersect() {
  act(() => {
    for (const o of observers.filter((o) => !o.disconnected)) {
      o.callback(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    }
  });
}

/** Pretend every element sits far below the fold. */
function belowTheFold() {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    top: 5000,
  } as DOMRect);
}

const opacityOf = (el: HTMLElement | null) => el?.style.opacity;

beforeEach(() => {
  observers = [];
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Reveal", () => {
  it("shows content immediately for reduced-motion visitors", () => {
    setup({ reduce: true });
    render(<Reveal delay={500}>Hello</Reveal>);
    expect(opacityOf(screen.getByText("Hello"))).toBe("1");
  });

  it("reveals above-the-fold content after its delay without waiting for a scroll", () => {
    setup();
    // jsdom reports top: 0, which is inside the viewport.
    render(<Reveal delay={300}>Hello</Reveal>);
    expect(opacityOf(screen.getByText("Hello"))).toBe("0");
    act(() => vi.advanceTimersByTime(300));
    expect(opacityOf(screen.getByText("Hello"))).toBe("1");
  });

  it("reveals below-the-fold content when it scrolls into view", () => {
    setup();
    belowTheFold();
    render(<Reveal>Hello</Reveal>);
    expect(opacityOf(screen.getByText("Hello"))).toBe("0");
    intersect();
    act(() => vi.advanceTimersByTime(0));
    expect(opacityOf(screen.getByText("Hello"))).toBe("1");
  });

  it("never leaves content hidden if the observer never fires", () => {
    setup();
    belowTheFold();
    render(<Reveal>Hello</Reveal>);
    act(() => vi.advanceTimersByTime(2000));
    expect(opacityOf(screen.getByText("Hello"))).toBe("1");
  });
});

describe("RevealWords", () => {
  it("exposes the whole phrase, highlight included, as one accessible label", () => {
    // Each word is its own span for the stagger; without the label a screen
    // reader would read the per-word spans (or nothing, as they are hidden).
    setup();
    render(<RevealWords text="Turning waste into" highlight="opportunity." />);
    expect(screen.getByLabelText("Turning waste into opportunity.")).toBeInTheDocument();
  });

  it("shows every word immediately for reduced-motion visitors", () => {
    setup({ reduce: true });
    const { container } = render(<RevealWords text="One item at a time" />);
    const words = [...container.querySelectorAll<HTMLElement>("span.inline-block")];
    expect(words).toHaveLength(5);
    expect(words.every((w) => w.style.opacity === "1")).toBe(true);
  });

  it("falls back to visible after 2 s below the fold with no intersection", () => {
    setup();
    belowTheFold();
    const { container } = render(<RevealWords text="Below the fold" />);
    const words = () => [...container.querySelectorAll<HTMLElement>("span.inline-block")];
    expect(words().every((w) => w.style.opacity === "0")).toBe(true);
    act(() => vi.advanceTimersByTime(2000));
    expect(words().every((w) => w.style.opacity === "1")).toBe(true);
  });
});

describe("StatReveal", () => {
  it("renders the value as given — it does not count up", () => {
    setup();
    render(<StatReveal value="74k+" />);
    expect(screen.getByText("74k+")).toBeInTheDocument();
  });

  it("removes the shine class after the one-shot sweep so the digits stay visible", () => {
    // .shine sets -webkit-text-fill-color: transparent. Left on, it hides the
    // number permanently — the bug the 850 ms timeout exists to prevent.
    setup();
    render(<StatReveal value="74k+" />);
    const stat = screen.getByText("74k+");
    expect(stat).not.toHaveClass("shine");
    intersect();
    expect(stat).toHaveClass("shine");
    act(() => vi.advanceTimersByTime(850));
    expect(stat).not.toHaveClass("shine");
  });

  it("shines only once, however often the stat re-enters the viewport", () => {
    setup();
    render(<StatReveal value="74k+" />);
    intersect();
    act(() => vi.advanceTimersByTime(850));
    intersect();
    expect(screen.getByText("74k+")).not.toHaveClass("shine");
  });

  it("never shines for reduced-motion visitors", () => {
    setup({ reduce: true });
    render(<StatReveal value="74k+" />);
    expect(observers).toHaveLength(0);
    expect(screen.getByText("74k+")).not.toHaveClass("shine");
  });
});
