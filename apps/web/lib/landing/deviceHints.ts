export interface DeviceHints {
  saveData?: boolean;
  effectiveType?: string;
  deviceMemory?: number;
}

type HintedNavigator = Navigator & {
  connection?: Pick<DeviceHints, "saveData" | "effectiveType">;
  deviceMemory?: number;
};

const FAST_CONNECTION = "4g";
const LOW_MEMORY_GB = 2;
const SHARP_PIXEL_RATIO = 1.25;
const COMPACT_VIEWPORT_QUERY = "(max-width: 1023px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function readDeviceHints(): DeviceHints {
  const { connection, deviceMemory } = navigator as HintedNavigator;
  return {
    saveData: connection?.saveData,
    effectiveType: connection?.effectiveType,
    deviceMemory,
  };
}

export function isConstrained({
  saveData,
  effectiveType,
  deviceMemory,
}: DeviceHints): boolean {
  const isSlowConnection =
    effectiveType !== undefined && effectiveType !== FAST_CONNECTION;
  const isLowMemory =
    deviceMemory !== undefined && deviceMemory <= LOW_MEMORY_GB;
  return saveData === true || isSlowConnection || isLowMemory;
}

export function isConstrainedDevice(): boolean {
  return isConstrained(readDeviceHints());
}

export function isCompactViewport(): boolean {
  return window.matchMedia(COMPACT_VIEWPORT_QUERY).matches;
}

export function needsCompactFrames(): boolean {
  return isCompactViewport() || window.devicePixelRatio < SHARP_PIXEL_RATIO;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function watchReducedMotion(onChange: () => void): () => void {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
