---
name: opt-chat-install
description: |
  Install or upgrade @reopt-ai/opt-chat. Connect AI SDK 7, migrate PromptInput and Conversation, or integrate Eve messages, document mentions, tool approvals and streaming code. Triggers include "opt-chat 설치", "리옵트 AI 채팅 연동", "채팅 입력창 마이그레이션".
target: "@reopt-ai/opt-chat"
targetMinVersion: "2.0.0"
---

# opt-chat Install

**Read-only mode** applies to `--check`, `--dry-run` and analysis-only requests, even alongside write options. Inspect local files and report gaps, planned changes and unverified checks. Do not write files or markers, install packages, run generators or contact services. Stop before applying setup or verification steps.

For requested changes, edit only the selected app and preserve unrelated work. Keep troubleshooting and examples scoped to the request.

opt-chat ships **no** `dist/docs/` — read `node_modules/@reopt-ai/opt-chat/README.md` before writing code.

## Invocation

```
/opt-chat-install              # Auto-branch (missing → init, installed → upgrade)
/opt-chat-install --upgrade    # Explicit upgrade
/opt-chat-install --check      # Analyze only
```

## Pin rules during installation or upgrade

Use the installed package's `dist/agent-rules.md` when present, otherwise this skill's `agent-rules.md`. Prefer the consumer's `AGENTS.md`, fall back to `CLAUDE.md`, and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report malformed or duplicate markers without rewriting them.

```
<!-- BEGIN:reopt/opt-chat-agent-rules -->
…content from source…
<!-- END:reopt/opt-chat-agent-rules -->
```

## Consumer setup

1. **Public npm registry** — no token or scoped `.npmrc` entry is required. Inspect the project `.npmrc` and `npm config get @reopt-ai:registry`; if the scope still resolves to GitHub Packages, remove only the legacy project entry `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve unrelated registry/auth settings, and ask before changing user/global npm config.

2. **Prereqs** — Node 22+, React and React DOM 19, an AI SDK v7 endpoint (`ai` 7 and `@ai-sdk/react` 4 are direct dependencies, `^7.1.15` and `^4.0.211` from 2.4; align the host's own copies). Node 20 hosts must stay on 1.1.x until runtime and CI upgrade. No Tailwind peer is required. Resolve optional peers only for used entries. `/jsx-preview` needs `react-jsx-parser`, `/flow` needs `@xyflow/react`, and `/eve` (2.1+) uses the types of `eve >=0.84.0`. The 2.x root reaches none of these.

3. **App wiring** — properties of the consumer app:
   - Styles: `import "@reopt-ai/opt-chat/styles.css"` at the app root whenever `CodeBlock` (and so `ToolInput` / `ToolOutput`) can render — opt-ui's global CSS shares only the keyframes and has no `.shiki` dual-theme rules, so loading opt-ui is not a substitute.
   - Formulas (2.5+): `import "@reopt-ai/opt-chat/katex.css"` when answers can contain `$$` math, otherwise each formula shows twice. Import it in the module that renders the chat to keep it out of the first page's CSS, and remove any KaTeX stylesheet the app added itself.
   - AI endpoint route (e.g. `app/api/chat/route.ts`) returning a Vercel AI SDK stream.
   - Render messages inside Conversation and keep the PromptInput form outside the scrolling history.

4. **1.1 upgrade scan** — `PromptInput` now renders a native `<form>` (never nest it in another form); replace removed StickToBottom-era Conversation props (`initial`, `resize`) with `autoScroll`, `scrollEdgeThreshold`, `scrollPreviousItemPeek`, or `scrollMargin`. Pass native AI SDK tool-part approval states/objects rather than maintaining a parallel status model.

5. **2.0 upgrade scan** — (a) `ToolState` is removed (TS2305): import `ConfirmationState`, which 2.0 exports and which is identical to `ConfirmationProps["state"]` (that type works on 1.1.x and 2.0 alike); never substitute `ToolPartState` — it holds only two of the seven members. (b) `JSXPreview` / `JSXPreviewContent` / `JSXPreviewError` / `useJSXPreview` and their props types left the root — import them from `@reopt-ai/opt-chat/jsx-preview`. (c) Move CI and runtime to Node 22. (d) Import `styles.css` (above). Streamdown plugins (code, math, mermaid, shiki) now load on demand; `preloadStreamdownPlugins()` is optional. The 2.0 detail lives only in `CHANGELOG.md` § `[2.0.0]`, which omits the Node 22 bump.

6. **2.1+ composer** — return or await `session.handleSubmit` in submit wrappers so failed sends restore drafts. Touch Enter inserts a line break. If the app supplies `onError` for rejected files, it owns error display. Prefer 2.1.1+ for IME commit handling.
7. **2.2+ references** — support prompts containing only references. Read `source-url` parts from the newest user message on the server and resolve allowed documents under the caller's permissions before adding model context. Never blindly fetch a submitted URL or assume the model already has the content.
8. **2.4+ upgrade scan** — on mouse devices `MessageActions` on earlier messages stay hidden until hover or focus. Pass `alwaysVisible` where an action such as retry must stay visible. `styles.css` no longer insets messages by 14px, so check layouts that relied on it.

## Route to module docs

opt-chat ships **no** `dist/docs/`. Route to `node_modules/@reopt-ai/opt-chat/README.md` sections (and `CHANGELOG.md`).

| Task signal | Read |
|---|---|
| Quick start + composition (Conversation / Message / PromptInput) | `README.md` §§ Quick start, Component catalog |
| Hooks (`useChatSession`), part renderers, input (Attachments / SpeechInput / ModelSelector), streaming | `README.md` § Component catalog |
| Styling / CSS imports (`styles.css`, `katex.css`) | `README.md` § Styles |
| Lazy Streamdown plugins (`preloadStreamdownPlugins`, `useStreamdownPlugins`) | `README.md` § Install, the Markdown subsection after Optional peers |
| `ToolGroup`, `PromptInput disabled` (2.0) | `README.md` § "Compact operation history" |
| Flow / agent-graph Canvas (`/flow`), JSXPreview (`/jsx-preview`) + optional peers | `README.md` §§ Optional peers, Flow |
| Eve agent sessions, execution traces, scrolling, questionnaire and submit handling (2.1+) | `README.md` §§ eve, Execution state and structured parts, Questions, model controls, and submission, Conversation history |
| Document mentions and prompt references (2.2+) | `README.md` § References, `CHANGELOG.md` § [2.2.0] |
| Message slots, code diff lines, questionnaire shortcuts, attachment retry (2.3+) | `CHANGELOG.md` § [2.3.0] and `dist/index.d.ts` |
| Date markers, message bubbles and reactions, unavailable questionnaire options (2.4+) | `README.md` § Component catalog, `CHANGELOG.md` § [2.4.0] |
| opt-ui token / design-system integration | `README.md` § Design system integration |
| Version migration / breaking changes | `CHANGELOG.md` § `[2.0.0]` (2.0 detail lives only there); `README.md` §§ "Migration 1.0 → 1.1", "Migration 0.1 → 0.2" |

## Pipeline (auto-branch)

| # | Step | Init | Upgrade |
|---|---|---|---|
| 1 | Detect current state | ✓ | ✓ |
| 2 | Public-registry preflight + legacy override cleanup | ✓ | ✓ |
| 3 | Install / update package | ✓ | ✓ |
| 4 | Styles import check (`styles.css`) | ✓ | ✓ |
| 5 | AI SDK endpoint check | ✓ | – |
| 6 | Generate default Chat component | ✓ | – |
| 7 | Breaking-change edits | – | ✓ |
| 8 | Verify + summary | ✓ | ✓ |

## Safety

- Never upgrade without an impact scan.
- Apply breaking-change edits in logical groups.
- Do not finish until `tsc --noEmit` passes.
- **Never commit** — do not commit or push without an explicit request from the user.

## Verify

1. `npx tsc --noEmit` passes.
2. Verify a streamed turn with text and code, retry after failure and IME input. If formulas are supported, check that `$$x^2$$` shows once. When enabled, test touch send, reference-only requests and denied document access. In 2.3 check Ctrl/⌘+Enter in questionnaires against app shortcuts.
