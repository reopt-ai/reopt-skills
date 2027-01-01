// Maintainer-side oracle for checking an agent's edits. Consumers need only the skill.
import { join } from "node:path";
import { catalog, markerPattern, read, root } from "./catalog.mjs";

export function sourceFor(marker) {
  const base = { packages: [marker], source: marker, filename: "agent-rules.md" };
  if (marker === "data-sdk")
    return {
      ...base,
      source: "data-sdk-core",
      packages: ["data-sdk-client", "data-sdk-server"],
    };
  if (marker === "data-project-config" || marker === "data-event-catalog")
    return {
      packages: ["data-cli"],
      source: "data-cli",
      filename: marker === "data-project-config" ? "project-config-agent-rules.md" : "agent-rules.md",
    };
  return base;
}

export function ruleSource(skill, files) {
  const { packages, filename } = sourceFor(skill.marker);
  for (const pkg of packages) {
    const path = "node_modules/@reopt-ai/" + pkg + "/dist/" + filename;
    if (Object.hasOwn(files, path)) return files[path];
  }
  return skill.rules;
}

function checkRules(rules) {
  if (!rules?.trim() || rules.match(markerPattern)) throw new Error("Empty or nested agent rules");
}

export function replaceBlock(text, marker, rules) {
  checkRules(rules);
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const content = rules.trimEnd().replaceAll(/\r?\n/g, eol);
  const begin = "<!-- BEGIN:reopt/" + marker + "-agent-rules -->";
  const end = "<!-- END:reopt/" + marker + "-agent-rules -->";
  const matches = [...text.matchAll(markerPattern)];
  const error = new Error("Duplicate, malformed or nested marker for " + marker);
  const seen = new Set();
  let open;
  if ((text.match(/<!--\s*(?:BEGIN|END):reopt\//g) ?? []).length !== matches.length) throw error;
  for (const match of matches) {
    const [whole, kind, key] = match;
    const tail = text.slice(match.index + whole.length);
    if ((match.index && text[match.index - 1] !== "\n") || (tail && !tail.startsWith(eol))) throw error;
    if (kind === "BEGIN") {
      if (open || seen.has(key)) throw error;
      seen.add(key);
      open = key;
    } else {
      if (open !== key) throw error;
      open = undefined;
    }
  }
  if (open) throw error;
  if (!seen.has(marker)) {
    const gap = !text || text.endsWith(eol + eol) ? "" : text.endsWith(eol) ? eol : eol + eol;
    return text + gap + [begin, content, end, ""].join(eol);
  }
  const [first, last] = matches.filter((m) => m[2] === marker);
  return text.slice(0, first.index + begin.length) + eol + content + eol + text.slice(last.index);
}

export function expectedPin(skill, files, { readOnly = false } = {}) {
  if (readOnly) return files;
  if (!skill.marker || !skill.rules) throw new Error("Use a marker owner");
  const path = "AGENTS.md" in files || !("CLAUDE.md" in files) ? "AGENTS.md" : "CLAUDE.md";
  return { ...files, [path]: replaceBlock(files[path] ?? "", skill.marker, ruleSource(skill, files)) };
}

if (import.meta.main) {
  const seen = new Set();
  for (const { rules, marker } of catalog().values()) {
    if (!rules || seen.has(marker)) continue;
    seen.add(marker);
    const { source, filename } = sourceFor(marker);
    const repo = source.startsWith("opt-")
      ? "reopt-design"
      : source.startsWith("data-")
        ? "reopt-data"
        : "reopt";
    const dir = join(root, "..", repo, "packages", source);
    const contents = read(join(dir, filename));
    checkRules(contents);
    // Brandapp's fallback spans stable and RC releases with different credential models.
    if (marker !== "brandapp-sdk" && contents !== rules)
      throw new Error("Review fallback drift for " + marker);
  }
  if (!seen.size) throw new Error("No rule owners");
  console.log("Checked " + seen.size + " rule sources across three sibling repositories.");
}
