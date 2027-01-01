---
name: create-ludbuild-plugin-repo
description: Build a LudBuild plugin (WebAssembly WASI P2 or data-only template), sign `.ludplugin` packages with Ed25519, generate a signed `lud-plugin-index.json` catalog repository, publish it on GitHub/GitLab/HTTPS, and add it as a plugin source in LudBuild.
---

# Create Your Own LudBuild Plugin & Plugin Catalog Repository

[English](SKILL.md) · [简体中文](SKILL.zh-CN.md)

Use this skill whenever a user wants to:
- Build a custom LudBuild plugin (`lud-cli plugin new` / WASI P2 component or `lud.template/1` data plugin)
- Set up and maintain their own third-party LudBuild plugin catalog repository
- Pack, sign, index, host, and test `.ludplugin` packages with Ed25519 trust pinning

For full manifest, i18n, permission, and index schema details, read [references/manifest-and-index.md](references/manifest-and-index.md).

---

## Prerequisites

1. **LudBuild Desktop Client & `lud-cli`** installed (`> 0.2.2`, verify with `lud-cli --version`).
2. **Rust toolchain + WASI P2 target** (for WebAssembly plugins):
   ```sh
   rustup target add wasm32-wasip2
   ```
3. **`openssl`** (for generating an Ed25519 PKCS#8 PEM signing key) and **`git`**.

---

## Step 1: Scaffold and Develop a Plugin

Create a starter plugin with `lud-cli`:

```sh
# General command/tool plugin
lud-cli plugin new my-game-helper

# Or a lint provider implementing lud.lint/1
lud-cli plugin new my-lint-check --template lint
```

### Required Bilingual Metadata (`lud-plugin.toml`)

Always maintain **both English (`[plugin]`) and Simplified Chinese (`[plugin.zh]`)** metadata so the LudBuild desktop UI renders cleanly in both locales:

```toml
[plugin]
name = "my-game-helper"
display_name = "My Game Helper"
version = "0.1.0"
icon = "icon.png"
summary = "Short, clear English description of what this plugin does."
api = "ludbuild:plugin@0.1.4"
cli = ">0.2.2"
component = "target/wasm32-wasip2/release/my_game_helper.wasm"

[plugin.zh]
display_name = "我的游戏助手"
summary = "简明清晰的中文功能简介。"

[plugin.zh.ops]
hello = "执行示例检查并返回结构化结果。"

[permissions]
read = ["**"]
platform = "read"
```

### Build and Test Locally Before Packaging

```sh
cd my-game-helper

# 1. Run unit tests and compile to wasm32-wasip2
cargo test
cargo build --release --target wasm32-wasip2

# 2. Link locally into LudBuild for rapid iteration
lud-cli plugin link .

# 3. Validate manifest, capabilities, and dry-run examples
lud-cli plugin test my-game-helper

# 4. Run an operation directly
lud-cli my-game-helper hello --dry-run

# 5. Unlink when done testing locally
lud-cli plugin unlink my-game-helper
```

---

## Step 2: Generate Your Publisher Signing Key (Once)

LudBuild verifies every plugin package and catalog index with **Ed25519** signatures and pins each source to the publisher's key fingerprint on first trust.

Generate a dedicated PKCS#8 PEM key **outside** any Git repository:

```sh
mkdir -p ~/.config/my-ludbuild-plugins
openssl genpkey -algorithm ED25519 -out ~/.config/my-ludbuild-plugins/signing-key.pem
chmod 600 ~/.config/my-ludbuild-plugins/signing-key.pem
```

> **CRITICAL:**
> - **Never commit `signing-key.pem`** to Git.
> - **Back it up securely.** Rotating the key later will cause existing users' LudBuild clients to reject updates until they manually remove and re-add your source.

---

## Step 3: Create Your Plugin Catalog Repository

A LudBuild plugin source is simply a public Git repository (or static HTTPS directory) with this layout:

```text
my-ludbuild-plugins/
├── README.md                                  # English catalog overview
├── README.zh-CN.md                            # Chinese catalog overview
├── lud-plugin-index.json                      # Generated & signed catalog index
├── lud-plugin-index.json.sig                  # Detached Ed25519 signature
├── lud-plugin-templates.json                  # Signed companion for template sources
├── icons/<sha256>.png                         # Content-addressed icons (auto-extracted)
└── packages/
    └── my-game-helper/
        ├── my-game-helper-0.1.0.ludplugin     # Packed plugin ZIP archive
        └── my-game-helper-0.1.0.ludplugin.sig # Detached Ed25519 signature
```

Initialize the repository:

```sh
mkdir my-ludbuild-plugins && cd my-ludbuild-plugins
git init -b main
mkdir -p packages
```

---

## Step 4: Pack, Sign, and Build the Signed Index

Run these commands from the root of `my-ludbuild-plugins/`:

```sh
KEY="$HOME/.config/my-ludbuild-plugins/signing-key.pem"

# 1. Pack the built plugin into packages/<name>/
lud-cli plugin pack ../my-game-helper --out ./packages/my-game-helper

# 2. Sign the .ludplugin archive (writes .ludplugin.sig beside it)
lud-cli plugin sign ./packages/my-game-helper/my-game-helper-0.1.0.ludplugin --key "$KEY"

# 3. Generate lud-plugin-index.json, lud-plugin-index.json.sig, and icons/
#    --name must be a lowercase identifier (letters, digits, hyphens)
lud-cli plugin index . --name my-studio --key "$KEY"
```

Verify the generated index:
- Confirm `lud-plugin-index.json` and `lud-plugin-index.json.sig` exist at the repository root.
- For `lud.template/1` plugins, check the generated `lud-plugin-templates.json` against the [template declarations](references/manifest-and-index.md). Publish its groups, operations and engines alongside the main index.
- Confirm `packages/my-game-helper/my-game-helper-0.1.0.ludplugin` and `.sig` exist.
- Note the 16-character hex `signer` fingerprint printed in the output (share this in your repository's `README.md` and `README.zh-CN.md` so users can verify it on first trust).

---

## Step 5: Test Your Catalog Locally Before Pushing

LudBuild supports adding a **local Git repository path** (or loopback `http://127.0.0.1:<port>/lud-plugin-index.json`) directly as a plugin source:

```sh
# Commit your first version locally
git add README.md README.zh-CN.md lud-plugin-index.json lud-plugin-index.json.sig icons packages
if [ -f lud-plugin-templates.json ]; then git add lud-plugin-templates.json; fi
git commit -m "feat(catalog): publish my-game-helper 0.1.0"

# Preview adding the local catalog without modifying config
lud-cli plugin source add "$(pwd)" --dry-run

# Add and approve in the desktop client, then search and test install
lud-cli plugin source add "$(pwd)" --yes
lud-cli plugin search
lud-cli plugin install my-game-helper --dry-run
```

---

## Step 6: Publish to GitHub / GitLab / HTTPS

Push your catalog repository to any **public HTTPS** host (no SSH credentials or tokens are needed by end users):

```sh
git remote add origin git@github.com:<your-org>/my-ludbuild-plugins.git
git push -u origin main
```

End users can now add your catalog in two ways:

1. **In LudBuild Desktop Client:**
   Open **Settings → Plugin Sources → Add Source**, then paste either:
   - The raw index URL (recommended, fastest):
     `https://raw.githubusercontent.com/<your-org>/my-ludbuild-plugins/refs/heads/main/lud-plugin-index.json`
   - Or the public Git repository URL:
     `https://github.com/<your-org>/my-ludbuild-plugins`
2. **With `lud-cli`:**
   ```sh
   lud-cli plugin source add https://raw.githubusercontent.com/<your-org>/my-ludbuild-plugins/refs/heads/main/lud-plugin-index.json --yes
   lud-cli plugin search
   lud-cli plugin install my-game-helper
   ```

---

## Step 7: Releasing Future Versions

When releasing `0.2.0` of a plugin:
1. Bump `version` in both `lud-plugin.toml` and `Cargo.toml` (**never overwrite an existing published version file**).
2. Update both `[plugin]` (English) and `[plugin.zh]` (Chinese) if capabilities changed.
3. Rebuild: `cargo test && cargo build --release --target wasm32-wasip2`.
4. Pack, sign, and re-index:
   ```sh
   lud-cli plugin pack ../my-game-helper --out ./packages/my-game-helper
   lud-cli plugin sign ./packages/my-game-helper/my-game-helper-0.2.0.ludplugin --key "$KEY"
   lud-cli plugin index . --name my-studio --key "$KEY"
   ```
   `lud-cli plugin index` automatically extends the existing `lud-plugin-index.json` while preserving older versions.
5. Update both `README.md` and `README.zh-CN.md`, commit, and push to `main`.

---

## Quality Checklist Before Publishing

- [ ] `lud-plugin.toml` has complete English `[plugin]` and Chinese `[plugin.zh]` (`display_name`, `summary`, `[plugin.zh.ops]`).
- [ ] `cli` semver range accurately reflects required LudBuild client versions (e.g. `cli = ">0.2.2"`).
- [ ] `[permissions]` follows least privilege (only request `read`, `platform`, `exec`, `calls` you actually use).
- [ ] `lud-cli plugin test <name>` passes cleanly.
- [ ] Every `.ludplugin` package has a matching `.sig` signed by the same publisher Ed25519 key as `lud-plugin-index.json.sig`.
- [ ] Private key `signing-key.pem` is NOT inside the repository.
- [ ] Both `README.md` and `README.zh-CN.md` document the raw index URL and 16-char signer fingerprint.
