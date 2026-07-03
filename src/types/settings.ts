export interface AppSettings {
  theme: "dark" | "light" | "system";
  language: string;
  autosaveInterval: number;
  defaultProjectLocation: string;
  telemetryEnabled: boolean;
  developerMode: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark",
  language: "en",
  autosaveInterval: 30,
  defaultProjectLocation: "",
  telemetryEnabled: false,
  developerMode: false,
};
