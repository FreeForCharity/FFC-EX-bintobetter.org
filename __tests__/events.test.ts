import { describe, it, expect } from "vitest";
import { impactTimeline, recentImpact } from "@/content/events";

describe("impact timeline", () => {
  it("hands the homepage the newest milestones first", () => {
    const recent = recentImpact(3);
    expect(recent).toHaveLength(3);
    // The last non-award entry in the timeline is the newest one.
    const newest = impactTimeline.filter((e) => e.category !== "Award").at(-1);
    expect(recent[0]).toBe(newest);
  });

  it("keeps awards out of the homepage list", () => {
    expect(recentImpact(impactTimeline.length).some((e) => e.category === "Award")).toBe(false);
  });

  it("returns nothing for a zero or negative count", () => {
    expect(recentImpact(0)).toEqual([]);
    expect(recentImpact(-2)).toEqual([]);
  });

  it("gives every entry a date, title, location, and result", () => {
    for (const entry of impactTimeline) {
      expect(entry.date, entry.title).toBeTruthy();
      expect(entry.title).toBeTruthy();
      expect(entry.location, entry.title).toBeTruthy();
      expect(entry.result, entry.title).toBeTruthy();
    }
  });
});
