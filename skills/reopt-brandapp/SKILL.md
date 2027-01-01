---
name: reopt-brandapp
description: |
  Use for Reopt Brandapp linking, sandbox environments, terms, local dev, seeding and project scaffolding. Triggers include "reopt brandapp link", "reopt brandapp doctor", "브랜드앱 연결", "리옵트 샌드박스". For SDK login integration use brandapp-sdk-install.
requires:
  - reopt-cli
---

# reopt Brandapp

For checks, review, `--check` or `--dry-run`, stay read-only across prerequisites. Skip marker writes, generated files, repairs and remote changes. Use only supported non-mutating previews within the authorized target.

Run `reopt brandapp --help` / `reopt brandapp <cmd> --help` for the live command tree. The CLI ships no `dist/docs/`; if narrative context is needed, locate the `README.md` from the actual CLI installation or source checkout instead of assuming a local `node_modules` path.

## When to apply

- listing accessible brandapps
- linking / unlinking a project directory
- repairing stale links with `doctor`
- inspecting published terms
- scaffolding BrandApp dev files (`init`)
- running the offline in-memory dev server (`dev`, `seed`)
- managing sandbox cloud environments (`env list/create/use/destroy`)

Load `reopt-cli` first. Its agent-rules block (`<!-- BEGIN:reopt/cli-agent-rules -->`) covers this skill too — if `reopt-cli` already pinned it, skip Step 1.

## Step 1 — Pin agent rules (only if `reopt-cli` hasn't already)

Same source/fallback/marker as `reopt-cli`. Refresh it through that skill once per adoption. Preserve surrounding text.

## Step 2 — Command map (refer to `--help` for flags)

| Command | Purpose | Needs login | Needs link | Status |
|---|---|---|---|---|
| `brandapp list` | List accessible brandapps | ✓ | – | stable |
| `brandapp link` | Link current dir to a brandapp | ✓ | – | stable |
| `brandapp unlink` | Remove the current dir link | – | ✓ | stable |
| `brandapp doctor` | Repair stale links / missing creds | ✓ | ✓ | stable |
| `brandapp term list` | List brandapp terms | ✓ | ✓ | stable |
| `brandapp init` | Scaffold dev-mode files (see below) | – | – | experimental |
| `brandapp dev` | Offline EAV/Auth/AI/Files server | – | – | experimental |
| `brandapp seed` | Apply seed data to dev server | – | – | experimental |
| `brandapp env list/create/use/destroy` | Sandbox cloud envs | – | Link or service credentials | experimental |

Term types: `termsOfService`, `privacyPolicy`, `marketingConsent`, `custom`.

## Step 3 — `init` file map (consumer project, not module docs)

`reopt brandapp init` is a **dev-environment** scaffold — not the SDK app code. It only adds:

| File | When | Purpose |
|---|---|---|
| `.env.development` | always | `REOPT_DEV_MODE=true` + Better Auth placeholders |
| `reopt.seed.ts` | always | seed-data template |
| `lib/dev-server.ts` | Next.js only | `startDevServer()` wrapping `@reopt-ai/brandapp-sdk/dev` |
| `instrumentation.ts` | Next.js only | invokes `startDevServer()` when `REOPT_DEV_MODE=true` |
| `package.json scripts.dev:local` | Next.js only | `REOPT_DEV_MODE=true next dev` |
| `.gitignore` | always | appends `.reopt/` |

Detection: presence of `next` in `package.json`. Non-Next projects get only `.env.development` + `reopt.seed.ts` + `.gitignore` and must wire `startDevServer()` manually.

`init` does **not** create `.env.local`, `lib/sdk.ts`, `lib/auth.ts`, auth route handler, or webhook files, and does not clean legacy package-registry overrides — those belong to `brandapp-sdk-install`. The two skills are complementary; run `init` first, then `brandapp-sdk-install` for the SDK app code.

## Step 4 — Route to docs

| Task signal | Read |
|---|---|
| Flag-level reference for every subcommand | `reopt brandapp <cmd> --help` |
| Dev-server protocol, persistence, AI proxy | `@reopt-ai/brandapp-sdk/docs/dev-server.md` |
| Sandbox env lifecycle, TTL, AI limits | `reopt brandapp env --help` |
| Term schema | `reopt brandapp term --help` |

## Operating notes

- In a monorepo, `.reopt.json` is resolved by walking upward from the current dir.
- Preview link changes with `reopt brandapp link --dry-run` and verify the selected workspace and app. Use `reopt brandapp list --format json` for discovery. `doctor --fix` can remove stale entries and recreate credentials without prompting. Review diagnostics before authorizing repair.
- Since 0.10.1, `dev` defaults to localhost. Requests are unauthenticated. Use `--host 0.0.0.0` only for an intended device test on a trusted network. Keep `--proxy-ai` local because it uses real credentials and may incur charges. Review the target before seeding. Keep persisted `.reopt/dev-data.json` out of git.
- `env *` uses Basic authentication with Brandapp service credentials. A minted JWT cannot substitute for the client pair. A user login alone is insufficient. `env create` provisions a preview and saves a mapping in `.reopt/env-credentials.json`. The server ignores `--type` and `--ai-limit`. Obtain the sandbox OAuth pair in Studio.
- `env use` updates `BRANDAPP_ID` in the current project's `.env.local`, writes available credentials and can comment out stale ones. Check for a partial update. The CLI reads `.env`, so select the sandbox separately via `--env` and reviewed `.reopt.config.mjs` or exported `BRANDAPP_*`. Verify the target before changing data.
- `init`, `dev`, `seed` and `env` are experimental. `init --force` overwrites existing files.

## Safety

- Inherit all rules from `reopt-cli` (no hardcoded credentials, no `~/.reopt/` commits, no credential printing).
- `brandapp env destroy` is irreversible — confirm `--force` is intentional.
- `brandapp seed --reset` wipes existing rows; only run on disposable environments.
