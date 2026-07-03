import type { EditorTab } from "@/types/ui";

export interface EditorTabConfig {
  id: EditorTab;
  label: string;
  description: string;
}

export const EDITOR_TABS: EditorTabConfig[] = [
  { id: "general", label: "General", description: "Application identity and basics" },
  { id: "details", label: "Details", description: "Primary presence text" },
  { id: "state", label: "State", description: "Secondary presence text" },
  { id: "images", label: "Images", description: "Large and small artwork" },
  { id: "buttons", label: "Buttons", description: "Action buttons (max 2)" },
  { id: "timestamps", label: "Timestamps", description: "Elapsed and countdown timers" },
  { id: "party", label: "Party", description: "Group and party size" },
  { id: "secrets", label: "Secrets", description: "Join, spectate, and match secrets" },
  { id: "advanced", label: "Advanced", description: "Instance flag and raw options" },
];

export const MAX_BUTTONS = 2;
export const MAX_DETAILS_LENGTH = 128;
export const MAX_STATE_LENGTH = 128;
export const MAX_BUTTON_LABEL_LENGTH = 32;
