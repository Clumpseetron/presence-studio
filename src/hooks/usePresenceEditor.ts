import { useCallback } from "react";
import { useProjectStore } from "@/stores/projectStore";
import { useEditorStore } from "@/stores/editorStore";
import type { RichPresenceData } from "@/types/project";

export function usePresenceEditor() {
  const currentProject = useProjectStore((s) => s.currentProject);
  const updateCurrentProject = useProjectStore((s) => s.updateCurrentProject);
  const pushHistory = useEditorStore((s) => s.pushHistory);

  const presence = currentProject?.presence;

  const updatePresence = useCallback(
    (updater: (prev: RichPresenceData) => RichPresenceData) => {
      const project = useProjectStore.getState().currentProject;
      if (!project) return;
      pushHistory(project.presence);
      updateCurrentProject((p) => ({
        ...p,
        presence: updater(p.presence),
      }));
    },
    [updateCurrentProject, pushHistory]
  );

  const setField = useCallback(
    <K extends keyof RichPresenceData>(field: K, value: RichPresenceData[K]) => {
      updatePresence((prev) => ({ ...prev, [field]: value }));
    },
    [updatePresence]
  );

  return { presence, updatePresence, setField, currentProject };
}
