"use client"

import AuthenticatedPromptbar from "@/components/authenticatedPromptbar"
import { FlipWords } from "@edward/ui/components/ui/flipWords";
import { FadeInOnScroll } from "./fadeInOnScroll";

export function Hero() {
  const words = ["agent", "sandbox", "preview"];

  return (
    <div className="relative z-10 flex min-h-[60vh] flex-col items-center justify-center px-4 pb-10 md:min-h-[80vh] md:pb-20">

      <div className="flex w-full max-w-3xl flex-col items-center">
        <FadeInOnScroll delay={0.1} className="w-full flex justify-center">
          <h1 className="mb-5 text-center font-bold leading-[1.1] tracking-tight text-foreground text-3xl md:text-5xl lg:text-6xl select-none">
            Explore <span className="bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent">Edward</span>&apos;s <br />
            <FlipWords className="italic font-normal" words={words} />
            systems.
          </h1>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <p className="mb-4 text-center text-base leading-normal text-muted-foreground md:text-lg lg:text-xl max-w-xl">
            An AI app builder made to explore agent orchestration, sandbox builds, and streaming from first principles.
          </p>
          <p className="mb-12 text-center text-sm leading-relaxed text-muted-foreground max-w-xl">
            Edward is an experimental project, not a production-ready service.{" "}
            <a
              href="https://github.com/pragnya-works/Edward#production-readiness"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Read the limitations
            </a>
            .
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.3} className="w-full">
          <div className="w-full mt-2">
            <AuthenticatedPromptbar />
          </div>
        </FadeInOnScroll>
      </div>
    </div>
  );
}

