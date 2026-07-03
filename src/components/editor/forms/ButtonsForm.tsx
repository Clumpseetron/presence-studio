import { Plus, Trash2 } from "lucide-react";
import { usePresenceEditor } from "@/hooks/usePresenceEditor";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { MAX_BUTTONS, MAX_BUTTON_LABEL_LENGTH } from "@/constants/editor";

export function ButtonsForm() {
  const { presence, updatePresence } = usePresenceEditor();
  if (!presence) return null;

  const addButton = () => {
    if (presence.buttons.length >= MAX_BUTTONS) return;
    updatePresence((prev) => ({
      ...prev,
      buttons: [...prev.buttons, { label: "", url: "" }],
    }));
  };

  const removeButton = (index: number) => {
    updatePresence((prev) => ({
      ...prev,
      buttons: prev.buttons.filter((_, i) => i !== index),
    }));
  };

  const updateButton = (index: number, field: "label" | "url", value: string) => {
    updatePresence((prev) => ({
      ...prev,
      buttons: prev.buttons.map((btn, i) =>
        i === index
          ? { ...btn, [field]: field === "label" ? value.slice(0, MAX_BUTTON_LABEL_LENGTH) : value }
          : btn
      ),
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-text-tertiary">
          Add up to {MAX_BUTTONS} action buttons to your presence
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={addButton}
          disabled={presence.buttons.length >= MAX_BUTTONS}
        >
          <Plus className="h-3.5 w-3.5" />
          Add Button
        </Button>
      </div>

      {presence.buttons.length === 0 && (
        <p className="text-sm text-text-muted py-8 text-center">
          No buttons configured. Click "Add Button" to create one.
        </p>
      )}

      {presence.buttons.map((button, index) => (
        <div key={index} className="rounded-lg border border-border-subtle bg-surface-2 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">Button {index + 1}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeButton(index)}>
              <Trash2 className="h-3.5 w-3.5 text-danger" />
            </Button>
          </div>
          <Input
            label="Label"
            placeholder="Visit Website"
            value={button.label}
            onChange={(e) => updateButton(index, "label", e.target.value)}
            hint={`${button.label.length}/${MAX_BUTTON_LABEL_LENGTH}`}
          />
          <Input
            label="URL"
            placeholder="https://example.com"
            value={button.url}
            onChange={(e) => updateButton(index, "url", e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
