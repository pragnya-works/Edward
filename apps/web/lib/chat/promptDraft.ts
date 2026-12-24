const STORAGE_KEY = "edward:prompt-draft";

export function savePromptDraft(text: string): boolean {
  try {
    sessionStorage.setItem(STORAGE_KEY, text);
    return true;
  } catch {
    return false;
  }
}

export function clearPromptDraft() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}

export function takePromptDraft(): string | null {
  try {
    const draft = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return draft;
  } catch {
    return null;
  }
}
