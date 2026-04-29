# 权限与环境

> 来源：SKILL.md §12（v4.2 提取）

---

## 联网方式

- **`/web-access` skill（CDP 模式）** — 主力搜索方式。通过 Chrome DevTools Protocol 直连本地浏览器，覆盖搜索、抓取、登录态、动态渲染页面。所有联网搜索**优先使用此 skill**。
- **WebFetch** — 已知具体 URL 时直接抓取页面内容，节省 token。不需要 CDP 浏览器交互的场景用这个更快。

**关键说明**：`web-access` 是 Claude Code 的一个 skill（路径 `~/.claude/skills/web-access/`），使用 CDP（Chrome DevTools Protocol）连接本地浏览器进行搜索和页面抓取。Agent 在 spawn prompt 中应明确指示"使用 `/web-access` skill 搜索"，而不是笼统地说"联网搜索"。

**禁止使用训练知识**：搜不到真实信息就标注「该数据点信息不足」，绝不使用 `[训练知识，需核实]`。报告的价值来自真实数据，不是编造。

## 启动前检查

```
□ /web-access skill 可用：检查 ~/.claude/skills/web-access/SKILL.md 存在
□ 浏览器已启动，CDP 端口可连接（默认 localhost:9222）
□ CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 已启用
□ 创建 00_研究规划/研究进度追踪.md
□ 在CLAUDE.md写明：权威来源优先级、最低来源数量要求
```
