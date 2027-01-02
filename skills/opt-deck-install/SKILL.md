---
name: opt-deck-install
description: |
  Install or upgrade @reopt-ai/opt-deck in React. Configure CanvasKit assets, DeckEditor or DeckViewer, PowerPoint and chart adapters, or diagnose a blank deck canvas. Triggers include "opt-deck 설치", "리옵트 슬라이드 편집기 연동", "덱 뷰어 폰트 오류".
target: "@reopt-ai/opt-deck"
targetMinVersion: "1.0.0"
---

# opt-deck installation

**Read-only mode** applies to `--check`, `--dry-run` and analysis-only requests, even alongside write options. Inspect local files and report gaps, planned changes and unverified checks. Do not write files or markers, install packages, run generators or contact services. Stop before applying setup or verification steps.

For requested changes, edit only the selected app and preserve unrelated work. Keep troubleshooting and examples scoped to the request.

Read `node_modules/@reopt-ai/opt-deck/README.md` and the installed `package.json`. The package ships two guides under `docs/` and no `dist/docs/`.

## Choose the scope

- `/opt-deck-install` detects a new install or upgrade. For an existing app, inspect versions, imports, document storage, asset paths and registered formats first.
- For a request limited to authoring a deck with an existing installation, read `docs/agent-authoring.md` directly and leave the host setup intact.

## Pin agent rules

For installation or upgrade, use the package's `dist/agent-rules.md` when present, otherwise this skill's `agent-rules.md`. Prefer `AGENTS.md`, fall back to `CLAUDE.md`, and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report malformed or duplicate markers without rewriting them.

```
<!-- BEGIN:reopt/opt-deck-agent-rules -->
…content from source…
<!-- END:reopt/opt-deck-agent-rules -->
```

## Host setup

1. Resolve public npm. If a legacy project override still routes this scope to GitHub Packages, remove only `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve other settings and ask before changing user or global config.
2. Use Node 20+, React and React DOM `^19.2.3`. Install `@reopt-ai/opt-deck` with the project's package manager. Import `@reopt-ai/opt-deck/styles.css` for the client editor or viewer. The package supplies scoped styles without Tailwind.
3. Run the installed `opt-deck-assets public/deck-assets` bin during the host build. With no destination it writes into the package. Verify the public directory is dedicated to generated assets before copying. Serve CanvasKit JS, WASM, fonts and licenses together. For non-root deployments match `runtime.assetBaseUrl` to the served path.
4. Choose the root for editing, `/viewer` for playback, `/server` for document validation and migration, or `/headless` for Node rendering. Back up stored v1 documents and dry-run migration before writing v2. In controlled mode adopt changes synchronously, then persist. Use an independent server version for concurrent saves.
5. Add adapters only when requested. For PowerPoint install `@reopt-ai/opt-deck-pptx` and register `pptxFormat` in `fileFormats`. An export callback alone does not enable PowerPoint. From pptx 1.0.1 (needs opt-deck 1.2+) a font without an asset in the document is written as Pretendard, so add the font as an asset to keep its name. For `/opt-charts` and `/opt-datagrid`, match the installed optional peer ranges. Deck 1.3 requires opt-charts `^1.11.1` and opt-datagrid `^1.12.0 || ^2.0.0` when installed. Earlier releases accept only opt-datagrid 1.x.
6. Keep storage permissions, sharing, asset access and model credentials in the host. Enforce write permission server-side even with read-only UI. Check proposal scope and revision before applying AI edits.

## Read by task

| Task | Installed source |
|---|---|
| Asset paths, controlled state, read-only behavior, viewer | `README.md` §§ Install and host assets, View and present, plus `assets/README.md` |
| Migration, persistence and concurrency | `README.md` §§ Document and commands, Storage, assets and sharing |
| Charts and spreadsheets | `docs/opt-charts-coverage.md`, `README.md` §§ Custom elements and opt-charts, Spreadsheet tables with opt-datagrid |
| AI integration or terminal authoring | `README.md` §§ Real AI integration, Without a browser, and `docs/agent-authoring.md` |
| Exports, quality and PowerPoint limits | `README.md` § Files and exports, installed `@reopt-ai/opt-deck-pptx/README.md` §§ Direct conversion, Fidelity and limits |
| Removed pre-release names, adapter changes and frame access | `CHANGELOG.md` §§ [1.0.0], [1.1.0] |
| Dark chart backgrounds and chart labels on small slides (1.2+) | `CHANGELOG.md` § [1.2.0] |

## Verify

- Type-check the host. Load the chosen surface and verify `data-od-render="ready"`. On error inspect the deployed asset responses, including fonts and WASM.
- If TypeScript reports duplicate WebCodecs declarations, inspect ambient types pulled in through `mediabunny`. TypeScript 5.9 already includes these DOM declarations. Preserve required host globals when narrowing `compilerOptions.types`.
- For editing, round-trip a disposable document through save, reload and undo. Test requested export formats separately and surface import warnings.
- For headless use, run the installed `opt-deck validate <file>`, `opt-deck check <file>` and `opt-deck render <file> -o <temporary-folder>`. Review both the images and quality report. The check exits nonzero on findings even for a valid document.
