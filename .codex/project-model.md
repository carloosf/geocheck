# Project Model

Status labels: `CONFIRMED` is directly supported by repository files, `INFERRED` is a careful conclusion from code shape, and `UNKNOWN` was not confirmed.

## Architecture

- `CONFIRMED`: single Next.js App Router frontend with server route handlers under `src/app/api`.
  Source: `src/app`, `next.config.mjs`.
- `CONFIRMED`: route groups under `src/app/(authenticate)` contain authenticated product pages.
  Source: `src/app/(authenticate)`.
- `CONFIRMED`: BFF-style API routes call backend services through `process.env.API_URL` and inference endpoints.
  Source: `src/app/api`, `src/lib/backend/config.ts`.

## Applications & Packages

- `CONFIRMED`: one npm package named `geocheck`; no workspace or monorepo configuration found.
  Source: `package.json`, repository root listing.
- `CONFIRMED`: source code is under `src`; static public files are under `public`.
  Source: `rg --files`.

## Dependencies & Runtime

- `CONFIRMED`: Node/npm project using Next.js, React, TypeScript, Tailwind CSS, Zod, Zustand, TanStack Query, Plotly, MapLibre/react-map-gl, deck.gl, Winston, JOSE, Luxon, lodash, Open Meteo, and private UI packages.
  Source: `package.json` plus imports in `src`.
- `CONFIRMED`: path aliases are `$/*` for `src/*`, `@/*` for `src/components/*`, and `#/*` for `src/app/*`.
  Source: `tsconfig.json`.

## Infrastructure

- `CONFIRMED`: Docker multi-stage build uses `node:lts` builder, secret-mounted npmrc, `npm ci`, `npm run build`, `npm prune --production`, and `node:lts-alpine` runtime.
  Source: `Dockerfile`.
- `CONFIRMED`: Azure Pipeline YAML files extend templates from an external `Project Pipelines/project-pipelines` repository.
  Source: `.azure-pipelines/*.yaml`.
- `UNKNOWN`: actual CI/CD template contents, deployment target, branch protection, and release gates.

## Authentication & Authorization

- `CONFIRMED`: Keycloak/OIDC authorization code flow with PKCE.
  Source: `src/lib/auth/keycloak.ts`, `src/lib/auth/pkce.ts`, `src/app/api/auth/*`.
- `CONFIRMED`: access, refresh, id, OAuth state, and PKCE verifier values are stored in HTTP-only cookies through helper functions.
  Source: `src/lib/auth/cookies.ts`.
- `CONFIRMED`: production route protection and token refresh run in `src/proxy.ts`; non-production returns `NextResponse.next()`.
  Source: `src/proxy.ts`.
- `INFERRED`: authorization is token-validity oriented; no granular role/permission model was found.

## Observability & Quality

- `CONFIRMED`: Winston writes console and rotating log files under `logs`.
  Source: `src/logger/factory.ts`.
- `CONFIRMED`: Sonar is configured for `src`, TypeScript config, and `coverage/lcov.info`.
  Source: `sonar-project.properties`.
- `CONFIRMED`: Biome and ESLint scripts exist.
  Source: `package.json`, `biome.json`.

## Testing

- `CONFIRMED`: no `npm test` script and no obvious `*.test*` or `*.spec*` files were found during discovery.
  Source: `package.json`, `rg --files -g "*test*" -g "*spec*"`.

## Security Boundaries

- `CONFIRMED`: environment identifiers include `KEYCLOAK_CLIENT_ID`, `KEYCLOAK_CLIENT_SECRET`, `KEYCLOAK_ISSUER`, `APP_URL`, `API_URL`, `SECRET_WS`, `INFERENCE_BACKEND_URL`, `INFERENCE_BACKEND_BASE_URL`, `NEXT_PUBLIC_INFERENCE_ENDPOINT`, `NEXT_PUBLIC_INIT_LONGITUDE`, and `NEXT_PUBLIC_INIT_LATITUDE`.
  Source: `src/env.ts`, `rg "process\\.env|env\\." src`.
- `CONFIRMED`: `.env` is tracked by Git and is not ignored by `.gitignore`; do not read or copy its contents into agent context.
  Source: `git ls-files .env`, `.gitignore`.

## Known Constraints & Unknowns

- `CONFIRMED`: `README.md` is placeholder-style and should not override implementation facts.
- `UNKNOWN`: external backend contract, production topology, Azure template behavior, Sonar quality gate thresholds, npm private registry details, and deployment approval process.
