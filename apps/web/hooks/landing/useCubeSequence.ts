import { useEffect, useRef } from "react";
import { startCubePlayer } from "@/lib/landing/cubePlayer";
import { watchReducedMotion } from "@/lib/landing/deviceHints";

export function useCubeSequence(stageId: string) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = document.getElementById(stageId);
    if (!canvas || !stage) {
      return;
    }

    let stopPlayer = startCubePlayer(canvas, stage);
    const stopWatching = watchReducedMotion(() => {
      stopPlayer();
      stopPlayer = startCubePlayer(canvas, stage);
    });

    return () => {
      stopWatching();
      stopPlayer();
    };
  }, [stageId]);

  return canvasRef;
}
