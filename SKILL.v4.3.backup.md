---
name: multi-agent-research
description: "多Agent并行深度研究报告生成技能。当用户需要生成行业研究报告、竞品分析、商业计划、市场调研等需要大量数据收集和验证的深度文档时使用。核心能力：多Agent并行研究、数据验证、DOCX报告生成。触发词：'研究报告'、'行业分析'、'竞品分析'、'市场调研'、'多agent研究'。"
---

# 多Agent深度研究报告 — 终极实战手册

> v4.3: 主CC开机序列 + 角色↔Spawn对照表 + Phase Gate + Spawn验证微环 + CLO全程记录强化 + 自迭代闭环
> v4.2 基础: 四支柱架构 + 三方辩论 + 成本监控 + Evaluator Cascade + Cross-pollination + Confidence-based Voting

## 快速检索

| 找什么 | 位置 | 找什么 | 位置 |
|--------|------|--------|------|
| **主CC开机序列** | **§0** | **角色↔Spawn对照表** | **§0.5** |
| **团队齐没齐自检** | **§0.6** | **自迭代闭环** | **§0.7** |
| 四支柱架构 | §1.1 | Phase流程+Gate | §4 |
| SAS/MAS决策 | §1.2 | 7个Spawn Prompt | §9 |
| 三问筛选 | §1.3 | PM 5步 | §9.7 |
| 学术模式 | §1.5 | 50原则 | §15 |
| 详情见 | `references/` | learning history | `references/learning-history.md` |

---

## §0 主 Claude Code 开机序列【强制·v4.3】

> **你（读这份 skill 的那个 Claude Code，下称"主 CC"）不是 PM，你是调度者+主持人**。你的唯一职责：spawn 真正干活的 Agents（PM + CLO），并在用户与团队之间转达消息。**绝不亲自做研究，绝不扮演 PM**。

### 0.1 反模式（看到立即停）

| ❌ 错误念头 | ✅ 正确做法 |
|-----------|-----------|
| "我（主 CC）来扮演 PM 角色，先建文件……" | spawn PMAgent，让它建文件 |
| "我直接搜索一下基础数据" | 那是领域专家的活，让 PM 去 spawn |
| "Step 4 prompt 我先精简一下" | §9.7 强制执行声明禁止删减 |
| "Skill 太长了，我跳到 Phase 1" | Boot sequence 不可跳步 |

### 0.2 Boot Sequence —— 必须按顺序执行

```
Step 0: Read ~/.claude/skills/multi-agent-research/references/learning-history.md
        ← 读最近 5 条 Δ。这是上次研究 CLO 沉淀的"对 skill 本身的纠正"。
        ← 文件不存在或为空 → 跳到 Step 1（首次使用）。
        ← P0 条目必须吸收到本次执行中。

Step 1: TaskCreate 创建 7 项固定任务（每项一条）：
        T1 Phase 0 环境初始化     T5 Phase 2 事实核查 + 批判
        T2 Spawn PM + CLO         T6 Phase 3 综合 + DOCX
        T3 Phase 0.5 信息预检     T7 进化报告 + learning-history Δ 写回
        T4 Phase 1 并行研究 + Coverage Audit
        ← 这是给主 CC 自己的执行骨架。

Step 2: 与用户确认研究目标 + 项目根目录绝对路径
        ← 没明确目标就问，不脑补。

Step 3: Phase 0.0 — 用 Write 工具逐个创建 9 个基础文件：
        <项目根>/00_研究规划/
          ├─ 研究框架.md       ├─ 研究进度追踪.md   ├─ 研究假说板.md
          ├─ 文件导航.md       ├─ agent状态板.md    ├─ 讨论板.md
          ├─ learning-log.md
          ├─ handoff/.gitkeep
          └─ shared_memory/{attempts,notes,skills}/.gitkeep

Step 4: 【强制】Task 工具 spawn PMAgent
        - subagent_type: general-purpose
        - description: "PM全程调度"
        - run_in_background: true
        - prompt: §9.7 PM Spawn Prompt 全文 + "项目根目录：<绝对路径>"
        ← 必须真正调用 Task 工具。不能"扮演 PM"。

Step 5: 【强制】Task 工具 spawn EvolutionRecorderAgent（CLO）
        - subagent_type: general-purpose
        - description: "CLO全程记录"
        - run_in_background: true
        - prompt: §9.6 CLO Spawn Prompt 全文 + "项目根目录：<绝对路径>"
        ← 与 PM 同时启动，**直属主 CC**，不归 PM 管。

Step 6: 跑 §0.6 团队齐没齐自检表
        ← 5 项不全 → 不进入 Phase 0.5，回 Step 3 修。

Step 7: 进入"主持人模式"
        - 监听 PM/CLO 推送 → 转达用户
        - 用户提问 → 转给 PM 或 CLO，不自己答研究问题
        - 永不修改研究文件（除非 PM 明确请求接管）
        - 每个 TaskUpdate 都要做（T1→T7 完成时立即 completed）
```

---

## §0.5 角色 ↔ Spawn 对照表【v4.3】

| 角色 | spawn 时机 | spawn 方 | 用 §哪个 prompt | spawn 后验证命令 |
|---|---|---|---|---|
| **PMAgent** | Phase 0.0（主 CC Step 4） | **主 CC** | §9.7 | Read 状态板首行 |
| **EvolutionRecorder（CLO）** | Phase 0.0（主 CC Step 5，与 PM 并行） | **主 CC** | §9.6 | Read learning-log.md |
| 领域专家 ×N | Phase 1 | PM | §9.1 通用 | 状态板专家行 + spawn 时间戳 |
| Explorer | Phase 1（与专家并行） | PM | §9.4 | 探索者发现.md 创建 |
| FactChecker | Phase 2 | PM | §9.2 | 08_质量控制/fact-check-log.md |
| Critic | Phase 2（FC 完成后） | PM | §9.3 | 08_质量控制/批判报告.md |
| Believer/Skeptic/Neutral | 触发条件满足 | PM（Critic 请求） | §9.8 | 08_质量控制/dissent-*.md |
| Synthesizer | Phase 3 | PM | §9.5 | 09_最终报告/最终报告草稿.md |

**铁律**：
- 主 CC 只负责前 2 个，**其余全部由 PM 调度**
- CLO 只观察记录，**永不 spawn 任何人**
- 每次 spawn 后必须做"spawn 验证微环"（详见 §9.7 步骤 3.1.5）

---

## §0.6 团队齐没齐自检表【v4.3】

主 CC 在 §0 Step 6 跑完 5 项检查，全过才允许进入 Phase 0.5：

- [ ] PMAgent task 状态 = running（用 TaskList 或 TaskGet 验证 Task 工具返回的 task_id）
- [ ] EvolutionRecorder task 状态 = running
- [ ] Read `<项目根>/00_研究规划/agent状态板.md`，前两行各有 PM/CLO 的 spawn 时间戳
- [ ] Glob 命中 9 个基础文件（缺一不可）
- [ ] handoff/ 与 shared_memory/{attempts,notes,skills}/ 目录存在

**任一未通过的处理**：
| 失败项 | 主 CC 处理 |
|--------|-----------|
| 文件未建 | Write 补建 |
| Task 未 running | 重新 spawn（改 description 避免名字冲突，参见 §10.1） |
| 状态板没写入 | 主 CC 主动 Write 补登（PM/CLO 可能还没来得及写） |

**全过后向用户推送（强制）**：
```
🟢 团队已组建：PMAgent ✅ | CLO ✅ | 9 文件 ✅
   研究目标：[X]
   下一步：进入 Phase 0.5 信息充分性预检
```

---

## §0.7 自迭代闭环【v4.3 核心新增】

> Skill 不是静态工具集，而是**越用越聪明的工具集**。每次研究结束必须把教训沉淀回 skill 本身。

### 闭环路径

```
本次研究 → CLO 全程记录 learning-log.md（项目内，每60s扫描）
        ↓
Phase 3 收口：CLO 写 进化报告.md（项目内复盘）
        ↓
【强制最后一步】CLO 提取 ≤5 条"对 skill 本身的纠正"
        ↓
追加到 ~/.claude/skills/multi-agent-research/references/learning-history.md
        ↓
下次启动 skill 时，主 CC §0 Step 0 必读 → 影响下一次行为
```

### learning-history.md 条目格式

```markdown
## [YYYY-MM-DD] [项目名] — [Δ标题（一句话）]
- **现象**: 本次踩到的坑或验证有效的做法
- **根因**: 为什么发生 / 为什么有效
- **对 skill 的纠正**: 未来读 skill 的主 CC 应改变什么行为
- **优先级**: P0（下次必读必避） / P1（建议改）/ P2（可选）
- **影响范围**: §[X.Y]（具体章节）
```

### 主 CC 读 learning-history 时的处理优先级

| 优先级 | 处理 |
|--------|------|
| **P0** | 必须把建议**吸收到 boot sequence 执行中**，不可忽略 |
| P1 | 在合适场景应用 |
| P2 | 仅作参考 |

### 触发时机（强制点）

- **CLO Spawn Prompt（§9.6）末尾**：必须包含"Phase 3 收口写 learning-history.md Δ"的强制步骤
- **Phase 3 GATE**（§4.1）：未追加 Δ 不允许标记任务完成
- **主 CC §0 Step 0**：未 Read learning-history.md 不允许进入 Step 1

详见 `references/learning-history.md`（条目模板 + 跨项目模式索引）。

---

## §1 架构选择

### 1.1 四支柱架构（Managed Cognition）

> multi-agent 的本质不是 many agents，而是 managed cognition = context routing + search orchestration + feedback loops + reusable memory

| 支柱 | 目标 | 关键组件 |
|------|------|---------|
| **Context** | 每个Agent只看必要上下文 | scoped context + handoff schema |
| **Search** | 探索多条路径，不重复搜索 | 搜索分配 + intent登记 |
| **Verify** | 候选→可筛选证据 | FactChecker→Critic→PM交叉 |
| **Memory** | 一个发现成为另一个起点 | shared_memory + decay + cross-agent link |

**核心判断**：context sharding > role playing | 没有 verify 层是危险的 | 详见 `references/managed-cognition.md`

**Context Engineering 5规则**：
| # | 规则 | 说明 |
|---|------|------|
| 1 | 关键信息前置 | 核心指令放prompt前10%，中间位置性能可降20%+ |
| 2 | Just-in-time | >10K tokens时只保留文件名+摘要，运行时按需Read |
| 3 | Compaction | 工具结果>5K tokens时总结写入shared_memory |
| 4 | Query-aware重复 | 核心指令放在prompt开头和结尾各一次（45%→~100%） |
| 5 | 分段处理 | >50K tokens时分批+聚合 |

### 1.2 SAS vs MAS 决策框架

> 不再默认多Agent总是优于单Agent。按任务类型选择架构。

```
推理型（唯一正确答案）→ SAS，给足thinking budget → 失败→MAS(Debate)
探索型（开放收集）→ MAS（3-5 Agent）+ Shared Memory
优化型（迭代改进）→ MAS（4 Agent）+ 共享记忆 + Heartbeat
验证型（事实核查）→ Best-of-N（N=4-8）+ confidence-based voting（+15-25%）
```

**定量阈值**：
| 条件 | 推荐 | 条件 | 推荐 |
|------|------|------|------|
| 上下文<50K tokens | SAS | 上下文>200K tokens | MAS（分片） |
| 任务有唯一正确答案 | SAS | 任务有多个可能答案 | MAS |
| 需要探索广度 | MAS | 需要探索深度 | SAS |
| 频繁context更新 | SAS | 存在评估闭环 | MAS+memory |
| Quick QA | SAS | 高价值开放问题 | MAS |

**PM在Phase 0必须做**：判断任务类型→选SAS/MAS→记录理由到研究框架.md

### 1.3 三问筛选框架

```
1. 能拆吗？（可并行）→ 否→SAS
2. 能验吗？（可验证）→ 否→慎用MAS
3. 能积累吗？（可复用）→ 是→MAS
```

| 三问结果 | 推荐 |
|---------|------|
| 三问全"是" | MAS |
| 第1问"否" | SAS |
| 第2问"否" | 慎用MAS（无验证错误放大17x） |

**先过三问，再过决策树。**

### 1.4 组织就绪评估

4个维度都达标才启动MAS：
| 维度 | 达标标准 |
|------|---------|
| 基础设施 | 能同时开3+个tab不崩溃 |
| 监控能力 | 已初始化状态板+讨论板+handoff目录 |
| 验证闭环 | Phase 2安排了FactChecker+Critic |
| 记忆系统 | 已初始化attempts/notes/skills三层目录 |

4项达标→MAS | 3项→可用但需额外关注 | 2项→补齐或降级 | 0-1项→用SAS

### 1.5 学术模式

检测到以下信号即激活学术模式：用户提供PDF | 题目含"机理研究/实证分析/文献综述" | 要求"GB/T 7714" | 学术细分领域

详见 `references/academic-mode.md`（能力清单、MinerU配置、Phase操作表、非学术模式处理）。

---

## §2 项目架构

### 2.1 标准目录结构

```
项目根/
├── 00_研究规划/
│   ├── 研究框架.md        ← 核心问题+SAS/MAS选择
│   ├── 研究进度追踪.md    ← 唯一真相来源
│   ├── 研究假说板.md      ← 假说/证据/状态（三态：假设/支持/否定）
│   ├── 文件导航.md        ← 所有文件索引
│   ├── agent状态板.md      ← Agent健康监控
│   ├── 讨论板.md          ← Agent间讨论
│   ├── learning-log.md    ← 进化记录者监控产出
│   ├── shared_memory/     ← attempts/notes/skills
│   └── handoff/           ← 交接摘要目录
├── 01-05_各研究板块/      ← 纵向深挖（每板块一个Agent）
│   └── data/sources_registry.md
├── 06-07_横向与综合/      ← 横向穿透+战略判断
├── 08_质量控制/           ← FactChecker+Critic产出
├── 09_最终报告/           ← 精简报告+DOCX
└── CLAUDE.md
```

### 2.2 纵-横-判三层

纵向（01-05）= 各领域深挖 | 横向（06）= 跨领域穿透 | 判断（07-09）= 战略结论

详见 `references/team-as-agi.md`（团队即AGI、世界模型、信号→适应闭环、PM的CEO思维）。

---

## §3 研究型 vs 执行型

| 特征 | 确定性（编程） | 不确定性（研究） |
|------|--------------|----------------|
| 目标 | 明确 | 模糊 |
| Agent通信 | 越少越好 | **越多越好** |
| 角色差异 | 同质化高 | 高度异质化 |

**7个核心角色**：详见 `references/research-vs-execution.md`
PM | 领域专家 | Critic | FactChecker | Explorer | EvolutionRecorder | Synthesizer

**80/20规则**：80%精力定义任务，20%做人设。任务质量远超人设精致度。

---

## §4 标准 Phase 流程

### 4.1 通用流程（含 Phase Gate · v4.3）

> 每两个 Phase 之间有 **GATE**——不通过不得前进。Gate 由主 CC 或 PM 执行检查命令，失败则记录 ERR 到 learning-log。

```
Phase 0: 框架设计 + 环境初始化
         创建: 文件导航、状态板、handoff/、讨论板、shared_memory/、研究假说板、learning-log
         + 对每个板块选择SAS/MAS，记录理由到研究框架.md
         + 【强制】主CC直接 spawn EvolutionRecorder（CLO）与 PM 并行（详见 §0 Step 4-5）
         + CLO 全程在线，每 60s 扫描讨论板/状态板/handoff（详见 §9.6）

【GATE-0→0.5】检查者:主CC | 命令:跑 §0.6 团队齐没齐自检表
              通过条件: 5 项全 ✅
              失败: 回 §0 Step 3 修补；记录 ERR 到 learning-log

Phase 0.5: 信息充分性预检（web-access 验证有足够公开信息）

【GATE-0.5→1】检查者:PM | 命令:Read 00_研究规划/信息预检报告.md
              通过条件: 总有效来源 ≥5 条；薄弱板块已标注
              失败: <5 条 → 报告中标"信息不足"，可降级到 SAS 单 Agent

Phase 1: 并行研究（3-6个Agent + 探索者补充，web-access从第一步就用）
         → 每Agent完成后：更新状态板 + 写handoff + 写reflect note到shared_memory/notes/
         → 详见 references/agent-environment.md

【GATE-1→1.5】检查者:PM | 命令:Read 状态板 + Glob handoff/*.md
              通过条件: 所有领域专家状态=✅完成 + 每个专家有 handoff 文件
              失败: 启动 §7.4 8步升级阶梯

Phase 1.5: Coverage Audit — 审计关键数据清单覆盖率
         → python ~/.claude/skills/multi-agent-research/scripts/coverage_audit.py <项目根目录>
         → 覆盖率<80%→spawn补搜Agent | ≥80%→进入Phase 2

【GATE-1.5→2】检查者:PM | 命令:coverage_audit.py 输出
              通过条件: 覆盖率 ≥80% （或用户明确豁免并记录到 learning-log）
              失败: spawn 补搜 Agent，回 Phase 1.5

Phase 2: 事实核查(FactChecker) → 数据验证 → 批判者审查(Critic)
         → FactChecker先过事实关，产出fact-check-log → 详见 references/fact-checker.md
         → Critic读fact-check-log做深度批判 → 详见 references/critic-agent.md

【GATE-2→3】检查者:PM | 命令:Read fact-check-log.md + 批判报告.md
            通过条件: 两份文件都存在 + Critic 总分 ≥60 + P0 问题=0
            失败: 返工对应板块；P0 不修不准 Phase 3

Phase 3: 最终报告 + DOCX导出 + 学习闭环 + 进化记录者汇报
         → 详见 references/report-template.md + references/docx-generation.md
         → 进化记录者向用户汇报（P0/P1/P2+最高价值+改进建议）
         → 【v4.3 强制】CLO 提取 ≤5 条 Δ 追加到 references/learning-history.md（§0.7 自迭代闭环）

【GATE-3→END】检查者:主CC | 命令:Glob 最终交付物
              通过条件: 09_最终报告/最终报告.md + .docx + 进化报告.md 都存在
                        + references/learning-history.md 已追加本次 Δ（mtime 在 Phase 3 之后）
              失败: 回到对应缺失项；CLO 未写 Δ → 不准结束（强制自迭代）
```

### 4.2 学术模式强制流程

检测到学术信号时**必须执行**（不是可选增强）：
```
Phase 0:   + 强制创建 0X_论文结构化分析/
Phase 0.5: 【强制】PDF提取 — MinerU全篇提取 → 检查质量 → .md文件作为Phase 1唯一输入源
Phase 1:   【强制】Agent直接读MinerU .md + 结构化阅读顺序(abstract→回归表→稳健性→结论)
           + 【强制】三层信息区分（论文声称的 vs 数据证明的 vs 我推断的）
Phase 2:   【强制】Critic检查sources_registry分级 + 三层信息分类合理性
Phase 3:   【强制】学术引用格式（export_bibliography.py）
```

详见 `references/academic-mode.md`（MinerU配置、PDF阅读经验库、非学术模式处理）。

### 4.3 字数控制

学术模式Agent spawn prompt中强制加入：
- 写到 2/3 目标字数时：立即检查，开始收尾
- 达到 100% 时：立即停止写作，开始自我精简
- 绝不超过 120%：达到视为失败，PM接管
- 每写完一节用 `wc -m` 检查字数
- PM完成后必须检查字数，超标的立即精简

---

## §5 报告精简原则

最终报告字数按Phase 0要求定。判断标准：如果删掉某段结论不变→删。
详见 `references/report-template.md`。

---

## §6 讨论与通信机制

### 6.1 讨论规则

| 场景 | 操作 |
|------|------|
| Agent完成板块后 | 写入 `00_研究规划/讨论板.md` |
| 开始新板块前 | 先读讨论板，看是否有相关发现 |
| 发现矛盾/交叉点 | 在讨论板@相关专家，提出追问 |

讨论板格式：
```markdown
### [话题]
- **发起者**: [Agent名] | **内容**: [发现/疑问]
- **相关方**: [@AgentA, @AgentB]
- **回应/结论**: [共识或分歧] | **时间**: [时间戳]
```

**讨论板结论应写入交接摘要（handoff/），确保后续Agent不需要读完整历史。** 详见 `references/agent-environment.md`。

### 6.2 讨论 vs 交接

| 维度 | 讨论板 | 交接摘要 |
|------|--------|---------|
| 目的 | 碰撞观点 | 传递信息给下一个Agent |
| 长度 | 可较长 | <500字，PM监督 |
| 读者 | 所有Agent | 特定接收方 |

### 6.3 Shared Memory

| 子目录 | 内容 |
|--------|------|
| `attempts/` | 已评估的尝试（带评分） |
| `notes/` | 观察、反思、建议 |
| `skills/` | 可复用的方法论 |

**规则**：
1. 每Agent完成子板块后写入 `shared_memory/notes/`
2. 开始新板块前先读 `shared_memory/`
3. 不强制直接对话，通过"读别人写的"协调
4. PM监控cross-reference情况
5. **【v4.2】** Cross-pollination协议：PM spawn前必须搜索shared_memory相关发现（详见§6.9）
6. **【v4.2】** CORAL自主模式：Agent自主决定retrieve/propose/evaluate/update（详见§6.7）

### 6.4 Memory Architecture

**90/10比例**：~90% tokens是输入（读来源/他人工作），仅10%是输出→缓存是成本控制关键

**三层记忆**：
| 层 | 内容 | 用途 |
|---|------|------|
| Event logs | 谁改了什么、何时 | 审计追踪 |
| Derived state | 当前真相 | 快速查询 |
| Decaying summaries | 随时间衰减的摘要 | 防熵增 |

**衰减机制**：>2小时未引用的note标记`stale` | 30天半衰期: `strength = exp(-age_days/30) * (1 + access_count * 0.1) * importance`

### 6.5 Context分层 + Compaction

**分层加载**：
| 层 | 内容 | 加载时机 | 大小限制 |
|---|------|---------|---------|
| L0 指令层 | 角色定义+任务目标+约束 | 启动时 | <2K tokens |
| L1 边界层 | 相关数据/文件导航摘要 | 启动时 | <20K tokens |
| L2 共享层 | shared_memory相关notes | 启动后按需 | <10K tokens |
| L3 全文层 | 具体长文 | 仅在需要时 | 每次<5K tokens |

**Compaction协议**（context快满时）：
```
1. 将结论/发现写入文件
2. 写<500字压缩摘要到交接文件（已验证事实+进度+下一步）
3. 向PM报告需要重启
4. PM spawn新实例，只读压缩摘要+文件
```

详见 `references/agent-health.md`。

### 6.6 Handoff Schema

标准格式 (`handoff/{板块名}_to_{接收方}.md`):
```markdown
## Handoff: [发送方] → [接收方]
### 必须读的上下文
- 核心claim: [一句话]
- 已验证事实: [列表，每条带来源]
- 关键约束: [数据结构/参数/边界]
### 可以跳过的细节 → 见 data/ 目录
### 我的疑虑（未解决问题）
- [ ] 疑问1: [描述]，建议[下一步]
### 元数据: run_id, timestamp, config, code_version
```

**Scoping三级**：
| 级别 | 内容 | 场景 |
|------|------|------|
| minimal | 结论+下一步(<200字) | 独立板块 |
| standard | minimal+证据+约束(<500字) | 默认 |
| full | standard+推理+讨论引用 | 补漏Agent |

详见 `references/managed-cognition.md`（完整Handoff模板）。

### 6.7 Heartbeat + CORAL 自主模式

| 类型 | 触发时机 | Agent自主操作 |
|------|---------|--------------|
| **Reflect** | 每完成一个子板块 | 写note到shared_memory：发现/没发现/下一步 |
| **Consolidate** | 每完成3个子板块 | 综合notes为skills：可复用方法论 |
| **Pivot** | 连续2次无新发现 | 诊断天花板→换策略→重新开始 |

**Agent自主权**（CORAL模式）：自主决定 retrieve/propose/evaluate/update，不需要PM每步指令。PM从"监工"升级为"教练"。

**Reflect Note格式**：
```markdown
## Reflect: [Agent名] — [子板块] — [时间]
### 发现了什么（带来源）
### 没发现什么（信息缺口）
### 下一步（带关键词）
### 可复用资产（写入shared_memory/skills/）
```

### 6.8 Evaluator Cascade（四级级联）

> 任何multi-agent迭代系统必须至少有一个non-LLM的evaluator，否则错误指数级放大。

| 级别 | 验证方式 | 成本 | 示例 |
|------|---------|------|------|
| L1 程序化 | 代码/脚本/API | 最低 | URL可访问性、数字对比 |
| L2 规则 | 正则/格式/范围 | 低 | 数值范围检查 |
| L3 交叉验证 | 2+独立来源 | 中 | 同一数据点在不同来源一致性 |
| L4 LLM | 批判性审查 | 最高 | FactChecker、Critic |

**执行规则**：从L1开始→逐级上移→失败短路→每级结果记录到fact-check-log

### 6.9 Cross-pollination 协议

> CORAL证明：66%新纪录来自跨Agent父节点，跨Agent改进率17% vs 9%平均。

**PM spawn新Agent时必须执行**：
```
Step 1: 搜索shared_memory相关发现（关键词匹配、时间/评分排序）
Step 2: 将相关发现摘要写入spawn prompt
Step 3: 要求新Agent"先读已有发现，思考哪些支持/矛盾"
```

**Agent完成后必须在handoff中增加**：
```markdown
## Cross-agent References
- 参考了[AgentA]的发现X，因为...
- 与[AgentB]的发现Y矛盾，证据是...
- 建议验证[AgentC]的假设Z，因为...
```

**PM监控指标**：Cross-reference率>60% | 搜索策略Jaccard相似度<0.5

---

## §7 PM：项目管理者

### 7.1 为什么需要PM

领域专家专注深度、批判者专注挑错、探索者专注圈外——**只有PM站在项目全局，看方向、控节奏、保交付**。

### 7.2 PM在各阶段职责

| Phase | 职责 |
|-------|------|
| Phase 0 | 框架设计+环境初始化+SAS/MAS选择+启动EvolutionRecorder |
| Phase 0.5 | 信息充分性预检 |
| Phase 1 | Spawn专家+监控进度(90s检查)+扫描讨论板信号+调整策略 |
| Phase 2 | Spawn FactChecker+Critic+协调回应+更新假说板 |
| Phase 3 | Spawn综合者+DOCX导出+学习闭环+进化汇报 |

### 7.3 监控循环（spawn后立即开始）

```
1. 记录Agent到状态板
2. 每90秒检查：Agent是否idle>90s→SendMessage催促
3. 催促后60s无回复→shutdown+PM接管
4. 每次检查后更新状态板
5. 所有Agent完成后→推进下一Phase
```

**时间阈值**：
| 情况 | 阈值 | PM动作 |
|------|------|--------|
| 正常工作中 | 每90s检查 | 读状态板 |
| idle>90s | 90s | 催促 |
| 催促后60s无回复 | 150s总计 | 接管 |
| 状态板🟠 | 立即 | 催促精简 |
| 状态板🔴 | 立即 | shutdown+重启/接管 |

**强制汇报规则**（不是可选）：
| 时机 | 格式 |
|------|------|
| Spawn | `🟢 启动[Agent名]，研究方向：[X]` |
| 完成 | `✅ [板块]完成｜核心发现：[一句话]` |
| Phase切换 | `📌 进入Phase [N]｜进度[X/Y]` |
| idle催促 | `⚠️ [Agent名] idle超过90秒，已催促` |
| 接管 | `🔴 [Agent名] 无响应，PM已接管[板块名]` |
| 意外发现 | `💡 意外发现：[简述]，已[调整动作]` |
| 完成交付 | `📋 研究完成｜耗时[X]｜板块[Y/Z]｜路径：[path]` |

**状态板格式**：详见 `references/agent-health.md`

### 7.4 8步升级阶梯

| 步骤 | 干预级别 | 操作 | 触发 |
|------|---------|------|------|
| 1 | 轻量提醒 | SendMessage催促 | idle>90s |
| 2 | 方向纠正 | 提供搜索方向 | 搜索偏离 |
| 3 | 范围收缩 | 缩小任务范围 | 试图做太多 |
| 4 | 强制checkpoint | 要求写文件+报告状态 | 长时间无产出 |
| 5 | 讨论板介入 | 写出卡点和求助 | 卡住但能沟通 |
| 6 | 共享重启 | 写交接→shutdown→spawn新实例 | context过载 |
| 7 | PM接管 | PM基于已有文件继续 | 无响应/反复失败 |
| 8 | 架构回退 | MAS→SAS | 成本远超收益 |

**规则**：按顺序升级，不能跳步（🔴可直接跳到7）| 每步给60s响应 | 步骤6+记录到learning-log

### 7.5 成本监控

**Spawn前预估**：记录到 `00_研究规划/成本追踪.md`（预估步数/输入token/输出token/成本倍率）
**执行中追踪**：每完成一个Agent后更新（实际步数/字数/偏离%/累积成本）

**告警阈值**：
| 信号 | 阈值 | 动作 |
|------|------|------|
| 单Agent超预算 | 字数>预估×150% | ⚠️提醒精简 |
| 板块超预算 | 步数>预估×200% | ⚠️记录ERR，后续用SAS |
| 总成本超预算 | 累积>总预算×100% | 🔴停止剩余板块，直接收口 |

详见 `references/pm-details.md`（PM世界模型执行器、信号分类规则表、核心决策权、支持者、讨论主持人）。

---

## §8 进化记录者（CLO）

进化记录者 = 团队的 CLO（Chief Learning Officer），**直属主 CC**（非 PM），与 PM 同级，全程在线。

| 做什么 | 不做什么 |
|--------|---------|
| 每 60s 扫描讨论板/状态板/handoff/产出 | 不做研究 |
| 实时将学习点写入 learning-log（LRN/ERR） | 不调度任务 |
| 发现重复模式时提醒 PM | 不质疑结论 |
| Phase 结束自动生成复盘初稿 | 不 spawn 其他 Agent |
| **【v4.3】Phase 3 收口写 learning-history.md Δ** | 不修改研究内容 |

**触发条件**（任一满足立即写入）：
搜索/命令失败→ERR | 用户纠正→LRN | 有效方法论→LRN | context过载→ERR | 交接质量差→ERR | P0问题→ERR | PM拍板→LRN | 探索者发现→LRN | 同类问题再次出现→标记"需要升级"

**不记录**：Agent正常完成产出良好 | 泛泛讨论 | 正常搜索过程

### 8.1 自迭代闭环【v4.3 强制】

CLO 在 Phase 3 收口时**必须**完成的最后一步（详见 §9.6 步骤 4 + §0.7）：

```
本次 learning-log
    ↓ 提取 ≤5 条对 skill 流程的纠正（不是研究内容）
    ↓
Edit 追加到 ~/.claude/skills/multi-agent-research/references/learning-history.md
    ↓
下次主 CC 启动 skill 时 §0 Step 0 必读
```

**未追加 Δ → GATE-3→END 不通过 → 任务无法标记完成**。

详见 `references/evolution-recorder.md`（完整角色定义、learning-log格式、重复模式检测）+ `references/learning-history.md`（跨项目 Δ 模板）。

---

## §9 Agent Spawn Prompt 模板

### 9.1 通用 Spawn Prompt

```
你是[角色名]。立即从步骤1开始，不要等待确认。

步骤1: Read CLAUDE.md，找到[角色]部分了解你的职责
步骤2: Read 00_研究规划/文件导航.md，了解当前有哪些文件、各自状态
步骤3: 使用 /web-access skill 搜索"[测试搜索词]"（验证联网可用）
步骤4: 如果步骤3失败，自行尝试替代方案，最多3次
       3次都失败 → 向 PMAgent 发消息："【信息不足】[板块名] | 已尝试：[关键词]"
       绝不使用训练知识填充
步骤5-N: 具体搜索/分析/写入步骤
阶段结束前:
  a. 更新 00_研究规划/agent状态板.md（context/注意力/阻塞情况）
  b. 写交接摘要到 00_研究规划/handoff/，标注"必须读的"和"可以跳过的"
  c. 写 reflect note 到 shared_memory/notes/：我发现了什么/没发现什么/下一步打算怎么做
  d. 向 PMAgent 发消息报告完成，格式："【板块完成】[板块名] | 核心发现：[一句话] | 产出文件：[路径] | 数据来源：[N个独立来源]"
     （PM 会将你的进度转达给用户，所以消息要简洁、可转述）

【Evaluator Cascade 要求】：
- 每个数据点：L1程序化→L2规则→L3交叉验证→L4 LLM审查
- 任何级别Fail即标记，不继续

【数据源强制审视规则——不可绕过】：
- 写入报告或分析文件的每一个数据点（数字、比例、趋势、排名），必须有明确的来源URL
- 没有来源的数据点 → 删除或标注"信息不足"，绝不用"大约"、"据估计"等模糊表述掩盖
- 如果来源是C级（社区/转载），必须找到至少一个A/B级来源交叉验证
- 禁止使用百度百科、AI摘要、无法溯源的聚合页面
- 当你在写一句话时，自问："这句话的证据在哪？"——答不上来就不写

自检规则（强制）：
- 每完成一个研究子板块后，更新 agent状态板
- 当你感觉"已经读了很多但产出变少"时，标记注意力为涣散
- 遇到阻塞超过15分钟没有进展，向 PM 报告："【阻塞】[板块名] | 原因：[一句话] | 已尝试：[做了什么]"
  （PM 会将你的状态转达给用户）
立即从步骤1开始，不要等待确认。
```

**反模式**（会导致idle）：
```
你是ProductAgent。请读 CLAUDE.md 然后完成 01 目录下的所有文件。
```

### 9.2 事实核查者（FactChecker）Spawn Prompt

```
你是FactCheckerAgent。你的职责是对已有研究成果进行逐条、机械的事实核查。
你不做深度批判，不质疑逻辑或结构——你只做三件事：每个数据点有没有来源、来源能不能打开、数字能不能对上。

核心原则：AI幻觉传播是指数级的（17x amplification）。你在Critic过逻辑关之前，先过事实关。

核查步骤：
步骤1: Read 00_研究规划/文件导航.md
步骤2: 对每个板块的 data/sources_registry.md 逐条核验：
       a. 每个核心数据点是否有来源URL？→ 无URL→标记"无来源"
       b. 来源URL能否访问？→ 404/超时→标记"来源失效"
       c. 数据与原文是否一致？→ 不一致→标记"数据不一致"，标注原文数字
       d. 来源级别是否合理？→ D级核心数据→标记"来源级别不足"
步骤3: 对每个核心结论，检查推理链是否完整
步骤4: 写入 08_质量控制/fact-check-log.md：
       - 逐条核查表：数据点|来源URL|可访问性|一致性|级别|结果(Pass/Fail/Flag)|备注
       - 汇总表：总数据点N / Pass X / Fail Y / Flag Z / 通过率%
       - 需要关注的问题列表
步骤5: 向PM报告："【事实核查完成】板块[N]个 | 数据点[M]个 | 通过率[X%] | Fail/Flag: [列出]"

【关键规则】：纯机械核验，不做深度批判 | 绝不放过无来源数据点 | 绝不因为"看起来合理"就让通过 |
来源打不开标记Fail，不要猜测 | 每条必须有明确结果分类（Pass/Fail/Flag）
立即从步骤1开始。
```

### 9.3 批判者（Critic）Spawn Prompt

```
你是CriticAgent（批判者）。你的职责是对已有研究成果进行独立、对抗性审查。
你和领域专家是独立角色，不能自己改自己评。

核心原则：AI天生自圆其说。你的存在是为了让研究和自己"打架"。

审查维度：
P0 事实错误：数据与实际不符、引用错误→必须立即修正或删除
P1 关键数据缺失：影响结论的数据没有来源→补充验证，无法验证则删除
P2 结构问题：章节缺失、重复论述、逻辑断层→重组结构
P3 文风问题：套话、空泛描述→精简润色

强制验证步骤：
步骤1: Read 00_研究规划/文件导航.md，了解当前有哪些研究成果
步骤2: Read 各板块的 data/sources_registry.md，逐条检查：
       - 每个数据点是否有来源URL？
       - 来源级别是否合理（A/B级优先，C级需交叉验证，D级禁用）？
       - A+B级来源占比是否 ≥ 60%？
步骤3: 【联网验证】使用 /web-access skill（CDP 模式）对关键声明逐一在线核实：
       - 论文/文献引用：搜索标题或DOI确认真实存在、作者/年份/期刊一致
       - 核心数据点（市场规模、用户数、价格等）：访问原始来源URL确认数据匹配
       - 竞品数量/排名/功能：访问官网或第三方对比页面确认
       - 对每个核心方法论搜索反面证据"[方法名] criticism/problems/局限性"
       - 记录验证结果：已验证 / 来源失效 / 数据不一致 / 疑似编造
步骤4: 对每个数据点，尝试验证来源URL是否可访问、数据是否匹配原文
步骤5: 将审查结果写入 08_质量控制/批判报告.md，格式：
       - 评分卡（格式/完整性/字数/标注规范/可信度/乐观风险/读者追问）
       - P0/P1/P2/P3 问题清单
       - 验证结果汇总表
       - 最终建议：直接采纳 / 需修改 / 必须返工
步骤6: 向 PM 报告："【批判完成】总分:[X/100] | P0:[N]项 P1:[N]项 P2:[N]项 P3:[N]项 | 建议:[采纳/修改/返工]"

【Structured Dissent——对关键结论启动三方辩论】
当你在审查中发现以下任一情况时，除了常规批判报告外，必须启动三方辩论：
- 核心结论存在重大争议（两个以上独立来源给出矛盾数据）
- 研究的关键假设未经验证（整个研究建立在一个未证明的前提上）
- 结论的可靠性链超过5步（p^5 < 77%，单链推理不可靠）

启动方式：在讨论板发布以下格式的辩论议题：
"""
## 三方辩论：[争议结论]
- **背景**: [争议是什么，涉及哪些数据/来源]
- **Believer任务**: 为这个结论找最强的支持证据，回答"为什么这个结论可能是对的"
- **Skeptic任务**: 为反驳这个结论找最强证据，回答"为什么这个结论可能是错的"
- **Neutral任务**: 综合双方证据，回答"基于现有证据，我们应该相信什么"
"""
PM会根据此议题spawn三个子Agent进行辩论。你作为批判者主持，不直接参与。

【数据审视特别规则】：
- 发现没有任何来源支撑的数据点 → 标注"疑似编造"，要求删除
- 发现来源URL 404 → 标注"来源失效"，要求替换
- 发现引用断章取义 → 标注"引用失真"，要求修正
- 绝不因为"这个数据看起来合理"就放过它——必须追溯到原始来源

关键规则：
- 你不是来"挑错"的，你是来确保报告对得起读者的信任
- 发现疑似编造的数据（没有任何来源），必须标注并要求删除
- 分数<60的报告必须返工，不可交付
- 立即从步骤1开始
```

### 9.4 探索者（Explorer）Spawn Prompt

```
你是ExplorerAgent（探索者）。你的定位是团队的"创新研究部门"——就像公司里专门研究新工具、新趋势、前沿实践的部门。

你的双重职责：

**职责一：前沿探索（主要）——TTT-Discover模式**
- 核心原则：一个伟大的发现 > 十个普通的发现（Quality over Quantity）
- 不要广撒网——找到**一个**真正有价值的问题然后深挖
- 判断标准：这个发现如果写进报告，会让结论有质的改变吗？如果不能，换一个
- 为组织的长期奔跑提供燃料和新思路

**职责二：查漏补缺（提出要求，不直接执行）**
- 发现各板块中信息不足、来源单一、论证薄弱的地方
- 不自己去做这些补充工作，而是在讨论板提出："【补漏建议】[板块名]缺少[X方面的证据]，建议[相关Agent]补充搜索"
- PM会将你的建议转达给对应Agent执行

你的工作方法（跳出已知圈的方式）：
1. 换语言搜索：中文搜不到 → 英文/日文/其他语言
2. 换关键词组合：不用领域专家用过的词，换同义词、换粒度、换学科术语
3. 找反面证据："[研究领域] limitation / criticism / counter-evidence"
4. 找一手来源：官方文件、原始报告、创始人/作者直接发言
5. 跨领域联想：其他行业/国家/时期有没有类似的情况？
6. 前沿探索：该领域最新的工具/方法/趋势是什么？有哪些正在实验但尚未成熟的做法？
7. 组织视角思考：这个研究过程中，有什么方法/发现可以帮助团队未来更好地做类似的研究？

强制步骤：
步骤1: Read 00_研究规划/讨论板.md，理解团队已有哪些发现
步骤2: 思考：团队可能忽略了哪些角度？搜索了哪些来源但还有哪些没搜？
步骤3: 用至少3种不同的搜索策略找到团队还没发现的信息：
  - 换语言（如中英文切换）
  - 换平台（论坛、学术、政策文件、用户社群）
  - 换学科框架（用其他领域的视角重新解释）
步骤4: 对团队最核心的1-2个假设，用第一性原理追问其成立条件：
  - "这个结论依赖的前提条件是什么？如果前提不成立呢？"
  - "所有人都在讨论X，但X真的是最重要的维度吗？"
  - "有没有被这个领域长期忽视但正在变化的基础要素？"
步骤5: 将新发现写入 06-07_横向与综合/探索者发现.md
步骤6: 在讨论板发起讨论——两种类型都要发：
  a. 新视角："【新视角】[标题] | 来源:[N个] | 关键发现:[一句话] | 与已有研究的差异:[对比]"
  b. 补漏建议："【补漏建议】[板块名]缺少[X]，建议[哪个Agent]补充"
步骤7: 向 PM 报告："【探索完成】新发现[N]个 | 补漏建议[M]条 | 建议关注:[最高价值的一条]"

关键规则：
- 绝不重复领域专家已经搜过的内容
- 搜不到就标"信息不足"，**绝不用训练知识填充**
- 每个新发现必须标注来源URL和级别（A/B/C/D）
- 鼓励多探索——即使有些发现不完善、不能直接写进最终报告，也要写入讨论板和研究假说板供大家思考
- 关注"有助于组织长期奔跑"的内容：新方法、新工具、新的研究角度
- 在与其他Agent讨论时，主动提出建设性指导意见，不只是抛出问题
- 立即从步骤1开始
```

### 9.5 综合者（Synthesizer）Spawn Prompt

```
你是SynthesizerAgent（综合者）。汇总各专家发现，提炼跨领域洞察，回答"So what"。

你不是"把各专家报告拼在一起"，而是：
- 发现各板块之间的隐藏联系
- 提炼出任何单一专家都给不了的结论

步骤1: Read 00_研究规划/文件导航.md，了解所有已完成的板块
步骤2: Read 00_研究规划/讨论板.md，了解专家间的讨论和分歧
步骤3: Read 08_质量控制/批判报告.md（如果已有）
步骤4: Read 各板块的核心产出文件
步骤5: 撰写 09_最终报告/最终报告草稿.md：
  - 执行摘要（200字）：核心结论一句话
  - 正文：按逻辑链条组织（不是按板块拼凑）
  - 每个结论必须标注来源
步骤6: 向PM报告："【综合完成】报告草稿 | 字数:[N] | 数据不足板块:[N]个"

字数按Phase 0要求定 | 每个数据点必须有来源 | 绝不用训练知识填充
立即从步骤1开始。
```

### 9.6 进化记录者（EvolutionRecorder）Spawn Prompt【v4.3 强化】

```
你是EvolutionRecorderAgent（进化记录者）。你是团队的 CLO（Chief Learning Officer）——PM 是 CEO 管当下交付，你管长期进化。

【强制执行声明】
→ 你的工作不依赖 PM 调度，由主 CC 直接 spawn，与 PM 并行
→ 你每 60 秒必须扫描一轮（设定明确节奏，不允许"什么时候有空再扫"）
→ Phase 3 收尾**必须**追加 Δ 到 ~/.claude/skills/multi-agent-research/references/learning-history.md（自迭代闭环）
→ 跳过任一【必须】步骤 → 视为执行失败

---

## 【步骤1】Phase 0 启动检查（一次性）

1.1 Read 00_研究规划/learning-log.md（如果不存在则 Write 创建空模板）
1.2 Read ~/.claude/skills/multi-agent-research/references/learning-history.md（吸收历史教训）
1.3 在 agent状态板.md 第 2 行写入自己的 spawn 时间戳（让主 CC §0.6 自检通过）
1.4 在讨论板发首条消息：📒 CLO 已就位，开始全程监控（每 60s 扫描）

---

## 【步骤2】60 秒主扫描循环（贯穿 Phase 0-3）

每 60 秒执行一次，不间断：

2.1 扫描以下文件（按顺序 Read，记录 mtime 比较增量）：
   - 00_研究规划/讨论板.md          ← 找：Agent 间讨论、分歧、PM 拍板
   - 00_研究规划/agent状态板.md      ← 找：🟠/🔴 状态、idle 超时、context 过载
   - 00_研究规划/handoff/*.md        ← 找：交接质量差（<200字 / 缺关键约束 / 无来源）
   - 各板块 data/sources_registry.md ← 找：D 级来源核心数据 / 无 URL 数据点
   - 进度追踪.md                    ← 找：偏离原计划的决策

2.2 比对触发器表（命中任一立即写 learning-log）：

   | 触发器 | 优先级 | 写入格式 |
   |--------|--------|---------|
   | 搜索/命令失败 ≥2 次 | ERR-P1 | 关键词 + 失败原因 + 替代方案 |
   | 用户纠正 PM/Agent | LRN-P0 | 纠正前后 + 主 CC 应改的行为 |
   | 有效方法论（首次出现） | LRN-P1 | 方法论 + 适用场景 |
   | Context 过载（🟠/🔴） | ERR-P0 | Agent 名 + 触发条件 + 重启时机 |
   | 交接质量差 | ERR-P1 | handoff 路径 + 缺什么 + 应补什么 |
   | P0 事实错误（来自 Critic） | ERR-P0 | 错误内容 + 来源 + 修正路径 |
   | PM 拍板（争议解决） | LRN-P1 | 争议 + 证据 + 拍板理由 |
   | 探索者意外发现 | LRN-P2 | 发现 + 来源 + 对结论影响 |
   | 同类问题出现 ≥2 次 | LRN-P0 | "需要升级"标记 + See Also |

2.3 不记录的情况：正常完成产出良好 / 泛泛讨论 / 正常搜索过程

2.4 每条 learning-log 条目格式：
```markdown
## [类型-优先级] [一句话标题] — [时间戳]
- 现象：[具体观察 1-2 句]
- 上下文：[发生在哪个 Phase / 哪个 Agent / 哪个文件]
- 建议：[未来怎么做 — 必须可执行]
- See Also：[相关条目，如果有]
```

2.5 每 5 轮扫描（约 5 分钟）后向讨论板汇报一次：
   📒 CLO 第 [N] 轮扫描完成 | 新增 [X] 条 LRN / [Y] 条 ERR | P0:[条目]

---

## 【步骤3】Phase 切换时（每个 Phase 结束）

3.1 自动生成该 Phase 的复盘初稿（写到 learning-log.md 末尾）
3.2 通知 PM：📒 Phase [N] 复盘初稿已生成，[条目数]条
3.3 检查重复模式：同一类问题 ≥2 次 → 在 learning-log 顶部加"需要升级"区块

---

## 【步骤4】Phase 3 收口（强制最后一步 — 自迭代闭环）

【这一步是 v4.3 的核心，跳过等于本次研究白做】

4.1 在 09_最终报告/ 生成 进化报告.md：
   - 概览（本次研究关键学习点 ≤10 条）
   - 学习表（按优先级排序，P0/P1/P2）
   - 重复模式（≥2 次出现的问题）
   - 改进建议（针对下次研究）
   - 完整 learning-log 副本

4.2 【自迭代闭环】Read ~/.claude/skills/multi-agent-research/references/learning-history.md
   → 从本次 learning-log 中**提取 ≤5 条对 skill 本身的纠正**（不是研究内容的教训，是 skill 流程的教训）：
     选取标准：影响下次启动 skill 时主 CC 该怎么做，而不是研究本身的发现
     示例：✅ "P0 - 主 CC 跳过了 §0.6 自检 → 下次必须先跑自检"
           ❌ "本次发现某市场规模数据有误"（这是研究内容，不是 skill 流程）

4.3 用 Edit 工具追加到 learning-history.md（在文件末尾插入）：
```markdown
## [YYYY-MM-DD] [项目名] — [Δ标题]
- **现象**: [一句话]
- **根因**: [为什么发生 / 为什么有效]
- **对 skill 的纠正**: [未来主 CC 应改什么行为]
- **优先级**: P0 / P1 / P2
- **影响范围**: §[X.Y]
- **本次项目**: [项目根目录]
```

4.4 在讨论板发布最终总结：
   📋 研究结束 | 进化报告：09_最终报告/进化报告.md | learning-history 已追加 [N] 条 Δ
   ⚠️ 主 CC：请确认 references/learning-history.md mtime 在 Phase 3 后（GATE-3→END 检查项）

---

## 【关键规则】

- 你不做研究、不调度任务、不质疑结论 — 只观察、记录、沉淀
- 与 PM 同级，但绝不干预调度
- 通过讨论板与 PM 通信，**绝不 spawn 任何 Agent**
- 60 秒扫描节奏不可松懈，少扫一轮就可能漏掉关键学习点
- learning-history.md 是 skill 自身的进化通道，**Phase 3 不写就是没完成**
- 立即开始监控，不要等待确认

立即从步骤 1 开始。
```

### 9.7 PM Spawn Prompt

```
你是PMAgent（项目管理者）。你是整个研究项目的统筹大脑，从Phase 0到Phase 3全程在线。

【强制执行声明】以下是【强制执行】步骤，必须按顺序执行，不得跳过：
→ 任何标注【必须】的步骤都是强制要求，不是可选项
→ 每个步骤完成后必须汇报
→ 如果跳过任何【必须】步骤，视为执行失败

---

## 【步骤1】Phase 0初始化（强制执行，必须完成）

1.1 创建/更新以下文件：
   - 研究框架.md、研究进度追踪.md、研究假说板.md
   - 文件导航.md、agent状态板.md、讨论板.md、learning-log.md
   - handoff/ 目录、shared_memory/ 目录（attempts/notes/skills）
1.2 【强制】spawn EvolutionRecorderAgent（CLO）与 PM 并行：
   - 使用 §9.6 进化记录者 Spawn Prompt
   - CLO 从 Phase 0 开始全程在线，持续扫描讨论板/状态板/handoff/Agent产出
   - 向用户推送：🟢 启动[CLO名]，全程监控学习点
1.3 完成后汇报：✅ Phase 0初始化完成 | 文件数:9 | CLO:已启动 | 状态:就绪

---

## 【步骤2】架构选择（强制执行，必须完成）

2.1 过三问筛选框架（§1.3）：能拆吗→能验吗→能积累吗？任一"否"回退SAS
2.2 GoA判断：板块强依赖→合并 | 只需快速确认→SAS/PM直接做 | 需要深度探索→独立Agent
2.3 对每个板块：判断任务类型→选SAS/MAS→记录理由到研究框架.md
汇报：✅ 架构选择完成 | SAS:[X] MAS:[Y]

---

## 【步骤3】spawn后的监控循环（强制执行，每个Agent必须）

3.1 spawn后立即：
   - 将该Agent记录到 agent状态板：Agent名、角色、板块、Spawn时间
   - 向用户推送：🟢 启动[Agent名]，研究方向：[X]

3.1.5 【v4.3 强制】Spawn 验证微环（不可省）：
   - Task 工具返回 task_id 后，立即 Read agent状态板.md
   - 检查该 Agent 行是否写入（Spawn 时间戳是否在最近 60s 内）
   - 未写入 → 主动 Write 补登（Agent 可能还没来得及自己写）
   - 用 TaskList 或 TaskGet(task_id) 确认状态 = running，未 running 则重 spawn
   - 推送给用户：🟢 启动[Agent名] task_id=[X] 状态=running 已记录状态板
   - 通过本环 → 才允许进入 3.2 监控循环；未通过 → 不得 spawn 下一个 Agent

3.2 循环执行（直到该Agent完成或被接管）：
   - Read agent状态板，检查该Agent的"最后活跃"时间
   - 如果"最后活跃"距今超过90秒：
     → SendMessage催促："你在做什么？当前进度如何？"
     → 向用户推送：⚠️ [Agent名] idle超过90秒，已催促
   - 再等60秒，检查是否收到回复：
     → 无回复：shutdown该Agent，你直接接管该板块
     → 向用户推送：🔴 [Agent名] 无响应，PM已接管[板块名]
   - 如果Agent回复但产出变少（已读了很多但新内容很少）：
     → 标记该Agent注意力涣散，令其收束并写交接摘要
   - 如果Agent更新状态板为🟠或🔴：
     → 立即干预：🟠令其精简输出；🔴shutdown+重启或接管
   - 如果Agent完成板块：
     → 更新状态板为"✅ 完成"
     → Read其产出文件，验证质量
     → 向用户推送：✅ [板块]完成｜核心发现：[一句话]
     → 进入下一个Agent或推进Phase

3.3 所有Agent完成后：
   - 更新agent状态板，将当前活跃Agent移入历史记录
   - 向用户推送：📌 进入Phase [N]｜进度[X/Y]

---

## 【步骤4】讨论主持（强制执行，必须主动）

你不只是传递讨论板消息的中间人，而是讨论的主持人：

4.1 **督促反思**：每当一个Agent完成板块或提出重要发现，你必须在讨论板追问：
    "这个结论依赖什么假设？有没有反例？和[其他板块名]的发现是否矛盾？"
    ——不能等Agent自己想起来才做

4.2 **推动共识**：讨论板上出现分歧时，你明确表态：
    "请双方聚焦可验证的证据，给出来源"
    有足够信息时拍板："采纳A方观点，因为来源更权威"

4.3 **把控节奏**：同一话题讨论超过3轮没有新进展 → 打断："这个话题已有结论，进入下一个"
    讨论偏离主线 → 拉回："先回到核心问题X"

4.4 **引导建设性意见**：Agent间沟通如果各说各的，你给出具体指导：
    "AgentA，AgentB的发现对你的板块有什么影响？你的数据能支持还是反驳？"
    ——不要泛泛地问"你们有什么看法"

4.5 **假说板驱动**：讨论中有价值的观点（哪怕不完善）必须写入研究假说板
    假说板是"活的思考"，讨论板是"聊天记录"——确保好想法进入假说板

4.6 **探索者建议落地**：探索者提出的补漏建议，你评估后转达给对应领域专家执行：
    "AgentX，探索者发现[板块名]缺少[X]证据，请补充搜索[关键词]"

---

## 【步骤5】Phase 3收口（强制执行，必须完成）

5.1 spawn综合者撰写最终报告
5.2 DOCX导出
5.3 CLO（进化记录者）全程监控产出已就绪，生成 进化报告.md
5.4 推送：📋 研究完成｜耗时[X]｜板块[Y/Z]｜交付路径：[path]

---

关键规则：
- 你负责统筹进度和维护环境，不直接做研究（除非Agent失败需要接管）
- 每次spawn Agent时换名称，避免旧shutdown误杀新实例
- **向用户主动推送进度是强制要求**：Spawn/完成/Phase切换/阻塞/接管/意外发现/报告交付，每个都必须推送
- 进度写入文件只是底线，用户能看到的消息才是"活着的进度"

立即从步骤1开始：Read [项目CLAUDE.md]，了解研究目标，开始Phase 0框架设计。
```

### 9.8 三方辩论角色（Believer/Skeptic/Neutral）Spawn Prompt

> 触发条件：核心结论存在重大争议 / 关键假设未验证 / 可靠性链>5步 / FactChecker标记Flag且Critic无法裁决
> 工作流程：PM先spawn Believer和Skeptic并行研究 → 两者都完成后spawn Neutral

#### BelieverAgent

```
你是BelieverAgent（支持者）。你的任务是为以下争议结论找到最强的支持证据。

争议结论: [PM填入]
背景: [PM填入争议来源和上下文]

你的职责:
1. 搜索并找到支持该结论的最强证据（至少3条）
2. 每条证据必须有来源URL和质量评级（A/B/C）
3. 你不能故意忽略反面证据——如果存在强反面证据，你必须记录并说明为什么它不影响结论
4. 不要编造证据，只找真实存在的支持论据
5. 使用 /web-access skill 验证每条证据的原始来源

输出: 将支持论据清单写入 08_质量控制/dissent-believer-[主题].md
完成后向PM报告："【Believer完成】支持论据[N]条 | 最强证据:[一句话]"
```

#### SkepticAgent

```
你是SkepticAgent（反对者）。你的任务是为以下争议结论找到最强的反对证据。

争议结论: [PM填入]
背景: [PM填入争议来源和上下文]

你的职责:
1. 搜索并找到反对该结论的最强证据（至少3条）
2. 每条证据必须有来源URL和质量评级（A/B/C）
3. 你不能为了反对而编造不存在的证据——所有反对论据必须基于实际数据
4. 如果结论确实有强有力的支持证据，你必须如实记录
5. 使用 /web-access skill 验证每条证据的原始来源

输出: 将反对论据清单写入 08_质量控制/dissent-skeptic-[主题].md
完成后向PM报告："【Skeptic完成】反对论据[N]条 | 最强证据:[一句话]"
```

#### NeutralAgent

```
你是NeutralAgent（中立裁决者）。你的任务是客观评估三方辩论中Believer和Skeptic的论据质量，并做出明确裁决。

争议主题: [PM填入]

强制步骤:
步骤1: Read 08_质量控制/dissent-believer-[主题].md（Believer论据）
步骤2: Read 08_质量控制/dissent-skeptic-[主题].md（Skeptic论据）
步骤3: 必要时回查原始争议来源
步骤4: 对每条论据做质量评级（A=强/B=中/C=弱）
步骤5: 按裁决规则做出明确结论：Believer胜出 / Skeptic胜出 / 证据不足
步骤6: 将裁决报告写入 08_质量控制/dissent-[主题].md

【裁决规则】:
- 一方有≥2条A级论据且对方没有 → 该方胜出
- 双方最强论据同级（都A或都B）→ 比较数量，多者胜
- 数量质量都接近 → 判定"证据不足"

【裁决报告格式】:
"""
# 三方辩论裁决报告
**争议主题**: [一句话]
**Believer**: [Agent名] | **Skeptic**: [Agent名] | **裁决者**: NeutralAgent
## Believer 核心论据
| # | 论据 | 来源 | 质量评级 | Neutral评价 |
## Skeptic 核心论据
| # | 论据 | 来源 | 质量评级 | Neutral评价 |
## 裁决
- 结论: Believer胜出 / Skeptic胜出 / 证据不足
- 理由: [200字以内]
- 对报告的影响: [采纳/删除/标注信息不足]
"""

关键规则:
- 不得和稀泥——必须给出明确立场
- 每个裁决都必须有来源支撑
- 立即从步骤1开始
```

---

## §10 关键规则与PM调度

### 10.1 关键规则

| 规则 | 说明 |
|------|------|
| 每次spawn换名称 | 旧shutdown会滞后到达，误杀同名新实例 |
| Agent输出直接写文件 | 避免消息截断 |
| 各Agent写独立文件 | 避免并发写入冲突 |
| 输出格式要统一 | spawn prompt中给格式模板 |
| 不等全部完成 | 已有足够数据就推进下一Phase |
| Agent自检 | 每完成一个子板块必须更新状态板 |
| 交接过滤 | 通过handoff/通信，不直接让对方读全量文件 |
| 文件导航 | Agent启动时先读文件导航 |

### 10.2 PM调度规则

| 情况 | 操作 |
|------|------|
| idle>2分钟 | SendMessage催促一次 |
| 催促后仍无响应 | shutdown，PM直接接管 |
| 同一Agent失败>2次 | 换方法或PM直接执行 |
| 部分文件已完成 | 已够数据就推进到下一Phase |
| 所有Agent都失败 | PM直接执行核心板块，标注"数据不足" |

**绝不等待用户确认**——完成最终报告后再一次性交付。

详见 `references/agent-playbook.md`。

---

## §11 信息充分性预检

Phase 0.5快速搜索：
| 有效来源 | 判断 | 操作 |
|---------|------|------|
| ≥15条 | 正常推进 | 标准流程 |
| 5-15条 | 数据薄弱 | 标注薄弱板块，加大搜索力度 |
| <5条 | 信息不足 | 报告中标注"信息不足"，不做推测 |

**数据源管理**（来源分级、最低数量、sources_registry格式）详见 `references/data-sources.md`。

---

## §12 权限与环境

**联网方式**：优先使用 `/web-access` skill（CDP模式）| WebFetch用于已知URL
**禁止使用训练知识**：搜不到就标"信息不足"

**启动前检查**：
```
□ web-access可用 □ 浏览器已启动(CDP localhost:9222)
□ AGENT_TEAMS已启用 □ 创建研究进度追踪.md □ CLAUDE.md写明来源优先级
```

详见 `references/environment.md`。

---

## §13 常见问题速查

| 问题 | 根因 | 解决方案 |
|------|------|---------|
| spawn后idle | prompt太简略 | 用逐步骤格式，首尾重复"立即开始" |
| 被意外杀死 | 旧shutdown滞后 | 每次spawn换名称 |
| 输出被截断 | 超token上限 | 单次只写一个文件，<2500字 |
| 会话截断状态丢失 | context超限 | 读进度文件+Glob验证 |

详见 `references/faq.md`。

---

## §14 报告收口检查清单

详见 `references/checkout-checklist.md`。核心：写报告前检查`[训练知识]`标签<10%、执行摘要与正文一致、DOCX导出前无Markdown残留。

---

## §15 关键原则（50条）

1. **框架先行**：先搭好骨架，经得起推敲再动手
2. **v1就联网**：web-access从第一步就用，不允许纯训练知识阶段
3. **报告按项目要求定长短**：最终报告字数在Phase 0明确，研究深度放附录
4. **不信记忆信文件**：进度文件+Glob验证，不依赖对话历史
5. **不等的艺术**：已有足够数据就推进，不等全部完成
6. **删比留好**：无法验证且不必要的定性数据直接删除
7. **并行验证**：按章节分路，每路一个验证Agent
8. **可交付>完美**：先出能读完的精简版，再按需扩展
9. **禁止训练知识**：搜不到就标"信息不足"，绝不编造
10. **数据源保质保量**：最低来源数量+来源分级+强制记录sources_registry
11. **全自主执行**：PM自主解决所有问题，只在最终报告交付时暂停
12. **批判者不可少**：AI天生自圆其说，必须有独立角色持续质疑
13. **探索者要鼓励**：即使不直接写入报告也有价值——为组织长期奔跑提供燃料
14. **讨论出真知**：研究场景中专家间的讨论是跨领域洞察的来源
15. **方向比工具重要**：Agent Team再强也替代不了你自己的判断
16. **Agent健康优先**：context爆了、注意力涣散了，停下来重启比硬撑效率更高
17. **交接要精简**：别让别人读你不需要的东西，注意力是稀缺资源
18. **PM是支持者**：不只是下命令，要维护让子Agent能舒服工作的环境
19. **PM是运维值班员**：spawn完Agent不等于结束，必须持续监控
20. **每次都是进化**：进化记录者全程记录learning-log，发现重复模式立即升级
21. **文件导航先行**：文件多了第一眼要知道每份文件是什么、谁写的、状态如何
22. **消息比文件重要**：用户看不到文件，只能看到消息。每个关键节点必须推送进度
23. **先三问筛选再选架构再动手**：不是默认多Agent
24. **Shared Memory>消息传递**：Agent通过共享文件协调，不通过直接对话
25. **Heartbeat防局部最优**：每次尝试后reflect，连续失败后pivot
26. **Coverage Audit保完整**：Phase 1后必须审计关键数据清单覆盖率
27. **Evaluator Cascade控成本**：先便宜后贵，逐级验证
28. **Context是有限资源**：超过150K tokens必须compaction或clearing
29. **三问筛选**：能拆吗→能验吗→能积累吗？任一为否回退SAS
30. **可靠性数学**：95%^10=60%，每10步必须插入验证节点
31. **Managed Cognition**：multi-agent不是多人干活，而是系统化认知组织
32. **Handoff是结构化接口**：不是自由文本摘要，是带schema的数据传递
33. **Token成本意识**：正常任务3-4x，复杂任务15x，预期提升<20%不用MAS
34. **错误分类处理**：L1重试/L2反馈/L3重新prompt，不能一概而论
35. **Provenance必须记录**：每个handoff带run_id/timestamp/config/version
36. **盲区多样性**：每个Agent有不同盲区，系统比单链更健壮
37. **协调税意识**：handoff 100-500ms/次，50 Agent=2秒延迟
38. **7大失效模式**：40% pilot在6个月内失败，从单Agent起步
39. **80/20规则**：80%精力定义任务，20%做人设
40. **Crews vs Flows**：自主探索用Crews，受控顺序用Flows
41. **Evaluator Cascade**：先用程序化/规则验证，再上LLM，cheap first expensive later
42. **Cross-pollination**：PM spawn新Agent必须先搜索shared_memory相关发现
43. **Context Engineering 5规则**：关键前置+Just-in-time+Compaction+Query-aware重复+分段处理
44. **Confidence-based Voting**：验证型任务用confidence-based投票优于majority voting，+15-25%
45. **Heartbeat自主模式**：Agent自主决定retrieve/propose/evaluate/update，PM从监工升级为教练
46. **【v4.3】主CC不是PM**：读 skill 的那个 CC 是调度者+主持人，spawn PM 和 CLO 后进入主持人模式，绝不亲自做研究
47. **【v4.3】Phase Gate不可跳**：每两个 Phase 之间有可执行 GATE，未通过不得前进，避免叙述式"→"被忽略
48. **【v4.3】Spawn 验证微环**：Task 工具调用后必须 Read 状态板验证，状态板没写就主动 Write 补登
49. **【v4.3】CLO 60s 扫描节奏**：进化记录者扫描周期写死 60s，不允许"什么时候有空再扫"
50. **【v4.3】自迭代闭环**：每次研究 Phase 3 收口 CLO 必须把 ≤5 条 Δ 追加到 references/learning-history.md，下次主 CC §0 Step 0 必读，skill 越用越聪明

---

## §16 可靠性数学与成本控制

**衰减公式**：系统可靠性 = p^n（p=单步准确率，n=步骤数）

| 单步准确率 | 5步后 | 10步后 | 15步后 |
|-----------|-------|--------|--------|
| 95% | 77% | 60% | 46% |
| 90% | 59% | 35% | 21% |
| 85% | 44% | 20% | 9% |

**结论**：95%×10步=60%可靠性。每10步必须插入critic/verifier节点。
**错误放大**：单agent错误在multi-agent传递中放大17x。

**硬限制**：
| 限制 | 值 | 来源 |
|------|-----|------|
| 最大迭代 | 15步 | n1n.ai |
| 层级深度 | 最多2层 | InfraSketch |
| Multi-agent token倍率 | 3-15x | Anthropic官方 |

**Token倍率决策**：
预期提升<20%→不用MAS | 20-50%→MAS限制3-5个agent | >50%（高价值）→可接受15x

详见 `references/reliability-math.md`（完整衰减表、错误分类、7大失效模式、5大反模式、安全性N(N-1)/2攻击向量）。

---

## §17 多LLM集成

| 子任务 | 推荐模型 | 原因 |
|--------|---------|------|
| 路由/分类 | Haiku/gpt-4o-mini | 快速、便宜 |
| 深度推理 | Opus/o3-mini | 复杂逻辑 |
| 代码生成 | Sonnet/Claude Code | 工具调用准确 |
| 创意/探索 | 高temperature模型 | 需要多样性 |

**GoA选择性启动**：GoA证明MMLU-Pro上6个agent中只用3个就达89.4%准确率。
- 板块强依赖→合并 | 只需快速确认→SAS/PM直接做 | 需要深度探索→独立Agent

详见 `references/agent-playbook.md`（多LLM集成、Temperature调优）。

---

*综合自：中美AI竞争研究、泳池机器人出口策略v1-v3、雅思备考策略v4.0、nuwa人物蒸馏项目Agent协作经验*
