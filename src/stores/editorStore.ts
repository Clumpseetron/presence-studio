import { create } from "zustand";
import type { EditorTab } from "@/types/ui";
import type { RichPresenceData } from "@/types/project";
import { clonePresence } from "@/utils/presence";

interface EditorSnapshot {
  presence: RichPresenceData;
  timestamp: number;
}

interface EditorState {
  activeTab: EditorTab;
  history: EditorSnapshot[];
  historyIndex: number;
  maxHistory: number;

  setActiveTab: (tab: EditorTab) => void;
  pushHistory: (presence: RichPresenceData) => void;
  undo: () => RichPresenceData | null;
  redo: () => RichPresenceData | null;
  canUndo: () => boolean;
  canRedo: () => boolean;
  clearHistory: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  activeTab: "general",
  history: [],
  historyIndex: -1,
  maxHistory: 50,

  setActiveTab: (tab) => set({ activeTab: tab }),

  pushHistory: (presence) => {
    const { history, historyIndex, maxHistory } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ presence: clonePresence(presence), timestamp: Date.now() });

    if (newHistory.length > maxHistory) {
      newHistory.shift();
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return null;
    const newIndex = historyIndex - 1;
    const snapshot = history[newIndex];
    if (!snapshot) return null;
    set({ historyIndex: newIndex });
    return clonePresence(snapshot.presence);
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return null;
    const newIndex = historyIndex + 1;
    const snapshot = history[newIndex];
    if (!snapshot) return null;
    set({ historyIndex: newIndex });
    return clonePresence(snapshot.presence);
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  clearHistory: () => set({ history: [], historyIndex: -1 }),
}));
