import { getRimClipPath, getScreenTransform, isBelowRim } from "./cubeCamera";
import { getScreenPose } from "./screenPose";

interface ScreenStack {
  measure: () => void;
  render: (phase: { index: number; eased: number }, opening: number) => void;
  hide: () => void;
}

export function createScreenStack(frame: HTMLElement): ScreenStack {
  const layer = frame.querySelector<HTMLElement>("[data-cube-screens]");
  const screens = [...frame.querySelectorAll<HTMLElement>("[data-cube-screen]")];
  let frameSize = 0;
  let screenSize = 0;
  let renderedKey = "";

  function measure() {
    frameSize = frame.clientWidth;
    screenSize = screens[0]?.offsetWidth ?? 0;
    renderedKey = "";
  }

  measure();

  return {
    measure,
    render(phase, opening) {
      const key = `${phase.index}:${phase.eased.toFixed(4)}:${opening.toFixed(4)}`;
      if (!layer || !frameSize || !screenSize || renderedKey === key) {
        return;
      }
      renderedKey = key;

      let needsClip = false;
      screens.forEach((screen, index) => {
        const { height, opacity } = getScreenPose(index, phase);
        const isVisible = opacity > 0;
        screen.style.visibility = isVisible ? "visible" : "hidden";
        if (!isVisible) {
          return;
        }
        needsClip ||= isBelowRim(height);
        screen.style.opacity = opacity.toFixed(3);
        screen.style.transform = getScreenTransform({
          opening,
          height,
          frameSize,
          screenSize,
        });
      });
      layer.style.clipPath = needsClip ? getRimClipPath(opening) : "none";
    },
    hide() {
      renderedKey = "";
      for (const screen of screens) {
        screen.style.visibility = "hidden";
      }
    },
  };
}
