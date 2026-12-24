import { EdwardLogoLoader } from "@/components/chat/edwardLogoLoader";

interface SessionLoaderProps {
  isFadingOut?: boolean;
  fadeDurationMs?: number;
}

export function SessionLoader({
  isFadingOut = false,
  fadeDurationMs = 500,
}: SessionLoaderProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[oklch(0.145_0_0)]"
      style={{
        opacity: isFadingOut ? 0 : 1,
        transition: `opacity ${fadeDurationMs}ms ease-in-out`,
        pointerEvents: isFadingOut ? "none" : "auto",
      }}
      aria-hidden={isFadingOut}
    >
      <EdwardLogoLoader
        className="w-[240px] md:w-[320px] aspect-square text-white"
        withBackground
      />
    </div>
  );
}
