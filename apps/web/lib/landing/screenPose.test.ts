import { describe, expect, it } from "vitest";
import { CHAPTER_COUNT } from "./cubeFrames";
import { getScreenPose } from "./screenPose";

const SCREENS = Array.from({ length: CHAPTER_COUNT }, (_, index) => index);

describe("getScreenPose", () => {
  it("shows nothing while the cube is closed", () => {
    for (const screen of SCREENS) {
      expect(getScreenPose(screen, { index: 0, eased: 0 }).opacity).toBe(0);
    }
  });

  it("rests with exactly one screen at the end of each chapter", () => {
    for (const index of SCREENS) {
      const visible = SCREENS.filter(
        (screen) => getScreenPose(screen, { index, eased: 1 }).opacity > 0,
      );
      expect(visible).toEqual([index]);
    }
  });

  it("does not jump between the end of a chapter and the start of the next", () => {
    for (const index of SCREENS.slice(0, -1)) {
      const end = getScreenPose(index, { index, eased: 1 });
      const start = getScreenPose(index, { index: index + 1, eased: 0 });
      expect(start.height).toBeCloseTo(end.height);
      expect(start.opacity).toBeCloseTo(end.opacity);
    }
  });
});
