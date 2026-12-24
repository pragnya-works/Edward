import { sourceUrl } from "@/lib/landing/links";

const WRITTEN = [
  {
    name: "Agent loop",
    body: "Runs the turns, watches the token budget and decides when to stop.",
    path: "apps/api/services/chat/session/loop",
  },
  {
    name: "Stream parser",
    body: "Picks files and tool calls out of the model’s text while it is still arriving.",
    path: "apps/api/lib/llm",
  },
  {
    name: "Tool gateway",
    body: "Applies the rules for each tool call and keeps its result.",
    path: "apps/api/services/tools",
  },
  {
    name: "Run lifecycle",
    body: "Queues, saves, replays and cancels runs.",
    path: "apps/api/services/runs",
  },
  {
    name: "Sandbox and builds",
    body: "Starts the sandbox, builds the project and uploads the preview.",
    path: "apps/api/services/sandbox",
  },
  {
    name: "GitHub sync",
    body: "Works out what changed and commits it to your branch.",
    path: "packages/octokit",
  },
] as const;

export function BuiltFromScratch() {
  return (
    <section aria-labelledby="scratch-title" className="relative pb-32 lg:pb-48">
      <picture>
        <img
          src="/landing/v2/macro.webp"
          srcSet="/landing/v2/macro-1100.webp 1100w, /landing/v2/macro.webp 2200w"
          sizes="(max-width: 1023px) 160vw, 100vw"
          alt=""
          width={2200}
          height={1100}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover object-[88%_0%] sm:aspect-[5/2] lg:absolute lg:inset-x-0 lg:top-0 lg:h-[46rem] lg:object-[100%_0%]"
        />
      </picture>
      <div className="landing-shell relative -mt-10 lg:mt-0 lg:pt-[21rem]">
        <h2
          id="scratch-title"
          className="max-w-[17ch] text-[clamp(2.75rem,1.2rem+6.2vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.05em] text-balance"
        >
          The agent is written from scratch
        </h2>

        <div className="mt-16 grid gap-x-8 gap-y-14 lg:mt-28 lg:grid-cols-12">
          <div className="landing-lead space-y-5 lg:col-span-4">
            <p>
              There is no agent framework underneath. Edward was built to
              understand how a tool like this works, so the parts that make
              decisions are its own.
            </p>
            <p>
              Next.js, Express, BullMQ, Redis, Postgres, Vercel Sandbox, Better Auth and
              the model SDKs do the rest.
            </p>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {WRITTEN.map(({ name, body, path }) => (
              <li key={path} className="border-t border-(--lp-line) last:border-b">
                <a
                  href={sourceUrl(path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-8 gap-y-1.5 py-6 sm:grid-cols-[13rem_1fr]"
                >
                  <span className="text-xl font-medium tracking-[-0.02em] underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
                    {name}
                  </span>
                  <span className="leading-relaxed text-(--lp-mute)">{body}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
