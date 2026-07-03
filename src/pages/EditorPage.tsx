import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, FolderOpen } from "lucide-react";
import { useProjectStore } from "@/stores/projectStore";
import { useEditorStore } from "@/stores/editorStore";
import { useUIStore } from "@/stores/uiStore";
import { ResizablePanels } from "@/components/layout/ResizablePanels";
import { EditorTabs } from "@/components/editor/EditorTabs";
import { EditorPanel } from "@/components/editor/EditorPanel";
import { PreviewPanel } from "@/components/editor/PreviewPanel";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";

export function EditorPage() {
  const navigate = useNavigate();
  const currentProject = useProjectStore((s) => s.currentProject);
  const openDialog = useUIStore((s) => s.openDialog);
  const clearHistory = useEditorStore((s) => s.clearHistory);
  const pushHistory = useEditorStore((s) => s.pushHistory);

  useEffect(() => {
    if (currentProject) {
      clearHistory();
      pushHistory(currentProject.presence);
    }
  }, [currentProject?.metadata.id, clearHistory, pushHistory]);

  if (!currentProject) {
    return (
      <EmptyState
        icon={Pencil}
        title="No project open"
        description="Create a new project or open an existing one to start editing your Rich Presence."
        action={{
          label: "Create Project",
          onClick: () => openDialog("createProject"),
        }}
      />
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-2 bg-surface-1">
        <span className="text-sm font-medium text-text-primary">{currentProject.metadata.name}</span>
        <span className="text-xs text-text-muted">·</span>
        <span className="text-xs text-text-tertiary">{currentProject.presence.applicationName}</span>
        <div className="flex-1" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            clearHistory();
            navigate(ROUTES.PROJECTS);
          }}
        >
          <FolderOpen className="h-3.5 w-3.5" />
          Browse Projects
        </Button>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <EditorTabs />
        <ResizablePanels
          left={<EditorPanel />}
          right={<PreviewPanel />}
          defaultLeftPercent={55}
        />
      </div>
    </div>
  );
}
