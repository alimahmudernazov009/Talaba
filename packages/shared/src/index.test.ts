import { describe, expect, it } from "vitest";
import { calculateScore, certificateLevelForScore } from "./index.js";

describe("certificateLevelForScore", () => {
  it.each([
    [69, null],
    [70, "PASSED"],
    [79, "PASSED"],
    [80, "GOOD"],
    [89, "GOOD"],
    [90, "EXCELLENT"],
    [100, "EXCELLENT"],
  ] as const)("maps %i percent to %s", (score, expected) => {
    expect(certificateLevelForScore(score)).toBe(expected);
  });
});

describe("calculateScore", () => {
  it("calculates a whole-number percentage", () => {
    expect(calculateScore(7, 10)).toBe(70);
  });

  it("rejects invalid answer counts", () => {
    expect(() => calculateScore(2, 0)).toThrow(RangeError);
    expect(() => calculateScore(4, 3)).toThrow(RangeError);
  });
});
