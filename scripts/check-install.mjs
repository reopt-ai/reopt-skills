import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catalog, read, root } from "./catalog.mjs";

const cli = join(root, "node_modules/skills/bin/cli.mjs");
const skills = catalog();
const temp = mkdtempSync(join(tmpdir(), "reopt-install-"));

function verifyFiles(installed, expected, agent) {
  assert.deepEqual(readdirSync(installed).sort(), [...expected].sort(), agent);
  for (const name of expected) {
    const skill = skills.get(name);
    for (const file of skill.rules ? ["SKILL.md", "agent-rules.md"] : ["SKILL.md"]) {
      assert.equal(
        read(join(installed, name, file)),
        read(skill.file(file)),
        agent + " " + name + "/" + file,
      );
    }
  }
}

try {
  for (const [agent, project, workflow] of [
    ["codex", ".agents", "reopt-eav"],
    ["cursor", ".agents", "reopt-customer"],
    ["claude-code", ".claude", "data-sdk-integration"],
  ]) {
    const cwd = join(temp, agent);
    const home = join(cwd, "home");
    mkdirSync(home, { recursive: true });
    const instructions = join(cwd, "AGENTS.md");
    const original = "Keep the project's instructions intact.\n";
    writeFileSync(instructions, original);
    const installed = join(cwd, project, "skills");

    function install(...args) {
      execFileSync(process.execPath, [cli, "add", root, "--agent", agent, "--skill", ...args, "--yes"], {
        cwd,
        timeout: 30000,
        env: { PATH: process.env.PATH, HOME: home, CI: "1", DISABLE_TELEMETRY: "1", DO_NOT_TRACK: "1" },
      });
      assert.equal(read(instructions), original, agent + " changed the consumer instructions");
    }

    // Test the documented subset first, then make sure a refresh retains unrelated skills.
    const selected = [...skills.get(workflow).fm.requires, workflow];
    install(...selected);
    verifyFiles(installed, selected, agent);
    install("*", "--copy");
    verifyFiles(installed, [...skills.keys()], agent);
    install(...selected, "--copy");
    verifyFiles(installed, [...skills.keys()], agent);
    console.log(
      agent + " installed " + skills.size + " skills and refreshed " + workflow + " with prerequisites.",
    );
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
