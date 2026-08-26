# Secrets & Environment Pitfalls

## Tracked `.env`

Discovery confirmed that `.env` is tracked by Git and is not ignored by `.gitignore`. Treat it as sensitive. Do not read, summarize, copy, or include its values in agent context unless the user explicitly requests a secret-handling task and runtime policy permits it.

## Public vs Private Variables

Variables prefixed with `NEXT_PUBLIC_` may be exposed to client bundles. Variables without that prefix, such as `KEYCLOAK_CLIENT_SECRET`, `API_URL`, `SECRET_WS`, `INFERENCE_BACKEND_URL`, and `INFERENCE_BACKEND_BASE_URL`, should remain server-side unless the code proves otherwise and the change is reviewed.

## Auth Differences by Environment

`src/proxy.ts` skips protection outside production. Do not assume local behavior proves production auth behavior. When touching auth, inspect both route handlers and proxy behavior.

## Docker npm Credentials

The Docker build uses an npmrc secret mount. Do not replace this with a committed `.npmrc` or inline registry token.

## Documentation Rule

Document variable names, ownership, and expected presence, never secret values.
