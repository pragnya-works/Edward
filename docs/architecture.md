# Architecture

Edward is a Next.js web app, an Express API, and a set of BullMQ workers. Postgres holds everything that must survive a restart. Redis carries the job queues and live events. Docker runs the generated projects.

## From prompt to preview

1. The web app sends the prompt to the API. The API checks the session, saves the message, admits a run if the user is under their limit, and queues it.
2. A worker picks up the run and starts the agent loop. The model's reply is parsed as it streams, and turned into file writes, dependency installs, commands, and searches.
3. Each event is saved to Postgres and published over Redis. A client that reconnects sends its last cursor and gets the events it missed.
4. When the agent changes files that need building, a separate build job runs in the sandbox, uploads the output to S3, and publishes its own status.

The agent finishing and the preview being ready are two different events. The interface tracks them separately.

## Where to start reading

| Area | Files |
| --- | --- |
| Agent loop | [`agentLoop.runner.ts`](../apps/api/services/chat/session/loop/agentLoop.runner.ts) |
| Model providers | [`provider.client.ts`](../apps/api/lib/llm/provider.client.ts) |
| Output parser | [`parser.ts`](../apps/api/lib/llm/parser.ts), [`streamTagParser.ts`](../packages/shared/src/llm/streamTagParser.ts) |
| Planning workflow | [`services/planning/workflow`](../apps/api/services/planning/workflow) |
| Tool calls | [`session/events`](../apps/api/services/chat/session/events), [`toolGateway.service.ts`](../apps/api/services/tools/toolGateway.service.ts) |
| Runs and replay | [`services/runs`](../apps/api/services/runs), [`run.ts`](../packages/auth/lib/run.ts), [`run-event-stream-utils`](../apps/api/services/run-event-stream-utils) |
| Sandboxes and builds | [`services/sandbox`](../apps/api/services/sandbox), [`services/queue`](../apps/api/services/queue) |
| Chat stream in the browser | [`stores/chatStream`](../apps/web/stores/chatStream), [`hooks/chat/sandbox-sync`](../apps/web/hooks/chat/sandbox-sync) |

[Trade-offs](../TRADEOFFS.md) explains why each part is built this way.
