import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { useInView } from "motion/react";
import { useTabVisibility } from "@edward/ui/hooks/useTabVisibility";
import {
  isCompactViewport,
  isConstrainedDevice,
  prefersReducedMotion,
  watchReducedMotion,
} from "@/lib/landing/deviceHints";

const FULL_VIDEO_URL = "/showreel/edward-1080p.mp4";
const COMPACT_VIDEO_URL = "/showreel/edward-720p.mp4";

function playVideo(video: HTMLVideoElement) {
  if (!video.hasAttribute("src")) {
    const isCompact = isCompactViewport() || isConstrainedDevice();
    video.src = isCompact ? COMPACT_VIDEO_URL : FULL_VIDEO_URL;
  }
  void video.play().catch(() => undefined);
}

export function useShowreelPlayback() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackChoiceRef = useRef<boolean | null>(null);
  const isInView = useInView(videoRef, { amount: 0.35 });
  const isTabVisible = useTabVisibility();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasPicture, setHasPicture] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const syncPlayback = () => {
      const canAutoplay = !prefersReducedMotion() && !isConstrainedDevice();
      const shouldPlay = playbackChoiceRef.current ?? canAutoplay;
      if (isInView && isTabVisible && shouldPlay) {
        playVideo(video);
      } else {
        video.pause();
      }
    };

    syncPlayback();
    return watchReducedMotion(syncPlayback);
  }, [isInView, isTabVisible]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    playbackChoiceRef.current = video.paused;
    if (video.paused) {
      playVideo(video);
    } else {
      video.pause();
    }
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (!video.muted && video.paused) {
      playbackChoiceRef.current = true;
      playVideo(video);
    }
  }

  function handleTimeUpdate({ currentTarget }: SyntheticEvent<HTMLVideoElement>) {
    if (currentTarget.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      setHasPicture(true);
    }
  }

  return {
    videoRef,
    isPlaying,
    isMuted,
    hasPicture,
    togglePlayback,
    toggleSound,
    videoEvents: {
      onPlay: () => setIsPlaying(true),
      onTimeUpdate: handleTimeUpdate,
      onPause: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    },
  };
}
