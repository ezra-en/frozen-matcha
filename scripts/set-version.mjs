#!/usr/bin/env node
// Single-source version bump for the fork.
// Usage: node scripts/set-version.mjs 1.12.10+fork.1
import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+(?:[+-][0-9A-Za-z.-]+)?$/.test(version)) {
  console.error("usage: node scripts/set-version.mjs <version>  e.g. 1.12.10+fork.1");
  process.exit(1);
}
const base = version.split(/[+-]/)[0];
const versionNumber = base.replace(/\./g, ""); // 1.12.10 -> 11210 (Matcha's version_number score)

let failed = false;
function edit(file, fn) {
  const before = readFileSync(file, "utf8");
  const after = fn(before);
  if (after === before) return; // already at target version
  writeFileSync(file, after);
}

writeFileSync("VERSION", version + "\n");

edit("Auxiliary/MF_mod/fabric.mod.json", (t) => {
  const j = JSON.parse(t);
  j.version = version;
  return JSON.stringify(j);
});
edit("Auxiliary/MF_mod/quilt.mod.json", (t) => {
  const j = JSON.parse(t);
  j.quilt_loader.version = version;
  return JSON.stringify(j);
});
for (const f of ["Auxiliary/MF_mod/META-INF/mods.toml", "Auxiliary/MF_mod/META-INF/neoforge.mods.toml"]) {
  edit(f, (t) => t.replace(/version = '[^']*'/, `version = '${version}'`));
}
for (const f of ["MF_datapack/pack.mcmeta", "MF_resourcepack/pack.mcmeta"]) {
  edit(f, (t) => t.replace(/("text":\s*")[^"]+ for (26\.3")/, `$1${version} for $2`));
}
edit("MF_datapack/data/matcha/function/setup/load.mcfunction", (t) =>
  t.replace(/("with":\[")\S+?("\])/, `$1${version}$2`),
);
{
  const f = "MF_datapack/data/matcha/function/setup/scoreboard/create_scoreboards.mcfunction";
  const before = readFileSync(f, "utf8");
  if (!/scoreboard players set current_version version_number \d+/.test(before)) {
    console.error("ERROR: version_number line not found in " + f);
    failed = true;
  } else {
    writeFileSync(f, before.replace(/(scoreboard players set current_version version_number )\d+/, `$1${versionNumber}`));
  }
}

if (failed) process.exit(1);
console.log("Version set to " + version + " (version_number " + versionNumber + ")");
