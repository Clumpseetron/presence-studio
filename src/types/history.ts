export interface HistoryEntry {
  id: string;
  projectId: string;
  projectName: string;
  action: string;
  timestamp: string;
  details: string | null;
}

export type HistoryAction =
  | "created"
  | "opened"
  | "saved"
  | "saved_as"
  | "deleted"
  | "renamed"
  | "duplicated";
