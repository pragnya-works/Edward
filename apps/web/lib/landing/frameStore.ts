import { closestFrames, getFrameUrl } from "./cubeFrames";

const PARALLEL_LOADS = 4;
const PARALLEL_DECODES = 3;
const LOAD_ATTEMPTS = 3;
const RETRY_DELAY_MS = 800;

interface FrameStoreOptions {
  isCompact: boolean;
  onChange: () => void;
}

export interface FrameStore {
  load: (frames: readonly number[]) => void;
  focus: (target: number, maxDecoded: number) => void;
  get: (frame: number) => ImageBitmap | undefined;
  nearest: (target: number) => number | undefined;
  hasFailed: (frame: number) => boolean;
  release: () => void;
  dispose: () => void;
}

function wait(durationMs: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, durationMs));
}

export function createFrameStore({
  isCompact,
  onChange,
}: FrameStoreOptions): FrameStore {
  const blobs = new Map<number, Blob>();
  const bitmaps = new Map<number, ImageBitmap>();
  const decoding = new Set<number>();
  const failed = new Set<number>();
  const abortController = new AbortController();
  const { signal } = abortController;
  let queue: number[] = [];
  let wanted: number[] = [];
  let activeLoads = 0;

  async function fetchFrame(frame: number): Promise<Blob | undefined> {
    try {
      const response = await fetch(getFrameUrl(frame, isCompact), {
        signal,
        priority: "low",
      });
      return response.ok ? await response.blob() : undefined;
    } catch {
      return undefined;
    }
  }

  async function fetchWithRetry(frame: number): Promise<Blob | undefined> {
    for (let attempt = 0; attempt < LOAD_ATTEMPTS && !signal.aborted; attempt += 1) {
      if (attempt > 0) {
        await wait(RETRY_DELAY_MS * attempt);
      }
      const blob = await fetchFrame(frame);
      if (blob) {
        return blob;
      }
    }
    return undefined;
  }

  async function loadFrame(frame: number): Promise<void> {
    const blob = await fetchWithRetry(frame);
    activeLoads -= 1;
    if (signal.aborted) {
      return;
    }
    if (blob) {
      blobs.set(frame, blob);
    } else {
      failed.add(frame);
    }
    onChange();
    loadNextFrames();
  }

  function loadNextFrames() {
    while (activeLoads < PARALLEL_LOADS && !signal.aborted) {
      const frame = queue.shift();
      if (frame === undefined) {
        return;
      }
      activeLoads += 1;
      void loadFrame(frame);
    }
  }

  async function decodeFrame(frame: number, blob: Blob): Promise<void> {
    decoding.add(frame);
    try {
      const bitmap = await createImageBitmap(blob);
      if (!wanted.includes(frame)) {
        bitmap.close();
        return;
      }
      bitmaps.set(frame, bitmap);
      onChange();
    } catch {
      blobs.delete(frame);
      failed.add(frame);
      onChange();
    } finally {
      decoding.delete(frame);
      decodeWantedFrames();
    }
  }

  function decodeWantedFrames() {
    for (const frame of wanted) {
      if (decoding.size >= PARALLEL_DECODES) {
        return;
      }
      const blob = blobs.get(frame);
      if (blob && !bitmaps.has(frame) && !decoding.has(frame)) {
        void decodeFrame(frame, blob);
      }
    }
  }

  function keepOnly(frames: readonly number[]) {
    for (const [frame, bitmap] of bitmaps) {
      if (!frames.includes(frame)) {
        bitmap.close();
        bitmaps.delete(frame);
      }
    }
  }

  function release() {
    wanted = [];
    keepOnly([]);
  }

  return {
    load(frames) {
      queue.push(...frames);
      loadNextFrames();
    },
    focus(target, maxDecoded) {
      wanted = closestFrames(blobs.keys(), target, maxDecoded);
      keepOnly(wanted);
      decodeWantedFrames();
    },
    get(frame) {
      return bitmaps.get(frame);
    },
    nearest(target) {
      return closestFrames(bitmaps.keys(), target, 1)[0];
    },
    hasFailed(frame) {
      return failed.has(frame);
    },
    release,
    dispose() {
      abortController.abort();
      queue = [];
      release();
      blobs.clear();
    },
  };
}
