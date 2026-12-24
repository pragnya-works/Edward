<div align="center">
  <img src=".github/readme/icon.svg" width="80" alt="Edward icon">

  <h1>Edward</h1>

  <p><strong>Ask for a web app. Watch it get built.</strong></p>

  <p>
    <a href="https://edwardd.app">Website</a> ·
    <a href="https://www.youtube.com/watch?v=zIBuOmr92_s">Demo video</a> ·
    <a href="docs/local-setup.md">Setup guide</a> ·
    <a href="docs/architecture.md">Architecture</a>
  </p>

  <a href="https://www.youtube.com/watch?v=zIBuOmr92_s">
    <img src=".github/readme/hero.webp" alt="Edward with a chat on the left and the habit tracker it built running in the preview on the right">
  </a>
</div>

Edward turns a chat message into a working web app. It writes the code, builds it in a Docker sandbox, shows you a live preview, and pushes the project to your GitHub when you want to keep it.

I built it to learn how these tools work underneath, so the agent loop, the output parser, the run lifecycle, and the sandbox and build pipeline are written here instead of borrowed from an agent framework. Express, BullMQ, Redis, Postgres, Docker, Next.js, and Better Auth do the jobs they are good at.

## What it does

- **Bring your own key.** Runs on OpenAI, Gemini, or Anthropic models.
- **Runs that outlive the tab.** Every event is stored in Postgres. Close the page, come back, and the run replays from where you left it.
- **A sandbox per project.** Generated code runs in its own container with memory, CPU, and process limits.
- **Next.js, Vite with React, or plain HTML.** Edward picks one to suit the request.
- **Code and preview side by side.** Read or edit the files while the preview updates.
- **GitHub sync.** Commits the project to a branch in your own repository.

## Local setup

You need Node.js 22.12+ or 24+, pnpm 12, Docker, and a [GitHub OAuth app](docs/local-setup.md#2-create-a-github-oauth-app).

```bash
git clone https://github.com/pragnya-works/Edward.git edward
cd edward
corepack enable
pnpm install

docker run --name edward-postgres -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password -e POSTGRES_DB=edward \
  -p 5432:5432 -d postgres:16
docker run --name edward-redis -p 6379:6379 -d redis:7-alpine

cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

Fill in the two env files, then create the tables and build the sandbox images:

```bash
export DATABASE_URL="postgresql://postgres:password@localhost:5432/edward"
pnpm --filter @edward/auth db:migrate
DOCKER_REGISTRY_BASE="ghcr.io/your-org/edward" ./scripts/build-local-sandboxes.sh
```

Start the API and the web app in separate terminals:

```bash
pnpm --filter api dev
```

```bash
pnpm --filter web dev
```

Open http://localhost:3000, sign in with GitHub, and add a model key. The [setup guide](docs/local-setup.md) explains each value and what to check when something won't start.

Previews are served from S3, so they need real AWS credentials and a bucket. The app starts without them.

## Repository

| Path | What lives there |
| --- | --- |
| [`apps/web`](apps/web) | Next.js app: landing page, chat, editor, previews, auth routes |
| [`apps/api`](apps/api) | Express API and BullMQ workers: agent loop, sandboxes, builds, streaming |
| [`packages/auth`](packages/auth) | Better Auth setup, Drizzle schema, run and build storage |
| [`packages/shared`](packages/shared) | Types and stream contracts shared by the web app and the API |
| [`packages/ui`](packages/ui) | Shared components and styles |
| [`packages/octokit`](packages/octokit) | GitHub sync |
| [`docker/templates`](docker/templates) | Sandbox images |

## Production readiness

Edward is a learning project. Before you put it in front of other people, know that:

- A build can be marked successful when some preview files failed to upload.
- A worker timeout reports a failure but doesn't stop the build underneath it.
- Redis connections use only the host and port from `REDIS_URL`. Passwords, TLS, and database numbers are ignored.
- Sandboxes get network access during installs and builds, and a failed disconnect is only logged. Review the isolation before running code from people you don't trust.
- The API tests mock Postgres, Redis, Docker, and AWS, so a green run says little about the real services.

[Trade-offs](TRADEOFFS.md) covers the reasons behind these and what I would change first.

## Documentation

- [Setup guide](docs/local-setup.md)
- [Architecture](docs/architecture.md)
- [Preview routing with CloudFront](docs/preview-routing.md)
- [Engineering trade-offs](TRADEOFFS.md)
- [API internals](apps/api/README.md)
- [Web app internals](apps/web/README.md)

## Development

Run these before opening a pull request:

```bash
pnpm lint
pnpm --filter web typecheck
pnpm --filter web test
pnpm --filter api quality:gates
```

`quality:gates` type-checks, lints, and tests the API, then checks coverage, function length, duplication, and module boundaries.
