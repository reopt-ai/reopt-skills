import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

const registry = "https://registry.npmjs.org";

async function get(url, json = false) {
  if (new URL(url).origin !== registry) throw new Error("Unexpected registry host");
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        redirect: "error",
        signal: AbortSignal.timeout(30000),
        headers: json ? { accept: "application/vnd.npm.install-v1+json" } : {},
      });
      if (!response.ok) throw new Error("HTTP " + response.status + " on " + url);
      return json ? await response.json() : Buffer.from(await response.arrayBuffer());
    } catch (error) {
      if (attempt >= 3) throw error;
      await delay(attempt * 500);
    }
  }
}

export function verifyIntegrity(bytes, integrity) {
  if ("sha512-" + createHash("sha512").update(bytes).digest("base64") !== integrity) {
    throw new Error("Tarball integrity mismatch");
  }
}

async function inspect(manifest) {
  const { dist, name, version } = manifest;
  const input = await get(dist.tarball);
  verifyIntegrity(input, dist.integrity);
  // Only list paths and read package.json to stdout. No extraction or lifecycle hooks.
  const tar = (...args) => execFileSync("tar", args, { input, encoding: "utf8", maxBuffer: 8 << 20 });
  const files = new Set(
    tar("-tzf", "-")
      .trimEnd()
      .split("\n")
      .map((f) => f.replace(/^package\//, "")),
  );
  const pkg = JSON.parse(tar("-xOzf", "-", "package/package.json"));
  if (pkg.name !== name || pkg.version !== version || (dist.fileCount && files.size !== dist.fileCount)) {
    throw new Error("Inconsistent archive metadata for " + name + "@" + version);
  }
  return { pkg, files };
}

export async function packages(pins, archives) {
  const records = {};
  const queue = Object.entries(pins);
  async function worker() {
    while (queue.length) {
      const [name, pin] = queue.shift();
      const doc = await get(registry + "/@reopt-ai%2f" + name, true);
      const record = (records[name] = { tags: doc["dist-tags"], versions: doc.versions });
      if (!archives) continue;
      for (const tag of ["latest", "next", "brandapp"]) {
        if (!pin[tag] || (tag === "latest" && pin.use === "next")) continue;
        const meta = doc.versions[pin[tag]];
        if (!meta) throw new Error("Missing " + name + "@" + pin[tag]);
        record[tag] = await inspect(meta);
      }
    }
  }
  await Promise.all(Array.from({ length: 5 }, worker));
  return records;
}
