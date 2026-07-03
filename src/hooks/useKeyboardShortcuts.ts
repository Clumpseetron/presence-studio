import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProjectStore } from "@/stores/projectStore";
import { useEditorStore } from "@/stores/editorStore";
import { useUIStore } from "@/stores/uiStore";
import { ROUTES } from "@/constants/routes";
import { isMac } from "@/utils/platform";

export function useKeyboardShortcuts() {
  const navigate = useNavigate();
  const openDialog = useUIStore((s) => s.openDialog);
  const toggleCommandPalette = useUIStore((s) => s.toggleCommandPalette);
  const createProject = useProjectStore((s) => s.createProject);
  const saveProject = useProjectStore((s) => s.saveProject);
  const currentProject = useProjectStore((s) => s.currentProject);
  const updateCurrentProject = useProjectStore((s) => s.updateCurrentProject);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);
  const pushHistory = useEditorStore((s) => s.pushHistory);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = isMac() ? e.metaKey : e.ctrlKey;
      if (!mod) return;

      switch (e.key.toLowerCase()) {
        case "k":
          e.preventDefault();
          toggleCommandPalette();
          break;
        case "n":
          e.preventDefault();
          openDialog("createProject");
          break;
        case "o":
          e.preventDefault();
          navigate(ROUTES.PROJECTS);
          break;
        case "s":
          e.preventDefault();
          if (e.shiftKey) {
            openDialog("saveAs");
          } else if (currentProject) {
            void saveProject();
          }
          break;
        case "p":
          e.preventDefault();
          navigate(ROUTES.PROJECTS);
          break;
        case "z":
          e.preventDefault();
          if (currentProject) {
            if (e.shiftKey) {
              const presence = redo();
              if (presence) {
                updateCurrentProject((p) => ({ ...p, presence }));
              }
            } else {
              const presence = undo();
              if (presence) {
                updateCurrentProject((p) => ({ ...p, presence }));
              }
            }
          }
          break;
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [
    navigate,
    openDialog,
    toggleCommandPalette,
    createProject,
    saveProject,
    currentProject,
    updateCurrentProject,
    undo,
    redo,
    pushHistory,
  ]);
}
