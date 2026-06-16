# Wails Vue Starter

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Wails](https://img.shields.io/badge/Wails-v3%20alpha-f97316)
![Go](https://img.shields.io/badge/Go-1.26-00ADD8?logo=go&logoColor=white)
![Vue](https://img.shields.io/badge/Vue-3-42b883)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6)

English | [简体中文](docs/zh/README.md)

A clean Wails v3 starter for building desktop applications with Go and Vue 3. It provides a practical project layout, a polished frameless shell, theme switching, i18n, local frontend storage, and a small axios request layer without locking you into a UI component library.

## Preview

| Desktop Light | Desktop Dark |
| --- | --- |
| <img src="docs/images/desktop-light.png" alt="Desktop light preview" width="390"> | <img src="docs/images/desktop-dark.png" alt="Desktop dark preview" width="390"> |

| Mobile Light | Mobile Dark |
| --- | --- |
| <img src="docs/images/mobile-light.png" alt="Mobile light preview" width="235"> | <img src="docs/images/mobile-dark.png" alt="Mobile dark preview" width="235"> |

## Features

- Wails v3 alpha desktop starter with a small Go application layer.
- Vue 3 + TypeScript frontend organized by app, router, stores, services, styles, layouts, pages, and components.
- Frameless desktop shell with custom window controls and draggable header area.
- Light and dark themes backed by CSS variables and LESS.
- Bilingual setup with `vue-i18n` and persisted language preference.
- Pinia app store with persisted theme, locale, and example token state.
- Replaceable storage driver using a localStorage-style implementation by default.
- Minimal axios wrapper with request helpers, token injection, timeout, and error normalization.
- Responsive shell with desktop navigation and mobile bottom tab navigation.

## Tech Stack

| Area | Dependency / Tool | Purpose |
| --- | --- | --- |
| Desktop runtime | Wails v3 alpha | Go-powered desktop application shell |
| Backend | Go | Application bootstrapping and Wails services |
| Frontend framework | Vue 3 | UI composition |
| Language | TypeScript | Typed frontend development |
| Build tool | Vite | Frontend dev server and production build |
| State | Pinia | Application state and persistence entrypoint |
| Routing | vue-router | Page navigation |
| Internationalization | vue-i18n | Chinese and English messages |
| HTTP | axios | Optional request client wrapper |
| Styling | LESS + CSS variables | Themes and global styles |
| Task runner | Wails task wrapper | Optional shortcuts through `wails3 task` |

## Requirements

- Go installed.
- Node.js and npm installed.
- Wails v3 alpha CLI available as `wails3`.
- Wails task shortcuts are available through `wails3 task`.

## Quick Start

Install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

Run the app in development mode:

```bash
wails3 dev -config ./build/config.yml -port 9245
```

You can also use the Wails task shortcut:

```bash
wails3 task dev
```

The frontend dev server uses port `9245` by default.

## Build

Create a production build for the current platform:

```bash
wails3 build
```

You can also use the Wails task shortcut:

```bash
wails3 task build
```

The native executable is generated under `bin/`.

## Project Structure

```text
.
├── build/                  # Wails build assets and platform packaging files
├── docs/
│   ├── images/             # README preview images
│   └── zh/README.md        # Chinese README
├── frontend/
│   ├── src/app/            # Vue application setup and runtime initialization
│   ├── src/assets/         # Images and SVG assets
│   ├── src/components/     # Shared Vue components
│   ├── src/i18n/           # vue-i18n setup and locale messages
│   ├── src/layouts/        # Global application shell
│   ├── src/pages/          # Route pages
│   ├── src/router/         # vue-router setup
│   ├── src/services/       # HTTP and storage services
│   ├── src/stores/         # Pinia stores
│   ├── src/styles/         # LESS tokens, base styles, and theme variables
│   └── src/types/          # Shared frontend types
├── internal/
│   ├── app/                # Wails application and window configuration
│   ├── config/             # Shared application metadata
│   └── services/           # Wails service registration and service packages
├── main.go                 # Application entrypoint and frontend asset embedding
└── Taskfile.yml            # Common development and build tasks
```

## Frontend Notes

The frontend keeps infrastructure pieces intentionally small:

- `src/services/http` exports `httpClient`, `request`, and `normalizeHttpError`.
- `src/services/storage` exposes a `StorageDriver` interface and default local storage driver.
- `src/stores/app.ts` persists theme, locale, and token-like state through the storage layer.
- `src/styles/tokens.less` and `src/styles/base.less` define the global theme system.

## Backend Notes

Add Go APIs under `internal/services`. After adding or changing exported service methods, regenerate Wails bindings:

```bash
wails3 generate bindings -clean=true -ts
```

`wails3 dev` and `wails3 build` also regenerate bindings during the normal Wails workflow.

## App Icon

The base icon lives at `build/appicon.png`. Platform icons are generated from it:

```bash
cd build
wails3 generate icons -input appicon.png -macfilename darwin/icons.icns -windowsfilename windows/icon.ico -iconcomposerinput appicon.icon -macassetdir darwin
```

## Project Status

This repository is a starter template. The public API and project layout may still change before a stable release.

## License

Released under the [MIT License](LICENSE).
