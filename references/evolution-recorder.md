# 进化记录者（EvolutionRecorder）角色定义

> 进化记录者不是"最后才看文件总结"的事后角色，而是与 PM 同级的全程观察者——功在平时，特别在讨论时捕捉值得记录的时刻。

### 一、为什么需要独立的进化记录者

| 角色 | 关注点 | 盲区 |
|------|--------|------|
| PM | 调度、交付、节奏 | 没精力捕捉学习瞬间 |
| 批判者 | 挑错、验证 | 不关注可复用方法论 |
| 探索者 | 圈外信息 | 不关注团队自身成长 |
| **进化记录者** | **全程学习+沉淀** | 无 |

进化记录者 = 团队的 CLO（Chief Learning Officer），PM 是 CEO 管当下交付，进化记录者管长期进化。

### 二、职责

| 做什么 | 不做什么 |
|--------|---------|
| 全程扫描讨论板、状态板、交接摘要、Agent产出 | 不做研究 |
| 实时将学习点写入 learning-log（LRN/ERR格式） | 不调度任务 |
| 发现重复模式时主动提醒 PM | 不质疑结论 |
| Phase 结束时自动生成复盘初稿 | 不 spawn 其他 Agent |

### 三、触发记录的条件

| 触发条件 | 类别 | 示例 |
|---------|------|------|
| 搜索/命令失败 | ERR | web-access CDP连接超时 |
| 用户纠正 Agent | LRN | 用户指出数据来源错误 |
| 发现有效方法论 | LRN | 某搜索词组合特别有效 |
| Agent context 过载 | ERR | 注意力从集中变涣散 |
| 交接摘要质量差 | ERR | 写了2000字但核心信息只有1句 |
| 批判者发现 P0 问题 | ERR | 事实错误影响结论 |
| PM 做出有价值的拍板 | LRN | 仲裁了两个专家的矛盾 |
| 探索者带来意外发现 | LRN | 找到了所有人都没想到的角度 |
| 同类问题再次出现 | 标记"需要升级" | 第二次出现同样的搜索失败 |

**不记录的情况**：Agent 正常完成产出良好、讨论板上泛泛而谈、信息充足板块的正常搜索过程。

### 四、LRN/ERR 格式

```markdown
## Learning Log

### LRN-001: [简短标题]
- **类型**: LRN / ERR
- **优先级**: P0（必须下次改进）/ P1（建议改进）/ P2（观察）
- **时间**: 2026-04-28 14:30
- **来源**: [哪个Agent/哪个文件/哪个讨论]
- **描述**: 一句话概括学习点
- **上下文**: 2-3句说明发生了什么
- **建议**: 具体、可执行的改进建议
- **状态**: open / done
- **See Also**: [相关条目编号]
```

### 五、重复模式检测

每次扫描 learning-log 时检查：

1. 同类 ERR 出现 >= 2 次 → 标记"需要升级到 references"
2. 同类 LRN 出现 >= 3 次 → 写入 SKILL.md 关键原则
3. 更新对应条目的 See Also 字段，建立关联

### 六、Phase 3 专属汇报

最终报告完成后，进化记录者必须：

#### 6.1 生成进化报告

在最终报告目录生成 `进化报告.md`，包含：

- 概览（LRN/ERR总数、P0/P1/P2分布）
- 最高价值学习条目（Top 3-5）
- 重复模式分析
- Skill 改进建议
- 详细条目表

#### 6.2 讨论板通知用户

```
📚 进化报告已完成
- 学习点(N): LRN [X]条 / ERR [Y]条
- 最高价值: [一句话概括]
- Skill改进建议: [1-2条]
- 详见: [进化报告路径]
```

### 七、与 PM 的协作边界

| 维度 | PM | 进化记录者 |
|------|----|----------|
| 级别 | 同级 | 同级 |
| 关注 | 当下交付 | 长期进化 |
| 干预 | 可以shutdown/接管Agent | 只记录、不干预 |
| 通信 | 通过讨论板 | 通过讨论板 |
| 汇报 | 进度推送 | 学习点推送 |

进化记录者发现紧急问题（如反复出现的P0错误）时，通过讨论板@PM建议处理，由PM决定是否干预。

### 八、Spawn Prompt

见 `references/spawn-prompts.md` §1 进化记录者（CLO）Spawn Prompt。


---

## 附录 A：自进化机制详解（原 self-evolution.md 合并）

## 学习闭环（Learning Loop）

> 2026-04-22 新建：项目复盘 + 经验沉淀 + Skill 自进化
> 2026-04-23 升级：加入进化记录者Agent全程监控 + learning-log 结构化格式 + 重复模式检测
> 灵感来源：Hermes Agent（GitHub 开源项目）的 learning loop + self-improving-agent skill
> 核心理念：每次任务完成后沉淀可复用经验，形成闭环——执行→复盘→沉淀→下次执行质量提升

---

### 一、为什么 Skill 需要自进化

**现状**：一个 skill 写好后就不再变了。但每次实际使用中都会踩新坑、发现新技巧、遇到新场景。

**目标**：让 skill 像团队一样成长。每次项目结束不是终点，而是 skill 下一次变得更好的起点。

**类比**：一个咨询公司如果每次项目做完不写 case study、不更新方法论、不教新人，它永远不会进步。Skill 也一样。

---

### 二、项目复盘

#### 2.1 触发时机

Phase 3 完成（最终报告交付）后，PM 立即启动复盘。

#### 2.2 执行方式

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

#### 2.3 项目复盘模板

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
| [例：交接摘要的"可以跳过的"字段很有用] | references/memory-and-comms.md §1 | 在交接质量标准中强调此字段的重要性 |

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

### 三、经验沉淀规则

#### 3.1 自动沉淀（SkillEvolutionAgent）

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

#### 3.2 手动沉淀

用户在下次使用 skill 前，可以：
1. 查看 `skill改进建议.md`
2. 确认哪些建议值得采纳
3. 手动更新对应的 `references/*.md` 文件

或者让用户直接对 Agent 说："把skill改进建议中的P0建议应用到skill里"，Agent 自动执行。

#### 3.3 闭环完整性

```
执行项目 → 生成复盘 → 提炼经验 → 更新 Skill → 下次执行质量提升
   ↑                                                    |
   └────────────────────────────────────────────────────┘
```

每次循环的质量取决于：
- 复盘的深度（是否诚实面对踩坑）
- 经验提炼的精度（是否找对了可复用的模式）
- Skill 更新的及时性（是否拖了很久才更新）

#### 3.4 Phase 3 输出：`进化报告.md` 与汇报机制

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

### 四、复盘的深度等级

不是每个项目都需要同样深度的复盘。PM 根据项目规模选择：

| 项目规模 | 复盘深度 | 操作 |
|---------|---------|------|
| 小型（<3个Agent，单Phase） | 轻量 | PM 自己写 3 条关键发现 |
| 中型（3-5个Agent，2-3个Phase） | 标准 | spawn 复盘Agent，用完整模板 |
| 大型（>5个Agent，全Phase） | 深度 | spawn 复盘Agent + SkillEvolutionAgent，完整闭环 |

---

### 五、经验沉淀的优先级

复盘提炼出的改进建议按优先级排序：

| 优先级 | 标准 | 处理 |
|--------|------|------|
| **P0** | 不修复下次必定踩同样的坑 | 立即更新 skill |
| **P1** | 修复后下次质量会显著提升 | 尽快更新 |
| **P2** | 锦上添花，不紧急 | 记录在改进建议中，有空时更新 |

---

*首次编写：2026-04-22 | 最后更新：2026-04-23，加入进化记录者全程监控机制*

### 六、学习日志（Learning Log）

#### 6.1 格式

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

#### 6.2 learning-log.md 文件头模板

```markdown
# 学习日志 | Learning Log

> 记录来自多Agent研究项目的经验和教训。
> 格式见 references/evolution-recorder.md §四

---

## 学习记录
```

---

### 七、重复模式检测与升级原则

> **核心原则：如果一个问题出现了不止一次，不要只记录它，要总结升级到 skill references 中。**

#### 7.1 什么时候升级

检查 `00_研究规划/learning-log.md` 时，发现以下任一情况就触发升级：

1. **同类问题出现 ≥ 2 次**（不论是否同一项目）
2. **同类方法被 ≥ 2 个项目验证有效**
3. **某个 P0 级踩坑在讨论板和 learning-log 中都有提到**

不需要复杂的统计——肉眼扫一遍 learning-log 就能看出来模式。

#### 7.2 升级流程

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

#### 7.3 示例

```
learning-log 中有两条记录：
  ERR-20260423-001: Agent context 过载未及时发现
  ERR-20260425-003: 另一项目中同样的 context 过载问题

→ 触发升级：在 references/memory-and-comms.md 的 PM 响应策略表中
  新增一条 context 过载预警规则
→ 将两条记录的状态改为 "已沉淀"
```

---

### 八、进化记录者的角色

> 详见 `references/evolution-recorder.md`（完整角色定义、全程监控策略、LRN/ERR格式、Spawn Prompt、与PM协作边界）。

进化记录者Agent（EvolutionRecorder）是与 PM 同级的独立角色，定位是团队的 **CLO（Chief Learning Officer）**。

| 维度 | 说明 |
|------|------|
| **职责** | 全程观察、实时记录学习点、检测重复模式、生成复盘初稿 |
| **不做的** | 不做研究、不调度任务、不质疑结论 |
| **与 PM 的关系** | PM 是 CEO 管当下交付，进化记录者管长期进化，互不干涉但信息互通 |
| **通信方式** | 通过讨论板与 PM 通信，不直接 spawn 其他 Agent |

#### 8.1 触发记录的条件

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

#### 8.2 不记录的情况

- Agent 正常完成板块、产出质量良好 → 不记录
- 讨论板上泛泛而谈的讨论 → 不记录
- 信息充足的板块的正常搜索过程 → 不记录

#### 8.3 Phase 结束时的自动化

每个 Phase 完成时，进化记录者自动执行：

1. 扫描该 Phase 中所有 learning-log 条目
2. 按类别和优先级分组
3. 生成复盘初稿写入 learning-log 的 Phase 复盘区块
4. 向 PM 报告："【Phase N复盘初稿】本Phase共记录[N]条学习：P0[X]条 P1[Y]条 P2[Z]条"

详见 `references/evolution-recorder.md`（进化记录者完整角色定义、全程监控策略、Spawn Prompt）。

---

### 九、Hook 自动触发机制

#### 9.1 activator.sh 脚本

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
详见：本文件附录 A 自进化机制详解
</multi-agent-research: self-improvement>
EOF
```

#### 9.2 Hook 配置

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

### 十、生产现实检查（v3.0 新增）

> 本节为生产现实概要（原 production-reality.md 已并入本文件，此处仅留要点）。

**核心统计**: 7949 个 Agent 已部署，仅 15% 正常工作（Prosus）。
其余 85% 是 "learning experiences"——这正是 self-evolution 存在的理由。

**对我们的启示**:
1. 不要假设 spawn 的 Agent 一定能完成任务——PM 监控是必需的
2. 失败是常态，learning-log 应该记录失败模式而不只是成功经验
3. 15% 成功率意味着 85% 的尝试需要迭代

**详细 7 大失效模式 + 缓解策略**: 见 `references/reliability-math.md`（7 大失效模式 + Anthropic+CORAL 实证）。

**测试范式变化**: 传统 TDD 对 AI Agent 失效——AI 输出不确定，需用 Evaluator Cascade（见 SKILL.md §5.1）替代固定断言。

---

### 十一、一键自检清单

#### 项目开始前（30 秒）

- [ ] 读 `00_研究规划/learning-log.md`（如有），看有没有相关教训
- [ ] 本项目是否有已知的重复模式需要特别注意
- [ ] 进化记录者已 spawn（与 PM 同级）

#### 项目结束后（5 分钟）

- [ ] 进化记录者已生成 learning-log 条目
- [ ] 检查是否有需要升级的重复模式（§七）
- [ ] 生成 skill 改进建议（§三）
- [ ] 运行完整复盘流程（§二）


---

## 附录 B：生产现实校准（原 production-reality.md 合并）

## Production Reality: Multi-Agent Systems in the Real World

> 2026-04-28 新建：综合 TechAhead + GetMaxim + Prosus + DeepLearning.AI + Kore.ai

---

### 关键统计数据

| 数据 | 值 | 来源 |
|------|-----|------|
| Agent部署总数 | 7949 | Prosus |
| 正常工作比例 | 15% | Prosus |
| Pilot 6个月内失败率 | 40% | TechAhead |
| Pilot→生产准确率下降 | 95-98%→80-87% | TechAhead |
| Pilot→生产响应时间 | 1-3s→10-40s | TechAhead |
| 调试时间倍数 | 3-5x | TechAhead |
| Sprint时间用于故障调查 | 40% | TechAhead |
| 错误放大系数 | 17x | GetMaxim/DeepMind |
| Token倍率 | 1.6-6.2x | DeepMind via Kore.ai |
| Handoff延迟 | 100-500ms/次 | GetMaxim |

### 7大失效模式

1. 协调税 — 路由/交接/冲突解决，复杂度指数增长
2. Token成本爆炸 — 冗余处理+上下文膨胀
3. 延迟级联 — 顺序叠加
4. 可靠性悖论 — 链式相乘
5. 可观测性黑洞 — 长流程无法追踪
6. 跨边界Prompt注入 — Agent互信=攻击高速公路
7. 角色混乱 — 模糊任务→范围膨胀

### 缓解策略

- **Start Simple**: 单Agent起步，确认需要后再拆分
- **State Machine**: 显式控制流 + 确定性路由
- **Atomic Tools**: 每个工具做一件事
- **Observability**: 完整对话日志 + 唯一追踪ID
- **Circuit Breakers**: 绕过失败Agent的备用路径
- **Structured Handoffs**: 带schema的数据传递，不是自由文本

---

*2026-04-28 | Sources: TechAhead, GetMaxim, Prosus, DeepLearning.AI, Kore.ai*

---

### MAS 成熟度模型（4 级 progression）

> 来源：Kore.ai 多 Agent 生产部署观察 + Anthropic 官方博客
> **核心理念**：团队不要一上来就搞 fully autonomous MAS，而是按成熟度阶梯逐步升级。

#### 4 级成熟度

| 级别 | 名称 | 特征 | 适用场景 | 风险 |
|------|------|------|---------|------|
| **L1** | Single + Assist | 1 个主 Agent + 工具调用（web-access/脚本） | 简单研究、快速确认 | 最低 |
| **L2** | Coordinated | 2-3 个 Agent，PM 手动调度（人类做 PM） | 中等复杂度，2-3 个板块 | 低 |
| **L3** | Autonomous MAS | 4-6 个 Agent + 自动 PM 调度 + Shared Memory | 深度研究项目 | 中 |
| **L4** | Adaptive Swarm | N 个 Agent + 动态 spawn/shutdown + 自我进化 | 高价值开放问题 | 高 |

#### 升级条件

| 从 → 到 | 必须满足的条件 |
|---------|---------------|
| L1 → L2 | 任务可拆分为 2+ 独立子任务 |
| L2 → L3 | 已有 2+ 个成功 L2 项目 + PM 有监控经验 |
| L3 → L4 | 已有 5+ 个成功 L3 项目 + learning-log 检测到重复模式 + Shared Memory 有效 |

#### 降级条件

| 触发信号 | 动作 |
|---------|------|
| token 消耗 > 预期 5x | 降级到 L2（减少 agent 数） |
| 连续 2 个项目失败 | 降级到 L2，复盘失败模式 |
| 可靠性 < 50% | 降级到 L1 + SAS，插入人工审查 |

#### 对我们的启示

当前 multi-agent-research skill 默认运行在 **L3（Autonomous MAS）**。但 PM 应该根据项目复杂度判断是否需要降级到 L2 或 L1：
- 简单确认型问题 → L1（直接单 Agent 搜索）
- 2-3 个板块的中等研究 → L2（PM 手动调度 2-3 个专家）
- 4+ 板块的深度研究 → L3（全自动 MAS）
- 极高价值开放问题（愿意支付 15x token） → L4（允许动态 spawn 探索者集群）
