# data-event-catalog

Own a consumer project's reopt Data event catalogue beside its code:
`reopt-data.events.json` and its lock, the three-way diff against the server,
authorized pushes, console-conflict recovery, CI drift gates, and the generated
`ReoptEventName` / `ReoptEventProperties` types. For a code-managed project,
use its TypeScript measurement model and release history instead.

## Use when

- declaring or curating event metadata (display name, status, conversion,
  rollup dimensions) and, on data-cli `0.2.0`+, property type / description /
  visibility (`version: 2` files)
- pulling an existing server catalogue into the repository, or reconciling a
  file after someone edited the console
- adding `event verify` as a CI drift gate, or regenerating event types after
  a catalogue change
- checking or releasing a whole `@reopt-ai/data-contract/model` manifest with
  dynamic segments, funnels, metrics and boards

## Other workflows

- transport setup (`data-sdk-install`), measurement planning and call sites
  (`data-sdk-integration`), or a read-only audit (`data-sdk-review`)
- standalone segment creation and static audience membership belong in the console
- project settings, error rules and alerts use `data-project-config`

## What it pins

The `<!-- BEGIN:reopt/data-event-catalog-agent-rules -->` block from this
skill's `agent-rules.md`, until `@reopt-ai/data-cli` ships its own.

## Safety

- The installed `reopt-data --help` is the truth about commands and file
  versions. Published `0.1.0` reads v1 files only and `0.2.0` supports v2
  but has no `model` commands. Model releases use contract `0.18.0`+.
- The first model release takes over the catalogue. Review the whole plan
  and any destructive removals before applying it.
- Never `--force` through a 409 or a refused `pull`; reconcile first.
- A request to draft or inspect a catalogue does not authorize `push --apply`.
