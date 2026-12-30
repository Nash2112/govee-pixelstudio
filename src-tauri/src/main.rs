#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri_plugin_dialog::DialogExt;

#[tauri::command]
async fn save_export(app: tauri::AppHandle, filename: String, data: Vec<u8>) -> Result<bool, String> {
    // Limit write access to explicitly user-selected paths. No arbitrary path comes from JS.
    if data.len() > 25 * 1024 * 1024 {
        return Err("Die Datei ist größer als 25 MB.".into());
    }
    let suggested = std::path::Path::new(&filename)
        .file_name()
        .and_then(|p| p.to_str())
        .filter(|s| !s.is_empty())
        .unwrap_or("Govee_Export");
    let chosen = app.dialog().file().set_file_name(suggested).blocking_save_file();
    match chosen {
        Some(file) => {
            let path = file.into_path().map_err(|e| e.to_string())?;
            std::fs::write(path, data).map_err(|e| e.to_string())?;
            Ok(true)
        }
        None => Ok(false)
    }
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![save_export])
        .run(tauri::generate_context!())
        .expect("Pixelstudio konnte nicht gestartet werden");
}
