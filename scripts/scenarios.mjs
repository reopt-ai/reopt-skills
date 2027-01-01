import { mkdirSync, mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { expectedPin } from "./agent-rules.mjs";
import { catalog, read, root } from "./catalog.mjs";

export const scenarios = JSON.parse(read(join(root, "tests/scenarios.json")));
export function prepare() {
  const base = mkdtempSync(join(tmpdir(), "reopt-eval-"));
  const tasks = scenarios.map(({ skill, request, files }, i) => {
    const dir = join(base, String(i + 1));
    mkdirSync(dir);
    for (const [path, contents] of Object.entries(files ?? {})) {
      const file = join(dir, path);
      if (!file.startsWith(dir + "/")) throw new Error("Unexpected fixture path");
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, contents);
    }
    return { skill, request, dir };
  });
  writeFileSync(join(base, "tasks.json"), JSON.stringify(tasks, null, 2));
  return base;
}

export function checkFixtures(base) {
  const skills = catalog();
  const errors = [];
  for (const [index, scenario] of scenarios.entries()) {
    const { files = {}, skill, pin } = scenario;
    const expected = expectedPin(skills.get(skill), files, { readOnly: !pin });
    const dir = join(base, String(index + 1));
    const actual = new Set();
    for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      const path = relative(dir, join(entry.parentPath, entry.name));
      if (entry.isFile()) actual.add(path);
      else if (!entry.isDirectory() || !Object.keys(expected).some((f) => f.startsWith(path + "/"))) {
        errors.push(skill + " unexpected fixture entry at " + path);
      }
    }
    for (const path of new Set([...actual, ...Object.keys(expected)])) {
      if (!actual.has(path) || !Object.hasOwn(expected, path) || read(join(dir, path)) !== expected[path]) {
        errors.push(skill + " unexpected fixture change at " + path);
      }
    }
  }
  return errors;
}

if (import.meta.main) {
  const [mode, dir] = process.argv.slice(2).filter((arg) => arg !== "--");
  if (!mode) console.log(prepare());
  else if (mode === "--check" && dir) {
    const errors = checkFixtures(dir);
    if (errors.length) {
      console.error(errors.join("\n"));
      process.exitCode = 1;
    } else console.log("Expected files and bytes for " + scenarios.length + " scenarios.");
  } else throw new Error("Use --check DIR or omit arguments for a fresh fixture.");
}
