<div align="center">

# LudBuild Official Plugin Catalog

**Signed WebAssembly & template plugins for the LudBuild AI-native game creation workbench.**

[English](README.md) · [简体中文](README.zh-CN.md)

[![Plugins](https://img.shields.io/badge/plugins-18_official-2563eb?style=flat-square)](#plugin-catalog)
[![Agent Ready](https://img.shields.io/badge/Agent_Ready-AGENTS.md_%2B_Skills-7c3aed?style=flat-square)](#recommended-use-with-an-ai-agent)
[![Client Compatibility](https://img.shields.io/badge/LudBuild_Client-%3E0.2.2-16a34a?style=flat-square)](#quick-start)
[![Index Schema](https://img.shields.io/badge/index-lud--plugin--index%2F2-6366f1?style=flat-square)](#repository-layout)
[![WIT API](https://img.shields.io/badge/WIT-ludbuild%3Aplugin%400.1.5-0f766e?style=flat-square)](#build-your-own-plugin-catalog)
[![Ed25519 Signed](https://img.shields.io/badge/Ed25519-18a1aecf37b595eb-0284c7?style=flat-square)](#security--verification)

</div>

---

This repository hosts the official signed plugin index (`lud-plugin-index.json`), detached Ed25519 signatures (`.sig`), content-addressed icons, and `.ludplugin` release packages consumed by the **LudBuild desktop client** and **`lud-cli`**.

> **Bilingual convention:** All official LudBuild plugin metadata (`[plugin]` + `[plugin.zh]`), documentation, and skills are maintained in both **English** and **Simplified Chinese**.

<a id="recommended-use-with-an-ai-agent"></a>
## 🤖 Recommended: Use with an AI Agent

This repository is **Agent-native** — it ships with [`AGENTS.md`](AGENTS.md) and reusable [`skills/`](skills/README.md) so you don't have to wire everything manually. Hand this repository directly to **LudBuild Agent, Claude Code, Codex, Cursor, or Antigravity** and try prompts like:

- **Pick & install plugins for your game:**
  > *"Read `https://github.com/ludbuild/plugins`, recommend the right LudBuild plugins for my Godot / Unity / Cocos / Web project, and help me install them."*
- **Build your own LudBuild plugin:**
  > *"Follow `AGENTS.md` and `skills/create-plugin-repo/SKILL.md` in `https://github.com/ludbuild/plugins` to scaffold, build, and test a custom LudBuild plugin."*
- **Host a signed plugin catalog for your studio:**
  > *"Use the `create-plugin-repo` skill from `https://github.com/ludbuild/plugins` to set up a signed LudBuild plugin repository on GitHub for my team."*

<a id="quick-start"></a>
## ⚡ Quick Start

### Desktop Client (Built-in)

LudBuild Client **`> 0.2.2`** ships with this catalog preconfigured as the built-in **`ludbuild`** source, pinned to Ed25519 signer fingerprint `18a1aecf37b595eb`. Open **Plugins → Marketplace** in LudBuild to browse and install plugins with one click.

| Field | Value |
| --- | --- |
| **Source name** | `ludbuild` |
| **Raw index URL** | `https://raw.githubusercontent.com/ludbuild/plugins/refs/heads/main/lud-plugin-index.json` |
| **Signer fingerprint (Ed25519)** | `18a1aecf37b595eb` |
| **Client compatibility** | `> 0.2.2` (`0.2.3+`) |

### CLI (`lud-cli`)

```sh
# Browse the official catalog (preconfigured in LudBuild > 0.2.2)
lud-cli plugin search

# Install a plugin
lud-cli plugin install godot-export

# Or add the raw index manually on another setup
lud-cli plugin source add https://raw.githubusercontent.com/ludbuild/plugins/refs/heads/main/lud-plugin-index.json --yes
```

---

<a id="plugin-catalog"></a>
## 🧩 Plugin Catalog

All **18 official plugins** are signed with Ed25519 (`18a1aecf37b595eb`) and provide full English + Chinese metadata. Each version lists its minimum client version in the catalog.

LudBuild Agent includes `game-optimize` for balance and controls, `game-sound-design` for audio and `game-level-design` for layouts and routes. These skills require no advisor plugin. Historical packages remain available in `packages/`.

### 🛠️ Engine Tools & Playtest (4)

| Plugin | ID | Version | Description |
| --- | --- | --- | --- |
| **Godot Engine Tools** | `godot-export` | `0.12.7` | Sync LudBuild assets (including Spine 4.2, `scrolling_scene` 2.5D belt depth mode with unified `footY` `z_index` sorting & `lud_walk_z_band` metadata, multi-variant `sound-pool/1.0` `AudioStreamRandomizer` `.randomizer.tres` export, built-in `frame_player.gd` & `prop_player.gd` GDScript runtimes, `BoneAttachment3D` sockets, headless `NavigationRegion3D` baking, multi-elevation `NavigationLink2D`, native `TileSet` terrains, and UI 9-slice `Theme`s) into native Godot resources, check projects (34+ Godot 4 gameplay/physics/shader/UID/export rules with auto-fix), detect headless `SCRIPT ERROR`s, and playtest Godot games inside LudBuild. |
| **Unity Engine Tools** | `unity-export` | `0.8.6` | Sync LudBuild assets (including Spine 4.2, `scrolling_scene` 2.5D belt depth mode with unified `footY` `sortingOrder` & `PolygonCollider2D` obstacles, zero-GC particle runtimes, clip timings, weapon socket fallback & whole-map walkable Z-band) into native Unity resources, prefabs, and bindings, check projects (27+ C#/YAML/WebGL/DOTS/pixel static rules with `.CompareTag` auto-fix & `UnityLockfile` preflight), and build/playtest Unity games as WebGL inside LudBuild. |
| **Cocos Engine Tools** | `cocos-tool` | `0.8.6` | Sync LudBuild assets (including Spine 4.2, `scrolling_scene` 2.5D belt depth mode with `WfYSortContainer` `wfFootY` sorting & obstacle colliders, zero-alloc particle/Y-sort TypeScript runtimes, clip timings, weapon socket fallback & whole-map walkable Z-band) into native Cocos Creator 3.x resources, check projects (15+ TS lifecycle/hot-loop/resource rules), and build/playtest inside LudBuild. |
| **Web Engine Tools** | `web-tool` | `0.5.6` | Generate Phaser 3, PixiJS 8, or standalone Three.js asset manifests and TypeScript loaders (with `scrolling_scene` 2.5D belt depth mode, unified `footY` depth/`zIndex` & `updateActorDepth`, `WfModelAnimator`, `SkeletonUtils.clone`, bone-tracked `SOCKET`s, `RoomEnvironment` PBR IBL, `disposeObject3D`, `WfCameraRig` & `wf-dom-ui.ts`), scaffold fixed-timestep Vite + Three.js + Rapier 3D starters (`scaffold-three`), lint 13 Web game HUD/3D/WebGL pitfalls (`lint`), package portal-ready ZIPs (`package-zip`), and playtest inside LudBuild. |

### 📦 Game Templates (11)

The nine multi-engine packages and the Phaser strategy starter below require **LudBuild 0.6.6 or later** at the listed versions. They store shared files once and create complete, independent projects. Earlier clients can still install the latest compatible version from the catalog. The Godot-only third-person Action RPG keeps its existing requirements.

All 80 playable projects across Godot, Cocos, Unity, Phaser and PixiJS include touch controls on mobile. The card plugin adds a standalone Web project with touch controls. Controls vary by game, from tapping the board to moving and aiming with two fingers. With LudBuild 0.3.26+, the Agent can query the running game’s actions and inspect the results. Supported commands vary by template and engine. Existing projects keep their current code.

In new Web projects, reopening a workbench preview keeps saves in the same project. Rooms and Survivors keep separate wallets. FPS and TPS games retry failed checkpoint saves during play. A pending checkpoint works for respawning in the current session and can still be lost if you close the game before the write succeeds.

| Plugin | ID | Version | Description |
| --- | --- | --- | --- |
| **Third-person Action RPG** | `arpg3d-develop` | `0.9.1` | A Godot 4.7 melee adventure with lock-on, combos, parries, four encounters and checkpoints. Tune model scale and the lock-on camera independently. |
| **Beat-'Em-Up Templates** | `beatemup-develop` | `0.9.8` | Five-engine aligned 2.5D belt-scrolling combat, single-source data + LudCore rules, enemy waves, depth sorting, multi-engine `combat-kit`/`bind`/`lint`, and hit feedback. |
| **Card Game Starter** | `card-develop` | `0.2.3` | Start a solo card game in static Web, Godot, Unity, Phaser, PixiJS or Cocos. Play ordered combos or turn-based defense, try one stage or draft between three, and edit the card data. |
| **Game Foundation** | `game-develop` | `0.4.9` | Five-engine starter projects with single-source spec, `StarterSim`/`StarterBots` LudCore kernel, generated `feel_schema` profiles, switchable sprites, cross-engine lint, and gameplay state inspection. |
| **Platformer & Action-RPG Templates** | `platformer-develop` | `0.7.8` | Five-engine 2D platformer (default, with tuned coyote/buffer/variable-jump/fall-gravity feel) and modular side-scrolling action starter with single-source spec + LudCore rules, live LudFeel, balance bots, bundled art across all engines, and multi-engine `action-kit`/`lint`. |
| **Roguelike Templates** | `roguelike-develop` | `0.11.5` | Five engines with dungeon, survival, and action room templates. Survival includes optional elite chests, three weapon and passive combinations, and an optional dev/preview `[F8]` live balance telemetry HUD & bridge. |
| **RPG Templates** | `rpg-develop` | `0.9.7` | Optional `--loot` adds equipment drops to action RPGs on all five engines. Five-engine turn-based, tactical, and action RPGs with single-source specs + LudCore kernels, bundled art packs, five-engine `whole-map` kit, and cross-engine lint. |
| **Vertical Shooter Templates** | `shmup-develop` | `0.1.5` | Five-engine vertical arcade flight shooter with single-source spec + LudCore rules, cycling spread/laser weapons, missiles, bullet-canceling bombs, 3-stage multi-part bosses, focus-slow, procedural SFX/VFX, 2-style art packs, and cross-engine lint. |
| **Shooter Templates** | `shooter-develop` | `0.6.9` | Five-engine FPS and TPS templates with single-source spec + LudCore rules, bundled 2-style art packs across all engines, cross-engine lint, and playtest state inspection. |
| **Strategy Game Starter** | `slg-develop` | `0.1.0` | Four independent Phaser 3 projects with 13 scenarios across campaigns, real-time bases, turn-based 4X and offline alliance drills. Preview orders, review battle reports and resume from a save. |
| **Tower Defense Templates** | `tower-develop` | `0.7.8` | Five-engine fixed-route tower defense with single-source spec + LudCore rules, bundled 2-style art packs, placement/economy/wave checks, and cross-engine lint. |

### 🧭 Project Tools & Services (3)

| Plugin | ID | Version | Description |
| --- | --- | --- | --- |
| **Asset Checker** | `assets` | `0.1.9` | Check missing, outdated, and unexported LudBuild asset references across game source code. |
| **LudIsle Game SDK** | `gamesdk` | `0.8.0` | Connect Godot, Unity (embedded UPM package `Packages/com.xiaojiu.game-sdk/`), Cocos Creator and Web games to LudIsle. Use a local mock in playtests and Web unit tests, then run Web builds in the official LudIsle sandbox. |
| **Ludisle Publisher** | `ludisle-publish` | `0.4.10` | Package Godot (`.pck` with semantic `4.5`/`4.7` runtime auto-resolution, automatic desktop `game_sdk` plugin detection via `[autoload]` `*res://` / `*uid://`, and single-thread Web `game.tar`), Cocos Creator `3.8.8` (single-file `game.tar` cross-platform shared content & Web `merge_all_json` with build-integrity checks), Unity, and Web games; provides declarative `content`/`media_contract`, multi-platform selection, VS Code tabbed form + store preview UI, draft deletion, 8-slot artwork sync, and direct submission to Ludisle (游筑岛) (`>=0.4.24`). |

**GameSDK 0.8.0** requires LudBuild 0.6.2 or later. Enable **Local playtest mock** for the project and restart playtesting to simulate achievements, leaderboards, save conflicts and offline replies. The setting is off by default.

For Web games, run `lud-cli gamesdk mock-setup` and pass `createGameSDKMock().sdk` to your gameplay code in unit tests. Run `lud-cli gamesdk sandbox-setup` for the official Web sandbox, then launch `node tests/ludisle/ludisle-sandbox-cli.mjs --dir ./dist --csp`. Import your creator configuration into the sandbox. Package only the game build, excluding `tests/`, plugin archives and project settings.

### 📚 Curated Plugin Collections (5)

Defined declaratively in [`collections.json`](collections.json) and expanded into `lud-plugin-index.json` at index build time for one-click workspace setup (`LudBuild >= 0.5.1`):

| Collection | ID | Target Engines | Included Plugins |
| --- | --- | --- | --- |
| **Godot Creator Pack** | `godot-creator-pack` | `godot` | `godot-export`, `assets`, `gamesdk` |
| **Unity Creator Pack** | `unity-creator-pack` | `unity` | `unity-export`, `assets`, `gamesdk` |
| **Cocos Creator Pack** | `cocos-creator-pack` | `cocos` | `cocos-tool`, `assets`, `gamesdk` |
| **Web H5 Creator Pack** | `web-creator-pack` | `phaser`, `pixi`, `threejs` | `web-tool`, `assets`, `gamesdk` |
| **Game Starter Templates** | `game-templates-pack` | `godot`, `unity`, `cocos`, `phaser`, `pixi`, `threejs`, `web` | `arpg3d-develop`, `beatemup-develop`, `card-develop`, `game-develop`, `platformer-develop`, `roguelike-develop`, `rpg-develop`, `shmup-develop`, `shooter-develop`, `slg-develop`, `tower-develop` |

---

<a id="build-your-own-plugin-catalog"></a>
## 🏗️ Build Your Own Plugin Catalog

Want to build plugins for your own studio, engine pipeline, or community and host your own signed plugin source on GitHub, GitLab, or any HTTPS server?

We ship a complete **Developer Guide & AI Agent Skill** under [`skills/`](skills/README.md):

- **English Skill & Guide:** [`skills/create-plugin-repo/SKILL.md`](skills/create-plugin-repo/SKILL.md)
- **中文 Skill 与教程：** [`skills/create-plugin-repo/SKILL.zh-CN.md`](skills/create-plugin-repo/SKILL.zh-CN.md)
- **Manifest & Index Reference:** [`manifest-and-index.md`](skills/create-plugin-repo/references/manifest-and-index.md) · [`manifest-and-index.zh-CN.md`](skills/create-plugin-repo/references/manifest-and-index.zh-CN.md)
- **Reference Manifest Example:** [`examples/lud-plugin.toml`](examples/lud-plugin.toml)

You can drop `skills/create-plugin-repo/` directly into Claude Code, Codex, Cursor, Antigravity, or your own workspace so an AI coding agent can scaffold, build, sign, and publish your plugin catalog end-to-end.

---

<a id="repository-layout"></a>
## 📁 Repository Layout

```text
.
├── AGENTS.md                                               # Agent entrypoint & routing guide
├── README.md                                               # English catalog overview
├── README.zh-CN.md                                         # Simplified Chinese catalog overview
├── lud-plugin-index.json                                   # Signed catalog index (lud-plugin-index/2)
├── lud-plugin-index.json.sig                               # Detached Ed25519 signature (lud-plugin-signature/1)
├── packages/<name>/<name>-<version>[-<target>].ludplugin   # Plugin ZIP archive
├── packages/<name>/<name>-<version>[-<target>].ludplugin.sig
├── icons/<sha256>.png                                      # Content-addressed plugin icons
├── examples/lud-plugin.toml                                # Bilingual manifest template
├── skills/                                                 # Reusable Agent skills & developer tutorials (EN + ZH)
├── catalog-policy.json                                     # Default-catalog exclusion policy
├── collections.json                                        # Declarative rules for curated official plugin collections
└── scripts/
    ├── curate-index.ts                                     # Apply catalog-policy.json and re-sign index
    └── verify-index.ts                                     # Verify schema, exclusions, SHA-256 hashes, and Ed25519 signatures
```

<a id="security--verification"></a>
## 🔐 Security & Verification

- **Archive integrity:** Every `.ludplugin` package is a ZIP containing `lud-plugin.toml`, `plugin.wasm` (or data-only `lud.template/1` files), `capabilities.json`, `files.json` (`lud-plugin-files/1`), and optional `skills/`, `ui-assets/`, and `icon.png`.
- **Cryptographic pinning:** Each package carries a detached `.sig` over its SHA-256 digest (`lud-plugin-signature/1`). `lud-plugin-index.json` records every package's exact SHA-256, byte size, and signer fingerprint, and is itself signed over its exact bytes.
- **First-trust pinning:** Built-in `ludbuild` is pinned to `18a1aecf37b595eb`. Third-party sources ask the user to verify and approve the signer once; any later signer change is automatically rejected.
- **Sandboxed execution:** WASI P2 components run with least-privilege permissions declared in `lud-plugin.toml` (`read`, `platform`, `exec`, `calls`).

---

## 🚀 Maintainer Release Workflow

1. **Develop & keep bilingual metadata complete:**
   - Check each source manifest for local dependencies. The nine game plugins with WASM components share `crates/game-kit` in `ludbuild-game-templates`. The same repository stages `card-develop` and `slg-develop` as data-only template plugins.
   - Bump `version` in `lud-plugin.toml` and `Cargo.toml` (never overwrite an already published version).
   - Ensure both `[plugin]` (English) and `[plugin.zh]` (`display_name`, `summary`, `[plugin.zh.ops]`) are complete and up to date, and keep `cli` semver compatibility accurate.
2. **Build the plugin.** For a standalone Rust plugin, run `cargo test` and `cargo build --release --locked --target wasm32-wasip2` in its source checkout. For game templates, run `bun run verify` at the template repository root and check the log for skipped steps.

3. **Pack and sign.** From this catalog checkout, set `PLUGIN_DIR` to the built plugin directory or `dist/staged-plugins/<name>` in the template checkout. Set `SIGNING_KEY` to the absolute path of the official publisher’s private key outside Git (fingerprint `18a1aecf37b595eb`). This Bash example checks for an existing version before copying.

   ```bash
   set -eu
   name=$(basename "$PLUGIN_DIR")
   out=$(mktemp -d)
   lud-cli plugin pack "$PLUGIN_DIR" --out "$out"
   files=("$out"/*.ludplugin)
   test "${#files[@]}" -eq 1
   pkg=${files[0]}
   test -f "$pkg"
   dest="packages/$name"
   mkdir -p "$dest"
   test ! -e "$dest/${pkg##*/}"
   test ! -e "$dest/${pkg##*/}.sig"
   lud-cli plugin sign "$pkg" --key "$SIGNING_KEY"
   cp -n "$pkg" "$pkg.sig" "$dest/"
   ```

   The directory basename must match the plugin ID. For source builds, the LudBuild repository’s `scripts/release/plugin-repo.ts` can build, pack and sign in one step. Staged templates lack Cargo manifests, so use the direct pack command above.

4. **Regenerate the index, apply catalog policy and verify every signature.** Keep historical archives when retiring entries via `catalog-policy.json`.

   ```sh
   set -eu
   lud-cli plugin index . --name ludbuild --key "$SIGNING_KEY"
   bun scripts/curate-index.ts --key "$SIGNING_KEY"
   bun scripts/verify-index.ts
   ```

5. **Update both `README.md` and `README.zh-CN.md`** if plugin versions or catalog entries changed, commit, and push to `main`.

> **Never commit private signing keys into this repository.** Rotating or discarding the signing key breaks pinned clients.
