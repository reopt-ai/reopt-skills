---
name: reopt-start
description: |
  Choose a starting point for an ambiguous or multi-product Reopt onboarding request. Use for "getting started with Reopt", "리옵트 처음", "리옵트 어디서 시작", "리옵트 SDK 선택". Skip when the product and task are clear or the request is unrelated to Reopt.
---

# Start with Reopt

This is optional read-only routing. Never install, sign in, pin rules or run setup for discovery. Keep `--check` and `--dry-run` read-only through any handoff. For unrelated work, select no Reopt skill.

1. Use the request, dependency names, imports and existing link or template filenames. Do not print secrets or load executable config.
2. Identify **who signs in**, **which resource** and **what action**. For “login” alone in a Reopt project, distinguish a customer, a staff member and a developer using the CLI. If still unclear ask the single question that separates them.
3. Recommend one primary workflow with the reason, prerequisites and next safe step. For a multi-product task, order only the necessary handoffs. Load the next skill only for the requested work. When a named skill is missing, identify it and the installed package docs. Never assume the whole collection is installed.

| Intent | First workflow |
|---|---|
| Unknown failure spanning products or versions | `reopt-doctor` |
| Developer session, workspace selection, token or flag | `reopt-cli` |
| MCP connection, OAuth grant, proposal | `reopt-mcp` |
| CRM contact search, import or notes | `reopt-customer` |
| Brandapp link, local dev, sandbox | `reopt-brandapp` |
| Brandapp EAV schema or records | `reopt-eav` |
| Member-managed app tables, forms, pipelines or groups | `reopt-declarations` |
| Customer-facing app, end-user auth, checkout | `brandapp-sdk-install` or `brandapp-sdk-review` |
| Enterprise template, kit setup or JWKS | `workspace-kit-connect` |
| Staff sign-in, delegated or machine access, installed apps | `workspace-sdk-install` or `workspace-sdk-review` |
| Data project settings or credentials | `data-project-config` |
| Analytics transport, identity or consent setup | `data-sdk-install` |
| Product instrumentation or event specifications | `data-sdk-integration` for code, `data-event-catalog` for definitions |
| Missing analytics or an audit | `data-sdk-diagnose` for failure isolation, `data-sdk-review` for a full audit |
| Design system | Matching `opt-*-install` for UI, shell, editor, chat, datagrid, deck, workflow, filemanager, calendar or charts |
| Existing design project | `opt-design-review` for an audit, `opt-project-sync` for CLI-managed files |

Use the project's installed version and the referenced docs. A package in a sibling checkout, a prerelease tag or a command seen in source alone cannot establish availability.
