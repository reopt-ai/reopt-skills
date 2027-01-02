# Changelog

All notable changes to this repository are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html)
at the repository level — see `AGENTS.md` → _Versioning_ for what MAJOR /
MINOR / PATCH mean for a skills repository.

Each release is tagged `vX.Y.Z` in git; consumers can pin to a tag via the
`skills` CLI.

## [Unreleased]

### Added

- `reopt-start` for choosing a workflow and `reopt-doctor` for read-only project diagnostics.
- `workspace-sdk-review` for [Workspace SDK rc.43](https://www.npmjs.com/package/@reopt-ai/workspace-sdk/v/0.1.0-rc.43), `opt-design-review` for [opt-ui 4.1.0](https://www.npmjs.com/package/@reopt-ai/opt-ui/v/4.1.0) and related packages, and `data-sdk-diagnose` for [Data client 0.9.0](https://www.npmjs.com/package/@reopt-ai/data-sdk-client/v/0.9.0) delivery incidents.
- `reopt-mcp` and `reopt-customer` for [CLI 0.11.1](https://www.npmjs.com/package/@reopt-ai/cli/v/0.11.1) and connected tools. Existing CLI requests still route to these workflows.
- `opt-calendar-install` for [Calendar 1.0.1](https://www.npmjs.com/package/@reopt-ai/opt-calendar/v/1.0.1), `opt-charts-install` for [Charts 1.11.0](https://www.npmjs.com/package/@reopt-ai/opt-charts/v/1.11.0), `opt-project-sync` for [opt-cli 1.4.4](https://www.npmjs.com/package/@reopt-ai/opt-cli/v/1.4.4) and `data-project-config` for [data-cli 0.2.0](https://www.npmjs.com/package/@reopt-ai/data-cli/v/0.2.0).
- [Maintainer checks](./TESTING.md) for public package drift, docs, peers, exports, marker safety, blind routing and offline consumer tasks. CI runs verification on pull requests, main pushes and a daily schedule.

- `reopt-declarations` for [CLI 0.11.1](https://www.npmjs.com/package/@reopt-ai/cli/v/0.11.1). Manage forms, app tables, Works pipelines and groups with a member session. Check the deployment target, ownership, revisions and per-item results before retrying.
- `workspace-sdk-install` for [workspace-sdk 0.1.0-rc.43](https://www.npmjs.com/package/@reopt-ai/workspace-sdk/v/0.1.0-rc.43). Covers entry-specific peers, staff and machine credentials, public forms, installed MCP reads, customer links, Bridge tickets and dev emulation.
- `opt-deck-install` for [opt-deck 1.1.0](https://www.npmjs.com/package/@reopt-ai/opt-deck/v/1.1.0) and optional opt-deck-pptx 1.0.0, `opt-workflow-install` for [opt-workflow 0.1.4](https://www.npmjs.com/package/@reopt-ai/opt-workflow/v/0.1.4) and `opt-filemanager-install` for [opt-filemanager 0.3.0](https://www.npmjs.com/package/@reopt-ai/opt-filemanager/v/0.3.0).

- Add `workspace-kit-connect` for sites built on `@reopt-ai/workspace-kit` (the `reopt-ai/reopt-enterprise` template): creating the workspace-app installation in the platform console, copying its identifiers, generating and storing the app's key, reading each answer of `/.well-known/reopt-client-jwks.json` (including the kit's `signing_key_not_configured` 404 body), and the console's three connection states (public key → machine token → staff sign-in). It states who does each step — the owner's console actions are never automated — and routes to the kit's `docs/deployment.md` and the workspace-sdk docs. No `target`: the kits are not on npm.

- Add `data-event-catalog` for consumer-owned event/property specifications, catalogue synchronization, conflict recovery, and type generation. Route install/integration guidance and review remediation to the dedicated skill. The skill states the data-cli boundary (published `0.1.0` reads v1 files only; v2 files, `--with-types`, `--strict-properties` / `--strict-observed`, `--include-discovered` and partial-write recovery need `0.2.0`), names the two property scopes, and ships `metadata.json` / `README.md` like every other skill.

### Changed

- Review the design packages released on 2027-01-01 and sync the UI, grid and chat fallback rules with them.
  - [opt-ui 4.3.0](https://www.npmjs.com/package/@reopt-ai/opt-ui/v/4.3.0): `opt-ui-install` covers `sources/<component>.css`, the two SQL editor peers added in 4.2 and a 4.1 → 4.2 upgrade scan.
  - [opt-datagrid 2.2.0](https://www.npmjs.com/package/@reopt-ai/opt-datagrid/v/2.2.0): `opt-datagrid-install` covers one-click checkbox cells, selection that follows row IDs and IDs numbered while mapping rows.
  - [opt-chat 2.5.0](https://www.npmjs.com/package/@reopt-ai/opt-chat/v/2.5.0): `opt-chat-install` covers `katex.css`, hidden actions on earlier messages and the AI SDK 7.1 minimum.
  - [opt-cli 1.5.0](https://www.npmjs.com/package/@reopt-ai/opt-cli/v/1.5.0): `opt-project-sync` covers atomic pulls, recovery and relinking. Version 1.5.0 installs beside opt-shell 2.x.
  - [opt-editor 2.3.1](https://www.npmjs.com/package/@reopt-ai/opt-editor/v/2.3.1), [opt-shell 2.5.1](https://www.npmjs.com/package/@reopt-ai/opt-shell/v/2.5.1), [opt-charts 1.12.0](https://www.npmjs.com/package/@reopt-ai/opt-charts/v/1.12.0), [opt-calendar 1.2.0](https://www.npmjs.com/package/@reopt-ai/opt-calendar/v/1.2.0), [opt-workflow 0.1.5](https://www.npmjs.com/package/@reopt-ai/opt-workflow/v/0.1.5), [opt-filemanager 0.3.1](https://www.npmjs.com/package/@reopt-ai/opt-filemanager/v/0.3.1) and [opt-deck-pptx 1.0.1](https://www.npmjs.com/package/@reopt-ai/opt-deck-pptx/v/1.0.1): smaller updates to the matching skills. Minimum versions are unchanged.
- Cover [opt-datagrid 2.0.0](https://www.npmjs.com/package/@reopt-ai/opt-datagrid/v/2.0.0), which requires `getRowId` on every grid. `opt-datagrid-install`, `opt-shell-install` and `opt-design-review` ask for a unique, unchanging ID stored on the row, including on 1.x. Covers rows without IDs, IDs assigned later by the server, loading rows and migration from other grids.
- Review [opt-shell 2.5.0](https://www.npmjs.com/package/@reopt-ai/opt-shell/v/2.5.0) and [opt-deck 1.3.0](https://www.npmjs.com/package/@reopt-ai/opt-deck/v/1.3.0), which accept opt-datagrid `^1.12.0 || ^2.0.0`, and the peers they need: [opt-editor 2.3.0](https://www.npmjs.com/package/@reopt-ai/opt-editor/v/2.3.0), [opt-calendar 1.1.0](https://www.npmjs.com/package/@reopt-ai/opt-calendar/v/1.1.0), [opt-charts 1.11.1](https://www.npmjs.com/package/@reopt-ai/opt-charts/v/1.11.1) and [opt-palette 1.3.0](https://www.npmjs.com/package/@reopt-ai/opt-palette/v/1.3.0). opt-shell 2.4+ depends on opt-ui 4. Sync the grid and shell fallback rules with the published packages.

- Document the five workflows with prerequisites. Test selective installation and refresh in disposable Codex, Cursor and Claude Code projects.

- Preserve the existing skill names. Route ambiguous tasks through the optional starting point and keep reviews, diagnosis, `--check` and `--dry-run` read-only across prerequisites.
- Resolve rules from installed versions first. Keep fallbacks for older packages and distinguish Data project settings from the catalogue. Preserve the legacy analytics peer when the installed Brandapp entry requires it.
- Validate both README indexes, marker ownership and matching pairs, shared rules, pinned versions, read-only guidance and dependency cycles. Maintainers now install dev dependencies on Node 24 before validation.

**Sibling repository review — 2026-12-24** ([compatibility and verification](./COMPATIBILITY.md))

- CLI 0.8.1 → 0.11.1. Separate CRM reads, note writes, management and approval proposals. Check session health and workspace defaults, preview customer imports and account for policy-based linking. Update sandbox credential handling, dev binding and CLI-owned EAV execution. Route workspace app table changes through member commands because the platform refuses new `workspace:admin` grants to these apps.
- Brandapp [4.6.0 stable](https://www.npmjs.com/package/@reopt-ai/brandapp-sdk/v/4.6.0) and [4.7.0-rc.40](https://www.npmjs.com/package/@reopt-ai/brandapp-sdk/v/4.7.0-rc.40). Keep app-wide service tokens server-side on both tracks. Gate phone auth, AI evaluation, typed EAV keys, query cache isolation, webhook claims and workspace SDK routes by installed version. Update kit checks for brand binding, per-app commands and inventory.
- Data [server 0.10 → 0.12](https://www.npmjs.com/package/@reopt-ai/data-sdk-server/v/0.12.0) and [contract 0.17 → 0.19](https://www.npmjs.com/package/@reopt-ai/data-contract/v/0.19.0). Add forwarding, queue sizing, authorized visitor deletion, report migration, traffic exclusions and code-managed measurement models. Published data-cli 0.2.0 lacks the local model commands. Keep JSON and model ownership separate.
- [opt-ui 3.0 → 4.1](https://www.npmjs.com/package/@reopt-ai/opt-ui/v/4.1.0) and opt-cli 1.4.4. Cover layout, component and theme migration, Block registry snapshots and nested UI versions. Update [shell 2.3.1](https://www.npmjs.com/package/@reopt-ai/opt-shell/v/2.3.1) navigation, selection and peer checks, [grid 1.11](https://www.npmjs.com/package/@reopt-ai/opt-datagrid/v/1.11.0) split rows and streaming, [editor 2.2](https://www.npmjs.com/package/@reopt-ai/opt-editor/v/2.2.0) server catalogs and [chat 2.3](https://www.npmjs.com/package/@reopt-ai/opt-chat/v/2.3.0) sessions, references and attachments.

**Data credential handoff — 2026-11-08** (consumer agents kept asking other agent sessions to look up, mint or rotate reopt Data keys because the skills stopped at "connect an existing project")

- `data-sdk-install`: the credentials step now names where each value lives (project settings → API client), that the client secret and organization key are shown once and that rotating either breaks every deployment using the current value, that production and staging hold separate projects and keys, and that a Free organization ingests nothing. Missing values go back to the user as a checklist; never to another agent session. The shared `reopt/data-sdk-agent-rules` fallback (install + review) gains the same rule.
- `data-event-catalog`: without an organization key, hand the file to the user for the console import (`/dashboard/<orgId>/<projectId>/events?panel=import`, v1 and v2, member sign-in) — it never archives omitted events and leaves the lock untouched. Never rotate the organization key to obtain one; `reopt-data login` grants account reads only. Adds success-only conversion events and `status: "internal"` for diagnostic events.
- `data-sdk-integration`: route missing credentials through the install checklist; conversions come from one success-only event (prefer the server); outbox rows are written in the business transaction with a business-key-derived UUID as `eventId` and the client's profile ID function; outbox rows also carry the visitor's consent and skip delivery when it was denied; consent is decided per host when one codebase ships into an embedded WebView and a standalone build.
- `data-sdk-review`: new **Outcomes** checks (mixed-outcome conversions, double-emitted conversions, per-attempt outbox ids, outbox consent) and wider **Secrets** checks (organization key in runtime env, env file not gitignored, Preview wired to production keys).

**Data SDK drift addendum — 2026-11-06** (the 10-23 round closed two days before `data-cli` 0.2.0 and the 10-25 SDK fix releases; `COMPATIBILITY.md` records the details)

- **`@reopt-ai/data-sdk-client` 0.7.0 → 0.9.0, `data-sdk-server` 0.8.0 → 0.10.0** (`data-sdk-install`, `data-sdk-review`, shared `data-sdk-agent-rules`). Verified versions move to client 0.9.0 / server 0.10.0 / contract 0.17.0 / devtool 0.3.0; floor stays 0.2.0. New rules: client 0.8.0 / server 0.9.0 fix the 0.7.0 page-hide flush and `waitUntil` regressions, so 0.7.x / 0.8.0 are upgrade-now; from server 0.9.0 `reoptProxy` strips site credentials and forwards only the three ingest paths (a hand-written proxy must match and keep the `reopt-sdk` header), and a 404 on `/ingest/api/track` drops the batch; from client 0.8.0 a quota refusal holds every send until `Retry-After`, `close()` is final, `identify()` is validated at the call, `reset()` keeps init properties and the release, and `__REOPT_RELEASE__` is a bare identifier; from server 0.9.0 a missing write key degrades to a no-op client, per-category consent applies to server events, and Node `identify()` is no longer process-wide. From client 0.9.0 / server 0.10.0: payload privacy filtering (`privacy.redactKeys` / synchronous, idempotent `beforePersist`), `maxQueueBytes` / `maxEventAgeMs`, payload-free delivery diagnostics, a post-commit React provider (`useReoptClient()` starts `null`, calls buffer), and `ReoptPageView searchParamsAllowList` — automatic Next page views no longer copy the query string, and the allowlist must hold reviewed, non-sensitive keys only. The review skill gains a **Privacy & delivery** category and both skills route to the new README sections.
- **`@reopt-ai/data-cli` 0.1.0 → 0.2.0** (`data-sdk-install`, `data-sdk-review`, agent rules, `COMPATIBILITY.md`). The "not in 0.1.0" guidance is replaced by a per-version statement: 0.1.0 is the small subset; 0.2.0 (2026-10-25) ships the whole upstream README — `login` / `account`, `completion`, `org usage`, `segment *`, `sourcemap list|delete|*-platform`, the Project-as-Code `definition *` group with top-level aliases, catalogue v2, `--with-types` — with `@reopt-ai/brandapp-sdk@^4.7.0-rc.6` + `@better-auth/core` as optional peers needed only by platform commands (exit 4 otherwise), and `--delete-after-upload` also removing maps the server already stores.
- **`@reopt-ai/data-adapter-apps-in-toss` 0.2.2 → 0.2.4.** 0.2.3 adds client `^0.7.0 || ^0.8.0`, 0.2.4 adds `^0.9.0`; the "no adapter accepts client 0.7.0 — stay on `^0.6`" rule is withdrawn from the install and review skills, the agent rules and `COMPATIBILITY.md`.

**Sibling-repo drift round — 2026-10-23** (`reopt`, `reopt-data` and
`reopt-design` re-checked against source, the public npm `latest` tag and
unpacked tarballs; `COMPATIBILITY.md` verification block records the details)

- **Remote MCP catalog 30 → 39 tools** (`reopt-cli` + the shared
  `cli-agent-rules` fallback). The 9 `reopt_social_*` tools (RFC-0037, live on
  `https://mcp.reopt.ai` since 2026-10-20) ship with Reopt's web app, not with
  `@reopt-ai/cli`, so the skill now says to trust `tools/list` over a count.
  New rules: social reads need `workspace:read`; `reopt_social_review_run`
  spends AI credits but never changes a post's status; approve /
  mark-published / cancel exist only as `reopt_social_post_propose_*`
  proposals a member applies in Studio, and a queued proposal must never be
  reported as a published post. A missing CRM scope now answers with a `403`
  `insufficient_scope` step-up challenge.
- **`@reopt-ai/cli` 0.8.0 → 0.8.1** (fix release; floor stays 0.8.0). The stdio
  server stops advertising `tools.listChanged`, `@modelcontextprotocol/server`
  moves to 2.1.0, `plugin.json` carries the real version, the dependency floor
  is `@reopt-ai/brandapp-sdk ^4.6.0`, and the stdio tool list is still 15.
  Still no `dist/agent-rules.md`.
- **Data SDK: client 0.7.0, server 0.8.0, contract 0.16.0, devtool 0.2.1**
  (floors unchanged). Exports, peers, engines and bins are unchanged; the
  behaviour changes are documented. Client 0.7.0 re-keys the offline queue
  per write key, so events still queued under ≤ 0.6.x are dropped on upgrade.
  Withdrawing consent now purges that category's queue, and `flush()` can
  return `skipped` when another tab owns delivery. A batch that hits the quota
  partway now comes back in `deferred[]` and stays queued. Server 0.8.0 makes a
  `getProfileId` answer of `null` final (no profile-cookie fallback). Install,
  review and the shared `data-sdk-agent-rules` fallback cover each change.
- **Apps-in-Toss adapter gap.** `@reopt-ai/data-adapter-apps-in-toss` 0.2.2
  (still latest) peers `^0.4.0 || ^0.5.0 || ^0.6.0`, so no published adapter
  accepts client 0.7.0: npm refuses the pair (`ERESOLVE`), pnpm only warns.
  `data-sdk-install` now keeps adapter projects on client `^0.6` / server 0.7.0
  and forbids forcing the peer, and `data-sdk-review` flags it.
- **Correction:** the quota refusal is **HTTP 429** `quota_exceeded`, which is
  distinct from the `rate_limited` 429. It is not 402: 402 was only the SDK's
  internal transport status. Fixed in the agent-rules fallback and in
  `data-sdk-review`.
- **`@reopt-ai/brandapp-sdk` 4.6.0 — routing and naming corrections**
  (`brandapp-sdk-install` / `brandapp-sdk-review` + the shared
  `brandapp-sdk-agent-rules` fallback; the package itself did not change).
  `createLazySDK`, the typed `entity()` client, auto-pagination and schema sync
  now route to `README.md`. Token-only config, `token/mint` and
  `CONFIG_BROWSER_SECRET` route to `docs/migration.md` § `2.x → 3.0.0`.
  `docs/api-reference.md` covers none of them. React hooks are named
  `useEavRecords` / `useEavRecord` / `useEavRecordsInfinite` (review R1 / R3).
  The non-existent `listAllRecords` and `handleApiError` are gone (P2 / P9 /
  Err2). P13 now says only `records.list` throws before the request:
  `listAll` / `backfill` clamp to 100, and `cms.posts.list` gets a server 400.
  The health-check reference points at the `reopt-ai/brandapp-playground` repo.
  Checkout text no longer says "live Paddle works": Reopt moved new payments
  to Lemon Squeezy on 2026-10-14 (server-side, SDK call unchanged), so the
  skills say live payments work whichever provider the server picks.
- **New safety rule — the 4.6.0 dev default host is `brand.reopt.de:3443`, a
  domain Reopt does not own.** Any run without `NODE_ENV=production` sends the
  app credential there unless overridden. Install, the agent-rules fallback and
  the new review pattern **Cfg9** tell dev/test runs to set `REOPT_BASE_URL` /
  `REOPT_ID_BASE_URL` explicitly, and never to copy the `reopt.de` hosts from
  the 4.6.0 docs.
- **`4.7.0-rc.*` on the `next` tag is recorded, not adopted.** It brings machine
  credentials, step-up login, the `/resource` / `/superadmin` / `/installation`
  subpaths and the `better-auth ^1.7.7` peer. Install says to stay on `latest`
  unless asked. Review adds a version-gate line that treats an rc install as
  outside the verified range, and warns that the rc's `docs/machine.md` example
  is broken. `COMPATIBILITY.md` also records the upstream risk that a stable
  4.7.0 would break `@reopt-ai/cli` 0.8.1: `/workspace` would then import the
  uninstalled optional peer `@better-auth/core`.
- **Design: `@reopt-ai/opt-ui` 1.16.1 → 3.0.0** (`opt-ui-install`
  `targetMinVersion` → **3.0.0**). 2.0 moved `SidebarNav` / `RouteFocusManager`
  to `./next`, and 3.0 moved `SqlEditor` and its types to `./sql-editor`. From
  3.0 the root, `./core`, `./shells`, `./visuals` and `./query` import neither
  `next` nor CodeMirror, and `skipLibCheck: false` works. The skill drops the
  "pending 2.0" and `skipLibCheck: true` text and adds an "Upgrading 1.x → 3.0"
  step. That step routes to `05-migration/01-breaking-changes.md` § opt-ui
  2.0.0 / 3.0.0, covers both import moves, and says to move opt-shell to 2.0 in
  the same change. The skill also covers opt-cli 1.4.0: its catalog and 32
  blocks target opt-ui 3.0, so 1.x projects pin `opt-cli@1.3.3`, and it needs
  Node ≥ 22.12 (since 1.3.4). The remote block registry currently answers 404,
  and the CLI falls back to its bundled copy.
- **Design: `@reopt-ai/opt-chat` 1.1.1 → 2.0.0** (`opt-chat-install`
  `targetMinVersion` → **2.0.0**). Node 22+ is now required. `ToolState` is
  removed, so code uses `ConfirmationState` (identical to
  `ConfirmationProps["state"]`). The JSXPreview family moved to
  `./jsx-preview`. `styles.css` is now required whenever code blocks render;
  opt-ui CSS is not a substitute. The obsolete "pending rename" step became a
  2.0 upgrade scan, with new routes for lazy Streamdown plugins and
  `ToolGroup`.
- **Design: `@reopt-ai/opt-shell` 1.1.0 → 2.0.0** (`opt-shell-install`
  `targetMinVersion` → **2.0.0**). Adapters now ship from `./datagrid` /
  `./editor` / `./calendar`, and root imports fail with TS2305. The root no
  longer pulls the adapter peers, `zod` or `next`. Floors rise to opt-ui
  `^3.0.0`, opt-palette `^1.2.0`, opt-datagrid `^1.7.0` and opt-editor
  `^2.1.0`. The skill notes that `./dev` does not exist (contrary to the
  CHANGELOG), and that `landing` takes `header={null}`. Because opt-cli 1.4.0
  still peers `opt-shell ^1.0.0`, the skill runs it through `npx`.
- **Design: `@reopt-ai/opt-datagrid` 1.6.1 → 1.7.0** (`targetMinVersion` →
  **1.7.0**, which opt-shell 2.0 requires). New `./evaluation` client hook, plus
  a server-only `./jev` evaluator that throws in a browser and must never see
  its API key client-side. New theme keys. Corrected routes: toolbar →
  `index.md` "Toolbar", and `valueCacheMaxRows` → `02-api/01-props.md`.
- **Design: `@reopt-ai/opt-editor` 2.0.0 → 2.1.0** (`targetMinVersion` →
  **2.1.0**, which opt-shell 2.0 requires). `useEditorAI` is now available from
  the root without the `ai` / `zod` peers. **Correction (true since 2.0.0):**
  `/ai-sdk` is `"use client"`, so route handlers import `createEditorHandler` /
  `createEditorTools` / `defineCatalog` from `/server`. The root entry is
  `"use client"` too, so RSC rendering uses `/server`'s `specToHtml` /
  `specToMarkdown`; the root `StaticRenderer` is not the RSC path the skill
  claimed. The migration-script name was updated.
- `COMPATIBILITY.md`: the Design CLI section now describes opt-cli 1.4.0.
  Tracked rows were updated for opt-charts 1.10.0, opt-palette 1.2.0 and
  opt-ui-primitives 1.6.1, and opt-devtool's hard `opt-ui ^1.6.0` dependency
  is noted. New rows cover `opt-deck` 1.0.0 (not yet on npm), `builder-ui`
  and `tool-ui` (private).

## [2.3.0] — 2026-09-27

### Added

- Added `data-sdk-integration`, a post-install workflow for turning product
  journeys into a typed event contract, sharing sanitized payloads with existing
  providers, instrumenting browser and server-confirmed outcomes, synchronizing
  consent, managing the event catalogue as code, and verifying complete funnels.
  It requires `data-sdk-install` and leaves remote provisioning and catalogue
  mutations behind their existing authorization boundaries.

### Changed

**Sibling-repo drift round — 2026-09-26, with upstream follow-up on 2026-09-27**
(`reopt`, `reopt-design`, `reopt-data` re-checked against source, the public npm
`latest` tag and unpacked tarballs; `COMPATIBILITY.md` verification block records
the details, including corrections to the 2026-09-13 round's findings)

- **`@reopt-ai/brandapp-sdk` 4.5.0 → 4.6.0** (`brandapp-sdk-install` /
  `brandapp-sdk-review` `targetMinVersion` → 4.6.0). The `better-auth ^1.7.4`
  peer and the inert `accountIssuer` shipped in **4.6.0** (4.5.0's peer is still
  `^1.7.1`). better-auth 1.7.3+ keys accounts by
  `providerId` / `accountId`, so the shared `brandapp-sdk-agent-rules` fallback,
  the install safety rule and review pattern **Cfg7** now limit the "keep
  `REOPT_ID_BASE_URL` stable" rule to lockfiles on 1.7.0–1.7.2, and tell
  projects with a self-hosted Better Auth database to make `account.issuer`
  nullable before moving to 1.7.3+. Review adds a `< 4.6.0` version gate.
- **Design: `@reopt-ai/opt-ui` 1.16.0 shipped without `dist/docs/`.**
  `opt-ui-install` names it (see the 1.16.1 follow-up below), points at
  `opt component` / `opt catalog` (opt-cli ≥ 1.3.3) and `COMPONENT_CATALOG.md`
  when the directory is absent, and inlines the Tailwind `@source` line.
  It also states that `CriteriaBuilder` and the SQL helpers are
  **root-only** exports (importing them from `/shells` fails with TS2305), and
  on every published release both the root and `./shells` import `next/*`, so
  only `./core` / `./visuals` are Next-free. The CodeMirror note now says the
  published types reference those peers. The `opt component` snapshot warning
  moves to opt-cli 1.3.3, whose catalog was built against opt-ui 1.16.0.
- **Upstream follow-up — `@reopt-ai/opt-ui` 1.16.1 and `@reopt-ai/opt-chat`
  1.1.1** (published 2026-09-27 at this round's request). opt-ui 1.16.1
  restores `dist/docs/` with 1.16.0's code unchanged, and 1.16.0 is deprecated,
  so `opt-ui-install`'s `targetMinVersion` moves **1.15.0 → 1.16.1** and the
  missing-docs fallback becomes an upgrade note. opt-chat 1.1.1 corrects
  `ToolState`'s deprecation hint. `opt-chat-install` records that in 1.1.x
  `ToolState` is the **public** (`@deprecated`) export and `ConfirmationState`
  the unexported one, and recommends `ConfirmationProps["state"]` (exported
  since 1.1.0 and identical to the future `ConfirmationState`) for new code,
  with the floor unchanged.
- **opt-ui / opt-shell 2.0 subpath entries are pending, not shipped.** Commit
  `bb66e16` (on `main` since 2026-09-23) documented `@reopt-ai/opt-ui/next` and
  `@reopt-ai/opt-shell/datagrid` / `/editor` / `/calendar` as a 2.0 that no
  published version has, and the opt-shell fallback forbade the root import that
  is the only working path on 1.1.0. `opt-ui-install` and `opt-shell-install`
  now say to use those entries only once the installed `package.json` exports
  them. `opt-shell-install` adds that the 1.1.0 root needs all three adapter
  peers plus `zod` and `next`, because `./core` carries no components.
- **Data SDK: session replay ships from `@reopt-ai/data-sdk-client` 0.5.0**
  (floors unchanged at 0.2.0). `data-sdk-install`, `data-sdk-review` and the
  shared `data-sdk-agent-rules` fallback replace "no published client carries
  replay" with guidance gated on client ≥ 0.5.0. They add two consent traps:
  `defaultConsent` defaults to `true` for every listed category, and
  `setAllConsent(true)` grants `replay` once it is known. They also note that
  `flushReplay` is an instance method, and that the shipped README still reads
  "npm release pending", so support is judged by version or types. Other
  changes: the data-cli command list includes the `tools [--json]` and `mcp`
  commands 0.1.0 ships; the Apps-in-Toss adapter's client peer follows client minors
  (0.2.2 for client 0.6.x); server errors get `$release_id` through
  `beforeCapture`; server ≥ 0.6.0 `./ai` telemetry gets routing plus a
  content-capture safety rule; review adds an **AI telemetry** category.
  `data-sdk-integration` names the **eleven criterion kinds** of segment
  definition v2, fixes a duplicated step number, and adds `track({ eventId })` dedup
  for outbox retries (client/server 0.6.0+).
- `COMPATIBILITY.md`: new 2026-09-26 verification block (with corrections to the
  2026-09-13 round), matrix rows re-dated, tracked-package versions updated, and
  three new drift-checklist items (publish time vs round date, tarball
  `fileCount`, attributing a change to the version that published it).
- `reopt-cli`, `reopt-brandapp`, `reopt-eav`, `opt-datagrid-install` and
  `opt-editor-install` were re-verified and are unchanged.

**Sibling-repo drift round — 2026-09-13** (`reopt`, `reopt-design`, `reopt-data`
re-checked against source, the public npm `latest` tag and unpacked tarballs;
`COMPATIBILITY.md` verification block records the details)

- **`@reopt-ai/cli` 0.7.0 → 0.8.0** (`reopt-cli` `targetMinVersion` → 0.8.0).
  0.8.0's headline is `reopt workspace` (Platform as Code, RFC-0030), which is
  **operator-only**: it needs an OAuth client scoped `workspace:admin`, issued
  only in Reopt's internal superadmin console, and RFC-0030 names external
  customers and agencies as explicit non-goals. Because the commands are
  nonetheless visible in `reopt --help` on the public package, `reopt-cli` gains
  a short step that names the surface, says it cannot be completed from a
  consumer project, and redirects to `reopt brandapp` / `reopt brandapp eav` /
  Studio; the shared `cli-agent-rules` fallback carries the same rule. The
  fifth stdio MCP tool `reopt_workspace_plan` is described as part of that
  operator surface rather than as a usable local tool. **`reopt-eav` now tells
  agents to ignore the 0.8.0 `eav sync` deprecation for consumer projects** —
  its stated replacement is the operator-only surface, so `eav sync` remains
  the supported path outside the monorepo. `reopt-eav` also adds the 100-row
  `--limit` cap. `reopt-brandapp` is unchanged.
- **`@reopt-ai/brandapp-sdk` 4.2.0 → 4.5.0** (`brandapp-sdk-install` /
  `brandapp-sdk-review` `targetMinVersion` → 4.5.0 in this round; 4.6.0 after
  the 2026-09-26 round). Install routes the new `docs/workspace.md`, adds `zod`
  as the optional peer of the `workspace` subpath, and adds safety rules for the
  4.4 page limit and the server-only platform client. Review adds `< 4.5.0` /
  `< 4.4.0` / `< 4.3.0` version gates, patterns **P13** (over-limit page
  request) and **P14** (hand-written page-size constant), and a new
  **Platform / workspace client** category (**Plat1–Plat6**: hand-rolled
  platform calls, browser-reachable credentials, hardcoded `allowDestructive`,
  persisted secrets, swallowed lock errors, `works:write` used where
  `workspace:admin` is required). The shared fallback adds the 4.3 `resolved`
  feedback status, the 4.4 `RECORDS_PAGE_LIMIT_MAX` rule (a `limit` above 100
  is a `BadRequestError`, and `cms.posts.list` shares the cap), and the 4.5
  platform-client, fail-closed-destructive and one-shot-secret rules.
- **Design: `@reopt-ai/opt-ui` 1.12.5 → 1.15.0** (`opt-ui-install`
  `targetMinVersion` → 1.15.0 in this round; 1.16.1 after the 2026-09-26
  round). 1.13–1.15 are additive; the skill names the SQL query workspace
  shells, `CriteriaBuilder` and the replay player shells, notes that the subpath
  export list is unchanged, documents the optional CodeMirror peers
  (`@codemirror/commands` supplies undo/redo and line numbers), and warns that
  `opt component` reads a **snapshot** catalog bundled with opt-cli. The
  `dist/docs/` routing was re-verified against the published tarballs for
  opt-ui, opt-datagrid and opt-editor and is unchanged. `opt-chat-install` gains
  a note that the `ToolState` → `ConfirmationState` rename is **unreleased**,
  and that `ToolPartState` is not a valid substitute (two of seven members).
  `opt-datagrid` / `opt-editor` / `opt-shell` targets unchanged.
- **Data SDK: floors unchanged; unreleased upstream work explicitly refused.**
  Replay code stays out of projects on client ≤ 0.4.x (the 2026-09-26 round
  adds the guidance for 0.5.0, the first release that ships replay), keeping
  the consent, masking and public-asset rules. Both install and review now say the published `@reopt-ai/data-cli` `0.1.0`
  is much smaller than its upstream README (`login` / `account`, `segment *`,
  `org usage`, `sourcemap list|delete|*-platform` and the whole Project-as-Code
  group are absent) and to trust `reopt-data --help`. Review adds a **Quota**
  category (a 402 / `quota_exceeded` preserves the batch; the rejection line is
  purchased quota plus platform grace, not the 80%/100% notice) and packages
  checks for the new adapter. Install adds `@reopt-ai/data-adapter-apps-in-toss`
  0.2.0 with its required client peer and its "turn reopt auto-capture off"
  rule. `data-sdk-integration` states that segment definitions have no create
  surface by design and names contract v2's scopes and criterion kinds. The
  shared `data-sdk-agent-rules` fallback carries all five rules and stays
  byte-identical across both skills. Verified companions move to contract
  `0.12.0`.
- `COMPATIBILITY.md`: new verification block, matrix rows dated 2026-09-13,
  `reopt-brandapp` / `reopt-eav` rows added, the new
  `brandapp-sdk` `docs/workspace.md` recorded in the doc-layout note, and
  tracked-table rows for `data-adapter-apps-in-toss` 0.2.0, `studio-catalog`
  4.1.0, `opt-charts` 1.7.0, `opt-cli` 1.3.2, plus the two **restricted**
  packages (`legal`, `superadmin-cli`) that must never be routed as installs.

- Session replay guidance first landed in this cycle as a version-gated opt-in
  with a reviewed-public-asset rule for replay manifests; the 2026-09-26 round
  gates it on client 0.5.0, the first published release that ships replay.

**Sibling-repo drift round — 2026-09-05** (`reopt`, `reopt-design`, `reopt-data`
re-checked; `COMPATIBILITY.md` verification block records the details)

- **Data SDK: `reopt-data` bin moved to `@reopt-ai/data-cli`.**
  `data-sdk-server` 0.5.0 dropped its bin, so `data-sdk-install` Step 4 now
  wires source maps through `@reopt-ai/data-cli` (`reopt-data sourcemap inject`
  / `upload`, `REOPT_DATA_ORG_KEY`, `--delete-after-upload`, `--path-prefix` +
  `--host-app` for shared deployments, exit `6` on partial failure) and
  version-gates the move (a server ≥ 0.5.0 with the old `postbuild` breaks
  until data-cli is a dev dependency; Node 22+). Docs routing for source maps
  and the event catalogue now points at the installed data-cli README instead
  of the example repo. `data-sdk-review` gains matching **Packages** / **Error
  tracking** checks and a **Catalogue** category (lock file, `--force` pushes,
  `event verify`, conversions, rollup keys, `event types`). The shared
  `data-sdk-agent-rules` fallback adds the data-cli README, refuses the
  deprecated `@reopt-ai/data-sdk` meta-package, rewrites the source-map rule,
  and adds an "Event catalogue rules" section (still byte-identical across both
  skills). `data-sdk-integration` names the CLI package, the `init` / `pull` →
  `diff` → `push` → `verify` order, and `event types` for a typed `track()`;
  it also gains a `metadata.json`. Client `targetMinVersion` stays 0.2.0
  (client README unchanged through 0.4.0); verified companions are server
  0.5.0, contract 0.10.0, data-cli 0.1.0.
- **`@reopt-ai/cli` 0.6.0 → 0.7.0** (`reopt-cli` `targetMinVersion` → 0.7.0):
  `reopt-cli` routes the new `eav records` group and extends the exit-`7`
  summary; `reopt-eav` adds the records rows to its command map, a "Records
  (data, not schema)" step (name-or-id resolution, operator list incl. `in` /
  `not_in`, `QUERY_TOO_BROAD`, the count-then-`--force` order), a docs row, and
  a safety rule; the shared `cli-agent-rules` fallback adds the `delete-where`
  and empty-`in` rules. `reopt-brandapp` unchanged.
- **`@reopt-ai/brandapp-sdk` 4.0.0 → 4.2.0** (`brandapp-sdk-install` /
  `brandapp-sdk-review` `targetMinVersion` → 4.2.0): install routes the 4.2 EAV
  concurrency / TTL surface (`ifVersion`, `increments`, `expiresAt`,
  `QUERY_TOO_BROAD`) and the 4.1 analytics bridge
  (`@reopt-ai/brandapp-sdk/analytics` — documented only in `CHANGELOG.md` +
  declaration JSDoc; peers on the npm-deprecated `@reopt-ai/data-sdk` name, not
  `data-sdk-client`), and adds an `expiresAt` clock-skew safety note. Review
  adds `< 4.2.0` / `< 4.1.0` version gates and patterns P10 (hand-rolled
  optimistic lock), P11 (client-side counter math), P12 (home-made TTL sweep),
  Cfg8 (analytics bridge misuse). The shared `brandapp-sdk-agent-rules`
  fallback adds the EAV concurrency + TTL and analytics-bridge rules and the
  analytics doc-map row.
- **Design:** `opt-ui-install` `targetMinVersion` → 1.12.5 and states that
  1.7–1.12.5 are additive (no breaking-changes entry past 1.5; opt-cli 1.3.1
  regenerated the component catalog). `opt-datagrid-install`
  `targetMinVersion` → 1.6.1, adds the `@reopt-ai/opt-datagrid/toolbar` chrome
  entry point, the corrected `height` default (`420`, no auto-fill) and
  `getRowThemeOverride` / `--opt-surface` behavior, and a toolbar docs row.
  `opt-editor` / `opt-chat` / `opt-shell` targets unchanged.
- **Corrections from the published-tarball smoke** (`data-sdk-install` /
  `data-sdk-review`): `exceptionRateLimit` is `capture.exceptionRateLimit`,
  not a root config key, and `addExceptionStep` is a method on the client
  instance (`getInstance()` / `useReoptClient()`), not a package export. The
  source-map routing row no longer lists `sourcemap list` / `delete`, which
  the published data-cli 0.1.0 does not ship; a `reopt-data config link` row
  is added.
- Docs-routing precision for unchanged targets: `opt-ui-install` adds
  `opt guide` / `opt ids` (opt-cli 1.3.1); `opt-chat-install` routes 1.1
  migration detail to `CHANGELOG.md` (the README migration section covers
  0.1 → 0.2 only); `opt-shell-install` names the README sections it routes
  to; `reopt-cli` adds the README "Agent plugin" section for MCP.
- `COMPATIBILITY.md`: new verification block (source + published-tarball
  smoke), updated matrix, data-cli / opt-meta / deprecated `data-sdk` rows in
  the tracked table, opt-cli 1.3.1.

**Data SDK 0.1.6 → 0.2.0 (error tracking) — 2026-08-29** (`data-sdk-install` /
`data-sdk-review` `targetMinVersion` → 0.2.0; companions server 0.2.0, devtool
0.2.0, contract 0.7.0)

- `data-sdk-install` gains a Step 4 for opt-in error tracking in the order a
  consumer should wire it: browser capture (`capture.exceptions`, keep the
  per-type rate limit), `captureException` with `level` / `fingerprint`,
  `createOnRequestError` on the server, breadcrumbs (`capture.exceptionSteps`
  + `addExceptionStep`), `release` / `__REOPT_RELEASE__`, then source maps via
  the `reopt-data inject-chunk-ids` + `upload-sourcemaps` bin keyed by chunk
  URL, and the optional repository link. Docs routing points at the client
  README's "`$exception_list`" and "Release tracking" sections and at the
  example repo for the `postbuild` shape. Verify now includes one test error
  reaching the project's Errors page and, after an upload, a symbolicated frame.
- `data-sdk-review` adds an **Error tracking** category (rate limit disabled in
  production, `captureException` in loops or carrying PII, client-computed group
  ids, throwing `beforeCapture`, hand-typed or missing `release`, maps uploaded
  by filename, `inject-chunk-ids` after upload, unrecorded public source maps).
- The shared `data-sdk-agent-rules` fallback gains an "Error tracking rules"
  section (still byte-identical across both skills). Existing rules unchanged.
- Both skills now name `REOPT_DATA_API_KEY` (organization key, CI/server only)
  alongside `clientSecret` in their secrets rules.

## [2.2.0] — 2026-08-27

### Changed

**`@reopt-ai/cli` 0.5.0 → 0.6.0 — 2026-08-27** (`reopt-cli` `targetMinVersion` → 0.6.0)

- The agent-integration work recorded as "landing in the next release" has
  shipped. `reopt-cli` Step 4 and the shared `cli-agent-rules` fallback now
  document the installed `plugin.json` + `mcp.json` + `skills/` bundle (remote
  MCP server only), the remote catalog at **30** tools (four new feedback /
  proposal tools — proposals queue a `WorkspaceProposal` for Studio approval and
  never send or mutate CRM state), and per-tool annotations on both surfaces
  (a 0.5.0 `reopt mcp` still has none). The CLI command tree is unchanged, so
  `reopt-brandapp` / `reopt-eav` are untouched.

### Added

**Public reopt Data SDK skills — 2026-08-27**

- Added `data-sdk-install` for Next.js-first installation and upgrade of
  the public `data-sdk-client` / `data-sdk-server` suite, with
  first-party ingest, request-scoped identity, consent, and optional devtool
  guardrails. It connects existing credentials and never provisions remote Data
  resources.
- Added `data-sdk-review` as a read-only audit of package versions, credential
  boundaries, proxy/bootstrap behavior, identity, consent, delivery, and
  production devtool exposure. Both skills share the
  `reopt/data-sdk-agent-rules` marker fallback.
- Verified the source, public npm metadata and tarball README layout for client
  0.1.6, server 0.1.6, devtool 0.1.0, and contract 0.6.3 against the
  `reopt-data-sdk-example` reference app. Internal SDK development
  workflow remains private to the `reopt-data` repository.

## [2.1.0] — 2026-08-22

### Changed

**Portable CLI documentation routing — 2026-08-21** (no target-version change)

- Updated `reopt-cli`, `reopt-brandapp`, `reopt-eav`, and the shared CLI
  agent-rules fallback to prefer the live `--help` command tree and resolve the
  CLI package/source `README.md` from the actual installation. Removed the
  assumption that every consumer has `node_modules/@reopt-ai/cli/README.md`.

**Doc-map gap closed — 2026-08-22** (no target-version change)

- **Four `@reopt-ai/brandapp-sdk` exports were reachable but unrouted.**
  `sdk.terms`, `sdk.feedback`, `sdk.push`, and the `ai-provider` entry have all
  been on the SDK root since before 3.6, yet no skill doc map named them — an
  agent scanning the map had no way to learn they exist. Added rows to both
  SKILL.md doc maps and the shared `agent-rules.md`.
- **Terms are brand-owned** (platform change, 2026-08-03): one set binds the
  Brandapp and the brandfront, so a per-app copy of the text or a private
  consent table is now a review finding (**T1**). `list` / `listWithMeta` work
  signed-out under Basic Auth; `consent` / `withdraw` / `listMyConsents` take the
  user's Bearer token. `currentVersion.contentRich` is an `EditorSpec` for
  opt-editor's StaticRenderer, with plain `content` kept for search and legal
  record. Checkout consent stays separate — the hosted order-review page
  collects it, which `Err5` already covers.
- **`sdk.push` is a documentation gap, routed accordingly.** `docs/` carries
  only a one-line entry-point row for it — no section — so the skills route to
  the declaration JSDoc from the installed `@reopt-ai/brandapp-sdk/push` export,
  the same treatment `plans` gets. New **T2** flags hand-rolled device-token
  endpoints; all three methods are Bearer + self-scoped and `listDevices` never
  returns raw tokens.

**Skill hardening — 2026-08-22** (no target-version change)

- **`reopt-cli` gains an MCP section (Step 4) + shared agent rules.** Reopt runs
  **two** MCP servers whose tool names collide, and nothing in `--help` says so:
  the remote connector `https://mcp.reopt.ai` advertises 26 tools (10 shared +
  EAV 6 + CRM 10) with client-side OAuth, while local stdio `reopt mcp`
  advertises 14 (the same 10 + `reopt_status` / `reopt_brandapp_doctor` /
  `reopt_schema_validate` / `reopt_sdk_inspect`). Registering both hands the
  model two tools for one job, and stdio's 10 shared tools all fail before
  `reopt login`. Counts were cross-checked against the live remote tool list and
  the CLI's `src/mcp/tools.ts`, not taken from a commit message.
- **CRM tool guardrails are now skill-owned** (a security rule, so it belongs in
  SKILL.md rather than routed docs). `reopt_customer_*` / `reopt_segment_*` /
  `reopt_journey_*` require `customer:read` / `customer:write` — excluded from
  connector defaults, so an unasked connector is refused; workspace binding is
  mandatory there; `customer_list` / `segment_preview` expose **no** unmask
  parameter, raw PII opens only through single-record `customer_get` on the
  write quota with an audit flag; `customData` keys are attribute UUIDs that
  need `customer_field_list`; and `customer_note_add` is the only write.
- Added the "always call `reopt_workspace_list` first" rule — a guessed
  `workspaceId` returns an **empty result, not an error**, which is the one
  failure a model cannot diagnose on its own.
- The unreleased CLI Agent-Plugin packaging is recorded in `COMPATIBILITY.md`
  as a watch item rather than documented as installed surface: `plugin.json` /
  `mcp.json` / `remote-tools.ts` landed after 0.5.0 shipped. This avoids
  repeating the 2026-07-24 landmine, where skills documented CLI env-var names
  that did not exist at the declared `targetMinVersion`.
- **`brandapp-sdk-review` line budget (follow-up).** Converted the ten
  per-category pattern tables to bullet lists — each table cost two lines of
  `| Pattern | Grep signal |` / `|---|---|` header for zero content. All 48
  pattern rows are preserved verbatim: **137 → 117 lines**, restoring 33 lines
  of headroom under the 150-line cap (was 7 after the 4.0 sync).

**Package sync — 2026-08-22** (both sibling monorepos + public npm `latest`
re-checked; versions stay under `[Unreleased]` until a repository release is cut)

- **brandapp-sdk 3.6.0 → 4.0.0** (`brandapp-sdk-install` / `brandapp-sdk-review`).
  4.0 moves the SDK onto **Better Auth 1.7**, which rebuilt generic OAuth on the
  social-provider path: `createReoptOAuthClient()` and
  `signIn.oauth2({ providerId })` are removed (1.7 ships no client plugin),
  sign-in is `signInWithReopt()` / `linkReoptAccount()` from
  `@reopt-ai/brandapp-sdk/better-auth/client`, and the callback moved to
  `${baseURL}/api/auth/callback/reopt`. `targetMinVersion` bumped to 4.0.0 in
  both skills. The shared `agent-rules.md` gained six hard rules (1.7 client
  surface, callback path, `tokenEndpointAuthMethod`, app-local `signOut()` +
  `providerLogout` opt-in, issuer-namespaced accounts, remote-adapter
  `consumeOne`/`incrementOne`). Install gained a pre-upgrade ordering step —
  register the new redirect URI **before** bumping — and a `better-auth@^1.7.1`
  peer floor (every peer is declared optional, so npm installs none of them).
- **Review skill: an inverted grep signal is fixed.** `Auth5` keyed on
  `signIn.oauth2(`, which 4.0 **removes** — it was matching the broken call as
  if it were the correct one. `Auth5` now checks that the sign-in result is
  handled, and the new **`Auth8`** flags the removed 1.6 surface
  (`createReoptOAuthClient`, `genericOAuthClient`, `signIn.oauth2(`,
  `oauth2.link(`, the literal `/api/auth/oauth2/callback/reopt`, `better-auth`
  pinned `<1.7.1`). New `Cfg7` flags a per-environment `REOPT_ID_BASE_URL`,
  which silently forks existing users into new accounts under 4.0's
  issuer-namespaced account lookup. Step 2 gained `>= 4.0.0` / `< 4.0.0` gates;
  older gates were compressed to stay inside the 150-line budget.
- **Docs-routing correction (pre-existing bug, found this round).** `docs/`
  contains no Better Auth wiring at all — `createReoptBetterAuth` /
  `createReoptOAuth` / `createReoptAdapter` live only in the package
  `README.md`, and `docs/api-reference.md`'s "Auth Client" section is the
  user-token API (`sdk.auth.*`), a different surface. Both skills had routed
  "Better Auth + OAuth" there. That surface now routes to `README.md` +
  `CHANGELOG.md` `[4.0.0]`, and every "migration / breaking changes" route now
  states that `docs/migration.md` stops at `2.x → 3.0.0` and covers none of
  3.1–4.0.
- **Compatibility matrix.** Recorded the 2026-08-22 round and sharpened the
  drift checklist: the public-npm probe needs the **scoped**
  `--@reopt-ai:registry=` flag, because a plain `--registry=` does not override
  a `@reopt-ai:registry` line in the user `.npmrc` and GitHub Packages answers
  with much older versions — which reads as "no drift" while a major release has
  already shipped.
- No other target moved: `cli` 0.5.0, `opt-ui` 1.6.0, `opt-datagrid` 1.5.0,
  `opt-editor` 2.0.0, `opt-chat` 1.1.0, `opt-shell` 1.1.0, design CLI 1.3.0.

**Verification refresh — 2026-08-10** (no target-version change)

- Re-checked both sibling monorepos, every targeted package's live public npm
  `latest` tag, and all eight published tarball inventories. Versions, exports,
  doc paths, Node engine floors, and fallback requirements remain unchanged from
  the 2026-08-08 refresh; no package has started shipping `agent-rules.md`.
- The only later `brandapp-sdk/package.json` source changes are development-only
  dependency updates (`opt-editor` 1.1.2 → 2.0.0 and `@ai-sdk/provider` 4.0.4 →
  4.0.7). No relevant `reopt-design` target-package commit landed after the
  prior snapshot, so no SKILL.md behavior or routing change was required.

**Package sync — 2026-08-08** (both sibling monorepos, public npm metadata,
published manifests, and tarball file inventories re-checked; versions remain
under `[Unreleased]` until a repository release is cut)

- **brandapp-sdk 3.3.0 → 3.6.0** (`brandapp-sdk-install` /
  `brandapp-sdk-review`). Added routing and review rules for 3.4 subscription
  lifecycle webhooks + live Paddle checkout/unified cancellation, 3.5 Files
  folders/rename/move/read/usage APIs, and 3.6 EAV record-list `select`
  projection. Corrected the review projection pattern from the nonexistent
  `attributes:` option to `select:`. The installed 3.6 checkout client documents
  hosted order review as the current required-terms flow, while two bundled docs
  still show an older `RequiredTermsError` catch; the skills now call out that
  narrow documentation conflict instead of prescribing the stale flow.
- **reopt-design target refresh.** `opt-ui` **1.5.0 → 1.6.0** adds the optional
  `app.css` document bootstrap and block-registry terminology;
  `opt-datagrid` **1.4.2 → 1.5.0** adds the server-safe `/ai-stream` entry and a
  bounded value cache while preserving standalone theme fallbacks;
  `opt-editor` **1.1.2 → 2.0.0** moves runtime schemas from `/server` to
  `/schemas` and requires canonical V2 stored content (the migration script
  named by the README is not shipped in the npm tarball);
  `opt-chat` **1.0.0 → 1.1.0** makes `PromptInput` a native form and replaces
  StickToBottom-era conversation props; and `opt-shell` **1.0.0 → 1.1.0** adds
  document policies, persisted preferences, and shortcut layers. Package-specific
  doc routes, peers, checks, fallbacks, and shared agent rules were reconciled,
  including the suite-wide published **Node 20+** runtime floor.
- **opt-cli 1.2.0 → 1.3.0** (used by the design skills). Made `opt block` the
  primary signed-registry command (`surface` is deprecated), added `opt project`
  sync routing, and corrected verification commands: the CLI has no top-level
  `opt doctor` / `opt check`; use `opt block doctor` and, when opt-shell is
  installed, `opt harness doctor`. opt-shell is an optional lazy peer for
  harness commands, not a prerequisite for block/component operations.
- **Compatibility inventory.** Added public `studio-catalog` 2.0.0 and
  `opt-filemanager` 0.1.0, updated `opt-devtool` to 1.0.1, and recorded that the
  retired `opt-ui-surface` package is neither in the workspace nor published.

**Package sync — 2026-07-24** (sibling monorepo source re-checked after a two-package bump; versions frozen until a release is cut per `AGENTS.md`)

- **cli 0.3.1 → 0.5.0** (`reopt-cli` / `reopt-eav`). `targetMinVersion` bumped to
  0.5.0 to make the skill honest: the 2.0-era env-var rename (`REOPT_CLIENT_*` /
  `REOPT_ENV` / `REOPT_BRANDAPP_ID` → `BRANDAPP_*`, **no aliases**) finally landed
  in the CLI in 0.4.0, and the skills already documented the `BRANDAPP_*` names —
  which do not exist on 0.3.1. Documented 0.4.0 breaking behavior in `reopt-cli`:
  `json`/`ndjson`/`yaml` now emit **raw server items to stdout**, and
  `.reopt.config.mjs` is trust-on-first-use (`REOPT_TRUST_CONFIG=1` for CI).
  Corrected the `reopt-eav` destructive workflow — `eav sync` runs in
  **safe-mode** (0.4.0), so `--delete-orphans` (and `isRequired`/`isUnique`
  promotions / select-option removals) is blocked with exit `7` unless `--force`;
  Step 4 now applies with `--delete-orphans --force`. Noted the sync advisory lock
  (exit `10`) and 0.5.0's `--timeout`/`--max-retries` reaching `eav`.
- **brandapp-sdk 3.1.0 → 3.3.0** (`brandapp-sdk-install` / `brandapp-sdk-review`).
  Additive OIDC **Single Logout** (3.2.0, `@reopt-ai/brandapp-sdk/logout`): the
  shared `agent-rules.md` gained a doc-map row + hard rule (back-channel receive
  `createBackchannelLogoutHandler`, RP-initiated `buildEndSessionUrl`, persist the
  `id_token` `sid`, never hand-roll `logout_token` verification), install Step 3
  gained a `docs/logout.md` routing row, and review gained a `< 3.2.0` version
  gate that flags hand-rolled logout. 3.3.0 backward-compatible hardening
  (retryable 503 vs 400, reliable error `requestId`) folded into the gate +
  agent-rules. Fixed a stale host reference — the prod main API is
  **`brandapp.reopt.ai`** (the older `brand.reopt.ai` is legacy; auth stays
  `id.reopt.ai`) — in both SKILLs and the shared agent-rules, and broadened review
  `Cfg1` to also flag `brand.reopt.ai`. `targetMinVersion` bumped to 3.3.0 in both
  skills.

**Package sync — 2026-07-16** (sibling monorepo source re-checked after a bump; versions frozen until a release is cut per `AGENTS.md`)

- **brandapp-sdk 3.0.0 → 3.1.0** (`brandapp-sdk-install` / `brandapp-sdk-review`).
  Additive `sdk.plans` hosted checkout (`createCheckout` / `getCheckout` /
  `cancel`, `CheckoutSession`) with new `RequiredTermsError` (422
  `REQUIRED_TERMS`) and `LIVE_MODE_UNSUPPORTED` (409, live-payment Brandapps).
  The checkout surface is **not in `docs/` yet**, so the shared `agent-rules.md`
  gained a hard rule + doc-map row pointing at the `@reopt-ai/brandapp-sdk/plans`
  export types, install Step 3 gained a plans routing row + error codes, and
  review gained a `< 3.1.0` version gate + `Err5` (checkout without
  `RequiredTermsError` / live-mode handling). `targetMinVersion` bumped to 3.1.0
  in both skills.
- **opt-ui 1.4.1 → 1.5.0** (`opt-ui-install`). Drawer slide animations tokenized
  (`OPT_ANIMATE_DRAWER`); runtime behavior + exports unchanged.
  `targetMinVersion` bumped to 1.5.0.
- **opt-cli 1.1.1 → 1.2.0** (design CLI used by the UI skills). Added
  `opt component` (opt-ui/opt-charts metadata) and `opt surface diff` (bulk
  drift) notes to `opt-ui-install`; flagged the **`@reopt-ai/opt-shell` →
  `peerDependencies`** move so opt-ui-only consumers know to install it.
- **Tracked-only bumps** in `COMPATIBILITY.md`: `opt-ui-primitives` 1.4.2 →
  1.5.0, `opt-charts` 1.0.0 → 1.1.0.

### Fixed

**Content reconciliation against current source — 2026-07-04** (drift fixes surfaced by a full source audit of every skill; distinct from the version bumps below)

- **opt-ui — wrong CSS import subpath (hard error).** `agent-rules.md` and
  `SKILL.md` told consumers to `@import "@reopt-ai/opt-ui/styles"`, a subpath
  that does not exist in the package `exports` (would fail to resolve). Corrected
  to `@import "tailwindcss";` then `@import "@reopt-ai/opt-ui/tailwind.css";`
  (+ `@source` directive), matching `dist/docs/01-getting-started.md`. Also
  degraded the ungrounded "Doctor (26 checks)" pipeline label to
  "Doctor (environment audit)" (opt-cli computes the total dynamically).
- **opt-editor — invented `contentRich` field + missing 1.0.4 hard rules.**
  `contentRich` appears nowhere in the package; the canonical schema is
  `EditorSpec` with rich text on each element's `content`. Fixed in `SKILL.md`
  (Verify step) and `agent-rules.md`. Added two hard rules now that 1.0.4 ships
  them: the `"use client"` boundary for `<Editor>` (vs RSC-safe `StaticRenderer`),
  and `EditorMode` now `"stream" | "edit" | "diff"` (exhaustive handling must
  cover the review-only `"diff"` branch). Added routing rows for
  `03-recipes/08-editor-operations.md` (agent-mode ops) and
  `09-diff-review-integration.md`. Genericized "Doctor (18 checks)".
- **opt-chat — Tailwind requirement was false.** The skill required "Tailwind
  configured with opt-ui tokens"; opt-chat ships **no** Tailwind peer. Styling is
  opt-ui global CSS **or** `@reopt-ai/opt-chat/styles.css`. Reworded prereqs,
  the styling row, the pipeline step, and the agent-rules hard rule; added a
  `styles.css` wiring step + routing row and a `@reopt-ai/opt-chat/flow`
  (agent-graph Canvas) row. Part-renderer count `25` → `28+` (README).
- **opt-shell — peer requirement mislabel + missing value.** "Required peers"
  listed opt-datagrid / opt-editor as required; `peerDependenciesMeta` marks only
  `@reopt-ai/opt-palette` (+ react/react-dom) required — the adapters
  (opt-datagrid, opt-editor, **opt-calendar**) are optional. Split into
  required/optional in `SKILL.md`, the pipeline step, and `agent-rules.md`. Added
  the missing `contentWidth` value `narrow`.
- **reopt-eav — stale EAV command tree (major).** The CLI's "Phase A" rename
  replaced `eav plan` (report) / `eav migrate create|run|status|validate` with
  `eav diff` (report) / `eav plan <name>` (scaffold) / `eav migrate` / `eav
  history` / `eav verify`, and dropped the `experimental` tag. Rewrote the Step 2
  command map, Steps 3/5/6, the frontmatter triggers, and the CI-blocker safety
  line against `src/index.ts` (the `--help` source of truth; the CLI's own
  `README.md` is itself stale on this rename — flagged upstream).
- **reopt-cli — missing `token mint` + stale EAV/exit-code refs.** Added the new
  `reopt token mint` service-token flow (0.3.0/0.3.1) to Step 2 + doc-map, updated
  the EAV routing row to the new command names, and extended the exit-code summary
  with the EAV migrate/verify codes `6`–`10` (drift / destructive-blocked /
  checksum-mismatch / checksum-conflict / lock-held).
- **brandapp-sdk — error-class list completeness.** Added `DuplicateAuthUserError`
  (409) and `AuthUserNotFoundError` to the shared agent-rules `errors.md`
  enumeration (byte-identical across install + review) and to review pattern
  `Err3` (linked-user bulk ops). No API drift — the 3.0 reconciliation held.
- opt-datagrid, reopt-brandapp: audited, **no drift** — accurate as shipped.

### Changed

**Public npm migration + stable design packages — 2026-07-13** (source-confirmed in `../reopt` / `../reopt-design`, registry-confirmed on npmjs)

- **All skill target packages now install from public npm.** Removed the
  GitHub Packages PAT / scoped `.npmrc` setup from `brandapp-sdk-install` and
  all five `opt-*-install` skills. Each install path now checks for the legacy
  `@reopt-ai:registry=https://npm.pkg.github.com` override, removes only the
  project-level entry, preserves unrelated auth, and asks before changing
  user/global npm config. Updated the byte-identical brandapp install/review
  fallbacks, all opt fallback rules, contributor READMEs, and root EN/KO docs.
- **Latest public versions reconciled.** `opt-editor` **1.0.4 → 1.1.2**
  (optional `ai >= 7` / `zod >= 3` peers), `opt-chat` **0.3.1 → 1.0.0**, and
  `opt-shell` **0.1.0 → 1.0.0**. The two 1.0 releases declare no breaking API
  change from 0.x. Compatibility tracking also moves `opt-palette`,
  `opt-devtool`, `opt-charts`, and `opt-calendar` to their public 1.0.0
  releases; existing versions of brandapp-sdk, cli, opt-ui, opt-datagrid,
  opt-cli, and opt-ui-primitives were re-verified on npmjs.
- **opt-shell audit route corrected.** The published 1.0.0 manifest exports
  `.`, `./core`, and `./meta`, not the `./audit` path still mentioned by its
  bundled README / `shell-llms.txt`. The skill now routes audit helpers to
  `@reopt-ai/opt-cli/audit` and contract checks to `opt harness`.

**`reopt-design` patch family — 2026-07-04** (source-confirmed against `reopt-design/packages/*`)

- **`opt-ui` 1.4.0 → 1.4.1** and **`opt-editor` 1.0.3 → 1.0.4.** Both patch
  bumps. `dist/docs/` layout is byte-for-byte the tree the skills route to
  (re-listed against source — every routed path resolves) and neither
  `agent-rules.md` carries a version reference, so only `targetMinVersion` in
  the two `SKILL.md` frontmatters (+ the matching "does not, as of X" body line)
  and the `COMPATIBILITY.md` rows / verification note moved. `opt-ui` 1.4.1 is a
  Drawer-animation token refactor (`OPT_ANIMATE_DRAWER` in `lib/styles.ts`,
  runtime unchanged).
- **`opt-cli` 1.1.0 → 1.1.1** (unified design CLI the UI skills call via `npx`).
  `doctor` / `surface` commands intact — no skill edit, `COMPATIBILITY.md`
  "Design CLI" version note bumped only.
- **New tracked packages** added to `COMPATIBILITY.md` "Tracked but no installer
  skill yet": `opt-ui-primitives` 1.4.2 (published a11y primitives), `opt-charts`
  0.1.0 and `opt-calendar` 0.1.0 (published), `opt-doc-kit` 0.1.0 and `opt-uxflow`
  0.1.0 (`private: true`, not on npm). No new installer skills authored.
- `cli` 0.3.1, `brandapp-sdk` 3.0.0, `opt-datagrid` 1.4.2, `opt-chat` 0.3.1,
  `opt-shell` 0.1.0 unchanged this round.

**`brandapp-sdk` 2.3.0 → 3.0.0 — 2026-06-26** (security-review follow-up, source-confirmed)

- **Webhook contract realigned (3.0, breaking).** 2.x verified a raw-body hex
  signature + in-body timestamp + `record.*` event types, which mismatched the
  live platform sender and 401-rejected every production webhook. Reflected the
  new contract in the shared agent-rules + install/review skills:
  `verifySignature(timestamp, body, signature, secret)` (timestamp-first, signs
  `"{timestamp}.{body}"`, `x-reopt-signature: sha256=…` + `x-reopt-timestamp`
  headers); event types `contactCreated` / `contactUpdated` / `contactDeleted`
  / `workflowRunCompleted` / `workflowRunFailed`; payload `{ id, type,
  entityType, entityId, createdAt, data }`. Added review pattern **W2** (stale
  2.x handlers / 3-arg `verifySignature`).
- **Browser `clientSecret` blocked (3.0).** `createReoptSDK` /
  `createBrandappProvider` throw `CONFIG_BROWSER_SECRET` if a `clientSecret`
  reaches a browser; token-only client config is now allowed
  (`{ brandappId, token }`, server-minted via `POST /api/v1/brandapp/{id}/token/mint`).
  Added to the install env/safety steps, the errors doc-map row, and review
  pattern **Cfg5**; retuned **Cfg4** (token wins, `clientSecret` redundant).
- **Removed `@deprecated` aliases (3.0).** `ReoptAdapterConfig` /
  `ReoptEavConfig` → `ReoptSDKConfig`; `ReoptAdapterError` → `ReoptSDKError`.
  Added review pattern **Cfg6** (mechanical rename).
- **Dev-server prod guard + log redaction (3.0).** In-memory dev server refuses
  to start under `NODE_ENV=production` (override `REOPT_DEV_SERVER_ALLOW_PRODUCTION=1`);
  `trace` debug now also redacts camelCase token keys. Noted in agent-rules +
  install safety.
- docs layout unchanged (still top-level `docs/`), so routing paths were not
  touched. Bumped `targetMinVersion` 2.3.0 → 3.0.0 in both SKILL.md frontmatters
  and the `brandapp-sdk-*` rows in `COMPATIBILITY.md` (verification note rolled
  to 2026-06-26, source-checked). `reopt-design` / `cli` packages unchanged.

**Package version bump — 2026-06-18** (`brandapp-sdk` 2.3.0 + `reopt-design` patch family, npm-confirmed)

- **`brandapp-sdk` 2.1.0 → 2.3.0.** docs layout unchanged (still top-level
  `docs/`), so routing was not touched; bumped `targetMinVersion` +
  `COMPATIBILITY.md` and reflected the 2.2 / 2.3 surface in the shared
  agent-rules and the review skill:
  - new error classes `CreditLimitError` (402), `ModelAccessError` (403),
    `ModelNotFoundError` (404), `ContentFilterError` (422), guards
    `isCreditLimitError` / `isModelAccessError`, plus the `QUERY_TOO_LARGE`
    diagnostic — added to the errors doc-map row.
  - new hard rules: mutations (POST/PATCH) aren't retried by default (2.2;
    `Idempotency-Key`, `retryNonIdempotent` opt-in); AI streaming
    `config.timeout` is idle, not wall-clock (2.2); streaming 402 →
    `CreditLimitError` and provider errors → AI SDK `APICallError` (2.3); EAV
    `backfill` batches via `bulkUpdate` (2.2).
  - AI surface (`sdk.ai.models()`, `sdk.ai.stream`, `useAiStream`,
    `useAiAgents`) + `backfill` added to the api-reference doc-map row.
  - review version gate compressed (pre-2.0 lineage folded into one row) and
    extended with `< 2.3.0` / `< 2.2.0` rows.
- **opt-\* patch bumps** (docs structure unchanged — version-only):
  `opt-datagrid` 1.4.1 → 1.4.2, `opt-editor` 1.0.2 → 1.0.3, `opt-chat`
  0.3.0 → 0.3.1. `cli` / `opt-ui` / `opt-shell` / `opt-palette` /
  `opt-devtool` / `opt-cli` unchanged.
- `COMPATIBILITY.md` rows confirmed via `npm view`; verification note +
  snapshot date rolled to 2026-06-18.

**Skill / package re-sync — 2026-06-13** (source-checked against the live `reopt` monorepo + `reopt-design` repo)

- **docs routing corrected to match what each package actually ships.** The v2
  skills routed to `dist/docs/<file>` paths that mostly did not exist in the
  installed packages. Reconciled per package:
  - `brandapp-sdk-install` / `brandapp-sdk-review`: route to top-level `docs/`
    (the package ships docs there, not `dist/docs/`). The combined surface is
    `api-reference.md`, with `environment.md` / `errors.md` / `cms.md` /
    `files.md` / `dev-server.md` / `migration.md` / `testing.md` as topic
    files. The old `quickstart` / `auth` / `eav` / `webhooks` /
    `service-token` / `react-hooks` / `troubleshooting` targets never existed.
  - `opt-ui` / `opt-datagrid` / `opt-editor`: route to the real
    numeric-prefixed `dist/docs/` tree (`01-…`, `02-api/` or `02-components/`,
    `03-recipes/`, `0N-migration/`, `0N-troubleshooting.md`) + `index.md` hub.
    Removed nonexistent `components/` / `theme/` / `doctor.md` / `install.md` /
    `CHANGELOG.md` / `catalog/` targets.
  - `opt-chat`: ships no docs dir — route to `README.md` + `CHANGELOG.md`.
  - `reopt-cli` / `reopt-brandapp` / `reopt-eav`: the CLI ships no `dist/docs/`
    — route to `--help` (live) + `README.md` sections; EAV authoring points at
    `@reopt-ai/brandapp-sdk/docs/api-reference.md`.
- **CLI commands unified on `@reopt-ai/opt-cli`.** `opt-ui-install` /
  `opt-editor-install` referenced nonexistent `@reopt-ai/opt-ui-cli` /
  `@reopt-ai/opt-editor-cli`; corrected to `npx @reopt-ai/opt-cli doctor` and
  `npx @reopt-ai/opt-cli surface add <slug>`.
- **`opt-harness-install` renamed to `opt-shell-install`.**
  `@reopt-ai/opt-harness` was never published; the harness layer ships as
  `@reopt-ai/opt-shell` (workspace recipes, density/contentWidth/navigation/
  motion policy, data-engine adapters, state boundaries; agent guide in
  `shell-llms.txt`). Marker `reopt/opt-harness-agent-rules` →
  `reopt/opt-shell-agent-rules`; `Harness*` components → `*Workspace` /
  `Shell*`. `COMPATIBILITY.md` records the retirement.
- **`brandapp-sdk` install/review `agent-rules.md` unified.** The two skills
  share one marker block but had drifted; both now ship the byte-identical
  (more complete) block. `scripts/validate-skills.mjs` now **enforces**
  agent-rules parity for any skills sharing a `reopt/<pkg>-agent-rules` marker.
- **Compatibility matrix rolled to actual versions** (source-checked, not
  runtime-smoked): `cli` 0.3.1, `brandapp-sdk` 2.1.0, `opt-ui` 1.4.0,
  `opt-datagrid` 1.4.1, `opt-editor` 1.0.2, `opt-chat` 0.3.0 (now published —
  was flagged `unpublished`), `opt-devtool` 0.1.1, `opt-cli` 1.1.0 — the
  `reopt-design` 1.4.0 release family, confirmed via `npm view`.
  `targetMinVersion` in each SKILL.md mirrored.
  `opt-ui-surface` added to tracked packages; `opt-harness` row removed.
- `README.md` / `README_KO.md` / `AGENTS.md` updated: docs layout varies per
  package (`dist/docs/` vs top-level `docs/` vs `README.md` / `shell-llms.txt`)
  and no package ships `dist/agent-rules.md` yet, so fallbacks remain
  authoritative.

### Fixed

- `brandapp-sdk-review/metadata.json` was stuck at `version 0.1.0` /
  `updatedAt 2026-05-10`; corrected to `2.0.0` / `2026-05-15` to match the
  release it actually shipped in.

### Note

- This round is **source-checked** (package file layout / `files` / `exports` /
  shipped docs), not re-run through install → `tsc --noEmit` → smoke. Per the
  AGENTS.md release checklist, `metadata.json` `version`/`updatedAt` for the
  skills touched this round are rolled at release-cut time — except the
  `brandapp-sdk-review` fix above and the newly authored `opt-shell-install`
  files, which are set now.

## [2.0.0] — 2026-05-15

### Changed

**v2 slim-skill rewrite — 2026-05-15**

Every skill rewritten around the Next.js 16.2+ pattern: each `@reopt-ai/*` package owns its own `dist/docs/`, and the skill pins a marker-bracketed agent-rules block into the consumer's `AGENTS.md`/`CLAUDE.md` (`<!-- BEGIN:reopt/<pkg>-agent-rules -->` … `<!-- END:reopt/<pkg>-agent-rules -->`). SKILL.md stops duplicating API surface; it only keeps consumer-side setup the module can't carry (`.npmrc`, env-namespace rules, peer deps, requires chains, destructive guardrails). Average SKILL.md size 90→863 lines collapsed to ~80; references/ ≈ 5,000 lines retired, `skills/_shared/` removed. Each skill now ships a transition-period `agent-rules.md` fallback alongside SKILL.md. Validator enforces a 150-line SKILL.md cap (warn at 100) and a required `BEGIN:reopt/<pkg>-agent-rules` marker reference for every `*-install` / `*-review` skill. AGENTS.md, README.md, README_KO.md, COMPATIBILITY.md, CONTRIBUTING.md updated to match. New `MIGRATION-v2.md` documents the upgrade path and maps each retired `references/*.md` to its new module-docs location. **Breaking** at the repo level — silent contract change for any consumer that relied on inline API surface in SKILL.md or on the retired `_shared/` templates.

**Skill / package sync — 2026-05-14** (`@reopt-ai/brandapp-sdk` 2.0.0)

- `brandapp-sdk-install` SKILL: Step 3 environment-variable section
  rewritten around the 2.0 3-tier naming convention — `BRANDAPP_*`
  consumer credentials (clean break from `REOPT_CLIENT_*` /
  `REOPT_BRANDAPP_ID` / `REOPT_WEBHOOK_SECRET`), `REOPT_*` reserved
  for platform host overrides, `BRANDAPP_SDK_*` for SDK behavior
  toggles. Added the host-split explainer (`brand.reopt.ai` /
  `id.reopt.ai`, new optional `REOPT_ID_BASE_URL`), a service-token
  (1.12+) sub-section noting the single-auth-path rule, and an
  EAV-schema drift-detection recipe (1.11+) wiring
  `computeEavSchemaHash` at build time and `verifyEavSchema` at
  runtime via `NEXT_PUBLIC_BRANDAPP_EAV_HASH`. Code samples
  (`lib/auth.ts`, `lib/sdk.ts`, dev-server `instrumentation.ts`,
  `verifySession`, webhook handler, zod env schema, Output-format
  Next-steps) now use the new env names. Notes section adds v1.10 /
  v1.11 / v1.12 lines plus a dedicated v2.0.0 breaking-change line
  enumerating the rename pairs.
- `brandapp-sdk-review` SKILL: Step 1 version-check rewritten with
  1.9.x / 1.10–1.11.x / 1.12.x / 2.0.0+ rows; upgrade banner targets
  2.0.0 and includes the full `.env` rename cheat sheet. Step 2-D
  Config Pattern 1 widened to flag stale `www.reopt.ai` hosts after
  the 1.10 split; Config Pattern 3 flags any remaining
  `process.env.REOPT_CLIENT_*` / `REOPT_BRANDAPP_ID` /
  `REOPT_WEBHOOK_SECRET` / `REOPT_SDK_*` / `NEXT_PUBLIC_REOPT_*` /
  `NEXT_PUBLIC_EAV_HASH` reference as broken on 2.0 (not just a
  warning); new **Config Pattern 4** flags service-token + Basic
  Auth混用 on 1.12+. New **Schema Pattern 5** detects projects that
  ship `eav.schema.ts` to production without `verifyEavSchema` /
  `NEXT_PUBLIC_BRANDAPP_EAV_HASH`. Webhook + Auth code samples
  switched to `BRANDAPP_WEBHOOK_SECRET` / `BRANDAPP_ID`. Step 3
  report-summary rows widened ("Config: ... host / token", "Schema:
  ... drift unchecked") and the Recommended version line points at
  v2.0.0.
- `COMPATIBILITY.md` snapshot rolled to 2026-05-14; both BrandApp SDK
  rows now read min `2.0.0`, last verified `2.0.0`, with notes
  enumerating v1.10–v1.12 plus the v2.0.0 env-namespace breaking
  change.

### Added

**Skill / package sync — 2026-05-10** (`@reopt-ai/brandapp-sdk` 1.9.0)

- `brandapp-sdk-install` SKILL: Step 4 "API error handling" gained an
  "EAV-specific narrowing (1.9+)" sub-block. Mirrors the
  `docs/errors.md` reference pattern with three branches —
  `AuthUserRecordExistsError` → auto-upsert,
  `AuthUserNotFoundError` → provision-then-retry,
  `LimitExceededError` → upgrade prompt — plus a note on
  `DuplicateAuthUserError` and the legacy `REQUEST_ERROR` string
  check. Notes section gained a v1.9 line listing the four new
  classes, the granular EAV codes (`LIMIT_EXCEEDED_*`,
  `AUTH_USER_NOT_FOUND`, `AUTH_USER_RECORD_EXISTS`,
  `ENTITY_NOT_FOUND`, `ATTRIBUTE_NOT_FOUND`, `RECORD_NOT_FOUND`,
  `RECORDS_NOT_FOUND`, `DUPLICATE_RECORD_ID`,
  `AUTH_USER_ID_REQUIRED`), and the atomic JSONB merge fix.
- `brandapp-sdk-review` SKILL: Step 1 version-check rewritten with a
  1.8.x row (recommend bumping for the new patterns) and a 1.9.0+
  row; upgrade banner now points at 1.9.0. Step 2-C gained
  **Error Pattern 3** (EAV mutation on
  `linkedTo='brandappAuthUser'` missing 1.9 narrowed catches) and
  **Error Pattern 4** (legacy `e.code === 'REQUEST_ERROR'` string
  check). Schema Pattern 4 cross-references Error Pattern 3. Step 3
  report Summary row "Error: SDK error types unused" widened to "/
  1.9 narrowing missed".

### Changed

**Skill / package sync — 2026-05-10**

- `COMPATIBILITY.md` snapshot rolled to 2026-05-10; both BrandApp SDK
  rows now read "Last verified 1.9.0". Notes column for
  `brandapp-sdk-install` lists the four new error classes + granular
  codes; the `brandapp-sdk-review` row replaces the
  "Old `REQUEST_ERROR` branch detection still pending" sentence with
  the actual Error Pattern 3/4 reference now that the patterns
  exist.
- `skills/brandapp-sdk-install/metadata.json`,
  `skills/brandapp-sdk-review/metadata.json` `updatedAt` rolled to
  `2026-05-10`.

### Added

**Docs — 2026-05-09**

- `README_KO.md` — Korean translation of the top-level README (skill
  catalog, "choosing a skill" decision table, typical adoption order).
  Cross-link added at the top of `README.md`.
- `README.md` expanded: every skill row now describes the concrete
  surface it covers (commands, files, audit categories) instead of a
  one-line teaser; new "Choosing a skill" decision table and "Typical
  adoption order" section clarify when to reach for `reopt-*` (CLI)
  vs. `brandapp-sdk-*` (consumer-app code) and how `reopt brandapp
  init` relates to `brandapp-sdk-install`.

### Changed

**Docs — 2026-05-09**

- `reopt-brandapp` SKILL: `init` section rewritten with the real file
  list (`.env.development`, `reopt.seed.ts`, `lib/dev-server.ts`,
  `instrumentation.ts`, `package.json` `dev:local` script, `.gitignore`
  `.reopt/`) and the Next.js-vs-non-Next conditional behavior. Now
  states explicitly that `init` does **not** create the SDK app files
  (`.npmrc`, `lib/sdk.ts`, `lib/auth*.ts`, auth route handler) — those
  belong to `brandapp-sdk-install`.
- `brandapp-sdk-install` SKILL: Step 0 corrected. Previously implied
  `reopt brandapp init` could replace the rest of the install ("CLI
  automation (recommended fast path)") with an inflated file list that
  did not match the CLI's actual behavior. Step 0 is now framed as an
  **optional dev-environment bootstrap** with the accurate file list,
  and explicitly lists the SDK files `init` does not create.

### Added

**Skill / package sync — 2026-05-07** (`@reopt-ai/brandapp-sdk` 1.8.0)

- `brandapp-sdk-install` SKILL gained a v1.8 "External marketing site"
  feature row, full Next.js recipe block (blog routing with
  `cms.posts.getBySlug` + `toMetadata`, `app/sitemap.ts` via
  `toSitemapItems`, RSS via `toRssFeed`, `<Image>` integration with
  `optimizeUrl` / `REOPT_IMAGE_REMOTE_PATTERNS`, cross-subdomain
  session via `verifySession`), and a `linkedTo: 'brandappAuthUser'`
  note next to the EAV schema definition. The Unified-SDK feature row
  flags `.cms` as read-only as of 1.8.0; webhook handlers warn that
  `post.published / post.updated / post.deleted` were dropped.
- `brandapp-sdk-review` SKILL gained Step 2-I "External-site / CMS
  patterns (1.8+)" with five new patterns: removed CMS write surface
  (CMS-1, the breaking change), hand-rolled blog metadata (CMS-2),
  hand-rolled sitemap / RSS (CMS-3), manual image URL transforms
  (Files-1), re-implementing cross-subdomain session verification
  (Auth-7), and `defineEntity` without `linkedTo` for 1:1 user
  metadata (Schema-4). Step 1 version-check rewritten with
  per-version recommendations (`< 1.3` / `1.3–1.5` / `1.6–1.7` / `1.8`).
  Report summary template gains a "CMS / external-site (1.8+)" row.
- `reopt-eav` SKILL notes that `@reopt-ai/brandapp-sdk/eav/migrate`
  (`defineMigration` + runner) exposes the same migration runner the
  CLI calls — so a custom `npm run db:migrate` Node script and
  `reopt brandapp eav migrate run` produce identical results.

- `CHANGELOG.md` (this file) and a formal versioning policy in `AGENTS.md`.
- `skills/_shared/breaking-changes-template.md` describing the required
  shape for every installer skill's `references/breaking-changes.md`.
- `target` / `targetMinVersion` frontmatter fields on all seven installer
  skills, cross-checked against `COMPATIBILITY.md` by `pnpm validate`.
- `pnpm validate` now enforces `requires:` graph integrity (references
  exist, no cycles) and `target` / `targetMinVersion` consistency with
  `COMPATIBILITY.md`.
- `COMPATIBILITY.md`: new "Tracked but no installer skill yet" subsection
  covering `@reopt-ai/opt-palette` and `@reopt-ai/opt-devtool` (both
  0.1.0, unpublished — `opt-devtool` is the rename of `opt-inspect`).
  Drift checklist gained a matching bullet.

### Changed

**Skill / package sync — 2026-05-07**

- `COMPATIBILITY.md` snapshot dated 2026-05-07; both BrandApp SDK rows
  rolled to "Last verified 1.8.0" with notes covering 1.7 (`linkedTo`)
  and 1.8 (`cms` read-only + marketing-site helpers).
- `skills/brandapp-sdk-install/metadata.json`,
  `skills/brandapp-sdk-review/metadata.json`,
  `skills/reopt-eav/metadata.json` `updatedAt` rolled to `2026-05-07`.

**Skill / package sync — 2026-05-03**

- `opt-editor-install` bumped to minimum `@reopt-ai/opt-editor@1.0.0`
  (first stable). Added 1.0.0 entry to
  `references/breaking-changes.md` covering the `EditorMode` widening
  (`"stream" | "edit"` → `"stream" | "edit" | "diff"`) and the new
  `<SuggestionDecorations>` review surface / i18n keys / CSS additions.
- `opt-datagrid-install` bumped to minimum `@reopt-ai/opt-datagrid@1.3.0`.
  Upgrade is purely additive — `references/breaking-changes.md` lists
  `columnSortState` (ARIA), `labels` (i18n), `useColumnSort.columnSortState`
  bridge, `aria-readonly` on read-only cells, and the new exported types.
- `brandapp-sdk-install` "Last verified" rolled forward to
  `@reopt-ai/brandapp-sdk@1.6.1`. Notes call out the v1.6.1 mutation hooks
  (`useUpsertRecord`, `useBulkCreateRecords`, `useBulkUpdateRecords`,
  `useBulkDeleteRecords`, `useDeleteRecordsWhere`) and the per-call
  `signal`/`timeout` on `sdk.files.upload()`. The fixed-at-build-time
  `SDK_VERSION` constant is mentioned where consumers comment on
  telemetry.
- `brandapp-sdk-review` "Last verified" rolled forward to
  `@reopt-ai/brandapp-sdk@1.6.1` (no rule changes yet).
- `reopt-cli` SKILL.md absorbed the new top-level commands shipped in CLI
  `0.1.0`: `mcp`, `logout --all`, `status --ping`, `config get/set/unset/list`,
  `completion <shell>`, `schema [resource]`. Global flags table replaced
  with the full program-level set (`--format`, `--fields`, `--limit`,
  `--offset`, `--page-all`, `--page-limit`, `--page-delay`, `--timeout`,
  `--max-retries`, `-q/--quiet`, `-v/--verbose`, `--no-interactive`).
  Silent session refresh (Better Auth window) documented.
- `reopt-brandapp` SKILL.md absorbed `init`, `dev` (experimental),
  `seed`, and `env list/create/use/destroy` (experimental). Command table
  gained a "Status" column to mark the experimental commands explicitly.
- `reopt-eav` SKILL.md absorbed `eav plan` and `eav migrate
  create/run/status/validate` (experimental). Migration mode notes the
  advisory lock taken by `migrate run` and the CI checksum role of
  `migrate validate`.
- `COMPATIBILITY.md` snapshot date moved to 2026-05-03.
- `skills/<changed-skill>/metadata.json` `updatedAt` rolled to
  `2026-05-03` for the five skills touched in this round.

**Earlier — initial versioning + consistency pass**

- `skills/opt-editor-install/SKILL.md` frontmatter aligned with the other
  nine skills (removed split `version` / `triggers` fields; triggers and
  current target version inlined into the `description`).
- `COMPATIBILITY.md`: filled minimum versions for `opt-editor-install`
  (`0.8.0`) and `opt-harness-install` (`0.1.0`). Target cell normalized to
  a single package everywhere (companion `opt-ui-cli` moved to Notes).
- `skills/<name>/metadata.json`: `version` and `updatedAt` now mirror the
  repository release the file shipped in (previously stuck at `1.0.0` /
  `2026-04-17`).
- `COMPATIBILITY.md` _Historical deprecations_ section moved here (see
  _Deprecated / removed_ below).
- `scripts/validate-skills.mjs` rewritten around a minimal YAML-frontmatter
  parser that supports multi-line descriptions and list-valued keys.
- Five `references/breaking-changes.md` headers aligned to
  `# Breaking Changes Registry — @reopt-ai/<package>` with a consistent
  maintenance-rule blockquote.
- `reopt-cli`, `reopt-brandapp`, `reopt-eav` dropped the duplicated
  `metadata.author` / `metadata.version` block from SKILL.md frontmatter;
  per-skill metadata now lives in `metadata.json` only.

### Verified
- Registry probe confirms the pinned min versions exist on GitHub Packages
  for `brandapp-sdk@{1.5.0, 1.6.0}`, `opt-ui@1.2.1`, `opt-editor@0.8.0`,
  `opt-datagrid@1.1.0`.
- `@reopt-ai/opt-chat` and `@reopt-ai/opt-harness` are **not yet
  published** — `COMPATIBILITY.md` flags both rows as `(unpublished)` and
  marks the packages accordingly.

### Security
- Replaced GitHub token placeholder literals (`ghp_xxxx…`) with
  `<your-github-token>` in `opt-editor-install` and `opt-ui-install`
  reference docs to avoid false positives from secret scanners.

### Deprecated / removed (historical — carried over from `COMPATIBILITY.md`)
- `brandapp-sdk-install`: manual `lib/eav.ts` Proxy replaced by
  `createLazySDK` (2026-04-17; SDK shipped `createLazySDK` in v1.3).
- `brandapp-sdk-install`: references to `apps/brandapp-example/` updated to
  `apps/brandapp-playground/` (2026-04-17; example app renamed).
- `brandapp-sdk-install`: error-handling section expanded with four new 4xx
  classes (2026-04-17; SDK v1.6.0 split `REQUEST_ERROR` into dedicated
  classes).

v2.0.0 supersedes the previously planned `[0.1.0]` first-public-release — the slim rewrite went out as the first public tag instead.
