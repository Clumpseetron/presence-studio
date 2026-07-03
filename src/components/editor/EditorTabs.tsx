import { EDITOR_TABS } from "@/constants/editor";
import { useEditorStore } from "@/stores/editorStore";
import { cn } from "@/utils/cn";

export function EditorTabs() {
  const activeTab = useEditorStore((s) => s.activeTab);
  const setActiveTab = useEditorStore((s) => s.setActiveTab);

  return (
    <div className="flex flex-col gap-0.5 p-2 border-r border-border-subtle bg-surface-1 w-[180px] shrink-0 overflow-y-auto">
      {EDITOR_TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            "flex flex-col items-start rounded-lg px-3 py-2 text-left transition-colors",
            activeTab === tab.id
              ? "bg-accent-muted text-accent-hover"
              : "text-text-secondary hover:bg-surface-3 hover:text-text-primary"
          )}
        >
          <span className="text-sm font-medium">{tab.label}</span>
          <span className="text-[10px] text-text-muted mt-0.5 line-clamp-1">{tab.description}</span>
        </button>
      ))}
    </div>
  );
}
