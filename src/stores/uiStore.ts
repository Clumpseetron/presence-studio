import { create } from "zustand";
import type { DialogState, PanelSizes } from "@/types/ui";

interface DeleteTarget {
  id: string;
  name: string;
}

interface UIState {
  sidebarCollapsed: boolean;
  dialogs: DialogState;
  panelSizes: PanelSizes;
  statusMessage: string;
  deleteTarget: DeleteTarget | null;
  renameTarget: DeleteTarget | null;

  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  openDialog: (dialog: keyof DialogState) => void;
  closeDialog: (dialog: keyof DialogState) => void;
  toggleCommandPalette: () => void;
  setPanelSizes: (sizes: Partial<PanelSizes>) => void;
  setStatusMessage: (message: string) => void;
  setDeleteTarget: (target: DeleteTarget | null) => void;
  setRenameTarget: (target: DeleteTarget | null) => void;
}

const DEFAULT_DIALOGS: DialogState = {
  createProject: false,
  renameProject: false,
  deleteProject: false,
  saveAs: false,
  commandPalette: false,
};

export const useUIStore = create<UIState>((set, get) => ({
  sidebarCollapsed: false,
  dialogs: DEFAULT_DIALOGS,
  panelSizes: { sidebar: 240, editor: 55, preview: 45 },
  statusMessage: "Ready",
  deleteTarget: null,
  renameTarget: null,

  toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

  openDialog: (dialog) =>
    set({ dialogs: { ...get().dialogs, [dialog]: true } }),

  closeDialog: (dialog) =>
    set({ dialogs: { ...get().dialogs, [dialog]: false } }),

  toggleCommandPalette: () =>
    set({
      dialogs: {
        ...get().dialogs,
        commandPalette: !get().dialogs.commandPalette,
      },
    }),

  setPanelSizes: (sizes) =>
    set({ panelSizes: { ...get().panelSizes, ...sizes } }),

  setStatusMessage: (message) => set({ statusMessage: message }),

  setDeleteTarget: (target) => set({ deleteTarget: target }),
  setRenameTarget: (target) => set({ renameTarget: target }),
}));
