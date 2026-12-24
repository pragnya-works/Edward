"use client";

import { useRef, type FormEvent, type KeyboardEvent } from "react";
import { PROMPT_INPUT_CONFIG } from "@edward/shared/constants";
import { savePromptDraft } from "@/lib/chat/promptDraft";
import { openSignIn } from "../header/signInDialog";

export function PromptBox() {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = inputRef.current?.value.trim();
    if (!prompt) {
      inputRef.current?.focus();
      return;
    }
    savePromptDraft(prompt);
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
        name="prompt"
        rows={2}
        maxLength={PROMPT_INPUT_CONFIG.MAX_CHARS}
        placeholder="An invoice dashboard that flags overdue payments"
        onKeyDown={handleKeyDown}
        className="block w-full resize-none bg-transparent px-3.5 pt-3 pb-2 text-[1.0625rem] leading-normal text-(--lp-ink) outline-none placeholder:text-[#8b9496]"
      />
      <div className="flex items-center justify-between gap-4 pl-3.5">
        <p className="text-sm text-(--lp-mute)">You’ll log in with GitHub next</p>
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
