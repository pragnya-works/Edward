const STORAGE_KEY = "edward:prompt-draft";

export function savePromptDraft(text: string) {
  try {
    sessionStorage.setItem(STORAGE_KEY, text);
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
