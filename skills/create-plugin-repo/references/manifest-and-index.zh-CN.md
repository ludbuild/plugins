# 清单、索引结构与排错参考

[English](manifest-and-index.md) · [简体中文](manifest-and-index.zh-CN.md)

## 1. `lud-plugin.toml` 清单结构

```toml
#:schema schemas/lud-plugin.schema.json

[plugin]
name = "my-plugin"                      # 小写字母/数字/连字符，同时作为 CLI 子命令名
display_name = "My Plugin"              # 英文展示标题
version = "0.1.0"                       # SemVer 版本号（已发布版本不可覆盖）
icon = "icon.png"                       # 可选正方形 PNG 图标
summary = "One-line English summary."   # 英文一句话简介
api = "ludbuild:plugin@0.1.4"           # 目标 WIT 契约版本
cli = ">0.2.2"                          # 可选：兼容的 LudBuild 客户端/CLI SemVer 范围
component = "target/wasm32-wasip2/release/my_plugin.wasm"

[plugin.zh]
display_name = "我的插件"               # 简体中文展示标题
summary = "一行中文功能简介。"           # 客户端中文界面下展示的简介

[plugin.zh.ops]
analyze = "分析当前工程并输出优化建议。" # 键名与插件声明的 op 名称一致

[permissions]
read = ["**/*.gd", "**/*.ts"]           # 相对工程根目录的只读文件 glob
platform = "read"                       # 可选：读取本机 LudBuild 镜像（lud.mirror.*）
exec = ["godot"]                        # 可选：调用已声明的外部程序
calls = ["assets"]                      # 可选：调用其他已安装插件的能力

[[skills]]
topic = "guide"
path = "skills/guide.md"                # 随插件分发的 Agent 指导文档
```

### 纯数据模板插件（`lud.template/1`）

纯模板插件可省略 `component`。每个操作用 `[[contributes]]` 声明 `protocol = "lud.template/1"` 和 `data = "templates/islands"` 等目录。目录中的 `template.toml` 定义引擎和参数，`files/` 保存工程文件。

同一玩法提供多个引擎时，在首个操作的 `template.toml` 旁放一个可选的 `group.json`。操作名按显示顺序填写，每个操作最多归入一组，组内引擎不重复。未分组的操作单独显示。

```json
{
  "title": { "en": "Island adventure", "zh": "海岛冒险" },
  "description": { "en": "Explore islands by boat", "zh": "驾船探索群岛" },
  "keywords": "sailing 航海",
  "order": 20,
  "ops": ["islands", "voyage"]
}
```

`plugin pack` 校验分组。带签名的 `plugin index` 按包的 SHA-256 生成 `lud-plugin-templates.json`，同时发布该文件与主索引。刷新插件源后用 `lud-cli plugin search lud.template/1 --jq '.data.value.template_listings'` 核对发现结果。

## 2. 协议与平台契约

| 契约项 | 约定值 | 用途 |
| --- | --- | --- |
| 清单文件名 | `lud-plugin.toml` | 插件声明文件 |
| WIT 契约 | `ludbuild:plugin@0.1.4` | 宿主/插件 WebAssembly 接口 |
| 检查协议 | `lud.lint/1` | 结构化诊断与宿主安全修复 |
| 模板协议 | `lud.template/1` | 工程脚手架与模板定义 |
| 平台镜像读取 | `lud.mirror.nodes`、`lud.mirror.node`、`lud.mirror.locks` | 读取本地同步的 LudBuild 资源节点 |
| 节点 URI 协议 | `ludbuild://<uuid>` | 标准节点引用格式 |

## 3. UI 集成点建议（`[[ui.actions]]` / `[[ui.views]]`）

只在具备明确工作台上下文的位置声明 UI 入口：
- `place = "playtest"` — 接入工作区顶栏 **「试玩」** 按钮。
- `place = "node-menu"` — 接入匹配资源节点类型的右键菜单（`when.node_types = [...]`）。
- 通用分析、代码生成、策划参谋类能力直接通过清晰的 `capabilities` + 内置 `[[skills]]` 提供，由右侧 **LudBuild Agent** 结合工程上下文自动调用即可。

## 4. 索引与签名格式

- **索引文件（`lud-plugin-index.json`，schema `lud-plugin-index/2`）：**
  记录全部插件条目、版本列表、`cli` 兼容范围、`zh` 中文翻译、`ops` 能力列表、`permissions`、`icon` SHA-256 引用、包相对路径 `url`（`packages/<name>/<file>.ludplugin`）、字节大小 `size`、`sha256` 以及 16 位 `signer` 指纹。
- **签名文件（`*.sig`，schema `lud-plugin-signature/1`）：**
  JSON 格式，包含 `schema`、十六进制 Ed25519 `public_key` 与签名值 `value`：
  - 插件包 `.ludplugin.sig` 对 `.ludplugin` 文件的 32 字节原始 SHA-256 摘要签名；
  - `lud-plugin-index.json.sig` 对 `lud-plugin-index.json` 的精确原始字节签名。

## 5. 支持的插件源地址格式

| 格式 | 示例 | 说明 |
| --- | --- | --- |
| HTTPS 索引地址（推荐） | `https://raw.githubusercontent.com/org/repo/refs/heads/main/lud-plugin-index.json` | 直接 HTTP 读取，无需克隆仓库，速度最快 |
| 公开 HTTPS Git 仓库 | `https://github.com/org/repo` 或 `https://github.com/org/repo#v1` | 支持 `#分支或标签`；索引需位于根目录 |
| 本机 Git 仓库路径（调试用） | `/path/to/my-ludbuild-plugins` | 推送前本地离线验收最方便 |
| 本机回环 HTTP（调试用） | `http://127.0.0.1:8080/lud-plugin-index.json` | 明文 HTTP 仅允许 `127.0.0.1` / `localhost` |

**不支持：** `ssh://`、`git@host:`、`git://`、带用户名/密码/Token 的 URL 或带 query 参数的地址。

## 6. 常见报错与排查

| 错误码 | 原因 | 解决方法 |
| --- | --- | --- |
| `SOURCE_SIGNER_CHANGED` | 索引更换了与之前锁定的指纹不一致的 Ed25519 私钥 | 换回原发布者私钥重签，或让用户先移除旧来源再重新添加 |
| `SOURCE_NAME_MISMATCH` | `source add` 指定的名称与索引内 `name` 不一致 | 直接执行 `source add <url>` 省略名称，或与 `lud-cli plugin index --name` 保持一致 |
| `PLUGIN_INCOMPATIBLE` | 当前 LudBuild 客户端版本不满足 `plugin.cli`（如 `>0.2.2`） | 升级 LudBuild 客户端，或发布适配对应版本的插件包 |
| `NOT_FOUND` | 对应分支或 URL 下缺少 `lud-plugin-index.json` 或 `.sig` | 检查 `lud-plugin-index.json` 与 `lud-plugin-index.json.sig` 均已推送且返回 HTTP 200 |
