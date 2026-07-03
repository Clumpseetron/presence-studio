import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";
import { MAX_STATE_LENGTH } from "@/constants/editor";

export function StateForm() {
  const { presence, setField } = usePresenceEditor();
  if (!presence) return null;

  return (
    <div className="space-y-4">
      <Input
        label="State"
        placeholder="In the main menu"
        value={presence.state}
        onChange={(e) => setField("state", e.target.value.slice(0, MAX_STATE_LENGTH))}
        hint={`Secondary text shown below details (${presence.state.length}/${MAX_STATE_LENGTH})`}
      />
      <p className="text-xs text-text-tertiary">
        State provides additional context, such as current game mode, location, or activity status.
      </p>
    </div>
  );
}
