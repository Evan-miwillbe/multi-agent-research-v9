# Managed Cognition：四支柱架构

> 2026-04-28 新建：基于清华 2050 大会演讲（刘奕好）+ CORAL 论文 + Anthropic 多 Agent 工程笔记
> 核心理念：multi-agent 的本质不是 many agents，而是 managed cognition。
> 不是把模型变成更多人，而是把推理变成一个被良好组织的系统。

---

## 一、为什么需要四支柱

我们之前把 multi-agent 设计成"虚拟研究团队"——PM、专家、批判者、探索者。看起来合理，但漏掉了根本问题：

**"像团队"不等于"认知被良好组织"。**

一个团队如果：
- 每个人看到的信息一样多（context 不隔离）→ context rot
- 交接时只说结论不说证据（handoff 无结构）→ 隐含约束丢失
- 发现写在个人笔记里，别人不知道（memory 无协议）→ 知识不复用
- 没有 evaluator 筛选（verify 缺失）→ 多人一起幻觉

**四支柱解决的是这四个问题。**

### 与现有设计的关系

| 现有设计 | 四支柱视角 | 差距 |
|---------|-----------|------|
| 角色表（PM/专家/批判者...） | 这是"谁"，不是"怎么组织认知" | 角色是表象，支柱是骨架 |
| Phase 流程 | 是时间线，不是认知结构 | Phase 是执行顺序，支柱是每个 Phase 必须满足的结构条件 |
| shared_memory/notes/ | 只是"存放处"，不是"复用系统" | 缺少分层、协议、cross-reference |

**结论**：保留现有角色体系，但把四支柱作为底层架构。角色在上面跑，支柱在下面撑。

---

## 二、四大支柱

### 支柱一：Context（上下文路由与隔离层）

> **目标**：每个 Agent 只看到完成局部任务所需的最小相关上下文。
>
> **核心判断**：context 不是越长越好，而是越相关越好。context sharding > role playing。

#### 2.1 Scoped Context 设计

每个 Agent 的上下文应由以下四部分组成：

```
┌─────────────────────────────────────┐
│           Agent 的 Context          │
├─────────────────────────────────────┤
│ 1. 任务指令     （PM 给的研究目标） │
│ 2. 边界材料     （该板块相关的数据） │
│ 3. 交接摘要     （前手的结论+风险） │
│ 4. 共享记忆引用  （相关的 notes/skills）│
└─────────────────────────────────────┘
```

**Agent 不应该看到**：
- 其他 Agent 的原始研究文件（只读交接摘要）
- 整个项目的全部 sources_registry（只读自己板块的 + shared memory 中相关条目）
- PM 的完整调度记录

#### 2.2 Context 隔离的代价

当 context 频繁更新时，context sharding 会制造 **synchronization error**：
- Agent A 改了数据结构，Agent B 看不到
- 局部微逻辑在 handoff 中丢失
- 隐含约束在交接时消失

**解法**：
1. 结构化 handoff（见支柱四 §5）
2. 变更广播：Agent 改了其他 Agent 可能依赖的东西，必须写讨论板
3. shared memory 作为"全局真相源"

---

### 支柱二：Search（并行搜索与候选生成层）

> **目标**：让系统探索多条合理路径，而不是所有 Agent 重复做同一件事。
>
> **核心判断**：不看 Agent 数量，看候选多样性和有效验证率。

#### 2.1 搜索分配

Phase 0 时，PM 必须为每个研究板块定义：

```yaml
板块: 市场规模
  搜索路径:
    - 资料路径: "行业报告、统计局数据、券商研报"
    - 假设路径: "如果这个市场被低估了，证据会在哪里"
    - 反例路径: "如果这个市场在萎缩，证据会在哪里"
  去重规则: "搜索前在讨论板登记 intent"
```

每个 Agent 分配不同的 scope，搜索前登记，搜索后写入 artifact。

#### 2.2 Diversity Controller

防止所有 Agent 搜到同样的东西：
- PM 给不同 Agent 不同的搜索关键词组合
- 探索者（Explorer）专门跳出已有搜索圈子
- 讨论板作为"发现碰撞器"：不同 Agent 的发现放在一起看有没有矛盾

---

### 支柱三：Verify（验证与选择层）

> **目标**：把多条路径转化为可比较、可筛选、可复现的证据。
>
> **核心判断**：没有 verify 层的 multi-agent 是"多个人一起幻觉"。

#### 2.1 三层验证体系

| 层 | 谁做 | 做什么 | 输出 |
|----|------|--------|------|
| **事实关** | FactChecker | 每个数据点有来源吗？URL 能打开吗？数字对得上吗？ | fact-check-log（Pass/Fail/Flag） |
| **逻辑关** | Critic | 结论站得住脚吗？有反例吗？读者会追问什么？ | 批判报告（评分+P0-P3） |
| **交叉关** | PM | 不同板块的同一数据点是否一致？ | 一致性检查记录 |

#### 2.2 每个候选必须附带

- 来源 URL
- 证据摘录
- 验证状态（Pass/Fail/Flag）
- 失败条件（什么情况下这个结论不成立）
- Reviewer 结论

---

### 支柱四：Memory（知识复用层）

> **目标**：一个 Agent 的发现成为另一个 Agent 的起点。
>
> **核心判断**：CORAL 数据 — 36% 的新假说基于其他 Agent 的结论，改进率 17% vs 单 Agent 9%。

#### 2.3 Shared Memory 分层

不要把所有东西塞进 memory。必须分层：

```
raw_log（原始发现，不做处理）
    ↓ 蒸馏
distilled_note（提炼过的观察，含判断）
    ↓ 验证
verified_fact（被 FactChecker 或 Critic 确认的事实）
    ↓ 抽象
reusable_pattern（可复用的方法论/搜索策略/避坑指南）
```

**每层的写入协议**：

| 层 | 谁写 | 触发条件 | 格式 |
|----|------|---------|------|
| raw_log | 任何 Agent | 完成一个子任务后（Heartbeat Reflect） | `note_XXX.md` |
| distilled_note | Agent 或 PM | 发现跨板块矛盾/有趣联系 | `note_XXX.md`，标注"cross-reference" |
| verified_fact | FactChecker/Critic | 事实核查通过/P0 修正后 | `verified_XXX.md`，附核查结果 |
| reusable_pattern | 进化记录者 | 同一类问题出现 2+ 次 | `skill_XXX.md`，含适用条件 |

#### 2.4 Shared Memory 的 Decay 机制

不 decay 的话 memory 积累 entropy：
- 超过 2 小时未引用的 note 标记为 `stale`
- verified_fact 如果被后续证据推翻，标记为 `overridden` 并链接新证据
- reusable_pattern 如果被 3 个以上项目复用，升级到 skill 的方法论库

#### 2.5 Cross-Agent Parent Link（CORAL 模式）

CORAL 的关键发现：一个 agent 的发现可以成为另一个 agent 的起点。

实现方式：
- 每个 note/skill 记录 `source_agent` 和 `parent_note`（如果基于别人的发现）
- PM 在 spawn 新 Agent 时，从 shared memory 中查找与当前板块相关的 notes，写入 spawn prompt
- Agent 完成后，记录"我用了哪些别人的发现"到 handoff

---

## 三、Handoff 结构（解决隐含约束丢失）

### 3.1 标准 Handoff 模板

每个 Agent 完成板块后，写入 `handoff/` 的文件必须包含：

```markdown
# Handoff: [Agent名] → [接收方]

## Completed（完成了什么）
- [具体产出，附文件链接]

## Evidence（关键证据）
- [核心数据 + 来源]

## Decisions Made（做了什么判断）
- [为什么选 A 不选 B 的理由]

## Open Questions（未解决的问题）
- [下一步需要确认什么]

## Risks / Constraints（风险和隐含约束）
- [什么情况下结论会变]
- [我做了哪些假设]

## Next Suggested Action（建议下一步）
- [基于当前发现，接下来应该做什么]
```

### 3.2 与讨论板的区别

| 维度 | Handoff | 讨论板 |
|------|---------|--------|
| 目的 | 传递必要信息给下一个 Agent | 碰撞观点、解决分歧 |
| 读者 | 特定的接收方（PM 或某 Agent） | 所有 Agent |
| 长度 | 精简（<500 字） | 可以较长 |
| 内容 | 结构化 6 字段 | 自由讨论 |

---

## 四、Multi-Agent Gain 公式

> **Multi-agent gain = Benefits − Costs**

### 收益侧
| 收益 | 说明 |
|------|------|
| Context isolation | 避免 context rot |
| Parallel search | 多假设、多路径 |
| Cross-check | Critic 降低单链错误积累 |
| Knowledge reuse | CORAL 模式：一个发现成为下一个起点 |

### 成本侧
| 成本 | 说明 |
|------|------|
| Token burns | 典型是 single agent 的 3-15x |
| Sync error | 状态更新频繁时局部 context 过时 |
| Handoff loss | 摘要交接丢失隐含约束 |
| Coordination overhead | PM 调度、Agent 间通信 |

### 判断基准

**只有当搜索增益 + 知识复用 > token / 协作 / 同步成本时，multi-agent 才值得。**

在 Phase 0 中，PM 必须记录：
```
预计板块数: N
预计 token 倍数: ~N × 3-5x
验证机制: FactChecker + Critic
知识复用: shared_memory 是否启用
收益/成本判断: [合理 / 不划算]
```

---

## 五、与现有 SKILL.md 的映射

| 四支柱 | 对应 SKILL.md 组件 | 改进点 |
|--------|-------------------|--------|
| Context | Agent 独立 spawn + handoff/ | 需要明确"每个 Agent 不应该看到什么" |
| Search | 领域专家分工 + 探索者 | 需要搜索前登记 intent，防止重复 |
| Verify | FactChecker + Critic | 已覆盖良好 |
| Memory | shared_memory/ + learning-log | 需要分层写入协议 + decay 机制 |

---

*首次编写：2026-04-28 | 来源：清华 2050 大会演讲（刘奕好）+ CORAL arXiv:2604.01658 + Anthropic 多 Agent 工程笔记*
