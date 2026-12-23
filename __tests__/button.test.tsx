import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";

// next/link and a plain <a> both end up as an <a> in the DOM, so the mock tags
// the one that went through next/link. That tag is the only observable
// difference between the two branches, and it is the one that matters.
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a data-next-link="" href={href} {...rest}>
      {children}
    </a>
  ),
}));

/**
 * Button picks between next/link and a plain <a> from the href. Getting that
 * wrong is not cosmetic: next/link swallows mailto:/tel: clicks (a dead
 * button), and an http link without rel="noopener noreferrer" hands the opened
 * tab a handle back to this one. These pin the branch, not the styling.
 */
const link = (name: string) => screen.getByRole("link", { name });

describe("Button href handling", () => {
  it.each([
    ["https://www.instagram.com/_bintobetter", "https"],
    ["http://example.org/", "http"],
  ])("opens %s in a new tab with noopener noreferrer", (href) => {
    render(<Button href={href}>Out</Button>);
    expect(link("Out")).not.toHaveAttribute("data-next-link");
    expect(link("Out")).toHaveAttribute("href", href);
    expect(link("Out")).toHaveAttribute("target", "_blank");
    expect(link("Out")).toHaveAttribute("rel", "noopener noreferrer");
  });

  it.each([
    "mailto:outreach@bintobetter.org?subject=Hello",
    "tel:+15555550100",
  ])("keeps %s in the same tab with no rel", (href) => {
    render(<Button href={href}>Contact</Button>);
    expect(link("Contact")).not.toHaveAttribute("data-next-link");
    // The query string must survive untouched — the email buttons rely on a
    // pre-filled subject line.
    expect(link("Contact")).toHaveAttribute("href", href);
    expect(link("Contact")).not.toHaveAttribute("target");
    expect(link("Contact")).not.toHaveAttribute("rel");
  });

  it.each(["/donate", "/#programs", "#programs"])(
    "renders the in-app route %s without target or rel",
    (href) => {
      render(<Button href={href}>Go</Button>);
      expect(link("Go")).toHaveAttribute("data-next-link");
      expect(link("Go")).toHaveAttribute("href", href);
      expect(link("Go")).not.toHaveAttribute("target");
      expect(link("Go")).not.toHaveAttribute("rel");
    }
  );
});

describe("Button content", () => {
  it("hides the leading icon from assistive tech and keeps the label as the name", () => {
    render(
      <Button href="/donate" icon={<svg data-testid="glyph" />}>
        Donate
      </Button>
    );
    const glyph = screen.getByTestId("glyph");
    expect(glyph.parentElement).toHaveAttribute("aria-hidden", "true");
    expect(link("Donate")).toBeInTheDocument();
  });

  it("renders the trailing arrow only when withArrow is set", () => {
    const { container, rerender } = render(<Button href="/x">X</Button>);
    expect(container.querySelector("svg")).toBeNull();
    rerender(
      <Button href="/x" withArrow>
        X
      </Button>
    );
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it.each([
    ["primary", "bg-court"],
    ["secondary", "border-ink/25"],
    ["light", "bg-paper"],
    ["onDark", "border-paper/30"],
  ] as const)("applies the %s variant styles", (variant, expected) => {
    render(
      <Button href="/x" variant={variant}>
        X
      </Button>
    );
    expect(link("X").className).toContain(expected);
  });

  it("defaults to the primary variant and appends a custom className", () => {
    render(
      <Button href="/x" className="w-full">
        X
      </Button>
    );
    expect(link("X").className).toContain("bg-court");
    expect(link("X").className).toContain("w-full");
  });
});
