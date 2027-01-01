import { existsSync } from "node:fs";
import { join } from "node:path";
import semver from "semver";
import { catalog, expectedMarker, markerPattern, matrix, read, root } from "./catalog.mjs";

export function validate(skills, rows, indexes) {
  const failures = [];
  const shared = new Map();
  if (!skills.size) failures.push("No skills found");
  for (const name of rows.keys()) {
    if (!skills.has(name)) failures.push("Unknown skill in compatibility matrix " + name);
  }

  for (const [name, { fm, text, marker, markers, rules, file }] of skills) {
    const fail = (message) => failures.push(name + ": " + message);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || fm.name !== name)
      fail("invalid skill name or directory");
    if (typeof fm.description !== "string" || !fm.description.trim()) fail("missing description");
    if ("requires" in fm && !Array.isArray(fm.requires)) fail("requires must be a list");
    const deps = Array.isArray(fm.requires) ? fm.requires : [];
    for (const dep of deps) if (!skills.has(dep)) fail("unknown prerequisite " + dep);
    const row = rows.get(name);
    if (!row) fail("missing compatibility row");
    const standard = /-(install|review)$/.test(name);
    if (standard || "target" in fm || "targetMinVersion" in fm || row?.min) {
      if (!/^@reopt-ai\/[a-z0-9-]+$/.test(fm.target) || !semver.valid(fm.targetMinVersion))
        fail("invalid target or minimum");
      if (fm.target !== row?.target || fm.targetMinVersion !== row?.min) fail("compatibility mismatch");
    }

    if (existsSync(file("metadata.json"))) {
      try {
        JSON.parse(read(file("metadata.json")));
      } catch (error) {
        fail("invalid metadata.json " + error.message);
      }
    }
    for (const [index, contents] of Object.entries(indexes)) {
      if (contents.split("](./skills/" + name + "/)").length !== 2) fail("expected one entry in " + index);
    }
    const lines = text.trimEnd().split("\n").length;
    if (lines > 150) fail("SKILL.md exceeds 150 lines");
    else if (lines > 100) console.warn(name + " has " + lines + " lines");
    if (
      !text
        .split(/\n\n/)
        .some((p) => p.includes("--check") && p.includes("--dry-run") && /read-only/i.test(p))
    ) {
      fail("missing --dry-run and --check read-only guidance");
    }

    const expectedName = expectedMarker({ name, fm });
    if (marker !== expectedName) fail("expected marker " + (expectedName ?? "none"));
    if (standard || rules !== null || markers.length > 1 || (marker && !deps.length)) {
      const expected =
        marker === "data-project-config" ? "dist/project-config-agent-rules.md" : "dist/agent-rules.md";
      for (const ref of ["AGENTS.md", "CLAUDE.md", expected])
        if (!text.includes(ref)) fail("missing rule path " + ref);
      if (
        markers.length !== 2 ||
        markers[0][1] !== "BEGIN" ||
        markers[1][1] !== "END" ||
        markers[1][2] !== marker
      ) {
        fail("expected one matching marker pair");
      }
      if (!rules?.trim() || rules.match(markerPattern)) fail("missing, empty or nested fallback rules");
      const owner = shared.get(marker);
      if (owner && owner.rules !== rules) fail("agent-rules.md drift from " + owner.name);
      shared.set(marker, { name, rules });
    } else if (
      marker &&
      (markers[0][1] !== "BEGIN" ||
        !deps.some((dep) => skills.get(dep)?.marker === marker && skills.get(dep).rules))
    ) {
      fail("marker reference needs a matching prerequisite");
    }
  }

  const done = new Set();
  function visit(name, stack) {
    if (stack.includes(name)) return failures.push("requires cycle " + [...stack, name].join(" -> "));
    if (done.has(name)) return;
    const deps = skills.get(name)?.fm.requires;
    if (Array.isArray(deps)) for (const dep of deps) visit(dep, [...stack, name]);
    done.add(name);
  }
  for (const name of skills.keys()) visit(name, []);
  return failures;
}

if (import.meta.main) {
  const skills = catalog();
  const indexes = Object.fromEntries(
    ["README.md", "README_KO.md"].map((name) => [name, read(join(root, name))]),
  );
  const failures = validate(skills, matrix(), indexes);
  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
  } else console.log("Validated " + skills.size + " skills.");
}
