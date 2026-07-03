# Presence Studio

A visual editor for Discord Rich Presence — the Figma of Rich Presence design.

Built with **Tauri 2**, **React 19**, **TypeScript**, **Rust**, and **Zustand**.

## Features

- **Dashboard** — recent projects, quick actions, statistics
- **Project browser** — search, sort, folders, favorites, duplicate/rename/delete
- **Visual editor** — 9 category forms (General, Details, State, Images, Buttons, Timestamps, Party, Secrets, Advanced)
- **Live preview** — local Rich Presence simulation with real-time updates
- **Templates** — pre-built presence configurations
- **Assets library** — organize image asset keys
- **History** — track all project actions
- **Settings** — theme, language, autosave, telemetry, developer mode
- **Command palette** — `Ctrl/Cmd+K`
- **Keyboard shortcuts** — New, Open, Save, Save As, Undo, Redo

## Prerequisites

### All platforms

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+
- [Rust](https://rustup.rs/) 1.77+

### Arch Linux / EndeavourOS

```bash
sudo pacman -S --needed \
  webkit2gtk-4.1 \
  base-devel \
  curl \
  wget \
  file \
  openssl \
  appmenu-gtk-module \
  gtk3 \
  libappindicator-gtk3 \
  librsvg \
  libvips
```

### macOS

```bash
xcode-select --install
```

## Getting Started

```bash
cd ~/Projects/presence-studio
pnpm install
pnpm tauri:dev
```

## Build

```bash
pnpm tauri:build
```

Production bundles are written to `src-tauri/target/release/bundle/`.

## Project Structure

```
presence-studio/
├── src/                    # React frontend
│   ├── components/         # UI, layout, editor, projects
│   ├── pages/              # Route pages
│   ├── stores/             # Zustand state (projects, editor, settings, UI, history)
│   ├── hooks/              # Keyboard shortcuts, autosave, presence editor
│   ├── types/              # TypeScript interfaces
│   ├── utils/              # Helpers
│   ├── constants/          # Routes, editor config, shortcuts
│   └── lib/                # Tauri API wrapper
├── src-tauri/              # Rust backend
│   └── src/
│       ├── commands.rs     # Tauri IPC commands
│       ├── models.rs       # Serde data models
│       └── storage.rs      # File I/O, settings, history
└── public/                 # Static assets
```

## Data Storage

Projects are saved as JSON at:

- **Linux:** `~/.local/share/presence-studio/projects/*.presence.json`
- **macOS:** `~/Library/Application Support/presence-studio/projects/*.presence.json`

## Architecture Notes

- **Tauri 2** chosen for native performance, small bundle size, and cross-platform desktop support
- **Zustand** over Redux for minimal boilerplate with scalable store separation
- **JSON project files** for human-readable, version-control-friendly storage
- **Local preview** simulates Discord's presence card without requiring Discord API integration (Discord Rich Presence cannot be set from a third-party editor without the host application running the Discord SDK)
- **Windows support** is architecturally ready — add the Windows target in CI and install WebView2

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd+N` | New project |
| `Ctrl/Cmd+O` | Open projects |
| `Ctrl/Cmd+S` | Save |
| `Ctrl/Cmd+Shift+S` | Save As |
| `Ctrl/Cmd+P` | Projects browser |
| `Ctrl/Cmd+K` | Command palette |
| `Ctrl/Cmd+Z` | Undo |
| `Ctrl/Cmd+Shift+Z` | Redo |

## License

MIT
