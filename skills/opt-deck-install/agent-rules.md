# opt-deck host rules

Read `node_modules/@reopt-ai/opt-deck/README.md` and the installed manifest. See `docs/agent-authoring.md` for headless work and `docs/opt-charts-coverage.md` for adapters.

- Use public npm, Node 20+ and React / React DOM `^19.2.3`. No GitHub Packages token is needed.
- Import `@reopt-ai/opt-deck/styles.css` for the editor and viewer. Copy assets with the installed `opt-deck-assets` bin to a dedicated public directory during build. Match the served URL to the configured asset base (default `/deck-assets`).
- Use `/viewer` for playback, `/server` for validation and migration, and `/headless` for Node rendering. Wait for `data-od-render="ready"` before visual checks.
- Adopt controlled v2 edits synchronously. Back up v1 data before migration and use a separate server version to protect concurrent saves.
- The host enforces authorization and handles persistence, AI credentials and sharing. Read-only UI still permits programmatic changes.
- PowerPoint needs `pptxFormat` from `@reopt-ai/opt-deck-pptx` registered in `fileFormats`. Report format warnings and quality issues separately from validation.
