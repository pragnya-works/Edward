import { CommandBlock } from "./commandBlock";
import { REPO_URL } from "@/lib/landing/links";

const STEPS = [
  {
    title: "Get the code",
    command: `git clone ${REPO_URL}.git edward
cd edward
corepack enable
pnpm install`,
  },
  {
    title: "Start Postgres and Redis",
    command: `docker run --name edward-postgres -e POSTGRES_USER=postgres \\
  -e POSTGRES_PASSWORD=password -e POSTGRES_DB=edward \\
  -p 5432:5432 -d postgres:16
docker run --name edward-redis -p 6379:6379 -d redis:7-alpine`,
  },
  {
    title: "Create the settings files, then fill them in",
    command: `cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env`,
  },
  {
    title: "Set up the database",
    command: `export DATABASE_URL="postgresql://postgres:password@localhost:5432/edward"
pnpm --filter @edward/auth db:migrate`,
  },
  {
    title: "Start the API and the web app, each in its own terminal",
    command: `pnpm --filter api dev
pnpm --filter web dev`,
  },
] as const;

export function RunLocally() {
  return (
    <section
      id="run-locally"
      aria-labelledby="local-title"
      className="scroll-mt-28 pb-32 lg:pb-48"
    >
      <div className="landing-shell grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h2 id="local-title" className="landing-h2">
            Run it on your machine
          </h2>
          <p className="landing-lead mt-6 max-w-[26rem]">
            You need Node 22.12 or newer, pnpm 12, Docker and a GitHub OAuth app to
            log in with.
          </p>
          <a
            href={`${REPO_URL}#local-setup`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block underline decoration-(--lp-line) underline-offset-4 transition-colors hover:decoration-current"
          >
            Read the setup guide
          </a>
        </div>
        <div className="min-w-0 lg:col-span-7 lg:col-start-6">
          {STEPS.map((step) => (
            <CommandBlock key={step.title} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
