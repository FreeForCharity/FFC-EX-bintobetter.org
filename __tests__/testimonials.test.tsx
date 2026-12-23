import { render, screen, fireEvent, within } from "@testing-library/react";
import { describe, it, expect, beforeAll } from "vitest";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";

// jsdom has no matchMedia; usePrefersReducedMotion reads it on the client.
beforeAll(() => {
  window.matchMedia ??= ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
});

const items = [
  { quote: "First quote", author: "A", role: "Teacher" },
  { quote: "Second quote", author: "B", role: "Coach" },
  { quote: "Third quote", author: "C", role: "Parent" },
];

describe("TestimonialSlider", () => {
  /**
   * WCAG 2.5.8 (Target Size, Minimum): 24x24 CSS px. jsdom does no layout, so
   * this pins the sizing class on the button itself, and that the visible bar
   * is a child rather than the button. The dots were once the 6px bars
   * themselves, 8px apart.
   */
  it("gives every slide dot a 24x24 target with the bar drawn inside it", () => {
    render(<TestimonialSlider items={items} />);
    const dots = screen.getAllByRole("button", { name: /go to testimonial/i });
    expect(dots).toHaveLength(items.length);
    for (const dot of dots) {
      expect(dot.className).toMatch(/\bsize-6\b/);
      expect(dot.querySelector('span[aria-hidden="true"]')).not.toBeNull();
    }
  });

  it("moves to the chosen slide and marks its dot current", () => {
    render(<TestimonialSlider items={items} />);
    const dots = screen.getAllByRole("button", { name: /go to testimonial/i });
    fireEvent.click(dots[2]);
    // Scope to the visible quote: the slider also renders every quote as an
    // invisible, aria-hidden sizing copy that holds the panel's height.
    const active = document.querySelector("blockquote");
    expect(active).not.toBeNull();
    expect(within(active as HTMLElement).getByText(/Third quote/)).toBeInTheDocument();
    expect(dots[2]).toHaveAttribute("aria-current", "true");
    expect(dots[0]).not.toHaveAttribute("aria-current");
  });
});
