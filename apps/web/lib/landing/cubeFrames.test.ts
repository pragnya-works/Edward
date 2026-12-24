import { describe, expect, it } from "vitest";
import {
  CHAPTER_COUNT,
  COARSE_FRAMES,
  FINE_FRAMES,
  FRAME_COUNT,
  REST_FRAMES,
  closestFrames,
  frameForStep,
  stepProgress,
} from "./cubeFrames";

describe("cubeFrames", () => {
  it("opens during the first chapter and stays open", () => {
    expect(frameForStep(-1)).toBe(0);
    expect(frameForStep(0)).toBe(0);
    expect(frameForStep(1)).toBe(FRAME_COUNT - 1);
    expect(frameForStep(CHAPTER_COUNT + 1)).toBe(FRAME_COUNT - 1);
  });

  it("never runs backwards while scrolling down", () => {
    let previous = 0;
    for (let step = 0; step <= CHAPTER_COUNT; step += 0.01) {
      const frame = frameForStep(step);
      expect(frame).toBeGreaterThanOrEqual(previous);
      previous = frame;
    }
  });

  it("holds still around every rest position", () => {
    expect(stepProgress(1.05)).toEqual({ index: 1, eased: 0 });
    expect(stepProgress(1.95)).toEqual({ index: 1, eased: 1 });
    expect(stepProgress(CHAPTER_COUNT)).toEqual({ index: CHAPTER_COUNT - 1, eased: 1 });
  });

  it("fetches every frame once, rest frames first", () => {
    const all = [...COARSE_FRAMES, ...FINE_FRAMES];
    expect(all).toHaveLength(FRAME_COUNT);
    expect(new Set(all).size).toBe(FRAME_COUNT);
    expect(COARSE_FRAMES.slice(0, REST_FRAMES.length)).toEqual(REST_FRAMES);
  });

  it("picks the closest available frames", () => {
    expect(closestFrames([0, 8, 16, 24], 10.4, 2)).toEqual([8, 16]);
    expect(closestFrames([], 3, 2)).toEqual([]);
  });
});
