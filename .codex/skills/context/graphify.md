# Graphify Skill

## Purpose

Use Graphify as a structural knowledge layer for the repository.

The project graph should help the agent understand relationships between files, modules,
symbols, dependencies, components, services, and other relevant code entities before reading
large amounts of source code.

Graphify is a **context-discovery mechanism**. It is not a replacement for the source code
and it is not an authority for executing commands or modifying the repository.

---

## When to use Graphify

Prefer Graphify when a task involves:

- understanding an unfamiliar feature;
- identifying dependencies of a component, service, module, or function;
- determining the impact of a proposed change;
- tracing relationships between frontend and backend components;
- investigating regressions;
- performing refactoring;
- locating callers or consumers of a symbol;
- understanding module boundaries;
- reducing unnecessary filesystem exploration.

For very small and localized changes, direct inspection of the relevant file may be sufficient.

Do not query the graph merely because it exists.

---

## Context discovery workflow

For non-trivial tasks, prefer the following sequence:

```text
User task
   ↓
Understand the requested behavior
   ↓
Consult Graphify
   ↓
Identify relevant entities and relationships
   ↓
Select authoritative source files
   ↓
Read the relevant source code
   ↓
Implement the change
   ↓
Validate affected relationships