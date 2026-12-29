#!/usr/bin/env node
// Version scheme: <mc>-<matcha-base>-<fmf>   e.g. 26.3-1.12.10-0.3
//   mc          = supported Minecraft version (26.3)
//   matcha-base = Matcha Flavoured base version this fork is based on (1.12.10)
//   fmf         = Frozen Matcha (FMF) release number (0.3)
// Usage: node scripts/set-version.mjs 26.3-1.12.10-0.3
import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2];
const match = version && /^(\d+\.\d+)-(\d+\.\d+\.\d+)-(\d+(?:\.\d+)*)$/.exec(version);
if (!match) {
  console.error("usage: node scripts/set-version.mjs <mc>-<matcha-base>-<fmf>   e.g. 26.3-1.12.10-0.3");
  process.exit(1);
}
const [, mc, base] = match;
const versionNumber = base.replace(/\./g, ""); // 1.12.10 -> 11210 (Matcha's version_number score)
let failed = false;

function edit(file, fn) {
  const before = readFileSync(file, "utf8");
  const after = fn(before);
  if (after === before) return; // already at target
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
  edit(f, (t) => {
    const re = /("text":\s*")[^"]+(",\s*\r?\n\s*"color":\s*"#908b8b")/;
    if (!re.test(t)) {
      console.error("ERROR: version line not found in " + f);
      failed = true;
      return t;
    }
    return t.replace(re, `$1${version}$2`);
  });
}
edit("MF_datapack/data/matcha/function/setup/load.mcfunction", (t) => {
  const re = /("with":\[")\S+?("\])/;
  if (!re.test(t)) {
    console.error("ERROR: load message not found");
    failed = true;
    return t;
  }
  return t.replace(re, `$1${version}$2`);
});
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
console.log("Version set to " + version + " (MC " + mc + ", Matcha base " + base + ", version_number " + versionNumber + ")");
