# Decision 0001: Keep Auth and Backend Boundaries Server-Side

## Context

The repository uses Next.js App Router route handlers under `src/app/api`, Keycloak/OIDC helper modules under `src/lib/auth`, cookie helpers, token verification, and `src/proxy.ts` for production route protection.

## Decision

Preserve the server-side BFF/auth boundary. Auth flows, token exchange, token refresh, cookie handling, backend base URL selection, and backend service calls should remain in server-controlled modules unless an architectural review approves a change.

## Reason

This keeps client components away from client secrets and backend service credentials. It also centralizes HTTP-only cookie behavior, token validation, and backend error normalization.

## Consequences

- Client components should call local `/api/*` routes when secrets or protected backend access are involved.
- Changes to `src/env.ts`, `src/lib/auth`, `src/lib/backend`, `src/proxy.ts`, and `src/app/api/auth/*` require heightened review.
- Local development may differ from production because `src/proxy.ts` bypasses auth checks outside production.

## Do Not Change Without Review

Do not move `KEYCLOAK_CLIENT_SECRET`, refresh tokens, backend private URLs, or secret websocket endpoints into client-exposed code. Do not bypass HTTP-only cookie handling for convenience.
