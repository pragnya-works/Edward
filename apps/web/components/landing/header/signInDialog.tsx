"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import { GitHub } from "@edward/ui/components/icons/github";
import { EdwardMark } from "@edward/ui/components/brand/edwardMark";
import { clearPromptDraft, keepPromptDraftForSignIn } from "@/lib/chat/promptDraft";

const DIALOG_ID = "sign-in";

const loadAuthClient = () => import("@/lib/auth-client");

export function openSignIn() {
  const dialog = document.getElementById(DIALOG_ID);
  if (!(dialog instanceof HTMLDialogElement) || dialog.open) {
    return;
  }
  dialog.showModal();
  dialog.querySelector<HTMLElement>("[data-primary-action]")?.focus();
  void loadAuthClient().catch(() => undefined);
}

type Status = "idle" | "redirecting" | "failed";

export function SignInDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const attemptRef = useRef<AbortController | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSignIn(): Promise<void> {
    const attempt = new AbortController();
    attemptRef.current = attempt;
    setStatus("redirecting");

    const hasStarted = await loadAuthClient()
      .then(({ startGitHubSignIn }) => {
        attempt.signal.throwIfAborted();
        keepPromptDraftForSignIn();
        return startGitHubSignIn(attempt.signal);
      })
      .catch(() => false);
    if (!hasStarted && !attempt.signal.aborted) {
      setStatus("failed");
    }
  }

  function handleClose() {
    attemptRef.current?.abort();
    clearPromptDraft();
    setStatus("idle");
  }

  return (
    <dialog
      ref={dialogRef}
      id={DIALOG_ID}
      aria-labelledby="sign-in-title"
      className="sign-in-dialog m-auto w-[min(26rem,calc(100vw-2rem))] rounded-3xl bg-[#121516] p-0 text-[#f1f4f4]"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between">
          <EdwardMark className="h-10 w-auto" />
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
            className="-mt-2 -mr-2 flex size-11 items-center justify-center rounded-full text-[#9ba4a6] transition-colors hover:text-white"
          >
            <X className="size-5" />
          </button>
        </div>
        <h2 id="sign-in-title" className="mt-7 text-[1.75rem] leading-tight font-medium tracking-[-0.035em]">
          Log in to start building
        </h2>
        <p className="mt-3 leading-relaxed text-[#9ba4a6]">
          Edward asks GitHub for access to your repositories and profile, so it
          can push the code it writes.
        </p>
        <button
          type="button"
          data-primary-action
          onClick={handleSignIn}
          disabled={status === "redirecting"}
          className="mt-8 flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#f1f4f4] font-medium text-[#0c1011] transition-colors hover:bg-white disabled:opacity-70"
        >
          <GitHub className="size-5" aria-hidden="true" />
          {status === "redirecting" ? "Opening GitHub…" : "Continue with GitHub"}
        </button>
        <p role="alert" className="text-[0.9375rem] text-[#ffb4a8]">
          {status === "failed" && (
            <span className="mt-4 block">
              GitHub sign-in did not start. Check your connection and try again.
            </span>
          )}
        </p>
      </div>
    </dialog>
  );
}
