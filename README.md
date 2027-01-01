# reopt Skills

A reusable skills repository for `reopt` engineering workflows — installable into any agent runtime that supports the [`skills`](https://skills.sh) CLI (Claude Code, Cursor, Codex, Cline, Gemini CLI, and 15+ more).

> 한국어 문서는 [README_KO.md](./README_KO.md) 를 보세요.
>
> Installers target public npm packages. The enterprise kit is a source template. No GitHub Packages token or scoped `.npmrc` entry is required.
>
> **Upgrading from v1.x?** See [MIGRATION-v2.md](./MIGRATION-v2.md) for the slim-skill rewrite.

## Quickstart

Install every skill into your agent runtime:

```bash
npx skills add reopt-ai/reopt-skills
```

Or select a workflow and its prerequisites:

```bash
npx skills add reopt-ai/reopt-skills --skill reopt-cli reopt-brandapp reopt-eav
```

When installing a subset, pass the prerequisites together with the requested skill. Use one row per workflow.

| Workflow | Arguments for `npx skills add reopt-ai/reopt-skills` |
| --- | --- |
| Brandapp setup | `--skill reopt-cli reopt-brandapp` |
| EAV | `--skill reopt-cli reopt-brandapp reopt-eav` |
| CRM | `--skill reopt-cli reopt-customer` |
| Resource declarations | `--skill reopt-cli reopt-declarations` |
| Event instrumentation | `--skill data-sdk-install data-sdk-integration` |

Browse the collection at [`skills.sh/reopt-ai/reopt-skills`](https://skills.sh/reopt-ai/reopt-skills).

## How these skills work (v2)

Start with `reopt-start` for an unclear task or `reopt-doctor` for a cross-package issue. Go straight to a specialist when the request is clear. These are agent skills, not CLI commands.

Reviews and diagnostics default to inspection. `--check` and `--dry-run` are read-only skill instructions across prerequisites. Do not pass them to a binary without checking support. Discovery, reviews and previews leave files and markers unchanged.

Package workflows have two responsibilities.

1. On adoption or requested refresh, **pin an agent-rules marker block** into the consumer project's `AGENTS.md` (or `CLAUDE.md`). The block is bracketed with `<!-- BEGIN:reopt/<pkg>-agent-rules -->` … `<!-- END:reopt/<pkg>-agent-rules -->` markers, so a re-install or version bump replaces only the block content and leaves everything else untouched. The Next.js community uses the same pattern.
2. **Route the agent to module docs.** Each `@reopt-ai/*` package ships its own docs — `dist/docs/` (opt-ui / opt-datagrid / opt-editor), top-level `docs/` (brandapp-sdk, workspace-sdk, opt-deck), or `README.md` / `shell-llms.txt` (cli, opt-chat, opt-shell). SKILL.md does not duplicate API surface — it tells the agent which doc to read for which task and pins package-level invariants the docs can't enforce (legacy registry cleanup, env-namespace rules, peer deps, destructive guardrails).

Use the installed package’s `dist/agent-rules.md` first. Each marker owner keeps a bundled fallback while supported versions lack the file. Data CLI project settings use `dist/project-config-agent-rules.md` to stay separate from the event catalogue.

## Skills

### Getting started

| Skill | Scope |
| --- | --- |
| [`reopt-start`](./skills/reopt-start/) | Choose the right Reopt workflow by user, resource and task. |
| [`reopt-doctor`](./skills/reopt-doctor/) | Inspect versions, configuration and rule drift across packages without changes. |

### CLI workflows

Guidance for the `reopt` CLI itself. The CLI is public on npm.

| Skill | What it covers |
| --- | --- |
| [`reopt-cli`](./skills/reopt-cli/) | CLI sessions, workspace selection, global flags, exit codes and secret handling. Pins the shared `reopt/cli-agent-rules` block. |
| [`reopt-mcp`](./skills/reopt-mcp/) | Choose remote OAuth or local stdio, inspect permissions and distinguish proposals from writes. |
| [`reopt-customer`](./skills/reopt-customer/) | Resolve masked customer identities, preview imports and recover partial batches. |
| [`reopt-brandapp`](./skills/reopt-brandapp/) | `brandapp list` / `link` / `unlink` / `doctor` / `term list`, project scaffolding via `init`, the offline `dev` + `seed` flow, and sandbox `env list/create/use/destroy`. |
| [`reopt-eav`](./skills/reopt-eav/) | EAV schema lifecycle: `status` / `sync` / `pull` / `diff`, migration `plan` / `migrate` / `history` / `verify`, plus safe-mode and `--delete-orphans --force` guardrails. |
| [`reopt-declarations`](./skills/reopt-declarations/) | Use a member session to compare and apply forms, app tables, Works pipelines and groups. Check inventory, limits and revisions before writes. |

### Brandapp SDK integration

For consumer projects that use `@reopt-ai/brandapp-sdk`. Runs **inside the consumer app**, not against the CLI.

| Skill | What it covers |
| --- | --- |
| [`brandapp-sdk-install`](./skills/brandapp-sdk-install/) | Pins `reopt/brandapp-sdk-agent-rules`, removes legacy registry overrides, sets up the env namespace + peers, and routes to the installed docs for Auth, EAV, subscription webhooks, Plans checkout, Files, logout, CMS, and errors. |
| [`brandapp-sdk-review`](./skills/brandapp-sdk-review/) | Audit existing SDK usage. Check credential isolation, phone login, EAV, React caches, AI usage, checkout, webhooks, content and platform clients against the installed stable or RC version. |

### Data SDK integration

For consumer projects that send browser and server analytics to reopt Data. Internal SDK development workflows stay in the `reopt-data` repository and are not distributed here.

| Skill | What it covers |
| --- | --- |
| [`data-sdk-install`](./skills/data-sdk-install/) | Install or upgrade the public client/server suite. Next.js App Router first, including request-scoped identity, bootstrap, first-party ingest, consent, opt-in error tracking (exceptions, breadcrumbs, releases, source maps), and optional devtools. |
| [`data-sdk-integration`](./skills/data-sdk-integration/) | Turn product journeys into a typed event contract, instrument browser and server outcomes, preserve consent, forward native events, handle authorized visitor erasure and verify complete funnels. Requires `data-sdk-install`. |
| [`data-event-catalog`](./skills/data-event-catalog/) | Manage event/property specifications, catalogue and lock files, drift/conflicts, server synchronization, generated types and code-managed measurement model releases. Independent of SDK installation. |
| [`data-sdk-review`](./skills/data-sdk-review/) | Read-only audit of package versions, credential boundaries, Next.js proxy/bootstrap, identity, consent, delivery, error tracking, and devtool exposure. |
| [`data-project-config`](./skills/data-project-config/) | Compare and sync project settings, error rules and alerts with environment-specific locks. |
| [`data-sdk-diagnose`](./skills/data-sdk-diagnose/) | Trace missing or duplicate events, attribution, delivery queues and error symbols. |

### Workspace apps

Use the SDK for workspace-wide apps and staff tools. Sites based on [the enterprise starter](https://github.com/reopt-ai/reopt-enterprise) also have a kit-specific deployment workflow.

| Skill | What it covers |
| --- | --- |
| [`workspace-sdk-install`](./skills/workspace-sdk-install/) | Install the workspace SDK, configure delegated and machine clients, and route public forms, webhooks, orders, quotes, MCP and emulator tasks. |
| [`workspace-sdk-review`](./skills/workspace-sdk-review/) | Audit staff and machine permissions, webhooks, installations and Bridge tickets. |
| [`workspace-kit-connect`](./skills/workspace-kit-connect/) | Take a site from dev mode to a real Reopt workspace: the workspace-app installation in the platform console (one production-domain input), the copyable settings block, the app's key, what each answer of the public-key address means, and the console's three connection states. |

### Package install / upgrade

Check the [compatibility matrix](./COMPATIBILITY.md) before combining opt-ui 4 with opt-shell. Shell 2.4+ depends on opt-ui 4, while 2.3.1 depends on opt-ui 3. opt-datagrid 2 needs opt-shell 2.5+ or opt-deck 1.3+ when used with them.

| Skill | What it covers |
| --- | --- |
| [`opt-ui-install`](./skills/opt-ui-install/) | Tailwind v4, theme and app CSS, Block CLI snapshots and the opt-ui 4 migration. |
| [`opt-editor-install`](./skills/opt-editor-install/) | Editor recipes, stored-document migration, server catalog and optional AI streaming (`--with-ai`). |
| [`opt-chat-install`](./skills/opt-chat-install/) | AI SDK 7 chat, Eve sessions, structured parts, references and attachment handling. |
| [`opt-datagrid-install`](./skills/opt-datagrid-install/) | Install or migrate grids, wire split rows and choose between AI-generated tables and streamed invalidations. |
| [`opt-shell-install`](./skills/opt-shell-install/) | Product-frame layer (formerly opt-harness): workspace recipes, document-level policy, persisted preferences/shortcuts, adapters, and state boundaries. Required peer: opt-palette; optional adapter peers: opt-datagrid, opt-editor, opt-calendar. |
| [`opt-deck-install`](./skills/opt-deck-install/) | Set up DeckEditor or DeckViewer, CanvasKit assets, headless checks and optional PowerPoint support. |
| [`opt-workflow-install`](./skills/opt-workflow-install/) | Connect the workflow editor to persistence, run events, simulation and AI proposal review. |
| [`opt-filemanager-install`](./skills/opt-filemanager-install/) | Wire a file connector, paged listing, expiring URLs and uploads that can survive navigation. |
| [`opt-design-review`](./skills/opt-design-review/) | Audit design package compatibility, theme, accessibility and client/server boundaries. |
| [`opt-calendar-install`](./skills/opt-calendar-install/) | Set up calendars, recurring events, availability, public booking and AI review. |
| [`opt-charts-install`](./skills/opt-charts-install/) | Integrate accessible charts, theme tokens, time ranges and deck adapters. |
| [`opt-project-sync`](./skills/opt-project-sync/) | Link a Creative project, preview page changes and handle sync conflicts. |

## Choosing a skill

Two axes decide which skill applies:

- **What you operate on** — the `reopt` CLI, or `@reopt-ai/*` package code in a consumer app.
- **What stage you're at** — installing for the first time, or auditing existing usage.

| You want to… | Use |
| --- | --- |
| Authenticate the CLI, import customers or configure MCP | `reopt-cli`, `reopt-customer` or `reopt-mcp` respectively |
| Link a directory to a brandapp, run the offline dev server, manage sandbox envs | `reopt-brandapp` |
| Manage form drafts, table structure, Works boards or groups as code | `reopt-declarations` |
| Wire a workspace app for staff, server or public form access | `workspace-sdk-install` |
| Diff / sync / pull / migrate the Brandapp EAV schema | `reopt-eav` |
| Add `@reopt-ai/brandapp-sdk` to a Next.js app for the first time | `brandapp-sdk-install` |
| Audit an existing app's SDK usage for anti-patterns | `brandapp-sdk-review` |
| Connect a workspace-kit site to a real Reopt workspace, or find why it cannot sign in | `workspace-kit-connect` |
| Add reopt Data analytics to a consumer app | `data-sdk-install` |
| Design and implement the product event layer after transport setup | `data-sdk-integration` |
| Manage a Data event catalogue or release a measurement model | `data-event-catalog` |
| Audit an existing reopt Data SDK integration | `data-sdk-review` |
| Adopt or upgrade an `opt-*` component package (incl. the `opt-shell` product frame) | the matching `opt-*-install` skill |

## Typical adoption order

For a new Brandapp + Next.js consumer:

1. `reopt-cli` — log in (`reopt login`).
2. `reopt-brandapp` — `link` the project; optionally `init` for the dev-server bootstrap.
3. `reopt-eav` — author `eav.schema.ts`, then `eav sync` to publish.
4. `brandapp-sdk-install` — pin agent-rules, clear any legacy registry override, and wire SDK + Better Auth route handlers via module docs.
5. (over time) `brandapp-sdk-review` — periodic audit as the SDK evolves.

`reopt-brandapp init` and `brandapp-sdk-install` are complementary, not duplicates: `init` writes the **dev-mode** files (`.env.development`, `reopt.seed.ts`, `lib/dev-server.ts`, `instrumentation.ts`, `package.json` `dev:local` script, `.gitignore` `.reopt/`); `brandapp-sdk-install` writes the **SDK app code** by routing through module docs (`.env.local`, `lib/sdk.ts`, `lib/auth*.ts`, auth route handler, optional webhook) and removes a legacy project-level registry override when present. Run both for a full local-dev-capable greenfield setup.

For reopt Data, run `data-sdk-install` against an existing project and credentials,
then `data-sdk-integration` to design and implement product events, and use
`data-sdk-review` as a release or upgrade gate. These public skills do not create
remote Data resources and do not contain the internal SDK contributor loop.

## Structure

Each skill lives in its own directory under `skills/<skill-name>/`:

- `SKILL.md` — agent-facing instructions (required, with YAML frontmatter, ≤ 150 lines).
- `agent-rules.md` — fallback marker-block source for the transition period.
- `README.md` — contributor-facing summary (optional).
- `metadata.json` — lightweight catalog metadata (optional).

Subdirectories (`command/`, `references/`, `scripts/`) were retired in v2. Long-form content lives in the target package's docs (`dist/docs/`, top-level `docs/`, or `README.md` / `shell-llms.txt`, depending on the package).

## Development

Use Node 24 and pnpm. [Testing and release checks](./TESTING.md) cover trigger evaluations, safety scenarios and package drift.

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm verify
```

`pnpm sync:cli` is for reopt internal maintainers only — see [AGENTS.md](./AGENTS.md).

## License

[MIT](./LICENSE)
