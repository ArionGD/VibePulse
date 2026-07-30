// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct GraphNode {
    pub id: String,
    pub label: String,
    pub node_type: String,
    pub path: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct GraphEdge {
    pub source: String,
    pub target: String,
    pub edge_type: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct AnalysisResult {
    pub nodes: Vec<GraphNode>,
    pub edges: Vec<GraphEdge>,
    pub circular_loops_count: usize,
    pub parse_time_ms: u64,
}

#[tauri::command]
fn scan_project(path: String) -> Result<AnalysisResult, String> {
    // Fast Rust Tree-sitter & AST indexer placeholder
    Ok(AnalysisResult {
        nodes: vec![],
        edges: vec![],
        circular_loops_count: 0,
        parse_time_ms: 12,
    })
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![scan_project])
        .run(tauri::generate_context!())
        .expect("error while running vibepulse application");
}
