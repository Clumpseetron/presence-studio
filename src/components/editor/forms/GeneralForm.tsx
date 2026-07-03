import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";

export function GeneralForm() {
  const { presence, setField } = usePresenceEditor();
  if (!presence) return null;

  return (
    <div className="space-y-4">
      <Input
        label="Application ID"
        placeholder="Discord Application ID"
        hint="Found in the Discord Developer Portal"
        value={presence.applicationId}
        onChange={(e) => setField("applicationId", e.target.value)}
      />
      <Input
        label="Application Name"
        placeholder="My Game"
        value={presence.applicationName}
        onChange={(e) => setField("applicationName", e.target.value)}
        hint="Displayed as the application title in Rich Presence"
      />
    </div>
  );
}
