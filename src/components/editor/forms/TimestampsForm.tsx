import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import { Button } from "@/components/ui/Button";

export function TimestampsForm() {
  const { presence, updatePresence } = usePresenceEditor();
  if (!presence) return null;

  const hasStart = presence.timestamps.start !== null;
  const hasEnd = presence.timestamps.end !== null;

  const toggleStart = (enabled: boolean) => {
    updatePresence((prev) => ({
      ...prev,
      timestamps: {
        ...prev.timestamps,
        start: enabled ? Date.now() : null,
      },
    }));
  };

  const toggleEnd = (enabled: boolean) => {
    updatePresence((prev) => ({
      ...prev,
      timestamps: {
        ...prev.timestamps,
        end: enabled ? Date.now() + 3600000 : null,
      },
    }));
  };

  const setStart = (value: string) => {
    const ts = value ? new Date(value).getTime() : null;
    updatePresence((prev) => ({
      ...prev,
      timestamps: { ...prev.timestamps, start: ts },
    }));
  };

  const setEnd = (value: string) => {
    const ts = value ? new Date(value).getTime() : null;
    updatePresence((prev) => ({
      ...prev,
      timestamps: { ...prev.timestamps, end: ts },
    }));
  };

  const formatDatetimeLocal = (ts: number | null) => {
    if (ts === null) return "";
    const d = new Date(ts);
    const offset = d.getTimezoneOffset();
    const local = new Date(d.getTime() - offset * 60000);
    return local.toISOString().slice(0, 16);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Switch
          label="Elapsed Time"
          description="Show how long the activity has been running"
          checked={hasStart}
          onChange={toggleStart}
        />
        {hasStart && (
          <div className="flex gap-2">
            <Input
              label="Start Time"
              type="datetime-local"
              value={formatDatetimeLocal(presence.timestamps.start)}
              onChange={(e) => setStart(e.target.value)}
            />
            <Button
              variant="outline"
              size="sm"
              className="mt-6 shrink-0"
              onClick={() =>
                updatePresence((prev) => ({
                  ...prev,
                  timestamps: { ...prev.timestamps, start: Date.now() },
                }))
              }
            >
              Now
            </Button>
          </div>
        )}
      </div>

      <div className="h-px bg-border-subtle" />

      <div className="space-y-4">
        <Switch
          label="Countdown Timer"
          description="Show remaining time until an event ends"
          checked={hasEnd}
          onChange={toggleEnd}
        />
        {hasEnd && (
          <Input
            label="End Time"
            type="datetime-local"
            value={formatDatetimeLocal(presence.timestamps.end)}
            onChange={(e) => setEnd(e.target.value)}
          />
        )}
      </div>
    </div>
  );
}
