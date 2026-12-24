import {
  COARSE_FRAMES,
  FINE_FRAMES,
  LAST_FRAME,
  REST_FRAMES,
  frameForStep,
  getFrameSize,
  stepProgress,
} from "./cubeFrames";
import {
  isConstrainedDevice,
  needsCompactFrames,
  prefersReducedMotion,
} from "./deviceHints";
import { smoothstep } from "./easing";
import { createFrameStore } from "./frameStore";
import { createScreenStack } from "./screenStack";
import { getStageElements, measureStep } from "./stageProgress";
import { whenIdle } from "./whenIdle";

const FOLLOW_TIME_MS = 80;
const DEFAULT_FRAME_MS = 1000 / 60;
const MAX_FRAME_MS = 64;
const SETTLED_DISTANCE = 0.0008;
const MAX_DECODED = 5;
const MAX_DECODED_AT_REST = 2;
const REST_FADE_SHARE = 0.6;
const GROUND_COLOR = "#050709";

export function startCubePlayer(
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
): () => void {
  const context = canvas.getContext("2d", { alpha: false });
  const frameElement = canvas.parentElement;
  if (!context || !frameElement) {
    return () => undefined;
  }

  const elements = getStageElements(stage);
  const screens = createScreenStack(frameElement);
  const isCompact = needsCompactFrames();
  const isMotionReduced = prefersReducedMotion();
  const isRestOnly = isMotionReduced || isConstrainedDevice();
  const size = getFrameSize(isCompact);

  let position: number | null = null;
  let drawnKey = "";
  let drawnFrame = 0;
  let lastRenderAt = 0;
  let animationFrame = 0;
  let isOnScreen = true;
  let hasRequestedFineFrames = false;

  const store = createFrameStore({ isCompact, onChange: scheduleRender });

  function prepareCanvas() {
    if (canvas.width !== size) {
      canvas.width = size;
      canvas.height = size;
    }
    canvas.style.visibility = "visible";
  }

  function clear() {
    if (!context) {
      return;
    }
    prepareCanvas();
    context.globalAlpha = 1;
    context.fillStyle = GROUND_COLOR;
    context.fillRect(0, 0, size, size);
  }

  function draw(bitmap: ImageBitmap, opacity: number) {
    if (!context) {
      return;
    }
    prepareCanvas();
    context.globalAlpha = opacity;
    context.drawImage(bitmap, 0, 0, size, size);
  }

  function follow(target: number, now: number): number {
    const elapsed = lastRenderAt
      ? Math.min(MAX_FRAME_MS, now - lastRenderAt)
      : DEFAULT_FRAME_MS;
    const distance = target - (position ?? target);
    if (position === null || Math.abs(distance) < SETTLED_DISTANCE) {
      return target;
    }
    return position + distance * (1 - Math.exp(-elapsed / FOLLOW_TIME_MS));
  }

  function renderSequence(target: number, now: number) {
    position = follow(target, now);
    const isSettled = position === target;
    lastRenderAt = isSettled ? 0 : now;

    const wantedFrame = frameForStep(position);
    const isAtRest = wantedFrame === 0 || wantedFrame === LAST_FRAME;
    store.focus(wantedFrame, isAtRest ? MAX_DECODED_AT_REST : MAX_DECODED);

    const frame = store.nearest(wantedFrame);
    const bitmap = frame === undefined ? undefined : store.get(frame);
    if (frame !== undefined && bitmap && drawnKey !== String(frame)) {
      draw(bitmap, 1);
      drawnKey = String(frame);
      drawnFrame = frame;
    }

    const opening = drawnFrame / LAST_FRAME;
    const phase =
      drawnFrame === LAST_FRAME ? stepProgress(position) : { index: 0, eased: opening };
    screens.render(phase, opening);

    if (!isSettled) {
      scheduleRender();
    }
  }

  function isPending(frame: number): boolean {
    return !store.get(frame) && !store.hasFailed(frame);
  }

  function renderRestFrames(step: number) {
    const { index, eased } = stepProgress(step);
    const progress = isMotionReduced ? Math.round(eased) : eased;
    const mix = index === 0 ? smoothstep(progress, 0, REST_FADE_SHARE) : 1;
    store.focus(0, REST_FRAMES.length);

    if (REST_FRAMES.some(isPending)) {
      return;
    }
    const closed = store.get(0);
    const open = store.get(LAST_FRAME);
    const key = mix.toFixed(3);
    if (drawnKey !== key) {
      clear();
      if (closed) {
        draw(closed, 1 - smoothstep(mix, 0, 0.5));
      }
      if (open) {
        draw(open, smoothstep(mix, 0.5, 1));
      }
      canvas.style.visibility = closed || mix > 0 ? "visible" : "hidden";
      drawnKey = key;
    }
    screens.render({ index, eased: progress }, 1);
  }

  function render(now: number) {
    animationFrame = 0;
    const step = measureStep(elements);
    if (isRestOnly || store.hasFailed(LAST_FRAME)) {
      renderRestFrames(step);
    } else {
      renderSequence(step, now);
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

  function handleResize() {
    screens.measure();
    scheduleRender();
  }

  const observer = new IntersectionObserver(([entry]) => {
    isOnScreen = entry?.isIntersecting ?? true;
    if (isOnScreen) {
      scheduleRender();
    } else {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      store.release();
      screens.hide();
    }
  });
  const cancelInitialLoad = whenIdle(() => {
    store.load(isRestOnly ? REST_FRAMES : COARSE_FRAMES);
  });

  observer.observe(stage);
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleResize);

  return () => {
    cancelInitialLoad();
    cancelAnimationFrame(animationFrame);
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleResize);
    store.dispose();
  };
}
