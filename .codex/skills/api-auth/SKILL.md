---
name: "api-auth"
description: "Use for API route handlers, backend proxy calls, Keycloak/OIDC authentication, cookies, token verification, and environment boundary changes."
---

# API & Auth Skill

## When to Use

Use this skill for `src/app/api`, `src/lib/auth`, `src/lib/backend`, `src/proxy.ts`, environment validation, login/logout/callback behavior, token refresh, and server-side backend calls.

## Context to Read

1. `.codex/policies/security-and-tools.md`
2. `.codex/project-model.md`
3. `src/env.ts`
4. The relevant file in `src/app/api`, `src/lib/auth`, `src/lib/backend`, or `src/proxy.ts`
5. Related response interfaces under `src/interfaces/responses`

## Project Patterns

- Keycloak/OIDC uses authorization code flow with PKCE.
- Cookies are managed through `src/lib/auth/cookies.ts`.
- Token verification uses JOSE/JWKS in `src/lib/auth/token.ts`.
- Production route protection and refresh logic live in `src/proxy.ts`.
- BFF/API routes call external services through `process.env.API_URL` or inference backend helpers.

## Security Rules

Never read or expose secret values. Document variable names only. Treat `.env` as sensitive even though it is tracked. Any change to auth, cookies, proxy behavior, env validation, or external backend URL handling requires careful diff review and explicit validation notes.

## Validation

Run:

```text
npm run biome
npm run lint
npm run build
```

When auth behavior changes, inspect login, callback, logout, refresh, and unauthorized paths.

## Limitations

This skill does not authorize production access, identity-provider changes, secret rotation, or CI/CD variable changes.
