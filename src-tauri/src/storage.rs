use std::fs;
use std::path::{Path, PathBuf};

use chrono::Utc;
use thiserror::Error;
use uuid::Uuid;

use crate::models::{
    AppSettings, HistoryEntry, Project, ProjectMetadata, ProjectSummary, RecentProject,
    RichPresenceData,
};

#[derive(Debug, Error)]
pub enum AppError {
    #[error("IO error: {0}")]
    Io(#[from] std::io::Error),
    #[error("JSON error: {0}")]
    Json(#[from] serde_json::Error),
    #[error("Project not found: {0}")]
    NotFound(String),
    #[error("Project already exists: {0}")]
    Duplicate(String),
    #[error("Invalid project: {0}")]
    Invalid(String),
    #[error("Permission denied: {0}")]
    Permission(String),
}

impl serde::Serialize for AppError {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: serde::Serializer,
    {
        serializer.serialize_str(self.to_string().as_ref())
    }
}

pub type AppResult<T> = Result<T, AppError>;

pub struct AppPaths {
    pub data_dir: PathBuf,
    pub projects_dir: PathBuf,
    pub settings_file: PathBuf,
    pub recent_file: PathBuf,
    pub history_file: PathBuf,
}

impl AppPaths {
    pub fn new() -> AppResult<Self> {
        let data_dir = dirs::data_dir()
            .ok_or_else(|| AppError::Invalid("Could not determine data directory".into()))?
            .join("presence-studio");

        Ok(Self {
            projects_dir: data_dir.join("projects"),
            settings_file: data_dir.join("settings.json"),
            recent_file: data_dir.join("recent.json"),
            history_file: data_dir.join("history.json"),
            data_dir,
        })
    }

    pub fn ensure_dirs(&self) -> AppResult<()> {
        fs::create_dir_all(&self.projects_dir).map_err(|e| {
            if e.kind() == std::io::ErrorKind::PermissionDenied {
                AppError::Permission(format!("Cannot create data directory: {}", self.data_dir.display()))
            } else {
                AppError::Io(e)
            }
        })?;
        Ok(())
    }
}

pub fn read_json<T: serde::de::DeserializeOwned>(path: &Path) -> AppResult<T> {
    if !path.exists() {
        return Err(AppError::NotFound(path.display().to_string()));
    }
    let content = fs::read_to_string(path).map_err(|e| {
        if e.kind() == std::io::ErrorKind::PermissionDenied {
            AppError::Permission(format!("Cannot read file: {}", path.display()))
        } else {
            AppError::Io(e)
        }
    })?;
    serde_json::from_str(&content).map_err(|e| AppError::Invalid(format!("Invalid JSON in {}: {}", path.display(), e)))
}

pub fn write_json<T: serde::Serialize>(path: &Path, value: &T) -> AppResult<()> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).map_err(|e| {
            if e.kind() == std::io::ErrorKind::PermissionDenied {
                AppError::Permission(format!("Cannot create directory: {}", parent.display()))
            } else {
                AppError::Io(e)
            }
        })?;
    }
    let content = serde_json::to_string_pretty(value)?;
    fs::write(path, content).map_err(|e| {
        if e.kind() == std::io::ErrorKind::PermissionDenied {
            AppError::Permission(format!("Cannot write file: {}", path.display()))
        } else {
            AppError::Io(e)
        }
    })?;
    Ok(())
}

pub fn project_file_path(projects_dir: &Path, id: &str) -> PathBuf {
    projects_dir.join(format!("{}.presence.json", id))
}

pub fn create_project(
    paths: &AppPaths,
    name: String,
    description: Option<String>,
    folder: Option<String>,
) -> AppResult<Project> {
    paths.ensure_dirs()?;

    let now = Utc::now().to_rfc3339();
    let id = Uuid::new_v4().to_string();

    let project = Project {
        metadata: ProjectMetadata {
            id: id.clone(),
            name: name.clone(),
            description: description.unwrap_or_default(),
            created_at: now.clone(),
            updated_at: now,
            favorite: false,
            folder,
        },
        presence: RichPresenceData::default(),
        version: 1,
    };

    let path = project_file_path(&paths.projects_dir, &id);
    if path.exists() {
        return Err(AppError::Duplicate(name));
    }

    write_json(&path, &project)?;
    Ok(project)
}

pub fn save_project(paths: &AppPaths, project: &Project) -> AppResult<Project> {
    paths.ensure_dirs()?;

    if project.metadata.name.trim().is_empty() {
        return Err(AppError::Invalid("Project name cannot be empty".into()));
    }

    let path = project_file_path(&paths.projects_dir, &project.metadata.id);
    let mut updated = project.clone();
    updated.metadata.updated_at = Utc::now().to_rfc3339();
    write_json(&path, &updated)?;
    Ok(updated)
}

pub fn save_project_as(paths: &AppPaths, project: &Project, new_path: &Path) -> AppResult<Project> {
    if project.metadata.name.trim().is_empty() {
        return Err(AppError::Invalid("Project name cannot be empty".into()));
    }

    if new_path.exists() {
        return Err(AppError::Duplicate(new_path.display().to_string()));
    }

    if let Some(parent) = new_path.parent() {
        fs::create_dir_all(parent).map_err(AppError::Io)?;
    }

    let mut updated = project.clone();
    updated.metadata.updated_at = Utc::now().to_rfc3339();
    write_json(new_path, &updated)?;
    Ok(updated)
}

pub fn load_project(paths: &AppPaths, id: &str) -> AppResult<Project> {
    let path = project_file_path(&paths.projects_dir, id);
    if !path.exists() {
        return Err(AppError::NotFound(format!("Project '{}' not found", id)));
    }
    let project: Project = read_json(&path)?;
    if project.metadata.id != id {
        return Err(AppError::Invalid("Project ID mismatch".into()));
    }
    Ok(project)
}

pub fn load_project_from_path(path: &Path) -> AppResult<Project> {
    if !path.exists() {
        return Err(AppError::NotFound(path.display().to_string()));
    }
    let project: Project = read_json(path)?;
    Ok(project)
}

pub fn delete_project(paths: &AppPaths, id: &str) -> AppResult<()> {
    let path = project_file_path(&paths.projects_dir, id);
    if !path.exists() {
        return Err(AppError::NotFound(format!("Project '{}' not found", id)));
    }
    fs::remove_file(&path).map_err(AppError::Io)?;
    Ok(())
}

pub fn rename_project(paths: &AppPaths, id: &str, new_name: &str) -> AppResult<Project> {
    if new_name.trim().is_empty() {
        return Err(AppError::Invalid("Project name cannot be empty".into()));
    }
    let mut project = load_project(paths, id)?;
    project.metadata.name = new_name.trim().to_string();
    project.metadata.updated_at = Utc::now().to_rfc3339();
    save_project(paths, &project)
}

pub fn duplicate_project(paths: &AppPaths, id: &str) -> AppResult<Project> {
    let source = load_project(paths, id)?;
    let now = Utc::now().to_rfc3339();
    let new_id = Uuid::new_v4().to_string();

    let mut duplicate = source;
    duplicate.metadata.id = new_id.clone();
    duplicate.metadata.name = format!("{} (Copy)", duplicate.metadata.name);
    duplicate.metadata.created_at = now.clone();
    duplicate.metadata.updated_at = now;
    duplicate.metadata.favorite = false;

    let path = project_file_path(&paths.projects_dir, &new_id);
    write_json(&path, &duplicate)?;
    Ok(duplicate)
}

pub fn list_projects(paths: &AppPaths) -> AppResult<Vec<ProjectSummary>> {
    paths.ensure_dirs()?;

    let mut summaries = Vec::new();
    let entries = fs::read_dir(&paths.projects_dir).map_err(AppError::Io)?;

    for entry in entries {
        let entry = entry.map_err(AppError::Io)?;
        let path = entry.path();
        if path.extension().and_then(|e| e.to_str()) != Some("json") {
            continue;
        }
        if let Ok(project) = read_json::<Project>(&path) {
            summaries.push(ProjectSummary {
                id: project.metadata.id,
                name: project.metadata.name,
                description: project.metadata.description,
                created_at: project.metadata.created_at,
                updated_at: project.metadata.updated_at,
                favorite: project.metadata.favorite,
                folder: project.metadata.folder,
                path: path.display().to_string(),
            });
        }
    }

    summaries.sort_by(|a, b| b.updated_at.cmp(&a.updated_at));
    Ok(summaries)
}

pub fn read_settings(paths: &AppPaths) -> AppResult<AppSettings> {
    if !paths.settings_file.exists() {
        let settings = AppSettings::default();
        write_json(&paths.settings_file, &settings)?;
        return Ok(settings);
    }
    read_json(&paths.settings_file)
}

pub fn write_settings(paths: &AppPaths, settings: &AppSettings) -> AppResult<AppSettings> {
    paths.ensure_dirs()?;
    write_json(&paths.settings_file, settings)?;
    Ok(settings.clone())
}

pub fn read_recent(paths: &AppPaths) -> AppResult<Vec<RecentProject>> {
    if !paths.recent_file.exists() {
        return Ok(Vec::new());
    }
    read_json(&paths.recent_file)
}

pub fn add_recent(paths: &AppPaths, project: &Project, file_path: &str) -> AppResult<Vec<RecentProject>> {
    let mut recent = read_recent(paths).unwrap_or_default();
    recent.retain(|r| r.id != project.metadata.id);

    recent.insert(
        0,
        RecentProject {
            id: project.metadata.id.clone(),
            name: project.metadata.name.clone(),
            path: file_path.to_string(),
            opened_at: Utc::now().to_rfc3339(),
        },
    );

    recent.truncate(20);
    write_json(&paths.recent_file, &recent)?;
    Ok(recent)
}

pub fn read_history(paths: &AppPaths) -> AppResult<Vec<HistoryEntry>> {
    if !paths.history_file.exists() {
        return Ok(Vec::new());
    }
    read_json(&paths.history_file)
}

pub fn add_history_entry(
    paths: &AppPaths,
    project_id: &str,
    project_name: &str,
    action: &str,
    details: Option<String>,
) -> AppResult<HistoryEntry> {
    let mut history = read_history(paths).unwrap_or_default();

    let entry = HistoryEntry {
        id: Uuid::new_v4().to_string(),
        project_id: project_id.to_string(),
        project_name: project_name.to_string(),
        action: action.to_string(),
        timestamp: Utc::now().to_rfc3339(),
        details,
    };

    history.insert(0, entry.clone());
    history.truncate(100);
    write_json(&paths.history_file, &history)?;
    Ok(entry)
}

pub fn toggle_favorite(paths: &AppPaths, id: &str) -> AppResult<Project> {
    let mut project = load_project(paths, id)?;
    project.metadata.favorite = !project.metadata.favorite;
    save_project(paths, &project)
}
