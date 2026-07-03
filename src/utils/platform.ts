export function isMac(): boolean {
  return typeof navigator !== "undefined" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
}

export function isTauri(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

export function modKey(): string {
  return isMac() ? "⌘" : "Ctrl";
}

export function formatShortcut(parts: { key: string; ctrl?: boolean; meta?: boolean; shift?: boolean }): string {
  const keys: string[] = [];
  if (parts.ctrl || parts.meta) keys.push(modKey());
  if (parts.shift) keys.push("⇧");
  keys.push(parts.key.toUpperCase());
  return keys.join(isMac() ? "" : "+");
}
