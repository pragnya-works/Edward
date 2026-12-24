import { GitBranch, Lock } from "lucide-react";

const COMMIT_FILES = [
  { path: "package.json", change: "changed" },
  { path: "src/app/page.tsx", change: "changed" },
  { path: "src/components/invoice-list.tsx", change: "added" },
  { path: "src/components/trend-chart.tsx", change: "added" },
  { path: "src/lib/invoices.ts", change: "added" },
] as const;

const FACTS = [
  {
    title: "Private to start with",
    body: "New repositories are created private. You can also connect one you already have.",
  },
  {
    title: "Only what changed",
    body: "Each file is compared with the branch first. Unchanged files stay out of the commit.",
  },
  {
    title: "No force-push",
    body: "If someone pushes while a sync is running, it stops and asks you to refresh.",
  },
] as const;

export function RepoSync() {
  return (
    <section aria-labelledby="repo-title" className="pb-32 lg:pb-52">
      <div className="landing-shell grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <figure className="order-last overflow-hidden rounded-2xl bg-[#0c0f10] text-[#f1f4f4] lg:order-first lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 pt-6 text-[0.9375rem] text-[#9ba4a6] sm:px-8 sm:pt-8">
            <span className="flex items-center gap-2">
              <Lock className="size-4" aria-hidden="true" />
              you/invoice-dashboard
            </span>
            <span className="flex items-center gap-2">
              <GitBranch className="size-4" aria-hidden="true" />
              main
            </span>
          </div>
          <p className="px-5 pt-10 text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] leading-tight font-medium tracking-[-0.035em] sm:px-8 lg:pt-20">
            Initial commit from Edward
          </p>
          <ul className="px-5 pt-6 pb-8 font-mono text-[0.8125rem] sm:px-8 sm:text-sm">
            {COMMIT_FILES.map(({ path, change }) => (
              <li key={path} className="flex justify-between gap-6 border-t border-white/10 py-3.5">
                <span className="min-w-0 truncate">{path}</span>
                <span className={change === "added" ? "text-[#56c1da]" : "text-[#9ba4a6]"}>
                  {change}
                </span>
              </li>
            ))}
          </ul>
          <figcaption className="sr-only">
            Sample commit with two changed files and three added files
          </figcaption>
        </figure>

        <div className="lg:col-span-5 lg:pl-8">
          <h2 id="repo-title" className="landing-h2">
            Take the code to GitHub
          </h2>
          <dl className="mt-10 space-y-7 lg:mt-14">
            {FACTS.map(({ title, body }) => (
              <div key={title}>
                <dt className="text-lg font-medium">{title}</dt>
                <dd className="mt-1.5 max-w-[28rem] leading-relaxed text-(--lp-mute)">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
