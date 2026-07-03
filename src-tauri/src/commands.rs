use std::path::PathBuf;

use crate::models::{AppSettings, HistoryEntry, Project, ProjectSummary, RecentProject};
use crate::storage::{
    add_history_entry, add_recent, create_project, delete_project, duplicate_project,
    list_projects, load_project, load_project_from_path, read_history, read_recent,
    read_settings, rename_project, save_project, save_project_as, toggle_favorite,
    write_settings, AppPaths,
};

#[tauri::command]
pub fn create_project_cmd(
    name: String,
    description: Option<String>,
    folder: Option<String>,
) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let project = create_project(&paths, name, description, folder).map_err(|e| e.to_string())?;
    add_history_entry(
        &paths,
        &project.metadata.id,
        &project.metadata.name,
        "created",
        None,
    )
    .ok();
    Ok(project)
}

#[tauri::command]
pub fn save_project_cmd(project: Project) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let saved = save_project(&paths, &project).map_err(|e| e.to_string())?;
    add_history_entry(
        &paths,
        &saved.metadata.id,
        &saved.metadata.name,
        "saved",
        None,
    )
    .ok();
    Ok(saved)
}

#[tauri::command]
pub fn save_project_as_cmd(project: Project, path: String) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let saved = save_project_as(&paths, &project, PathBuf::from(&path).as_path())
        .map_err(|e| e.to_string())?;
    add_history_entry(
        &paths,
        &saved.metadata.id,
        &saved.metadata.name,
        "saved_as",
        Some(path),
    )
    .ok();
    Ok(saved)
}

#[tauri::command]
pub fn load_project_cmd(id: String) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let project = load_project(&paths, &id).map_err(|e| e.to_string())?;
    let file_path = paths
        .projects_dir
        .join(format!("{}.presence.json", id))
        .display()
        .to_string();
    add_recent(&paths, &project, &file_path).ok();
    add_history_entry(
        &paths,
        &project.metadata.id,
        &project.metadata.name,
        "opened",
        None,
    )
    .ok();
    Ok(project)
}

#[tauri::command]
pub fn load_project_from_path_cmd(path: String) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let project = load_project_from_path(PathBuf::from(&path).as_path()).map_err(|e| e.to_string())?;
    add_recent(&paths, &project, &path).ok();
    add_history_entry(
        &paths,
        &project.metadata.id,
        &project.metadata.name,
        "opened",
        Some(path),
    )
    .ok();
    Ok(project)
}

#[tauri::command]
pub fn delete_project_cmd(id: String) -> Result<(), String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let project = load_project(&paths, &id).ok();
    delete_project(&paths, &id).map_err(|e| e.to_string())?;
    if let Some(p) = project {
        add_history_entry(
            &paths,
            &p.metadata.id,
            &p.metadata.name,
            "deleted",
            None,
        )
        .ok();
    }
    Ok(())
}

#[tauri::command]
pub fn rename_project_cmd(id: String, new_name: String) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let project = rename_project(&paths, &id, &new_name).map_err(|e| e.to_string())?;
    add_history_entry(
        &paths,
        &project.metadata.id,
        &project.metadata.name,
        "renamed",
        Some(new_name),
    )
    .ok();
    Ok(project)
}

#[tauri::command]
pub fn duplicate_project_cmd(id: String) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    let project = duplicate_project(&paths, &id).map_err(|e| e.to_string())?;
    add_history_entry(
        &paths,
        &project.metadata.id,
        &project.metadata.name,
        "duplicated",
        None,
    )
    .ok();
    Ok(project)
}

#[tauri::command]
pub fn list_projects_cmd() -> Result<Vec<ProjectSummary>, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    list_projects(&paths).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn read_settings_cmd() -> Result<AppSettings, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    read_settings(&paths).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn write_settings_cmd(settings: AppSettings) -> Result<AppSettings, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    write_settings(&paths, &settings).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn create_project_directories_cmd() -> Result<String, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    paths.ensure_dirs().map_err(|e| e.to_string())?;
    Ok(paths.data_dir.display().to_string())
}

#[tauri::command]
pub fn get_data_directory_cmd() -> Result<String, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    Ok(paths.data_dir.display().to_string())
}

#[tauri::command]
pub fn read_recent_cmd() -> Result<Vec<RecentProject>, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    read_recent(&paths).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn read_history_cmd() -> Result<Vec<HistoryEntry>, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    read_history(&paths).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn toggle_favorite_cmd(id: String) -> Result<Project, String> {
    let paths = AppPaths::new().map_err(|e| e.to_string())?;
    toggle_favorite(&paths, &id).map_err(|e| e.to_string())
}
