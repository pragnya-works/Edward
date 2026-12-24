const DRAFT_KEY = "edward:prompt-draft";
const EXPIRY_KEY = "edward:prompt-draft-expiry";
const SIGN_IN_WINDOW_MS = 10 * 60 * 1000;

export function savePromptDraft(text: string): boolean {
  try {
    sessionStorage.removeItem(EXPIRY_KEY);
    sessionStorage.setItem(DRAFT_KEY, text);
    return true;
  } catch {
    return false;
  }
}

export function keepPromptDraftForSignIn() {
  try {
    if (sessionStorage.getItem(DRAFT_KEY)) {
      sessionStorage.setItem(EXPIRY_KEY, String(Date.now() + SIGN_IN_WINDOW_MS));
    }
  } catch {
    return;
  }
}

export function clearPromptDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
    sessionStorage.removeItem(EXPIRY_KEY);
  } catch {
    return;
  }
}

export function takePromptDraft(): string | null {
  try {
    const draft = sessionStorage.getItem(DRAFT_KEY);
    const expiresAt = Number(sessionStorage.getItem(EXPIRY_KEY));
    clearPromptDraft();
    return expiresAt > Date.now() ? draft : null;
  } catch {
    return null;
  }
}
