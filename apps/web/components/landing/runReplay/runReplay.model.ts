import { ParserEventType } from "@edward/shared/streamEvents";

export interface ReplayEvent {
  type: ParserEventType;
  detail: string;
}

export interface ReplayState {
  savedCount: number;
  cursor: number;
  isConnected: boolean;
  isRunning: boolean;
  replayedFrom: number | null;
}

export type ReplayAction =
  | { type: "START_RUN" }
  | { type: "SAVE_EVENT" }
  | { type: "REPLAY_EVENT" }
  | { type: "DISCONNECT" }
  | { type: "RECONNECT" };

export const RUN_EVENTS: readonly ReplayEvent[] = [
  { type: ParserEventType.META, detail: "session_start" },
  { type: ParserEventType.TEXT, detail: "On it. A Next.js app with the total…" },
  { type: ParserEventType.SANDBOX_START, detail: "invoice-dashboard" },
  { type: ParserEventType.INSTALL_CONTENT, detail: "recharts, lucide-react" },
  { type: ParserEventType.FILE_END, detail: "src/lib/invoices.ts" },
  { type: ParserEventType.FILE_END, detail: "src/components/invoice-list.tsx" },
  { type: ParserEventType.FILE_END, detail: "src/components/trend-chart.tsx" },
  { type: ParserEventType.FILE_END, detail: "src/app/page.tsx" },
  { type: ParserEventType.SANDBOX_END, detail: "4 files" },
  { type: ParserEventType.BUILD_STATUS, detail: "queued" },
  { type: ParserEventType.META, detail: "session_complete" },
];

export const INITIAL_REPLAY_STATE: ReplayState = {
  savedCount: 0,
  cursor: 0,
  isConnected: true,
  isRunning: false,
  replayedFrom: null,
};

export function isCatchingUp(state: ReplayState): boolean {
  return state.isConnected && state.cursor < state.savedCount;
}

export function isComplete(state: ReplayState): boolean {
  return (
    state.savedCount >= RUN_EVENTS.length && state.cursor >= state.savedCount
  );
}

export function canStartRun(state: ReplayState): boolean {
  return !state.isRunning && state.isConnected && !isCatchingUp(state);
}

export function getStatusLabel(state: ReplayState): string {
  if (!state.isConnected) {
    const missedCount = state.savedCount - state.cursor;
    if (missedCount === 0) {
      return "Tab closed. The run is still going.";
    }
    const noun = missedCount === 1 ? "event" : "events";
    return `Tab closed. ${missedCount} ${noun} saved for later.`;
  }
  if (state.replayedFrom !== null) {
    return `Replaying from event ${state.replayedFrom + 1}`;
  }
  if (isComplete(state)) {
    return "Run finished. Nothing was lost.";
  }
  return state.isRunning ? "Connected. Events arrive live." : "Ready to start";
}

export function getActionLabel(state: ReplayState): string {
  if (canStartRun(state)) {
    return isComplete(state) ? "Run it again" : "Start the run";
  }
  return state.isConnected ? "Close the tab" : "Open it again";
}

export function replayReducer(
  state: ReplayState,
  action: ReplayAction,
): ReplayState {
  switch (action.type) {
    case "START_RUN":
      return {
        ...INITIAL_REPLAY_STATE,
        savedCount: 1,
        cursor: 1,
        isRunning: true,
      };
    case "SAVE_EVENT": {
      const savedCount = Math.min(RUN_EVENTS.length, state.savedCount + 1);
      const isLive = state.isConnected && state.cursor === state.savedCount;
      return {
        ...state,
        savedCount,
        cursor: isLive ? savedCount : state.cursor,
        isRunning: savedCount < RUN_EVENTS.length,
      };
    }
    case "REPLAY_EVENT": {
      if (!isCatchingUp(state)) {
        return state;
      }
      const cursor = state.cursor + 1;
      return {
        ...state,
        cursor,
        replayedFrom: cursor >= state.savedCount ? null : state.replayedFrom,
      };
    }
    case "DISCONNECT":
      return { ...state, isConnected: false, replayedFrom: null };
    case "RECONNECT":
      return {
        ...state,
        isConnected: true,
        replayedFrom: state.cursor < state.savedCount ? state.cursor : null,
      };
  }
}
