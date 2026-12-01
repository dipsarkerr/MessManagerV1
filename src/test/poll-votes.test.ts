import { describe, expect, it } from "vitest";
import { castVote, percentages } from "@/screens/enhance";

describe("meal poll votes", () => {
  it("records a first vote on the chosen option", () => {
    expect(castVote({ counts: [7, 2], mine: null }, 1)).toEqual({ counts: [7, 3], mine: 1 });
  });
  it("moves an existing vote instead of adding a second one", () => {
    expect(castVote({ counts: [8, 4, 1], mine: 0 }, 2)).toEqual({ counts: [7, 4, 2], mine: 2 });
  });
  it("recomputes result percentages from the counts", () => {
    expect(percentages([8, 4, 1])).toEqual([62, 31, 8]);
    expect(percentages([0, 0])).toEqual([0, 0]);
  });
});
