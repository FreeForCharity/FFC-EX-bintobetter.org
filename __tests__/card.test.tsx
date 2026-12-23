import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

/**
 * Card has four combinations that pages rely on: light and dark tones, each
 * static or `interactive`, plus `glow` for the homepage programme cards. The
 * hover lift is opt-in through `interactive`, and most cards on the site are
 * plain content blocks that never set it, so the static variants must carry no
 * hover transform at all.
 */
const card = () => screen.getByText("body");

describe("Card", () => {
  it("defaults to a static light card", () => {
    render(<Card>body</Card>);
    expect(card()).toHaveClass("bg-paper", "text-ink", "border-ink/10");
    expect(card().className).not.toMatch(/hover:/);
  });

  it("renders the dark tone on the field colour", () => {
    render(<Card tone="dark">body</Card>);
    expect(card()).toHaveClass("bg-field", "text-paper", "border-paper/15");
    expect(card()).not.toHaveClass("bg-paper");
  });

  it.each(["light", "dark"] as const)(
    "keeps a static %s card free of hover motion",
    (tone) => {
      render(<Card tone={tone}>body</Card>);
      expect(card().className).not.toMatch(/hover:|transition|will-change/);
    }
  );

  it("lifts an interactive light card with a neutral shadow", () => {
    render(<Card interactive>body</Card>);
    expect(card()).toHaveClass("hover:-translate-y-[3px]", "hover:border-ink/25");
    expect(card().className).not.toContain("shadow-glow");
  });

  it("lifts an interactive dark card with a dark shadow unless glow is set", () => {
    const { rerender } = render(
      <Card tone="dark" interactive>
        body
      </Card>
    );
    expect(card()).toHaveClass("hover:border-court/50");
    expect(card().className).not.toContain("shadow-glow");

    rerender(
      <Card tone="dark" interactive glow>
        body
      </Card>
    );
    expect(card()).toHaveClass("hover:shadow-[var(--shadow-glow)]");
  });

  it("ignores glow on a card that is not interactive", () => {
    // glow only swaps which hover shadow is used; with no hover it is inert.
    render(
      <Card tone="dark" glow>
        body
      </Card>
    );
    expect(card().className).not.toMatch(/hover:/);
  });

  it("appends className after the variant classes", () => {
    render(<Card className="max-w-3xl">body</Card>);
    expect(card()).toHaveClass("max-w-3xl", "rounded-md", "p-6");
  });
});

describe("cn", () => {
  it("joins conditional classes and drops falsy ones", () => {
    const off = false;
    expect(cn("a", off && "b", undefined, null, { c: true, d: false })).toBe("a c");
  });

  it("lets a later Tailwind class override a conflicting earlier one", () => {
    // The point of tailwind-merge: callers can pass an override without the
    // base class winning on stylesheet order.
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
    expect(cn("text-ink", "text-paper")).toBe("text-paper");
  });

  it("keeps non-conflicting classes from both sides", () => {
    expect(cn("font-sans", "text-sm")).toBe("font-sans text-sm");
  });
});
