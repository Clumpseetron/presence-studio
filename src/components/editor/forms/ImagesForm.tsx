import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";

export function ImagesForm() {
  const { presence, updatePresence } = usePresenceEditor();
  if (!presence) return null;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-text-primary">Large Image</h3>
        <Input
          label="Image Key"
          placeholder="large_image_key"
          hint="Asset key from Discord Developer Portal"
          value={presence.largeImageKey}
          onChange={(e) => setField("largeImageKey", e.target.value)}
        />
        <Input
          label="Hover Text"
          placeholder="Playing the game"
          value={presence.largeImageText}
          onChange={(e) => setField("largeImageText", e.target.value)}
        />
      </div>
      <div className="h-px bg-border-subtle" />
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-text-primary">Small Image</h3>
        <Input
          label="Image Key"
          placeholder="small_image_key"
          value={presence.smallImageKey}
          onChange={(e) => setField("smallImageKey", e.target.value)}
        />
        <Input
          label="Hover Text"
          placeholder="Level 42"
          value={presence.smallImageText}
          onChange={(e) => setField("smallImageText", e.target.value)}
        />
      </div>
    </div>
  );

  function setField(field: "largeImageKey" | "largeImageText" | "smallImageKey" | "smallImageText", value: string) {
    updatePresence((prev) => ({ ...prev, [field]: value }));
  }
}
