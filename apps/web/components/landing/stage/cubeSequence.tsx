"use client";

import { useCubeSequence } from "@/hooks/landing/useCubeSequence";

interface CubeSequenceProps {
  stageId: string;
}

export function CubeSequence({ stageId }: CubeSequenceProps) {
  const canvasRef = useCubeSequence(stageId);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="invisible absolute inset-0 size-full"
    />
  );
}
