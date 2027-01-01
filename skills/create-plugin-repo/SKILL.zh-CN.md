---
name: create-ludbuild-plugin-repo
description: 从零开发 LudBuild 插件（WebAssembly WASI P2 或纯数据模板插件），使用 Ed25519 签名 .ludplugin 包，生成已签名的 lud-plugin-index.json 插件目录仓库，发布到 GitHub/GitLab/HTTPS 并在 LudBuild 客户端中接入使用。
---

# 开发你自己的 LudBuild 插件与插件库教程

[English](SKILL.md) · [简体中文](SKILL.zh-CN.md)

当你需要完成以下任意任务时，使用本 Skill：
- 从零开发自定义 LudBuild 插件（`lud-cli plugin new`、WASI P2 WebAssembly 组件，或 `lud.template/1` 纯数据模板插件）
- 搭建并长期维护自己的第三方 LudBuild 插件库（团队内部源或公开社区源）
- 对 `.ludplugin` 包与 `lud-plugin-index.json` 进行打包、Ed25519 签名、发布与本地端到端验收

完整的清单字段、双语规范、权限声明与索引结构请查阅 [references/manifest-and-index.zh-CN.md](references/manifest-and-index.zh-CN.md)。

---

## 前置准备

1. **已安装 LudBuild 桌面客户端与 `lud-cli`**（`> 0.2.2`，可用 `lud-cli --version` 确认）。
2. **Rust 工具链与 WASI P2 目标**（开发 WebAssembly 插件时需要）：
   ```sh
   rustup target add wasm32-wasip2
   ```
3. **`openssl`**（用于生成 Ed25519 PKCS#8 PEM 签名私钥）与 **`git`**。

---

## 第一步：初始化并开发插件

使用 `lud-cli` 一键生成插件脚手架：

```sh
# 通用工具/命令插件
lud-cli plugin new my-game-helper

# 或者实现 lud.lint/1 协议的代码/工程检查插件
lud-cli plugin new my-lint-check --template lint
```

### 双语元数据规范（`lud-plugin.toml`）

强烈建议为所有插件同时维护**英文 `[plugin]`** 与**简体中文 `[plugin.zh]`** 元数据，确保在 LudBuild 中英文界面下都有统一清晰的展示效果：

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

### 本地构建与联调

```sh
cd my-game-helper

# 1. 运行单元测试并编译为 wasm32-wasip2 组件
cargo test
cargo build --release --target wasm32-wasip2

# 2. 链接到本机 LudBuild 做快速调试
lud-cli plugin link .

# 3. 校验清单、能力声明并 dry-run 运行示例
lud-cli plugin test my-game-helper

# 4. 直接测试调用插件命令
lud-cli my-game-helper hello --dry-run

# 5. 调试完成后取消本地链接
lud-cli plugin unlink my-game-helper
```

---

## 第二步：生成发布者 Ed25519 签名私钥（仅需一次）

LudBuild 对所有插件包和目录索引执行 **Ed25519** 签名校验，并在用户首次添加第三方源时锁定该发布者的签名指纹。

在 **Git 仓库外部** 生成专属的 PKCS#8 PEM 私钥：

```sh
mkdir -p ~/.config/my-ludbuild-plugins
openssl genpkey -algorithm ED25519 -out ~/.config/my-ludbuild-plugins/signing-key.pem
chmod 600 ~/.config/my-ludbuild-plugins/signing-key.pem
```

> **安全红线：**
> - **绝对不要将 `signing-key.pem` 提交到任何 Git 仓库。**
> - **请妥善离线备份私钥。** 若日后更换密钥，已添加你插件源的用户客户端会自动拒绝更新，需手动移除并重新信任来源。

---

## 第三步：创建插件目录仓库

一个标准的 LudBuild 插件源就是一个公开的 Git 仓库（或静态 HTTPS 目录），结构非常清晰：

```text
my-ludbuild-plugins/
├── README.md                                  # 英文插件库说明
├── README.zh-CN.md                            # 中文插件库说明
├── lud-plugin-index.json                      # 自动生成并签名的插件索引
├── lud-plugin-index.json.sig                  # 索引独立 Ed25519 签名
├── lud-plugin-templates.json                  # 有模板时生成，内含签名
├── icons/<sha256>.png                         # 内容寻址插件图标（自动提取）
└── packages/
    └── my-game-helper/
        ├── my-game-helper-0.1.0.ludplugin     # 插件 ZIP 发布包
        └── my-game-helper-0.1.0.ludplugin.sig # 插件包独立 Ed25519 签名
```

初始化仓库目录：

```sh
mkdir my-ludbuild-plugins && cd my-ludbuild-plugins
git init -b main
mkdir -p packages
```

---

## 第四步：打包、签名并生成索引

在 `my-ludbuild-plugins/` 根目录下执行：

```sh
KEY="$HOME/.config/my-ludbuild-plugins/signing-key.pem"

# 1. 将已构建的插件打包到 packages/<name>/
lud-cli plugin pack ../my-game-helper --out ./packages/my-game-helper

# 2. 对 .ludplugin 包签名（同目录生成 .ludplugin.sig）
lud-cli plugin sign ./packages/my-game-helper/my-game-helper-0.1.0.ludplugin --key "$KEY"

# 3. 生成 lud-plugin-index.json、lud-plugin-index.json.sig 与 icons/
#    --name 须为小写字母、数字和连字符组成的来源名称
lud-cli plugin index . --name my-studio --key "$KEY"
```

核对生成结果：
- 仓库根目录已生成 `lud-plugin-index.json` 与 `lud-plugin-index.json.sig`。
- 含 `lud.template/1` 的插件源同时生成 `lud-plugin-templates.json`。按[模板声明](references/manifest-and-index.zh-CN.md)核对玩法分组、操作名和引擎，连同主索引一起发布。
- `packages/my-game-helper/` 下包含 `.ludplugin` 与 `.ludplugin.sig`。
- 记录命令输出的 16 位十六进制 `signer` 指纹，并写入你仓库的 `README.md` 与 `README.zh-CN.md`，方便用户在首次信任时核验。

---

## 第五步：推送前先在本地端到端试装

LudBuild 原生支持直接添加 **本机 Git 仓库路径**（或本机 `http://127.0.0.1:<port>/lud-plugin-index.json`）作为插件源进行验收：

```sh
# 先提交到本地仓库
git add README.md README.zh-CN.md lud-plugin-index.json lud-plugin-index.json.sig icons packages
if [ -f lud-plugin-templates.json ]; then git add lud-plugin-templates.json; fi
git commit -m "feat(catalog): 发布 my-game-helper 0.1.0"

# 仅预览来源与签名者信息（不写入配置）
lud-cli plugin source add "$(pwd)" --dry-run

# 正式添加并在桌面客户端中点击确认，然后验证搜索与试装
lud-cli plugin source add "$(pwd)" --yes
lud-cli plugin search
lud-cli plugin install my-game-helper --dry-run
```

---

## 第六步：发布到 GitHub / GitLab / HTTPS 静态站点

将插件目录仓库推送到任意**公开 HTTPS** 托管服务（用户侧无需 SSH 密钥或 Token）：

```sh
git remote add origin git@github.com:<your-org>/my-ludbuild-plugins.git
git push -u origin main
```

发布后，用户可通过以下任意方式接入你的插件库：

1. **在 LudBuild 桌面客户端中：**
   打开 **设置 → 插件来源管理 → 添加来源**，粘贴以下任意地址：
   - **线上 Raw 索引地址（推荐，读取最快）：**
     `https://raw.githubusercontent.com/<your-org>/my-ludbuild-plugins/refs/heads/main/lud-plugin-index.json`
   - **公开 Git 仓库地址：**
     `https://github.com/<your-org>/my-ludbuild-plugins`
2. **使用 `lud-cli`：**
   ```sh
   lud-cli plugin source add https://raw.githubusercontent.com/<your-org>/my-ludbuild-plugins/refs/heads/main/lud-plugin-index.json --yes
   lud-cli plugin search
   lud-cli plugin install my-game-helper
   ```

---

## 第七步：发布后续新版本

当你要发布 `0.2.0` 新版本时：
1. 在 `lud-plugin.toml` 和 `Cargo.toml` 中递增 `version`（**切勿覆盖已发布的历史版本包**）。
2. 如能力有变动，同步更新英文 `[plugin]` 与中文 `[plugin.zh]` 翻译。
3. 重新测试并构建：`cargo test && cargo build --release --target wasm32-wasip2`。
4. 重新打包、签名并增量更新索引：
   ```sh
   lud-cli plugin pack ../my-game-helper --out ./packages/my-game-helper
   lud-cli plugin sign ./packages/my-game-helper/my-game-helper-0.2.0.ludplugin --key "$KEY"
   lud-cli plugin index . --name my-studio --key "$KEY"
   ```
   `lud-cli plugin index` 会自动在既有 `lud-plugin-index.json` 基础上增量追加新版本并保留历史版本。
5. 同步更新 `README.md` 与 `README.zh-CN.md`，提交并推送至 `main`。

---

## 发布前自检清单

- [ ] `lud-plugin.toml` 已同时填齐英文 `[plugin]` 与中文 `[plugin.zh]`（`display_name`、`summary`、`[plugin.zh.ops]`）。
- [ ] `cli` 版本兼容范围准确（例如 `cli = ">0.2.2"`）。
- [ ] `[permissions]` 遵循最小权限原则，不申请用不到的权限。
- [ ] `lud-cli plugin test <name>` 全部通过。
- [ ] 每个 `.ludplugin` 都有对应的 `.sig`，且与 `lud-plugin-index.json.sig` 使用同一把发布者私钥签名。
- [ ] 私钥 `signing-key.pem` 未放入 Git 仓库。
- [ ] `README.md` 与 `README.zh-CN.md` 均注明了线上索引地址与 16 位签名指纹。
