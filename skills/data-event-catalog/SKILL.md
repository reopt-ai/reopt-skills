---
name: data-event-catalog
description: |
  Manage a consumer project's reopt Data catalogue or TypeScript measurement model, including event and property metadata, drift, lock files, generated types and model releases. Use for "event catalogue as code", "reopt-data event push", "reopt-data.events.json", "reopt-data model", "defineModel", "이벤트 타입 생성", "이벤트 카탈로그", "이벤트 명세 관리", "카탈로그 동기화", "측정 모델 배포". Product journey design and tracking call sites belong to data-sdk-integration.
---

# reopt Data event catalogue and measurement model

Manage definitions independently of SDK installation. Route delivery to `data-sdk-install` and product
instrumentation to `data-sdk-integration`. For project settings, keyed alerts and error rules use
`data-project-config`. For existing event delivery failures use `data-sdk-diagnose`.

`--check` and `--dry-run` are read-only skill modes. Skip edits, marker writes, installs, scripts, API calls,
pull, generation and apply. Report the local plan and carry these limits into linked skills.

## Identify the owner before editing

- Inspect repository config, scripts, CI, catalogue files and locks, and any model entry (`model.entry` or
  `reopt-data/index.ts`). Preserve local edits. Confirm the API origin, environment, project ID, and file
  together. Never invent IDs or repoint a production file at a test project.
- Resolve dependencies in the consumer workspace. Read the installed `@reopt-ai/data-cli/README.md` and
  `reopt-data --help` or `tools --json` before scripting it. The public CLI needs Node 22+. Its `definition`
  commands manage settings, alerts and error rules separately.
- **Code-managed** projects use the model workflow below. A catalogue write returning 409 with
  `details.reason: "model_managed"` means switch workflows. Never force, retry the write, or use console import
  to bypass ownership.
- **Console-managed** projects can use JSON catalogue sync. Keep this workflow unless the user authorizes adopting
  a whole measurement model.
- Remote catalogue sync and model status/releases use the organization key in CI/server secrets. A write key or
  `reopt-data login` (account reads) cannot authorize writes. Keep secrets out of tracked files, output, chat and browser
  code. Provisioning shows the key once. Reissuing revokes every key in the organization. Never rotate to obtain
  one or ask another agent session for it. Ask the user to configure the stored copy and finish available offline
  work meanwhile.

## Persist consumer guidance

For adoption, use `@reopt-ai/data-cli/dist/agent-rules.md` if present, else this skill's `agent-rules.md`.
The CLI's separate `dist/project-config-agent-rules.md` belongs to `data-project-config`. Put catalogue rules
inside `<!-- BEGIN:reopt/data-event-catalog-agent-rules -->` and
`<!-- END:reopt/data-event-catalog-agent-rules -->` in the consumer's `AGENTS.md` (fallback `CLAUDE.md`, otherwise create `AGENTS.md`). Replace
only this block, preserving surrounding text. Leave markers alone during read-only inspection. Stop and report malformed, nested or duplicate markers without editing.

## Shared measurement rules

Keep names stable and rollup dimensions bounded. Exclude personal data from examples and IDs, timestamps or free
text from rollup dimensions. Conversion applies to an entire event and feeds insights. Give a mixed-result event a
separate success-only conversion. Use `status: "internal"` for diagnostics. Review the plan against the selected
target before any write. Drafting or inspecting definitions does not authorize applying them.

## JSON catalogue

Read “Event catalogue as code” in the installed CLI README and `event --help`. Public `0.1.0` reads v1 only. The
v2 features and flags below need `0.2.0`+.

1. Check local edits before `event pull` for existing catalogues or `event init` for new ones. A partial
   declaration can archive unrelated events.
2. Follow the installed schema. Omitted fields reset to defaults. Omitting an event archives it. In v2,
   `properties.event` and `properties.profile` curate project-wide keys (`propertyType`, `description`,
   `hidden`). Unmentioned properties stay untouched. Pull includes curated ones by default, plus discovered ones
   with `--include-discovered`.
3. Review `event diff` and the plan from `event push`, including archives and rollup rebuilds. Apply within
   authorized scope using `event push --apply`, adding `--yes` when the reviewed plan requires it.
4. For stale-entry 409s, preserve the file and lock, inspect current state and history, and reconcile before
   retrying. Pull may refuse unpushed edits. Never auto-force. After a partial v2 write, inspect the updated lock
   and re-diff. Retry only remaining authorized changes after resolving the cause. Stop on repeated failure.
5. Without a key, hand the file to a project member for console import at
   `/dashboard/<orgId>/<projectId>/events?panel=import` (v1/v2). **Overwrite** applies all entries. **Add
   missing** only creates absent events. Import never archives omissions or updates the lock. Reconcile and
   refresh via `event pull` once a key exists.
6. Keep the file and lock together in version control. Regenerate `event types` offline and type-check any
   wrapper. V2 declarations type known values. `--with-types` adds observed keys using the org key. File
   declarations win. Unknown keys stay open. Enforce runtime payload requirements separately.
7. Run `event verify` after sync or as a CI gate (exit 8 means drift). For v2 add `--strict-properties` for
   omitted curated keys or `--strict-observed` for observed app keys to `diff` / `verify` as appropriate.

## TypeScript measurement model

Read `@reopt-ai/data-contract/README.md` → “The measurement model” and “Releases”. Use a direct contract
dependency at `0.18.0`+ for `/model` and `/client`. Published data-cli `0.2.0` depends on contract `0.17.0` and
has **no model commands**, even if a workspace build with that version has them.

1. Extend the existing model. Preserve record keys and register referenced objects in `defineModel`. Use dynamic
   v2 segments only. Parse the manifest with `parseModelManifest`, then run `checkModel` offline. Stop on errors.
2. Use `control.getModelStatus` and plan `control.releaseModel` with `dryRun: true` and `expectedRelease` set to
   the current server hash or `null` for the first release. Keep that baseline for apply. Re-plan on 409.
3. Explain that the first release transfers ownership to code. One transaction replaces the whole model. Omitted
   events archive, properties stay, and omitted model objects disappear. Removing model segments or custom events
   (even existing console custom events) requires explicit authorization and `allowDestructive`. Never grant it
   automatically.
4. Only if installed help lists `model`, follow that CLI's README for `model check` / `model build`,
   `model deploy` (plan before `--apply`) and `model status`. Plain `status` checks login. Checking
   runs the model's code. Only load trusted entries. The workspace loader uses Node 22.18+ type stripping.
   Serialize CI releases and avoid automatic rollback overrides.
5. Verify the server release hash and report queued rebuilds separately. Stop treating JSON sync as a second
   writer. Re-sending the current release is a no-op, so it cannot repair out-of-band edits.

Report target, changed files, planned or applied changes, checks and omissions. Never report offline work as
synchronized or commit without authorization.
