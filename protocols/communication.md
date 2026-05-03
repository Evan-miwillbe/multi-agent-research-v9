# 通信协议

> v6.2 | 星型拓扑 | 所有通信通过文件系统 | 主 CC 负责跨 agent 信息传递 | 新增：结构化进度事件 + spawn 意图持久化

---

## 星型拓扑

- 所有 agent 通过文件系统与主 CC 通信
- Agent 之间不直接通信
- 主 CC 负责跨 agent 信息传递（通过 spawn prompt 注入相关上下文）
- 主 CC 同时承担 CLO 持续日志职责

```
        Agent-A
           ↕ (文件)
Agent-B ↔ 主 CC ↔ Agent-C
           ↕ (文件)
        Agent-D
```

---

## 文件通信通道

| 通道 | 路径 | 写入方 | 读取方 | 用途 |
|------|------|--------|--------|------|
| 状态板 | `00_研究规划/agent状态板.md` | Agent | 主 CC | Agent 健康/进度监控 |
| Handoff | `00_研究规划/handoff/{板块名}.md` | Agent | 主 CC → 下一 Agent | 板块交接 |
| **进度事件** | `00_研究规划/handoff/{板块名}_progress.md` | Agent | 主 CC | **实时进度监控（强制写入）** |
| 反思笔记 | `00_研究规划/shared_memory/notes/` | Agent | Agent（自己） | 子板块完成后反思 |
| 讨论板 | `00_研究规划/讨论板.md` | 主 CC | Agent（spawn prompt 注入） | 跨板块发现共享 |
| 持续日志 | `00_研究规划/learning-log.md` | 主 CC | Phase 末审计 | 异常/发现/学习点记录 |
| 术语表 | `00_研究规划/术语表.md` | 主 CC | Agent（spawn prompt 注入） | 共享参数一致性 |
| 进度追踪 | `00_研究规划/研究进度追踪.md` | 主 CC | 主 CC + Agent | 唯一进度真相来源 |
| Spawn 意图 | `00_研究规划/pending_spawns.md` | 主 CC | 主 CC | spawn 意图持久化，失败可重试 |

---

## 结构化进度事件协议

> 借鉴 edict 三省六部的看板强制协议：所有 Agent 在关键步骤必须写入固定格式的进度事件。
> 主 CC 只读 `handoff/{板块名}_progress.md` 判断 Agent 存活和进度，不依赖 Agent 手动更新状态板。

### 进度事件格式（Agent 必须遵守）

每个关键步骤完成时，Agent **追加**一行到 `handoff/{板块名}_progress.md`：

```
[HH:MM] STAGE:<阶段> | STATUS:<状态> | OUTPUT:<产出文件路径或描述> | NEXT:<下一步计划>
```

阶段值：`SEARCH` / `DEEPDIVE` / `EXPLORE` / `WRITE` / `FINISH`
状态值：`STARTED` / `PROGRESS` / `DONE` / `BLOCKED`

### 示例

```
[14:02] STAGE:SEARCH | STATUS:STARTED | OUTPUT:- | NEXT:搜索5个中文关键词
[14:08] STAGE:SEARCH | STATUS:PROGRESS | OUTPUT:找到12条A/B级来源 | NEXT:英文关键词搜索
[14:15] STAGE:SEARCH | STATUS:DONE | OUTPUT:共27条来源(A:8,B:11,C:8) | NEXT:进入深挖阶段
[14:16] STAGE:DEEPDIVE | STATUS:STARTED | OUTPUT:- | NEXT:WebFetch top 5来源
[14:35] STAGE:DEEPDIVE | STATUS:DONE | OUTPUT:提取38个数据点 | NEXT:信息缺口检查
[14:36] STAGE:EXPLORE | STATUS:STARTED | OUTPUT:- | NEXT:检查3个子主题覆盖度
[14:42] STAGE:EXPLORE | STATUS:DONE | OUTPUT:补充搜索2轮,+5条来源 | NEXT:开始写作
[14:43] STAGE:WRITE | STATUS:STARTED | OUTPUT:- | NEXT:按子主题写报告
[15:10] STAGE:WRITE | STATUS:DONE | OUTPUT:板块_report.md(3200字) | NEXT:收尾
[15:12] STAGE:FINISH | STATUS:DONE | OUTPUT:handoff+sources_registry已写入 | NEXT:-
```

### 主 CC 监控规则

- 读 `_progress.md` 末行即知 Agent 当前状态
- 末行时间戳超过 90s 且 STATUS 非 DONE → 触发停滞检测
- STATUS:BLOCKED → 立即介入
- STAGE:FINISH + STATUS:DONE → 开始 Gate 验证

---

## Handoff 格式（标准级，≤500 字）

```markdown
# 交接 | {板块名} | {时间戳}

## 你必须读的（2-4 条，每条 ≤50 字）
1. [关键发现/结论/前提条件]
2. [...]

## 你可能需要的
- [补充信息，接收方按需决定是否深入]

## 你可以跳过的
- [已完成的工作、不相关的分支]

## 我的疑虑
- [未验证但可能有问题的点]

## 相关数据文件（≤3 个）
- [路径] — 需要读的原因
```

**质量红线**：
- >500 字 → 精简，只保留"必须读的"和"疑虑"
- <100 字 → 补充，关键发现和疑虑不能省略
- 没写"可以跳过的" → 补上，这是减轻注意力的关键

---

## Cross-pollination 协议

主 CC spawn 新 agent 前：

1. Read 已完成板块的 handoff 文件
2. 提取与新板块相关的发现（≤200 字摘要）
3. 注入新 agent 的 spawn prompt 末尾：
   ```
   ## 已有发现（来自其他板块）
   - [板块A]: [摘要]
   - [板块B]: [摘要]
   请先读上述发现，在你的研究中标注"支持"或"矛盾"。
   ```

---

## Agent 自管理（/clear 协议）

每完成 1-2 个子板块后强制 /clear，防止 context 过载。

### /clear 前必须完成（缺一不可）

1. 当前内容已 Write 到产出文件
2. `handoff/{板块名}_progress.md` 已追加最新进度事件
3. `handoff/{板块名}.md` 已写入最新交接内容

### /clear 后只读 4 份文件重启

1. 当前 role 定义（spawn prompt 中的角色说明）
2. 当前板块的 `handoff/{板块名}_progress.md`（知道自己上次做到哪）
3. 当前板块的 `handoff/{板块名}.md`（恢复进度）
4. `研究进度追踪.md`（了解全局进度）

**不读其他文件** —— 减少 context 占用，保持注意力集中。

---

## 讨论板格式

```markdown
### [话题标题]
- **发起者**: [主 CC / Agent名]
- **触发原因**: [完成板块 / 发现矛盾 / 跨板块关联]
- **内容**: [具体发现/疑问，必须有数据或来源支撑]
- **相关方**: [涉及哪些板块]
- **结论**: [共识 / 保留分歧 + 原因]
- **时间**: [时间戳]
```

**质量规则**：
- 必须有具体内容，不要"我觉得可能有关系"
- 分歧保留，标注各方来源和可信度
- 主 CC 负责将讨论结论注入相关 agent 的 spawn prompt

---

## 并发写入规则

- 每个 Agent 只写自己的文件（产出 + handoff），不修改其他 agent 的文件
- `agent状态板.md`：每个 agent 只更新自己的区块
- `讨论板.md`：通过主 CC 中转写入，agent 不直接写
- `learning-log.md`：仅主 CC 写入
