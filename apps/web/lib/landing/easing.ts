export function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

export function smoothstep(value: number, from = 0, to = 1): number {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

export function smootherstep(value: number, from = 0, to = 1): number {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return x * x * x * (x * (x * 6 - 15) + 10);
}
