"use client";

import { cn } from "@edward/ui/lib/utils";
import { useShowreelPlayback } from "@/hooks/landing/useShowreelPlayback";
import { ShowreelControls } from "./showreelControls";

const VIDEO_ID = "showreel-video";

export function Showreel() {
  const {
    videoRef,
    isPlaying,
    isMuted,
    hasPicture,
    togglePlayback,
    toggleSound,
    videoEvents,
  } = useShowreelPlayback();

  return (
    <section
      id="showreel"
      aria-labelledby="showreel-title"
      className="pt-24 pb-28 lg:pt-32 lg:pb-40"
    >
      <div className="landing-shell mb-10 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="showreel-title" className="landing-h2 max-w-[13ch]">
          Watch it build a habit tracker
        </h2>
        <ShowreelControls
          videoId={VIDEO_ID}
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlayback={togglePlayback}
          onToggleSound={toggleSound}
        />
      </div>

      <div className="mx-auto max-w-[120rem] sm:px-4">
        <div className="relative overflow-hidden bg-black sm:rounded-2xl">
          <video
            id={VIDEO_ID}
            ref={videoRef}
            aria-label="Showreel: a habit tracker goes from prompt to code, preview and GitHub repository"
            className="block aspect-video w-full object-cover"
            width={1920}
            height={1080}
            preload="none"
            muted={isMuted}
            loop
            playsInline
            disablePictureInPicture
            {...videoEvents}
          />
          <picture>
            <img
              src="/landing/v1/showreel-1600.webp"
              srcSet="/landing/v1/showreel-800.webp 800w, /landing/v1/showreel-1600.webp 1600w"
              sizes="100vw"
              alt=""
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className={cn(
                "pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-300",
                hasPicture && "opacity-0",
              )}
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
