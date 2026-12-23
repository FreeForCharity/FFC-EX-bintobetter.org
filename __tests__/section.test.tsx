import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * SectionHeading is the hero heading on four program pages (`as="h1"`) and the
 * section heading almost everywhere else. The `as` prop is the only thing that
 * gives those pages an h1 at all — seo.test.ts checks the rendered pages, but
 * a regression in the default here would surface there as "page has two h1s"
 * on every other page, far from the cause.
 */
describe("SectionHeading", () => {
  it("renders an h2 by default", () => {
    render(<SectionHeading title="What We Do" />);
    expect(screen.getByRole("heading", { level: 2, name: "What We Do" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("renders an h1 when as='h1'", () => {
    render(<SectionHeading as="h1" title="Bounce Back" />);
    expect(screen.getByRole("heading", { level: 1, name: "Bounce Back" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 2 })).toBeNull();
  });

  it("keeps the eyebrow out of the heading's accessible name", () => {
    // The eyebrow is a <p> above the heading, not part of it, so a screen
    // reader's heading list reads "Projects", not "What We Do Projects".
    render(<SectionHeading eyebrow="What We Do" title="Projects" />);
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByText("What We Do").tagName).toBe("P");
  });

  it("omits the eyebrow and subtitle when they are not given", () => {
    const { container } = render(<SectionHeading title="Only a title" />);
    expect(container.querySelectorAll("p")).toHaveLength(0);
  });

  it("renders a ReactNode subtitle", () => {
    render(
      <SectionHeading
        title="Partners"
        subtitle={
          <>
            Read the <a href="/partners/">partner list</a>
          </>
        }
      />
    );
    expect(screen.getByRole("link", { name: "partner list" })).toHaveAttribute("href", "/partners/");
  });

  it.each([
    ["left", "text-left"],
    ["center", "text-center"],
    ["right", "text-right"],
  ] as const)("aligns %s", (align, cls) => {
    const { container } = render(<SectionHeading title="T" align={align} />);
    expect(container.firstElementChild).toHaveClass(cls);
  });

  it("centres the eyebrow row only when the heading is centred", () => {
    const { rerender } = render(<SectionHeading eyebrow="E" title="T" align="center" />);
    expect(screen.getByText("E").parentElement).toHaveClass("justify-center");
    rerender(<SectionHeading eyebrow="E" title="T" align="left" />);
    expect(screen.getByText("E").parentElement).not.toHaveClass("justify-center");
  });

  it.each([
    ["light", "text-ink", "text-sage"],
    ["dark", "text-paper", "text-court"],
  ] as const)("uses the %s tone colours", (tone, titleCls, eyebrowCls) => {
    render(<SectionHeading eyebrow="E" title="T" tone={tone} />);
    expect(screen.getByRole("heading", { name: "T" })).toHaveClass(titleCls);
    expect(screen.getByText("E")).toHaveClass(eyebrowCls);
  });
});

describe("Section", () => {
  it("renders a <section> carrying the id that in-page links target", () => {
    // The homepage hero links to #programs; the id has to land on the element.
    const { container } = render(
      <Section id="programs">
        <p>content</p>
      </Section>
    );
    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "programs");
    expect(section).toContainElement(screen.getByText("content"));
  });

  it("wraps children in the max-width container and appends className", () => {
    const { container } = render(
      <Section className="bg-field">
        <p>content</p>
      </Section>
    );
    const section = container.querySelector("section");
    expect(section).toHaveClass("bg-field");
    expect(screen.getByText("content").parentElement).toHaveClass("max-w-6xl");
  });
});
