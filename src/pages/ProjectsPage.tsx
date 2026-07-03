import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, FolderPlus } from "lucide-react";
import { useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { promptRenameProject } from "@/components/projects/RenameProjectDialog";
import { promptDeleteProject } from "@/components/projects/DeleteProjectDialog";
import { SearchInput } from "@/components/ui/SearchInput";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { EmptyState } from "@/components/ui/EmptyState";
import { FolderOpen } from "lucide-react";
import type { ProjectSortField, ProjectSortOrder } from "@/types/project";
import { ROUTES } from "@/constants/routes";

const FOLDERS = ["Games", "Apps", "Bots", "Experiments"];

export function ProjectsPage() {
  const navigate = useNavigate();
  const loadProjects = useProjectStore((s) => s.loadProjects);
  const getFilteredProjects = useProjectStore((s) => s.getFilteredProjects);
  const searchQuery = useProjectStore((s) => s.searchQuery);
  const setSearchQuery = useProjectStore((s) => s.setSearchQuery);
  const sortField = useProjectStore((s) => s.sortField);
  const sortOrder = useProjectStore((s) => s.sortOrder);
  const setSort = useProjectStore((s) => s.setSort);
  const selectedFolder = useProjectStore((s) => s.selectedFolder);
  const setSelectedFolder = useProjectStore((s) => s.setSelectedFolder);
  const openProject = useProjectStore((s) => s.openProject);
  const duplicateProject = useProjectStore((s) => s.duplicateProject);
  const toggleFavorite = useProjectStore((s) => s.toggleFavorite);
  const openDialog = useUIStore((s) => s.openDialog);
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const projects = getFilteredProjects();
  const allFolders = [...new Set([...FOLDERS, ...projects.map((p) => p.folder).filter(Boolean) as string[]])];

  const handleOpen = async (id: string) => {
    const project = await openProject(id);
    if (project) navigate(ROUTES.EDITOR);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">Projects</h1>
            <p className="mt-1 text-sm text-text-tertiary">
              {projects.length} project{projects.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowNewFolder(!showNewFolder)}>
              <FolderPlus className="h-3.5 w-3.5" />
              Folder
            </Button>
            <Button variant="primary" size="sm" onClick={() => openDialog("createProject")}>
              <Plus className="h-3.5 w-3.5" />
              New Project
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search projects..."
            className="flex-1 min-w-[200px]"
          />
          <Select
            label=""
            value={`${sortField}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split("-") as [ProjectSortField, ProjectSortOrder];
              setSort(field, order);
            }}
            options={[
              { value: "updatedAt-desc", label: "Recently Updated" },
              { value: "createdAt-desc", label: "Recently Created" },
              { value: "name-asc", label: "Name (A-Z)" },
              { value: "name-desc", label: "Name (Z-A)" },
            ]}
            className="w-44"
          />
        </div>

        {/* Folder filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedFolder(null)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedFolder === null
                ? "bg-accent-muted text-accent-hover"
                : "bg-surface-3 text-text-secondary hover:text-text-primary"
            }`}
          >
            All
          </button>
          {allFolders.map((folder) => (
            <button
              key={folder}
              onClick={() => setSelectedFolder(folder)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedFolder === folder
                  ? "bg-accent-muted text-accent-hover"
                  : "bg-surface-3 text-text-secondary hover:text-text-primary"
              }`}
            >
              {folder}
            </button>
          ))}
        </div>

        {showNewFolder && (
          <div className="flex gap-2 items-end">
            <input
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Folder name"
              className="h-9 rounded-lg border border-border-subtle bg-surface-2 px-3 text-sm"
            />
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                if (newFolderName.trim()) {
                  setSelectedFolder(newFolderName.trim());
                  setNewFolderName("");
                  setShowNewFolder(false);
                }
              }}
            >
              Create
            </Button>
          </div>
        )}

        {projects.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No projects found"
            description={searchQuery ? "Try adjusting your search or filters." : "Create your first project to get started."}
            action={
              !searchQuery
                ? { label: "Create Project", onClick: () => openDialog("createProject") }
                : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={handleOpen}
                onRename={promptRenameProject}
                onDelete={promptDeleteProject}
                onDuplicate={(id) => void duplicateProject(id)}
                onToggleFavorite={(id) => void toggleFavorite(id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
