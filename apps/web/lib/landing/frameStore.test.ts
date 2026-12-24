import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createFrameStore } from "./frameStore";

const FRAMES = Array.from({ length: 20 }, (_, index) => index);

function flush() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

describe("createFrameStore", () => {
  let finishDecodes: (() => void)[] = [];
  let openBitmaps = 0;

  async function finishNextDecode() {
    finishDecodes.shift()?.();
    await flush();
  }

  beforeEach(() => {
    finishDecodes = [];
    openBitmaps = 0;
    vi.stubGlobal("fetch", async () => new Response("frame"));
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

  async function createLoadedStore() {
    const store = createFrameStore({ isCompact: true, onChange: () => undefined });
    store.load(FRAMES);
    await flush();
    return store;
  }

  it("limits pending decodes when the focus jumps", async () => {
    const store = await createLoadedStore();
    store.focus(0, 5);
    store.focus(15, 5);
    expect(finishDecodes).toHaveLength(3);
  });

  it("moves on to the latest frames and closes the outdated ones", async () => {
    const store = await createLoadedStore();
    store.focus(0, 5);
    store.focus(15, 5);
    while (finishDecodes.length > 0) {
      await finishNextDecode();
    }
    expect(FRAMES.filter((frame) => store.get(frame))).toEqual([13, 14, 15, 16, 17]);
    expect(openBitmaps).toBe(5);
  });

  it("keeps nothing when a decode finishes after release", async () => {
    const store = await createLoadedStore();
    store.focus(0, 5);
    store.release();
    while (finishDecodes.length > 0) {
      await finishNextDecode();
    }
    expect(openBitmaps).toBe(0);
  });
});
