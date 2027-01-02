---
name: opt-filemanager-install
description: |
  Install, upgrade or troubleshoot @reopt-ai/opt-filemanager in React. Connect Brandapp Files, paged storage, signed previews or cross-page upload queues. Triggers include "opt file manager", "파일 매니저 설치", "브랜드앱 파일 관리 연동", "페이지 이동 중 업로드 유지".
target: "@reopt-ai/opt-filemanager"
targetMinVersion: "0.3.0"
---

# opt-filemanager installation

**Read-only mode** applies to `--check`, `--dry-run` and analysis-only requests, even alongside write options. Inspect local files and report gaps, planned changes and unverified checks. Do not write files or markers, install packages, run generators or contact services. Stop before applying setup or verification steps.

For requested changes, edit only the selected app and preserve unrelated work. Keep troubleshooting and examples scoped to the request.

Inspect the existing storage backend, auth boundary, router, file manager and package versions.
For server-only Brandapp Files work, use `brandapp-sdk-install`.

## Pin agent rules

For installation or upgrade, use the package's `dist/agent-rules.md` when present, otherwise this skill's `agent-rules.md`. Prefer `AGENTS.md`, fall back to `CLAUDE.md`, and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report malformed or duplicate markers without rewriting them.

```
<!-- BEGIN:reopt/opt-filemanager-agent-rules -->
…rules…
<!-- END:reopt/opt-filemanager-agent-rules -->
```

## Configure the host

1. Use the host package manager and public npm. Remove only an obsolete project
   `@reopt-ai:registry=https://npm.pkg.github.com` line. Ask before changing user or global config.
2. Check Node 20+ and React / React DOM `^19.0.0`. Install `@reopt-ai/opt-filemanager`.
   It has no required OPT or Brandapp dependencies. Import `@reopt-ai/opt-filemanager/styles.css` once.
   Set `data-opt-filemanager` on a custom layout for tokens and reset styles.
3. Construct the connector in a client component and keep it stable within one user and storage scope.
   Use the mock for demos or tests. For production implement the installed connector contract or use
   the Brandapp adapter below. Advertise only supported operations. Host capability overrides can only
   restrict actions. Enforce permissions and locked folders in the backend too.

## Connect Brandapp Files when requested

- Keep the SDK, secrets, machine authorization and app-wide service tokens on the server.
  See `brandapp-sdk-install` and the installed `@reopt-ai/brandapp-sdk/docs/files.md`.
  In the browser give `createBrandappFilesConnector` a `BrandappFilesClientLike` backed by
  authenticated, operation-specific server routes. Check tenant, ownership, source and destination
  access on every request, including listings, URL refresh and previews. Never expose an open proxy.
- Since 0.2.0 the adapter lists one page per call. Return accurate page metadata. The root uses
  `folderId: null`. Omitting it can list every folder. Enable `search: true` only with folder
  support and a backend that implements `q` across authorized folders. Brandapp SDK 4.6.0 drops `q`.
- Check the type filter end to end. The 0.3.0 adapter sends MIME prefixes such as `image/`.
  Translate these to the Files API's `image/*` form in the server route, preserving exact MIME types.
  If the backend cannot filter, restrict `typeFilter` and explain that local filters cover loaded rows.
- Keep the server's 10 MiB upload guard, quota checks and content restrictions. Surface conflicts
  such as `FILE_IN_USE` and `FOLDER_NOT_EMPTY` without deleting dependent content.

## Preserve navigation and upload behavior

- For paged lists, pass through `nextCursor`, include folders on page one only and reset pagination on
  query changes. Use server sorting for a globally ordered result. The Brandapp adapter's legacy
  `paginate: false` reads ahead only up to `maxPages`.
- Keep expiring preview URLs in `url` with `urlExpiresAt`. Supply `refreshUrls` or expect the controller
  to reload the listing. Reserve `linkUrl` (Brandapp `blobUrl`) for stable shareable links. Omit it
  when sharing is unavailable. Keep signed URLs out of logs, permanent links and router state.
- By default, leaving the manager aborts its transfers. For cross-page uploads in 0.3.0+, call
  `createFileManagerUploads` in a persistent client layout above the changing routes with the manager's connector.
  Configure concurrency on that store. Hide the inner queue when rendering a standalone queue, and set a width on its parent if 16rem is too narrow (0.3.1+).
  Dispose the store when its owner ends or the user or backend changes. A full reload ends transfers.
- Propagate abort signals and real progress when available. A final progress value of 1 can still
  mean server verification. Wait for the upload result before reporting success.

## Installed references

Read the files under `node_modules/@reopt-ai/opt-filemanager/`. The package ships no docs tree.

| Task | Read |
|---|---|
| Setup, connector options, paging and expiry | `README.md` → Quick start, Connectors, Listing contract |
| Custom layouts, previews, deep links, styling | `README.md` → Headless usage, Props worth knowing, Theming |
| Navigation, cancellation, retry and focus | `README.md` → Uploads that outlive the page, Editing and keyboard behavior |
| Upgrade from 0.1.x or 0.2.x, optional client methods | `CHANGELOG.md` → [0.2.0], [0.3.0] and `dist/index.d.ts` |

## Verify

- Type-check and build the host. Check the rules block occurs once. Test a second page, filters,
  stale previews and access denial across users. Confirm no app credential enters the browser.
- Use mock or disposable fixtures for retry, cancellation, checking, navigation and locked folders.
  Confirm an app-owned queue survives route changes and never follows a user switch.
  Never delete real files to verify installation.
