export type EditorTab =
  | "general"
  | "details"
  | "state"
  | "images"
  | "buttons"
  | "timestamps"
  | "party"
  | "secrets"
  | "advanced";

export interface DialogState {
  createProject: boolean;
  renameProject: boolean;
  deleteProject: boolean;
  saveAs: boolean;
  commandPalette: boolean;
}

export interface PanelSizes {
  sidebar: number;
  editor: number;
  preview: number;
}
