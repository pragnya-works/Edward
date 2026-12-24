import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { DEMO_URL } from "@/lib/landing/links";

const CONTROL_CLASS =
  "flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-[0.9375rem] whitespace-nowrap transition-colors hover:bg-white/18";

interface ShowreelControlsProps {
  videoId: string;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlayback: () => void;
  onToggleSound: () => void;
}

export function ShowreelControls({
  videoId,
  isPlaying,
  isMuted,
  onTogglePlayback,
  onToggleSound,
}: ShowreelControlsProps) {
  const PlaybackIcon = isPlaying ? Pause : Play;
  const SoundIcon = isMuted ? VolumeX : Volume2;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        aria-controls={videoId}
        className={CONTROL_CLASS}
        onClick={onTogglePlayback}
      >
        <PlaybackIcon className="size-4" aria-hidden="true" />
        {isPlaying ? "Pause" : "Play"}
      </button>
      <button
        type="button"
        aria-controls={videoId}
        className={CONTROL_CLASS}
        onClick={onToggleSound}
      >
        <SoundIcon className="size-4" aria-hidden="true" />
        {isMuted ? "Turn sound on" : "Turn sound off"}
      </button>
      <a
        href={DEMO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={CONTROL_CLASS}
      >
        Full demo on YouTube
      </a>
    </div>
  );
}
