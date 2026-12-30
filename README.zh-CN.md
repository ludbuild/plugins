<div align="center">

# LudBuild 官方插件目录

**为 LudBuild AI 原生游戏创作工作台提供经签名的 WebAssembly 与多引擎模板插件。**

[English](README.md) · [简体中文](README.zh-CN.md)

[![官方插件](https://img.shields.io/badge/官方插件-18_个-2563eb?style=flat-square)](#插件目录一览)
[![Agent 友好](https://img.shields.io/badge/Agent_友好-AGENTS.md_%2B_Skills-7c3aed?style=flat-square)](#推荐方式交给-ai-agent-使用本仓库)
[![客户端兼容](https://img.shields.io/badge/LudBuild_客户端-%3E0.2.2-16a34a?style=flat-square)](#快速开始)
[![索引协议](https://img.shields.io/badge/索引协议-lud--plugin--index%2F2-6366f1?style=flat-square)](#仓库目录结构)
[![WIT 契约](https://img.shields.io/badge/WIT-ludbuild%3Aplugin%400.1.5-0f766e?style=flat-square)](#搭建你自己的插件库)
[![Ed25519 签名](https://img.shields.io/badge/Ed25519-18a1aecf37b595eb-0284c7?style=flat-square)](#安全与校验机制)

</div>

---

本仓库是 **LudBuild 官方插件源**，托管已签名的插件索引（`lud-plugin-index.json`）、独立 Ed25519 签名（`.sig`）、内容寻址图标与 `.ludplugin` 发布包，供 **LudBuild 桌面客户端**与 **`lud-cli`** 直接消费。

> **双语维护约定：** 所有 LudBuild 官方插件的清单元数据（`[plugin]` + `[plugin.zh]`）、文档与教程 Skill 均保持 **英文 + 简体中文** 双语同步维护。

<a id="推荐方式交给-ai-agent-使用本仓库"></a>
## 🤖 推荐方式：交给 AI Agent 使用本仓库

本仓库原生面向 **AI Agent** 设计，根目录内置 [`AGENTS.md`](AGENTS.md) 导航与 [`skills/`](skills/README.zh-CN.md) 完整教程。你无需手动啃文档，直接把本仓库交给 **LudBuild Agent、Claude Code、Codex、Cursor 或 Antigravity** 即可开箱使用：

- **自动挑选并安装适配插件：**
  > *「读取 `https://github.com/ludbuild/plugins`，根据我当前的 Godot / Unity / Cocos / Web 游戏工程，推荐并帮我安装合适的 LudBuild 插件。」*
- **从零开发你自己的插件：**
  > *「按照 `https://github.com/ludbuild/plugins` 里的 `AGENTS.md` 和 `skills/create-plugin-repo/SKILL.zh-CN.md`，帮我初始化、编译并本地测试一个新的 LudBuild 插件。」*
- **为团队搭建私有/社区签名插件库：**
  > *「按照 `https://github.com/ludbuild/plugins` 中的 `create-plugin-repo` Skill，帮我搭建一个带 Ed25519 签名、可发布到 GitHub 的团队插件仓库。」*

<a id="快速开始"></a>
## ⚡ 快速开始

### 桌面客户端（已内置）

LudBuild 客户端 **`> 0.2.2`** 已默认内置本插件源（源名称 `ludbuild`，固定校验 Ed25519 签名指纹 `18a1aecf37b595eb`）。打开客户端 **插件 → 市场** 即可一键浏览与安装，无需手动配置。

| 配置项 | 值 |
| --- | --- |
| **来源名称** | `ludbuild` |
| **线上索引地址** | `https://raw.githubusercontent.com/ludbuild/plugins/refs/heads/main/lud-plugin-index.json` |
| **签名者指纹（Ed25519）** | `18a1aecf37b595eb` |
| **兼容客户端版本** | `> 0.2.2`（`0.2.3+`） |

### 命令行（`lud-cli`）

```sh
# 浏览内置官方插件目录（LudBuild > 0.2.2 默认已配置）
lud-cli plugin search

# 安装插件
lud-cli plugin install godot-export

# 如需在其他环境手动添加本插件源
lud-cli plugin source add https://raw.githubusercontent.com/ludbuild/plugins/refs/heads/main/lud-plugin-index.json --yes
```

---

<a id="插件目录一览"></a>
## 🧩 插件目录一览

全部 **18 个官方插件**均使用 Ed25519（`18a1aecf37b595eb`）签名，并内置完整的中英文名称、简介与操作说明。各版本所需的最低客户端版本见插件索引。

LudBuild Agent 内置 `game-optimize`（数值平衡与操作手感）、`game-sound-design`（声音设计）和 `game-level-design`（关卡设计与路线检查）。这些技能无需安装顾问插件。历史安装包保留在 `packages/` 中。

### 🛠️ 引擎工具与试玩（4）

| 插件名称 | 包 ID | 版本 | 功能简介 |
| --- | --- | --- | --- |
| **Godot 引擎工具** | `godot-export` | `0.12.7` | 将 LudBuild 资源（含 Spine 4.2、`scrolling_scene` 2.5D 纵深清版模式与统一 `footY` `z_index` 排序/`lud_walk_z_band` 元数据、多变体 `sound-pool/1.0` 原生 `AudioStreamRandomizer` `.randomizer.tres` 导出、内置 `frame_player.gd` 与 `prop_player.gd` 运行时、3D `BoneAttachment3D` 骨骼挂点、无头 `NavigationRegion3D` 烘焙、2D 跨高度层 `NavigationLink2D`、原生 `TileSet` 地形集与 UI 9-Slice `Theme`）同步为 Godot 原生资源，检查工程问题（34+ 条 Godot 4 物理/信号/Shader/UID/导出静态规则与自动修复）、检测无头运行 `SCRIPT ERROR`，并支持一键内嵌试玩。 |
| **Unity 引擎工具** | `unity-export` | `0.8.6` | 将 LudBuild 资源（含 Spine 4.2、`scrolling_scene` 2.5D 纵深清版模式与统一 `footY` `sortingOrder`/障碍 `PolygonCollider2D`、零 GC 粒子 C# 运行时、动作时间窗、武器挂点回退与整图可行走纵深带）同步为 Unity 原生资源、预制体与绑定代码，检查工程问题（27+ 条 C#/YAML/WebGL/DOTS/像素静态规则、`.CompareTag` 自动修复与 `UnityLockfile` 预检），并支持构建 WebGL 在 LudBuild 内直接试玩。 |
| **Cocos 引擎工具** | `cocos-tool` | `0.8.6` | 将 LudBuild 资源（含 Spine 4.2、`scrolling_scene` 2.5D 纵深清版模式与 `WfYSortContainer` `wfFootY` 排序/障碍碰撞体、零分配粒子/Y-Sort TypeScript 运行时、动作时间窗、武器挂点回退与整图可行走纵深带）同步为 Cocos Creator 3.x 原生资源，检查工程问题（15+ 条 TS 生命周期/热路径/资源静态规则），并支持构建 Web 版本在 LudBuild 内直接试玩。 |
| **Web 引擎工具** | `web-tool` | `0.5.6` | 根据 LudBuild 导出资源生成 Phaser 3、PixiJS 8 或独立 Three.js 资源清单与加载器（含 `scrolling_scene` 2.5D 纵深清版模式、统一 `footY` depth/`zIndex` 与 `updateActorDepth`、`WfModelAnimator`、`SkeletonUtils.clone`、骨骼 `SOCKET` 动态跟随、`RoomEnvironment` PBR 环境光、`disposeObject3D`、`WfCameraRig` 与 `wf-dom-ui.ts`），提供固定步长 Vite + Three.js + Rapier 3D 起步工程（`scaffold-three`）、13 条 Web 游戏静态体检（`lint`）、门户发布打包（`package-zip`）及内嵌试玩。 |

### 📦 游戏模板（11）

下表中 9 个多引擎插件和 Phaser 战略插件的所列版本需要 **LudBuild 0.6.6 及以上版本**。安装包只存一份相同内容，创建的每个游戏工程仍有完整、独立的文件。旧客户端可继续从目录安装与其兼容的最新版本。仅支持 Godot 的第三人称 3D 动作 RPG 维持原有版本要求。

Godot、Cocos、Unity、Phaser 和 PixiJS 的 80 个可玩模板均内置移动端触控。卡牌插件另带一个支持触控的静态 Web 工程。操作随玩法变化，例如点按地图建塔，或双指同时移动和瞄准。使用 LudBuild 0.3.26 及以上版本，Agent 可在试玩时查询游戏支持的动作并检查执行结果。各模板和引擎支持的操作有差异。已有项目保留原有代码。

新建网页工程在工作台重新试玩时会沿用本项目的存档。房间和幸存者玩法分别保存钱包。第一人称和第三人称射击会在游戏中重试失败的检查点存档。等待写入期间仍可在本局复活，若写入成功前退出游戏，该检查点进度可能丢失。

| 插件名称 | 包 ID | 版本 | 功能简介 |
| --- | --- | --- | --- |
| **第三人称 3D 动作 RPG** | `arpg3d-develop` | `0.9.1` | Godot 4.7 近战冒险，包含锁定、连击、弹反、四场战斗和检查点存档。可独立调整模型比例与锁定镜头。 |
| **横版清版动作模板** | `beatemup-develop` | `0.9.8` | 五引擎对齐的 2.5D 横版清版战斗、单源规格与 LudCore 规则核、敌人波次、纵深排序、多引擎 `combat-kit`/`bind`/`lint` 与受击反馈。 |
| **卡牌游戏起步模板** | `card-develop` | `0.2.3` | 用静态 Web、Godot、Unity、Phaser、PixiJS 或 Cocos 创建单人卡牌游戏。可选顺序连牌或回合护航、单站练习或三站选牌，牌表可编辑。 |
| **多引擎游戏基础** | `game-develop` | `0.4.9` | 五引擎对齐的起步工程，接入单源规格、`StarterSim`/`StarterBots` LudCore 核、声明式 `feel_schema` 手感生成、可切换精灵、跨引擎静态检查与试玩状态查询。 |
| **平台跳跃与横版动作 RPG 模板** | `platformer-develop` | `0.7.8` | 五引擎对齐的 2D 平台跳跃（默认，含土狼时间/跳跃缓冲/可变跳高/非对称下落重力）与通用模块化横版动作模板，接入单源规格与 LudCore 核、实时 LudFeel 手感、平衡机器人、全引擎双套贴图包及多引擎 `action-kit`/`lint`。 |
| **Roguelike 模板** | `roguelike-develop` | `0.11.5` | 覆盖五引擎的地牢、幸存者与动作房间模板。幸存者支持可选的精英宝箱、三组武器和被动联动，以及开发/预览专用可选 `F8` 实时压迫遥测浮层与预览桥接。 |
| **RPG 模板** | `rpg-develop` | `0.9.7` | 五引擎动作 RPG 可用 `--loot` 开启掉落换装。五引擎对齐的回合制、战棋与动作 RPG，接入单源规格与 LudCore 核、全引擎双套贴图包、五引擎 `whole-map` 整图套件与跨引擎检查。 |
| **飞机大战模板** | `shmup-develop` | `0.1.5` | 五引擎对齐的纵版飞行射击模板，接入单源规格与 LudCore 核、散弹/激光双主武轮换升级、追踪/直飞导弹、清屏炸弹、三关多部位首领、慢速精准躲弹、程序化音效特效、双套贴图包及跨引擎弹幕与判定检查。 |
| **射击游戏模板** | `shooter-develop` | `0.6.9` | 五引擎对齐的第一/第三人称射击模板，接入单源规格与 LudCore 核、全引擎双套贴图包、跨引擎静态检查与试玩状态查询。 |
| **战略游戏起步模板** | `slg-develop` | `0.1.0` | 四个独立的 Phaser 3 工程，覆盖战役争夺、即时基地、回合制 4X 和离线联盟演练，共 13 种战况。可预览调令、复盘战报和续档。 |
| **塔防模板** | `tower-develop` | `0.7.8` | 五引擎对齐的固定路线塔防，接入单源规格与 LudCore 核、全引擎双套贴图包、建塔/经济/波次规则验证与跨引擎检查。 |

### 🧭 工程工具与服务（3）

| 插件名称 | 包 ID | 版本 | 功能简介 |
| --- | --- | --- | --- |
| **资源检查** | `assets` | `0.1.9` | 检查工程中缺失、过期或尚未导出的 LudBuild 资源引用。 |
| **游筑岛游戏 SDK** | `gamesdk` | `0.8.0` | 为 Godot、Unity（嵌入式 UPM 包 `Packages/com.xiaojiu.game-sdk/`）、Cocos Creator 和 Web 游戏接入游筑岛 SDK。用本地 Mock 试玩和运行 Web 单元测试，再用游筑岛官方沙箱联调 Web 包。 |
| **游筑岛 Ludisle 发布** | `ludisle-publish` | `0.4.10` | 支持 Godot（`.pck` 托管包按 `4.5` / `4.7` 语义版本线自动解析共享播放器，自动检测 `[autoload]` `*res://` / `*uid://` 接入并为桌面包声明 `game_sdk` 插件由服务端解析最新版，及单线程 Web `game.tar`）、Cocos Creator `3.8.8`（单文件 `game.tar` 双端共享内容包与 Web `merge_all_json` 单包，内置全引擎产物完整性门禁）、Unity 与 Web 工程按 macOS / Windows / Web 多平台出包；输出声明式 `content` / `media_contract` 契约，支持未提交草稿删除、8 槽位宣发图与资料双向同步及直传游筑岛（Ludisle）送审（要求客户端 `>=0.4.24`）。 |

**GameSDK 0.8.0** 需要 LudBuild 0.6.2 或更高版本。在 GameSDK 设置中开启默认关闭的「本地试玩 Mock」，点「设为项目值」并重新试玩，可模拟成就、排行榜、存档冲突和离线回执。

Web 工程执行 `lud-cli gamesdk mock-setup` 后，单测中可将 `createGameSDKMock().sdk` 传给实际玩法代码。联调时执行 `lud-cli gamesdk sandbox-setup`，再用 `node tests/ludisle/ludisle-sandbox-cli.mjs --dir ./dist --csp` 启动游筑岛官方 Web 沙箱，导入创作者配置。发布时只打包游戏构建目录，排除 `tests/`、插件包和工程配置。

### 📚 官方推荐插件集合（5）

通过根目录 [`collections.json`](collections.json) 的声明式规则在构建索引时自动展开写入 `lud-plugin-index.json`，支持在桌面端一键安装对应引擎工作流（`LudBuild >= 0.5.1`）：

| 插件集合 | ID | 目标引擎 | 包含插件 |
| --- | --- | --- | --- |
| **Godot 创作套件** | `godot-creator-pack` | `godot` | `godot-export`、`assets`、`gamesdk` |
| **Unity 创作套件** | `unity-creator-pack` | `unity` | `unity-export`、`assets`、`gamesdk` |
| **Cocos 创作套件** | `cocos-creator-pack` | `cocos` | `cocos-tool`、`assets`、`gamesdk` |
| **Web H5 创作套件** | `web-creator-pack` | `phaser`、`pixi`、`threejs` | `web-tool`、`assets`、`gamesdk` |
| **玩法模板合集** | `game-templates-pack` | `godot`、`unity`、`cocos`、`phaser`、`pixi`、`threejs`、`web` | `arpg3d-develop`、`beatemup-develop`、`card-develop`、`game-develop`、`platformer-develop`、`roguelike-develop`、`rpg-develop`、`shmup-develop`、`shooter-develop`、`slg-develop`、`tower-develop` |

---

<a id="搭建你自己的插件库"></a>
## 🏗️ 搭建你自己的插件库

想为自己的工作室、引擎管线或社区开发专属插件，并在 GitHub、GitLab 或任意 HTTPS 静态站点上托管自己的签名插件源？

我们在 [`skills/`](skills/README.zh-CN.md) 目录下提供了完整的 **开发者教程与 AI Agent Skill**：

- **中文 Skill 与完整教程：** [`skills/create-plugin-repo/SKILL.zh-CN.md`](skills/create-plugin-repo/SKILL.zh-CN.md)
- **English Skill & Guide:** [`skills/create-plugin-repo/SKILL.md`](skills/create-plugin-repo/SKILL.md)
- **清单与索引规范参考：** [`manifest-and-index.zh-CN.md`](skills/create-plugin-repo/references/manifest-and-index.zh-CN.md) · [`manifest-and-index.md`](skills/create-plugin-repo/references/manifest-and-index.md)
- **双语清单示例：** [`examples/lud-plugin.toml`](examples/lud-plugin.toml)

你可以直接把 `skills/create-plugin-repo/` 放入 Claude Code、Codex、Cursor、Antigravity 或自己的工作区中，让 AI 编程助手帮你端到端完成插件初始化、开发、打包、签名和插件库发布。

---

<a id="仓库目录结构"></a>
## 📁 仓库目录结构

```text
.
├── AGENTS.md                                               # AI Agent 入口与任务路由指南
├── README.md                                               # 英文插件目录说明
├── README.zh-CN.md                                         # 简体中文插件目录说明
├── lud-plugin-index.json                                   # 已签名的插件索引（lud-plugin-index/2）
├── lud-plugin-index.json.sig                               # 索引独立 Ed25519 签名（lud-plugin-signature/1）
├── packages/<name>/<name>-<version>[-<target>].ludplugin   # 插件 ZIP 发布包
├── packages/<name>/<name>-<version>[-<target>].ludplugin.sig
├── icons/<sha256>.png                                      # 内容寻址插件图标
├── examples/lud-plugin.toml                                # 双语插件清单参考示例
├── skills/                                                 # 可复用 Agent Skill 与开发教程（中英双语）
├── catalog-policy.json                                     # 默认目录排除策略
├── collections.json                                        # 官方推荐插件集合声明式规则
└── scripts/
    ├── curate-index.ts                                     # 按 catalog-policy.json 裁剪并重签索引
    └── verify-index.ts                                     # 校验索引格式、排除项、SHA-256 哈希与 Ed25519 签名
```

<a id="安全与校验机制"></a>
## 🔐 安全与校验机制

- **包体完整性：** 每个 `.ludplugin` 均为标准 ZIP 包，包含 `lud-plugin.toml`、`plugin.wasm`（或纯数据模板文件）、`capabilities.json`、`files.json`（`lud-plugin-files/1`）以及可选的 `skills/`、`ui-assets/` 与 `icon.png`。
- **强密码学锁定：** 每个插件包都附带针对其 SHA-256 摘要的独立 `.sig` 签名（`lud-plugin-signature/1`）；`lud-plugin-index.json` 记录所有包的精确 SHA-256、字节大小与签名者指纹，并对其原始字节进行整体签名。
- **首次信任锁定：** 官方内置源 `ludbuild` 固定绑定签名者 `18a1aecf37b595eb`。第三方插件源在首次添加时需由用户核对并批准签名者指纹，后续若发生签名密钥更换会被客户端自动拒绝。
- **最小权限沙箱：** WASI P2 插件在沙箱内运行，只能访问 `lud-plugin.toml` 中明确声明并获批的权限（`read`、`platform`、`exec`、`calls`）。

---

## 🚀 维护者发版流程

1. **开发与双语维护：**
   - 独立插件按各自清单准备路径依赖。九个带 WASM 组件的游戏模板插件共用 `ludbuild-game-templates` 仓库的 `crates/game-kit`。同仓库的 `card-develop` 和 `slg-develop` 以纯模板形式打包。
   - 在 `lud-plugin.toml` 与 `Cargo.toml` 中递增 `version`（不要覆盖已发布的历史版本）。
   - 确保英文 `[plugin]` 与中文 `[plugin.zh]`（`display_name`、`summary`、`[plugin.zh.ops]`）同步完整，并核对 `cli` 客户端版本兼容范围。
2. **构建插件。** 独立 Rust 插件在源码目录执行 `cargo test` 和 `cargo build --release --locked --target wasm32-wasip2`。游戏模板在模板仓库根目录运行 `bun run verify`，检查日志是否有跳过项。

3. **打包与签名。** 在本目录仓库执行。`PLUGIN_DIR` 指向构建好的插件目录，模板使用模板仓库下的 `dist/staged-plugins/<名称>`。`SIGNING_KEY` 为仓库外的官方发布私钥绝对路径，签名者指纹为 `18a1aecf37b595eb`。以下 Bash 示例复制前会检查同版本文件是否已存在。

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

   目录名需与插件 ID 一致。主仓的 `scripts/release/plugin-repo.ts` 可直接构建、打包和签名源码插件。模板成品目录缺少 `Cargo.toml`，使用上面的直接打包命令。

4. **重建索引、应用目录策略并验证全部签名。** 通过 `catalog-policy.json` 下架时保留历史包。

   ```sh
   set -eu
   lud-cli plugin index . --name ludbuild --key "$SIGNING_KEY"
   bun scripts/curate-index.ts --key "$SIGNING_KEY"
   bun scripts/verify-index.ts
   ```

5. **同步更新 `README.md` 与 `README.zh-CN.md`**（如有版本或插件列表变更），提交并推送至 `main`。

> **切勿将签名私钥提交进本仓库。** 随意更换或丢失签名私钥会导致已绑定指纹的客户端拒绝更新。
