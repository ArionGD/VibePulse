# VibePulse — Step-by-Step Build & Development Guide

This document provides complete instructions for setting up, developing, building, and packaging **VibePulse** using **Tauri v2**, **Rust**, **React 18**, **TypeScript**, and **Tailwind CSS v4**.

---

## 1. Environment Setup & Prerequisites

### A. Node.js & Package Manager
- **Node.js**: v18.0.0 or higher ([nodejs.org](https://nodejs.org))
- **npm**: v9+ (bundled with Node.js)

### B. Rust Environment
- **Rust Toolchain**: Install via [rustup.rs](https://rustup.rs)
  ```bash
  rustup default stable
  rustup update
  ```

### C. OS Build Requirements (Windows)
- **Visual Studio Build Tools 2022**: Ensure **"Desktop development with C++"** workload is installed.

---

## 2. Project Initialization Commands

Run the following setup commands inside `d:\ANTI-GRAVITY\A+ PLAN\VibePulse`:

### Step 1: Install Frontend & Tauri Dependencies
```bash
npm install
```

### Core Package Manifest (`package.json`)
```json
{
  "name": "vibepulse",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "tauri": "tauri"
  },
  "dependencies": {
    "@tauri-apps/api": "^2.2.0",
    "@tauri-apps/plugin-dialog": "^2.2.0",
    "@tauri-apps/plugin-fs": "^2.2.0",
    "@tauri-apps/plugin-shell": "^2.2.0",
    "@xyflow/react": "^12.0.0",
    "clsx": "^2.1.1",
    "framer-motion": "^11.1.0",
    "lucide-react": "^0.378.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tailwind-merge": "^2.3.0",
    "zustand": "^4.5.2"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "@tauri-apps/cli": "^2.2.0",
    "@types/node": "^20.12.12",
    "@types/react": "^18.3.2",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.2.1",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.4.5",
    "vite": "^5.2.11"
  }
}
```

---

## 3. Configuration Files

### `vite.config.ts`
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 1420,
    strictPort: true,
  },
});
```

### `src-tauri/Cargo.toml`
```toml
[package]
name = "vibepulse"
version = "1.0.0"
description = "VibePulse - Visual Codebase Architecture & Dependency Mapper"
authors = ["VibePulse Team"]
edition = "2021"

[build-dependencies]
tauri-build = { version = "2.0", features = [] }

[dependencies]
tauri = { version = "2.2", features = [] }
tauri-plugin-shell = "2.2"
tauri-plugin-dialog = "2.2"
tauri-plugin-fs = "2.2"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
rayon = "1.10"
petgraph = "0.6"
tree-sitter = "0.22"
tree-sitter-typescript = "0.20"
tree-sitter-python = "0.20"
tree-sitter-rust = "0.20"
walkdir = "2.5"

[features]
default = ["custom-protocol"]
custom-protocol = ["tauri/custom-protocol"]
```

---

## 4. Running in Development Mode

Launch live dev environment with hot-reload:
```bash
npx tauri dev
```

## 5. Building Executables & Packaging

Compile standalone executable and setup installer:
```bash
npx tauri build
```

Artifact outputs:
- **Executable**: `src-tauri/target/release/vibepulse.exe`
- **Installer**: `src-tauri/target/release/bundle/nsis/VibePulse_1.0.0_x64-setup.exe`
