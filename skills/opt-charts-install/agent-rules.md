# opt-charts integration rules

Use the installed `@reopt-ai/opt-charts/README.md`, `CHANGELOG.md` and declarations. Read the package's own Exports section before adding an import.

- Direct React charts need Tailwind scanning of the installed opt-charts distribution and opt-ui theme variables. No standalone chart stylesheet is exported. Recharts is a runtime dependency.
- Use the client entries for chart rendering and `@reopt-ai/opt-charts/time` for server time ranges. Align timezone and bucket settings across both.
- Provide an accessible name, keyboard-operable legends and distinguishable loading and empty states. Keep series colors stable across filters.
- For slides register the adapter from `@reopt-ai/opt-deck/opt-charts` and use the deck stylesheet and runtime assets.
