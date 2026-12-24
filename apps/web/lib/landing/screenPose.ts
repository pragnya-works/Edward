import { lerp, smootherstep, smoothstep } from "./easing";

const INSIDE_HEIGHT = 1.15;
const REST_HEIGHT = 2.62;
const EXIT_LIFT = 1.5;

export interface ScreenPose {
  height: number;
  opacity: number;
}

interface StagePhase {
  index: number;
  eased: number;
}

function getEntrance(amount: number): ScreenPose {
  return {
    height: lerp(INSIDE_HEIGHT, REST_HEIGHT, smootherstep(amount)),
    opacity: smoothstep(amount, 0.05, 0.5),
  };
}

function getExit(amount: number): ScreenPose {
  return {
    height: REST_HEIGHT + EXIT_LIFT * amount * amount,
    opacity: 1 - smoothstep(amount, 0.1, 0.8),
  };
}

export function getScreenPose(
  screen: number,
  { index, eased }: StagePhase,
): ScreenPose {
  if (screen === index) {
    const start = index === 0 ? 0.42 : 0.22;
    return getEntrance((eased - start) / (1 - start));
  }
  if (screen === index - 1) {
    return getExit(Math.min(1, eased / 0.72));
  }
  return { height: INSIDE_HEIGHT, opacity: 0 };
}
