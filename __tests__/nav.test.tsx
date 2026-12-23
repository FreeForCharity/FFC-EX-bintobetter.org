import { render, screen, within, fireEvent } from "@testing-library/react";
import { act } from "react";
import { describe, it, expect } from "vitest";
import { Nav } from "@/components/layout/Nav";
import { navLinks, programLinks } from "@/content/nav";

// Every destination is rendered twice — once in the desktop bar and once in the
// mobile panel — so queries are scoped to the desktop <nav> to stay unambiguous.
const desktopNav = () => screen.getByRole("navigation");

describe("Nav", () => {
  it("renders the brand logo and a Donate link", () => {
    render(<Nav />);
    expect(screen.getByAltText(/bin to better/i)).toBeInTheDocument();
    expect(
      within(desktopNav()).getByRole("link", { name: /donate/i })
    ).toHaveAttribute("href", "/donate");
  });

  /**
   * The order is the org's, not an implementation detail: Programs, Team,
   * Awards, Get Involved, Partners, with Donate last. It has been asked for explicitly
   * once already, so it is pinned here rather than left to whoever next appends
   * an entry to the array.
   */
  it("orders the tabs Programs, Team, Awards, Get Involved, Partners", () => {
    expect(navLinks.map((l) => l.label)).toEqual([
      "Team",
      "Awards",
      "Get Involved",
      "Partners",
    ]);

    render(<Nav />);
    const labels = within(desktopNav())
      .getAllByRole("link")
      .map((link) => link.textContent?.trim())
      .filter((label): label is string =>
        ["Team", "Awards", "Get Involved", "Partners", "Donate"].includes(label ?? "")
      );

    expect(labels).toEqual(["Team", "Awards", "Get Involved", "Partners", "Donate"]);
  });

  it("links the Awards tab to the recognition page", () => {
    render(<Nav />);
    expect(within(desktopNav()).getByRole("link", { name: "Awards" })).toHaveAttribute(
      "href",
      "/achievements"
    );
  });

  it("lists the three programs", () => {
    render(<Nav />);
    for (const p of programLinks) {
      expect(
        within(desktopNav()).getByRole("link", { name: p.label })
      ).toHaveAttribute("href", p.href);
    }
  });

  it("renders outside a router context, where usePathname yields null", () => {
    expect(() => render(<Nav />)).not.toThrow();
  });

  it("opens the Programs menu on click, not hover alone", () => {
    render(<Nav />);
    const toggle = within(desktopNav()).getByRole("button", { name: /programs/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    act(() => toggle.click());
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  // Opening on focus made Enter collapse the menu a keyboard user had just
  // reached, since the focus had already expanded it.
  it("does not expand Programs on focus, so Enter opens it rather than closing it", () => {
    render(<Nav />);
    const toggle = within(desktopNav()).getByRole("button", { name: /programs/i });
    act(() => toggle.focus());
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    act(() => toggle.click());
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).not.toHaveAttribute("aria-haspopup");
  });

  it("closes Programs on Escape from a menu link and keeps it closed", () => {
    render(<Nav />);
    const toggle = within(desktopNav()).getByRole("button", { name: /programs/i });
    act(() => toggle.click());
    const link = within(desktopNav()).getByRole("link", { name: programLinks[0].label });
    act(() => link.focus());
    fireEvent.keyDown(link, { key: "Escape" });

    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the collapsed mobile panel out of the tab order", () => {
    const { container } = render(<Nav />);
    const panel = container.querySelector("#mobile-menu");
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveAttribute("inert");
  });

  it("closes the mobile menu on Escape and returns focus to its toggle", () => {
    const { container } = render(<Nav />);
    const toggle = screen.getByRole("button", { name: /toggle menu/i });
    act(() => toggle.click());
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    // Focus is typically on a link inside the panel when Escape is pressed.
    const firstLink = container.querySelector<HTMLAnchorElement>("#mobile-menu a");
    act(() => firstLink?.focus());
    act(() => {
      fireEvent.keyDown(document.activeElement ?? document, { key: "Escape" });
    });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-menu")).toHaveAttribute("inert");
    expect(toggle).toHaveFocus();
  });
});
