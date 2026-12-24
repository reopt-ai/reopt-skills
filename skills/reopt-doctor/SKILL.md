---
name: reopt-doctor
description: |
  Read-only diagnosis of an unknown or cross-package Reopt setup issue. Use for "Reopt health check", "reopt doctor", "리옵트 전체 점검", "리옵트 설치 진단", conflicting SDK versions, missing docs or agent-rules drift. For Brandapp link repair use reopt-brandapp. For missing events use data-sdk-diagnose.
---

# Reopt project diagnosis

This is a **read-only** skill, including `--check` and `--dry-run`. There is no general `reopt doctor` command. Do not install dependencies, execute project config, pin rules, edit files, sign in, refresh credentials, start servers or perform remote writes. Use offline evidence first. Only run a remote read when requested and authorized.

## Inspect from the affected app

1. Identify the workspace root, package manager, app and expected deployment environment. Compare declared dependencies, lockfile resolutions, installed manifests, export maps, bins, engines and peers. Check the version resolved by each importer, including nested copies. If files are missing, distinguish an uninstalled package from an unsupported feature. Never infer a published command from a source checkout.
2. Inspect only the presence of expected configuration keys and registry overrides. Avoid printing token-bearing lines, values, login codes, request bodies or URLs with credentials. Report missing keys by name. Separate CLI member login, Brandapp service env, staff or machine access, Data project keys and MCP grants. Compare the intended workspace, app and environment to the resolved link. On ambiguity or a mismatch stop before suggesting a write.
3. Read installed `README.md`, `docs/`, `dist/docs/index.md`, export types or packaged help as appropriate. Look for missing routes and accidental use of prerelease APIs on stable. Check `AGENTS.md`, falling back to `CLAUDE.md`, for missing, duplicate, incomplete or stale Reopt blocks. Compare to the corresponding installed rules or the matching skill fallback when available. Mark unavailable comparisons unknown. Leave all blocks unchanged.
4. Isolate a specialist. Use `reopt-cli` for sessions, `reopt-mcp` for connector grants, `reopt-brandapp` for link diagnostics, `workspace-kit-connect` for kit JWKS, `brandapp-sdk-review` or `workspace-sdk-review` for app code, `opt-design-review` for design peers and UI 3/4 coexistence, `data-project-config` for project selection and `data-sdk-diagnose` for missing events. Pass on the read-only constraint.

## Report

Group failures, warnings, healthy checks and unknowns. For each finding include redacted evidence with a file location or installed version, impact, the next safe action and owning skill. Separate proposed repairs from performed checks. Do not claim runtime health from static evidence.
