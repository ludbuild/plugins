# LudBuild Plugin Skills

[English](README.md) · [简体中文](README.zh-CN.md)

Reusable AI Agent skills and step-by-step developer tutorials for building LudBuild plugins and hosting your own signed plugin catalog repositories.

## Available Skills

| Skill | English | 简体中文 | Purpose |
| --- | --- | --- | --- |
| `create-plugin-repo` | [`SKILL.md`](create-plugin-repo/SKILL.md) | [`SKILL.zh-CN.md`](create-plugin-repo/SKILL.zh-CN.md) | Create a LudBuild plugin, generate an Ed25519 signing key, pack & sign `.ludplugin` archives, build `lud-plugin-index.json`, publish to GitHub/GitLab/HTTPS, and add the source in LudBuild. |

## Using These Skills

- **For humans:** Open [`create-plugin-repo/SKILL.md`](create-plugin-repo/SKILL.md) (or [`SKILL.zh-CN.md`](create-plugin-repo/SKILL.zh-CN.md)) directly on GitHub as a step-by-step guide.
- **For AI coding agents (Claude Code / Codex / Cursor / Antigravity):** Copy `skills/create-plugin-repo/` into your project's skills directory (for example `.agents/skills/create-plugin-repo/` or `~/.claude/skills/create-plugin-repo/`), then ask your agent:
  > *"Use `create-ludbuild-plugin-repo` to scaffold a new LudBuild plugin and set up a signed plugin catalog repository on GitHub."*
