import type { RichPresenceData } from "@/types/project";

export function createDefaultPresence(): RichPresenceData {
  return {
    applicationId: "",
    applicationName: "My Application",
    details: "Editing in Presence Studio",
    state: "In the editor",
    largeImageKey: "",
    largeImageText: "",
    smallImageKey: "",
    smallImageText: "",
    buttons: [],
    timestamps: { start: null, end: null },
    party: { id: null, size: null, max: null },
    secrets: { join: null, spectate: null, matchSecret: null },
    instance: false,
  };
}

export function clonePresence(presence: RichPresenceData): RichPresenceData {
  return JSON.parse(JSON.stringify(presence)) as RichPresenceData;
}

export function hasPartyInfo(presence: RichPresenceData): boolean {
  return (
    presence.party.size !== null ||
    presence.party.max !== null ||
    presence.party.id !== null
  );
}

export function getActiveTimestamp(presence: RichPresenceData): "start" | "end" | null {
  if (presence.timestamps.end !== null) return "end";
  if (presence.timestamps.start !== null) return "start";
  return null;
}
