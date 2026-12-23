import {
  COARSE_FRAMES,
  FINE_FRAMES,
  REST_FRAMES,
  frameForStep,
  getFrameSize,
  stepProgress,
} from "./cubeFrames";
import {
  isCompactViewport,
  isConstrainedDevice,
  prefersReducedMotion,
} from "./deviceHints";
import { createFrameStore } from "./frameStore";
import { getStageElements, measureStep } from "./stageProgress";
import { whenIdle } from "./whenIdle";

const FOLLOW_RATE = 0.22;
const SETTLED_DISTANCE = 0.02;
const MAX_DECODED_COMPACT = 7;
const MAX_DECODED_FULL = 9;

function getMaxDecoded(isRestOnly: boolean, isCompact: boolean): number {
  if (isRestOnly) {
    return REST_FRAMES.length;
  }
  return isCompact ? MAX_DECODED_COMPACT : MAX_DECODED_FULL;
}

export function startCubePlayer(
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
): () => void {
  const context = canvas.getContext("2d");
  if (!context) {
    return () => undefined;
  }

  const elements = getStageElements(stage);
  const isCompact = isCompactViewport();
  const isMotionReduced = prefersReducedMotion();
  const isRestOnly = isMotionReduced || isConstrainedDevice();
  const size = getFrameSize(isCompact);
  canvas.width = size;
  canvas.height = size;

  let position = 0;
  let drawnKey = "";
  let animationFrame = 0;
  let isOnScreen = true;
  let hasRequestedFineFrames = false;

  const store = createFrameStore({
    isCompact,
    maxDecoded: getMaxDecoded(isRestOnly, isCompact),
    onChange: scheduleRender,
  });

  function draw(bitmap: ImageBitmap | undefined, opacity: number) {
    if (!context || !bitmap) {
      return;
    }
    context.globalAlpha = opacity;
    context.drawImage(bitmap, 0, 0, size, size);
  }

  function renderSequence(step: number) {
    const target = frameForStep(step);
    const distance = target - position;
    const isSettled = Math.abs(distance) < SETTLED_DISTANCE;
    position = isSettled ? target : position + distance * FOLLOW_RATE;
    store.focus(position);

    const frame = store.nearest(position);
    if (frame !== undefined && drawnKey !== String(frame)) {
      draw(store.get(frame), 1);
      drawnKey = String(frame);
    }
    if (!isSettled) {
      scheduleRender();
    }
  }

  function renderRestFrames(step: number) {
    const { index, eased } = stepProgress(step);
    const mix = isMotionReduced ? Math.round(eased) : eased;
    const [fromFrame = 0, toFrame = 0] = REST_FRAMES.slice(index, index + 2);
    store.focus(fromFrame);

    const from = store.get(fromFrame);
    const to = store.get(toFrame);
    const key = [index, mix.toFixed(3), Boolean(from), Boolean(to)].join(":");
    if (drawnKey !== key) {
      draw(from, 1);
      draw(to, mix);
      drawnKey = key;
    }
  }

  function render() {
    animationFrame = 0;
    const step = measureStep(elements);
    if (isRestOnly) {
      renderRestFrames(step);
    } else {
      renderSequence(step);
    }
  }

  function scheduleRender() {
    if (isOnScreen && !animationFrame) {
      animationFrame = requestAnimationFrame(render);
    }
  }

  function handleScroll() {
    if (!isRestOnly && !hasRequestedFineFrames) {
      hasRequestedFineFrames = true;
      store.load(FINE_FRAMES);
    }
    scheduleRender();
  }

  const observer = new IntersectionObserver(([entry]) => {
    isOnScreen = entry?.isIntersecting ?? true;
    if (isOnScreen) {
      scheduleRender();
    } else {
      store.release();
    }
  });
  const cancelInitialLoad = whenIdle(() => {
    store.load(isRestOnly ? REST_FRAMES : COARSE_FRAMES);
  });

  observer.observe(stage);
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", scheduleRender);

  return () => {
    cancelInitialLoad();
    cancelAnimationFrame(animationFrame);
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", scheduleRender);
    store.dispose();
  };
}
