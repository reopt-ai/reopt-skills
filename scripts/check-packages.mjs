import semver from "semver";
import { catalog } from "./catalog.mjs";
import pins from "./packages.json" with { type: "json" };
import { packages } from "./registry.mjs";

export function drift(name, pin, record) {
  const issues = [];
  for (const tag of ["latest", "next"]) {
    const actual = record.tags[tag];
    if (pin[tag] !== actual) {
      issues.push(
        name + " " + tag + " expected " + (pin[tag] ?? "absent") + ", found " + (actual ?? "absent"),
      );
    }
    if (actual && record.versions[actual]?.deprecated && !pin.legacy)
      issues.push(name + " " + tag + " deprecated");
  }
  return issues;
}

// The enterprise starter is source-only. Its SDK references still use public packages.
function routes(skill) {
  const target =
    skill.fm.target?.split("/")[1] ??
    {
      "data-event-catalog": "data-cli",
      "data-sdk-integration": "data-sdk-client",
      "reopt-brandapp": "cli",
      "reopt-eav": "cli",
      "reopt-mcp": "cli",
    }[skill.name];
  const result = [];
  const doc =
    /\x60(?:node_modules\/)?(?:@reopt-ai\/([\w-]+)\/)?(README\.md|CHANGELOG\.md|shell-llms\.txt|mcp\.json|(?:docs|dist)\/[\w./-]+)\x60/g;
  for (const line of (skill.text + "\n" + (skill.rules ?? "")).split("\n")) {
    const row = line.match(/^\| (opt-[\w-]+) \|/)?.[1];
    for (const [, explicit, path] of line.matchAll(doc)) {
      const name = explicit ?? row ?? target;
      if (!name || path.endsWith("agent-rules.md") || path === "dist/docs/" || path === "docs/") continue;
      let tags = [pins[name]?.use ?? "latest"];
      if (name === "workspace-sdk" && target === "brandapp-sdk") tags = ["brandapp"];
      if (name === "brandapp-sdk") {
        tags =
          path === "docs/superadmin.md"
            ? ["next"]
            : path === "docs/workspace.md"
              ? ["latest"]
              : ["latest", "next"];
      }
      for (const tag of tags) result.push({ name, tag, path });
    }
  }
  return result;
}

export function docs(skills, records) {
  const issues = [],
    checked = new Set();
  for (const skill of skills.values()) {
    for (const { name, tag, path } of routes(skill)) {
      const key = name + "@" + tag + "/" + path;
      if (checked.has(key)) continue;
      checked.add(key);
      const files = records[name]?.[tag]?.files;
      const exists = path.endsWith("/")
        ? files && [...files].some((f) => f.startsWith(path))
        : files?.has(path);
      if (!exists) issues.push(skill.name + " routes to missing " + key);
    }
  }
  if (!checked.size) issues.push("No package docs checked");
  return { issues, count: checked.size };
}

export function checkSurface({ pkg, files }, pin) {
  const issues = [];
  function checkFile(entry) {
    if (typeof entry === "object" && entry) return Object.values(entry).forEach(checkFile);
    if (typeof entry === "string" && !files.has(entry.replace(/^\.\//, "")))
      issues.push(pkg.name + " missing " + entry);
  }
  for (const subpath of pin.exports ?? []) {
    if (!pkg.exports?.[subpath]) issues.push(pkg.name + " missing export " + subpath);
    else checkFile(pkg.exports[subpath]);
  }
  if (pin.bin) {
    if (!pkg.bin?.[pin.bin]) issues.push(pkg.name + " missing bin " + pin.bin);
    else checkFile(pkg.bin[pin.bin]);
  }
  return issues;
}

export function compatibility(skills, records) {
  const issues = [];
  const imports = new Map();
  for (const { text, rules } of skills.values()) {
    // Include concrete consumer imports even when they are absent from the baseline.
    for (const [, pkg, subpath] of (text + "\n" + (rules ?? "")).matchAll(
      /\x60@reopt-ai\/([\w-]+)\/([\w/-]+(?:\.css)?)\x60/g,
    )) {
      if (!imports.has(pkg)) imports.set(pkg, new Set());
      imports.get(pkg).add("./" + subpath);
      if (!pins[pkg]) issues.push("Untracked consumer package " + pkg);
    }
  }
  const selected = (name) => records[name]?.[pins[name]?.use ?? "latest"];
  for (const { name, fm } of skills.values()) {
    if (!fm.target) continue;
    const target = fm.target.split("/")[1];
    const pkg = selected(target)?.pkg;
    if (
      !pkg ||
      !records[target].versions[fm.targetMinVersion] ||
      semver.lt(pkg.version, fm.targetMinVersion)
    ) {
      issues.push(name + " missing or unsupported package baseline " + fm.targetMinVersion);
    }
  }
  for (const [name, pin] of Object.entries(pins)) {
    const { pkg } = selected(name);
    const entries = new Set([...(pin.exports ?? []), ...(imports.get(name) ?? [])]);
    for (const tag of ["latest", "next"]) {
      if (records[name][tag])
        issues.push(...checkSurface(records[name][tag], { ...pin, exports: entries }));
    }
    for (const [peer, range] of Object.entries(pkg.peerDependencies ?? {})) {
      if (!peer.startsWith("@reopt-ai/")) continue;
      const dep = peer.split("/")[1];
      const candidate = dep === "brandapp-sdk" ? pins[dep].next : selected(dep)?.pkg.version;
      // This bin is run in isolation because its optional shell peer targets v1.
      if (
        name === "opt-cli" &&
        dep === "opt-shell" &&
        range === "^1.0.0" &&
        pkg.peerDependenciesMeta?.[peer]?.optional
      )
        continue;
      if (!candidate || !semver.satisfies(candidate, range))
        issues.push(name + " needs " + peer + " " + range + ", reviewed " + candidate);
    }
  }
  const expected = [
    ["opt-shell", "opt-ui", "^4.2.0", "4.2.0"],
    ["opt-workflow", "opt-ui", "^4.0.0", pins["opt-ui"].latest],
    ["data-sdk-client", "data-contract", "0.17.0"],
    ["data-cli", "data-contract", "0.17.0"],
    ["data-sdk-server", "data-contract", "0.19.0"],
    ["cli", "brandapp-sdk", "^4.7.0-rc.40", pins["brandapp-sdk"].next],
    ["brandapp-sdk", "workspace-sdk", pins["workspace-sdk"].brandapp],
  ];
  for (const [owner, dep, range, version = range] of expected) {
    const { pkg } = owner === "brandapp-sdk" ? records[owner].next : selected(owner);
    if (
      pkg.dependencies?.["@reopt-ai/" + dep] !== range ||
      !records[dep].versions[version] ||
      !semver.satisfies(version, range)
    ) {
      issues.push(owner + " requires review for " + dep + " " + range);
    }
  }
  return issues;
}

if (import.meta.main) {
  const mode = process.argv[2] ?? "all";
  if (!["docs", "compat", "drift", "all"].includes(mode)) throw new Error("Unknown check " + mode);
  const run = (name) => mode === "all" || mode === name;
  const skills = catalog();
  const records = await packages(pins, mode !== "drift");
  const issues = [];
  if (run("drift"))
    for (const [name, pin] of Object.entries(pins)) issues.push(...drift(name, pin, records[name]));
  if (run("docs")) {
    const result = docs(skills, records);
    issues.push(...result.issues);
    console.log("Checked " + result.count + " distinct package routes.");
  }
  if (run("compat")) issues.push(...compatibility(skills, records));
  if (issues.length) {
    console.error(issues.join("\n"));
    process.exitCode = 1;
  } else console.log("Passed " + mode + " checks for " + Object.keys(pins).length + " public packages.");
}
