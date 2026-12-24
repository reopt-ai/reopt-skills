# Contributing

Thanks for your interest in improving `reopt-skills`.

## Scope

This repository ships agent skills that target `reopt` engineering
workflows. A good contribution is a skill (or edit) that captures
reusable, organization-specific knowledge an AI agent would not get from
general training data. Prefer sharp operational guidance over generic
explanations.

## Languages

- **All skill content is authored in English**: SKILL.md bodies, READMEs,
  references, command files, commit messages, PR titles/bodies, and
  comments.
- Trigger keywords in `SKILL.md` frontmatter may include non-English
  aliases when that genuinely helps matching (for example, localized
  phrases alongside English). Everything else stays English.

## Skill authoring rules

- Skill names are lowercase kebab-case and **must** match the folder
  name under `skills/`.
- `SKILL.md` frontmatter requires at least `name` and `description`.
  Installer / review skills also declare `target` + `targetMinVersion`,
  cross-checked against `COMPATIBILITY.md`.
- **SKILL.md length budget**: `> 150` lines fails validation, `> 100`
  lines warns. Move API surface, code samples, and per-version detail
  into the target package's `dist/docs/` instead.
- **Marker convention**: every `*-install` / `*-review` skill must embed
  a literal `<!-- BEGIN:reopt/<pkg>-agent-rules -->` marker reference in
  SKILL.md. The validator enforces this.
- Keep `skills/<name>/agent-rules.md` for each marker owner while any
  supported package version lacks the rules file. Make shared fallbacks
  byte-identical. Inspection and preview modes must leave files unchanged.
- Did you push module-side `dist/docs/` and `dist/agent-rules.md` first?
  v2 skills route to those — the skill PR should land after the module
  PR (or together, in a coordinated bump).
- Do not commit zip artifacts. Distribution is via the `skills` CLI,
  which consumes the directory structure directly from git.

## What not to include

- Internal hostnames, dev URLs, or credentials.
- Absolute filesystem paths from a contributor's machine.
- Company-internal acronyms without explanation.
- Binary assets under `skills/<name>/` unless the skill genuinely needs
  them. When in doubt, link to them externally instead.

## Development workflow

```bash
pnpm install --frozen-lockfile  # Node 24
pnpm validate      # Validate skill structure + frontmatter
pnpm verify        # Also test fixtures, public docs and package compatibility
```

See [TESTING.md](./TESTING.md) for release checks, consumer trials and blind routing.

Validation covers the following requirements.

- Every skill directory has a `SKILL.md` with frontmatter `name` and
  `description`.
- `name` matches the directory name.
- `metadata.json` (if present) parses as JSON.
- `requires:` entries point at real skills and do not form a cycle.
- `target` / `targetMinVersion` agree with `COMPATIBILITY.md`.
- SKILL.md is ≤ 150 lines (warns above 100).
- `*-install` / `*-review` skills embed a `BEGIN:reopt/<pkg>-agent-rules`
  marker reference.

## Proposing a change

1. Fork the repository.
2. Create a branch (`feat/<skill-or-change>`).
3. Make changes, run `pnpm validate`.
4. Commit with a focused message (English; explain the **why** in the
   body when the change is non-obvious).
5. Open a pull request against `main`.

### Pull request checklist

- [ ] `pnpm validate` passes.
- [ ] No Korean or other non-English prose slipped into skill content.
- [ ] No internal hostnames or credentials introduced.
- [ ] New skills have index and compatibility rows, English and Korean request examples, and a fallback if they own a marker.
- [ ] PR description explains motivation and testing approach.

## Reporting issues

Use GitHub Issues for bugs, unclear guidance, or requests for new
skills. When reporting a problem, include:

- The skill you invoked and the exact trigger phrase.
- The agent runtime (Claude Code, Codex, Cline, etc.).
- The observed vs. expected behavior.

## License

By contributing, you agree that your contributions will be licensed
under this repository's [MIT License](./LICENSE).
