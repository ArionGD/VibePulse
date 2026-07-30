# VibePulse — Core Functionality & Feature Specification

## 1. Executive Functionality Overview

VibePulse automates codebase visualization and structural audits so developers can maintain full architectural control while writing code at AI speed.

---

## 2. Core Functional Modules

### A. Dynamic Component & Import Tree Map
- **Automatic Module Hierarchy**: Automatically groups files by folders, features, or architectural layers (e.g. `components`, `hooks`, `services`, `controllers`).
- **Dependency Flow Tracing**: Clicking any node highlights all direct dependencies (imports) and dependents (imported-by) with glowing directional arrows.
- **Circular Import Detection**: Tarjan strongly connected components algorithm scans directed edges to flag circular dependency loops (e.g., `A → B → C → A`).

### B. API Route Discovery Map
- **Route Auto-Discovery**: Tree-sitter scans decorators, router declarations, and handler functions across popular frameworks:
  - **JS/TS**: Express (`app.get`), Next.js App Router (`route.ts`), Fastify, NestJS
  - **Python**: FastAPI (`@app.get`), Flask (`@app.route`), Django
  - **Rust**: Axum (`.route()`), Actix Web
  - **Go**: Gin, Chi, standard `http.HandleFunc`
- **Parameter & Method Directory**: Extracts HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), endpoint paths (`/api/v1/users/:id`), and parameters into a searchable directory.

### C. Dead Code & Orphan Detector
- **Orphan File Detection**: Identifies source files that are never imported anywhere in the project tree and are not standard framework entry points.
- **Unused Export Inspector**: Scans exported functions, types, interfaces, and variables to highlight symbols with zero internal references.
- **1-Click Refactor Guidance**: Provides file paths and line numbers so developers can prune dead code leftover from AI prompt experiments.

### D. Prompt Context Injector (For LLM & Vibe Coding)
- **Compact Architectural Context**: Formats sub-graph structures into light text schemas for LLMs (Claude, ChatGPT, Gemini, Antigravity).
- **Format Options**:
  - **ASCII Tree**: Lightweight text hierarchy ideal for quick prompt insertion.
  - **Mermaid.js Diagram**: Standard diagram code for GitHub Markdown and Notion.
  - **JSON Schema**: Detailed graph payload for automated agentic workflows.

### E. Diagram & Documentation Exporter
- **1-Click Export**:
  - **High-Res PNG**: Scaled graphic for presentations & slide decks.
  - **Vector SVG**: Scalable image for technical documentation.
  - **Mermaid Markdown**: Ready to paste into GitHub `README.md` or Architecture Decision Records (ADRs).
