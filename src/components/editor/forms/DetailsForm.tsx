import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";
import { MAX_DETAILS_LENGTH } from "@/constants/editor";

export function DetailsForm() {
  const { presence, setField } = usePresenceEditor();
  if (!presence) return null;

  return (
    <div className="space-y-4">
      <div>
        <Input
          label="Details"
          placeholder="Playing a ranked match"
          value={presence.details}
          onChange={(e) => setField("details", e.target.value.slice(0, MAX_DETAILS_LENGTH))}
          hint={`Primary text shown in presence (${presence.details.length}/${MAX_DETAILS_LENGTH})`}
        />
      </div>
      <p className="text-xs text-text-tertiary">
        Details is the main line of text displayed in your Rich Presence. Keep it concise and descriptive.
      </p>
    </div>
  );
}
