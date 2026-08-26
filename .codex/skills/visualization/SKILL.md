---
name: "visualization"
description: "Use for maps, heatmaps, sensor visualization, weather charts, EChart graphs, deck.gl layers, and MapLibre/react-map-gl behavior."
---

# Visualization Skill

## When to Use

Use this skill for map rendering, geospatial layers, sensor markers, heatmaps, EChart charts, synchronized chart ranges, weather visualizations, and production-estimate video overlays.

## Context to Read

1. `.codex/project-model.md`
2. Relevant component under `src/components/MapFrame`, `src/components/Sensors`, `src/components/MeteorologicStation`, or `src/components/ProductionEstimate`
3. Relevant helpers under `src/utils/mapLayers`, `src/utils/echart`, `src/lib/video`, or `src/hooks`
4. Related stores and response interfaces

## Project Patterns

- Map rendering uses MapLibre/react-map-gl and deck.gl.
- Heatmap and scatter layers live under `src/utils/mapLayers`.
- EChart components are dynamically imported with SSR disabled where needed.
- Range synchronization uses `useSyncedChartRanges`.
- Date/time handling commonly uses Luxon.

## How to Work

Confirm whether the visualization is server-rendered, client-rendered, or dynamically imported before changing it. Check data shape through interfaces and API routes before modifying plotting logic. Keep map viewport defaults and public coordinate variables separate from secret configuration.

## Validation

Run static validation and, for UI changes, verify the affected visualization in browser if available:

```text
npm run biome
npm run lint
npm run build
```

## Limitations

Do not add new visualization libraries unless explicitly requested and approved. Prefer existing ECharts, MapLibre/react-map-gl, and deck.gl patterns.
