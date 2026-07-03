import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Switch } from "@/components/ui/Switch";

export function AdvancedForm() {
  const { presence, setField } = usePresenceEditor();
  if (!presence) return null;

  return (
    <div className="space-y-6">
      <Switch
        label="Instance"
        description="Mark this presence as an instance (used for multiple sessions of the same app)"
        checked={presence.instance}
        onChange={(checked) => setField("instance", checked)}
      />
      <div className="rounded-lg border border-border-subtle bg-surface-2 p-4">
        <h3 className="text-xs font-medium text-text-secondary mb-2">Raw Configuration</h3>
        <pre className="text-[11px] font-mono text-text-tertiary overflow-auto max-h-60">
          {JSON.stringify(presence, null, 2)}
        </pre>
      </div>
    </div>
  );
}
