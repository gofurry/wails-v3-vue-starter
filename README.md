# Wails Vue Starter

A Wails v3 starter with Go, Vue 3, TypeScript, Pinia, vue-i18n, axios, and LESS.

## Development

```bash
wails3 dev
```

The frontend dev server uses port `9245` by default.

## Build

```bash
wails3 build
```

The native executable is generated under `bin/`.

## Project Structure

- `main.go`: Thin application entrypoint and frontend asset embedding.
- `internal/app`: Wails application setup and window options.
- `internal/config`: Application metadata shared by Go services.
- `internal/services`: Wails service registration.
- `frontend`: Vue 3 application source.
- `frontend/bindings`: Generated Wails TypeScript bindings. Do not edit manually.

## Backend Services

Add backend APIs as Wails services under `internal/services`.

After adding or changing exported service methods, run:

```bash
wails3 generate bindings -clean=true -ts
```

or run `wails3 dev` / `wails3 build`, which also regenerates bindings during the normal Wails workflow.
