# Source Layout Conventions

## Routes

Use Next.js App Router conventions under `src/app`. Authenticated pages currently use Portuguese route names and kebab-case segments under `src/app/(authenticate)`.

## Components

Shared UI and domain components live in `src/components`. Many component folders expose `index.tsx` and keep Tailwind class strings in nearby `tw.ts` files. Follow this local pattern for related additions.

## Data and State

- TanStack Query hooks live in `src/hooks` and call local `/api/*` endpoints.
- Zustand stores live in `src/stores`.
- Response contracts live in `src/interfaces/responses`.
- Zod is present for environment validation and can be used where runtime validation is appropriate.

## Imports

Prefer configured aliases:

- `$/*` for `src/*`
- `@/*` for `src/components/*`
- `#/*` for `src/app/*`

Avoid deep relative imports when an alias makes ownership clearer.

## Styling

Tailwind CSS 4 is configured through `src/app/global.css` and `postcss.config.mjs`. Reuse existing theme tokens and component class maps before introducing new styling patterns.
