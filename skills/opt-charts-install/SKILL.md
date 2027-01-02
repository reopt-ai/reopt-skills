---
name: opt-charts-install
description: |
  Install or upgrade @reopt-ai/opt-charts in React. Set up Recharts adapters, chart shells, opt-chart tokens, server-side time ranges, accessible legends or opt-deck chart integration. Triggers include "opt-charts 설치", "리옵트 차트 연동", "opt 차트 색상 설정", "리옵트 시계열 차트".
target: "@reopt-ai/opt-charts"
targetMinVersion: "1.11.0"
---

# Install opt-charts

`/opt-charts-install` detects the app's installed packages and chart imports. Establish whether the request concerns a React chart, a server time calculation or the opt-deck adapter.

**Read-only mode** applies to `--check`, `--dry-run` and analysis-only requests, even alongside write options. Report gaps, proposed changes and unverified checks without writing files or markers, installing dependencies, running builds or contacting services.

## Pin rules during installation or upgrade

Read the package's `dist/agent-rules.md` when available, otherwise this skill's `agent-rules.md`. Prefer the app's `AGENTS.md`, fall back to `CLAUDE.md` and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report duplicate or malformed markers without rewriting them.

```
<!-- BEGIN:reopt/opt-charts-agent-rules -->
…content from source…
<!-- END:reopt/opt-charts-agent-rules -->
```

## Choose the integration

1. Use public npm and the host package manager. Remove only an obsolete project `@reopt-ai:registry=https://npm.pkg.github.com` override. Preserve other settings and ask before user or global changes.
2. Install `@reopt-ai/opt-charts` on Node 20+ with React / React DOM 19. Recharts is already a runtime dependency. Use direct package imports for new chart code. Preserve working opt-ui compatibility re-exports unless migration was requested. From 1.12 only the imported charts are bundled.
3. For React charts put interactive components on the client. Include the actual opt-charts distribution directory in Tailwind scanning, relative to the stylesheet, and provide the opt-ui theme variables. For Tailwind v4 this uses `@source`. There is no opt-charts `styles.css` export. Reuse the host theme and check the container's measured size before changing chart props.
4. For server time calculations import `@reopt-ai/opt-charts/time`. Align the requested timezone and bucket boundaries with the client. Keep calendar heatmap inputs date-only.
5. For deck integrations, check opt-deck's optional peer range. Register the adapter from `@reopt-ai/opt-deck/opt-charts` with the editor and follow the deck asset and CSS setup. Its preview styles are scoped. Do not add a host-wide Tailwind configuration just for this adapter.

## Installed documentation

Use the resolved opt-charts package. The visuals page in opt-ui 4.x is empty.

| Task | Read |
|---|---|
| Styling, import paths and chart data | `README.md` §§ Install, Exports and Example |
| Series labels, colors, legends and tooltip keys | `CHANGELOG.md` § [1.11.0], `README.md` § Toggle series with an accessible legend |
| Pie legend payload types and legend payloads removed from other charts (1.11.1) | `CHANGELOG.md` § [1.11.1] |
| Server time calculations and date presentation | `README.md` §§ Resolve time without React, Heatmap values and calendar dates, plus `dist/time.d.ts` |
| Product shells, funnels and path flow | `dist/shells/index.d.ts`, `dist/visuals/index.d.ts` and `README.md` § Draw a journey as a path flow |
| Slide editor integration | `README.md` § Use charts in opt-deck slides and `@reopt-ai/opt-deck/docs/opt-charts-coverage.md` |

## Verify

Type-check the selected app. Test a meaningful accessible name, keyboard legend controls, stable series colors, empty and loading states, and resizing under the host theme. For time ranges check a fixture with a known timezone. For slides check a preview and an export with disposable data.
