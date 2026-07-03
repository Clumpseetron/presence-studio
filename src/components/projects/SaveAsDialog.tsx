import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useUIStore } from "@/stores/uiStore";
import { useProjectStore } from "@/stores/projectStore";

const schema = z.object({
  path: z.string().min(1, "File path is required"),
});

type FormData = z.infer<typeof schema>;

export function SaveAsDialog() {
  const open = useUIStore((s) => s.dialogs.saveAs);
  const closeDialog = useUIStore((s) => s.closeDialog);
  const saveProjectAs = useProjectStore((s) => s.saveProjectAs);
  const currentProject = useProjectStore((s) => s.currentProject);
  const filePath = useProjectStore((s) => s.filePath);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      path: filePath ?? (currentProject ? `${currentProject.metadata.name}.presence.json` : ""),
    },
  });

  const onClose = () => {
    closeDialog("saveAs");
    reset();
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const success = await saveProjectAs(data.path);
    setIsSubmitting(false);
    if (success) onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Save Project As"
      description="Choose a location to save your project file"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit(onSubmit)} disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="File Path"
          placeholder="/path/to/project.presence.json"
          error={errors.path?.message}
          {...register("path")}
          autoFocus
        />
      </form>
    </Dialog>
  );
}
