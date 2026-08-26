---
name: "ci-container"
description: "Use for Dockerfile, Azure Pipeline wrapper files, Sonar configuration, build scripts, package manager behavior, and CI-related changes."
---

# CI & Container Skill

## When to Use

Use this skill for `Dockerfile`, `.dockerignore`, `.azure-pipelines`, `sonar-project.properties`, package scripts, dependency lockfile behavior, and build validation.

## Context to Read

1. `.codex/policies/security-and-tools.md`
2. `package.json` and `package-lock.json`
3. `Dockerfile`
4. `.azure-pipelines/*.yaml`
5. `sonar-project.properties`

## Project Patterns

- Docker uses a multi-stage Node build.
- npm dependencies are installed with `npm ci` and an npmrc secret mount.
- Next output is configured as `standalone`.
- Azure Pipeline files extend external templates from `Project Pipelines/project-pipelines`; template internals are not in this repository.
- Sonar points to `src`, `tsconfig.json`, and `coverage/lcov.info`.

## Approval Boundaries

Ask before dependency installation, lockfile updates, Docker operations with daemon side effects, CI/CD changes, registry changes, deployment changes, or anything requiring network access.

## Validation

For local build-related changes:

```text
npm run biome
npm run lint
npm run build
```

Do not claim Azure templates or deployment behavior were validated unless those external systems were actually accessed.

## Limitations

This skill cannot approve deployments, modify Azure DevOps settings, or access external pipeline templates by itself.
