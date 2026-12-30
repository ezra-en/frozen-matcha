# Frozen Matcha — compatibility & bug-fix only continuation of Matcha Flavoured

**Frozen Matcha** is the working name of this unofficial community **derivative work** of **Matcha Flavoured** by Klei (`klei_wright`). The name is deliberately distinct to make clear this is a separate community continuation, not an official Matcha Flavoured release.

- **Derivative work:** based on Matcha Flavoured upstream `26.3` at commit `383e4fdf` ("Sunflower Variants"), which is **Matcha Flavoured 1.12.10 for Minecraft 26.3**. The original GitHub repository and Modrinth project were taken down in December 2026, so **we cannot provide links to them** — we credit the original by name and author only.
- **Why:** the upstream GitHub repository and Modrinth project were made private / had every version deleted in December 2026. We play on a forever world using Matcha Flavoured, so we need the pack to stay maintained, compatible and bug-fixed for 26.3 going forward.
- **What it is:** the same datapack/mod (namespaces `matcha:`, `matcha_item:`, `matcha_legacy:`, item ids and components, loot tables, functions and pack filters are kept intact), plus **only** compatibility work and bug fixes. We are not adding new content, features, mechanics or art.
- **What it is not:** an official release, and not affiliated with or endorsed by Klei. If the upstream project returns, we want to rebase our changes on top of it.
- **AI-assisted:** code, documentation and tests in this fork are written with AI assistance, under a human maintainer who reviews and owns the changes.
- **No new art assets:** this fork does not plan to add its own textures, models or other art. Art and visual compatibility stay with the existing companion/addon projects; our focus is keeping the data/code side stable so those can keep doing the art.

## Scope

**In scope**
- Compatibility with addon mods/data packs (the table below) and mods that interact with Matcha's vanilla data overrides (e.g. Vanilla Refresh).
- Bug fixes for defects in the 1.12.10 code/data, each in a clearly described commit.
- Compatibility tests and a headless boot test.

**Out of scope**
- New content or features: items, blocks, mobs, structures, foods, enchantments, progression changes.
- New art assets (textures, models, music) — those stay with the existing companion/art projects.
- Rebalancing or design changes to upstream behaviour. Personal server preferences (heart loss, forced Hard) are not part of the core fork and only exist, if at all, in an optional off-by-default config layer.

## Compatibility targets

We keep these addons working with the fork. Small FMF compat jars we ship for addon interactions live in <https://github.com/ezra-en/frozen-matcha-compat>.

| Addon | Link | What it touches | Status (checked 2026-12-29) |
|---|---|---|---|
| Matcha Flavoured Companion | <https://modrinth.com/mod/matcha-flavoured-companion> | Client-side only: visuals, JEI/creative item catalogue, advancements; detects the Matcha profile from world content / installed mod | **Target — needs a compatibility test.** v1.5.6's 26.3 profile was last checked against 1.12.7-beta, so detection of the 1.12.10 fork must be verified |
| Matcha's Delight (Matcha Flavoured x Farmer's Delight compat) | <https://modrinth.com/datapack/matcha-flavoured-x-farmers-delight-compat> | Farmer's Delight recipes / loot integration | **Target — to audit and boot-test** |
| Natural Matcha (Matcha Flavoured x Naturalist compat) | <https://modrinth.com/datapack/natural-matcha-matcha-flavoured-compat-x-naturalist> | Naturalist integration | **Target — to audit and boot-test** |
| Matcha Structure Loot | <https://modrinth.com/datapack/matchas-structure-loot> | Overlays `data/matcha/loot_table/**` (v5.3 ships 348 Matcha loot tables) | **Layout matches 1.12.10** apart from 4 new 1.12.10 food tables and 1 stale extra; boot test pending |
| Vanilla Refresh | <https://modrinth.com/mod/vanilla-refresh> | QoL datapack/mod (sitting, day counter, mob health, etc.); ships its own `data/` pack and touches vanilla recipes/tags | **Known conflict — re-test needed.** 1.4.32 (tagged 26.3) failed registry freeze with `Unbound values in registry minecraft:recipe` (its pack filter removed vanilla recipes, which collides with Matcha's filtered vanilla data). Currently ignored on our server. Latest upstream is 1.4.33 (26.3/26.4) — untested |

Compatibility means we do not rename or remove existing ids, namespaces, function paths, tags, scoreboards or pack filters those addons rely on, and we test boots with them installed. Statuses above say what has actually been verified so far — not what we hope will work.

## Contact, credits and listings

Nothing in this repository implies endorsement, collaboration or a partnership with anyone yet.

- **Original author (Klei / `klei_wright`):** we have not contacted him yet. We plan to send one gentle, private heads-up — who we are, why the fork exists (forever world on 1.12.10), that it is CC-BY-NC-SA-4.0 with full credit, and that we will rename, rebase or take it down if asked. No public pressure and no questions about the situation that took the upstream project offline.
- **Community wiki (<https://matchaflavo.red>):** not contacted yet, and nothing here claims their involvement. If it is welcome, we would like to ask the maintainers how — or whether — they want fork bug reports, known issues or compatibility notes referenced.
- **Modrinth:** the fork is not on Modrinth yet. Once we have a tested build we plan to register a new, clearly-labelled "unofficial community continuation" project (new project id, not a claim on the offline upstream project), crediting the original author and using the same CC-BY-NC-SA-4.0 license.
- **Upstream:** if Klei returns and reopens the original project, we would rather merge our patches back / rebase on their release than compete with it.

## Roadmap

### Patches (bug fixes)
Real defects in the pack that we intend to fix, each in its own clearly described commit:

Fixed in **0.3** (introduced in 1.12.10+fork.2):

- **Glass bottle double-refund in potion-based crafting recipes** — removed the 71 criteria for recipes whose ingredient is `minecraft:potion` from `matcha:mechanics/glass_bottle_from_crafting` (vanilla crafting already returns the empty bottle for potions). Raw potion recipes such as `matcha:crafting/mud`, `clay_from_mud_and_potion`, `dough_from_water` and the concrete-from-powder recipes now return one bottle instead of two.
- **Milk Bottle crafting remainder (extra bowl / missing bottles)** — Milk Bottle is a relabelled `minecraft:beetroot_soup`, so vanilla crafting returns a bowl when it is used as an ingredient. Added `matcha:mechanics/milk_bottle_crafting_remainder` (covers all 15 recipes that consume Milk Bottle): its reward schedules `matcha:mechanics/milk_bottle_crafting_remainder_delayed` 1 tick later (`clear @s minecraft:bowl 1`) and revokes itself. Also added the four missing stroganoff recipes (`crimson`, `red_mushroom`, `springy`, `stroganoff`) to the glass-bottle refund list.
- **Still open:** stacked water bottle → mud duplication (wiki Known bugs; item-use/remainder interaction, not a recipe — reproduce in-game before patching). Other confirmed bugs will be listed here as we work through them.

### Compatibility work
- **Vanilla Refresh:** 1.4.33 still hits the `minecraft:recipe` registry-freeze conflict (its craft advancements reference vanilla recipes Matcha filters out). Handled by the FMF Vanilla Refresh compat mod in `ezra-en/frozen-matcha-compat`.

### Config (server preferences)
Our own server plays with different preferences (for example heart loss on death and forced Hard difficulty). Those are **preferences, not patches and not content**: they will live behind optional, documented config (off by default so upstream behaviour is unchanged) rather than being baked into the pack.

### Testing
Planned checks before releases: static validation of data files, a headless Minecraft 26.3 boot test with the datapack/mod loaded, and compat boot tests with the addons above. See the repository issues/workflows for what is in place.

## Version and artifact naming

Format: `<brand>-<mc>-<upstream>-<rev>+<kind>.<ext>`

- `brand` = `fmf` (Frozen Matcha / FMF; only our name is shortened)
- `mc` = supported Minecraft version (`26.3`)
- `upstream` = Matcha Flavoured base version this fork is built on (`1.12.10`)
- `rev` = Frozen Matcha release number (`0.3`, `0.4`, …; resets to `0.1` on a new MC or upstream base)
- `kind` = artifact type

Examples for this release:

- `fmf-26.3-1.12.10-0.3+mod.jar` — mod (data + assets); server and client `mods/`
- `fmf-26.3-1.12.10-0.3+rp.zip` — client resource pack (`resourcepacks/`)
- `fmf-26.3-1.12.10-0.3+rp-accessible.zip`, `fmf-26.3-1.12.10-0.3+rp-fastleaves.zip` — optional auxiliary resource packs
- `+dp.zip` is reserved for best-effort datapack builds when published (mod jar remains the primary/supported artifact; no `+dp.zip` is required for every release)

Internal version string (VERSION, mod metadata, `pack.mcmeta` descriptions, on-load chat message): `<mc>-<upstream>-<rev>` e.g. `26.3-1.12.10-0.3`. Matcha's internal `version_number` score stays the upstream base digits (`11210` for 1.12.10).

## Building and releasing

- **CI build:** `.github/workflows/build.yml` runs on pushes/PRs to `26.3` and on manual dispatch. It syncs the version metadata and uploads artifact files to the run.
- **Version source of truth:** the `VERSION` file. Run `node scripts/set-version.mjs <mc>-<upstream>-<rev>` (e.g. `node scripts/set-version.mjs 26.3-1.12.10-0.3`) to update it together with the mod metadata (`Auxiliary/MF_mod`), both `pack.mcmeta` descriptions, the on-load chat message, and Matcha's internal `version_number` score (derived from the upstream base, e.g. `1.12.10` → `11210`).
- **Publish a release:** bump the version, commit, push to `26.3`, then push a matching tag, e.g. `git tag v26.3-1.12.10-0.3 && git push origin v26.3-1.12.10-0.3`. Tags are repo-global (not branch-scoped), so the MC version stays in the tag. The tag must match `VERSION` (with a leading `v`); the workflow then publishes a GitHub Release.
- **Install (mod-first):** recommended/supported — server: `+mod.jar` in `mods/`; client: `+mod.jar` in `mods/` + `+rp.zip` in `resourcepacks/`. Optional aux RPs also go in `resourcepacks/`. Datapack (`+dp.zip`) builds may be published as best-effort for datapack-only players when feasible; mod install remains the primary/tested path.
- **Datapack boot test:** `.github/workflows/datapack-release-snapshot.yml` is pinned to Minecraft 26.3.

## Git history note

The upstream repository was deleted/made private before a complete clone could be made. This repository starts from the **1.12.10 snapshot** (upstream commit `383e4fdf`, "Sunflower Variants", 2026-11-30) rather than carrying the old upstream commit history.

## Modrinth listing (draft — not published yet)

When registering the new Modrinth project (**Frozen Matcha**), the page must state up front:

> **Frozen Matcha — unofficial derivative work.** This project is a community compatibility and bug-fix continuation of **Matcha Flavoured** by Klei (`klei_wright`), based on the 1.12.10 for Minecraft 26.3 snapshot (upstream commit `383e4fdf`). The original Modrinth project and GitHub repository were taken down in December 2026, so no links to them are available. This project is not affiliated with or endorsed by the original author. All original code, data, textures, music and credits remain the work of Klei and the Matcha Flavoured contributors. Licensed under CC-BY-NC-SA-4.0.
>
> **Contains AI-generated content:** code, documentation and tests in this fork are written with AI assistance, under a human maintainer who reviews and owns the changes. No AI-generated art assets are included; all textures, models and audio remain the human-made originals from the Matcha Flavoured contributors and addon authors.

Planned project settings: new Modrinth project (do not reuse or claim the upstream project id); the **"Contains AI-generated content"** content disclosure enabled; human-made or text-only icon/banner (no AI-generated images anywhere on the page); links only to this repository and to the compatibility addons listed above.

## License and credits

All original Matcha Flavoured content, code, textures, music and credits remain the work of Klei and the upstream contributors listed in `README.md` and the credits files. This fork is distributed under the same **CC-BY-NC-SA-4.0** license as upstream: attribution required, non-commercial, share-alike.
