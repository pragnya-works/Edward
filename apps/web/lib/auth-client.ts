import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
});

export async function startGitHubSignIn(): Promise<boolean> {
  const { error } = await authClient.signIn.social({
    provider: "github",
  });
  return !error;
}

export async function signIn() {
  await startGitHubSignIn();
}

export const { signOut, useSession } = authClient;
