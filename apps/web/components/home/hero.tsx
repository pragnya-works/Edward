"use client"

import AuthenticatedPromptbar from "@/components/authenticatedPromptbar"
import { FlipWords } from "@edward/ui/components/ui/flipWords";
import { SITE_DESCRIPTION } from "@/lib/site";

export function Hero() {
  const words = ["better", "modern", "minimalist", "awesome", "simple"];

  return (
    <div className="relative z-10 flex min-h-[60vh] flex-col items-center justify-center px-4 pt-16 pb-10 sm:pt-20 md:min-h-[80vh] md:pt-0 md:pb-20">
      <div className="flex w-full max-w-3xl flex-col items-center">
        <h1 className="mb-5 text-center font-bold leading-[1.1] tracking-tight text-foreground text-3xl md:text-5xl lg:text-6xl select-none">
          Ask{" "}
          <span className="bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent">
            Edward
          </span>{" "}
          to ship{" "}
          <FlipWords className="italic font-normal" words={words} />{" "}
          web apps.
        </h1>

        <p className="mb-12 text-center text-base leading-normal text-muted-foreground md:text-lg lg:text-xl max-w-xl">
          {SITE_DESCRIPTION}
        </p>

        <div className="w-full mt-2">
          <AuthenticatedPromptbar />
        </div>
      </div>
    </div>
  );
}
