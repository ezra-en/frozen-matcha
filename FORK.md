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

We keep these addons working with the fork:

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

- **Glass bottle duplication in potion-based crafting recipes** — `matcha:crafting/mud` (`minecraft:potion` + 8 dirt → 8 mud) refunds **two empty glass bottles**: vanilla's crafting remainder returns one and the `matcha:mechanics/glass_bottle_from_crafting` advancement reward (`give @s minecraft:glass_bottle`) gives a second. The same redundant-refund pattern applies to the other potion recipes in that advancement (`clay_from_mud_and_potion`, `dough_from_water`, concrete-from-powder recipes). Reported in-game in an earlier session and confirmed in the 1.12.10 files; fix = remove the pack-side refund for recipes where vanilla already returns the container.
- **Milk Bottle (`minecraft:beetroot_soup`) remainder mismatches** — recipes that consume the Milk Bottle item do not consistently return the right container: some have `use_remainder: bowl` (e.g. `crimson_stroganoff`, `oatmeal`, stroganoff variants) and several have no remainder at all (e.g. `cake`, `cheese`, `chorus_mochi`, `glow_berry_crumble`, `ice_cream`, `latke`, uncooked curries). Needs a per-recipe audit in 1.12.10 (dishes that use a bowl as an ingredient should return a bowl; dishes using the Milk Bottle should return a glass bottle) and a one-line `use_remainder` fix per file.
- **Stacked water bottle → mud duplication (wiki Known bugs)** — the community wiki reports that using a water bottle from a stack of 64 on dirt returns two glass bottles instead of one (vanilla remainder behaviour exposed by Matcha's stackable water bottles). Needs an in-game reproduction on 1.12.10 to confirm scope separately from the crafting-grid recipe above.
- Other confirmed bugs will be listed here as we work through them.

### Compatibility work
- **Vanilla Refresh:** investigate the `minecraft:recipe` registry-freeze conflict seen with 1.4.32 on 26.3 and test whether 1.4.33 resolves it; document any loader/pack-order fix or workaround (e.g. keeping it disabled until upstream fixes the filter).

### Config (server preferences)
Our own server plays with different preferences (for example heart loss on death and forced Hard difficulty). Those are **preferences, not patches and not content**: they will live behind optional, documented config (off by default so upstream behaviour is unchanged) rather than being baked into the pack.

### Testing
Planned checks before releases: static validation of data files, a headless Minecraft 26.3 boot test with the datapack/mod loaded, and compat boot tests with the addons above. See the repository issues/workflows for what is in place.

## Building and releasing

- **CI build:** `.github/workflows/build.yml` runs on pushes/PRs to `26.3` and on manual dispatch. It syncs the version metadata and uploads artifact files to the run.
- **Version source of truth:** the `VERSION` file. Run `node scripts/set-version.mjs <version>` (e.g. `1.12.10+fork.2`) to update it together with the mod metadata (`Auxiliary/MF_mod`), both `pack.mcmeta` descriptions, the on-load chat message, and Matcha's internal `version_number` score (derived from the base version, e.g. `1.12.10` → `11210`).
- **Publish a release:** bump the version, commit, push to `26.3`, then push a matching tag, e.g. `git tag v1.12.10+fork.2 && git push origin v1.12.10+fork.2`. The tag must match `VERSION` (with a leading `v`); the workflow then publishes a GitHub Release.
- **Release assets:**
  - `frozen-matcha-<version>.jar` — the mod (data + assets). Server: `mods/`; client: `mods/`.
  - `frozen-matcha-rp-<version>.zip` — resource pack for clients (`resourcepacks/`).
  - `frozen-matcha-datapack-<version>.zip`, `MF_Accesible_RP.zip`, `MF_FastLeaves_RP.zip`, `SHA256SUMS.txt`.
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
