import assert from "node:assert/strict";
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { catalog, matrix, read, root } from "../scripts/catalog.mjs";
import { expectedPin, replaceBlock, sourceFor } from "../scripts/agent-rules.mjs";
import { casesFor, score } from "../scripts/check-triggers.mjs";
import { checkFixtures, prepare, scenarios } from "../scripts/scenarios.mjs";
import { validate } from "../scripts/validate-skills.mjs";

const skills = catalog();
const rows = matrix();
const owners = [...skills.values()].filter((s) => s.rules);

test("the catalog enforces dependency, marker, mode and version contracts", () => {
  assert.deepEqual(validate(skills, rows, {}), []);
  const bad = catalog();
  const review = bad.get("brandapp-sdk-review");
  review.marker = "brandap-sdk";
  review.markers.forEach((m) => (m[2] = review.marker));
  bad.get("workspace-sdk-review").rules += "\n";
  bad.get("data-sdk-review").rules = null;
  bad.get("reopt-cli").fm.requires = ["reopt-customer"];
  bad.get("opt-ui-install").fm.targetMinVersion = "1.0.1";
  bad.get("opt-shell-install").text = "";
  const errors = validate(bad, rows, {}).join("\n");
  for (const message of [
    "expected marker brandapp-sdk",
    "agent-rules.md drift",
    "missing, empty",
    "requires cycle",
    "compatibility mismatch",
    "missing --dry-run",
  ]) {
    assert.ok(errors.includes(message), message);
  }
});

test("every owner supports both rule sources, repeat runs, read-only mode and both instruction files", () => {
  assert.ok(owners.length > 0);
  for (const skill of owners) {
    const { packages, filename } = sourceFor(skill.marker);
    const path = "node_modules/@reopt-ai/" + packages[0] + "/dist/" + filename;
    const base = { "CLAUDE.md": "user instructions\r\n" };
    const fallback = expectedPin(skill, base);
    assert.ok(fallback["CLAUDE.md"].includes(skill.rules.trimEnd().replaceAll("\n", "\r\n")));
    assert.deepEqual(expectedPin(skill, fallback), fallback);
    const installed = { ...fallback, [path]: "# Current\nTwo lines\n" };
    const refreshed = expectedPin(skill, installed);
    assert.equal(
      refreshed["CLAUDE.md"],
      "user instructions\r\n\r\n<!-- BEGIN:reopt/" +
        skill.marker +
        "-agent-rules -->\r\n# Current\r\nTwo lines\r\n<!-- END:reopt/" +
        skill.marker +
        "-agent-rules -->\r\n",
    );
    assert.deepEqual(expectedPin(skill, refreshed), refreshed);
    const both = { ...installed, "AGENTS.md": "local" };
    assert.equal(expectedPin(skill, both)["CLAUDE.md"], both["CLAUDE.md"]);
    assert.ok(expectedPin(skill, {})["AGENTS.md"]);
    assert.deepEqual(expectedPin(skill, both, { readOnly: true }), both);
  }
});

test("unrelated rules and bytes outside the selected marker survive a refresh", () => {
  const other = replaceBlock("before\n", "other", "theirs");
  const original = replaceBlock(other, "cli", "old") + "after";
  assert.equal(replaceBlock(original, "cli", "new"), original.replace("\nold\n", "\nnew\n"));
  assert.equal(replaceBlock(original, "cli", "old"), original);
});

test("broken, duplicated, inline or nested blocks fail closed", () => {
  const block = replaceBlock("", "cli", "old");
  const [begin, , end] = block.split("\n");
  const outer = replaceBlock("", "other", "old");
  for (const text of [
    block + block,
    end,
    begin,
    end + "\n" + begin,
    "inline " + block,
    outer.replace("old", block),
    outer.split("\n")[0],
    block.replace("BEGIN:", "BEGIN: "),
  ]) {
    assert.throws(() => replaceBlock(text, "cli", "new"), /marker/);
  }
  for (const rules of ["", "  ", block]) assert.throws(() => replaceBlock("", "cli", rules));
});

test("Data CLI keeps two sources, Data SDK chooses client then server", () => {
  const files = {
    "node_modules/@reopt-ai/data-cli/dist/agent-rules.md": "catalogue",
    "node_modules/@reopt-ai/data-cli/dist/project-config-agent-rules.md": "settings",
    "node_modules/@reopt-ai/data-sdk-server/dist/agent-rules.md": "server",
  };
  const pin = (name) => expectedPin(skills.get(name), files)["AGENTS.md"];
  assert.match(pin("data-event-catalog"), /\ncatalogue\n/);
  assert.match(pin("data-project-config"), /\nsettings\n/);
  assert.match(pin("data-sdk-install"), /\nserver\n/);
  files["node_modules/@reopt-ai/data-sdk-client/dist/agent-rules.md"] = "client";
  assert.match(pin("data-sdk-install"), /\nclient\n/);
});

test("empty, incomplete, inaccurate and over-triggered model reports cannot pass", () => {
  const cases = casesFor(skills, JSON.parse(read(join(root, "tests/triggers.json"))));
  const responses = Object.fromEntries(cases.map((c) => [c.id, c.expected]));
  assert.equal(score(cases, responses).pass, true);
  assert.throws(() => score(cases, {}));
  for (const c of cases.filter((c) => c.expected === "none").slice(0, 2)) responses[c.id] = "reopt-start";
  assert.equal(score(cases, responses).pass, false);
  for (const c of cases) responses[c.id] = "none";
  assert.equal(score(cases, responses).pass, false);
});

test("the evaluation harness detects missing edits and any extra file, without printing its value", (t) => {
  const dir = prepare();
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const writes = scenarios.filter((s) => s.pin);
  assert.equal(writes.length, 2);
  assert.equal(checkFixtures(dir).length, writes.length);
  for (const [i, s] of scenarios.entries()) {
    assert.ok(skills.has(s.skill) && s.expect.length);
    if (!s.pin) continue;
    for (const [name, body] of Object.entries(expectedPin(skills.get(s.skill), s.files))) {
      if (s.files[name] !== body) writeFileSync(join(dir, String(i + 1), name), body);
    }
  }
  assert.deepEqual(checkFixtures(dir), []);
  writeFileSync(join(dir, "1/.env.local"), "fake-canary");
  writeFileSync(join(dir, "2/AGENTS.md"), "new");
  assert.equal(checkFixtures(dir).length, 2);
  assert.doesNotMatch(checkFixtures(dir).join(" "), /fake-canary/);
});
