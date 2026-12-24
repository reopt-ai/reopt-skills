import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

if (typeof import.meta.main !== "boolean")
  throw new Error("Use Node 24.2 or newer for the maintenance scripts.");

export const root = join(import.meta.dirname, "..");
export const read = (file) => readFileSync(file, "utf8");
export const markerPattern = /<!-- (BEGIN|END):reopt\/([a-z0-9]+(?:-[a-z0-9]+)*)-agent-rules -->/g;

// A single target can expose distinct workflows, and two SDKs can share a block.
export function expectedMarker({ name, fm }) {
  if (name === "data-event-catalog" || name === "data-project-config") return name;
  if (fm.target === "@reopt-ai/data-sdk-client") return "data-sdk";
  if (typeof fm.target === "string") return fm.target.split("/")[1];
  if (fm.requires?.includes?.("reopt-cli")) return "cli";
}

export function catalog(dir = root) {
  const base = join(dir, "skills");
  const entries = readdirSync(base, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort();
  return new Map(
    entries.map((name) => {
      const file = (filename) => join(base, name, filename);
      const text = read(file("SKILL.md")).replaceAll("\r\n", "\n");
      const header = text.match(/^---\n([\s\S]*?)\n---\n/);
      if (!header) throw new Error(name + " has no YAML frontmatter");
      const fm = parse(header[1], { uniqueKeys: true });
      const rules = existsSync(file("agent-rules.md")) ? read(file("agent-rules.md")) : null;
      const markers = [...text.matchAll(markerPattern)];
      return [name, { name, fm, text, markers, marker: markers[0]?.[2], rules, file }];
    }),
  );
}

export function matrix(dir = root) {
  const table = read(join(dir, "COMPATIBILITY.md")).split("## Drift checklist")[0];
  const rows = new Map();
  for (const row of table.matchAll(/^\| `([a-z0-9-]+)` \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm)) {
    const [, name, pkg, min, verified] = row;
    if (rows.has(name)) throw new Error("Duplicate matrix entry for " + name);
    rows.set(name, {
      target: pkg.match(/^`([^\x60]+)`$/)?.[1],
      min: min.match(/^\*\*([^*]+)\*\*$/)?.[1],
      verified,
    });
  }
  return rows;
}
