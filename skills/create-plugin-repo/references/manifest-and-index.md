# Manifest, Index & Troubleshooting Reference

[English](manifest-and-index.md) · [简体中文](manifest-and-index.zh-CN.md)

## 1. `lud-plugin.toml` Structure

```toml
#:schema schemas/lud-plugin.schema.json

[plugin]
name = "my-plugin"                      # Lowercase [a-z0-9-], also the CLI command name
display_name = "My Plugin"              # English display title shown in LudBuild UI
version = "0.1.0"                       # SemVer (immutable once published)
icon = "icon.png"                       # Optional square PNG icon
summary = "One-line English summary."   # Shown on cards and search results
api = "ludbuild:plugin@0.1.4"           # Target WIT contract version
cli = ">0.2.2"                          # Optional SemVer range for compatible LudBuild client/CLI
component = "target/wasm32-wasip2/release/my_plugin.wasm"

[plugin.zh]
display_name = "我的插件"               # Simplified Chinese display title
summary = "一行中文功能简介。"           # Shown when client locale is zh

[plugin.zh.ops]
analyze = "分析当前工程并输出优化建议。" # Keyed by capability op name

[permissions]
read = ["**/*.gd", "**/*.ts"]           # Read globs relative to project root
platform = "read"                       # Optional: read local LudBuild mirror (lud.mirror.*)
exec = ["godot"]                        # Optional: declared external tools
calls = ["assets"]                      # Optional: invoke another installed plugin

[[skills]]
topic = "guide"
path = "skills/guide.md"                # Bundled Agent guidance loaded by LudBuild
```

### Pure-Data Template Plugins (`lud.template/1`)

A data-only template plugin can omit `component`. Declare each operation with `[[contributes]]`, `protocol = "lud.template/1"` and a directory such as `data = "templates/islands"`. Define its engine and parameters in `template.toml` and keep project files in `files/`.

For one game with multiple engines, place an optional `group.json` beside the first operation's `template.toml`. List exact operation names in display order. Each operation belongs to at most one group, with one choice per engine. Ungrouped operations appear individually.

```json
{
  "title": { "en": "Island adventure", "zh": "海岛冒险" },
  "description": { "en": "Explore islands by boat", "zh": "驾船探索群岛" },
  "keywords": "sailing 航海",
  "order": 20,
  "ops": ["islands", "voyage"]
}
```

`plugin pack` validates groups. A signed `plugin index` generates `lud-plugin-templates.json` keyed by package SHA-256. Publish it beside the main index. Refresh the source and check `lud-cli plugin search lud.template/1 --jq '.data.value.template_listings'`.

## 2. Protocol & Platform Contracts

| Contract | Value | Purpose |
| --- | --- | --- |
| Manifest file | `lud-plugin.toml` | Plugin declaration |
| WIT API | `ludbuild:plugin@0.1.4` | Host/guest WebAssembly interface |
| Lint protocol | `lud.lint/1` | Structured findings & host-applied fixes |
| Template protocol | `lud.template/1` | Project starter template definitions |
| Platform mirror reads | `lud.mirror.nodes`, `lud.mirror.node`, `lud.mirror.locks` | Read local mirrored LudBuild nodes |
| Node URI scheme | `ludbuild://<uuid>` | Canonical node reference |

## 3. UI Integration Points (`[[ui.actions]]` / `[[ui.views]]`)

Only declare UI actions where a real workbench context exists:
- `place = "playtest"` — wires into the workspace topbar **Playtest** button.
- `place = "node-menu"` — adds a context-menu action on matching asset node types (`when.node_types = [...]`).
- General analysis, code generation, and advisor capabilities should be exposed as clean `capabilities` + bundled `[[skills]]` so the docked **LudBuild Agent** invokes them with full workspace context.

## 4. Index & Signature Schemas

- **Index file (`lud-plugin-index.json`, schema `lud-plugin-index/2`):**
  Lists every plugin entry, its versions, `cli` compatibility range, `zh` translations, `ops`, `permissions`, `icon` SHA-256 reference, package relative `url` (`packages/<name>/<file>.ludplugin`), byte `size`, `sha256`, and 16-char `signer` fingerprint.
- **Signature files (`*.sig`, schema `lud-plugin-signature/1`):**
  JSON envelope containing `schema`, hex-encoded Ed25519 `public_key`, and hex-encoded signature `value`.
  - Package `.ludplugin.sig` signs the raw 32-byte SHA-256 digest of the `.ludplugin` file.
  - `lud-plugin-index.json.sig` signs the exact bytes of `lud-plugin-index.json`.

## 5. Supported Source Addresses

| Format | Example | Notes |
| --- | --- | --- |
| HTTPS index URL (recommended) | `https://raw.githubusercontent.com/org/repo/refs/heads/main/lud-plugin-index.json` | Fastest direct HTTP fetch; no git clone required |
| Public HTTPS Git repo | `https://github.com/org/repo` or `https://github.com/org/repo#v1` | Optional `#branch-or-tag`; `lud-plugin-index.json` must sit at tree root |
| Local Git repo path (dev/test) | `/path/to/my-ludbuild-plugins` | Great for offline testing before pushing |
| Local loopback HTTP (dev/test) | `http://127.0.0.1:8080/lud-plugin-index.json` | Plain HTTP is allowed only on loopback (`127.0.0.1` / `localhost`) |

**Not allowed:** `ssh://`, `git@host:`, `git://`, URLs with embedded usernames/passwords/tokens, or URL query strings.

## 6. Common Errors & Fixes

| Error | Cause | Fix |
| --- | --- | --- |
| `SOURCE_SIGNER_CHANGED` | Index was re-signed with a different Ed25519 key than previously pinned | Restore the original publisher key, or ask users to remove and re-add the source |
| `SOURCE_NAME_MISMATCH` | Source name passed to `source add` differs from `name` inside `lud-plugin-index.json` | Omit `<name>` in `source add <url>` or match `--name` used in `lud-cli plugin index` |
| `PLUGIN_INCOMPATIBLE` | User's LudBuild client version does not match `plugin.cli` (e.g. `>0.2.2`) | Upgrade LudBuild client, or publish a version with a matching `cli` range |
| `NOT_FOUND` | Missing `lud-plugin-index.json` or `.sig` at the configured branch/URL | Verify both `lud-plugin-index.json` and `lud-plugin-index.json.sig` are pushed and return HTTP 200 |
