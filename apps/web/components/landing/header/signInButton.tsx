"use client";

import type { ReactNode } from "react";
import { clearPromptDraft } from "@/lib/chat/promptDraft";
import { openSignIn } from "./signInDialog";

interface SignInButtonProps {
  children: ReactNode;
  className?: string;
}

export function SignInButton({ children, className }: SignInButtonProps) {
  function handleClick() {
    clearPromptDraft();
    openSignIn();
  }

  return (
    <button type="button" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}
