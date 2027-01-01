import assert from "node:assert/strict";
import test from "node:test";
import { checkSurface, docs, drift } from "../scripts/check-packages.mjs";
import { verifyIntegrity } from "../scripts/registry.mjs";

test("stable and next changes, including disappearing tags, require review", () => {
  const pin = { latest: "1.0.0", next: "1.1.0-rc.1" };
  assert.equal(drift("sdk", pin, { tags: pin, versions: {} }).length, 0);
  assert.equal(drift("sdk", pin, { tags: { latest: "1.1.0" }, versions: {} }).length, 2);
  assert.throws(() => verifyIntegrity(Buffer.from("different bytes"), "sha512-wrong"));
});

test("a declared export without its types or a missing executable fails", () => {
  const pkg = {
    name: "kit",
    exports: { ".": { import: "./index.js", types: "./index.d.ts" } },
    bin: { kit: "bin.js" },
  };
  const pin = { exports: ["."], bin: "kit" };
  const files = new Set(["index.js"]);
  assert.equal(checkSurface({ pkg, files }, pin).length, 2);
  files.add("bin.js").add("index.d.ts");
  assert.deepEqual(checkSurface({ pkg, files }, pin), []);
});

test("doc checks distinguish package, version, directory and fallback paths", () => {
  const skill = {
    name: "brandapp-sdk-install",
    fm: { target: "@reopt-ai/brandapp-sdk" },
    text: "`docs/workspace.md` `docs/superadmin.md` `@reopt-ai/opt-ui/dist/docs/02-components/`",
    rules: "`docs/api-reference.md`",
  };
  const files = (...names) => ({ files: new Set(names) });
  const records = {
    "brandapp-sdk": {
      latest: files("docs/workspace.md", "docs/api-reference.md"),
      next: files("docs/superadmin.md"),
    },
    "opt-ui": { latest: files("dist/docs/02-components/index.md") },
  };
  const result = docs([skill], records);
  assert.equal(result.count, 5);
  assert.deepEqual(result.issues, [
    "brandapp-sdk-install routes to missing brandapp-sdk@next/docs/api-reference.md",
  ]);
  records["brandapp-sdk"].next.files.add("docs/api-reference.md");
  assert.deepEqual(docs([skill], records).issues, []);
});
