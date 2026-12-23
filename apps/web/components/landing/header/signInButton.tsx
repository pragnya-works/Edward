"use client";

import type { ReactNode } from "react";
import { openSignIn } from "./signInDialog";

interface SignInButtonProps {
  children: ReactNode;
  className?: string;
}

export function SignInButton({ children, className }: SignInButtonProps) {
  return (
    <button type="button" className={className} onClick={openSignIn}>
      {children}
    </button>
  );
}
