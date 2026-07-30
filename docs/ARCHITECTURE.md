# VibePulse Architecture & Technical Specification

## 1. Executive Architecture

```
                    ┌────────────────────────────────────────────────────────┐
                    │                   VibePulse App Shell                  │
                    │               (Custom Glass TitleBar & UI)             │
                    └───────────────────────────┬────────────────────────────┘
                                                │
                 ┌──────────────────────────────┴──────────────────────────────┐
                 ▼                                                             ▼
┌────────────────────────────────────────┐                   ┌────────────────────────────────────────┐
│        Rust Engine (src-tauri/)        │                   │       React Frontend (src/)            │
├────────────────────────────────────────┤                   ├────────────────────────────────────────┤
│ • Native File Walker & Rayon Pool      │   Tauri v2 IPC    │ • Interactive Node Graph Canvas (XY)   │
│ • Tree-sitter Multi-Language Parser    │ <===============> │ • API Route Directory & Detail Modal   │
│ • Petgraph Directed Dependency Graph   │  Async Commands   │ • Dead Code Inspector & Refactor Center│
│ • Circular Import Detection Engine     │    & Events       │ • 1-Click Prompt Context Generator     │
│ • Mermaid / SVG Diagram Serializer     │                   │ • Zustand State Store & Glass Theme    │
└────────────────────────────────────────┘                   └────────────────────────────────────────┘
```

---

## 2. Core Architectural Principles

1. **Zero-Latency AST Parsing**: 
   Tree-sitter native C/Rust bindings parse Abstract Syntax Trees (ASTs) incrementally in parallel threads. Source files are read directly from disk into memory without blocking the webview thread.

2. **In-Memory Directed Graph Indexer**:
   VibePulse builds an in-memory graph representation using Rust's `petgraph` library:
   - **Nodes**: Source files, exported functions, UI components, API endpoints, database queries.
   - **Edges**: `Imports`, `Exports`, `Renders`, `Calls`, `Fetches`.

3. **Aster MD Cosmic Glass Aesthetic**:
   Frameless native Tauri v2 window shell with backdrop blur (`backdrop-blur-xl`), deep void backgrounds (`#070a12`), glowing cyan and violet accent highlights, and surgical typography (Inter + JetBrains Mono).

4. **100% Offline & Private**:
   All AST indexing, circular dependency checking, and diagram rendering happen 100% locally. Zero telemetry, zero external cloud dependencies.

---

## 3. Rust Backend Pipeline (`src-tauri/`)

### A. Threading & Traversal
- Uses `rayon` work-stealing thread pools to walk project file trees in parallel.
- Skips ignored directories (`node_modules`, `.git`, `dist`, `target`, `build`, `.next`) during initial scanning to maintain sub-second response times.

### B. Tree-sitter AST Extraction
For each discovered source file:
- **TypeScript / JavaScript**: Parses `ImportDeclaration`, `ExportNamedDeclaration`, `JSXElement`, and route handlers (`app.get`, `router.post`).
- **Python**: Parses `Import`, `ImportFrom`, `FunctionDef`, and decorators (`@app.route`, `@router.get`).
- **Rust**: Parses `use` statements, `pub fn`, `struct`, and `axum`/`actix` web macros.

### C. Graph Analysis Engine
- **Circular Dependency Detection**: Runs Tarjan's strongly connected components algorithm on the graph to spot dependency loops instantly.
- **Dead Code Detection**: Calculates in-degree count for all exported symbols. If `in_degree == 0` and the file is not an entry point (e.g. `main.tsx`, `index.js`), it is flagged as an orphan.

---

## 4. Frontend Canvas & IPC Bridge (`src/`)

- **Tauri IPC Events**: 
  - `scan:start` → Emitted when user drops a folder.
  - `scan:progress` → Emitted per batch of processed files (live node insertion).
  - `scan:complete` → Returns full graph payload to React Zustand store.
- **Graph Renderer**:
  - Renders graph nodes using GPU-accelerated canvas/SVG layers.
  - Interactive features: Smooth pan & zoom, node search filter, dependency highlight tracing on node hover, sub-tree isolation mode.
