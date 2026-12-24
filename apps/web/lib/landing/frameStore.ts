import { closestFrames, getFrameUrl } from "./cubeFrames";

const PARALLEL_LOADS = 4;
const PARALLEL_DECODES = 3;

interface FrameStoreOptions {
  isCompact: boolean;
  onChange: () => void;
}

export interface FrameStore {
  load: (frames: readonly number[]) => void;
  focus: (target: number, maxDecoded: number) => void;
  get: (frame: number) => ImageBitmap | undefined;
  nearest: (target: number) => number | undefined;
  release: () => void;
  dispose: () => void;
}

export function createFrameStore({
  isCompact,
  onChange,
}: FrameStoreOptions): FrameStore {
  const blobs = new Map<number, Blob>();
  const bitmaps = new Map<number, ImageBitmap>();
  const decoding = new Set<number>();
  const abortController = new AbortController();
  const { signal } = abortController;
  let queue: number[] = [];
  let wanted: number[] = [];
  let activeLoads = 0;

  async function fetchFrame(frame: number) {
    try {
      const response = await fetch(getFrameUrl(frame, isCompact), {
        signal,
        priority: "low",
      });
      if (response.ok) {
        blobs.set(frame, await response.blob());
        onChange();
      }
    } catch {
      return;
    } finally {
      activeLoads -= 1;
      loadNextFrames();
    }
  }

  function loadNextFrames() {
    while (activeLoads < PARALLEL_LOADS && !signal.aborted) {
      const frame = queue.shift();
      if (frame === undefined) {
        return;
      }
      activeLoads += 1;
      void fetchFrame(frame);
    }
  }

  async function decodeFrame(frame: number, blob: Blob) {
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
    release,
    dispose() {
      abortController.abort();
      queue = [];
      release();
      blobs.clear();
    },
  };
}
