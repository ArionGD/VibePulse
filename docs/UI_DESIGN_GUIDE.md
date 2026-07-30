# VibePulse — UI & Visual Design System Guide (ASTER MD Aesthetic)

This guide documents the design system, color tokens, component layout, and aesthetic rules for **VibePulse**, inspired by the **Cosmic Dark Glassmorphism** aesthetic of **Aster MD**.

---

## 1. Aesthetic Vision & Design Tokens

VibePulse is designed to look like a high-tech radar interface for code:

- **Deep Void Background**: Dark space slate (`#070a12`) layered under semi-transparent mica card panels.
- **Glassmorphism**: Translucent panels (`rgba(15, 23, 42, 0.65)`) with high-blur backdrop filters (`backdrop-blur-xl`) and subtle border lines (`rgba(255, 255, 255, 0.08)`).
- **Glowing Neon Highlights**:
  - **Cyan `#06b6d4`**: Components, Active selections, Normal file nodes
  - **Electric Violet `#8b5cf6`**: API Endpoints, Routes, Controllers
  - **Emerald `#10b981`**: Verified exports, Entry points, Healthy dependencies
  - **Amber `#f59e0b`**: Unused exports, Warning nodes
  - **Rose `#f43f5e`**: Circular dependency warnings, Orphaned dead files

---

## 2. Tailwind CSS v4 Configuration (`src/styles/globals.css`)

```css
@import "tailwindcss";

@layer base {
  :root {
    --bg-void: #070a12;
    --bg-panel: rgba(15, 23, 42, 0.65);
    --bg-panel-hover: rgba(30, 41, 59, 0.75);
    --border-glass: rgba(255, 255, 255, 0.08);
    --border-glass-bright: rgba(255, 255, 255, 0.18);
    
    --accent-cyan: #06b6d4;
    --accent-violet: #8b5cf6;
    --accent-emerald: #10b981;
    --accent-amber: #f59e0b;
    --accent-rose: #f43f5e;
  }

  body {
    background-color: var(--bg-void);
    color: #f8fafc;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    user-select: none;
    overflow: hidden;
  }

  .font-mono {
    font-family: 'JetBrains Mono', monospace;
  }

  /* Cosmic Glass Panel */
  .glass-panel {
    background: var(--bg-panel);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--border-glass);
    border-radius: 12px;
  }

  .glass-panel-hover:hover {
    background: var(--bg-panel-hover);
    border-color: var(--border-glass-bright);
  }

  /* Glowing Accent Borders */
  .glow-cyan {
    box-shadow: 0 0 15px rgba(6, 182, 212, 0.25);
  }

  .glow-violet {
    box-shadow: 0 0 15px rgba(139, 92, 246, 0.25);
  }

  .glow-rose {
    box-shadow: 0 0 15px rgba(244, 63, 94, 0.35);
  }
}
```

---

## 3. UI Layout Wireframe

```
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ ⚡ VibePulse | D:\Projects\MyReactApp                          [─]  [□]  [✕] (TitleBar)   │
├───────────────┬───────────────────────────────────────────────────────────┬───────────────┤
│ (Left Sidebar)│ (Main Architectural Canvas Workspace)                     │ (Right Panel) │
│               │ ┌───────────────────────────────────────────────────────┐ │ 🔍 Inspector  │
│ 📁 Modules    │ │ [View: Graph | API Routes | Dead Code | Exporter]     │ │               │
│ 🌐 API Routes │ └───────────────────────────────────────────────────────┘ │ File:         │
│ ⚠️ Warnings(2)│ ┌───────────────────────────────────────────────────────┐ │ App.tsx       │
│ 🧹 Dead Code  │ │                                                       │ │               │
│               │ │         Interactive Node & Edge Canvas Map            │ │ Imports: 12   │
│ 🎯 Prompt Mode│ │         (Components, Imports, API Endpoints)          │ │ Exports: 3    │
│  [Copy ASCII] │ │                                                       │ │               │
│  [Copy Mermaid│ │                                                       │ │ Status:       │
│               │ └───────────────────────────────────────────────────────┘ │ 🟢 Healthy    │
│ ⚙️ Settings   │ ┌───────────────────────────────────────────────────────┐ │               │
│               │ │ 🔍 Filter: *.tsx | /api/*        Live Search Node...  │ │ [Copy Context]│
├───────────────┴─────────────────────────────────────────────────────────┴───────────────┤
│ 🟢 Parsed 248 files in 42ms | Nodes: 312 | Edges: 580 | Circular Loops: 0    (Status Bar)│
└───────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Key UI Components & Interactions

1. **TitleBar (`src/components/TitleBar.tsx`)**:
   - Custom frameless title bar with app icon pulse and drag regions.
   - Project folder breadcrumb selector with recent folder dropdown.

2. **Graph Canvas (`src/components/GraphCanvas.tsx`)**:
   - Interactive zoom & pan controls.
   - Node hover: Traces upstream & downstream edges with glowing neon trails.
   - Node click: Opens Inspector Panel on the right side.

3. **Prompt Context Panel (`src/components/PromptExporter.tsx`)**:
   - One-click copy options for LLMs:
     - **Copy ASCII Dependency Tree**
     - **Copy Mermaid.js Graph Code**
     - **Copy Compact JSON Architecture Schema**

4. **Circular Warning & Dead Code Banner (`src/components/WarningBanner.tsx`)**:
   - Pulses rose red when circular imports are discovered. Clicking opens isolated sub-graph view for fast debugging.
