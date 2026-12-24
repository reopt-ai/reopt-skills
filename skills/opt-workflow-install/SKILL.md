---
name: opt-workflow-install
description: |
  Install or upgrade @reopt-ai/opt-workflow in a React app. Set up WorkflowEditor or WorkflowViewer, connect a WorkflowHost, troubleshoot missing run events, or integrate custom workflow nodes, simulation and AI proposal previews.
target: "@reopt-ai/opt-workflow"
targetMinVersion: "0.1.4"
---

# opt-workflow installation

Read `node_modules/@reopt-ai/opt-workflow/README.md` and the installed manifest. This 0.x package ships a Korean README and declarations. Check the target version's `CHANGELOG.md` before upgrading.

- `/opt-workflow-install` detects a new installation or an upgrade. Inspect any existing host, persistence and runner before editing.
- `/opt-workflow-install --check` reports gaps and the proposed changes without editing files or starting runs.

## Pin agent rules

For install or upgrade, use the consumer's `AGENTS.md`, falling back to `CLAUDE.md`. Prefer the module's `dist/agent-rules.md` once available. Otherwise use this skill's `agent-rules.md`. Insert once or replace only the contents of the matching block.

```
<!-- BEGIN:reopt/opt-workflow-agent-rules -->
…content from source…
<!-- END:reopt/opt-workflow-agent-rules -->
```

## Host setup

1. Use public npm. When a legacy project override routes this scope through GitHub Packages, remove only `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve other settings and ask before user or global config changes.
2. Install `@reopt-ai/opt-workflow` with Node 20+, React and React DOM 19 and Zod `^4.3.6`. Check the lockfile even on patch upgrades. Version 0.1.4 moved its direct opt-ui dependency from `^3.3.0` to `^4.0.0`. A 3.x app or opt-shell 2.3.1 can bring in both majors. Avoid incompatible overrides.
3. Use a client boundary with a parent of explicit height. Import `@reopt-ai/opt-workflow/styles.css` once. For a shadcn host, optionally import `@reopt-ai/opt-workflow/shadcn-bridge.css` after it. Cover portaled layers in theme checks. No host Tailwind setup is required.
4. Pick the host by scope. Use `/mock` for an in-memory demo. For production, wire only supported capabilities. The host owns authorization, saved documents, execution and history. Return save success only after persistence and connect dirty state to the app's navigation guard.
5. For live runs, reserve the run ID with `runner.start()`, then open the event stream. Emit `connected` only when subscription is active so the editor can call `runner.run()` without losing early events. Honor `startIndex` when resuming. Keep side effects out of setup checks.
6. Keep custom node contracts and the extension hook stable. Scope AI preview to one bridge per editor and preserve the review step before applying changes.

## Read by task

Follow the installed `README.md` in this order when its Korean headings are unfamiliar.

| Task | Installed source |
|---|---|
| Install, sized container, example host and entry map | First three README sections, `package.json` exports |
| Saving, runner protocol, event replay, capabilities | README host contract and execution subsection, `dist/index.d.ts` |
| Custom nodes and field renderers | README node section, `dist/nodes.d.ts` |
| Server validation, preflight and test execution | `dist/core.d.ts`, `dist/simulate.d.ts` |
| Keyboard, portal styles, AI preview and language | README sections after node setup, `shadcn-bridge.css` export |
| Earlier Switch, condition, import and focus fixes | `CHANGELOG.md` §§ [0.1.1]–[0.1.4] |

## Verify

- Type-check and mount the selected surface. Test keyboard editing, undo, save and reload against a disposable document. Check menus and dialogs in the host theme.
- Use `/simulate` for tests without action handlers. For a runner integration, exercise subscription order and reconnect with a test double. Verify the first step arrives exactly once. Keep real runs separate from verification.
