import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catalog, read, root } from "./catalog.mjs";

const cli = join(root, "node_modules/skills/bin/cli.mjs");
const skills = catalog();
const temp = mkdtempSync(join(tmpdir(), "reopt-install-"));
try {
  for (const [agent, project] of [
    ["codex", ".agents"],
    ["cursor", ".agents"],
    ["claude-code", ".claude"],
  ]) {
    const cwd = join(temp, agent);
    const home = join(cwd, "home");
    mkdirSync(home, { recursive: true });
    execFileSync(
      process.execPath,
      [cli, "add", root, "--agent", agent, "--skill", "*", "--copy", "--yes"],
      {
        cwd,
        timeout: 30000,
        env: {
          PATH: process.env.PATH,
          HOME: home,
          CI: "1",
          DISABLE_TELEMETRY: "1",
          DO_NOT_TRACK: "1",
        },
      },
    );
    const installed = join(cwd, project, "skills");
    assert.deepEqual(readdirSync(installed).sort(), [...skills.keys()], agent);
    for (const [name, skill] of skills) {
      for (const file of skill.rules ? ["SKILL.md", "agent-rules.md"] : ["SKILL.md"]) {
        assert.equal(
          read(join(installed, name, file)),
          read(skill.file(file)),
          agent + " " + name + "/" + file,
        );
      }
    }
    console.log(agent + " installed " + skills.size + " intact skills.");
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
