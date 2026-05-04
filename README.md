# Multi-Agent Deep Research Framework

多 Agent 深度研究框架 — 一个基于 Claude Code 的虚拟研究团队，自动完成从课题拆解、并行调研、交叉验证到报告交付的完整研究流程。

**v8.0** | 扁平星型架构 | 4 角色 · 4 阶段 | 420行 SKILL.md 自包含 | 17个操作钩子 | 按需加载

> v8.0：基于42次commit历史回溯 + 12篇学术论文证据 + 10轮实战验证(R12-R31)。每轮新增≤15行，全部通过完整研究流程实测。端到端集成测试89%钩子触发率(16/18)。

### v8.0-alpha.9 变更 (Round 20)
- **新增：Handoff溯源元数据头** (S3 Handoff质量红线之后)：首行必含`[角色] [board] [字数] [sources:A+B/总] [confidence:H/M/L]`
- 证据：v3.0 Provenance Schema + Codex completion routines + 清华8维度tracking简化
- 实战验证：3/3 Expert 100%产出正确格式元数据头；主CC在Gate 1.5仅读3首行即做出QR路由决策(全H→采样模式)
- **关键发现**：元数据头将Gate 1.5信息获取效率提升~5x(读首行 vs 读全文)；采样模式下仍检出3个跨板块关联+1个P2，无P0遗漏。核心价值=让主CC在不读全文的情况下做出补充/审核深度/优先级三项决策

### v8.0-alpha.8 变更 (Round 19)
- **新增：5级停滞恢复梯度** (S2 替换原3级)：90s问进度→150s给关键词→210s缩减范围→270s要求立即交付→330s接管
- 证据：v4.3 PM 8步梯度简化 + Anthropic TeammateIdle hook + 实战数据
- 实战验证：R19中Expert-正念在120s时仍在正常搜索，未误触发；5级文字描述比3级更具可操作性
- **关键发现**：新增"给搜索建议"和"要求立即交付"两级为关键改进——前者在Agent方向偏离时纠偏，后者确保即使接管也有部分产出可用

### v8.0-alpha.7 变更 (Round 18)
- **新增：评估漏斗调用逻辑** (S1 Phase 2 QR spawn前)：3档深度(采样/标准/完整)基于confidence+异议触发
- 证据：AlphaEvolve cheap→expensive评估漏斗 + Anthropic token效率指数成本
- 实战验证：漏斗正确识别1 HIGH+2 LOW board → 主CC判断contained debate → 标准+定向
- **关键发现**：纯机械信号词检测过度升级；需severity qualifier(基础性vs局部争议)

### v8.0-alpha.6 变更 (Round 17)
- **新增：结构化异议触发条件** (S1 Phase 2前，Gate 1.5之后)：3条件任一满足→QR启用deep debate
- 证据：foundations/mechanisms.md Structured Dissent + evolution.md v4.1 + 可靠性数学p^n
- 实战验证：条件#1和#3均正确触发（handoff含15个争议信号词）→ QR deep debate检出2个P0(伪平衡)
- **关键发现**：标准QR(R16)找到0 P0，deep debate QR(R17)找到2 P0。异议触发的核心价值=检出"伪平衡"（将不对称证据呈现为平等叙事）

### v8.0-alpha.5 变更 (Round 16)
- **新增：Spawn prompt结构原则** (S2 Spawn步骤 step 5)：前50字=角色+字数硬限+产出路径 / 中间=主题信息 / 末尾=重申字数+格式+handoff路径
- 证据：Liu et al. 2023 TACL "Lost in the Middle" U型曲线 + Anthropic Context Engineering
- 实战验证：前置+末尾重申约束(字数/handoff/A/B) → 100%合规(3/3)；仅放中间的约束(Heartbeat) → 0%合规(0/3)
- **关键发现**：Lost in Middle在multi-agent spawn中强烈验证。R15的Heartbeat 2/3合规→R16放入中间段落后降至0/3。启示：所有关键约束必须同时首尾出现

### v8.0-alpha.4 变更 (Round 15)
- **新增：Expert Heartbeat协议** (S2 停滞恢复之前)：Reflect(每方向完成后记录发现/未发现/下一步) + Pivot(连续2方向无新发现→换策略)
- 证据：CORAL Heartbeat(Reflect每步/Redirect连续5平) 简化为Phase 1适用
- 实战验证：2/3 Expert明确记录Reflect事件(3条/每Agent)，格式清晰可读
- 发现：Heartbeat需写入spawn prompt模板(仅SKILL.md不够)；无误触发Pivot验证正确

### v8.0-alpha.3 变更 (Round 14)
- **新增：Token经济学成本决策框架** (S0 架构决策之后)：净收益公式+三档决策表+p^5硬限
- 证据：DPI定理(Stanford) + 刘奕好净收益公式 + 节省token报告"1-3最优ROI"
- 实战验证：框架引导选择3 Agent(vs R12的4 Agent)，token成本-37%覆盖度仅降5%
- 发现：成熟主题3 Agent足够；第4个边际贡献有价值但非必需

### v8.0-alpha.2 变更 (Round 13)
- **新增：覆盖审计Gate 1.5** (S1 Phase 1→Phase 2之间)：主CC汇总handoff执行3项检查(A/B来源≥60% / 核心claim≥2源 / 子主题全覆盖)
- 证据：WideSearch "召回是瓶颈" + foundations/mechanisms.md Coverage Audit
- 实战验证：故意给板块03窄关键词→Gate 1.5正确检出3个缺失维度→触发补充Expert→覆盖度40%→95%
- 发现：Gate 1.5的"子主题全覆盖"检查最有价值，A/B来源通常不是瓶颈

### v8.0-alpha.1 变更 (Round 12)
- **新增：跨授粉注入规则** (S2 Spawn步骤 step 4)：第2个及之后Expert spawn时，读取前置Agent handoff提炼≤100字注入
- 证据：CORAL 36%跨Agent知识继承率 + Lost in Middle首尾重复原则
- 实战验证：Expert-前沿融合收到实践干预handoff后明确引用基线数据(g=0.26-0.28)并避免重复搜索
- 发现：并行batch内handoff不存在→用侦察发现替代；真正跨授粉需串行/分批

> 输入一个题目，还你一份有数据支撑、有来源可查、经过交叉验证的研究报告。

---

## v6.0 — 这一版改了什么

v6.0 是一次架构级重构，核心动机来自 4 个实际研究项目（泳池机器人出口策略、积极心理学、Token 节省研究、选品分析）中反复踩到的 P0 级问题：

| 问题 | 出现次数 | v5.x 的做法 | v6.0 的解法 |
|------|---------|-------------|-------------|
| PM 二级 spawn 失败 | 每个项目 | 主 CC → PM → 专家（二级 spawn） | 主 CC 直接 spawn 所有 agent（扁平化） |
| CLO 无法持续运行 | 3 次 | CLO 独立 agent，设计为 60s 扫描 | CLO 日志吸收入主 CC 监控循环 |
| Phase Gate 被跳过 | 4 次 | Gate 检查靠 agent 声称 | Gate 必须 Glob/Read 验证文件存在且非空 |
| QC 环节被跳过 | 3 次 | 无拦截机制 | 08\_质量控制/ 4 文件必须存在才能通过 |
| 并发 agent 触发 429 | 3 次 | 无上限 | 硬限制 3 个，超过分批 |
| SKILL.md 全量加载浪费 token | 每次 | 893 行全部加载到每个 agent | 每个 agent 只读自己的 role 文件（~120-200 行） |

### 数字对比

| 维度 | v5.5 | v6.0 | 变化 |
|------|------|------|------|
| SKILL.md | 893 行 | 213 行（v6.3 自包含） | **-76%** |
| 单个专家 agent 上下文 | 893 + ~400 行 | ~152 行 | **-88%** |
| 运行时全部文件 | ~5585 行 / 18 文件 | ~720 行 / 6 文件 | **-87%** |
| Agent 角色类型 | 9 种 | 4 类型 | **-56%** |
| Phase 阶段 | 7 个 | 4 个 | **-43%** |
| 运行时 reference 文件 | 20 个 | 2 个 | **-90%** |

### 架构变化示意

```
v5.x 层级模型（二级 spawn，不可靠）:
  主 CC → PM Agent → 领域专家 ×N / Explorer / FactChecker / Critic / Synthesizer
                   → CLO（独立 agent，无法持续运行）

v6.0 扁平星型模型（一级 spawn，可靠）:
  主 CC ─┬─ 领域专家 ×N        （roles/domain-expert.md）
         ├─ QualityReviewer     （roles/quality-reviewer.md，合并 FC+Critic）
         └─ Synthesizer          （roles/synthesizer.md）
         + 主 CC 自身承担 CLO 持续日志 + Phase 末审计
```

### 具体变更清单

- **消除 PM 中间层**：主 CC 直接 spawn 所有 agent，不再经过 PM 二级 spawn
- **CLO 功能内化**：主 CC 每次 Read agent 产出时同步记录到 learning-log.md，Phase 末回顾提炼 Delta
- **FactChecker + Critic → QualityReviewer**：三阶段执行（事实核验 → 批判审查 → P0 修复），保留三方辩论作为可选深度模式
- **Explorer → 领域专家内置探索阶段**：双层探索设计（Phase 0 主 CC 全景侦察 + 专家深挖后自动识别缺口补搜）
- **7 Phase → 4 Phase**：合并相邻阶段减少 Gate 跳过风险
- **按需加载**：每个 agent 只读自己的 role 文件，不再加载全部 SKILL.md
- **设计理论归档**：9 个理论文件移入 `docs/`，运行时不加载

---

## 架构概览

### 角色体系（v6.0）

| 角色 | 文件 | 核心职责 |
|------|------|---------|
| **主 CC** | SKILL.md（213 行，自包含） | 调度者 + CLO 日志 + Phase Gate 验证 |
| **领域专家** ×N | roles/domain-expert.md | 5 阶段执行：搜索→深挖→探索→写作→收尾 |
| **QualityReviewer** | roles/quality-reviewer.md | 3 阶段：事实核验→批判审查→P0 修复（最关键角色） |
| **Synthesizer** | roles/synthesizer.md | 7 章节结构化报告 + DOCX 导出 |

### 四阶段流程

```
Phase 0: 启动 + 侦察
  主 CC 读 learning-history → 建基础文件 → WebSearch 摸底 → 写领域概览 → 用户确认
  [Gate 0] 基础文件存在 + 领域概览非空 + 用户已确认

Phase 1: 并行研究
  主 CC 按板块 spawn 领域专家（并发 ≤3） → 监控 → coverage audit
  [Gate 1] 每板块有产出+handoff+sources_registry，A+B 来源 ≥60%，coverage ≥80%

Phase 2: 质量审查
  主 CC spawn QualityReviewer → 事实核验 → 批判审查 → P0 修复
  [Gate 2] 08_质量控制/ 4 文件存在且非空，P0 全部处理

Phase 3: 综合交付
  主 CC spawn Synthesizer → 最终报告 → DOCX → learning-history 写回 Delta
  [Gate 3] 最终报告 >2000 字，learning-history 已更新
```

### 三层验证体系

| 防线 | 谁做 | 做什么 |
|------|------|--------|
| 第一道：数据源管理 | 领域专家 | 每个数据点有 URL，A/B/C/D 分级，A+B ≥ 60% |
| 第二道：事实核查 | QualityReviewer Phase 1 | L1 程序化 → L2 规则 → L3 交叉验证 → L4 LLM（先便宜后贵） |
| 第三道：批判审查 | QualityReviewer Phase 2 | 逻辑审查、偏见检测、跨板块口径检查、P0/P1/P2 分类 |

### 自我进化机制

每次研究结束后，主 CC 从 learning-log 提取 ≤5 条**对 skill 流程的纠正**（不是研究内容），追加到 `references/learning-history.md`。下次启动时 Boot Sequence Step 0 必读，P0 条目必须吸收。

```
本次研究 → 主 CC 持续日志 → learning-log → Phase 末审计 → learning-history 追加 Δ → 下次必读
```

---

## 文件结构

```
multi-agent-research/
├── SKILL.md                           主 CC 调度器（~420 行，自包含，运行时唯一必加载）
├── roles/                             Agent 角色模板（spawn 时按需加载）
│   ├── domain-expert.md               领域专家（152 行）
│   ├── quality-reviewer.md            QualityReviewer（210 行）
│   └── synthesizer.md                 综合报告撰写者（145 行）
├── references/                        运行时引用（仅 2 个文件）
│   ├── learning-history.md            自迭代通道（累积 Delta）
│   └── academic-mode.md               学术模式（条件加载）
├── foundations/                        ★ 知识底座（永不加载，供人类阅读和未来重构）
│   ├── README.md                      索引与三层架构说明
│   ├── theory.md                      理论基础：四支柱 + 可靠性数学 + SAS/MAS + Token 经济学
│   ├── origins.md                     溯源图谱：8 个知识源头的贡献追溯
│   ├── patterns.md                    实战模式库：40 条 battle-tested 模式
│   ├── mechanisms.md                  高级机制：三方辩论 / 评估阶梯 / 记忆衰减等
│   └── evolution.md                   版本谱系：v1→v8.0 完整得失记录 + 重构规则
├── scripts/
│   └── coverage_audit.py              覆盖率审计脚本
├── docs/                              历史归档（foundations/ 的原始素材，保留作备份）
│   ├── SKILL-v5.5-backup.md           v5.5 完整备份
│   ├── changelog.md                   版本演化日志
│   └── ...                            架构理论、可靠性数学等历史文档
└── README.md
```

### 研究项目产出结构

每次研究生成的项目目录：

```
项目根/
├── 00_研究规划/              基础文件 + handoff/ + shared_memory/ + learning-log
├── 01-05_各板块/             每板块一个目录 + data/sources_registry.md
├── 08_质量控制/              fact-check-log + 批判报告 + P0 清单 + 修复日志
└── 09_最终报告/              最终报告.md + .docx
```

---

## 架构选择

不是默认多 Agent。先三问筛选：

```
任务来 → 能拆吗？        否 → SAS（单 Agent）
          ↓ 是
        能验证吗？        否 → 慎用 MAS（无验证则错误放大 17x）
          ↓ 是
        能积累吗？        否 → SAS
          ↓ 是
        有学术信号？      是 → 学术模式（MinerU + GB/T 7714）
          ↓ 否
        <50K 且唯一答案？ 是 → SAS
          ↓ 否
        MAS（3-6 Agent）
```

| 条件 | 选择 | Token 倍率 |
|------|------|-----------|
| <50K 上下文 + 唯一答案 | SAS | 1x |
| >200K + 可拆可验可积累 | MAS（3-6 agent） | 3-15x |
| 论文驱动 / GB/T 7714 | 学术模式 | 同 MAS |

---

## 适合什么

| 适合 | 不适合 |
|------|--------|
| 行业研究报告 | 简单问答（直接搜索更快） |
| 竞品分析 | 编程/写代码 |
| 市场调研 | 纯主观判断（无数据可验证） |
| 出口策略研究 | 需要保密数据（只能搜公开信息） |
| 学术文献综述 | 追求速度不追求深度 |

---

## 快速开始

### 前置要求

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) 已安装并登录
- `web-access` skill 可用（用于网络搜索和页面抓取）

### 安装

将本仓库克隆到 Claude Code skills 目录：

```bash
git clone https://github.com/Evan-miwillbe/multi-agent-research.git ~/.claude/skills/multi-agent-research
```

### 使用

在 Claude Code 中输入：

```
/multi-agent-research
```

或直接描述你的研究需求：

```
帮我研究一下 2024 年全球 AI 芯片市场格局
```

---

## 版本演化全览

| 版本 | 日期 | SKILL.md 行数 | 文件总数 | 角色数 | Phase 数 | 核心升级 |
|------|------|:------------:|:-------:|:-----:|:-------:|---------|
| **v1.0** | 2026-04 | ~200 | 1 | 3 | 3 | 基础多 Agent 研究框架、标准目录结构 |
| **v2.0** | 2026-04 | ~400 | 5 | 5 | 4 | SAS/MAS 决策 + Shared Memory + Heartbeat + Coverage Audit |
| **v3.0** | 2026-04 | ~600 | 8 | 6 | 5 | 三问筛选 + 结构化 Handoff + 可靠性数学 + FactChecker |
| **v4.0** | 2026-04 | ~1000 | 12 | 8 | 6 | 四支柱架构(Managed Cognition) + 三方辩论 + PM 世界模型 |
| **v4.2** | 2026-04 | ~1200 | 15 | 8 | 6 | Evaluator Cascade + Cross-pollination + 学术模式 |
| **v4.3** | 2026-04 | ~1382 | 15 | 8 | 7 | **紧急修复**: 主 CC 不再扮演 PM + Phase Gate + Spawn 验证微环 + CLO |
| **v5.0** | 2026-05 | ~647 | 13 | 8 | 7 | 重构精简(-53%)，保留全部已验证机制 |
| **v5.1** | 2026-05 | ~700 | 13 | 8 | 7 | Agent 安全边界(防注入) + /clear 节奏 + spawn 6 字段 |
| **v5.2** | 2026-05 | ~750 | 14 | 8 | 7 | P0 强制修复(Phase 2.5) + 共享参数表 + 数据口径统一 |
| **v5.3** | 2026-05 | ~820 | 14 | 8 | 7 | 并发 ≤5 + 二级 spawn 降级 + Phase Gate 铁律 + QC 拦截门 |
| **v5.4** | 2026-05 | ~893 | 18 | 9 | 7 | PM 领域摸底前置 + 历史 reference 恢复(8 文件) |
| **v6.0** | 2026-05 | 221 | 10 | 4 | 4 | **架构重构**: 扁平星型 + 按需加载 + 角色合并 + Phase 合并 (-80%) |
| **v6.2** | 2026-05 | 304 | 10 | 4 | 4 | edict 借鉴: 进度事件 + Pre-flight + Outbox + 三级恢复 + 上游隔离 |
| **v6.3** | 2026-05 | 213 | 6 | 4 | 4 | 精简合并: 消除 protocols/ 冗余，SKILL.md 自包含，-87% 运行时文件 |
| **v8.0** | 2026-05 | **420** | **6** | **4** | **4** | **回溯重整合**: 17个操作钩子(学术证据驱动) + R31集成测试89%触发率 |

### 演化趋势图

```
行数  v4.3                v5.4
1400 ┤    ╭─╮              ╭─╮
1200 ┤  ╭─╯ │              │ │
1000 ┤ ╭╯   │              │ │
 800 ┤ │    │    ╭─────────╯ │
 600 ┤ │    ╰───╯            │
 400 ┤╭╯                     │  v6.2
 200 ┤╯  v1                  ╰──╭─╰── v6.3
   0 ┤                                          ╭── v8.0 ← 你在这里 (420行)
     v1  v2  v3  v4  v4.3  v5  v5.4  v6  v6.3  v8.0
         理论膨胀→    紧急修复→  再膨胀→  重构→  精简→  回溯重整合
```

### 关键转折点

- **v4.0-4.2 理论膨胀期**：引入四支柱、三方辩论等理论体系，行数从 600→1200，挤掉执行细节
- **v4.3 紧急修复**：发现"团队组不起来"——主 CC 在扮演 PM 而不是 spawn PM，加入强制门禁
- **v5.0 大精简**：1382→647 行，但保留全部已验证机制
- **v5.1-5.4 再度膨胀**：实战中不断加入修复补丁，647→893 行，18 个文件
- **v6.0 架构重构**：根因分析后发现问题出在层级 spawn 和全量加载，从架构层面解决

---

## 学术基础

- **CORAL** (arXiv:2604.01658) — MIT/NUS 多 Agent 协作假说生成
- **清华 2050 大会演讲** — Managed Cognition 四支柱架构
- **Block x 红杉资本** — 公司作为有世界模型的智能体
- **Anthropic 多 Agent 工程笔记** — 8 步升级梯、错误放大 17x
- **TechAhead/GetMaxim/Kore.ai** — 可靠性数学、协调税、7 大失效模式
- **SkillReducer / RUMAD / HyMem** — Token 优化研究（48% / 80%+ / 92.6% 节省）

---

## 许可证

MIT License

---

*经 6 个实际研究项目验证（泳池机器人出口策略、积极心理学×20轮、Token 节省研究、选品分析、信任校准），42+ 次 git 提交迭代，基于 12 篇论文 + 27 产品/博客来源综合*
*v8.0: 基于历史回溯+学术证据驱动，20轮增量实验(R12-R31)重整合17个操作钩子，端到端集成测试89%触发率*
