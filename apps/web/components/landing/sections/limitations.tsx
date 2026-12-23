import { REPO_URL } from "@/lib/landing/links";

const LIMITATIONS = [
  {
    title: "A good build can have a broken preview",
    body: "A build can be marked successful when only some of the preview files were uploaded. Check the preview itself.",
  },
  {
    title: "A timeout does not stop the work",
    body: "When a worker times out it reports a failure, but the build or backup underneath can carry on.",
  },
  {
    title: "Containers run generated code",
    body: "Networking is cut after setup and turned back on for installs and builds. If cutting it fails, a container can stay connected.",
  },
  {
    title: "Tests use stand-ins",
    body: "The API tests mock Postgres, Redis, Docker and the cloud services, so passing them says little about a real deployment.",
  },
] as const;

export function Limitations() {
  return (
    <section
      id="limitations"
      aria-labelledby="limitations-title"
      className="scroll-mt-28 pb-32 lg:pb-48"
    >
      <div className="landing-shell grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="limitations-title" className="landing-h2">
            It isn’t ready for production
          </h2>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
            <a
              href={`${REPO_URL}#production-readiness`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 underline decoration-(--lp-line) underline-offset-4 transition-colors hover:decoration-current"
            >
              All known limits
            </a>
            <a
              href={`${REPO_URL}/blob/main/TRADEOFFS.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 underline decoration-(--lp-line) underline-offset-4 transition-colors hover:decoration-current"
            >
              Design trade-offs
            </a>
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:gap-y-16">
          {LIMITATIONS.map(({ title, body }) => (
            <div key={title}>
              <dt className="text-xl leading-snug font-medium tracking-[-0.02em] text-balance">
                {title}
              </dt>
              <dd className="mt-3 leading-relaxed text-(--lp-mute)">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
