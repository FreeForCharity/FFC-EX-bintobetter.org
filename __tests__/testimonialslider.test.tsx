import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";

/**
 * The homepage testimonial carousel auto-rotates every 6 s. The behaviour that
 * matters is accessibility, not animation: WCAG 2.2.2 needs a real pause
 * control (hover-to-pause does not count for keyboard or touch users), the
 * live region must stay quiet while slides change on their own, and
 * reduced-motion visitors get no rotation at all. These pin each of those.
 */
const items = [
  { quote: "First quote", author: "Ada", role: "Teacher" },
  { quote: "Second quote", author: "Ben", role: "Parent" },
  { quote: "Third quote", author: "Cy", role: "Student" },
];

// jsdom has no matchMedia. usePrefersReducedMotion reads it through
// useSyncExternalStore, so a static stub per test is enough.
function stubReducedMotion(reduce: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: reduce && query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  );
}

// The slider also lays out every quote as an invisible, aria-hidden sizer
// that fixes the panel's height, so text queries are scoped to the slide on
// show: the one <blockquote>.
const slide = () => document.querySelector("blockquote") as HTMLElement;
const quote = (text: string) => within(slide()).queryByText(text, { exact: false });
const liveRegion = () => slide().closest("[aria-live]");

beforeEach(() => {
  vi.useFakeTimers();
  stubReducedMotion(false);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("TestimonialSlider navigation", () => {
  it("shows the first testimonial with its author and role", () => {
    render(<TestimonialSlider items={items} />);
    expect(quote("First quote")).toBeInTheDocument();
    expect(within(slide()).getByText("Ada")).toBeInTheDocument();
    expect(within(slide()).getByText("Teacher")).toBeInTheDocument();
    expect(quote("Second quote")).toBeNull();
  });

  it("wraps around in both directions", () => {
    render(<TestimonialSlider items={items} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous testimonial" }));
    expect(quote("Third quote")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(quote("First quote")).toBeInTheDocument();
  });

  it("jumps to a slide from its dot and marks that dot current", () => {
    render(<TestimonialSlider items={items} />);
    const dot = screen.getByRole("button", { name: "Go to testimonial 3" });
    fireEvent.click(dot);
    expect(quote("Third quote")).toBeInTheDocument();
    expect(dot).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Go to testimonial 1" })).not.toHaveAttribute(
      "aria-current"
    );
  });

  it("renders nothing for an empty list instead of throwing", () => {
    const { container } = render(<TestimonialSlider items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("TestimonialSlider rotation", () => {
  it("advances every 6 seconds and keeps the live region off while rotating", () => {
    render(<TestimonialSlider items={items} />);
    expect(liveRegion()).toHaveAttribute("aria-live", "off");
    act(() => vi.advanceTimersByTime(6000));
    expect(quote("Second quote")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(6000));
    expect(quote("Third quote")).toBeInTheDocument();
  });

  it("stops on the pause control, announces politely, and resumes", () => {
    render(<TestimonialSlider items={items} />);
    const pause = screen.getByRole("button", { name: "Pause testimonial rotation" });
    expect(pause).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(pause);
    const resume = screen.getByRole("button", { name: "Resume testimonial rotation" });
    expect(resume).toHaveAttribute("aria-pressed", "true");
    expect(liveRegion()).toHaveAttribute("aria-live", "polite");
    act(() => vi.advanceTimersByTime(20000));
    expect(quote("First quote")).toBeInTheDocument();

    fireEvent.click(resume);
    act(() => vi.advanceTimersByTime(6000));
    expect(quote("Second quote")).toBeInTheDocument();
  });

  it("holds still while the pointer is over it", () => {
    const { container } = render(<TestimonialSlider items={items} />);
    const section = container.querySelector("section")!;
    fireEvent.mouseEnter(section);
    act(() => vi.advanceTimersByTime(12000));
    expect(quote("First quote")).toBeInTheDocument();
    fireEvent.mouseLeave(section);
    act(() => vi.advanceTimersByTime(6000));
    expect(quote("Second quote")).toBeInTheDocument();
  });

  it("treats a blur toward another of its own controls as still inside", () => {
    // Focus events bubble in React, so tabbing from one control to the next
    // fires blur-then-focus on the section. If that blur counted as leaving,
    // rotation would re-arm and the 6 s interval restart mid-interaction. No
    // focus event is fired after the blur here, so only the relatedTarget
    // check can keep the carousel held.
    render(<TestimonialSlider items={items} />);
    const prev = screen.getByRole("button", { name: "Previous testimonial" });
    const next = screen.getByRole("button", { name: "Next testimonial" });
    fireEvent.focus(prev);
    fireEvent.blur(prev, { relatedTarget: next });
    act(() => vi.advanceTimersByTime(12000));
    expect(quote("First quote")).toBeInTheDocument();
  });

  it("resumes once focus leaves the carousel", () => {
    render(
      <>
        <TestimonialSlider items={items} />
        <button>Elsewhere</button>
      </>
    );
    const next = screen.getByRole("button", { name: "Next testimonial" });
    fireEvent.focus(next);
    act(() => vi.advanceTimersByTime(12000));
    expect(quote("First quote")).toBeInTheDocument();
    fireEvent.blur(next, { relatedTarget: screen.getByRole("button", { name: "Elsewhere" }) });
    act(() => vi.advanceTimersByTime(6000));
    expect(quote("Second quote")).toBeInTheDocument();
  });
});

describe("TestimonialSlider with prefers-reduced-motion", () => {
  it("never auto-rotates and drops the pause control it would not need", () => {
    stubReducedMotion(true);
    render(<TestimonialSlider items={items} />);
    act(() => vi.advanceTimersByTime(30000));
    expect(quote("First quote")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /testimonial rotation/ })).toBeNull();
    expect(liveRegion()).toHaveAttribute("aria-live", "polite");
    // Manual navigation still works.
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(quote("Second quote")).toBeInTheDocument();
  });
});
