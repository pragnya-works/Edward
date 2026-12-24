import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearPromptDraft,
  keepPromptDraftForSignIn,
  savePromptDraft,
  takePromptDraft,
} from "./promptDraft";

const PROMPT = "An invoice dashboard";
const ELEVEN_MINUTES_MS = 11 * 60 * 1000;

describe("promptDraft", () => {
  beforeEach(() => {
    const items = new Map<string, string>();
    vi.useFakeTimers();
    vi.stubGlobal("sessionStorage", {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => items.set(key, value),
      removeItem: (key: string) => items.delete(key),
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("returns the draft once after sign-in", () => {
    savePromptDraft(PROMPT);
    keepPromptDraftForSignIn();
    expect(takePromptDraft()).toBe(PROMPT);
    expect(takePromptDraft()).toBeNull();
  });

  it("drops a draft whose sign-in never started", () => {
    savePromptDraft(PROMPT);
    expect(takePromptDraft()).toBeNull();
  });

  it("drops a draft whose sign-in took too long", () => {
    savePromptDraft(PROMPT);
    keepPromptDraftForSignIn();
    vi.advanceTimersByTime(ELEVEN_MINUTES_MS);
    expect(takePromptDraft()).toBeNull();
  });

  it("drops a cleared draft", () => {
    savePromptDraft(PROMPT);
    clearPromptDraft();
    keepPromptDraftForSignIn();
    expect(takePromptDraft()).toBeNull();
  });

  it("reports a failed save", () => {
    vi.stubGlobal("sessionStorage", undefined);
    expect(savePromptDraft(PROMPT)).toBe(false);
  });
});
