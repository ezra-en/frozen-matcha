# Matcha Flavoured — community continuation

This repository is a community fork of [Matcha Flavoured](https://github.com/kleiwright/matcha-flavoured) by Klei (`klei_wright`).

- **Forked from:** upstream `26.3` at commit `383e4fdf` ("Sunflower Variants"), which is **Matcha Flavoured 1.12.10 for Minecraft 26.3**.
- **Why:** the upstream GitHub repository and Modrinth project were made private / had every version deleted in December 2026. We play on a forever world using Matcha Flavoured, so we need the pack to stay maintained, compatible and bug-fixed for 26.3 going forward.
- **What it is:** the same datapack/mod (namespaces `matcha:`, `matcha_item:`, `matcha_legacy:`, item ids and components, loot tables, functions and pack filters are kept intact), plus community fixes and optional configuration layered on top.
- **What it is not:** an official release, and not affiliated with or endorsed by Klei. If the upstream project returns, we want to rebase our changes on top of it.

## Compatibility targets

We keep these addons working with the fork:

| Addon | Link | Notes |
|---|---|---|
| Matcha Flavoured Companion | <https://modrinth.com/mod/matcha-flavoured-companion> | Client-side visual/JEI/advancement companion |
| Matcha's Delight (Matcha Flavoured x Farmer's Delight compat) | <https://modrinth.com/datapack/matcha-flavoured-x-farmers-delight-compat> | Farmer's Delight recipes/loot integration |
| Naturalist compat (Natural Matcha) | <https://modrinth.com/datapack/natural-matcha-matcha-flavoured-compat-x-naturalist> | Naturalist integration |
| Matcha Structure Loot | <https://modrinth.com/datapack/matchas-structure-loot> | Structure loot integration; overlays `data/matcha/loot_table` |

Compatibility means we do not rename or remove existing ids, namespaces, function paths, tags, scoreboards or pack filters those addons rely on, and we test boots with them installed.

## Community and upstream relations

- **Wiki:** we want to work with the community wiki at <https://matchaflavo.red> (`matchaflavou.red`) so that bug reports, known issues and compatibility notes for the fork stay in sync with the wiki. If you maintain the wiki, get in touch via an issue here.
- **Modrinth:** the fork is not on Modrinth yet. Once we have a tested build, we plan to register a new, clearly-labelled community continuation project (new project id — not a claim on the offline upstream project), with the original author credited and the same CC-BY-NC-SA-4.0 license.
- **Upstream:** if Klei returns and reopens the original project, we would rather merge our patches back / rebase on their release than compete with it.

## Roadmap

### Patches (bug fixes)
Real defects in the pack that we intend to fix, each in its own clearly described commit:

- **Stacked container remainder duplication** — water bottles stack to 64 in Matcha; using a stacked water bottle on dirt for mud returns **two glass bottles instead of one** (a vanilla remainder bug exposed by stackable bottles). Bowl-returning soup/meal foods need the same review where they can stack or return containers. *(To be confirmed in a test world, then patched.)*
- Other confirmed bugs will be listed here as we work through them.

### Config (server preferences)
Our own server plays with different preferences (for example heart loss on death and forced Hard difficulty). Those are **preferences, not patches**: they will live behind optional, documented config (off by default so upstream behaviour is unchanged) rather than being baked into the pack.

### Testing
Planned checks before releases: static validation of data files, a headless Minecraft 26.3 boot test with the datapack/mod loaded, and compat boot tests with the addons above. See the repository issues/workflows for what is in place.

## Git history note

The upstream repository was deleted/made private before a complete clone could be made. This repository starts from the **1.12.10 snapshot** (upstream commit `383e4fdf`, "Sunflower Variants", 2026-11-30) rather than carrying the old upstream commit history.

## License and credits

All original Matcha Flavoured content, code, textures, music and credits remain the work of Klei and the upstream contributors listed in `README.md` and the credits files. This fork is distributed under the same **CC-BY-NC-SA-4.0** license as upstream: attribution required, non-commercial, share-alike.
