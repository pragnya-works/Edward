import { GitHub } from "@edward/ui/components/icons/github";
import { REPO_URL } from "@/lib/landing/links";
import { SignInButton } from "../header/signInButton";

export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="landing-grain relative isolate overflow-hidden">
      <picture>
        <source media="(max-width: 1023px)" srcSet="/landing/v2/closing-portrait.webp" />
        <img
          src="/landing/v2/closing.webp"
          srcSet="/landing/v2/closing-1400.webp 1400w, /landing/v2/closing.webp 2200w"
          sizes="100vw"
          alt=""
          width={2200}
          height={1100}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 size-full object-cover object-bottom lg:object-[75%_50%]"
        />
      </picture>
      <div className="landing-shell flex min-h-[50rem] flex-col pt-20 pb-16 md:min-h-[66rem] lg:min-h-[max(38rem,50vw)] lg:justify-center">
        <h2
          id="closing-title"
          className="max-w-[9ch] text-[clamp(3rem,1.4rem+5.6vw,7rem)] leading-[0.94] font-medium tracking-[-0.05em]"
        >
          What will you ask for?
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <SignInButton className="flex h-13 items-center gap-2.5 rounded-full bg-(--lp-ink) px-7 font-medium text-(--lp-ground) transition-colors hover:bg-white">
            <GitHub className="size-5" aria-hidden="true" />
            Continue with GitHub
          </SignInButton>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-13 items-center rounded-full bg-white/12 px-7 font-medium transition-colors hover:bg-white/20"
          >
            View the source
          </a>
        </div>
      </div>
    </section>
  );
}
