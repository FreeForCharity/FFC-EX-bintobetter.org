import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeAll } from "vitest";
import PartnersPage from "@/app/partners/page";
import { partnerLogos, corporatePartners } from "@/content/partners";

// Reveal and the Nav read these on the client; jsdom implements neither.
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
  globalThis.IntersectionObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
});

const names = [
  ...partnerLogos.flatMap((l) => (l.name ? [l.name] : [])),
  ...corporatePartners.map((p) => p.name),
];

describe("Partners page", () => {
  /**
   * Every partner name is already on screen as a caption or a heading next to
   * its logo. Alt text repeating it made a screen reader say each name twice.
   */
  it("names each partner once, in text, not again in the logo's alt", () => {
    render(<PartnersPage />);
    const imageNames = screen.queryAllByRole("img").map((img) => img.getAttribute("alt"));
    for (const name of names) {
      expect(imageNames).not.toContain(name);
      expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    }
  });
});
