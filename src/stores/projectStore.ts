import { create } from "zustand";
import { toast } from "sonner";
import { tauri } from "@/lib/tauri";
import type { Project, ProjectSummary, RecentProject } from "@/types/project";
import type { ProjectSortField, ProjectSortOrder } from "@/types/project";
import { parseError } from "@/utils/errors";

interface ProjectState {
  projects: ProjectSummary[];
  recent: RecentProject[];
  currentProject: Project | null;
  filePath: string | null;
  isDirty: boolean;
  isLoading: boolean;
  searchQuery: string;
  sortField: ProjectSortField;
  sortOrder: ProjectSortOrder;
  selectedFolder: string | null;

  loadProjects: () => Promise<void>;
  loadRecent: () => Promise<void>;
  createProject: (name: string, description?: string, folder?: string) => Promise<Project | null>;
  openProject: (id: string) => Promise<Project | null>;
  openProjectFromPath: (path: string) => Promise<Project | null>;
  saveProject: () => Promise<boolean>;
  saveProjectAs: (path: string) => Promise<boolean>;
  deleteProject: (id: string) => Promise<boolean>;
  renameProject: (id: string, newName: string) => Promise<boolean>;
  duplicateProject: (id: string) => Promise<Project | null>;
  toggleFavorite: (id: string) => Promise<void>;
  setCurrentProject: (project: Project | null) => void;
  updateCurrentProject: (updater: (project: Project) => Project) => void;
  markDirty: () => void;
  markClean: () => void;
  setSearchQuery: (query: string) => void;
  setSort: (field: ProjectSortField, order: ProjectSortOrder) => void;
  setSelectedFolder: (folder: string | null) => void;
  getFilteredProjects: () => ProjectSummary[];
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  recent: [],
  currentProject: null,
  filePath: null,
  isDirty: false,
  isLoading: false,
  searchQuery: "",
  sortField: "updatedAt",
  sortOrder: "desc",
  selectedFolder: null,

  loadProjects: async () => {
    set({ isLoading: true });
    try {
      const projects = await tauri.listProjects();
      set({ projects, isLoading: false });
    } catch (error) {
      toast.error("Failed to load projects", { description: parseError(error) });
      set({ isLoading: false });
    }
  },

  loadRecent: async () => {
    try {
      const recent = await tauri.readRecent();
      set({ recent });
    } catch (error) {
      toast.error("Failed to load recent projects", { description: parseError(error) });
    }
  },

  createProject: async (name, description, folder) => {
    set({ isLoading: true });
    try {
      const project = await tauri.createProject(name, description, folder);
      await get().loadProjects();
      await get().loadRecent();
      set({
        currentProject: project,
        filePath: null,
        isDirty: false,
        isLoading: false,
      });
      toast.success("Project created", { description: project.metadata.name });
      return project;
    } catch (error) {
      toast.error("Failed to create project", { description: parseError(error) });
      set({ isLoading: false });
      return null;
    }
  },

  openProject: async (id) => {
    set({ isLoading: true });
    try {
      const project = await tauri.loadProject(id);
      const summary = get().projects.find((p) => p.id === id);
      await get().loadRecent();
      set({
        currentProject: project,
        filePath: summary?.path ?? null,
        isDirty: false,
        isLoading: false,
      });
      return project;
    } catch (error) {
      toast.error("Failed to open project", { description: parseError(error) });
      set({ isLoading: false });
      return null;
    }
  },

  openProjectFromPath: async (path) => {
    set({ isLoading: true });
    try {
      const project = await tauri.loadProjectFromPath(path);
      await get().loadProjects();
      await get().loadRecent();
      set({
        currentProject: project,
        filePath: path,
        isDirty: false,
        isLoading: false,
      });
      return project;
    } catch (error) {
      toast.error("Failed to open project", { description: parseError(error) });
      set({ isLoading: false });
      return null;
    }
  },

  saveProject: async () => {
    const { currentProject } = get();
    if (!currentProject) return false;

    try {
      const saved = await tauri.saveProject(currentProject);
      await get().loadProjects();
      await get().loadRecent();
      set({
        currentProject: saved,
        isDirty: false,
      });
      toast.success("Project saved");
      return true;
    } catch (error) {
      toast.error("Failed to save project", { description: parseError(error) });
      return false;
    }
  },

  saveProjectAs: async (path) => {
    const { currentProject } = get();
    if (!currentProject) return false;

    try {
      const saved = await tauri.saveProjectAs(currentProject, path);
      await get().loadProjects();
      set({
        currentProject: saved,
        filePath: path,
        isDirty: false,
      });
      toast.success("Project saved", { description: path });
      return true;
    } catch (error) {
      toast.error("Failed to save project", { description: parseError(error) });
      return false;
    }
  },

  deleteProject: async (id) => {
    try {
      await tauri.deleteProject(id);
      const { currentProject } = get();
      if (currentProject?.metadata.id === id) {
        set({ currentProject: null, filePath: null, isDirty: false });
      }
      await get().loadProjects();
      await get().loadRecent();
      toast.success("Project deleted");
      return true;
    } catch (error) {
      toast.error("Failed to delete project", { description: parseError(error) });
      return false;
    }
  },

  renameProject: async (id, newName) => {
    try {
      const project = await tauri.renameProject(id, newName);
      const { currentProject } = get();
      if (currentProject?.metadata.id === id) {
        set({ currentProject: project });
      }
      await get().loadProjects();
      toast.success("Project renamed");
      return true;
    } catch (error) {
      toast.error("Failed to rename project", { description: parseError(error) });
      return false;
    }
  },

  duplicateProject: async (id) => {
    try {
      const project = await tauri.duplicateProject(id);
      await get().loadProjects();
      toast.success("Project duplicated", { description: project.metadata.name });
      return project;
    } catch (error) {
      toast.error("Failed to duplicate project", { description: parseError(error) });
      return null;
    }
  },

  toggleFavorite: async (id) => {
    try {
      await tauri.toggleFavorite(id);
      await get().loadProjects();
    } catch (error) {
      toast.error("Failed to update favorite", { description: parseError(error) });
    }
  },

  setCurrentProject: (project) => set({ currentProject: project, isDirty: false }),

  updateCurrentProject: (updater) => {
    const { currentProject } = get();
    if (!currentProject) return;
    set({ currentProject: updater(currentProject), isDirty: true });
  },

  markDirty: () => set({ isDirty: true }),
  markClean: () => set({ isDirty: false }),

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSort: (field, order) => set({ sortField: field, sortOrder: order }),
  setSelectedFolder: (folder) => set({ selectedFolder: folder }),

  getFilteredProjects: () => {
    const { projects, searchQuery, sortField, sortOrder, selectedFolder } = get();
    let filtered = [...projects];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (selectedFolder) {
      filtered = filtered.filter((p) => p.folder === selectedFolder);
    }

    filtered.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortOrder === "asc" ? cmp : -cmp;
    });

    return filtered;
  },
}));
