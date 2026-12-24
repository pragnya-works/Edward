import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createFrameStore, type FrameStore } from "./frameStore";

const FRAMES = Array.from({ length: 20 }, (_, index) => index);

function flush() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

describe("createFrameStore", () => {
  let finishDecodes: (() => void)[] = [];
  let openBitmaps = 0;

  async function finishNextDecode(): Promise<void> {
    finishDecodes.shift()?.();
    await flush();
  }

  beforeEach(() => {
    finishDecodes = [];
    openBitmaps = 0;
    vi.stubGlobal("fetch", async (): Promise<Response> => new Response("frame"));
    vi.stubGlobal(
      "createImageBitmap",
      () =>
        new Promise((resolve) => {
          finishDecodes.push(() => {
            openBitmaps += 1;
            resolve({
              close: () => {
                openBitmaps -= 1;
              },
            });
          });
        }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  async function createLoadedStore(): Promise<FrameStore> {
    const store = createFrameStore({ isCompact: true, onChange: () => undefined });
    store.load(FRAMES);
    await flush();
    return store;
  }

  it("limits pending decodes when the focus jumps", async (): Promise<void> => {
    const store = await createLoadedStore();
    store.focus(0, 5);
    store.focus(15, 5);
    expect(finishDecodes).toHaveLength(3);
  });

  it("moves on to the latest frames and closes the outdated ones", async (): Promise<void> => {
    const store = await createLoadedStore();
    store.focus(0, 5);
    store.focus(15, 5);
    while (finishDecodes.length > 0) {
      await finishNextDecode();
    }
    expect(FRAMES.filter((frame) => store.get(frame))).toEqual([13, 14, 15, 16, 17]);
    expect(openBitmaps).toBe(5);
  });

  it("keeps nothing when a decode finishes after release", async (): Promise<void> => {
    const store = await createLoadedStore();
    store.focus(0, 5);
    store.release();
    while (finishDecodes.length > 0) {
      await finishNextDecode();
    }
    expect(openBitmaps).toBe(0);
  });

  it("recovers when a frame fails once", async (): Promise<void> => {
    vi.useFakeTimers();
    const respond = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockImplementation(async (): Promise<Response> => new Response("frame"));
    vi.stubGlobal("fetch", respond);
    const store = createFrameStore({ isCompact: true, onChange: () => undefined });
    store.load([0]);
    await vi.runAllTimersAsync();
    store.focus(0, 1);
    expect(finishDecodes).toHaveLength(1);
    expect(store.hasFailed(0)).toBe(false);
    vi.useRealTimers();
  });

  it("gives up on a frame after three attempts", async (): Promise<void> => {
    vi.useFakeTimers();
    const respond = vi.fn().mockRejectedValue(new Error("offline"));
    const onChange = vi.fn();
    vi.stubGlobal("fetch", respond);
    const store = createFrameStore({ isCompact: true, onChange });
    store.load([0]);
    await vi.runAllTimersAsync();
    expect(respond).toHaveBeenCalledTimes(3);
    expect(store.hasFailed(0)).toBe(true);
    expect(onChange).toHaveBeenCalledOnce();
    vi.useRealTimers();
  });
});
