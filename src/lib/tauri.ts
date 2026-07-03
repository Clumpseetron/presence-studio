import { invoke } from "@tauri-apps/api/core";
import type { AppSettings } from "@/types/settings";
import type { HistoryEntry } from "@/types/history";
import type { Project, ProjectSummary, RecentProject } from "@/types/project";

export const tauri = {
  createProject: (name: string, description?: string, folder?: string) =>
    invoke<Project>("create_project_cmd", { name, description, folder }),

  saveProject: (project: Project) =>
    invoke<Project>("save_project_cmd", { project }),

  saveProjectAs: (project: Project, path: string) =>
    invoke<Project>("save_project_as_cmd", { project, path }),

  loadProject: (id: string) =>
    invoke<Project>("load_project_cmd", { id }),

  loadProjectFromPath: (path: string) =>
    invoke<Project>("load_project_from_path_cmd", { path }),

  deleteProject: (id: string) =>
    invoke<void>("delete_project_cmd", { id }),

  renameProject: (id: string, newName: string) =>
    invoke<Project>("rename_project_cmd", { id, newName }),

  duplicateProject: (id: string) =>
    invoke<Project>("duplicate_project_cmd", { id }),

  listProjects: () =>
    invoke<ProjectSummary[]>("list_projects_cmd"),

  readSettings: () =>
    invoke<AppSettings>("read_settings_cmd"),

  writeSettings: (settings: AppSettings) =>
    invoke<AppSettings>("write_settings_cmd", { settings }),

  createProjectDirectories: () =>
    invoke<string>("create_project_directories_cmd"),

  getDataDirectory: () =>
    invoke<string>("get_data_directory_cmd"),

  readRecent: () =>
    invoke<RecentProject[]>("read_recent_cmd"),

  readHistory: () =>
    invoke<HistoryEntry[]>("read_history_cmd"),

  toggleFavorite: (id: string) =>
    invoke<Project>("toggle_favorite_cmd", { id }),
};
