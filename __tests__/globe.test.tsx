import { render, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

// cobe needs WebGL, which jsdom does not have. Record what the component asks
// it to draw instead.
const updates: { phi?: number }[] = [];
vi.mock("cobe", () => ({
  default: () => ({
    update: (state: { phi?: number }) => updates.push(state),
    destroy: () => {},
  }),
}));

import { Globe } from "@/components/ui/globe";

let frames: FrameRequestCallback[] = [];

function stubMatchMedia(reduce: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: reduce && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

beforeEach(() => {
  updates.length = 0;
  frames = [];
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    frames.push(cb);
    return frames.length;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {});
  // Report the globe as on screen straight away so the render loop starts.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private cb: IntersectionObserverCallback) {}
      observe() {
        this.cb([{ isIntersecting: true } as IntersectionObserverEntry], this as never);
      }
      disconnect() {}
    }
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function runFrames(n: number) {
  for (let i = 0; i < n; i++) {
    const next = frames.shift();
    act(() => next?.(0));
  }
}

describe("Globe", () => {
  it("spins on its own by default", () => {
    stubMatchMedia(false);
    render(<Globe />);
    runFrames(5);
    const phis = updates.map((u) => u.phi);
    expect(new Set(phis).size).toBeGreaterThan(1);
  });

  it("holds still when the visitor prefers reduced motion", () => {
    stubMatchMedia(true);
    render(<Globe />);
    runFrames(5);
    expect(updates.length).toBeGreaterThan(0);
    const phis = updates.map((u) => u.phi);
    expect(new Set(phis).size).toBe(1);
  });
});
