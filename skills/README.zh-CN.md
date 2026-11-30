# LudBuild 插件开发 Skills

[English](README.md) · [简体中文](README.zh-CN.md)

面向开发者与 AI 编程助手的可复用 Skill 与分步教程，帮助你从零开发 LudBuild 插件并托管自己的签名插件库。

## 可用 Skill

| Skill | 简体中文 | English | 用途 |
| --- | --- | --- | --- |
| `create-plugin-repo` | [`SKILL.zh-CN.md`](create-plugin-repo/SKILL.zh-CN.md) | [`SKILL.md`](create-plugin-repo/SKILL.md) | 从零创建 LudBuild 插件、生成 Ed25519 签名私钥、打包与签名 `.ludplugin`、生成 `lud-plugin-index.json`、发布到 GitHub/GitLab/HTTPS 并在 LudBuild 客户端中接入使用。 |

## 使用方式

- **直接阅读教程：** 在 GitHub 上打开 [`create-plugin-repo/SKILL.zh-CN.md`](create-plugin-repo/SKILL.zh-CN.md)（或英文版 [`SKILL.md`](create-plugin-repo/SKILL.md)）按步骤操作。
- **交给 AI 助手（Claude Code / Codex / Cursor / Antigravity）：** 将 `skills/create-plugin-repo/` 复制到你的项目或全局 Skills 目录（例如 `.agents/skills/create-plugin-repo/` 或 `~/.claude/skills/create-plugin-repo/`），然后对 AI 助手说：
  > *「使用 `create-ludbuild-plugin-repo` 帮我创建一个新的 LudBuild 插件，并搭建一个发布到 GitHub 的签名插件库。」*
