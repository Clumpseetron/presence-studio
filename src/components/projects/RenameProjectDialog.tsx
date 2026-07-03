import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useUIStore } from "@/stores/uiStore";
import { useProjectStore } from "@/stores/projectStore";

const schema = z.object({
  name: z.string().min(1, "Name is required").max(100),
});

type FormData = z.infer<typeof schema>;

export function RenameProjectDialog() {
  const open = useUIStore((s) => s.dialogs.renameProject);
  const closeDialog = useUIStore((s) => s.closeDialog);
  const renameTarget = useUIStore((s) => s.renameTarget);
  const setRenameTarget = useUIStore((s) => s.setRenameTarget);
  const renameProject = useProjectStore((s) => s.renameProject);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "" },
  });

  useEffect(() => {
    if (open && renameTarget) {
      reset({ name: renameTarget.name });
    }
  }, [open, renameTarget, reset]);

  const onClose = () => {
    closeDialog("renameProject");
    setRenameTarget(null);
    reset();
  };

  const onSubmit = async (data: FormData) => {
    if (!renameTarget) return;
    setIsSubmitting(true);
    const success = await renameProject(renameTarget.id, data.name);
    setIsSubmitting(false);
    if (success) onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Rename Project"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit(onSubmit)} disabled={isSubmitting || !renameTarget}>
            {isSubmitting ? "Renaming..." : "Rename"}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="New Name"
          error={errors.name?.message}
          {...register("name")}
          autoFocus
        />
      </form>
    </Dialog>
  );
}

export function promptRenameProject(id: string, name: string) {
  const { setRenameTarget, openDialog } = useUIStore.getState();
  setRenameTarget({ id, name });
  openDialog("renameProject");
}
