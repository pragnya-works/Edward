import { describe, expect, it } from "vitest";
import { getStepAt } from "./stageProgress";

describe("getStepAt", () => {
  const centres = [100, 300, 700];

  it("interpolates between neighbouring steps", () => {
    expect(getStepAt(centres, 200)).toBe(0.5);
    expect(getStepAt(centres, 500)).toBe(1.5);
  });

  it("clamps before the first and after the last step", () => {
    expect(getStepAt(centres, 0)).toBe(0);
    expect(getStepAt(centres, 900)).toBe(2);
    expect(getStepAt([], 100)).toBe(0);
  });
});
