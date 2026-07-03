import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import { Sidebar } from "./Sidebar";
import { Toolbar } from "./Toolbar";
import { StatusBar } from "./StatusBar";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { CreateProjectDialog } from "@/components/projects/CreateProjectDialog";
import { RenameProjectDialog } from "@/components/projects/RenameProjectDialog";
import { DeleteProjectDialog } from "@/components/projects/DeleteProjectDialog";
import { SaveAsDialog } from "@/components/projects/SaveAsDialog";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { useAutosave } from "@/hooks/useAutosave";

export function AppShell() {
  useKeyboardShortcuts();
  useAutosave();

  return (
    <div className="flex h-full flex-col bg-surface-0">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Toolbar />
          <main className="flex-1 overflow-hidden">
            <Outlet />
          </main>
          <StatusBar />
        </div>
      </div>
      <CommandPalette />
      <CreateProjectDialog />
      <RenameProjectDialog />
      <DeleteProjectDialog />
      <SaveAsDialog />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "bg-surface-2 border-border-subtle text-text-primary",
        }}
      />
    </div>
  );
}
