<div align="center">

# LudBuild 官方插件目录

**为 LudBuild AI 原生游戏创作工作台提供经签名的 WebAssembly 与多引擎模板插件。**

[English](README.md) · [简体中文](README.zh-CN.md)

[![官方插件](https://img.shields.io/badge/官方插件-17_个-2563eb?style=flat-square)](#插件目录一览)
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

全部 **17 个官方插件**均使用 Ed25519（`18a1aecf37b595eb`）签名、要求客户端版本 **`> 0.2.2`**，并内置完整的中英文名称、简介与操作说明。

### 🛠️ 引擎工具与试玩（4）

| 插件名称 | 包 ID | 版本 | 功能简介 |
| --- | --- | --- | --- |
| **Godot 引擎工具** | `godot-export` | `0.12.0` | 将 LudBuild 资源（含 Spine 4.2、`scrolling_scene` 2.5D 纵深清版模式与统一 `footY` `z_index` 排序/`lud_walk_z_band` 元数据、多变体 `sound-pool/1.0` 原生 `AudioStreamRandomizer` `.randomizer.tres` 导出、内置 `frame_player.gd` 与 `prop_player.gd` 运行时、3D `BoneAttachment3D` 骨骼挂点、无头 `NavigationRegion3D` 烘焙、2D 跨高度层 `NavigationLink2D`、原生 `TileSet` 地形集与 UI 9-Slice `Theme`）同步为 Godot 原生资源，检查工程问题（34+ 条 Godot 4 物理/信号/Shader/UID/导出静态规则与自动修复）、检测无头运行 `SCRIPT ERROR`，并支持一键内嵌试玩。 |
| **Unity 引擎工具** | `unity-export` | `0.8.0` | 将 LudBuild 资源（含 Spine 4.2、`scrolling_scene` 2.5D 纵深清版模式与统一 `footY` `sortingOrder`/障碍 `PolygonCollider2D`、零 GC 粒子 C# 运行时、动作时间窗、武器挂点回退与整图可行走纵深带）同步为 Unity 原生资源、预制体与绑定代码，检查工程问题（27+ 条 C#/YAML/WebGL/DOTS/像素静态规则、`.CompareTag` 自动修复与 `UnityLockfile` 预检），并支持构建 WebGL 在 LudBuild 内直接试玩。 |
| **Cocos 引擎工具** | `cocos-tool` | `0.8.0` | 将 LudBuild 资源（含 Spine 4.2、`scrolling_scene` 2.5D 纵深清版模式与 `WfYSortContainer` `wfFootY` 排序/障碍碰撞体、零分配粒子/Y-Sort TypeScript 运行时、动作时间窗、武器挂点回退与整图可行走纵深带）同步为 Cocos Creator 3.x 原生资源，检查工程问题（15+ 条 TS 生命周期/热路径/资源静态规则），并支持构建 Web 版本在 LudBuild 内直接试玩。 |
| **Web 引擎工具** | `web-tool` | `0.5.0` | 根据 LudBuild 导出资源生成 Phaser 3、PixiJS 8 或独立 Three.js 资源清单与加载器（含 `scrolling_scene` 2.5D 纵深清版模式、统一 `footY` depth/`zIndex` 与 `updateActorDepth`、`WfModelAnimator`、`SkeletonUtils.clone`、骨骼 `SOCKET` 动态跟随、`RoomEnvironment` PBR 环境光、`disposeObject3D`、`WfCameraRig` 与 `wf-dom-ui.ts`），提供固定步长 Vite + Three.js + Rapier 3D 起步工程（`scaffold-three`）、13 条 Web 游戏静态体检（`lint`）、门户发布打包（`package-zip`）及内嵌试玩。 |

### 📦 游戏模板（7）

| 插件名称 | 包 ID | 版本 | 功能简介 |
| --- | --- | --- | --- |
| **横版清版动作模板** | `beatemup-develop` | `0.6.6` | 创建完整三国战纪 / 怒之铁拳 4 范式多引擎 2.5D 横版清版动作工程（全覆盖 Godot 4、Cocos Creator 3.8、Unity 6、Phaser 3、PixiJS v8 五大引擎：室外多视差清版默认推荐 `scrolling_scene(view:"belt")` 与五引擎统一 `footY` 深度排序、声明式 `balance/assets.json` 零胶水自动挂载、SOR4 九档 `balance/feedbacks.csv` 统一驱动顿帧/冻结推镜/震屏/屏闪/震动/VFX/SFX、`AudioDirector` 直连 `.randomizer.tres` 随机音效池与双轨 BGM 交叉淡入淡出、`wf beatemup-develop bind` 一键自动绑定命令、SOR4 锁屏墙撞反弹、杂兵空降入场、Boss 55f 推镜警告进场、标题/暂停/通关/战败交互流、三轴判定盒与 12 帧缓冲、精准弹反/破防/抓投双向锁定/受身快起、气珠爆气与超必杀、4 套多画风道具与机关贴图包、Frame-Animation-First 两波并行 BOM 指南、`LudAudio`/`LudSave`/`LudInput`、规则单测与 200ms 类人 Bot 评测），并内置 17 项动作与表驱动门禁检查。 |
| **多引擎游戏基础** | `game-develop` | `0.2.8` | 创建适用于 Godot、Cocos、Unity、Phaser 或 PixiJS 的通用游戏模板（内置双画风透明贴图包 `arcade_vibrant` / `pixel_16bit`、`window.__ludFeel` 实时手感面板、`window.__ludTest` 试玩诊断与软锁遥测、`LudAudio` 24 路优先级语音池、`LudSave` 原子化版本迁移存档及 `LudInput` 运行时改键/触控/多品牌手柄提示），含 Spine 与 2D 接地阴影规范及多引擎玩法隐患检查。 |
| **平台跳跃与横版动作 RPG 模板** | `platformer-develop` | `0.4.5` | 创建经典 2D 平台跳跃（`platformer`）或神之天平范式横版动作 RPG（`action`）工程，全覆盖 Godot 4、Cocos 3.8、Unity 6、Phaser 3、PixiJS v8 五大引擎：内置双画风透明贴图包（`fantasy_painted` / `pixel_16bit`）、双通道顿帧输入锁存、先转身再起手与地面锁脚步、武器重量连斩与 `8↔9` 挑斩连击、5 帧完美防御 / 150f 回复延迟 / 500f 破盾与盾击、单挥首中 ST 精力与无敌凭依技、敌人 200f BREAK（`1.3×` 易伤 + 递进抗性）、武器精通永久领悟嘉隆被动（`airtime>=5` 二段跳/疾跑/磁吸/破防追击）、10 盘天平配平与同组冲突裁决、5 进制弹跳掉落、存档水晶与 Boss 结界、`action-kit` 注入、`window.__ludFeel`、`window.__ludTest`、`LudAudio`/`LudSave`/`LudInput`、4 篇源码提炼 Skill 与多引擎隐患检查。 |
| **Roguelike 模板** | `roguelike-develop` | `0.7.1` | 创建适用于 Godot 4、Cocos 3.8、Unity 6、Phaser 3 或 PixiJS v8 的地牢、幸存者或动作房间肉鸽模板（内置双画风透明贴图包 `dark_dungeon` / `pixel_16bit`，支持暗黑 2 式 15 门向千分比环路拼接、A/B 轮换变体、`+15` 主题房、24 票地面做旧贴纸与独立 `repopulate` 刷怪流，内置零 GC 平铺数组空间哈希、分流派 `window.__ludFeel` 与 `window.__ludTest`、`LudAudio`/`LudSave`/`LudInput` 及多引擎流派检查）。 |
| **RPG 模板** | `rpg-develop` | `0.6.1` | 创建适用于 Godot 4、Cocos 3.8、Unity 6、Phaser 3 与 PixiJS v8 的 JRPG、战棋或动作 RPG 模板（内置双画风透明贴图包 `classic_jrpg` / `pixel_16bit`，动作 RPG 支持暗黑 2 式 `RiftBuilder` 15 门向秘境拼装、1.14d 两段式怪池与独立重刷怪流，内置分流派 `window.__ludFeel` 与 `window.__ludTest`、`LudAudio`/`LudSave`/`LudInput`、整图支持及多引擎 RPG 常见问题检查）。 |
| **射击游戏模板** | `shooter-develop` | `0.4.6` | 创建适用于 Godot、Cocos、Unity、Phaser+Three 或 PixiJS+Three 的 FPS/TPS 射击模板（内置双画风 3D Billboard 补给/信标与 HUD 贴图包 `scifi_tactical` / `retro_boomer`、对象池与 `MaterialPropertyBlock` 弹体、指针锁与双摇杆控制、`window.__ludFeel` 与 `window.__ludTest`、`LudAudio`/`LudSave`/`LudInput`，并支持跨引擎瞄准与弹道问题检查）。 |
| **塔防模板** | `tower-develop` | `0.5.6` | 创建适用于 Godot、Cocos、Unity、Phaser 或 PixiJS 的固定路线塔防模板（内置双画风炮塔/敌军/HUD 贴图包 `tactical_defense` / `pixel_16bit`、`window.__ludFeel` 与 `window.__ludTest`、`LudAudio`/`LudSave`/`LudInput`，并支持跨引擎路线与寻路问题检查）。 |

### 🧭 策划参谋与工程辅助（6）

| 插件名称 | 包 ID | 版本 | 功能简介 |
| --- | --- | --- | --- |
| **动作游戏手感参谋** | `action-game-feel` | `0.6.1` | 渐进式动作手感参谋：覆盖 10 大公理与 10 大流派，提供逆向动力学与招式帧优求解器（`solve`）、MAP-Elites 五风格手感菜单生成器（`palette`）、10 流派自描述 `window.__ludFeel.getSchema()`（`ui_schema`）产出与跨引擎接入指南、25–240Hz 帧数预算推算（`preset`）与源码无阻断体检（`review`）。 |
| **游戏音频设计参谋** | `game-audio` | `0.4.0` | 融合《杀戮尖塔》《暗黑破坏神 2》《仙剑三》《胧村正》《三国战纪》《神之天平》《CS》《MGT2》七大声景范式与 17 种流派：提供零串味渐进式配乐与音效指导、分引擎曲目单与音效矩阵推算、无缝循环寻优及混音体检。 |
| **游戏数值设计参谋** | `game-balance` | `0.12.1` | 说人话的渐进式游戏数值参谋：覆盖 37 种题材与 15 套内核，内置 10 类后台计算器（克制矩阵、公道定价、保底/掉率、回合步数、天梯赛制、暗黑 2 命中/减伤/挡位/NoDrop、杀戮尖塔暴雪掉率/截断结算/商店删牌、试玩 A/B 检验）、源码直读蒙特卡洛分水平×分输入端模拟（`simulate`，含 Wilson 95% CI 与基线回归对比；已修复清版 `encounters.csv` 波次表误判与 `fighters.csv` `attack_power`/`role=player` 读取），支持分品类干净整数建表、普通 JSON/多表跨表硬错体检及战斗脚本（GD/TS/JS/CS/Lua）数值坑联合扫描。 |
| **关卡设计参谋** | `level-design` | `0.2.0` | 融合《暗黑破坏神 2》(1.14d) 三大建图范式的渐进式关卡参谋：覆盖 6 种世界构建范式与 9 类游戏原型映射（`catalog` / `guide`），提供 15 门向乐高地牢、固定十字骨架、主城空门洞朝向版与野外封边+洗牌景点的确定性双流蓝图求解器（`plan`），以及单图空间拓扑、多房间套组门洞对齐和生成脚本防坑的非阻断体检（`review` / `route` / `compare`）。 |
| **资源检查** | `assets` | `0.1.6` | 检查工程中缺失、过期或尚未导出的 LudBuild 资源引用。 |
| **游戏服务 SDK** | `gamesdk` | `0.1.0` | 为游戏工程集成账号、成就、云存档、经济系统与联机等在线服务。 |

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
   - 将插件源码仓库并列检出（确保对 `../plugin-kit` 与 `../game-develop/kit` 的本地路径依赖可解析）。
   - 在 `lud-plugin.toml` 与 `Cargo.toml` 中递增 `version`（不要覆盖已发布的历史版本）。
   - 确保英文 `[plugin]` 与中文 `[plugin.zh]`（`display_name`、`summary`、`[plugin.zh.ops]`）同步完整，并核对 `cli` 客户端版本兼容范围。
2. **在插件目录内跑测试并构建 WASI P2 组件：**

   ```sh
   cargo test
   cargo build --release --target wasm32-wasip2
   ```

3. **打包、签名并更新索引**（发布私钥位于 `~/.config/ludbuild-plugins/signing-key.pem`，指纹 `18a1aecf37b595eb`）：

   ```sh
   # 打包并签名到 packages/<name>/
   lud-cli plugin pack <plugin-dir> --out ./packages/<name>
   lud-cli plugin sign ./packages/<name>/<name>-<version>.ludplugin \
     --key ~/.config/ludbuild-plugins/signing-key.pem

   # 生成并签名 lud-plugin-index.json
   lud-cli plugin index . --name ludbuild \
     --key ~/.config/ludbuild-plugins/signing-key.pem
   ```

   *（在 LudBuild 主仓库中也可使用一键脚本：`bun scripts/release/plugin-repo.ts --repo <本仓库路径> --plugins <插件目录>...`。）*

4. **应用目录策略并做全量校验：**

   ```sh
   bun scripts/curate-index.ts --key ~/.config/ludbuild-plugins/signing-key.pem
   bun scripts/verify-index.ts
   ```

5. **同步更新 `README.md` 与 `README.zh-CN.md`**（如有版本或插件列表变更），提交并推送至 `main`。

> **切勿将签名私钥提交进本仓库。** 随意更换或丢失签名私钥会导致已绑定指纹的客户端拒绝更新。
