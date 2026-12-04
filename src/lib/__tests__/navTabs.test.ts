import { describe, expect, it } from "vitest";
import { navTabs } from "../navTabs";

const labels = (t: ReturnType<typeof navTabs>) => t.map((x) => x.label);

describe("navTabs", () => {
  it("roster student gets Assignments and Classes; Placements is gone", () => {
    expect(labels(navTabs({ data: { inRoster: true } }))).toEqual(["Assignments", "Classes"]);
  });
  it("off-roster account gets Assignments only", () => {
    expect(labels(navTabs({ data: { inRoster: false } }))).toEqual(["Assignments"]);
  });
  it("loading or failed roster query shows no tabs instead of a Classes-less bar", () => {
    expect(navTabs({ data: undefined })).toEqual([]);
    expect(navTabs({})).toEqual([]);
  });
});
