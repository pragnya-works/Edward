export const FRAME_COUNT = 48;
export const CHAPTER_COUNT = 4;

const FULL_FRAME_SIZE = 1080;
const COMPACT_FRAME_SIZE = 720;
const COARSE_STRIDE = 6;

const REST_POSITIONS = [0, 0.29, 0.52, 0.75, 1] as const;

const HOLD_SHARE = 0.16;

const LAST_STEP = REST_POSITIONS.length - 1;

function smoothstep(value: number) {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
}

export function stepProgress(step: number): { index: number; eased: number } {
  const clamped = Math.min(LAST_STEP, Math.max(0, step));
  const index = Math.min(LAST_STEP - 1, Math.floor(clamped));
  const eased = smoothstep((clamped - index - HOLD_SHARE) / (1 - HOLD_SHARE * 2));
  return { index, eased };
}

export function frameForStep(step: number): number {
  const { index, eased } = stepProgress(step);
  const from = REST_POSITIONS[index]!;
  const to = REST_POSITIONS[index + 1]!;
  return (from + (to - from) * eased) * (FRAME_COUNT - 1);
}

export const REST_FRAMES = REST_POSITIONS.map((_, step) =>
  Math.round(frameForStep(step)),
);

export const COARSE_FRAMES = [
  ...new Set([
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
  return `/landing/v1/cube/${size}/${String(frame).padStart(3, "0")}.webp`;
}
