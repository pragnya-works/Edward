import { useEffect, useRef } from "react";
import { startCubePlayer } from "@/lib/landing/cubePlayer";

export function useCubeSequence(stageId: string) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = document.getElementById(stageId);
    if (!canvas || !stage) {
      return;
    }

    return startCubePlayer(canvas, stage);
  }, [stageId]);

  return canvasRef;
}
