# AGENTS.md

This repository packages reusable skills for AI coding agents working on `reopt`. It is the canonical agent-facing guide — `CLAUDE.md` imports this file for Claude Code compatibility.

## Repository Overview

- Mirror the high-level structure of `vercel-labs/agent-skills`.
- Keep each distributable skill under `skills/<skill-name>/`.
- Distribution is via the `skills` CLI (`npx skills add reopt-ai/reopt-skills`), which pulls directly from git. No zip artifacts are committed.
- Use root scripts for validation and syncing instead of ad hoc shell one-liners.

## What a skill in this repo does (v2)

Route directly to the specialist when the task is clear. Use `reopt-start` for unresolved onboarding choices and `reopt-doctor` for cross-package diagnosis. The six areas in the README are logical groups. Keep distributable folders flat, preserve existing skill names, and use `requires` only for actual prerequisites.

1. **Route by intent and installed version.** Use literal paths to `dist/docs/` for opt-ui, opt-datagrid and opt-editor, `docs/` for Brandapp, Workspace and Deck, and packaged READMEs, changelogs, `shell-llms.txt` or exported declarations as applicable. Qualify cross-package paths with `@reopt-ai/<name>/`. The enterprise kit is a source template. Keep package APIs and long examples in module docs.
2. **Pin rules during authorized adoption or refresh.** Prefer the installed package's `dist/agent-rules.md`. Use `dist/project-config-agent-rules.md` for Data project settings. Data SDKs share a block and prefer the client source, then the server. Fall back to the marker owner's bundled `agent-rules.md` for older releases. All owners of the same marker ship byte-identical fallbacks. Insert once in `AGENTS.md` (fallback `CLAUDE.md`), or replace only the contents between an intact pair. Preserve surrounding bytes and stop on malformed or duplicate blocks.
3. **Propagate read-only requests.** Discovery, diagnosis and review default to inspection. `--check` and `--dry-run` prohibit edits, credential changes, marker updates and remote writes across prerequisites. Only pass flags to commands that support them.

What stays in SKILL.md: consumer-project setup that cannot live inside the module (legacy registry cleanup, env-namespace rules, peer deps, requires chains, destructive guardrails, security rules). Everything else routes to the package's docs (wherever it ships them).

## Directory Layout

```text
skills/
  <skill-name>/
    SKILL.md                 # required
    agent-rules.md           # transition fallback for the marker block
    README.md                # optional
    metadata.json            # optional
scripts/
  sync-from-cli.mjs          # internal maintenance only
  validate-skills.mjs
  check-packages.mjs
  check-triggers.mjs
tests/                       # maintainer-only tests and blind evaluation cases
```

Subdirectories like `command/` and `references/` were retired in v2. If you find yourself wanting to add one, the content belongs in the module's docs (`dist/docs/` or top-level `docs/`, per package) instead.

## Skill Authoring Rules

- Skill names must be lowercase kebab-case and match the folder name.
- `SKILL.md` frontmatter must include at least `name` and `description`. Installer/review skills also declare `target` + `targetMinVersion`, cross-checked against `COMPATIBILITY.md`.
- **SKILL.md length budget:** `> 150` lines fails validation, `> 100` lines warns. Move API surface, code samples, and per-version detail into the module's `dist/docs/`.
- **Marker convention:** every `*-install` / `*-review` skill must embed a literal `<!-- BEGIN:reopt/<pkg>-agent-rules -->` marker reference in SKILL.md. The validator enforces this.
- **agent-rules.md:** keep the fallback until all supported releases include their own rules. Check the minimum version before retirement and update validation in the same change.
- Keep `SKILL.md` focused on: trigger keywords, marker injection, consumer-side setup, docs routing, safety, verify. No long examples.
- Prefer reusable, organization-specific knowledge over generic advice the model already knows.
- All content — SKILL.md, agent-rules.md, README, commit messages — is authored in English. Non-English trigger keywords in frontmatter are allowed when they aid matching.

## Workflow

1. Edit skill files under `skills/<skill-name>/`. Keep both README indexes, the compatibility matrix and English/Korean trigger fixtures aligned. Install dev dependencies with `pnpm install --frozen-lockfile` on Node 24.
2. Run `pnpm validate`. The validator enforces:
   - every skill has `SKILL.md` with `name` + `description` frontmatter and a matching directory name;
   - `metadata.json`, if present, is valid JSON;
   - `requires:` entries point at real skills and do not form a cycle;
   - `target` / `targetMinVersion` (when declared) agree with the matching row in `COMPATIBILITY.md`;
   - SKILL.md is ≤ 150 lines (warns above 100);
   - `*-install` / `*-review` skills embed the `BEGIN:reopt/<pkg>-agent-rules` marker reference.
3. Run `pnpm verify` for regression tests, trigger coverage and public npm checks. For package rule changes, run `pnpm check:rules` with all three sibling repositories nearby. Follow [TESTING.md](./TESTING.md) for blind routing and consumer scenarios.
4. Commit and push. Consumers pick up the change on their next `npx skills add` / `npx skills update`.

## Versioning

This repository ships **one version**: the root release. SemVer applies at the repository level, not per-skill.

- **MAJOR** — a breaking change to any skill's invocation shape, required inputs, or output contract that would silently break an existing consumer.
- **MINOR** — new skill added, new non-breaking guidance, new optional flag or reference doc.
- **PATCH** — typo / wording fix, clarification, non-behavioral refactor.

### Sources of truth

- `package.json` `version` — current release number.
- `CHANGELOG.md` — per-release change log. Every PR that lands user-visible changes adds an entry under `## [Unreleased]`.
- `git tag vX.Y.Z` — cut at release time from `main` after moving `[Unreleased]` entries into a `[X.Y.Z]` section.

### Release cutting (maintainer checklist)

1. Move `[Unreleased]` entries in `CHANGELOG.md` into a new `[X.Y.Z] — YYYY-MM-DD` section.
2. Bump `package.json` `version` to match.
3. Update `skills/<name>/metadata.json` for every changed skill:
   - `version` → new release number
   - `updatedAt` → release date
   Skills not touched since the last release keep their prior values.
4. Tag: `git tag vX.Y.Z && git push --tags`.

### Per-skill `metadata.json`

- `version` and `updatedAt` mirror the **repository release** the file last shipped in — not a per-skill counter. Use `git log skills/<name>/` to see per-skill edit history.
- `organization`, `abstract`, `references` are descriptive and do not follow SemVer.

### Target package compatibility (`@reopt-ai/*`)

`COMPATIBILITY.md` tracks, for each installer/review skill, the minimum target package version and the last version end-to-end verified. When a skill edit lands because a target package changed:

- Update the `Min version` / `Last verified` cells in `COMPATIBILITY.md`.
- Add a `CHANGELOG.md` entry linking the package release to the skill change.

## Syncing Existing CLI Skills (internal maintenance only)

This step assumes you are working inside the reopt monorepo, where seed skills live at `../packages/cli/skills`. External contributors can ignore this section — the sibling path will not exist outside the monorepo and the script becomes a no-op.

Copy missing `SKILL.md` files:

```bash
pnpm sync:cli
```

Overwrite existing `SKILL.md` files intentionally:

```bash
pnpm sync:cli -- --force
```

The script only touches `SKILL.md` files and leaves local `README.md` / `metadata.json` / `agent-rules.md` files intact.
