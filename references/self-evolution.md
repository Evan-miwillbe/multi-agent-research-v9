# 学习闭环（Learning Loop）

> 2026-04-22 新建：项目复盘 + 经验沉淀 + Skill 自进化
> 2026-04-23 升级：加入进化记录者Agent全程监控 + learning-log 结构化格式 + 重复模式检测
> 灵感来源：Hermes Agent（GitHub 开源项目）的 learning loop + self-improving-agent skill
> 核心理念：每次任务完成后沉淀可复用经验，形成闭环——执行→复盘→沉淀→下次执行质量提升

---

## 一、为什么 Skill 需要自进化

**现状**：一个 skill 写好后就不再变了。但每次实际使用中都会踩新坑、发现新技巧、遇到新场景。

**目标**：让 skill 像团队一样成长。每次项目结束不是终点，而是 skill 下一次变得更好的起点。

**类比**：一个咨询公司如果每次项目做完不写 case study、不更新方法论、不教新人，它永远不会进步。Skill 也一样。

---

## 二、项目复盘

### 2.1 触发时机

Phase 3 完成（最终报告交付）后，PM 立即启动复盘。

### 2.2 执行方式

PM 自动 spawn 一个 `复盘Agent`：

```
你是复盘Agent。你的任务是对刚刚完成的研究项目做全面复盘。

步骤1: 读以下文件了解项目全貌：
  - 00_研究规划/研究框架.md
  - 00_研究规划/研究进度追踪.md
  - 00_研究规划/讨论板.md
  - 00_研究规划/agent状态板.md
  - 00_研究规划/handoff/ 下所有交接文件
  - 08_质量控制/批判报告.md
  - 09_最终报告/最终报告.md

步骤2: 按项目复盘模板输出到 00_研究规划/项目复盘.md
步骤3: 提出 3-5 条具体的 skill 改进建议（应修改哪个 references 文件的哪一部分）
步骤4: 将改进建议单独写入 00_研究规划/skill改进建议.md，等待用户确认

立即开始。
```

### 2.3 项目复盘模板

```markdown
# 项目复盘 | [项目名称] | [日期]

## 基本信息
- 研究主题：
- 耗时（估计）：
- Agent 数量：
- 最终报告字数：
- 批判者评分：

## 做得好的（下次继续保持）
| 具体行为/策略 | 效果 | 为什么有效 |
|-------------|------|-----------|
| [例：用arxiv搜索学术论文] | 找到了3篇关键preprint | 比通用搜索更精准 |

## 踩坑的（下次要避免）
| 具体问题 | 根因 | 下次怎么做 |
|---------|------|-----------|
| [例：MarketAgent context 爆了] | 一次性读了8个2000字文件 | 应在spawn prompt中要求分段读取+定期重启 |

## 可复用的经验（沉淀到 skill）
| 具体方法/技巧 | 应加入 skill 的哪个文件 | 具体怎么写 |
|-------------|----------------------|-----------|
| [例：交接摘要的"可以跳过的"字段很有用] | references/agent-environment.md | 在交接质量标准中强调此字段的重要性 |

## 数据不足板块
| 哪个板块信息少 | 为什么 | 下次可以怎么加强 |
|--------------|--------|----------------|
| [例：竞品定价] | 国内竞品价格不公开 | 下次可尝试爬取电商平台或咨询行业专家 |

## Agent 协作效率
| 维度 | 评估 |
|------|------|
| 产出最好的 Agent | [角色]，原因：[具体] |
| 产出最差的 Agent | [角色]，原因：[具体] |
| 最有价值的讨论 | 讨论板上第N条：[标题] |
| 噪声最多的讨论 | 讨论板上第N条：[标题]，为什么浪费时间 |
| 交接摘要质量 | 好/中/差，举例说明 |
| 状态板更新及时性 | 好/中/差 |
| 是否有 Agent context 过载 | 是/否，哪个 Agent，PM 是否及时处理 |

## 关键数据
| 指标 | 值 |
|------|-----|
| 总文件数 | |
| 交接文件数 | |
| 讨论条目数 | |
| 批判者P0问题数 | |
| 最终报告字数 | |
| 来源A级数量 | |
| 来源B级数量 | |
```

---

## 三、经验沉淀规则

### 3.1 自动沉淀（SkillEvolutionAgent）

复盘完成后，PM spawn 一个 `SkillEvolutionAgent`：

```
你是SkillEvolutionAgent。你的任务是读取项目复盘，提出具体的 skill 改进方案。

步骤1: Read 00_研究规划/项目复盘.md
步骤2: Read 当前 skill 的所有 references 文件（C:\Users\Tengm\.claude\skills\multi-agent-research\references\）
步骤3: 对比复盘中的"可复用经验"和"踩坑的"，找出现有 references 文件中缺失的内容
步骤4: 提出具体的改进方案：
  - 哪个文件需要修改
  - 修改什么内容（给出具体的新增文本）
  - 新增内容应该放在文件的哪个位置
步骤5: 输出到 00_研究规划/skill改进建议.md

注意：你只提建议，不直接修改 skill 文件。修改需要用户确认。

立即开始。
```

### 3.2 手动沉淀

用户在下次使用 skill 前，可以：
1. 查看 `skill改进建议.md`
2. 确认哪些建议值得采纳
3. 手动更新对应的 `references/*.md` 文件

或者让用户直接对 Agent 说："把skill改进建议中的P0建议应用到skill里"，Agent 自动执行。

### 3.3 闭环完整性

```
执行项目 → 生成复盘 → 提炼经验 → 更新 Skill → 下次执行质量提升
   ↑                                                    |
   └────────────────────────────────────────────────────┘
```

每次循环的质量取决于：
- 复盘的深度（是否诚实面对踩坑）
- 经验提炼的精度（是否找对了可复用的模式）
- Skill 更新的及时性（是否拖了很久才更新）

### 3.4 Phase 3 输出：`进化报告.md` 与汇报机制

Phase 3 完成（最终报告交付）后，进化记录者自动生成 `进化报告.md` 放置在最终报告所在目录（如 `09_最终报告/`）。

**`进化报告.md` 内容**：
- 全部 LRN/ERR 条目汇总（ID、类别、优先级、描述）
- 重复模式检测结果（出现 >= 2 次的问题，建议升级至哪个 skill 文件）
- Skill 改进建议表（优先级、建议内容、应修改的 references 文件）

**汇报机制**：
1. 进化记录者在讨论板发布总结消息，通知用户：
   - P0/P1/P2 问题数量统计
   - 最高价值条目（1-2条）
   - 最高优先级 Skill 改进建议（1-2条）
   - `进化报告.md` 文件路径
2. **等待用户确认**是否应用 Skill 改进建议
3. 用户确认后，PM 或 SkillEvolutionAgent 执行修改

这与 §3.1 的 SkillEvolutionAgent 互补：SkillEvolutionAgent 从项目复盘中提炼建议，进化记录者从全程监控的 learning-log 中提炼建议。两者合并后由用户统一确认。

---

## 四、复盘的深度等级

不是每个项目都需要同样深度的复盘。PM 根据项目规模选择：

| 项目规模 | 复盘深度 | 操作 |
|---------|---------|------|
| 小型（<3个Agent，单Phase） | 轻量 | PM 自己写 3 条关键发现 |
| 中型（3-5个Agent，2-3个Phase） | 标准 | spawn 复盘Agent，用完整模板 |
| 大型（>5个Agent，全Phase） | 深度 | spawn 复盘Agent + SkillEvolutionAgent，完整闭环 |

---

## 五、经验沉淀的优先级

复盘提炼出的改进建议按优先级排序：

| 优先级 | 标准 | 处理 |
|--------|------|------|
| **P0** | 不修复下次必定踩同样的坑 | 立即更新 skill |
| **P1** | 修复后下次质量会显著提升 | 尽快更新 |
| **P2** | 锦上添花，不紧急 | 记录在改进建议中，有空时更新 |

---

*首次编写：2026-04-22 | 最后更新：2026-04-23，加入进化记录者全程监控机制*

## 六、学习日志（Learning Log）

### 6.1 格式

进化记录者Agent（EvolutionRecorder）全程监控研究过程，将关键发现和学习点实时记录。Phase 1-2 暂写 `00_研究规划/learning-log.md`，Phase 3 完成时合并生成一份 `进化报告.md` 放在最终报告目录（如 `09_最终报告/进化报告.md`），包含概览、学习记录表、重复模式检测、Skill 改进建议、详细条目。

每条记录格式：

```markdown
### [LRN/ERR-YYYYMMDD-XXX] category

**Logged**: ISO-8601 时间戳
**Priority**: P0 | P1 | P2
**Status**: 已记录 | 已沉淀 | 已关闭
**Area**: 搜索策略 | Agent协作 | 数据验证 | 讨论质量 | 交接质量 | 字数控制 | 其他

### 描述
一句话发生了什么

### 上下文
2-3句话补充关键细节

### 建议
下次遇到类似情况应该怎么做

### 元数据
- 来源: 讨论板 | 状态板 | 交接摘要 | Agent完成消息 | 批判报告 | 用户纠正
- 关联板块: [板块名]
- See Also: LRN-XXX（如果有类似条目）
```

**ID 规范**：
- `LRN-XXX` — 学习/经验（Learnings）：什么方法有效
- `ERR-XXX` — 踩坑/错误（Errors）：什么问题需要避免

**优先级**：
- P0 = 下次必踩的坑（必须沉淀到 skill references）
- P1 = 质量会显著提升的建议
- P2 = 锦上添花

### 6.2 learning-log.md 文件头模板

```markdown
# 学习日志 | Learning Log

> 记录来自多Agent研究项目的经验和教训。
> 格式见 references/evolution-recorder.md §四

---

## 学习记录
```

---

## 七、重复模式检测与升级原则

> **核心原则：如果一个问题出现了不止一次，不要只记录它，要总结升级到 skill references 中。**

### 7.1 什么时候升级

检查 `00_研究规划/learning-log.md` 时，发现以下任一情况就触发升级：

1. **同类问题出现 ≥ 2 次**（不论是否同一项目）
2. **同类方法被 ≥ 2 个项目验证有效**
3. **某个 P0 级踩坑在讨论板和 learning-log 中都有提到**

不需要复杂的统计——肉眼扫一遍 learning-log 就能看出来模式。

### 7.2 升级流程

```
learning-log 中发现重复模式
  → 打开 §三 经验沉淀规则
  → 用 SkillEvolutionAgent 或手动提出具体修改：
     - 改哪个 references 文件
     - 加什么内容
     - 放在哪个位置
  → 更新 learning-log 中对应条目状态为 "已沉淀"
  → 关闭该条目（不删除，保留追溯）
```

### 7.3 示例

```
learning-log 中有两条记录：
  ERR-20260423-001: Agent context 过载未及时发现
  ERR-20260425-003: 另一项目中同样的 context 过载问题

→ 触发升级：在 references/agent-health.md 的 PM 响应策略表中
  新增一条 context 过载预警规则
→ 将两条记录的状态改为 "已沉淀"
```

---

## 八、进化记录者的角色

> 详见 `references/evolution-recorder.md`（完整角色定义、全程监控策略、LRN/ERR格式、Spawn Prompt、与PM协作边界）。

进化记录者Agent（EvolutionRecorder）是与 PM 同级的独立角色，定位是团队的 **CLO（Chief Learning Officer）**。

| 维度 | 说明 |
|------|------|
| **职责** | 全程观察、实时记录学习点、检测重复模式、生成复盘初稿 |
| **不做的** | 不做研究、不调度任务、不质疑结论 |
| **与 PM 的关系** | PM 是 CEO 管当下交付，进化记录者管长期进化，互不干涉但信息互通 |
| **通信方式** | 通过讨论板与 PM 通信，不直接 spawn 其他 Agent |

### 8.1 触发记录的条件

以下条件任一满足时立即写入 learning-log：

| 触发条件 | 类别 |
|---------|------|
| 搜索/命令失败 | ERR |
| 用户纠正 Agent | LRN |
| 发现有效方法论 | LRN |
| Agent context 过载/注意力涣散 | ERR |
| 交接摘要质量差 | ERR |
| 批判者发现 P0 问题 | ERR |
| PM 做出有价值的拍板决策 | LRN |
| 探索者带来意外发现 | LRN |
| 同类问题再次出现 | 标记"需要升级" |

### 8.2 不记录的情况

- Agent 正常完成板块、产出质量良好 → 不记录
- 讨论板上泛泛而谈的讨论 → 不记录
- 信息充足的板块的正常搜索过程 → 不记录

### 8.3 Phase 结束时的自动化

每个 Phase 完成时，进化记录者自动执行：

1. 扫描该 Phase 中所有 learning-log 条目
2. 按类别和优先级分组
3. 生成复盘初稿写入 learning-log 的 Phase 复盘区块
4. 向 PM 报告："【Phase N复盘初稿】本Phase共记录[N]条学习：P0[X]条 P1[Y]条 P2[Z]条"

详见 `references/evolution-recorder.md`（进化记录者完整角色定义、全程监控策略、Spawn Prompt）。

---

## 九、Hook 自动触发机制

### 9.1 activator.sh 脚本

Skill 内置 `scripts/activator.sh`，在 `UserPromptSubmit` hook 中输出简短提醒：

```bash
#!/usr/bin/env bash
# scripts/activator.sh
# 每次会话启动时提醒检查过往学习日志
cat << 'EOF'
<multi-agent-research: self-improvement>
开始研究任务前，快速检查：
- 过往项目的 learning-log 是否有可复用的教训
- 同类研究是否出现过相同的踩坑模式
项目结束后，立即记录新发现到 learning-log
详见：references/self-evolution.md
</multi-agent-research: self-improvement>
EOF
```

### 9.2 Hook 配置

在 `~/.claude/settings.json`（全局）或项目 `.claude/settings.json`（项目级）中添加：

```json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "bash ~/.claude/skills/multi-agent-research/scripts/activator.sh"
          }
        ]
      }
    ]
  }
}
```

**注意**：这是可选配置。不启用 hook 时，PM 在 Phase 0 初始化 learning-log 文件，进化记录者全程自动记录，效果相同。

---

## 十、生产现实检查（v3.0 新增）

> 来源: Prosus(7949 agents, 15% worked) + Conference notes(TDD breaks for agents)

### 10.1 Prosus 统计

7949个agent已部署，仅15%正常工作。其余85%是"learning experiences"。

**对我们的启示**:
1. 不要假设spawn的agent一定能完成任务——PM监控是必需的
2. 失败是常态，learning-log应该记录失败模式而不只是成功经验
3. 15%成功率意味着85%的尝试需要迭代——这正是self-evolution存在的理由

### 10.2 测试范式变化

传统TDD对AI agent失效。替代方案:
- Eval suites + "golden path" user journeys
- Simulation-driven testing嵌入CI/CD
- 评估指标: goal completion, brand-compliance, empathy, edge-case handling

**对我们的启示**: research skill的验证不靠单元测试，靠:
1. Coverage Audit（关键数据清单覆盖率）
2. Fact-check log（独立来源交叉验证）
3. Critic审查（P0/P1/P2问题清单）

### 10.3 校准期望

| 期望 | 现实 | 调整 |
|------|------|------|
| "spawn一个agent就能完成任务" | 85%需要迭代或干预 | PM必须持续监控 |
| "多agent一定更快" | 协调成本可能>并行收益 | 用三问筛选框架预筛 |
| "失败是异常" | 失败是常态 | learning-log记录失败模式 |
| "模型越强越好" | 架构改善>模型升级 | 优先改进流程而非等模型变强 |

---

## 十一、一键自检清单

### 项目开始前（30 秒）

- [ ] 读 `00_研究规划/learning-log.md`（如有），看有没有相关教训
- [ ] 本项目是否有已知的重复模式需要特别注意
- [ ] 进化记录者已 spawn（与 PM 同级）

### 项目结束后（5 分钟）

- [ ] 进化记录者已生成 learning-log 条目
- [ ] 检查是否有需要升级的重复模式（§七）
- [ ] 生成 skill 改进建议（§三）
- [ ] 运行完整复盘流程（§二）
