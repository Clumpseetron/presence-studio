export interface ProjectMetadata {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  favorite: boolean;
  folder: string | null;
}

export interface ProjectSummary {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  favorite: boolean;
  folder: string | null;
  path: string;
}

export interface Project {
  metadata: ProjectMetadata;
  presence: RichPresenceData;
  version: number;
}

export interface RichPresenceButton {
  label: string;
  url: string;
}

export interface RichPresenceParty {
  id: string | null;
  size: number | null;
  max: number | null;
}

export interface RichPresenceSecrets {
  join: string | null;
  spectate: string | null;
  matchSecret: string | null;
}

export interface RichPresenceTimestamps {
  start: number | null;
  end: number | null;
}

export interface RichPresenceData {
  applicationId: string;
  applicationName: string;
  details: string;
  state: string;
  largeImageKey: string;
  largeImageText: string;
  smallImageKey: string;
  smallImageText: string;
  buttons: RichPresenceButton[];
  timestamps: RichPresenceTimestamps;
  party: RichPresenceParty;
  secrets: RichPresenceSecrets;
  instance: boolean;
}

export interface RecentProject {
  id: string;
  name: string;
  path: string;
  openedAt: string;
}

export type ProjectSortField = "name" | "updatedAt" | "createdAt";
export type ProjectSortOrder = "asc" | "desc";
