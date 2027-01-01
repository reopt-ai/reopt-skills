# reopt Skills

`reopt` 엔지니어링 워크플로우를 위한 재사용 가능한 스킬 저장소 — [`skills`](https://skills.sh) CLI를 지원하는 모든 에이전트 런타임(Claude Code, Cursor, Codex, Cline, Gemini CLI 등 15+개)에 설치할 수 있습니다.

> English: see [README.md](./README.md).
>
> 이 스킬들이 대상으로 삼는 모든 패키지는 공개 npm 레지스트리에서 설치할 수 있습니다. GitHub Packages 토큰이나 스코프 전용 `.npmrc` 설정은 필요하지 않습니다.
>
> **v1.x 에서 업그레이드 중이신가요?** 슬림 스킬 재작성에 대한 안내는 [MIGRATION-v2.md](./MIGRATION-v2.md) 참고.

## 빠른 시작

모든 스킬을 에이전트 런타임에 한 번에 설치:

```bash
npx skills add reopt-ai/reopt-skills
```

EAV + CLI prerequisites

```bash
npx skills add reopt-ai/reopt-skills --skill reopt-cli reopt-brandapp reopt-eav
```

스킬 디렉터리 페이지: [`skills.sh/reopt-ai/reopt-skills`](https://skills.sh/reopt-ai/reopt-skills).

## 스킬은 어떻게 동작하나 (v2)

Package adoption and installed documentation

> `reopt-start` · `reopt-doctor` · reviews · `--check` · `--dry-run` → read-only, including prerequisites and marker files.

1. **AGENTS.md 에 marker 블록을 박는다** — 컨슈머 프로젝트의 `AGENTS.md` (없으면 `CLAUDE.md`) 에 `<!-- BEGIN:reopt/<pkg>-agent-rules -->` … `<!-- END:reopt/<pkg>-agent-rules -->` 마커 사이에 모듈 가이드 블록을 추가합니다. 재설치나 버전 업그레이드 시 마커 사이만 교체되고 바깥 텍스트는 보존됩니다 (Next.js 16.2+ 가 쓰는 패턴과 동일).
2. **모듈 docs 로 라우팅한다** — 각 `@reopt-ai/*` 패키지가 자기 docs 를 출판합니다 — `dist/docs/` (opt-ui / opt-datagrid / opt-editor), 최상위 `docs/` (brandapp-sdk, workspace-sdk, opt-deck), 또는 `README.md` / `shell-llms.txt` (cli, opt-chat, opt-shell). SKILL.md 는 API 표면을 복제하지 않고, "어떤 상황에 어느 docs 파일을 보라"는 라우팅만 제공합니다. 모듈 docs 는 설치된 버전에 핀 고정되지만, 스킬은 그렇지 않습니다.

스킬에 남는 것은 모듈 안에 둘 수 없는 컨슈머 프로젝트 설정뿐입니다 — 레거시 레지스트리 설정 정리, env 네임스페이스 규칙, peer deps, requires 체인, 파괴적 변경 가드레일, 보안 규칙.

Rule priority — installed `dist/agent-rules.md` → bundled `agent-rules.md`. Data project settings use `dist/project-config-agent-rules.md`.

## 스킬 목록

### Getting started

| Skill | Scope |
| --- | --- |
| [`reopt-start`](./skills/reopt-start/) | Choose the right Reopt workflow by user, resource and task. |
| [`reopt-doctor`](./skills/reopt-doctor/) | Inspect versions, configuration and rule drift across packages without changes. |

### CLI 워크플로우

`reopt` CLI 자체에 대한 가이드. CLI는 공개 npm 패키지입니다.

| 스킬 | 다루는 내용 |
| --- | --- |
| [`reopt-cli`](./skills/reopt-cli/) | 다른 reopt 스킬이 가장 먼저 로드하는 베이스라인 — auth(`login`/`status`/`logout`), 글로벌 플래그, MCP, `config get/set`, 종료 코드, 자격증명 처리 규칙. 공유되는 `reopt/cli-agent-rules` 블록을 박습니다. |
| [`reopt-mcp`](./skills/reopt-mcp/) | Choose remote OAuth or local stdio, inspect permissions and distinguish proposals from writes. |
| [`reopt-customer`](./skills/reopt-customer/) | Resolve masked customer identities, preview imports and recover partial batches. |
| [`reopt-brandapp`](./skills/reopt-brandapp/) | `brandapp list` / `link` / `unlink` / `doctor` / `term list`, `init`을 통한 프로젝트 스캐폴딩, 오프라인 `dev` + `seed` 흐름, 샌드박스 `env list/create/use/destroy`. |
| [`reopt-eav`](./skills/reopt-eav/) | EAV 스키마 라이프사이클 — `status` / `sync` / `pull` / `diff`, 마이그레이션 `plan` / `migrate` / `history` / `verify`, safe-mode와 `--delete-orphans --force` 가드레일. |
| [`reopt-declarations`](./skills/reopt-declarations/) | `reopt form / table / pipeline / post-group / product-group` · `inventory` · `limits` · `diff` → `push --if-revision` |

### Brandapp SDK 통합

`@reopt-ai/brandapp-sdk` 를 사용하는 컨슈머 프로젝트용. **컨슈머 앱 내부**에서 동작하며 CLI 와 무관합니다.

| 스킬 | 다루는 내용 |
| --- | --- |
| [`brandapp-sdk-install`](./skills/brandapp-sdk-install/) | `reopt/brandapp-sdk-agent-rules` 블록을 박고 레거시 registry override를 제거한 뒤 env namespace + peer를 설정. Auth, EAV, 구독 webhook, Plans checkout, Files, logout, CMS, 오류 처리는 설치된 모듈 docs로 라우팅. |
| [`brandapp-sdk-review`](./skills/brandapp-sdk-review/) | Auth · EAV · React Query · AI · Files · Webhooks · Platform API (stable / RC) |

### Data SDK 통합

브라우저·서버 분석 이벤트를 reopt Data로 보내는 외부 컨슈머 프로젝트용입니다. SDK 자체를 개발하는 내부 워크플로는 `reopt-data` 저장소에서만 관리하며 여기에는 배포하지 않습니다.

| 스킬 | 다루는 내용 |
| --- | --- |
| [`data-sdk-install`](./skills/data-sdk-install/) | 공개 client/server 제품군 설치·업그레이드. Next.js App Router를 우선 지원하며 요청 스코프 identity, bootstrap, first-party ingest, consent, 선택적 devtool을 연결합니다. |
| [`data-sdk-integration`](./skills/data-sdk-integration/) | Typed events · consent · `forward()` · `deleteVisitors()` · funnel verification |
| [`data-event-catalog`](./skills/data-event-catalog/) | 이벤트·속성 명세, 카탈로그·lock 파일, 서버 동기화, drift·충돌 복구, 생성 타입을 관리합니다. SDK 설치와 독립적으로 동작합니다. |
| [`data-sdk-review`](./skills/data-sdk-review/) | package version, credential boundary, Next.js proxy/bootstrap, identity, consent, delivery, devtool 노출을 읽기 전용으로 감사합니다. |
| [`data-project-config`](./skills/data-project-config/) | Compare and sync project settings, error rules and alerts with environment-specific locks. |
| [`data-sdk-diagnose`](./skills/data-sdk-diagnose/) | Trace missing or duplicate events, attribution, delivery queues and error symbols. |

### 워크스페이스 키트

`@reopt-ai/workspace-kit` 위의 회사 사이트용 — [`reopt-ai/reopt-enterprise`](https://github.com/reopt-ai/reopt-enterprise)의 `apps/starter` 사본. 키트는 자기 문서를 갖고 있고, 이 스킬은 프로젝트 **밖**에서 일어나는 일을 다룹니다.

| 스킬 | 다루는 내용 |
| --- | --- |
| [`workspace-sdk-install`](./skills/workspace-sdk-install/) | `@reopt-ai/workspace-sdk` · `/connect` · `/machine` · `/forms` · `/installation` · MCP · `/testing` |
| [`workspace-sdk-review`](./skills/workspace-sdk-review/) | Audit staff and machine permissions, webhooks, installations and Bridge tickets. |
| [`workspace-kit-connect`](./skills/workspace-kit-connect/) | 개발 모드로 돌던 사이트를 실제 리옵트 워크스페이스에 연결합니다 — 플랫폼 콘솔의 워크스페이스 앱 연동(운영 도메인 한 번 입력), 복사해 넣는 설정값 블록, 앱의 서명 키, 공개키 주소의 응답별 의미, 콘솔의 연결 상태 세 칸. |

### 패키지 설치 / 업그레이드

`@reopt-ai/opt-*` 컴포넌트 패키지를 사용하는 컨슈머 프로젝트용.

| 스킬 | 다루는 내용 |
| --- | --- |
| [`opt-ui-install`](./skills/opt-ui-install/) | Tailwind v4 + `OptThemeProvider` + 선택적 app-frame CSS + Block CLI (`opt-cli block add/doctor`). |
| [`opt-editor-install`](./skills/opt-editor-install/) | Editor 컴포넌트 + 레시피 + 2.0 schema/data migration gate + 선택적 AI 스트리밍 (`--with-ai`). |
| [`opt-chat-install`](./skills/opt-chat-install/) | AI SDK 7 엔드포인트 + Conversation 스캐폴드 + 1.1 native-form `PromptInput` 계약. |
| [`opt-datagrid-install`](./skills/opt-datagrid-install/) | 설치 / 업그레이드 / glide-data-grid·ag-grid·react-data-grid·MUI DataGrid 에서의 마이그레이션. |
| [`opt-shell-install`](./skills/opt-shell-install/) | 제품 프레임 레이어 (구 opt-harness): workspace 레시피, document-level policy, 저장되는 preference/shortcut, adapter, state boundary. 필수 peer: opt-palette; 선택 adapter peer: opt-datagrid·opt-editor·opt-calendar. |
| [`opt-deck-install`](./skills/opt-deck-install/) | `DeckEditor` · `DeckViewer` · CanvasKit · `opt-deck-pptx` · headless rendering |
| [`opt-workflow-install`](./skills/opt-workflow-install/) | `WorkflowEditor` · `WorkflowHost` · `/simulate` · AI proposal preview |
| [`opt-filemanager-install`](./skills/opt-filemanager-install/) | `FileManager` · Brandapp Files · `nextCursor` · `refreshUrls` · `createFileManagerUploads` |
| [`opt-design-review`](./skills/opt-design-review/) | Audit design package compatibility, theme, accessibility and client/server boundaries. |
| [`opt-calendar-install`](./skills/opt-calendar-install/) | Set up calendars, recurring events, availability, public booking and AI review. |
| [`opt-charts-install`](./skills/opt-charts-install/) | Integrate accessible charts, theme tokens, time ranges and deck adapters. |
| [`opt-project-sync`](./skills/opt-project-sync/) | Link a Creative project, preview page changes and handle sync conflicts. |

## 어떤 스킬을 골라야 하나

두 축으로 결정합니다.

- **무엇을 다루는가** — `reopt` CLI 자체인지, 컨슈머 앱 안의 `@reopt-ai/*` 패키지 코드인지.
- **어느 단계인가** — 처음 설치하는 것인지, 이미 쓰고 있는 코드를 감사하는 것인지.

| 하고 싶은 것 | 사용할 스킬 |
| --- | --- |
| CLI 인증, 글로벌 플래그 설정, 자격증명 관리 | `reopt-cli` |
| 디렉터리를 brandapp 에 link, 오프라인 dev 서버, 샌드박스 env 관리 | `reopt-brandapp` |
| EAV 스키마 diff / sync / pull / 마이그레이션 | `reopt-eav` |
| Next.js 앱에 `@reopt-ai/brandapp-sdk` 를 처음 도입 | `brandapp-sdk-install` |
| 이미 SDK 를 쓰는 앱의 안티패턴 감사 | `brandapp-sdk-review` |
| 컨슈머 앱에 reopt Data 분석 도입 | `data-sdk-install` |
| reopt Data 이벤트 카탈로그 명세·동기화 관리 | `data-event-catalog` |
| 기존 reopt Data SDK 통합 감사 | `data-sdk-review` |
| `opt-*` 컴포넌트 패키지 (opt-shell 제품 프레임 포함) 도입 또는 업그레이드 | 해당 `opt-*-install` 스킬 |

## 일반적인 도입 순서

신규 Brandapp + Next.js 컨슈머 기준:

1. `reopt-cli` — `reopt login` 으로 로그인.
2. `reopt-brandapp` — 프로젝트 `link`; 필요 시 dev 서버 부트스트랩을 위해 `init`.
3. `reopt-eav` — `eav.schema.ts` 작성 후 `eav sync` 로 게시.
4. `brandapp-sdk-install` — agent-rules 블록을 박고 레거시 레지스트리 override를 정리한 뒤, 모듈 docs 를 따라 SDK + Better Auth 라우트 핸들러 연결.
5. (시간이 흐른 뒤) `brandapp-sdk-review` — SDK 가 발전함에 따라 주기적으로 감사.

`reopt-brandapp init` 과 `brandapp-sdk-install` 은 **중복이 아니라 보완 관계**입니다. `init` 은 **개발 모드 파일**(`.env.development`, `reopt.seed.ts`, `lib/dev-server.ts`, `instrumentation.ts`, `package.json` 의 `dev:local` 스크립트, `.gitignore` 의 `.reopt/`)을 작성하고, `brandapp-sdk-install` 은 레거시 프로젝트 레지스트리 override를 정리한 뒤 **SDK 앱 코드**를 모듈 docs 에 따라 작성합니다(`.env.local`, `lib/sdk.ts`, `lib/auth*.ts`, auth 라우트 핸들러, 선택적 webhook). 로컬 개발까지 가능한 신규 프로젝트를 만들려면 둘 다 실행하세요.

reopt Data는 기존 프로젝트와 자격증명을 준비한 뒤 `data-sdk-install`을 실행하고, 릴리스·업그레이드 게이트로 `data-sdk-review`를 사용합니다. 공개 스킬은 원격 Data 리소스를 만들지 않으며 내부 SDK 기여자 루프를 포함하지 않습니다.

## 구조

각 스킬은 `skills/<skill-name>/` 아래 자체 디렉터리에 있습니다.

- `SKILL.md` — 에이전트용 지침 (필수, YAML frontmatter 포함, 150줄 이하).
- `agent-rules.md` — 전환기 폴백 마커 블록 소스.
- `README.md` — 기여자용 요약 (선택).
- `metadata.json` — 가벼운 카탈로그 메타데이터 (선택).

`command/`, `references/`, `scripts/` 같은 하위 디렉터리는 v2 에서 폐지되었습니다. 장문 콘텐츠는 타깃 패키지의 docs (`dist/docs/`, 최상위 `docs/`, 또는 패키지에 따라 `README.md` / `shell-llms.txt`) 에 둡니다.

## 개발

```bash
pnpm install --frozen-lockfile
pnpm validate    # 스킬 구조 / frontmatter / 줄수 예산 / 마커 컨벤션 검증
pnpm verify
```

`pnpm sync:cli` 는 reopt 내부 메인테이너 전용입니다 — [AGENTS.md](./AGENTS.md) 참고.

## 라이선스

[MIT](./LICENSE)
