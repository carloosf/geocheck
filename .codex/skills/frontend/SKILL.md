---
name: "frontend"
description: "Use for changes to Next.js routes, React components, Tailwind styling, hooks, stores, and client-side data flows in this repository."
---

# Frontend Skill

## When to Use

Use this skill for UI work, route/page changes, component behavior, Tailwind styling, React state, hooks, and client-side data fetching.

## Context to Read

1. `AGENTS.md`
2. `.codex/project-model.md`
3. `.codex/rules/core.md`
4. Relevant route under `src/app`
5. Relevant component, hook, store, or interface under `src/components`, `src/hooks`, `src/stores`, or `src/interfaces`

## Project Patterns

- App Router pages and layouts live in `src/app`.
- Authenticated product routes live in `src/app/(authenticate)`.
- Shared components live in `src/components`.
- Tailwind class collections often live in nearby `tw.ts` files.
- Client data fetching commonly uses TanStack Query hooks.
- Shared client state uses Zustand stores.
- Use `$/*`, `@/*`, and `#/*` aliases as configured in `tsconfig.json`.

## How to Work

Start from the route or component the user mentioned, then follow imports to the smallest necessary scope. Preserve Portuguese route names and UI domain language. Prefer existing UI components and local styling patterns before adding new abstractions.

## Validation

Run focused checks when possible:

```text
npm run biome
npm run lint
npm run build
```

For visual changes, also inspect responsive behavior manually or with a browser tool when available.

## Limitations

This skill does not grant permission to install dependencies, change environment values, or deploy.
