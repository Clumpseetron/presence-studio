import { useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { useSettingsStore } from "@/stores/settingsStore";

export function StatusBar() {
  const statusMessage = useUIStore((s) => s.statusMessage);
  const currentProject = useProjectStore((s) => s.currentProject);
  const isDirty = useProjectStore((s) => s.isDirty);
  const developerMode = useSettingsStore((s) => s.settings.developerMode);
  const dataDirectory = useSettingsStore((s) => s.dataDirectory);

  return (
    <footer className="flex h-6 items-center justify-between border-t border-border-subtle bg-surface-1 px-3 text-[10px] text-text-muted">
      <div className="flex items-center gap-3">
        <span>{statusMessage}</span>
        {currentProject && (
          <span>
            {isDirty ? "Modified" : "Saved"} · {currentProject.metadata.name}
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        {developerMode && dataDirectory && (
          <span className="font-mono truncate max-w-[300px]" title={dataDirectory}>
            {dataDirectory}
          </span>
        )}
        <span>Presence Studio v0.1.0</span>
      </div>
    </footer>
  );
}
