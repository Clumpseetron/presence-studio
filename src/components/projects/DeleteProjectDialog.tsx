import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { useUIStore } from "@/stores/uiStore";
import { useProjectStore } from "@/stores/projectStore";

export function DeleteProjectDialog() {
  const open = useUIStore((s) => s.dialogs.deleteProject);
  const closeDialog = useUIStore((s) => s.closeDialog);
  const deleteTarget = useUIStore((s) => s.deleteTarget);
  const setDeleteTarget = useUIStore((s) => s.setDeleteTarget);
  const deleteProject = useProjectStore((s) => s.deleteProject);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onClose = () => {
    closeDialog("deleteProject");
    setDeleteTarget(null);
  };

  const onConfirm = async () => {
    if (!deleteTarget) return;
    setIsSubmitting(true);
    const success = await deleteProject(deleteTarget.id);
    setIsSubmitting(false);
    if (success) onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Delete Project"
      description={
        deleteTarget
          ? `Are you sure you want to delete "${deleteTarget.name}"? This action cannot be undone.`
          : undefined
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm} disabled={isSubmitting || !deleteTarget}>
            {isSubmitting ? "Deleting..." : "Delete Project"}
          </Button>
        </>
      }
    >
      <p className="text-sm text-text-secondary">
        All presence configuration for this project will be permanently removed.
      </p>
    </Dialog>
  );
}

export function promptDeleteProject(id: string, name: string) {
  const { setDeleteTarget, openDialog } = useUIStore.getState();
  setDeleteTarget({ id, name });
  openDialog("deleteProject");
}
