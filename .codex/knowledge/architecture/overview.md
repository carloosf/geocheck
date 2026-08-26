# Architecture Overview

This frontend is a single Next.js App Router application.

## Main Layers

- `src/app`: routes, layouts, global CSS, and API route handlers.
- `src/app/(authenticate)`: authenticated application pages.
- `src/app/api`: server-side BFF routes for auth, backend resources, inference, runtime artifacts, logging, and configuration.
- `src/components`: UI and visualization components.
- `src/hooks`: React hooks for fetching, synchronization, debouncing, video, and domain workflows.
- `src/stores`: Zustand state containers.
- `src/lib`: backend, auth, video, and runtime helper modules.
- `src/interfaces`: TypeScript interfaces for stores, plotters, logs, and API responses.

## Key Boundaries

Authentication and token refresh are server-side concerns implemented in API routes, `src/lib/auth`, and `src/proxy.ts`. Backend service calls are routed through API handlers rather than direct client access where the repository currently follows that pattern.

Visualization is a first-class domain concern. Plotly, MapLibre/react-map-gl, and deck.gl are confirmed dependencies and should be preferred over new chart/map libraries.

## Sources

- `src/app`
- `src/app/api`
- `src/lib/auth`
- `src/lib/backend`
- `package.json`
- `tsconfig.json`
