const IDLE_TIMEOUT_MS = 1500;
const FALLBACK_DELAY_MS = 200;

function requestIdle(task: () => void): () => void {
  if ("requestIdleCallback" in window) {
    const idleId = window.requestIdleCallback(task, { timeout: IDLE_TIMEOUT_MS });
    return () => window.cancelIdleCallback(idleId);
  }

  const timeoutId = setTimeout(task, FALLBACK_DELAY_MS);
  return () => clearTimeout(timeoutId);
}

export function whenIdle(task: () => void): () => void {
  if (document.readyState === "complete") {
    return requestIdle(task);
  }

  let cancelIdle: (() => void) | undefined;
  const handleLoad = () => {
    cancelIdle = requestIdle(task);
  };
  window.addEventListener("load", handleLoad, { once: true });

  return () => {
    window.removeEventListener("load", handleLoad);
    cancelIdle?.();
  };
}
