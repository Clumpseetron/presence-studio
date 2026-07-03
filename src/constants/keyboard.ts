export const SHORTCUTS = {
  NEW_PROJECT: { key: "n", ctrl: true, meta: true },
  OPEN_PROJECT: { key: "o", ctrl: true, meta: true },
  SAVE: { key: "s", ctrl: true, meta: true },
  SAVE_AS: { key: "s", ctrl: true, meta: true, shift: true },
  COMMAND_PALETTE: { key: "k", ctrl: true, meta: true },
  UNDO: { key: "z", ctrl: true, meta: true },
  REDO: { key: "z", ctrl: true, meta: true, shift: true },
} as const;
