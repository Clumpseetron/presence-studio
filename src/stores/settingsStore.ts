import { create } from "zustand";
import { toast } from "sonner";
import { tauri } from "@/lib/tauri";
import type { AppSettings } from "@/types/settings";
import { DEFAULT_SETTINGS } from "@/types/settings";
import { parseError } from "@/utils/errors";

interface SettingsState {
  settings: AppSettings;
  dataDirectory: string;
  isLoaded: boolean;

  loadSettings: () => Promise<void>;
  updateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  setSettings: (settings: AppSettings) => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  dataDirectory: "",
  isLoaded: false,

  loadSettings: async () => {
    try {
      await tauri.createProjectDirectories();
      const [settings, dataDirectory] = await Promise.all([
        tauri.readSettings(),
        tauri.getDataDirectory(),
      ]);
      set({ settings, dataDirectory, isLoaded: true });
    } catch (error) {
      toast.error("Failed to load settings", { description: parseError(error) });
      set({ isLoaded: true });
    }
  },

  updateSettings: async (partial) => {
    const newSettings = { ...get().settings, ...partial };
    try {
      const saved = await tauri.writeSettings(newSettings);
      set({ settings: saved });
      toast.success("Settings saved");
    } catch (error) {
      toast.error("Failed to save settings", { description: parseError(error) });
    }
  },

  setSettings: (settings) => set({ settings }),
}));
