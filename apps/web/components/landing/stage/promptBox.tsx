"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { PROMPT_INPUT_CONFIG } from "@edward/shared/constants";
import { savePromptDraft } from "@/lib/chat/promptDraft";
import { openSignIn } from "../header/signInDialog";

export function PromptBox() {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [hasSaveFailed, setHasSaveFailed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = inputRef.current?.value.trim();
    if (!prompt) {
      inputRef.current?.focus();
      return;
    }
    if (!savePromptDraft(prompt) && !hasSaveFailed) {
      setHasSaveFailed(true);
      return;
    }
    openSignIn();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const isSubmitKey =
      event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing;
    if (!isSubmitKey) {
      return;
    }
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] bg-[#181c1d] p-2.5 transition-colors focus-within:bg-[#202526]"
    >
      <label htmlFor="landing-prompt" className="sr-only">
        Describe the app you want
      </label>
      <textarea
        ref={inputRef}
        id="landing-prompt"
        rows={2}
        maxLength={PROMPT_INPUT_CONFIG.MAX_CHARS}
        placeholder="An invoice dashboard that flags overdue payments"
        onKeyDown={handleKeyDown}
        className="block w-full resize-none bg-transparent px-3.5 pt-3 pb-2 text-[1.0625rem] leading-normal text-(--lp-ink) outline-none placeholder:text-[#8b9496]"
      />
      <div className="flex items-center justify-between gap-4 pl-3.5">
        <p role="status" className="text-sm text-(--lp-mute)">
          {hasSaveFailed
            ? "This browser can’t keep your prompt through login. Copy it, then press Build it again."
            : "You’ll log in with GitHub next"}
        </p>
        <button
          type="submit"
          className="h-12 shrink-0 rounded-full bg-(--lp-ink) px-6 font-medium text-(--lp-ground) transition-colors hover:bg-white"
        >
          Build it
        </button>
      </div>
    </form>
  );
}
