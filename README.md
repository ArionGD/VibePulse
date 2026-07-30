# VibePulse (AST Pulse) — Visual Codebase Architecture & Dependency Mapper

> **Powered by Tauri v2, Rust Tree-sitter & Cosmic Dark Glassmorphism (Aster MD Aesthetic)**

VibePulse is a lightning-fast, native desktop application designed for developers and **vibe coders** building software with AI. It parses source code syntax trees in real-time to generate interactive visual maps of component hierarchies, import dependencies, API endpoints, dead code, and circular import warnings.

---

## 🌟 Core Pillars

1. **⚡ Sub-Millisecond AST Parsing**: Native Rust engine powered by **Tree-sitter** parsers (JS/TS, Python, Rust, Go) analyzes 100,000+ lines of source code in milliseconds without lagging the UI thread.
2. **🕸️ Component & Import Tree Visualizer**: Dynamic, interactive canvas highlighting module relationships, parent-child component trees, and red-alert circular dependency warnings.
3. **🗺️ Auto-Discovered API Route Map**: Auto-detects REST & GraphQL routes (`/api/v1/users`), request parameters, middleware chains, and connected database queries.
4. **🧹 Dead Code & Orphan Detector**: Instantly flags unused exports, unreferenced utility files, and legacy functions left behind during rapid AI prompting sessions.
5. **🎯 Prompt Context Injector**: 1-click export of compact ASCII subtrees and Mermaid.js diagrams directly into your clipboard to feed precise architectural context into LLMs.
6. **🎨 Cosmic Dark Glassmorphism UI**: Built with the **Aster MD Design Language** featuring Mica/Acrylic translucency, neon glow accents, and surgical typography (Inter & JetBrains Mono).

---

## 🛠️ Tech Stack

- **Native Core**: Tauri v2 + Rust 2021 + Rayon work-stealing thread pool + Petgraph directed graph engine
- **AST Parsing Engine**: `tree-sitter`, `tree-sitter-typescript`, `tree-sitter-python`, `tree-sitter-rust`
- **Frontend App**: React 18 + Vite 5 + TypeScript + Tailwind CSS v4
- **Interactive Graph Canvas**: XYFlow / D3.js + Framer Motion
- **Icons & Styling**: Lucide Icons + Custom Glassmorphism CSS design system

---

## 📁 Repository Structure & Documentation

```
VibePulse/
├── docs/
│   ├── ARCHITECTURE.md      # Technical specs: Rust AST pipeline, Tauri IPC, Graph Indexer
│   ├── BUILD_GUIDE.md       # Step-by-step developer build, setup, and packaging guide
│   ├── FUNCTIONALITY.md     # In-depth functional specs & feature breakdowns
│   └── UI_DESIGN_GUIDE.md   # Aster MD design system tokens, layout specs, and CSS guide
├── src/                     # React Frontend source code
│   ├── components/          # TitleBar, VisualizerCanvas, Sidebar, Inspector, PromptExporter
│   ├── styles/              # Cosmic glass globals.css with Tailwind v4
│   ├── App.tsx              # Main UI layout shell
│   └── main.tsx             # App entry point
├── src-tauri/               # Native Rust backend
│   ├── src/                 # Rust main logic & AST parser handlers
│   ├── Cargo.toml           # Rust dependencies & Tree-sitter setup
│   └── tauri.conf.json      # Tauri v2 app configuration
├── package.json             # Frontend dependencies
├── vite.config.ts           # Vite bundler & path aliases
└── README.md                # Master project documentation
```

---

## 🚀 Quick Start (Development)

### Prerequisites
- **Node.js**: v18+
- **Rust**: Stable toolchain (`rustup default stable`)
- **C++ Build Tools**: Visual Studio Build Tools 2022 (Desktop C++)

### Commands
```bash
# 1. Install dependencies
npm install

# 2. Start native development environment
npx tauri dev

# 3. Build production executable (.exe / setup installer)
npx tauri build
```

---

*VibePulse — Keep architectural clarity at the speed of AI prompting.*
