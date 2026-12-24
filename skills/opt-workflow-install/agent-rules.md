# opt-workflow host rules

Use the installed `@reopt-ai/opt-workflow/README.md`, `package.json`, `CHANGELOG.md` and declarations. The README covers setup, host capabilities, event order, nodes, keyboard, theme and AI proposals.

- Use public npm, Node 20+, React / React DOM 19 and Zod `^4.3.6`. Version 0.1.4 depends on opt-ui `^4.0.0`. Check for duplicate majors alongside opt-shell.
- Give the client editor a sized parent. Import `@reopt-ai/opt-workflow/styles.css` and, if needed, the shadcn bridge afterwards.
- Use `/core` for server validation, `/nodes` for contracts, `/mock` for demonstrations and `/simulate` for tests without action handlers.
- Persistence, permissions and live execution belong to the host. Acknowledge save only after persistence. For runs reserve an ID, subscribe, signal `connected` after subscription, then execute. Honor the reconnect index.
- Keep the AI bridge local to one editor. Show changes as proposals and preserve undo.
