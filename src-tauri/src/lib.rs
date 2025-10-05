use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct User {
    id: u32,
    name: String,
}

#[tauri::command]
fn my_command() -> String {
    "Hello from Rust!".into()
}

#[tauri::command]
fn get_user() -> User {
    User {
        id: 1,
        name: "John Doe".to_string(),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![my_command, get_user])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
