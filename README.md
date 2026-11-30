# LudBuild Official Plugin Catalog

The official [LudBuild](https://github.com/ludbuild/plugins) plugin catalog, published as a signed plugin source consumed by the LudBuild desktop client and `lud-cli`.

| Source name | Raw index URL | Signer fingerprint (Ed25519) |
| --- | --- | --- |
| `ludbuild` | `https://raw.githubusercontent.com/ludbuild/plugins/refs/heads/main/lud-plugin-index.json` | `18a1aecf37b595eb` |

## Using this catalog

The LudBuild desktop client ships with this source preconfigured as `ludbuild` and pinned to signer fingerprint `18a1aecf37b595eb`.

With `lud-cli`:

```sh
lud-cli plugin source add https://raw.githubusercontent.com/ludbuild/plugins/refs/heads/main/lud-plugin-index.json
lud-cli plugin search
lud-cli plugin install godot-export
```

On first use of a third-party source, `lud-cli` asks you to trust the signer. Verify that the Ed25519 fingerprint is `18a1aecf37b595eb` before confirming. Any subsequent change of signer is refused.

## Repository layout

```text
lud-plugin-index.json                                   signed catalog index (lud-plugin-index/2)
lud-plugin-index.json.sig                               detached Ed25519 signature (lud-plugin-signature/1)
packages/<name>/<name>-<version>[-<target>].ludplugin   signed plugin package archive
packages/<name>/<name>-<version>[-<target>].ludplugin.sig
icons/<sha256>.png                                      plugin icons, content-addressed
catalog-policy.json                                     default-catalog exclusion list
scripts/curate-index.ts                                 apply catalog-policy.json and re-sign index
scripts/verify-index.ts                                 verify index schema, exclusions, hashes, and signatures
```

Every `.ludplugin` package is a ZIP archive containing `lud-plugin.toml`, `plugin.wasm` (or contributed template data), `capabilities.json`, `files.json` (`lud-plugin-files/1`), and optional `skills/`, `ui-assets/`, and `icon.png`. Every package is signed with a detached `.sig` (`lud-plugin-signature/1`), and the index records each package's SHA-256 hash, byte size, and signer fingerprint (`18a1aecf37b595eb`).

## Plugin development

Plugins target the unified LudBuild WIT contract (`ludbuild:plugin@0.1.4`), declare metadata in `lud-plugin.toml`, and build to `wasm32-wasip2` components (or contribute data-only `lud.template/1` templates).

Shared Rust SDKs (checked out beside plugin source repositories):

| Shared SDK | Used by |
| --- | --- |
| `plugin-kit` (`plugin-api`, `plugin-protocols`, `plugin-guest`) | `assets`, `godot-export`, `unity-export`, `cocos-export`, `phaser-export`, `pixi-export`, `level-design` |
| `game-develop/kit` | `game-develop`, `roguelike-develop`, `rpg-develop`, `shooter-develop`, `tower-develop` |

Playtest plugins (`godot-playtest`, `unity-playtest`, `cocos-playtest`, `html-playtest`), data/skill plugins (`game-starter`, `action-game-feel`, `game-balance`, `gamesdk`), and engine exporters all conform to:

- Manifest: `lud-plugin.toml` (`#:schema schemas/lud-plugin.schema.json`)
- WIT package: `ludbuild:plugin@0.1.4`
- Protocols: `lud.lint/1`, `lud.template/1`
- Platform read methods: `lud.mirror.nodes`, `lud.mirror.node`, `lud.mirror.locks`
- Node URI scheme: `ludbuild://<uuid>`

See [examples/lud-plugin.toml](examples/lud-plugin.toml) for a reference manifest.

## Publishing a new version (maintainers)

1. Check out the plugin source repositories side by side (so path dependencies on `../plugin-kit` and `../game-develop/kit` resolve), make your changes, and bump `version` in `lud-plugin.toml` and `Cargo.toml`. A published version is never overwritten.
2. Verify tests and component build inside the plugin directory:

   ```sh
   cargo test
   cargo build --release --target wasm32-wasip2
   ```

3. From a LudBuild main repository checkout, with the publisher Ed25519 key at `~/.config/ludbuild-plugins/signing-key.pem` (fingerprint `18a1aecf37b595eb`):

   ```sh
   bun scripts/release/plugin-repo.ts --repo <this checkout> --plugins <plugin-dir>...
   ```

   This packs and signs each new `.ludplugin` version into `packages/`, copies content-addressed icons into `icons/`, and rebuilds `lud-plugin-index.json` + `lud-plugin-index.json.sig`.
4. Apply `catalog-policy.json` and re-sign the index:

   ```sh
   bun scripts/curate-index.ts --key ~/.config/ludbuild-plugins/signing-key.pem
   ```

5. Verify every indexed package hash, signature, schema, signer fingerprint, and exclusion rule:

   ```sh
   bun scripts/verify-index.ts
   ```

6. Review, commit, and push to `https://github.com/ludbuild/plugins`.

Keep the signing private key outside this repository. Never rotate or discard it casually—changing the signer breaks pinned clients.
