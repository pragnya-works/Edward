import { useEffect, useReducer, useRef } from "react";
import { useInView } from "motion/react";
import { useTabVisibility } from "@edward/ui/hooks/useTabVisibility";
import {
  INITIAL_REPLAY_STATE,
  canStartRun,
  isCatchingUp,
  replayReducer,
} from "@/components/landing/runReplay/runReplay.model";
import { prefersReducedMotion } from "@/lib/landing/deviceHints";

const SAVE_INTERVAL_MS = 1100;
const REPLAY_INTERVAL_MS = 220;

export function useRunReplay() {
  const viewRef = useRef<HTMLDivElement>(null);
  const hasStartedRef = useRef(false);
  const isInView = useInView(viewRef, { amount: 0.2 });
  const isTabVisible = useTabVisibility();
  const [state, dispatch] = useReducer(replayReducer, INITIAL_REPLAY_STATE);

  const isActive = isInView && isTabVisible;
  const isSaving = isActive && state.isRunning;
  const isReplaying = isActive && isCatchingUp(state);

  useEffect(() => {
    if (!isActive || hasStartedRef.current || prefersReducedMotion()) {
      return;
    }
    hasStartedRef.current = true;
    dispatch({ type: "START_RUN" });
  }, [isActive]);

  useEffect(() => {
    if (!isSaving) {
      return;
    }
    const intervalId = setInterval(
      () => dispatch({ type: "SAVE_EVENT" }),
      SAVE_INTERVAL_MS,
    );
    return () => clearInterval(intervalId);
  }, [isSaving]);

  useEffect(() => {
    if (!isReplaying) {
      return;
    }
    const intervalId = setInterval(
      () => dispatch({ type: "REPLAY_EVENT" }),
      REPLAY_INTERVAL_MS,
    );
    return () => clearInterval(intervalId);
  }, [isReplaying]);

  function handleAction() {
    if (canStartRun(state)) {
      hasStartedRef.current = true;
      dispatch({ type: "START_RUN" });
      return;
    }
    dispatch({ type: state.isConnected ? "DISCONNECT" : "RECONNECT" });
  }

  return { viewRef, state, handleAction };
}
