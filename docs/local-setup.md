# Local setup

This gets the web app, the API, and the worker running on your machine.

You need:

- Node.js 22.12 or newer in the 22 line, or 24 and up
- pnpm 12
- Docker, running
- Postgres 15 or newer and Redis 7 or newer (the containers below are enough)

## 1. Install and start the databases

```bash
corepack enable
pnpm install

docker run --name edward-postgres -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password -e POSTGRES_DB=edward \
  -p 5432:5432 -d postgres:16
docker run --name edward-redis -p 6379:6379 -d redis:7-alpine
```

If Corepack can't install pnpm 12, update Corepack first.

## 2. Create a GitHub OAuth app

In GitHub, open **Settings → Developer settings → OAuth Apps** and create one with:

- Homepage URL: `http://localhost:3000`
- Callback URL: `http://localhost:3000/api/auth/callback/github`

Keep the client ID and secret for the next step.

## 3. Fill in the env files

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

These values need your attention:

| Variable | File | Value |
| --- | --- | --- |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | both | From your OAuth app |
| `BETTER_AUTH_SECRET` | both, identical | `openssl rand -base64 32` |
| `ENCRYPTION_KEY` | api | `openssl rand -hex 32` |
| `DOCKER_REGISTRY_BASE` | api | The name you give the images in step 5 |

`AWS_BUCKET_NAME` and `AWS_CDN_BUCKET_NAME` must not be empty, or the API won't start. The placeholders are fine until you want previews. For working previews, use real buckets and credentials. The API uses the standard AWS credential chain, so a role works as well as access keys.

The remaining options are explained in the two `.env.example` files.

## 4. Create the tables

Drizzle reads `DATABASE_URL` from your shell and doesn't load the env files:

```bash
export DATABASE_URL="postgresql://postgres:password@localhost:5432/edward"
pnpm --filter @edward/auth db:migrate
```

## 5. Build the sandbox images

Generated projects run in these images. The script doesn't read `apps/api/.env`, so pass the same `DOCKER_REGISTRY_BASE` you set there:

```bash
DOCKER_REGISTRY_BASE="ghcr.io/your-org/edward" ./scripts/build-local-sandboxes.sh
```

## 6. Start it

The first command builds the shared packages, then runs the API and the worker. Run the second in another terminal:

```bash
pnpm --filter api dev
```

```bash
pnpm --filter web dev
```

- App: http://localhost:3000
- API health check: http://localhost:8000/health

Sign in with GitHub, add an OpenAI, Gemini, or Anthropic key, and send a prompt.

## When something goes wrong

**The API exits as soon as it starts.** Check that Docker is running. The API looks for it on boot and stops if it isn't there. If Docker is fine, the error in the log names the variable that is missing.

**GitHub sends you back with an error.** The callback URL must match step 2 exactly.

**Migrations can't connect.** Export `DATABASE_URL` in the same shell that runs the migration.

**The build finishes but there is no preview.** Check the AWS values first, then [preview routing](preview-routing.md).
