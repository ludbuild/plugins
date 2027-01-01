# AGENTS.md — LudBuild Official Plugin Catalog

> This repository is **Agent-native**. If you are an AI coding agent (LudBuild Agent, Claude Code, Codex, Cursor, Antigravity, etc.) assisting a user with this repository, read this file first to route the user's request cleanly and safely.
>
> **Language rule:** Reply in the user's language (English or Simplified Chinese). Whenever creating or editing plugin manifests, documentation, or skills, **always maintain bilingual English + Simplified Chinese content**.

---

## What This Repository Contains

This is the official signed plugin catalog for **LudBuild** (`https://github.com/ludbuild/plugins`), consumed by the LudBuild desktop client (`> 0.2.2`) and `lud-cli`:

| Property | Value |
| --- | --- |
| Built-in source name | `ludbuild` |
| Raw index URL | `https://raw.githubusercontent.com/ludbuild/plugins/refs/heads/main/lud-plugin-index.json` |
| Index schema | `lud-plugin-index/2` |
| Signature schema | `lud-plugin-signature/1` (Ed25519) |
| Official signer fingerprint | `18a1aecf37b595eb` |
| Client compatibility | `> 0.2.2` (`0.2.3+`) |

Key paths:
- `lud-plugin-index.json` + `lud-plugin-index.json.sig` — signed catalog index (20 official plugins, full EN + ZH metadata)
- `packages/<name>/<name>-<version>.ludplugin[.sig]` — immutable signed plugin archives
- `icons/<sha256>.png` — content-addressed plugin icons
- `skills/create-plugin-repo/` — step-by-step Agent Skill & tutorial (`SKILL.md` / `SKILL.zh-CN.md`) for building custom plugins and third-party plugin repositories
- `examples/lud-plugin.toml` — reference bilingual plugin manifest
- `catalog-policy.json` + `scripts/curate-index.ts` + `scripts/verify-index.ts` — curation and cryptographic verification scripts

---

## Route by User Goal

### 1. Help the user choose, install, or use official plugins

1. Inspect `lud-plugin-index.json` (or run `lud-cli plugin search --json`) to inspect the latest plugin IDs, versions, `cli` compatibility, and capabilities.
2. Match the user's engine or workflow:
   - **Godot:** `godot-export` (sync + lint + headless + in-app playtest)
   - **Unity:** `unity-export` (sync + lint + WebGL playtest)
   - **Cocos Creator 3.x:** `cocos-tool` (sync + lint + web playtest)
   - **Web (Phaser / PixiJS / Three.js / HTML5):** `web-tool` (Phaser 3 / PixiJS 8 sync + HTML5/Web playtest)
   - **Starter game templates:** `arpg3d-develop`, `beatemup-develop`, `card-develop`, `game-develop`, `incremental-develop`, `platformer-develop`, `roguelike-develop`, `rpg-develop`, `shmup-develop`, `shooter-develop`, `slg-develop`, `tower-develop`
   - **Project tools & services:** `assets`, `gamesdk`, `ludisle-publish`
   - **Game design:** Use built-in Agent skills `game-optimize`, `game-sound-design` and `game-level-design`. For genre-specific calculations and guides, install `genre-tuning` (LudBuild 0.8.0+).
3. Check the user's client version (`lud-cli --version`) — official plugins require LudBuild **`> 0.2.2`**.
4. Install with `lud-cli plugin install <id>` (always let the user confirm installation prompts in the desktop client; never attempt to bypass confirmation).

### 2. Help the user build their own plugin or host a custom plugin catalog

**Read and follow the bundled skill before doing anything else:**
- English: [`skills/create-plugin-repo/SKILL.md`](skills/create-plugin-repo/SKILL.md) + [`references/manifest-and-index.md`](skills/create-plugin-repo/references/manifest-and-index.md)
- 简体中文：[`skills/create-plugin-repo/SKILL.zh-CN.md`](skills/create-plugin-repo/SKILL.zh-CN.md) + [`references/manifest-and-index.zh-CN.md`](skills/create-plugin-repo/references/manifest-and-index.zh-CN.md)

Core workflow summary:
1. Scaffold with `lud-cli plugin new <name>` (or `--template lint`) and fill both `[plugin]` and `[plugin.zh]` in `lud-plugin.toml`.
2. Test locally with `cargo test && cargo build --release --target wasm32-wasip2`, `lud-cli plugin link .`, and `lud-cli plugin test <name>`.
3. Generate an Ed25519 PKCS#8 PEM key outside Git (`openssl genpkey -algorithm ED25519 -out ~/.config/<studio>-plugins/signing-key.pem && chmod 600 ...`).
4. Pack, sign, and index into a public Git/HTTPS repo with `lud-cli plugin pack`, `lud-cli plugin sign`, and `lud-cli plugin index`.
5. Test locally with `lud-cli plugin source add <local-repo-path> --dry-run` before pushing.

### 3. Maintain or publish updates to this official catalog

1. Never overwrite an already published `packages/<name>/<name>-<version>.ludplugin` — always bump `version`.
2. Ensure every plugin manifest includes complete bilingual metadata (`[plugin]` + `[plugin.zh]` + `[plugin.zh.ops]`).
3. Pack, sign, and regenerate `lud-plugin-index.json` + `.sig` via `lud-cli plugin pack/sign/index` (or `scripts/release/plugin-repo.ts` in the LudBuild checkout for source builds). Pack prebuilt game templates directly from `dist/staged-plugins/<name>`.
4. Run `bun scripts/curate-index.ts --key <key-path>` and `bun scripts/verify-index.ts` and verify zero errors.
5. Update **both** `README.md` and `README.zh-CN.md` whenever plugins or versions change.

---

## Non-Negotiable Safety & Integrity Rules

1. **Never hand-edit `lud-plugin-index.json` or any `.sig` file.** Signatures cover exact bytes/hashes; manual edits invalidate cryptographic verification.
2. **Never commit, print, or store Ed25519 private keys (`*.pem`) inside any repository.**
3. **Never weaken `catalog-policy.json` or skip `bun scripts/verify-index.ts`** before committing or pushing catalog changes.
4. **Always keep plugin docs, READMEs, skills, and manifests bilingual (EN + ZH).**
5. **Never push to remote without explicit user instruction.**
