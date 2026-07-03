import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";

export function SecretsForm() {
  const { presence, updatePresence } = usePresenceEditor();
  if (!presence) return null;

  const updateSecret = (field: "join" | "spectate" | "matchSecret", value: string) => {
    updatePresence((prev) => ({
      ...prev,
      secrets: {
        ...prev.secrets,
        [field]: value || null,
      },
    }));
  };

  return (
    <div className="space-y-4">
      <Input
        label="Join Secret"
        placeholder="join-secret-token"
        hint="Allows other users to join your session"
        value={presence.secrets.join ?? ""}
        onChange={(e) => updateSecret("join", e.target.value)}
      />
      <Input
        label="Spectate Secret"
        placeholder="spectate-secret-token"
        hint="Allows other users to spectate your session"
        value={presence.secrets.spectate ?? ""}
        onChange={(e) => updateSecret("spectate", e.target.value)}
      />
      <Input
        label="Match Secret"
        placeholder="match-secret-token"
        hint="Used for matchmaking integrations"
        value={presence.secrets.matchSecret ?? ""}
        onChange={(e) => updateSecret("matchSecret", e.target.value)}
      />
      <p className="text-xs text-text-tertiary">
        Secrets enable join/spectate functionality. They are not displayed in the presence UI but power interactive features.
      </p>
    </div>
  );
}
