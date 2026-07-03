import { create } from "zustand";
import { toast } from "sonner";
import { tauri } from "@/lib/tauri";
import type { HistoryEntry } from "@/types/history";
import { parseError } from "@/utils/errors";

interface HistoryState {
  entries: HistoryEntry[];
  isLoading: boolean;

  loadHistory: () => Promise<void>;
  getEntriesForProject: (projectId: string) => HistoryEntry[];
}

export const useHistoryStore = create<HistoryState>((set, get) => ({
  entries: [],
  isLoading: false,

  loadHistory: async () => {
    set({ isLoading: true });
    try {
      const entries = await tauri.readHistory();
      set({ entries, isLoading: false });
    } catch (error) {
      toast.error("Failed to load history", { description: parseError(error) });
      set({ isLoading: false });
    }
  },

  getEntriesForProject: (projectId) =>
    get().entries.filter((e) => e.projectId === projectId),
}));
