---
name: skill-improvement-plan-v3
description: 综合12篇论文 + 29个网页来源 + 清华演讲的可执行Skill改进方案
type: project
---

# Multi-Agent-Research Skill v3.0 改进方案

> 基于: 12篇学术论文 + 29个网页来源(Group A-E) + 刘奕好清华演讲(两份整理稿)
> 生成日期: 2026-04-28

---

## 零、总体评估

v2.0 已经建立了 SAS/MAS 决策框架、Shared Memory、Heartbeat、Coverage Audit 四个核心升级。v3.0 不是推翻重来，而是**精细化工程实现**——把"知道该做什么"变成"具体怎么做"。

**核心指导思想升级**：

v2.0: "多Agent在某些场景下优于单Agent"
v3.0: "multi-agent的本质不是many agents，而是managed cognition"（刘奕好）= **context routing + search orchestration + feedback loops + reusable memory**

---

## 一、必须修改的文件及具体变更

### 1.1 SKILL.md — 核心变更

#### 变更 A: 在 §〇 之后新增 "〇-E 三问筛选框架"

**来源**: 清华演讲 Slide 11 + SAS/MAS论文 + CORAL

**新增内容**:

```markdown
## 〇-E、三问筛选框架（部署前必问）

> 在决定使用 MAS 之前，必须依次回答以下三个问题。任一答案为"否"时，回退到 SAS。

```
1. 能拆吗？     → 任务是否 parallelizable（可并行拆分）？
        ↓ 是
2. 能验吗？     → 是否有外部 evaluator / benchmark / reviewer 可以 verifiable（验证）？
        ↓ 是
3. 能积累吗？   → 中间发现是否 reusable（可被其他Agent继承复用）？
        ↓ 是
→ 使用 MAS
```

**量化判断**:
- 三问全"是" → MAS（探索型/优化型/验证型）
- 第1问"否" → SAS（强顺序依赖、tight coupling）
- 第2问"否" → 慎用MAS，无验证闭环则错误会指数放大（GetMaxim: 17x amplification）
- 第3问"否" → 用SAS或MAS但无需Shared Memory

**与 §〇-A 决策树的关系**: 三问是快速筛选，决策树是细化选择。先过三问，再过决策树。
```

**为什么**: 当前 SKILL.md 有 SAS/MAS 决策树但缺少快速预筛。三问框架能在 10 秒内判断方向，避免在不适用的场景浪费 MAS 开销。

---

#### 变更 B: 在 §〇-B 定量阈值表中新增行

**新增行**:

| 条件 | 推荐 | 依据 |
|------|------|------|
| 频繁context更新/强耦合 | SAS（或MAS + 外部memory） | 清华演讲: sync error > parallel gain |
| 存在评估闭环的科学任务 | MAS + shared memory | CORAL: 36% cross-agent, 66% SOTA来自跨Agent |
| 高价值开放问题 | MAS | 清华: 高价值任务愿意支付test-time compute |
| Quick QA / 确定性工作流 | SAS | 清华: cheap deterministic → single agent |
| 多跳推理（有唯一答案） | SAS（同等token下≥MAS） | Stanford DPI: arXiv:2604.02460 |

---

#### 变更 C: 在 §五 讨论与通信机制中新增 "5.5 结构化Handoff Schema"

**来源**: 清华演讲 Slide 06 + Google ADK artifact pattern + Eugene Yan

**新增内容**:

```markdown
### 5.5 结构化 Handoff Schema（v3.0 新增）

> **handoff 的目标：只传必要摘要**（清华演讲）
> **问题**: handoff loss — 摘要交接会丢掉隐含约束和微逻辑（清华演讲 Slide 08）
> **解法**: 结构化接口定义，不是自由文本摘要

**Handoff 文件标准格式** (`handoff/{板块名}_to_{接收方}.md`):

```markdown
## Handoff: [发送方] → [接收方]

### 必须读的上下文
- 核心claim: [一句话]
- 已验证事实: [列表，每条带来源]
- 关键约束: [数据结构定义/参数限制/边界条件]

### 可以跳过的细节
- 详细数据 → 见 data/ 目录
- 中间推理过程 → 仅保留结论

### 我的疑虑（未解决问题）
- [ ] 疑问1: [描述]，建议[下一步]
- [ ] 疑问2: [描述]

### Handoff 元数据
- run_id: [唯一ID]
- timestamp: [ISO 8601]
- config: [temperature, model, key params]
- code_version: [git hash或版本号]
- dependencies: [依赖的external tools/APIs]
```

**设计原则**（来源: Eugene Yan + Google ADK）:
1. 使用结构化输出（JSON schema / TypedDict），不自由文本
2. 注入运行时上下文（session_id, API keys），不让LLM自己生成
3. 记录 provenance（run_id, timestamp, input_hash, config, code_version）
4. 明确标注"必须读的"和"可以跳过的"，避免注意力浪费

**Provenance Schema**（来自 KeyGroup 生产系统）:
```
run_id, timestamp, input_hash, config,
code_version, dependencies_versions,
agent_patterns, multiagent/parallelization flags
```
每个 handoff 必须携带以上元数据，确保可追溯、可复现。
```

---

#### 变更 D: 在 §五.4 Heartbeat 机制中增加 Reflect Note 标准格式

**来源**: Reddit讨论(Memory Architecture) + CORAL + 清华演讲

**修改现有内容**:

将当前的 "写一条note到 shared_memory/notes/" 改为：

```markdown
### 5.4 Heartbeat 机制（v3.0 更新）

**Reflect Note 标准格式**（每完成一个子板块）:

```markdown
## Reflect: [Agent名] — [子板块名] — [时间戳]

### 发现了什么
- [具体事实，带来源]
- [具体事实，带来源]

### 没发现什么（信息缺口）
- [明确标注搜索了哪些关键词但无结果]

### 关键数据的 90/10 观察
- 输入token:约[N]（读他人工作/来源文档）
- 输出token:约[N]（自己生成的内容）
- 缓存机会:[哪些内容可被后续Agent复用]

### 下一步
- [具体计划，带关键词]

### 可复用资产
- [写入 shared_memory/skills/ 的方法论/搜索模板/数据结构]
```

**为什么加 90/10 观察**: Reddit 生产经验显示 ~90% tokens是输入token（读来源/他人工作），仅10%是输出token。记录这个比例能帮助后续Agent决定是否需要缓存或跳过重复阅读。
```

---

#### 变更 E: 新增 §十五 "可靠性数学与成本控制"

**来源**: GetMaxim(17x error amplification) + Kore.ai(reliability decay) + InfraSketch(30s timeout) + n1n.ai(15-step budget)

**新增完整章节**:

```markdown
## 十五、可靠性数学与成本控制

### 15.1 可靠性衰减公式

```
系统可靠性 = 单步可靠性 ^ 步骤数
```

| 单步准确率 | 5步后 | 10步后 | 15步后 |
|-----------|-------|--------|--------|
| 95% | 77% | 60% | 46% |
| 90% | 59% | 35% | 21% |
| 85% | 44% | 20% | 9% |

**结论**: 95%准确率 × 10步 = 60%整体可靠性。这就是为什么需要critic/verifier节点打断错误传播链。

**错误放大系数**: GetMaxim 实测，单 agent 的错误在 multi-agent 传递中会被放大 17x。原因：下游 agent 基于上游错误输出继续推理，产生连锁谬误。

### 15.2 成本控制硬限制

| 限制 | 值 | 来源 | 执行方式 |
|------|-----|------|---------|
| 最大迭代步数 | 15步 | n1n.ai生产经验 | spawn prompt中声明，PM监控 |
| API超时 | 30秒 | InfraSketch | async模式 + 轮询，不等同步返回 |
| 层级深度 | 最多2层 | InfraSketch生产观察 | 禁止3层以上嵌套 |
| Token预算 | 单请求预估上限 | DeepMind: 1.6-6.2x multiplier | PM在spawn前估算，超预算用SAS |
| Multi-agent token倍率 | 3-15x | Anthropic官方 + 清华演讲 | 正常任务1:3~1:4，复杂任务可达1:15 |

### 15.3 Token倍率决策

**Anthropic 官方数据**: 92% multi-agent优于single-agent的场景下，token用量是15倍。
**清华演讲团队实测**: 正常任务下比例为 1:3 到 1:4。

**决策规则**:
- 预期提升 < 20% → 不用MAS（成本不划算）
- 预期提升 20-50% → MAS，但限制在3-5个agent
- 预期提升 > 50%（高价值开放问题）→ 可以接受15x倍率

### 15.4 错误分类与处理（3级分类）

来源: InfraSketch 生产经验

| 级别 | 类型 | 示例 | 处理方式 |
|------|------|------|---------|
| L1 | 瞬态错误 | 网络超时、API限流 | 重试（指数退避，最多3次） |
| L2 | 输入错误 | 参数格式错、数据缺失 | 反馈给模型让其修正 |
| L3 | 逻辑错误 | 推理链断裂、幻觉 | 重新prompt + 额外上下文，或human intervention |

**关键原则**: "Demo和生产agent的区别在于failure handling"——必须区分三类错误，每种处理方式不同。
```

---

#### 变更 F: 修改 §六.3 监控循环 — 增加可靠性检查

**在现有监控循环中增加**:

```
新增步骤:
0. 在spawn前估算当前板块需要的步骤数
   - 如果估算步骤 > 10 → 预警: 可靠性已降至60%以下
   - 必须在spawn prompt中声明最大步数（默认15）
   - 规划critic/verifier节点位置，在关键步骤后打断传播链
```

---

#### 变更 G: 在 §十四 关键原则中新增/修改条目

**新增**:
```
29. **三问筛选**: 能拆吗→能验吗→能积累吗？任一为否回退SAS
30. **可靠性数学**: 95%^10 = 60%，每10步必须插入验证节点
31. **Managed Cognition**: multi-agent不是多人干活，而是系统化认知组织
32. **Handoff是结构化接口**: 不是自由文本摘要，是带schema的数据传递
33. **Token成本意识**: 正常任务3-4x，复杂任务15x，预期提升<20%不用MAS
34. **错误分类处理**: L1重试/L2反馈/L3重新prompt，不能一概而论
35. **Provenance必须记录**: 每个handoff带run_id/timestamp/config/version
```

**修改**:
```
23. ~~先选架构再动手~~ → **先三问筛选再选架构再动手**（更精确）
```

---

### 1.2 references/agent-playbook.md — 变更

#### 变更 H: 新增 "多LLM集成" 章节

**来源**: dasroot.net (Multi-LLM integration) + 清华演讲(sub-agent各有temperature)

**新增内容**:

```markdown
## 多LLM集成（v3.0 新增）

> 不是只用一个模型，而是不同子任务用不同模型。

**依据**: dasroot.net实测，整合多个LLM在复杂软件开发任务中降低40%错误率。
MetaGPT (LLM-A + LLM-B): 92% 准确率 on multi-step coding vs 单LLM 73%。
GoA (Graph-of-Agents): MMLU-Pro上只用6个agent中的3个就达到89.4%准确率。

**推荐模型路由**:
| 子任务 | 推荐模型 | 原因 |
|--------|---------|------|
| 路由/分类 | Haiku / gpt-4o-mini | 快速、便宜、分类准确率高 |
| 深度推理 | Opus / o3-mini | 复杂逻辑分支处理 |
| 代码生成 | Sonnet / Claude Code | 工具调用准确率 |
| 创意/探索 | 高temperature的任意模型 | 需要多样性输出 |

**GoA (Graph-of-Agents) 选择性使用**: MMLU-Pro上只用6个agent中的3个就达到89.4%准确率。不是所有agent都需要启动，按需选择。

**执行方式**: 在spawn prompt中指定模型，不要所有agent用同一个。
```

---

#### 变更 I: 在Context管理章节增加 "4种失败模式"

**来源**: Weaviate (Context failure modes)

**新增**:

```markdown
### Context 四种失败模式（Weaviate）

| 模式 | 描述 | 症状 | 预防 |
|------|------|------|------|
| **Poisoning** | 低质量信息混入context | 输出开始偏离主题 | 严格来源过滤 |
| **Distraction** | 过多不相关信息分散注意力 | 遗漏关键信息 | context sharding |
| **Confusion** | 矛盾信息同时存在 | 输出自相矛盾 | 冲突检测+裁决 |
| **Clash** | 不同来源的格式/术语不兼容 | 解析失败 | 统一schema |

**与现有context管理的关系**: 现有SKILL.md已有Lost in the Middle和context sharding，这4种失败模式是更细粒度的诊断工具。
```

---

### 1.3 references/agent-health.md — 变更

#### 变更 J: 增加 Memory Architecture 章节

**来源**: Reddit(Memory Architecture) + DEV.to(8 Memory Patterns) + samiranama(Mem0/Graphiti)

**新增**:

```markdown
## Memory Architecture（v3.0 新增）

> 在multi-agent规模下，瓶颈从prompt engineering转移到memory architecture。

### 核心观察

1. **90/10 Token比例**: ~90% tokens是输入（读来源、读他人工作），仅10%是输出
   → 缓存是成本控制的关键

2. **三层记忆结构**（Reddit生产经验）:
   - Event logs: 谁改了什么、何时（审计追踪）
   - Derived state: 当前真相（快速查询）
   - Decaying semantic summaries: 随时间衰减的语义摘要（防熵增）

3. **并发检索是断点**: 多agent同时读共享memory时最容易崩溃
   → 用atomic writes + conflict resolution

4. **记忆衰减很重要**: 不decay的话memory积累entropy
   → 对旧note标记过期时间

### 8种Memory模式（DEV.to，从简单到复杂）

Sliding Window → Summarization → External Memory → Memory Retrieval
→ Memory Bank → Reflection → Self-Reflection → Unified Memory Manager

**我们的选择**: 当前shared_memory/实现的是External Memory + Memory Bank。
v3.0应增加:
- Reflection: Agent定期自省（已在Heartbeat Reflect中部分实现）
- Decay机制: shared_memory/notes/中超过N小时的note标记为stale

### Mem0 vs Graphiti 基准（samiranama）

| 方案 | 准确率提升 | 延迟降低 | 适用场景 |
|------|-----------|---------|---------|
| Mem0动态存储 | +26% LOCOMO | -91% p95 | 向量记忆+个性化 |
| Graphiti时间知识图谱 | +18% LongMemEval | -90%响应时间 | 时序关系+审计 |

**推荐**: 研究任务用Graphiti模式（时序KG），因为研究需要追踪"什么时候发现了什么"。
当前shared_memory可以用文件名中的时间戳模拟简易KG。
```

---

### 1.4 references/self-evolution.md — 变更

#### 变更 K: 增加生产现实检查清单

**来源**: Prosus(7949 agents, 15% worked) + Conference notes(TDD breaks for agents)

**新增**:

```markdown
## 生产现实检查（v3.0 新增）

### Prosus 统计

7949个agent已部署，仅15%正常工作。其余85%是"learning experiences"。

**对我们的启示**:
1. 不要假设spawn的agent一定能完成任务——PM监控是必需的
2. 失败是常态，learning-log应该记录失败模式而不只是成功经验
3. 15%成功率意味着85%的尝试需要迭代——这正是self-evolution存在的理由

### 测试范式变化

传统TDD对AI agent失效。替代方案:
- Eval suites + "golden path" user journeys
- Simulation-driven testing嵌入CI/CD
- 评估指标: goal completion, brand-compliance, empathy, edge-case handling

**对我们的启示**: research skill的验证不靠单元测试，靠:
1. Coverage Audit（关键数据清单覆盖率）
2. Fact-check log（独立来源交叉验证）
3. Critic审查（P0/P1/P2问题清单）
```

---

### 1.5 新增文件: references/reliability-math.md

**来源**: 综合GetMaxim + Kore.ai + n1n.ai + InfraSketch + Anthropic + 清华演讲

**完整文件内容**:

```markdown
# Reliability Mathematics & Cost Control

## 可靠性衰减

系统可靠性 = p^n（p=单步准确率，n=步骤数）

### 衰减表

| 步骤数 | p=0.99 | p=0.95 | p=0.90 | p=0.85 |
|--------|--------|--------|--------|--------|
| 3 | 97% | 86% | 73% | 61% |
| 5 | 95% | 77% | 59% | 44% |
| 10 | 90% | 60% | 35% | 20% |
| 15 | 86% | 46% | 21% | 9% |

### 实践含义

- 10步研究链: 即使每步95%准，整体只有60%
- 这就是为什么需要critic/verifier在关键节点打断传播
- 每5-7步插入一个验证点是成本效益最优

## 错误放大

单agent错误在multi-agent传递中放大17x（GetMaxim实测）

### 放大机制

Agent A输出错误 → Agent B基于错误输出推理 → Agent C基于B的推理做决策
→ 最终结论偏离正确方向的程度 = 原始错误 × 传播深度

### 阻断策略

1. Evaluator Cascade（AlphaEvolve）: 先便宜后贵的验证
2. Cross-check（CORAL）: 多个agent独立验证同一结论
3. Structured dissent（Conference notes）: believer/skeptic/neutral三方辩论

## Token经济学

### 倍率

| 场景 | 倍率 | 来源 |
|------|------|------|
| 正常研究任务 | 3-4x | 清华演讲团队实测 |
| 复杂开放问题 | 15x | Anthropic官方 |
| DeepMind test-time scaling | 1.6-6.2x | DeepMind论文 |
| Anthropic research eval | 15x | Anthropic论文 |

### 成本效益决策

```
Expected Gain = (MAS_score - SAS_score) / MAS_score
Token Cost = MAS_tokens / SAS_tokens
ROI = Expected Gain / Token Cost
```

- ROI < 0.1（提升2%但多花20% token）→ 不用MAS
- ROI 0.1-0.3 → MAS但限制agent数
- ROI > 0.3 → 全量MAS

## 硬限制清单

| 限制 | 值 | 理由 |
|------|-----|------|
| 最大迭代 | 15步 | 超过则human intervention |
| API超时 | 30秒 | 必须async + polling |
| 层级深度 | 2层 | 3层以上overhead > gain |
| Context上限 | 200K | Lost in the Middle |
| 单文件输出 | 2500字 | 避免截断 |
| Shared Memory并发 | atomic write | 防止冲突 |
```

---

## 二、改进优先级（执行状态）

### P0（必须立即执行）— ✅ 全部完成

| 变更 | 影响 | 工作量 | 状态 |
|------|------|--------|------|
| A: 三问筛选框架 | 避免在不适用场景浪费MAS | 低（新增1节） | ✅ 已加入 SKILL.md §〇-E |
| B: 定量阈值表新增 | 完善决策依据 | 低（新增5行） | ✅ 已加入 SKILL.md §〇-B |
| C: 结构化Handoff Schema | 解决handoff loss问题 | 中（修改格式） | ✅ 已加入 SKILL.md §5.5 |
| D: Reflect Note标准格式 | 提升shared memory质量 | 低（改格式） | ✅ 已更新 SKILL.md §5.4 |
| E: 可靠性数学章节 | 量化理解成本和风险 | 低（新增1节） | ✅ 已加入 SKILL.md §十五 |
| F: 监控循环增加可靠性检查 | PM更精准干预 | 低 | ✅ 已更新 SKILL.md §六.3 |
| G: 关键原则新增7条 | 核心认知升级 | 低（改7行） | ✅ 已更新 SKILL.md §十四 |

### P1（应该执行）— ✅ 全部完成

| 变更 | 影响 | 工作量 | 状态 |
|------|------|--------|------|
| H: 多LLM集成 | 降低40%错误率 | 中 | ✅ 已加入 agent-playbook.md §七 |
| I: Context 4种失败模式 | 更细粒度诊断 | 低 | ✅ 已加入 agent-playbook.md §八 |
| J: Memory Architecture | 解决真正的瓶颈 | 中 | ✅ 已加入 agent-health.md §七 |
| K: 生产现实检查 | 校准期望 | 低 | ✅ 已加入 self-evolution.md §十 |
| 新增 reliability-math.md | 完整参考文档 | 中 | ✅ 已创建 references/reliability-math.md |

### P2（建议执行）— ✅ 全部完成

| 变更 | 影响 | 工作量 | 状态 |
|------|------|--------|------|
| reliability-math.md | 完整参考文档 | 中 | ✅ 已创建 |
| agent-playbook.md 更多细节 | 全面升级 | 高 | ✅ 已完成：model selection逻辑 + temperature调优 + Claude Code约束说明 |

---

## 三、来源映射

| 来源编号 | 类型 | 关键贡献 | 映射到变更 |
|---------|------|---------|-----------|
| 清华演讲 | 核心框架 | Managed Cognition, 三问, 四大支柱, handoff schema | A, C, E, G |
| arXiv:2604.02460 (SAS论文) | 论文 | SAS≥MAS证明 | A, B |
| CORAL (arXiv:2604.01658) | 论文 | Shared Memory, 36% cross-agent | A, D |
| AlphaEvolve (DeepMind) | 论文 | Evaluator Cascade | E |
| GetMaxim | 网页Group B | 17x error amplification, 40% pilot fail | E, K |
| Kore.ai | 网页Group B | Reliability decay math | E |
| n1n.ai | 网页Group A | 15-step token budget, state machine | E |
| InfraSketch | 网页Group A | 3-level error classification, 30s timeout | E |
| Eugene Yan | 网页Group A | Evals, provenance schema | C, D |
| dasroot.net | 网页Group A | Multi-LLM integration, GoA | H |
| Weaviate | 网页Group D+E | 4 context failure modes | I |
| Google ADK | 网页Group D | Artifact handle pattern | C |
| Reddit r/AI_Agents | 网页Group C | 90/10 token ratio, memory as bottleneck | D, J |
| DEV.to 8 patterns | 网页Group D | Memory patterns ladder | J |
| samiranama | 网页Group C | Mem0/Graphiti benchmarks | J |
| Prosus stat | 网页Group C | 7949 agents, 15% worked | K |
| Conference notes | 网页Group C | TDD breaks, structured dissent | K |
| Anthropic官方博客 | 论文引用 | 90.2% lift, 15x token | B, E |
| WideSearch | 论文引用 | Recall bottleneck | Coverage Audit已有 |

---

## 四、不建议改动的部分

以下v2.0内容已经足够好，不需要v3.0修改：

1. **SAS/MAS 决策树 (§〇-A)**: 已经覆盖推理/探索/优化/验证四种类型
2. **Shared Memory 基本结构 (§5.3)**: 已有attempts/notes/skills三层
3. **Heartbeat 基本机制 (§5.4)**: 已有Reflect/Consolidate/Pivot三层
4. **Coverage Audit**: 概念正确，实现待验证
5. **PM 监控循环 (§6.3)**: 基本逻辑正确，只需加可靠性预估
6. **学术模式 (§〇-D)**: 已经完善
7. **报告精简原则 (§四)**: 正确
8. **数据源管理 (§十)**: 已经完善

---

## 五、长远改进方向（v4.0 候选）

以下方向来自论文和前沿实践，需要更多工程验证。不是推翻v3.0，而是在现有角色上叠加新能力。

### 5.1 六个候选方向

| # | 方向 | 来源 | 工程成熟度 | Claude Code适配性 |
|---|------|------|-----------|------------------|
| 1 | Graphiti-style 时序知识图谱 | samiranama + Reddit | 中（独立产品） | 用文件名时间戳模拟简易版 |
| 2 | TTT-Discover 模式 | 新论文 | 低（未大规模验证） | 改探索者prompt即可 |
| 3 | Agent Swarm 水平扩展 | Kimi K2.6 (300 agents/4000 steps) | 低（需独立infra） | 不适配Claude Code |
| 4 | **Structured Dissent Pattern** | Conference notes (MCP安全部署) | **高（已有生产案例）** | **完全适配——spawn 3个Agent** |
| 5 | GoA 选择性Agent启动 | dasroot.net MMLU-Pro | 中（论文已验证） | PM在Phase 0判断即可 |
| 6 | Cost-aware Agent Routing | Anthropic官方 + 清华演讲 | 中（需多API key） | 跨Phase切换已部分实现 |

### 5.2 对当前5个角色的启发

#### 对 PM 的启发
- **GoA 选择性启动**: 从"spawn全部专家"变成"判断哪些板块真的需要独立Agent"——3个专家就能达到89.4%准确率，不是所有都需要
- **Cost-aware Routing**: 从"Phase 0选一次模型"变成"实时监控token消耗，动态决定是否降级"
- **Swarm 模式**: PM角色变成"管Manager的Manager"——不直接spawn专家，而是spawn子PM

#### 对 批判者 的启发
- **Structured Dissent Pattern** (最高优先级): 从"一个人挑所有人的错"变成"对关键结论spawn三方辩论——believer支持、skeptic反对、neutral居中裁决"。比单人批判更可靠
- **Graphiti 时序KG**: 从"静态审查"变成"追踪结论演变"——能发现"三个月前的证据现在可能已过期"

#### 对 探索者 的启发
- **TTT-Discover**: 从"找一堆前沿发现"变成"找一个真正有价值的问题然后深挖"——质量 > 数量
- **Swarm 模式**: 可以spawn微型探索者集群，每个负责不同前沿方向

#### 对 领域专家 的启发
- **GoA 选择性**: 某些板块只需要1个强专家，不需要多角度
- **Graphiti 时序KG**: 产出从"一份报告"变成"带时间戳的知识节点"，后续专家可直接基于节点继续

#### 对 进化记录者 的启发
- **Graphiti 时序KG**: learning-log从"文本列表"变成"项目知识时间线"，自动检测跨项目重复模式
- **Structured Dissent**: 记录"哪种论证方式更有效"，不只是"谁错了"

### 5.3 v4.0 落地建议

| 优先级 | 方向 | 具体做法 | 何时尝试 |
|--------|------|---------|---------|
| **P0** | Structured Dissent | 对关键结论spawn believer/skeptic/neutral三方Agent | 下一个项目即可 |
| **P1** | GoA 选择性启动 | PM在Phase 0标注"哪些板块可合并" | 下一个项目Phase 0 |
| **P1** | TTT-Discover | 探索者prompt中加"找一个最有价值的问题深挖" | 下一个项目即可 |
| **P2** | Graphiti 简易版 | shared_memory/notes/文件名中加时间戳，建立简易索引 | 需要时再做 |
| **P2** | Cost-aware | 跨Phase切换模型（已部分实现） | 预算敏感项目 |
| **暂缓** | Swarm | 需要独立基础设施 | 不适用Claude Code |

---

*生成于 2026-04-28，综合 12篇论文 + 29网页来源 + 清华演讲两份整理稿 | 全部变更已于 2026-04-28 执行完毕*
