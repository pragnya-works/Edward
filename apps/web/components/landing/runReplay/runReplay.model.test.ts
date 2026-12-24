import { describe, expect, it } from "vitest";
import {
  INITIAL_REPLAY_STATE,
  RUN_EVENTS,
  getStatusLabel,
  isCatchingUp,
  isComplete,
  replayReducer,
  type ReplayAction,
  type ReplayState,
} from "./runReplay.model";

function apply(actions: ReplayAction["type"][], from: ReplayState = INITIAL_REPLAY_STATE) {
  return actions.reduce((state, type) => replayReducer(state, { type }), from);
}

describe("replayReducer", () => {
  it("moves the cursor with each saved event while connected", () => {
    expect(apply(["START_RUN", "SAVE_EVENT"])).toMatchObject({ savedCount: 2, cursor: 2 });
  });

  it("keeps saving events while the browser is gone", () => {
    const state = apply(["START_RUN", "DISCONNECT", "SAVE_EVENT", "SAVE_EVENT"]);
    expect(state).toMatchObject({ savedCount: 3, cursor: 1, isConnected: false, isRunning: true });
    expect(isCatchingUp(state)).toBe(false);
  });

  it("replays the missed events in order from the cursor", () => {
    const back = apply(["START_RUN", "DISCONNECT", "SAVE_EVENT", "SAVE_EVENT", "RECONNECT"]);
    expect(back).toMatchObject({ cursor: 1, replayedFrom: 1 });
    expect(isCatchingUp(back)).toBe(true);
    expect(apply(["REPLAY_EVENT"], back)).toMatchObject({ cursor: 2, replayedFrom: 1 });
    expect(apply(["REPLAY_EVENT", "REPLAY_EVENT"], back)).toMatchObject({ cursor: 3, replayedFrom: null });
  });

  it("does not skip events saved during a replay", () => {
    const state = apply(["START_RUN", "DISCONNECT", "SAVE_EVENT", "SAVE_EVENT", "RECONNECT", "SAVE_EVENT"]);
    expect(state).toMatchObject({ savedCount: 4, cursor: 1 });
  });

  it("is complete only once the browser has every event", () => {
    const saves = RUN_EVENTS.map(() => "SAVE_EVENT" as const);
    expect(isComplete(apply(["START_RUN", ...saves]))).toBe(true);
    expect(isComplete(apply(["START_RUN", "DISCONNECT", ...saves]))).toBe(false);
  });

  it("describes what the browser missed", () => {
    const away = apply(["START_RUN", "DISCONNECT", "SAVE_EVENT"]);
    expect(getStatusLabel(away)).toBe("Tab closed. 1 event saved for later.");
    expect(getStatusLabel(apply(["SAVE_EVENT", "RECONNECT"], away))).toBe(
      "Replaying from event 2",
    );
  });
});
