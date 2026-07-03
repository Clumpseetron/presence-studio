mod commands;
mod models;
mod storage;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            commands::create_project_cmd,
            commands::save_project_cmd,
            commands::save_project_as_cmd,
            commands::load_project_cmd,
            commands::load_project_from_path_cmd,
            commands::delete_project_cmd,
            commands::rename_project_cmd,
            commands::duplicate_project_cmd,
            commands::list_projects_cmd,
            commands::read_settings_cmd,
            commands::write_settings_cmd,
            commands::create_project_directories_cmd,
            commands::get_data_directory_cmd,
            commands::read_recent_cmd,
            commands::read_history_cmd,
            commands::toggle_favorite_cmd,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Presence Studio");
}
