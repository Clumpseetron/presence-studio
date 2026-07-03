import { useEffect, useRef } from "react";
import { useProjectStore } from "@/stores/projectStore";
import { useSettingsStore } from "@/stores/settingsStore";

export function useAutosave() {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isDirty = useProjectStore((s) => s.isDirty);
  const currentProject = useProjectStore((s) => s.currentProject);
  const saveProject = useProjectStore((s) => s.saveProject);
  const autosaveInterval = useSettingsStore((s) => s.settings.autosaveInterval);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (!currentProject || autosaveInterval <= 0) return;

    intervalRef.current = setInterval(() => {
      if (useProjectStore.getState().isDirty) {
        void saveProject();
      }
    }, autosaveInterval * 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [currentProject, autosaveInterval, saveProject]);

  return { isDirty };
}
