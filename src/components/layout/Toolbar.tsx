import { useNavigate } from "react-router-dom";
import {
  Plus,
  Save,
  Undo2,
  Redo2,
  Search,
  FileDown,
} from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { useProjectStore } from "@/stores/projectStore";
import { useEditorStore } from "@/stores/editorStore";
import { ROUTES } from "@/constants/routes";
import { formatShortcut } from "@/utils/platform";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function Toolbar() {
  const navigate = useNavigate();
  const openDialog = useUIStore((s) => s.openDialog);
  const toggleCommandPalette = useUIStore((s) => s.toggleCommandPalette);
  const currentProject = useProjectStore((s) => s.currentProject);
  const isDirty = useProjectStore((s) => s.isDirty);
  const saveProject = useProjectStore((s) => s.saveProject);
  const updateCurrentProject = useProjectStore((s) => s.updateCurrentProject);
  const canUndo = useEditorStore((s) => s.canUndo);
  const canRedo = useEditorStore((s) => s.canRedo);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);

  const handleUndo = () => {
    const presence = undo();
    if (presence) {
      updateCurrentProject((p) => ({ ...p, presence }));
    }
  };

  const handleRedo = () => {
    const presence = redo();
    if (presence) {
      updateCurrentProject((p) => ({ ...p, presence }));
    }
  };

  return (
    <header className="flex h-11 items-center justify-between border-b border-border-subtle bg-surface-1/80 backdrop-blur-sm px-3">
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => openDialog("createProject")}
          title={`New Project (${formatShortcut({ key: "n", ctrl: true })})`}
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">New</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(ROUTES.PROJECTS)}
          title={`Open Project (${formatShortcut({ key: "o", ctrl: true })})`}
        >
          Open
        </Button>
        <div className="mx-1 h-4 w-px bg-border-subtle" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => void saveProject()}
          disabled={!currentProject}
          title={`Save (${formatShortcut({ key: "s", ctrl: true })})`}
        >
          <Save className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Save</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => openDialog("saveAs")}
          disabled={!currentProject}
          title={`Save As (${formatShortcut({ key: "s", ctrl: true, shift: true })})`}
        >
          <FileDown className="h-3.5 w-3.5" />
        </Button>
        <div className="mx-1 h-4 w-px bg-border-subtle" />
        <Button
          variant="ghost"
          size="icon"
          onClick={handleUndo}
          disabled={!canUndo()}
          title={`Undo (${formatShortcut({ key: "z", ctrl: true })})`}
          className="h-7 w-7"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleRedo}
          disabled={!canRedo()}
          title={`Redo (${formatShortcut({ key: "z", ctrl: true, shift: true })})`}
          className="h-7 w-7"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        {currentProject && (
          <div className="hidden md:flex items-center gap-2">
            <span className="text-sm text-text-secondary">{currentProject.metadata.name}</span>
            {isDirty && <Badge variant="warning">Unsaved</Badge>}
          </div>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={toggleCommandPalette}
          className="gap-2"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="hidden sm:inline text-text-tertiary">Search...</span>
          <kbd className="hidden sm:inline-flex h-5 items-center rounded border border-border-subtle bg-surface-3 px-1.5 text-[10px] font-medium text-text-muted">
            {formatShortcut({ key: "k", ctrl: true })}
          </kbd>
        </Button>
      </div>
    </header>
  );
}
