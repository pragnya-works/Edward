import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL,
});

export async function startGitHubSignIn(signal?: AbortSignal): Promise<boolean> {
  const { error } = await authClient.signIn.social({
    provider: "github",
    fetchOptions: { signal },
  });
  return !error;
}

export async function signIn() {
  await startGitHubSignIn();
}

export const { signOut, useSession } = authClient;
