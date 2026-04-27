# Multi-Agent Research Skill v2.0 架构升级文档

**升级日期**: 2026-04-28
**升级依据**: 12篇学术论文 + 30+个来源综合分析

## 升级概述

本次升级是 multi-agent-research skill 自创建以来最大规模的架构变更。核心动因：多篇最新研究表明**"默认多Agent总是最优"的假设不成立**，必须根据任务类型选择架构。

## 一、SAS vs MAS 决策框架（最重要变更）

### 理论依据

- **Tran & Kiela (Stanford, 2026)**: 同等token预算下，单Agent (SAS) 在多跳推理上始终 ≥ 多Agent (MAS)。信息论 DPI 证明消息传递是有损压缩。
- **CORAL (MIT/NUS, 2026)**: 开放优化任务中，4-Agent 比单Agent高18.3%。
- **BrowseComp (OpenAI, 2026)**: Best-of-N 并行采样 + 投票可提升15-25%。
- **WideSearch (ByteDance, 2026)**: 多Agent在宽搜索中有微弱优势(5.1% vs 4.5%)，但recall仍是瓶颈。

### 决策树

```
研究板块任务类型：
├─ 推理型（唯一正确答案）→ SAS + 充足thinking budget
├─ 探索型（开放收集）→ MAS (3-5 Agent) + Shared Memory
├─ 优化型（迭代改进）→ MAS (4 Agent) + 共享记忆 + Heartbeat
└─ 验证型（事实核查）→ Best-of-N (N=4-8) + 置信度投票
```

### 定量阈值

| 条件 | 推荐 | 依据 |
|------|------|------|
| 上下文 < 50K tokens | SAS | 无context degradation |
| 上下文 > 200K tokens | MAS（按主题分片） | Lost in the Middle: U-shaped曲线 |
| 唯一正确答案 | SAS | Stanford DPI论证 |
| 多答案/开放探索 | MAS | CORAL: 探索多样性 |
| 需要探索广度 | MAS | WideSearch: recall是瓶颈 |
| 需要探索深度 | SAS | Stanford: SAS深度推理更强 |

## 二、Shared Memory 模式（替代消息传递）

### 理论依据

- **CORAL**: Agent通过共享文件系统协调，不是直接对话。36%的尝试基于其他Agent的工作，跨Agent继承的改进率17% vs 9%平均。
- **Stanford DPI**: 消息传递是 g(C) 有损压缩，I(Y;C) >= I(Y;M)。

### 目录结构

```
shared_memory/
├── attempts/    # 已评估的尝试（带评分）
├── notes/       # 观察、反思、建议（markdown）
└── skills/      # 可复用的方法论、脚本
```

### 运作规则

1. 每个Agent完成子板块后写note到 `shared_memory/notes/`
2. 开始新板块前先读 `shared_memory/` 看有没有相关发现
3. 不强制Agent间直接对话，通过"读别人写过的东西"协调
4. PM监控 cross-reference 情况

## 三、Heartbeat 三层干预机制

### 理论依据

CORAL证明：无干预的Agent会陷入局部最优。三层周期性强制干预是逃离局部最优的关键。

| 类型 | 触发时机 | 操作 |
|------|---------|------|
| Reflect | 每完成一个子板块 | 写note：发现了什么/没发现什么/下一步打算 |
| Consolidate | 每完成3个子板块 | 综合notes为skills：可复用方法论 |
| Pivot | 连续2次无新发现 | 诊断天花板 → 换策略/关键词/语言 → 重新开始 |

### PM职责

- 在Agent spawn prompt中声明heartbeat要求
- 检查每个Agent是否按要求写了reflect note
- 连续2次无新发现时，主动触发pivot指令

## 四、Coverage Audit（覆盖率审计）

### 理论依据

WideSearch证明：Precision高但Recall极低是Agent的核心缺陷。Item-level F1可达80%但table-level SR < 20%。

### 流程

1. Phase 1完成后，运行 `scripts/coverage_audit.py <项目根目录>`
2. 脚本读取 `研究框架.md` 中的关键数据清单
3. 扫描各板块 `sources_registry.md` 的实际数据覆盖
4. 生成覆盖率报告
5. 覆盖率 < 80% → spawn定向补搜Agent
6. 覆盖率 >= 80% → 进入 Phase 2

### 脚本

见 `scripts/coverage_audit.py`

## 五、Evaluator Cascade（分级验证）

### 理论依据

AlphaEvolve的evaluation cascade：先免费后贵，控成本。

### 分级

| 级别 | 方法 | 成本 | 用途 |
|------|------|------|------|
| 1 | 语法/格式验证 | 免费 | 检查输出格式是否正确 |
| 2 | 规则检查 | 快速 | 数据来源是否存在、URL可访问 |
| 3 | LLM-as-judge | 中等 | 语义一致性、逻辑合理性 |
| 4 | 人工审查 | 昂贵 | 仅未解决的冲突 |

## 六、Context Engineering

### 原则

- 上下文 > 150K tokens 必须 compaction 或 clearing
- Lost in the Middle 证明：注意力在上下文中间位置最差
- 解决方案：关键信息放开头或结尾，中间内容外部化到文件

### 实施

- Phase 1 Agent 通过 handoff/ 目录获取精简上下文
- 不直接让对方读全量文件
- 交接摘要 < 500字，标注"必须读的"和"可以跳过的"

## 七、关键原则新增（6条）

23. **先选架构再动手**：每个板块先判断SAS还是MAS，不是默认多Agent
24. **Shared Memory > 消息传递**：Agent通过共享文件协调，不通过直接对话
25. **Heartbeat防局部最优**：每次尝试后reflect，连续失败后pivot
26. **Coverage Audit保完整**：Phase 1后必须审计关键数据清单覆盖率
27. **Evaluator Cascade控成本**：先便宜后贵，逐级验证
28. **Context是有限资源**：超过150K tokens必须compaction或clearing

## 八、文件变更清单

| 文件 | 变更类型 | 说明 |
|------|---------|------|
| `SKILL.md` | 大幅修改 | ~1270行，新增§〇决策树、§〇-D学术模式接口、§5.3/5.4、原则23-28 |
| `references/skill-v2-upgrade.md` | 新增 | 本文件 |
| `scripts/coverage_audit.py` | 新增 | 覆盖率审计脚本 |
| `references/evolution-recorder.md` | 新增 | 进化记录者完整定义 |
| `references/critic-agent.md` | 小幅修改 | 对齐context阈值（70%→80%） |
| `references/self-evolution.md` | 小幅修改 | 统一进化报告文件名+添加cross-ref+修复footer位置 |
| `references/agent-health.md` | 小幅修改 | 对齐context阈值（70%→80%，与SKILL.md一致） |
| `references/agent-playbook.md` | 小幅修改 | 修复重复编号（两个"六"→"六"/"七"/"八"） |
| `references/docx-generation.md` | 小幅修改 | 修复中文乱码方案（PYTHONIOENCODING→UTF-8编码说明） |

## 九、验证计划

下次执行multi-agent-research项目时验证：

1. SAS在推理型任务上是否确实不逊于MAS
2. Shared Memory的cross-reference率是否达到CORAL的36%基准
3. Heartbeat Pivot是否在连续2次无新发现时有效触发
4. Coverage Audit是否能识别WideSearch暴露的recall缺陷
5. Evaluator Cascade是否能将人工审查比例控制在<5%
