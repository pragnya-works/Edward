# `apps/web`

Next.js frontend for Edward's agent engineering project. It provides a way to explore the backend through chat, streamed run and build state, and the sandbox workspace. The app also hosts auth route handlers.

See the [project overview](../../README.md) for the first-principles goal and production-readiness limitations.

## Key Directories

- `app/`: routes, layouts, metadata, and route handlers
  - `app/(site)`: public pages. Static, with their own small stylesheet and no app providers
  - `app/(app)`: the signed-in app, chat, and changelog, wrapped in `providers.tsx`
- `components/`: UI by feature (`landing`, `home`, `chat`, `changelog`, layouts)
- `lib/`: API clients, parsing, streaming processors, query keys, utilities
- `hooks/`: feature hooks for chat/sandbox and server-state flows
- `contexts/`: React context providers (chat stream + sandbox)
- `stores/`: Zustand state slices for sandbox/chat behavior

## Local Commands

Run from workspace root:

```bash
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web start
pnpm --filter web lint
pnpm --filter web typecheck
```

## Environment

Copy `apps/web/.env.example` to `.env.local` and set values.

Common keys:
- `NEXT_PUBLIC_SITE_URL` (recommended for canonical metadata/sitemap host)
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_BETTER_AUTH_URL`
- `DATABASE_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`
- `NEXT_PUBLIC_ASSETS_URL`
- `NEXT_PUBLIC_CDN_URL` (optional `next/image` remote host allow-list)
- `LINEAR_API_KEY` (optional changelog integration)

## Integration Notes

- `/` serves the static landing page. A request with a Better Auth session cookie is rewritten to `/home` in `next.config.mjs`, and an expired session falls back to the landing page there.
- Files in `public/landing/v2` are cached as immutable. Put changed renders in a new version folder.
- The landing cube opens with rendered frames, at most five decoded at a time. The screens that rise out of it are HTML, placed by `lib/landing/cubeCamera.ts` with the same camera as the render. Changing the render's camera means changing that file. Slow connections, low-memory devices, and reduced motion load two frames instead of the full sequence.
- Auth handler is in `app/api/auth/[...all]/route.ts` via `@edward/auth`.
- Shared UI/styles come from `@edward/ui`.
- Image remote patterns are configured in `next.config.mjs`.
