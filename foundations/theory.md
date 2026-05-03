# foundations/theory.md — 知识底座：理论基础

> 本文件是 multi-agent-research skill 的智识地基。
> 所有设计决策、流程编排、质量红线均从此处推导而来。
> 不理解 WHY，就无法正确执行 HOW。

---

## 一、核心命题：受管认知 (Managed Cognition)

### 1.1 总纲

**"Multi-agent 不是 many agents，而是 managed cognition。"**

多智能体系统的本质不是"把任务分给更多人做"，而是对**认知过程本身**的工程化管理。
每个 agent 不是独立员工，而是受控认知回路中的一个节点。
管理的对象不是"人"，而是"注意力、搜索策略、验证深度、记忆流转"。

### 1.2 四大支柱

#### 支柱一：Context（上下文管理）

**原则：每个 agent 只看到与其任务相关的信息。**

| 设计维度 | 说明 |
|---------|------|
| 作用域设计 | 为每个 agent 划定明确的 context boundary |
| 隔离成本 | context 隔离带来通信开销，需权衡 |
| 信息注入 | 只在需要时将必要信息推送给特定 agent |
| 膨胀防护 | 防止 agent 在执行中累积无关 context |

**关键洞见：** context 是 agent 最稀缺的资源。一个 200K token 窗口看似巨大，但装入无关信息后，真正有用的信号被噪声淹没。隔离不是限制，是保护。

#### 支柱二：Search（搜索分配）

**原则：搜索空间的覆盖度 > 单点深度，且必须去重。**

- **分配策略**：不同 agent 负责不同搜索子空间
- **多样性控制器**：防止所有 agent 搜索相同内容（最常见的浪费模式）
- **覆盖审计**：定期检查搜索盲区
- **收敛判定**：当新信息增量 < 阈值时停止扩展

**反模式：** 3 个 agent 各自搜索"AI agent framework comparison"——结果高度重叠，浪费 3 倍 token，覆盖面积没有实质扩大。

#### 支柱三：Verify（三层验证）

**原则：验证的深度决定输出的可信度上限。**

```
Layer 1 — 事实核验 (Fact Check)
  ├─ 来源可追溯性：每个 claim 能指向具体出处
  ├─ 数据新鲜度：来源的时效性检查
  └─ 交叉印证：至少两个独立来源

Layer 2 — 逻辑验证 (Logic Check)
  ├─ 推理链完整性：前提→推导→结论无跳跃
  ├─ 内部一致性：各部分结论不矛盾
  └─ 反事实测试：如果前提不成立，结论是否翻转

Layer 3 — 辩论验证 (Debate Check)
  ├─ 对立观点构建：主动寻找反驳证据
  ├─ 边界条件测试：极端情况下结论是否成立
  └─ 可信度评级：综合三层产出最终置信度
```

**候选要求**：进入最终报告的每条核心论断，至少通过 Layer 1 + Layer 2。关键结论必须通过全部三层。

#### 支柱四：Memory（四级记忆体系）

**原则：信息在层级间流转、蒸馏、衰减，而非无限堆积。**

```
Tier 4: reusable_pattern  ← 可跨项目复用的模式
  ↑ 蒸馏
Tier 3: verified_fact      ← 经过三层验证的事实
  ↑ 验证
Tier 2: distilled_note     ← 从原始数据提炼的摘要
  ↑ 提炼
Tier 1: raw_log            ← 搜索结果、原始引用
```

**衰减机制：**
- Tier 1 (raw_log)：任务结束后即可丢弃，不进入最终交付物
- Tier 2 (distilled_note)：项目结束后衰减，除非升级
- Tier 3 (verified_fact)：长期保留，定期复核时效性
- Tier 4 (reusable_pattern)：跨项目持久化

**CORAL 跨 Agent 父链接：** 通过 parent link 机制，一个 agent 的 Tier 2 输出可以成为另一个 agent 的 Tier 1 输入，实现记忆在 agent 间的有序流转，而非全局广播。

---

## 二、Team as AGI 哲学

### 2.1 认知涌现，非协调效率

团队存在的意义不是"并行加速"，而是**认知涌现**——
多个视角碰撞产生单一视角无法触及的洞察。

如果一个任务只需要速度，用一个更强的 agent 即可。
如果一个任务需要**视角多样性+验证深度+知识累积**，才值得组建团队。

### 2.2 科斯定理重构

> 交易成本理论 (Coase, 1937)：企业存在是因为内部协调成本 < 市场交易成本。

**MAS 重构版：**

```
Spawn agent 当且仅当：
  agent 带来的认知收益 > 协调该 agent 的通信成本
```

每多一个 agent，带来：
- (+) 新搜索覆盖、新验证视角、并行加速
- (-) 协调开销、context 重复、错误传播风险

**决策门槛：** 不确定时，默认不 spawn。

### 2.3 三层世界模型

```
┌─────────────────────┐
│   预测层 Prediction  │ ← 推演趋势、预判盲区
├─────────────────────┤
│   认知层 Cognition   │ ← 分析、推理、综合
├─────────────────────┤
│   感知层 Perception  │ ← 搜索、采集、观察
└─────────────────────┘
```

- 感知层对应 Search 支柱
- 认知层对应 Verify 支柱
- 预测层对应跨信息源的综合与前瞻

在 v6.0+ 架构中，主 CC 充当世界模型执行者（原 PM 角色合并），直接调度感知-认知-预测循环。

### 2.4 架构 > 能力

**"How you organize agents matters more than individual agent strength."**

一个设计精良的 3-agent 团队，胜过一个混乱的 7-agent 团队。
原因：
- 清晰的责任边界减少冲突
- 明确的信息流向防止 context 污染
- 可预测的交互模式降低调试成本

这不是理论推测——在 7949 agents 的生产数据中，只有 15% 真正有效工作。

### 2.5 跨项目学习

intelligence compounds：每次研究的 Tier 4 (reusable_pattern) 输出，
成为下次研究的起点优势。

团队不是一次性的——是**认知资产的积累器**。

---

## 三、可靠性数学

### 3.1 错误放大公式

设单个 agent 的失败概率为 p。

**串行拓扑（Chain）：**
```
P_system_failure = 1 - (1-p)^N
```
- 3 agents, p=0.1 → P_fail = 1 - 0.9^3 = 27.1%
- 5 agents, p=0.1 → P_fail = 1 - 0.9^5 = 40.9%

**并行投票拓扑（需全部正确）：**
```
P_all_correct = (1-p)^N → 随 N 指数下降
```

**并行多数决拓扑（majority voting）：**
```
P_correct_majority > (1-p) 当且仅当 N ≥ 3 且投票独立
```
多数决是唯一能通过增加 agent 数量提升可靠性的拓扑——
但前提是 agent 之间的错误**不相关**。

### 3.2 生产实证

| 指标 | 数值 | 来源 |
|------|------|------|
| 观测到的错误放大倍数 | 17x | 生产环境 MAS 监控数据 |
| 研究样本 agent 数量 | 7949 | MAS 可靠性研究 |
| 生产环境真正有效率 | 15% | 同上 |

**解读：** 17x 错误放大意味着，如果单 agent 有 2% 的关键错误率，
在未经管理的 MAS 中，系统级关键错误率可达 34%。
这就是为什么"managed cognition"而非"many agents"如此关键。

### 3.3 七大失败模式

```
F1: Context Overflow     — agent 上下文溢出，遗忘关键指令
F2: Instruction Drift    — 多轮交互后偏离原始目标
F3: Hallucination Cascade — 一个 agent 的幻觉被下游 agent 当真
F4: Coordination Deadlock — agents 互相等待，无人推进
F5: Quality Plateau      — 输出看似完整但缺乏深度
F6: Output Conflict      — 不同 agent 产出矛盾结论无法调和
F7: Silent Failure       — agent 没报错，但实际未执行关键步骤
```

**最危险的是 F3 和 F7：**
- F3 (Hallucination Cascade)：错误具有传染性，越晚发现修复成本越高
- F7 (Silent Failure)：不触发任何告警，最终在交付物中暴露

### 3.4 MAS 成熟度模型

```
L1 — 基础：agents 各干各的，人工汇总
L2 — 协调：有明确的信息流和交接协议
L3 — 验证：内置验证循环，自动检测 F1-F7
L4 — 自适应：根据任务特征动态调整拓扑和规模
```

v6.3 SKILL.md 目标：在 L3 水平稳定运行，对 L4 保留演进空间。

---

## 四、Multi-Agent 收益公式

### 4.1 完整公式

```
Net_Gain = Benefits - Costs

Benefits = Search_Coverage × Diversity_Bonus × Verification_Depth
Costs    = Coordination_Overhead + Context_Duplication + Error_Propagation_Risk
```

### 4.2 各项拆解

**收益端：**
- `Search_Coverage`：搜索空间覆盖面积（非重叠面积）
- `Diversity_Bonus`：不同视角带来的涌现洞察（非线性项）
- `Verification_Depth`：多层验证能达到的置信度提升

**成本端：**
- `Coordination_Overhead`：agent 间通信、等待、对齐的 token 消耗
- `Context_Duplication`：相同信息在多个 agent context 中重复存在
- `Error_Propagation_Risk`：错误从源头 agent 扩散到下游的概率加权损失

### 4.3 决策启发式

```
IF context_needed < 50K tokens AND answer_type = "单一正确答案"
  → SAS (Single Agent System) 胜出
  → 原因：协调成本 > 多样性收益

IF context_needed > 200K tokens OR exploration_breadth > 3_dimensions
  → MAS with sharding
  → 原因：单 agent 无法持有全部相关信息

ELSE
  → 视具体情况判断，默认 SAS，有明确理由才升级 MAS
```

---

## 五、SAS vs MAS 决策框架

### 5.1 学术支撑

> "Under Equal Thinking Budgets, Single Agent Outperforms Multi-Agent"
> (来源: Tran & Kiela, Stanford University)

**核心发现：** 在推理/推断类任务中，给定相同的 token 预算，
单 agent 系统**一致性地**优于多 agent 系统。

**原因分析：**
- 单 agent 无协调开销，100% token 用于思考
- 单 agent 无 context 割裂，推理链连贯完整
- 多 agent 的"讨论"消耗大量 token 但不产生等量认知增益

### 5.2 MAS 的真正优势场景

MAS 在以下条件下**才能**超越 SAS：

| 条件 | 说明 |
|------|------|
| 探索广度需求 | 搜索空间太大，单 agent 无法在合理时间内覆盖 |
| 验证循环可能 | 需要独立视角交叉验证，非自我检查 |
| 知识跨 agent 累积 | 前一个 agent 的输出提升后续 agent 的起点 |
| 信息来源多样 | 需要同时处理多种类型/语言/格式的信息源 |

### 5.3 量化阈值

```
Context 需求 < 50K tokens  → SAS（无条件）
Context 需求 50K - 200K   → SAS 优先，除非满足上述 MAS 条件 ≥ 2 项
Context 需求 > 200K tokens → MAS sharding（强制）

最优 MAS 配置 = 4 agents（来源: 同上研究）
  - 3 agents: 覆盖不足
  - 5+ agents: 协调成本超过边际收益
  - 4 agents: 覆盖度/协调比最优
```

### 5.4 决策流程图

```
[新研究任务]
    │
    ▼
[估算 context 需求]
    │
    ├─ < 50K → SAS，结束
    │
    ├─ 50K~200K → 检查 MAS 条件
    │     │
    │     ├─ 满足 ≥ 2 → MAS (4 agents)
    │     └─ 满足 < 2 → SAS
    │
    └─ > 200K → MAS sharding（强制）
              │
              └─ 按 context 容量分片，每片 ≤ 100K
```

---

## 六、Token 经济学

### 6.1 消耗分布实证

(来源: Token-saving research report)

| 指标 | 数值 |
|------|------|
| Code review 任务 token 占比 | 59.4% |
| 其中 input tokens 占比 | 53.9% |
| 核心矛盾 | 大量 token 花在"读"而非"想" |

**关键洞见：** MAS 中最大的 token 浪费来源是**重复阅读**——
多个 agent 各自读取相同的背景材料。

### 6.2 节省策略与效果

| 策略 | 节省率 | 机制 |
|------|--------|------|
| Dynamic Topology | 80%+ | 按需组建，不维持固定全连接拓扑 |
| HyMem (混合记忆) | 92.6% | 共享记忆层避免重复传递 |
| Pass-by-Reference | 82% | 传引用不传内容，需要时再读取 |
| Prompt Caching | 90% discount | 重复 context 只计费一次 |

### 6.3 设计原则提炼

```
Token 经济学第一定律：
  最小化每个 agent 需要阅读的内容

Token 经济学第二定律：
  最大化 agents 之间共享的内容

Token 经济学第三定律：
  动态拓扑优于固定拓扑——不需要的连接不建立
```

### 6.4 实操映射

- **Shared Memory → CORAL 父链接**：agent 写入共享空间，下游按需读取
- **Dynamic Topology → SAS/MAS 动态决策**：不预设团队规模
- **Pass-by-Reference → 文件路径传递**：agent 间传路径而非内容
- **Prompt Caching → 共同前缀最大化**：所有 agent 的 system prompt 共享最长公共前缀

---

## 七、理论→实践映射表

每条理论在 SKILL.md v6.3 中的具体体现：

| 理论模块 | 核心概念 | v6.3 中的实现 |
|---------|---------|--------------|
| 受管认知 - Context | 作用域隔离 | spawn 时 6 字段结构：明确每个 agent 的 context 边界 |
| 受管认知 - Search | 多样性控制 | Coverage Audit：主 CC 检查搜索重叠度 |
| 受管认知 - Verify | 三层验证 | 质量红线：核心结论必须有来源标注 |
| 受管认知 - Memory | 四级蒸馏 | 研究结果分层输出：raw → distilled → verified |
| Team as AGI | 涌现 > 效率 | 讨论机制：批判者/探索者对话产出涌现洞察 |
| Team as AGI | 科斯定理 | SAS/MAS 决策框架：默认 SAS，有理由才 MAS |
| Team as AGI | 架构 > 能力 | 4-agent 上限：不追求数量，追求结构 |
| 可靠性数学 | 17x 放大 | Heartbeat 机制：90 秒无响应触发检查 |
| 可靠性数学 | 七大失败模式 | Phase Gate：每阶段门限防止错误传播 |
| 可靠性数学 | F7 静默失败 | Spawn 验证微环：30 秒内确认 agent 实际启动 |
| 收益公式 | Net Gain | 主 CC 开机序列：先评估再决策团队规模 |
| 收益公式 | 决策启发式 | < 50K 直接 SAS，> 200K 强制分片 |
| SAS vs MAS | Stanford 研究 | 默认 SAS 偏向：不确定时不 spawn |
| SAS vs MAS | 4-agent 最优 | MAS 模式下最多 spawn 4 个研究 agent |
| Token 经济学 | 重复阅读浪费 | Pass-by-Reference：传路径不传内容 |
| Token 经济学 | Dynamic Topology | 按需组建：Phase 1 完成后再决定 Phase 2 团队 |
| Token 经济学 | Prompt Caching | 共同前缀设计：所有 agent 共享基础指令 |

---

## 八、总结：从理论到红线

将上述六大理论模块压缩为三条不可违背的设计红线：

```
红线 1 — 默认最小：
  不确定时选 SAS，不确定时不 spawn，不确定时少传 context。
  (来自: 收益公式 + SAS vs MAS 研究 + Token 经济学)

红线 2 — 验证优先：
  没有验证的产出 = 幻觉风险。每个核心结论必须可溯源。
  (来自: 可靠性数学 + 三层验证 + F3 幻觉级联)

红线 3 — 架构决定论：
  团队的组织方式决定输出质量的上限，个体能力只决定下限。
  (来自: Team as AGI + 7949 agents 15% 有效率 + 架构>能力)
```

这三条红线是 SKILL.md v6.3 所有流程编排的最终裁判。
当具体规则与红线冲突时，红线优先。

---

*本文件是静态知识底座，不包含可执行流程。*
*可执行流程见 SKILL.md；运行时协议见 protocols/ 目录。*
