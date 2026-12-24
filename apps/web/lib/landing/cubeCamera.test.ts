import { describe, expect, it } from "vitest";
import {
  getRimClipPath,
  getScreenTransform,
  isBelowRim,
  projectPoint,
} from "./cubeCamera";

const RENDERED_POINTS = [
  { opening: 0, point: [-0.92, 0.92, 2.62], left: 0.5, top: 0.04433 },
  { opening: 0, point: [0.92, 0.92, 1.5], left: 0.80365, top: 0.39894 },
  { opening: 0.5, point: [0.92, -0.92, 2.62], left: 0.5, top: 0.471 },
  { opening: 0.5, point: [0.92, 0.92, 1.5], left: 0.81337, top: 0.50314 },
  { opening: 1, point: [-0.92, 0.92, 2.62], left: 0.5, top: 0.18904 },
  { opening: 1, point: [0.92, 0.92, 1.5], left: 0.82161, top: 0.60837 },
] as const;

const RIM_CORNERS = [
  [0.935, 0.935, 1.97],
  [0.935, -0.935, 1.97],
  [-0.935, -0.935, 1.97],
] as const;

function applyTransform(transform: string, x: number, y: number) {
  const m = transform.slice("matrix3d(".length, -1).split(",").map(Number);
  const [left = 0, top = 0, , depth = 1] = [0, 1, 2, 3].map(
    (row) => m[row]! * x + m[4 + row]! * y + m[12 + row]!,
  );
  return { left: left / depth, top: top / depth };
}

describe("cubeCamera", () => {
  it.each(RENDERED_POINTS)(
    "matches the render at $opening for $point",
    ({ opening, point, left, top }) => {
      const projected = projectPoint(opening, point);
      expect(projected.left).toBeCloseTo(left, 4);
      expect(projected.top).toBeCloseTo(top, 4);
    },
  );

  it.each([0, 0.4, 1])("lays the screen on its slab at %d", (opening) => {
    const transform = getScreenTransform({
      opening,
      height: 2.62,
      frameSize: 800,
      screenSize: 600,
    });
    const corners = [
      { at: [0, 0], point: [-0.92, 0.92, 2.62] },
      { at: [600, 0], point: [0.92, 0.92, 2.62] },
      { at: [600, 600], point: [0.92, -0.92, 2.62] },
    ] as const;

    for (const { at, point } of corners) {
      const placed = applyTransform(transform, at[0], at[1]);
      const expected = projectPoint(opening, point);
      expect(placed.left).toBeCloseTo(expected.left * 800, 1);
      expect(placed.top).toBeCloseTo(expected.top * 800, 1);
    }
  });

  it.each([0, 0.5, 1])("clips along the box rim at %d", (opening) => {
    const points = getRimClipPath(opening)
      .slice("polygon(".length, -1)
      .split(", ")
      .map((point) => point.split(" ").map(Number.parseFloat));

    expect(points.slice(0, 2)).toEqual([[0, 0], [100, 0]]);
    RIM_CORNERS.forEach((corner, index) => {
      const { left, top } = projectPoint(opening, corner);
      expect(points[index + 2]?.[0]).toBeCloseTo(left * 100, 2);
      expect(points[index + 2]?.[1]).toBeCloseTo(top * 100, 2);
    });
  });

  it.each([
    { height: 1.96, expected: true },
    { height: 1.97, expected: false },
    { height: 1.98, expected: false },
  ])("reports $height below the rim as $expected", ({ height, expected }) => {
    expect(isBelowRim(height)).toBe(expected);
  });
});
