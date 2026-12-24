import { lerp, smootherstep } from "./easing";

const FOCAL_LENGTH = 92 / 36;
const CLOSED_VIEW = { targetHeight: 1, distance: 11.2, elevation: 30 };
const OPEN_VIEW = { targetHeight: 2.12, distance: 9.9, elevation: 45 };
const CAMERA_START = 0.04;

const DIAGONAL = Math.SQRT1_2;
const SCREEN_SIDE = 1.84;
const RIM_HEIGHT = 1.97;
const RIM_REACH = 0.935;

interface CameraView {
  targetHeight: number;
  distance: number;
  sin: number;
  cos: number;
}

interface ScreenPlacement {
  opening: number;
  height: number;
  frameSize: number;
  screenSize: number;
}

function getCameraView(opening: number): CameraView {
  const amount = smootherstep(opening, CAMERA_START, 1);
  const elevation =
    (lerp(CLOSED_VIEW.elevation, OPEN_VIEW.elevation, amount) * Math.PI) / 180;
  return {
    targetHeight: lerp(CLOSED_VIEW.targetHeight, OPEN_VIEW.targetHeight, amount),
    distance: lerp(CLOSED_VIEW.distance, OPEN_VIEW.distance, amount),
    sin: Math.sin(elevation),
    cos: Math.cos(elevation),
  };
}

export function projectPoint(
  opening: number,
  [x, y, z]: readonly [number, number, number],
): { left: number; top: number } {
  const { targetHeight, distance, sin, cos } = getCameraView(opening);
  const lift = z - targetHeight;
  const depth = distance - DIAGONAL * cos * (x - y) - sin * lift;
  const across = DIAGONAL * (x + y);
  const up = DIAGONAL * sin * (y - x) + cos * lift;
  return {
    left: 0.5 + (FOCAL_LENGTH * across) / depth,
    top: 0.5 - (FOCAL_LENGTH * up) / depth,
  };
}

export function getScreenTransform({
  opening,
  height,
  frameSize,
  screenSize,
}: ScreenPlacement): string {
  const { targetHeight, distance, sin, cos } = getCameraView(opening);
  const lift = height - targetHeight;
  const scale = (DIAGONAL * SCREEN_SIDE) / screenSize;
  const centreDepth = distance - sin * lift;
  const zoom = FOCAL_LENGTH * frameSize;
  const middle = frameSize / 2;

  const depthStep = -cos * scale;
  const depthStart = centreDepth + cos * scale * screenSize;
  const upStep = -sin * scale;
  const upStart = sin * scale * screenSize + cos * lift;

  const columns = [
    [middle * depthStep + zoom * scale, middle * depthStep - zoom * upStep, 0, depthStep],
    [middle * depthStep - zoom * scale, middle * depthStep - zoom * upStep, 0, depthStep],
    [0, 0, centreDepth, 0],
    [middle * depthStart, middle * depthStart - zoom * upStart, 0, depthStart],
  ];
  const values = columns.flat().map((value) => (value / centreDepth).toFixed(8));
  return `matrix3d(${values.join(",")})`;
}

export function getRimClipPath(opening: number): string {
  const corners = [
    projectPoint(opening, [RIM_REACH, RIM_REACH, RIM_HEIGHT]),
    projectPoint(opening, [RIM_REACH, -RIM_REACH, RIM_HEIGHT]),
    projectPoint(opening, [-RIM_REACH, -RIM_REACH, RIM_HEIGHT]),
  ].map(({ left, top }) => `${(left * 100).toFixed(3)}% ${(top * 100).toFixed(3)}%`);
  return `polygon(0 0, 100% 0, ${corners.join(", ")})`;
}

export function isBelowRim(height: number): boolean {
  return height < RIM_HEIGHT;
}
