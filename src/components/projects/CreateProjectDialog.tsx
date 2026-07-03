import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Dialog } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { useUIStore } from "@/stores/uiStore";
import { useProjectStore } from "@/stores/projectStore";
import { ROUTES } from "@/constants/routes";

const schema = z.object({
  name: z.string().min(1, "Project name is required").max(100),
  description: z.string().max(500).optional(),
});

type FormData = z.infer<typeof schema>;

export function CreateProjectDialog() {
  const navigate = useNavigate();
  const open = useUIStore((s) => s.dialogs.createProject);
  const closeDialog = useUIStore((s) => s.closeDialog);
  const createProject = useProjectStore((s) => s.createProject);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", description: "" },
  });

  const onClose = () => {
    closeDialog("createProject");
    reset();
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const project = await createProject(data.name, data.description);
    setIsSubmitting(false);
    if (project) {
      onClose();
      navigate(ROUTES.EDITOR);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Create New Project"
      description="Start designing your Discord Rich Presence"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit(onSubmit)} disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Project"}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Project Name"
          placeholder="My Awesome Game"
          error={errors.name?.message}
          {...register("name")}
          autoFocus
        />
        <Textarea
          label="Description"
          placeholder="Optional description for this project"
          error={errors.description?.message}
          {...register("description")}
        />
      </form>
    </Dialog>
  );
}
