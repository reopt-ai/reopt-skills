---
name: opt-calendar-install
description: |
  Install or upgrade @reopt-ai/opt-calendar for event scheduling, recurring events, remote calendars, availability and public booking in React. Use opt-ui for simple date inputs. Triggers include "opt-calendar 설치", "리옵트 일정 캘린더 연동", "리옵트 예약 가능 시간 설정".
target: "@reopt-ai/opt-calendar"
targetMinVersion: "1.0.1"
---

# Install opt-calendar

`/opt-calendar-install` sets up the requested calendar or upgrades an existing integration. Inspect the host framework, current version, stylesheet imports and persisted calendar model before changing anything.

**Read-only mode** applies to `--check`, `--dry-run` and analysis-only requests, even alongside write options. Report gaps, proposed changes and unverified checks. Do not write files or markers, install dependencies, run builds, contact services or create bookings.

## Pin rules during installation or upgrade

Read the package's `dist/agent-rules.md` when available, otherwise this skill's `agent-rules.md`. Prefer the app's `AGENTS.md`, fall back to `CLAUDE.md` and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report duplicate or malformed markers without rewriting them.

```
<!-- BEGIN:reopt/opt-calendar-agent-rules -->
…content from source…
<!-- END:reopt/opt-calendar-agent-rules -->
```

## Set up the requested surface

1. Use public npm and the host package manager. Remove only an obsolete project `@reopt-ai:registry=https://npm.pkg.github.com` override. Preserve unrelated settings and ask before changing user or global configuration.
2. Install `@reopt-ai/opt-calendar` with Node 20+ and React / React DOM 19. Import `@reopt-ai/opt-calendar/styles.css` once. Put interactive views behind the client boundary. Standalone calendars need no opt-ui, opt-palette or shell setup. In shell workspaces, check the installed adapter's peer range and use `@reopt-ai/opt-shell/calendar`.
3. Distinguish the event view from booking. Public selectors need `bookingMode="public"` with a schedule and event type. The default full surface includes administration. Authorize writes and check slot availability again on the server before confirmation.
4. Preserve stored CalendarSpec fields and IDs. Use offset-aware instants for timed events, date-only values for all-day events and local wall time with a schedule zone for availability. Check the built-in recurrence engine supports the requested rules.
5. For remote calendars, keep the visible range, pending saves and aborts scoped to one calendar. From 1.1 `Calendar` shows its own loading and error state with `remoteSource`, so remove a duplicate host indicator. For AI integration use `/server` for validation and handlers, `/ai-sdk` for the client hook. Add `ai >=7` for the handler and `zod >=3` for Zod-backed catalog entries only. Keep model credentials server-side and review generated patches before saving.

## Installed documentation

Read the files inside the resolved `@reopt-ai/opt-calendar` package.

| Task | Read |
|---|---|
| Entries, stylesheet and event store | `README.md` §§ Sub-path exports and Event calendar |
| Booking, remote events, accessibility and AI review | `README.md` §§ Booking selector and Production readiness checklist |
| CalendarSpec, recurrence, timezone and remote source contracts | `dist/index.d.ts`, `dist/server.d.ts` |
| Streaming patches and output token limits | `dist/ai-sdk.d.ts`, `dist/server.d.ts`, `CHANGELOG.md` § [1.0.1] |
| Remote status, compact months, the view select and new message keys (1.1+) | `CHANGELOG.md` § [1.1.0] |
| Read-only event dialogs named after the event, provider `locale`, the `close` label (1.2+) | `CHANGELOG.md` § [1.2.0] |

## Verify

Type-check the host and use disposable fixtures. Check keyboard navigation, event positioning after switching zones, all-day dates and availability across a daylight-saving boundary where relevant. For booking, ensure public visitors cannot reach admin actions. Exercise remote failures and AI rejection with mocks. Do not send real invitations or reserve a live slot to test setup.
