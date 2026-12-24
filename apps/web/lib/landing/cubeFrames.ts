import { smoothstep } from "./easing";

export const FRAME_COUNT = 40;
export const CHAPTER_COUNT = 4;
export const LAST_FRAME = FRAME_COUNT - 1;
export const REST_FRAMES = [0, LAST_FRAME] as const;

const FULL_FRAME_SIZE = 1600;
const COMPACT_FRAME_SIZE = 1080;
const COARSE_STRIDE = 6;
const HOLD_SHARE = 0.1;

export function stepProgress(step: number): { index: number; eased: number } {
  const clamped = Math.min(CHAPTER_COUNT, Math.max(0, step));
  const index = Math.min(CHAPTER_COUNT - 1, Math.floor(clamped));
  const eased = smoothstep(clamped - index, HOLD_SHARE, 1 - HOLD_SHARE);
  return { index, eased };
}

export function frameForStep(step: number): number {
  const { index, eased } = stepProgress(step);
  return index === 0 ? eased * LAST_FRAME : LAST_FRAME;
}

export const COARSE_FRAMES: readonly number[] = [
  ...new Set<number>([
    ...REST_FRAMES,
    ...Array.from(
      { length: Math.ceil(FRAME_COUNT / COARSE_STRIDE) },
      (_, i) => i * COARSE_STRIDE,
    ),
  ]),
];

export const FINE_FRAMES = Array.from({ length: FRAME_COUNT }, (_, i) => i).filter(
  (frame) => !COARSE_FRAMES.includes(frame),
);

export function closestFrames(
  available: Iterable<number>,
  target: number,
  count: number,
): number[] {
  return [...available]
    .sort((a, b) => Math.abs(a - target) - Math.abs(b - target))
    .slice(0, count);
}

export function getFrameSize(isCompact: boolean): number {
  return isCompact ? COMPACT_FRAME_SIZE : FULL_FRAME_SIZE;
}

export function getFrameUrl(frame: number, isCompact: boolean): string {
  const size = getFrameSize(isCompact);
  return `/landing/v2/cube/${size}/${String(frame).padStart(3, "0")}.webp`;
}
