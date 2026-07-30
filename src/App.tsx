import React from 'react';
import { Activity, Network, FileCode, Route, Sparkles, AlertTriangle, ShieldCheck, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="flex flex-col h-screen w-screen bg-[#070a12] text-slate-100 font-sans select-none overflow-hidden">
      {/* TitleBar */}
      <header className="h-10 bg-slate-950/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4" data-tauri-drag-region>
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center glow-cyan">
            <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
          </div>
          <span className="font-semibold text-xs tracking-wider uppercase text-cyan-300">VibePulse</span>
          <span className="text-slate-600 text-xs">|</span>
          <span className="text-xs text-slate-400 font-mono">AST Architecture & Dependency Radar</span>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Rust Engine Online
          </span>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-64 glass-panel border-y-0 border-l-0 rounded-none p-4 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <h2 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-3">Navigation</h2>
              <nav className="space-y-1">
                <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-sm font-medium">
                  <Network className="w-4 h-4 text-cyan-400" />
                  <span>Component Tree</span>
                </button>
                <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-slate-200 text-sm font-medium transition-colors">
                  <Route className="w-4 h-4 text-violet-400" />
                  <span>API Route Map</span>
                </button>
                <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-slate-200 text-sm font-medium transition-colors">
                  <FileCode className="w-4 h-4 text-amber-400" />
                  <span>Dead Code Detector</span>
                </button>
              </nav>
            </div>

            <div>
              <h2 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-3">Vibe Prompt Tools</h2>
              <div className="glass-panel p-3 space-y-2">
                <p className="text-xs text-slate-400">Export subtree context directly to clipboard for AI prompts.</p>
                <button className="w-full py-1.5 rounded bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/30 text-violet-300 text-xs font-mono flex items-center justify-center space-x-2 transition-all">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Copy Prompt Context</span>
                </button>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-500 font-mono">
            Powered by Tree-sitter + Tauri v2
          </div>
        </aside>

        {/* Canvas Area */}
        <main className="flex-1 flex flex-col p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                Architecture Radar Canvas
              </h1>
              <p className="text-xs text-slate-400">Drop your project folder to visualize real-time AST dependency graph.</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded border border-rose-500/30 bg-rose-500/10 text-rose-400 text-xs font-mono flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> 0 Circular Loops
              </span>
            </div>
          </div>

          {/* Placeholder Canvas View */}
          <div className="flex-1 glass-panel border-dashed border-white/15 flex flex-col items-center justify-center text-center p-8 relative overflow-hidden">
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-4 glow-cyan">
              <Terminal className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-base font-semibold text-slate-200 mb-1">Drag & Drop Project Folder Here</h3>
            <p className="text-xs text-slate-400 max-w-sm mb-4">
              Parses React, Rust, Python, Go, or Node.js syntax trees in milliseconds using Rust & Tree-sitter.
            </p>
            <button className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors">
              Open Local Project Folder
            </button>
          </div>
        </main>
      </div>

      {/* Status Bar */}
      <footer className="h-7 bg-slate-950/90 border-t border-white/10 px-4 flex items-center justify-between text-xs font-mono text-slate-400">
        <span>Status: Ready</span>
        <span>AST Nodes: 0 | Edges: 0 | Memory: 12MB</span>
      </footer>
    </div>
  );
}
