import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";

export function PartyForm() {
  const { presence, updatePresence } = usePresenceEditor();
  if (!presence) return null;

  const updateParty = (field: "id" | "size" | "max", value: string) => {
    updatePresence((prev) => ({
      ...prev,
      party: {
        ...prev.party,
        [field]: field === "id" ? (value || null) : value ? parseInt(value, 10) : null,
      },
    }));
  };

  return (
    <div className="space-y-4">
      <Input
        label="Party ID"
        placeholder="party-abc123"
        hint="Unique identifier for the party session"
        value={presence.party.id ?? ""}
        onChange={(e) => updateParty("id", e.target.value)}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Current Size"
          type="number"
          min={0}
          placeholder="3"
          value={presence.party.size?.toString() ?? ""}
          onChange={(e) => updateParty("size", e.target.value)}
        />
        <Input
          label="Max Size"
          type="number"
          min={0}
          placeholder="5"
          value={presence.party.max?.toString() ?? ""}
          onChange={(e) => updateParty("max", e.target.value)}
        />
      </div>
      <p className="text-xs text-text-tertiary">
        Party info displays as "3 of 5" in the presence. Both size and max are required for display.
      </p>
    </div>
  );
}
