<div align="center">

# LudBuild Official Plugin Catalog

**Signed WebAssembly & template plugins for the LudBuild AI-native game creation workbench.**

[English](README.md) · [简体中文](README.zh-CN.md)

[![Plugins](https://img.shields.io/badge/plugins-17_official-2563eb?style=flat-square)](#plugin-catalog)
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

All **17 official plugins** are signed with Ed25519 (`18a1aecf37b595eb`), require LudBuild client **`> 0.2.2`**, and provide full English + Chinese metadata.

### 🛠️ Engine Tools & Playtest (4)

| Plugin | ID | Version | Description |
| --- | --- | --- | --- |
| **Godot Engine Tools** | `godot-export` | `0.12.0` | Sync LudBuild assets (including Spine 4.2, `scrolling_scene` 2.5D belt depth mode with unified `footY` `z_index` sorting & `lud_walk_z_band` metadata, multi-variant `sound-pool/1.0` `AudioStreamRandomizer` `.randomizer.tres` export, built-in `frame_player.gd` & `prop_player.gd` GDScript runtimes, `BoneAttachment3D` sockets, headless `NavigationRegion3D` baking, multi-elevation `NavigationLink2D`, native `TileSet` terrains, and UI 9-slice `Theme`s) into native Godot resources, check projects (34+ Godot 4 gameplay/physics/shader/UID/export rules with auto-fix), detect headless `SCRIPT ERROR`s, and playtest Godot games inside LudBuild. |
| **Unity Engine Tools** | `unity-export` | `0.8.0` | Sync LudBuild assets (including Spine 4.2, `scrolling_scene` 2.5D belt depth mode with unified `footY` `sortingOrder` & `PolygonCollider2D` obstacles, zero-GC particle runtimes, clip timings, weapon socket fallback & whole-map walkable Z-band) into native Unity resources, prefabs, and bindings, check projects (27+ C#/YAML/WebGL/DOTS/pixel static rules with `.CompareTag` auto-fix & `UnityLockfile` preflight), and build/playtest Unity games as WebGL inside LudBuild. |
| **Cocos Engine Tools** | `cocos-tool` | `0.8.0` | Sync LudBuild assets (including Spine 4.2, `scrolling_scene` 2.5D belt depth mode with `WfYSortContainer` `wfFootY` sorting & obstacle colliders, zero-alloc particle/Y-sort TypeScript runtimes, clip timings, weapon socket fallback & whole-map walkable Z-band) into native Cocos Creator 3.x resources, check projects (15+ TS lifecycle/hot-loop/resource rules), and build/playtest inside LudBuild. |
| **Web Engine Tools** | `web-tool` | `0.5.0` | Generate Phaser 3, PixiJS 8, or standalone Three.js asset manifests and TypeScript loaders (with `scrolling_scene` 2.5D belt depth mode, unified `footY` depth/`zIndex` & `updateActorDepth`, `WfModelAnimator`, `SkeletonUtils.clone`, bone-tracked `SOCKET`s, `RoomEnvironment` PBR IBL, `disposeObject3D`, `WfCameraRig` & `wf-dom-ui.ts`), scaffold fixed-timestep Vite + Three.js + Rapier 3D starters (`scaffold-three`), lint 13 Web game HUD/3D/WebGL pitfalls (`lint`), package portal-ready ZIPs (`package-zip`), and playtest inside LudBuild. |

### 📦 Game Templates (7)

| Plugin | ID | Version | Description |
| --- | --- | --- | --- |
| **Beat-'Em-Up Templates** | `beatemup-develop` | `0.6.6` | Multi-engine 2.5D belt-scroller beat-'em-up templates across all 5 engines (Godot 4, Cocos Creator 3.8, Unity 6, Phaser 3, PixiJS v8; recommends `scrolling_scene(view:"belt")` for outdoor multi-parallax stages with unified 5-engine `footY` ordering; full Knights of Valor / SOR4 paradigm: declarative `balance/assets.json` zero-glue auto-mounting, 9-tier `balance/feedbacks.csv` driving hitstop/freeze-zoom/shake/flash/rumble/VFX/SFX, `AudioDirector` `.randomizer.tres` & BGM crossfade router, `wf beatemup-develop bind` auto-binding op, SOR4 wall-bounce, enemy drop-in entrances, Boss 55f intro camera beat, Title/Pause/End arcade flow, 3-axis combat boxes, facing-before-attack/jump/guard & combo turnaround, 12-frame hitstop-safe input buffer, frontal Just-Guard parry, guard break, bidirectional clinch grab lock, Ukemi & Quick Rise, Qi Orbs MAX Power-Up & MAX Super, 4 switchable prop/item/hazard sprite packs, `LudAudio`/`LudSave`/`LudInput`, deterministic rule tests & 200ms bot evaluators) and 17 multi-engine combat & CSV/assets pitfall checks. |
| **Game Foundation** | `game-develop` | `0.2.8` | General multi-engine starter templates (Godot, Cocos, Unity, Phaser, PixiJS) with 2 switchable sprite packs (`arcade_vibrant`, `pixel_16bit`), live `window.__ludFeel` feel adjustment panel, `window.__ludTest` passive diagnostics & softlock telemetry, `LudAudio` 24-voice priority bus pool, `LudSave` atomic versioned saves, `LudInput` runtime key-rebinding & touch/gamepad prompts, Spine & 2D contact shadow guidelines, and multi-engine gameplay checks. |
| **Platformer & Action-RPG Templates** | `platformer-develop` | `0.4.5` | Classic 2D platformer (`platformer`) and ASTLIBRA-style side-scrolling action-RPG platformer (`action`) templates across all 5 engines (Godot 4, Cocos Creator 3.8, Unity 6, Phaser 3, PixiJS v8) with 2 switchable sprite packs (`fantasy_painted`, `pixel_16bit`), dual-channel hit-freeze input latching, facing-before-attack & grounded footwork lock, weight-scaled melee & `8<->9` uppercut chains, 5-frame Just-Guard / 150f guard delay / Shield Bash & 500f Guard Break, once-per-swing ST energy & Possession Skills, 200f Enemy BREAK (`1.3x` bonus + rescaled gauge recovery), weapon mastery -> permanent Karon passives & `airtime>=5` Double Jump, 10-pan Balance Scale solver, base-5 drops, Boss Battle Barrier, `action-kit`, `window.__ludFeel`, `window.__ludTest`, `LudAudio`/`LudSave`/`LudInput`, 4 design skills, and multi-engine lint rules. |
| **Roguelike Templates** | `roguelike-develop` | `0.7.1` | Dungeon, survivors, and action-room roguelike templates across 5 engines with 2 switchable sprite packs (`dark_dungeon`, `pixel_16bit`), Diablo II 15-mask permille-loop room stitching, non-blocking sub-tile aging stickers, decoupled `repopulate` streams, zero-GC flat-array 2D spatial hashing, subgenre-tailored live `window.__ludFeel` & `window.__ludTest`, `LudAudio`/`LudSave`/`LudInput`, and multi-engine pitfall checks. |
| **RPG Templates** | `rpg-develop` | `0.6.1` | JRPG, tactics, and action RPG templates across 5 engines with 2 switchable sprite packs (`classic_jrpg`, `pixel_16bit`), Diablo II 15-mask `RiftBuilder` procedural rifts (`enter_rift` / `repopulate_rift`), 2-stage equal-roster / rarity-weighted spawns, subgenre-tailored live `window.__ludFeel` & `window.__ludTest`, `LudAudio`/`LudSave`/`LudInput`, whole-map support, and multi-engine RPG checks. |
| **Shooter Templates** | `shooter-develop` | `0.4.6` | FPS/TPS shooter templates across 5 engines with 2 switchable pickup/weapon/beacon sprite packs (`scifi_tactical`, `retro_boomer`), pooled `MaterialPropertyBlock` projectiles, Pointer Lock & twin-stick controls, live `window.__ludFeel` & `window.__ludTest`, `LudAudio`/`LudSave`/`LudInput`, and multi-engine aiming/projectile pitfall checks. |
| **Tower Defense Templates** | `tower-develop` | `0.5.6` | Fixed-route tower defense templates across 5 engines with 2 switchable tower/enemy/HUD sprite packs (`tactical_defense`, `pixel_16bit`), live `window.__ludFeel` & `window.__ludTest`, `LudAudio`/`LudSave`/`LudInput`, and multi-engine route/pathing checks. |

### 🧭 Advisors & Services (6)

| Plugin | ID | Version | Description |
| --- | --- | --- | --- |
| **Action Game Feel Advisor** | `action-game-feel` | `0.6.1` | Progressive-disclosure frame-level action feel guide across 10 genres, deterministic Inverse Dynamics kinematics & move frame-advantage solver (`solve`), MAP-Elites 5-style Feel Menu generator (`palette`), self-describing `window.__ludFeel.getSchema()` (`ui_schema`) emission & cross-engine guide, 25–240Hz frame-budget calculator (`preset`), and non-blocking combat script checkup (`review`). |
| **Game Audio & Scoring Advisor** | `game-audio` | `0.4.0` | Progressive-disclosure game music & SFX advisor across 7 paradigms & 17 genres (incl. Slay the Spire dual-stack/Round-Robin card foley & Diablo II zone hysteresis/block-resume), engine-tailored cue/matrix planner, seamless loop finder, and mix checkup. |
| **Game Balance Advisor** | `game-balance` | `0.12.1` | Progressive-disclosure plain-language numeric advisor, domain-authentic integer solver, 10 behind-the-scenes math calculators (matchup counters, fair pricing, pity/drop odds, Markov pacing, ladders, Diablo II hit/mitigation/breakpoints/NoDrop, Slay the Spire blizzard/truncation/shop economy, A/B stats), source-extracted Monte Carlo `PlayStyle × InputModel` simulator (`simulate`) with Wilson 95% CI & baseline diffing (now accurately parsing beat-'em-up `fighters.csv` `attack_power`/`role=player` and `encounters.csv` wave tables), and joint table (CSV/TSV/JSON) + combat script (GD/TS/JS/CS/Lua) balance reviewer across 37 genres. |
| **Level Design Advisor** | `level-design` | `0.2.0` | Progressive-disclosure world & level generation advisor across 6 construction paradigms & 9 genre archetypes (distilling Diablo II 1.14d 15-mask Lego dungeons, permille loops, 24-ticket aging stickers, decoupled 2-stage spawns, whole-base town gate variants, and POI-shuffled wilderness), deterministic SplitMix64 blueprint solver (`plan`), and non-blocking spatial, room-kit doorway seam, and procedural-script checkups (`review`, `route`, `compare`). |
| **Asset Checker** | `assets` | `0.1.6` | Check missing, outdated, and unexported LudBuild asset references across game source code. |
| **Game Service SDK** | `gamesdk` | `0.1.0` | Integrate accounts, achievements, cloud saves, economy, and multiplayer services into your game. |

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
   - Check out plugin source repositories side by side (so local path dependencies on `../plugin-kit` and `../game-develop/kit` resolve).
   - Bump `version` in `lud-plugin.toml` and `Cargo.toml` (never overwrite an already published version).
   - Ensure both `[plugin]` (English) and `[plugin.zh]` (`display_name`, `summary`, `[plugin.zh.ops]`) are complete and up to date, and keep `cli` semver compatibility accurate.
2. **Test and build the WASI P2 component:**

   ```sh
   cargo test
   cargo build --release --target wasm32-wasip2
   ```

3. **Pack, sign, and update the catalog** (with the publisher Ed25519 private key at `~/.config/ludbuild-plugins/signing-key.pem`, fingerprint `18a1aecf37b595eb`):

   ```sh
   # Pack and sign into packages/<name>/
   lud-cli plugin pack <plugin-dir> --out ./packages/<name>
   lud-cli plugin sign ./packages/<name>/<name>-<version>.ludplugin \
     --key ~/.config/ludbuild-plugins/signing-key.pem

   # Rebuild and sign lud-plugin-index.json
   lud-cli plugin index . --name ludbuild \
     --key ~/.config/ludbuild-plugins/signing-key.pem
   ```

   *(Or from a LudBuild monorepo checkout: `bun scripts/release/plugin-repo.ts --repo <this-repo> --plugins <plugin-dir>...`.)*

4. **Apply catalog policy & verify everything before pushing:**

   ```sh
   bun scripts/curate-index.ts --key ~/.config/ludbuild-plugins/signing-key.pem
   bun scripts/verify-index.ts
   ```

5. **Update both `README.md` and `README.zh-CN.md`** if plugin versions or catalog entries changed, commit, and push to `main`.

> **Never commit private signing keys into this repository.** Rotating or discarding the signing key breaks pinned clients.
