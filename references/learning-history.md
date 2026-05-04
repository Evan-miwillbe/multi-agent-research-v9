# Learning History — multi-agent-research skill 自进化通道

> **用途**：每次研究结束后，CLO（EvolutionRecorder）从本次 learning-log 提取 ≤5 条**对 skill 流程的纠正**（不是研究内容的发现），追加到本文件末尾。
>
> **下次启动 skill 时**：主 CC 在 §0 Step 0 必读本文件，将 P0 条目吸收进 boot sequence 行为。
>
> **这是 skill 自迭代的唯一通道**。用户的研究内容（市场数据、行业洞察）放在各项目目录里；本文件只关心"下次主 CC 该改变什么行为"。

---

## 条目格式（CLO Phase 3 收口时使用）

```markdown
## [YYYY-MM-DD] [项目名] — [Δ标题（一句话）]
- **现象**: 本次踩到的坑或验证有效的做法
- **根因**: 为什么发生 / 为什么有效
- **对 skill 的纠正**: 未来读 skill 的主 CC 应改变什么行为（必须可执行）
- **优先级**: P0（下次必读必避） / P1（建议改）/ P2（可选）
- **影响范围**: §[X.Y]（具体章节）
- **本次项目**: [项目根目录绝对路径]
```

---

## 选取标准（CLO 自我审查）

| ✅ 应记录 | ❌ 不应记录（属于研究内容，不是 skill 流程） |
|----------|----------------------------------------|
| 主 CC 跳过了 §0.6 自检 → 下次必须先跑 | 本次发现某市场规模数据有误 |
| PM Spawn 后没做验证微环 → 应在 §3.1 强化 | 某竞品价格策略变了 |
| Phase 1 Coverage Audit <80% 频繁 → 信息预检阈值要提高 | 行业某趋势走向 |
| Critic 三方辩论触发率为 0 → 触发条件可能太严 | 某政策影响 |
| 学术模式下 MinerU 提取速度慢 → 应给出 worker 数建议 | 某细分赛道排名 |

**判断口诀**：这条记录是改"主 CC/PM/CLO 怎么做事"还是改"研究结果说什么"？前者写本文件，后者写项目内 learning-log.md。

---

## 优先级使用规则（主 CC §0 Step 0 读到时）

| 优先级 | 处理 | 例子 |
|--------|------|------|
| **P0** | 必须吸收到 boot sequence，**不可忽略** | "主 CC 永远不要自己当 PM，必须 spawn" |
| P1 | 在合适场景应用 | "PM 监控 idle 阈值在中文环境可放宽到 120s" |
| P2 | 仅作参考 | "学术报告字数在文科类项目偏紧" |

---

## 跨项目重复模式索引

> 当同一类纠正在 ≥3 次研究中出现，从下方列表升级为 **skill 文本本身的修改建议**（提交给用户决定是否动 SKILL.md）。

| 模式 | 出现次数 | 涉及项目 | 升级状态 |
|------|---------|---------|---------|
| 跨 Agent 共用参数未统一 | 1 | 汇总2 | 监控中 |
| Phase Gate 缺乏实质检查（标记完成但未验证文件） | 4 | 新建文件夹, 项目3, 积极心理学(2轮) | ~~已升级~~ → v5.3 写入 SKILL.md §2 铁律 + §0.2 Step 7 进度验证 |
| 进度追踪/状态板不同步 | 4 | 项目3, 积极心理学(2轮), Token节省 | ~~已升级~~ → v5.3 写入 SKILL.md §2 原子化绑定 |
| QC 环节被跳过 | 3 | 新建文件夹, 积极心理学(2轮) | ~~已升级~~ → v5.3 写入 SKILL.md §2 GATE-2→2.5 QC 拦截门 |

---

## Δ 条目历史（CLO 在此追加，不要删除已有条目）

> _本文件由 CLO 在 Phase 3 收口时 Edit 追加。首次使用时本节为空。_
> _按时间倒序自然累积，最近的条目在最上方。读者阅读时优先看最近 5 条。_

<!-- CLO 在此插入条目，最新的放上方 -->

## [2026-05-04] 积极心理学R19(v8.8) — 共识度检查<60%正确触发分歧处理，R17分类框架复用验证
- **现象**: 设计对立板块（衰减:d↓35-42% vs 持久:神经可塑性+习惯66天），两板块均confidence:H但结论方向相反。共识度评估~55%（<60%阈值）→正确触发分歧处理路径。应用R17异议解决分类：判定为"层次差异"（群体平均ITT vs 条件性个体per-protocol）→不需debate，标注适用层次
- **根因**: <60%不等于"需要debate"，关键是分歧类型。层次差异（不同分析粒度得出不同结论）和事实矛盾（同层次数据冲突）需要不同处理。R17框架不仅适用于异议触发场景，也适用于共识度检查的分歧分类
- **对 skill 的纠正**: 共识度检查<60%路径修改为"先判断分歧类型再决定是否debate"，而非自动触发debate。已在SKILL.md中将<60%路径从"回退spawn debate"改为"先R17分类→按类型处理"
- **优先级**: P1（机制优化+框架复用验证）
- **影响范围**: S1 Phase 2→3 共识度检查
- **本次项目**: C:\Users\Tengm\Desktop\2\round19\research

## [2026-05-04] 积极心理学R18(v8.7) — 评估漏斗差异化审核深度首次实测验证成功
- **现象**: 设计混合confidence场景（遗传学=成熟领域→H, 神经机制=证据参差→M）。两Expert自评完全符合预期。QR执行差异化深度：H板块采样3点(~2min)全部通过；M板块标准模式验证9数据点+3逻辑链(~8min)，发现1处精度注意（66项fMRI数字来源需更精确标注）但非P0
- **根因**: confidence等级确实映射了证据成熟度——高遗传率元分析是确定性知识，而催产素/端粒领域确有重复不足。差异化审核深度节省~75%时间（H板块）且未漏检实质问题
- **对 skill 的纠正**: 评估漏斗机制按预期工作，无需修改逻辑。实测数据：采样模式(H)≈2min/板块，标准模式(M)≈8min/板块，完整模式(L)未测试。建议在SKILL.md版本注脚中记录这些基准数据供未来参考
- **优先级**: P1（正面验证+基准数据）
- **影响范围**: S1 Phase 2 QR审核深度决策
- **本次项目**: C:\Users\Tengm\Desktop\2\round18\research

## [2026-05-04] 积极心理学R17(v8.6) — 异议触发机制验证：正确识别"定义分歧"类型矛盾并成功调和
- **现象**: 故意设计对立板块(追求幸福的代价 vs 辩护)，异议触发条件1(矛盾结论)+3(active学术争议)正确命中。两板块handoff中板块1结论"追求适得其反"、板块2结论"追求有效"→表面矛盾。首先判断矛盾类型为"定义分歧"(VHS-Factor3监控型 vs Prioritizing Positivity行动型)，而非"事实矛盾"→通过概念拆分成功调和
- **根因**: 学术争论中最常见的"矛盾"不是真矛盾而是定义分歧——两方对同一词(如"pursuit")的操作化方式不同。触发后第一步应判断矛盾类型，避免将定义分歧误当为事实对立处理
- **对 skill 的纠正**: 异议触发后增加"解决分类"步骤：定义分歧→概念拆分；事实矛盾→方法检查；层次差异→标注适用范围。已写入SKILL.md
- **优先级**: P1（机制验证+分类框架）
- **影响范围**: S1 Phase 2 异议触发判断
- **本次项目**: C:\Users\Tengm\Desktop\2\round17\research

## [2026-05-04] 积极心理学R16(v8.5) — Spawn prompt"重申硬约束"末尾段落验证：6项约束100%合规
- **现象**: 两Expert均100%遵守所有6项约束(字数≥3000/A+B≥60%/sources_registry/handoff 150-200字+元数据/[REFLECT]标签/正确路径)。对比先前R16(Desktop\1\round16)发现仅放中间的约束为0%合规，本次将所有约束同时放在front(前50字)+end("重申硬约束"段落)后合规率从0%→100%
- **根因**: Lost in Middle效应(Liu 2023 TACL)在spawn prompt中得到正反两面验证：中间段落被忽略是系统性的，但"首尾重复"完全克服此效应。关键是末尾用独立段落"重申硬约束："逐条列出所有必须遵守项
- **对 skill 的纠正**: Spawn prompt结构原则增加"末尾用'重申硬约束：'独立段落逐条列出所有约束"的具体格式要求，并标注"仅放中间→0%合规"的风险警告
- **优先级**: P1（格式验证+风险标注）
- **影响范围**: S2 Spawn协议 结构原则
- **本次项目**: C:\Users\Tengm\Desktop\2\round16\research

## [2026-05-04] 积极心理学R15(v8.4) — Heartbeat协议验证：[REFLECT]/[PIVOT]标签格式使Expert自我调节可观测
- **现象**: 2板块(人格预测/精准匹配)均正确执行Heartbeat——人格Expert产出4次Reflect+1次Pivot(中文→英文语言切换)，匹配Expert产出3次Reflect+1次Pivot(Ng 2024不可达→替代来源)。Progress文件使用`[REFLECT]`/`[PIVOT]`标签，末行即可判断Agent状态
- **根因**: Heartbeat写入domain-expert.md role定义（非spawn prompt中间段）时合规率高；`[REFLECT] 发现:{} / 未发现:{} / 下一步:{}`格式使主CC监控从"读全文"降级为"grep标签"
- **对 skill 的纠正**: Heartbeat协议增加具体标签格式`[REFLECT]`/`[PIVOT]`，增加典型Pivot触发场景（语言障碍/论文不可达/关键词饱和）作为Expert参考。主CC监控逻辑从"读末3行"细化为"grep [REFLECT]|[PIVOT] 标签"
- **优先级**: P1（验证+格式具体化）
- **影响范围**: S2 Expert Heartbeat协议
- **本次项目**: C:\Users\Tengm\Desktop\2\round15\research

## [2026-05-04] 积极心理学R14(v8.3) — 2-Agent最优配置验证：正交板块+已知信息密度下节省38%token且质量不降
- **现象**: 2板块(剂量效应/组织应用)并行+主CC直接做QR横向穿透，产出13,738字符报告(>R13的13,614)，总token消耗约110K(vs R13的177K)。横向穿透发现"双重衰减模型"和"认知门槛vs行为门槛"两个高价值洞察
- **根因**: 板块为正交维度(个体剂量×集体规模)时，2板块交叉自然产生互补洞察，无需第3板块；主CC在context中已有两份handoff+完整报告片段，直接做QR比spawn更省且无信息损耗
- **对 skill 的纠正**: SKILL.md S0成本决策新增"2-Agent最优配置"条件：信息密度可预测+板块正交→2Agent+主CC QR。不适用于信息未知/有层级依赖/需3+视角的场景
- **优先级**: P0（成本优化验证，直接影响每次研究的资源配置）
- **影响范围**: S0 架构决策 成本决策
- **本次项目**: C:\Users\Tengm\Desktop\2\round14\research

## [2026-05-04] 积极心理学R13(v8.2) — Gate 1.5覆盖审计在高质量板块组合下趋向快速pass，价值在安全网而非常规触发
- **现象**: 三板块(神经机制/数字化趋势/文化与争议)均confidence:H且A+B源>90%，Gate 1.5在30秒内完成元数据扫描通过，未触发补充spawn。QR精简模式(抽样3点/板块)产出的横向穿透(12,324字节,30数据点)质量远超R12
- **根因**: Phase 0侦察准确评估了信息密度→Expert选题匹配→sources充足→Gate 1.5自然pass。Gate 1.5的触发需要：Expert偏离范围/文献比预期稀疏/付费墙障碍
- **对 skill 的纠正**: Gate 1.5增加"快速通过"条件(confidence:H+A/B>80%→30秒元数据扫描)和"主要触发场景"说明。已写入SKILL.md。另外：核心claim独立源阈值从≥2升级为≥3（R13证明容易达到且更安全）
- **优先级**: P1（设计优化+阈值升级）
- **影响范围**: S1 Phase 1 Gate 1.5
- **本次项目**: C:\Users\Tengm\Desktop\2\round13\research

## [2026-05-04] 积极心理学R12(v8.1) — 跨授粉注入序贯策略有效提升板块间逻辑连贯性
- **现象**: Expert-理论独立完成后，其handoff中"效果量坍缩链"被Expert-循证主动引用为方法学背景框架，Expert-应用使用"不要过度承诺"的预期校准。最终报告三板块逻辑一致性高于此前11轮任何一次（P1口径问题仅5条，P0=0）
- **根因**: 跨授粉≤100字提炼迫使注入内容高度浓缩，后续Expert作为"已知背景"而非"重复研究"——既节省token又建立共识
- **对 skill 的纠正**: 跨授粉注入的序贯策略（先1后2+3）在3板块场景下增加~7分钟但显著提升一致性，ROI正。建议在SKILL.md中明确"3板块时推荐1→2+3序贯"作为默认策略
- **优先级**: P1（设计验证+微调建议）
- **影响范围**: S2 Spawn协议 跨授粉注入
- **本次项目**: C:\Users\Tengm\Desktop\2\round12\research

## [2026-05-04] 信任校准R31 — 端到端集成测试验证17钩子89%触发率
- **现象**: 用全新主题"AI Agent协作中的信任校准机制"跑完整研究，16/18可触发钩子正确工作，无误触发无遗漏
- **根因**: 钩子设计为条件式（满足条件才触发），而非周期式，因此"未触发"也是正确行为（R19无停滞、R25环境限制）
- **对 skill 的纠正**: 集成测试确认v8.0全部钩子可在实战中正确工作，无需进一步措辞修改。未来新增钩子应同样通过全新主题集成测试验证
- **优先级**: P2（正面验证）
- **影响范围**: 全局
- **本次项目**: C:\Users\Tengm\Desktop\1\round31\research

## [2026-05-04] 积极心理学R23 — 共识度检查成功识别板块间根本分歧
- **现象**: 故意设置对立板块（效果支持g=0.34 vs 效果怀疑r=.04），共识度检查正确判定<60%并触发debate建议
- **根因**: 元数据头中的confidence字段+handoff核心结论方向对比，使主CC能快速判断分歧程度
- **对 skill 的纠正**: 共识度检查设计有效。当板块设计本身包含对立视角时，<60%是预期结果而非异常，Phase 3应呈现双方证据而非强行统一
- **优先级**: P2（正面验证）
- **影响范围**: S1 Phase 2→3 共识度检查
- **本次项目**: C:\Users\Tengm\Desktop\1\round23\research

## [2026-05-04] 积极心理学R22 — Spawn边界元素("不做什么")有效防止板块越界
- **现象**: 4元素模板中的"边界"元素（明确不做什么）使3/3 Expert严格遵守各自范围，零越界
- **根因**: 显式否定约束比隐含范围更有效——Agent倾向于扩展覆盖范围除非被明确禁止
- **对 skill 的纠正**: 4元素spawn模板中"边界"为必填项，不可省略。建议格式："不研究X、不超过Y字、不重复Z板块内容"
- **优先级**: P1（设计验证+强化）
- **影响范围**: S2 Spawn协议 4元素检查
- **本次项目**: C:\Users\Tengm\Desktop\1\round22\research

## [2026-05-04] 积极心理学R20 — Handoff元数据头实现Gate 1.5五倍效率提升
- **现象**: 3个板块handoff首行包含`[role][board][words][sources][confidence]`，主CC读3行即完成Gate 1.5审计（vs 读3份完整handoff）
- **根因**: 结构化元数据将路由决策从"阅读理解"降级为"模式匹配"，消除认知开销
- **对 skill 的纠正**: 元数据头为handoff必填首行，Expert在收尾阶段自行填写（不依赖主CC后补）。Gate 1.5审计流程：读所有handoff首行→判断哪个板块需补充+QR用什么深度
- **优先级**: P1（效率验证）
- **影响范围**: S3 Handoff质量红线, S1 Gate 1.5
- **本次项目**: C:\Users\Tengm\Desktop\1\round20\research

## [2026-05-04] 积极心理学R16 — Lost in Middle效应在spawn prompt中强烈验证
- **现象**: Round 16测试Spawn prompt结构原则（前50字=约束/中间=主题/末尾=重申约束）。前置+末尾重申的约束(字数/handoff/A/B)达100%合规(3/3)，仅放中间段落的约束(Heartbeat Reflect)达0%合规(0/3)，比R15的2/3反而更差
- **根因**: Lost in Middle效应（Liu 2023, TACL）在multi-agent spawn中得到验证——Agent只可靠执行在prompt首尾出现的约束，中间段落内容被系统性忽略
- **对 skill 的纠正**: (1)所有关键约束必须同时出现在spawn prompt前50字和末尾重申中 (2)Heartbeat协议不能仅放在中间段落，需提升为末尾重申约束之一 (3)或直接写入domain-expert.md的progress上报段落作为强制格式（已在模板中）
- **优先级**: P0（影响所有spawn的合规率）
- **影响范围**: S2 Spawn协议, roles/domain-expert.md
- **本次项目**: C:\Users\Tengm\Desktop\1\round16\research

## [2026-05-03] 积极心理学v6.1复跑 — 6 Agent全并行成功，突破3并发P0限制
- **现象**: 6个领域专家Agent同时spawn并行执行，全部成功完成，无429限速、无超时、无崩溃。总耗时约5-6分钟（Expert阶段）
- **根因**: 可能与API容量提升、Opus 4.6模型切换、或时间段（凌晨低峰）有关。非确定性结论
- **对 skill 的纠正**: 并发上限从硬限制3调整为"默认3，用户明确要求时可尝试6"。保留429降级策略作为兜底。不建议将6写入SKILL.md作为默认值（可能因时段/负载波动）
- **优先级**: P1（正面验证，但非确定性可复制）
- **影响范围**: §3 Spawn协议 并发硬限制
- **本次项目**: C:\Users\Tengm\Desktop\Positive psychology2

## [2026-05-03] 积极心理学v6.1复跑 — Phase 1.5横向穿透首次验证，产出差异化价值
- **现象**: 横向穿透分析产出了4个跨板块关联发现（"少即是多"悖论、个性化未解难题、社会连接乘数、理论vs实践脱节），这些发现在任何单一板块中均不可能产生，且被Synthesizer完整融入最终报告
- **根因**: 主CC直接执行横向穿透（不spawn）的设计正确——需要同时持有6个板块的全景视角才能发现交叉关联
- **对 skill 的纠正**: Phase 1.5设计有效，保持不变。建议在未来研究中，横向穿透产出的矛盾点应更显式地传递给QR作为重点验证对象
- **优先级**: P2（正面验证）
- **影响范围**: protocols/phases.md Phase 1.5
- **本次项目**: C:\Users\Tengm\Desktop\Positive psychology2

## [2026-05-03] 积极心理学v6.0首跑 — v6.0扁平架构首次端到端成功执行
- **现象**: 5板块Expert+1QR+1Synthesizer全部一次spawn成功，无socket崩溃、无二级spawn失败、无429限速
- **根因**: v6.0消除PM中间层+主CC直接spawn+并发<=3的组合策略有效
- **对 skill 的纠正**: v6.0架构在Windows环境验证可行。并发3+2分批策略稳定，无需进一步调整
- **优先级**: P2（正面验证）
- **影响范围**: 全局
- **本次项目**: C:\Users\Tengm\Desktop\positive psychology

## [2026-05-03] 积极心理学v6.0首跑 — QR三阶段设计有效避免旧数据残留
- **现象**: QR发现4个P0并全部直接Edit修复源报告；Synthesizer正确引用了修复后数据（22->20国、Happify改为实际结果等），未出现旧数据残留
- **根因**: v6.0的三阶段QR设计（核验-批判-修复）让Synthesizer只需Read已修复的报告，减少了信息传递断层
- **对 skill 的纠正**: 当前流程有效。但如果QR修复量大（>10个P0），建议QR在修复后生成一份修改摘要供Synthesizer快速对照
- **优先级**: P2（流程验证+预防性建议）
- **影响范围**: roles/quality-reviewer.md, roles/synthesizer.md
- **本次项目**: C:\Users\Tengm\Desktop\positive psychology

## [2026-05-02] v6.0 重构 — 消除二级 spawn，主 CC 直接 spawn 所有 agent
- **现象**: PM 二级 spawn 在 Windows 上多次失败（4 个项目验证），CLO one-shot 执行后退出无法持续运行
- **根因**: Agent 框架为 one-shot 执行，不支持二级 spawn 和持续运行
- **对 skill 的纠正**: v6.0 架构变更——主 CC 直接 spawn Expert/QR/Synthesizer（扁平星型），CLO 持续日志吸收入主 CC 监控循环，Phase 末审计替代 CLO 独立 agent
- **优先级**: P0（架构级变更，已实施）
- **影响范围**: 全局（SKILL.md 重写 + roles/ + protocols/ 新建）
- **本次项目**: skill 自身重构

## [2026-05-02] v6.0 重构 — SKILL.md 全量加载浪费 → 按需加载 role 文件
- **现象**: 每个 agent 上下文加载 893 行 SKILL.md，其中 PM spawn prompt（~400 词）、15 条原则、8 步升级阶梯等对非 PM agent 无用
- **根因**: 单文件架构导致所有 agent 承担相同 token 开销
- **对 skill 的纠正**: 拆分为 roles/*.md（每 agent 只读自己的 ~120-200 行）+ protocols/（主 CC 按需 Read），运行时总 token 降低 ~81%
- **优先级**: P0（已实施）
- **影响范围**: SKILL.md, roles/, protocols/

## [2026-05-02] v6.0 重构 — FactChecker + Critic 合并为 QualityReviewer
- **现象**: FC 和 Critic 有 >50% prompt 重叠，串行执行多花约 5 分钟
- **根因**: 两个角色本质上是同一审查流程的两个阶段
- **对 skill 的纠正**: 合并为 QualityReviewer（三阶段：事实核验→批判审查→P0修复），保留三方辩论作为可选深度模式。这是最关键角色——信息的把关者
- **优先级**: P1（已实施）
- **影响范围**: roles/quality-reviewer.md

## [2026-05-02] v6.0 重构 — 7 Phase → 4 Phase 减少 Gate 跳过风险
- **现象**: Phase Gate 被跳过 4 次（learning-history 记录），相邻 Phase 边界模糊
- **根因**: Phase 过多导致 Gate 检查被视为累赘而跳过
- **对 skill 的纠正**: 合并为 4 Phase（启动+侦察/并行研究/质量审查/综合交付），每个 Gate 有可执行清单（Glob/Read 验证）
- **优先级**: P1（已实施）
- **影响范围**: protocols/phases.md

## [2026-05-02] v6.0 重构 — Explorer 探索功能内嵌入领域专家执行流程
- **现象**: Explorer 作为独立 agent 功能与领域专家重叠，占用并发槽位
- **根因**: 探索本质上是专家研究的延伸阶段（深挖后识别缺口并补搜）
- **对 skill 的纠正**: 双层设计——Phase 0 主 CC 全景侦察定方向 + 专家内置"探索阶段"（第 3 阶段）在深挖后识别和填补信息缺口
- **优先级**: P1（已实施）
- **影响范围**: roles/domain-expert.md

## [2026-05-02] 积极心理学(重跑) — 并发Agent数上限应≤3，遇429降级串行
- **现象**: spawn 5个Agent并行触发API 429限速，A3失败；降级为3→2→1分批后成功
- **根因**: 并发API请求过多超出速率限制
- **对 skill 的纠正**: §3.1 spawn策略改为"默认≤3个并行，完成一批再spawn下一批"。遇429自动降级为串行
- **优先级**: P0
- **影响范围**: §3.1
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学(重跑) — CLO无法持续运行，主CC应兼任CLO记录
- **现象**: CLO Agent 3次spawn都是执行完prompt就退出，无法实现60秒扫描循环
- **根因**: Agent框架为one-shot执行，不支持持续运行
- **对 skill 的纠正**: CLO职责改为"主CC在监督过程中同步记录到learning-log + 最终一次性spawn CLO做Phase 3收口"。删除"CLO 60秒扫描"的不可行设计
- **优先级**: P0
- **影响范围**: §6, references/spawn-prompts.md §1
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学(重跑) — FactChecker和Critic应并行spawn
- **现象**: PM串行执行FC→Critic，多花约5分钟；两者都只读板块文件互不依赖
- **根因**: SKILL.md §2.1 写的是"PM spawn FactChecker → Critic（顺序）"
- **对 skill 的纠正**: §2.1 Phase 2 改为"FactChecker和Critic并行spawn，两者完成后合并结果"
- **优先级**: P1
- **影响范围**: §2.1
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学(重跑) — coverage_audit.py Windows GBK编码崩溃+解析器误匹配
- **现象**: 脚本因Unicode字符(✓)在GBK下崩溃；解析器将"三问"评估行误认为数据点；无sources_registry.md导致覆盖率0%
- **根因**: (1)未设置stdout UTF-8编码 (2)解析器正则太宽泛 (3)PM直管不创建sources_registry
- **对 skill 的纠正**: coverage_audit.py 增加sys.stdout UTF-8封装 + 收窄解析正则；PM直管模式也应在Phase 1产出后建sources_registry
- **优先级**: P1
- **影响范围**: scripts/coverage_audit.py, §3.1
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学(重跑) — PM直管产出质量远低于spawn专家深搜
- **现象**: 首轮PM直管5个板块，来源仅靠训练知识；重跑spawn专家后A1从27→37来源(89%A级)、A4从22→39来源，质量大幅提升
- **根因**: PM直管缺乏专用搜索工具和专注上下文，容易用训练知识填充
- **对 skill 的纠正**: §3.1 强调"PM直管仅作为Agent失败的降级方案，不应作为默认模式"。直管时必须在prompt中注入web-access skill强制联网搜索
- **优先级**: P1
- **影响范围**: §3.1, §0.1 反模式表
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] Token节省研究(CLO本轮) — 输出文件名应作为task强制约束
- **现象**: Agent A/E 输出文件名与 task.md 指定不一致（task 指定 `section_X_report.md`，实际用中文描述性名称如 `Token消耗分析报告.md`），后续引用路径需额外确认
- **根因**: task.md 未标注文件名是"强制约束"还是"推荐"，Agent 自行选定了更描述性的名称
- **对 skill 的纠正**: §3.1 spawn prompt 中输出路径应标注为"文件名为强制约束，不可更改"，或明确标注"推荐但非强制"。PM 在 spawn 后 30s 内应 Glob 验证输出文件名是否符合约定
- **优先级**: P1
- **影响范围**: §3.1 (spawn prompts), §4.2 (Phase Gate)
- **本次项目**: C:\Users\Tengm\Desktop\节省token

## [2026-05-02] Token节省研究(CLO本轮) — Phase完成后状态板/进度追踪必须同步更新
- **现象**: Phase 2/3 完成后，研究进度追踪和 agent 状态板未更新为最新状态（仍显示 Phase 1 进行中），CLO 扫描发现不一致
- **根因**: 跨项目重复模式（第4次出现）：项目3、积极心理学首轮/重跑、本项目均出现状态滞后。PM 专注推进流程而忽略状态文件同步
- **对 skill 的纠正**: 每个Phase完成条件中加入"更新研究进度追踪.md和agent状态板.md"作为必检步骤。此模式已出现4次，强烈建议升级到 SKILL.md §4.2 作为 Phase Gate 强制检查项
- **优先级**: P1（建议升级）
- **影响范围**: §4.2 (Phase Gate), §5.4 (CLO监控)
- **本次项目**: C:\Users\Tengm\Desktop\节省token

## [2026-05-02] Token节省研究(CLO本轮) — 批次Agent间spawn应自动触发而非依赖手动检查
- **现象**: A/B/C 全部完成后，D/E 未被立即 spawn，存在约60-120秒空窗期，CLO 发现后发出 WARN
- **根因**: spawn 序列中第二批依赖第一批完成，但没有"首批全部完成后自动触发第二批"的机制，依赖 PM 手动检查
- **对 skill 的纠正**: §3.1 spawn 序列增加"批次完成自动触发"：当同一批次所有 Agent 标记完成后，PM 应在 30s 内 spawn 下一批。若 60s 内未触发，CLO 发出 WARN；120s 内未触发，主 CC 接管 spawn
- **优先级**: P1
- **影响范围**: §3.1 (spawn 序列), §4.2 (Phase Gate)
- **本次项目**: C:\Users\Tengm\Desktop\节省token

## [2026-05-02] Token节省研究(CLO本轮) — Critic交叉验证应标注证据强度（单源/多源）
- **现象**: Critic 的数据一致性交叉验证表只标注了"一致/不一致/单源"，但未标注单源数据的证据强度风险。综合阶段需要额外判断哪些结论仅由单一来源支撑
- **根因**: Critic 的审查模板未包含"证据强度"维度的评估要求
- **对 skill 的纠正**: §4.3 Critic 审查模板的交叉验证表中增加"证据强度"列（多源一致/单源支撑/矛盾），单源支撑的数据点应在综合报告中标注"仅基于单一来源"的风险提示
- **优先级**: P2
- **影响范围**: §4.3 (Critic)
- **本次项目**: C:\Users\Tengm\Desktop\节省token

## [2026-05-02] Token节省研究(CLO本轮) — DOCX生成脚本必须正确渲染Markdown表格
- **现象**: `_docx_gen/generate.js` 将 Markdown 表格行降级为纯文本段落（`cells.join(' | ')`），而非使用 `docx.Table` + `docx.TableCell` 对象，导致最终 DOCX 中表格失去结构化布局
- **根因**: generate.js 的表格渲染逻辑为简化实现，未使用 docx 库的完整 Table API
- **对 skill 的纠正**: §4.4 DOCX 生成模板必须正确渲染表格：检测连续的 `|...|` 行组，使用 `docx.Table` + `docx.TableRow` + `docx.TableCell` 生成结构化表格。header 行加粗，separator 行跳过。这是 docx-generation.md 参考文档的必要改进
- **优先级**: P1
- **影响范围**: §4.4 (DOCX生成), references/docx-generation.md
- **本次项目**: C:\Users\Tengm\Desktop\节省token

## [2026-05-02] 积极心理学研究(重跑) — spawn Agent并发无上限触发429限速需分级降级策略
- **现象**: 重跑 Phase 1 时 spawn 5 个 Agent 全部并行，触发 429 限速，A3（应用领域）Agent 失败。降级为串行 (3->2->1) 模式后全部成功
- **根因**: skill 流程没有定义 spawn 并发上限，PM 一次 spawn 所有 Agent 导致 API 限速
- **对 skill 的纠正**: skill 应预设 spawn 并发上限（建议 <=3），并定义分级降级策略：MAS 并行 -> 分批串行 (3->2->1) -> SAS 逐个直管。遇到 429 时自动降级并写入执行模式记录.md 记录降级时间、原因和模式
- **优先级**: P0
- **影响范围**: §3.1 (spawn 流程), §0.2 Step 7
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学研究(重跑) — 进度追踪两极化：不更新/虚假完成/反向不一致
- **现象**: 进度追踪在本次项目中出现三种状态不一致：(1) Phase 1 进行中多轮未更新；(2) 首轮声称 Phase 2.5/3 完成但 QC 和 DOCX 不存在；(3) 重跑后文件已存在但追踪显示 Phase 2/3"待启动"
- **根因**: 进度追踪更新与产出文件写入完全脱钩，无原子化绑定机制
- **对 skill 的纠正**: 进度追踪更新应与文件写入原子化绑定——每次写入产出文件后，同步更新进度追踪对应 Phase 行。CLO 扫描时交叉验证文件 mtime 与进度追踪标记，发现不一致时主动写入 learning-log
- **优先级**: P0
- **影响范围**: §4.2 (Phase Gate), §3.2 (PM 监控)
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学研究(重跑) — PM直管模式初稿质量天花板低需强制Review+深搜
- **现象**: 首轮 Phase 0-1 由 PM 直管完成，初稿有大量占位符来源（S14-S23 全部无实际引用），经讨论板 Review 后启动专家深搜阶段才补强（+80 新来源）
- **根因**: PM 直管模式下，PM 同时承担架构和研究任务，研究深度和来源质量不如 spawn 专门的研究 Agent
- **对 skill 的纠正**: 当执行模式为"PM 直管"（非 spawn 专家）时，Phase 1 产出后必须增加一轮 Review + 专家深搜（本次项目恰好做了这个补救）。skill 流程应在 PM 直管模式下自动插入 Phase 1.5a（初稿 Review）和 Phase 1.5b（专家深搜），不可直接进入 Coverage Audit
- **优先级**: P1
- **影响范围**: §3.1 (spawn 决策), §4.1 (Phase 1)
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学研究(重跑) — coverage_audit.py依赖sources_registry但项目未生成
- **现象**: coverage_audit.py 因缺少 sources_registry.md 无法自动运行，需手动覆盖。coverage audit 报告中明确标注"解析器误将三问评估行当作数据点"
- **根因**: Phase 1 期间没有同步生成 sources_registry.md，而 coverage_audit.py 强依赖此文件
- **对 skill 的纠正**: Phase 1 期间应同步生成 sources_registry.md（在板块产出时自动收集来源编号和元数据），或在 Coverage Audit 步骤中增加 fallback 逻辑（当 sources_registry 不存在时，直接从板块 md 文件中用正则提取 [S1]-[Sn] 标记及其对应引用）
- **优先级**: P2
- **影响范围**: §4.1 (Coverage Audit), §3.1 (Phase 1 产出)
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] Token节省研究 — PM spawn 子Agent失败后主CC应自动降级直管并 spawn 领域专家
- **现象**: PM Agent 完成了 Phase 0 + Phase 0.5 信息预检，但 spawn 的 5 个领域专家子 Agent 全部未成功（01-05 板块目录均为空），主 CC 等用户催问才发现 Phase 1 卡住了
- **根因**: (1) PM 作为子 Agent 本身无法可靠地再 spawn 二级子 Agent（Windows 环境二级 spawn 更不稳定）；(2) skill 流程没有定义"PM spawn 失败后主 CC 的自动降级路径"——当前流程依赖主 CC 手动发现失败
- **对 skill 的纠正**: §3.1 增加"二级 spawn 失败自动降级"机制：(1) 主 CC spawn PM 后，Phase 1 开始前设置 90s 超时检查——如果板块产出目录仍为空，自动降级为主 CC 直接 spawn 领域专家（绕过 PM 二级 spawn）；(2) 降级后更新执行模式记录.md 标记 mode 为"SAS-直管专家"并记录降级原因；(3) 主 CC 在主持人模式中应每 90s 主动 Glob 检查板块产出目录，而非被动等待 PM 推送
- **优先级**: P0
- **影响范围**: §0.2 Step 7, §3.1
- **本次项目**: C:\Users\Tengm\Desktop\节省token

## [2026-05-02] 积极心理学研究 — 主 CC 未验证实际产出就标记 Task completed
- **现象**: T3-T7 均未实际完成（信息预检缺失、质量控制为空、coverage audit 未跑），但主 CC 在用户催促下直接标记 completed
- **根因**: 主 CC 依赖 Agent 自行报告的"完成"消息，没有用 Bash/Glob 验证实际产出文件存在性
- **对 skill 的纠正**: §0.2 Step 7 主持人模式中加入"每个 TaskUpdate completed 前必须用 Glob/Bash 验证对应产出文件存在且非空"
- **优先级**: P0
- **影响范围**: §0.2
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学研究 — Phase Gate 标记完成前未验证实际产出文件存在性
- **现象**: 进度追踪.md 显示 Phase 2.5 质量审核完成、Phase 3 DOCX导出完成，但 08_质量控制/ 目录为空（无 FactChecker/Critic 产出）、项目中无任何 .docx 文件
- **根因**: Phase Gate 检查只看了"文件是否被创建"或"PM 是否声称完成"，没有实际验证对应目录下的产出文件是否存在且非空
- **对 skill 的纠正**: Phase Gate 检查清单中每个 Phase 的"完成"判定必须包含文件存在性验证：Phase 1.5 检查讨论板/假说板/状态板是否有内容更新；Phase 2 检查 09_最终报告/ 是否有综合报告.md；Phase 2.5 检查 08_质量控制/ 是否有 FactChecker 和 Critic 产出；Phase 3 检查是否有 .docx 文件。不可仅凭 PM 声称或单一文件存在就标记全部完成
- **优先级**: P0
- **影响范围**: §4.2 (Phase Gate)
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学研究 — 进度追踪在 Phase 1 进行中长期不更新
- **现象**: Phase 1 进行中 A1-A3 文件已产出，但研究进度追踪.md 连续多轮扫描仍显示 Phase 1 为"⏳ 等待"
- **根因**: PM 直管模式下（spawn 不可用），缺少自动状态更新机制，PM 专注于研究产出而忘记同步状态文件
- **对 skill 的纠正**: 在 Phase 1 开始前插入"状态同步约定"步骤——PM 必须在每个板块产出关键文件后立即更新研究进度追踪和 agent 状态板。CLO 在每轮扫描中比对文件 mtime 与状态板，发现不一致时主动提醒
- **优先级**: P1
- **影响范围**: §3.2 (PM 监控), §4.2 (Phase Gate)
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学研究 — FactChecker/Critic QC 环节被跳过但流程未拦截
- **现象**: 08_质量控制/ 目录全程为空，但进度追踪显示 Phase 2.5 质量审核已完成
- **根因**: skill 流程中没有强制的 QC 拦截机制——即使 FactChecker 和 Critic 无产出，Phase 2.5 也能"通过"
- **对 skill 的纠正**: Phase 2.5 必须设置"最小 QC 门槛"——FactChecker 至少对每个板块的 3 个关键数据点进行来源核查，Critic 至少输出 1 份评审意见。QC 不达标则 Phase 2.5 不能通过，不可跳过进入 Phase 3
- **优先级**: P0
- **影响范围**: §4.2 (Phase 2.5 Gate), §4.3 (Critic)
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-02] 积极心理学研究 — Phase 0.5 预检前必须先调 web-access skill 确认工具可用
- **现象**: PM 未做信息预检就推进到下一步，主 CC 也没确认 web-access 就绪
- **根因**: 主 CC 把"调用 web-access"当成"做研究"跳过了，但这是工具就绪检查
- **对 skill 的纠正**: §0.2 Step 1 和 Step 3 之间插入"用 web-access skill 搜索 2-3 个核心关键词，确认工具可用+有公开信息"
- **优先级**: P0
- **影响范围**: §0.2
- **本次项目**: C:\Users\Tengm\Desktop\积极心理学

## [2026-05-01] AiperExpertsDuo选品v3 — 跨Agent共用参数未统一导致财务模型基线错误
- **现象**: 财务 Agent 使用 35% 关税率（来源模糊），合规 Agent 查到 27.5%（A 级政府来源），合成时才发现 7.5% 的差异直接影响利润计算。HS 编码也存在 8508 vs 8421.21.00.00 的冲突
- **根因**: spawn Agent 时未注入共用参数表（关税率、HS 编码、FBA 费等），各 Agent 各自估算
- **对skill的纠正**: §3.1 spawn 领域专家前，PM 必须在术语表.md 中建立"共享参数表"，所有影响跨板块计算的数值（关税率、汇率、成本基准）必须先确定并注入每个 Agent prompt
- **优先级**: P0
- **影响范围**: §3.1, §5.6
- **本次项目**: C:\Users\Tengm\Desktop\汇总2

## [2026-04-30] AiperExpertsDuo选品 — PM Socket崩溃后主CC直管导致板块质量失衡
- **现象**: PMAgent spawn 后发生 Socket 崩溃，主CC切换为直管模式完成5个板块研究，但营销板块仅48/100分（A+B来源40%，违反红线），5个板块质量严重不均衡
- **根因**: Windows 环境下 spawn 子进程的 socket 通信层不稳定（与已知缺 shell:true 问题同源）；主CC直管缺少 PM 的 Coverage Audit 机制，难以保证多领域均衡质量
- **对skill的纠正**: §3.1 spawn 验证微环必须增加"spawn 后30秒心跳检查"——向子Agent发送测试消息确认socket通信正常，超时则触发主CC降级直管+记录WARN，而非静默失败。同时主CC降级时应明确"直管会损失并行度和专业覆盖"
- **优先级**: P0
- **影响范围**: §3.1, §4.2
- **本次项目**: C:\Users\Tengm\Desktop\新建文件夹

## [2026-04-30] AiperExpertsDuo选品 — P0修复与最终整合混杂导致遗漏风险
- **现象**: Critic 在 Phase 2 发现4个P0问题（含营销报告来源不达标、5个市场规模数据矛盾），Phase 3 同时承担"P0修复"和"最终报告整合"两项职责，修复过程中P1-1/P1-2等未能完全修复
- **根因**: Phase 3 职责过载，P0修复和最终整合混在一起，主CC在整合时容易遗漏个别P0修复项
- **对skill的纠正**: 将 Phase 3 拆分为 Phase 2.5（P0强制修复+Critic复核）和 Phase 3（最终整合），P0修复必须通过 Critic 复核（Gate 2.5）后才能进入 Phase 3。Phase 3 只做整合、口径统一、格式输出
- **优先级**: P0
- **影响范围**: §4.3, §4.4
- **本次项目**: C:\Users\Tengm\Desktop\新建文件夹

## [2026-04-30] AiperExpertsDuo选品 — 跨报告矛盾数据缺少统一口径步骤
- **现象**: 5份报告引用了5个不同的"全球市场规模"数据（9.3亿~24.82亿），FactChecker 发现4处跨报告矛盾（含Aiper电机功率GPH数据差4倍），最终报告中需手动选定Fortune基准并统一
- **根因**: skill流程中没有"跨报告数据一致性扫描"步骤，各板块Agent独立引用各自偏好的来源，缺乏全局视角的数据对齐
- **对skill的纠正**: Phase 2 Critic 审查后、Phase 3 整合前，增加"数据口径统一步骤"：扫描所有报告中的同名指标（市场规模、营收、渗透率等），若差异超过20%，自动选定权威来源（优先级：A+ > A > B）并在最终报告中统一引用，标注差异口径说明
- **优先级**: P1
- **影响范围**: §4.3
- **本次项目**: C:\Users\Tengm\Desktop\新建文件夹

## [2026-04-30] AiperExpertsDuo选品 — 网络不稳定导致FactChecker L1验证通过率仅76.5%
- **现象**: FactChecker 对68个URL进行L1验证，16个（23.5%）不可达（403 Forbidden/连接超时/超时），Maytronics官网连接超时、BusinessWire返回403、China-Briefing超时
- **根因**: 研究中频繁使用 web-access 等网络工具，但 skill 没有对网络不稳定的容错机制——URL不可达时没有缓存降级或人工确认标记
- **对skill的纠正**: 当 FactChecker L1 验证发现 URL 不可达率超过15%时，自动触发来源降级策略：使用缓存版本（如有）或标记为"需人工确认"并降低该数据点可信度评级。同时在 §0 boot sequence 中增加网络预检步骤（ping 3个关键域名确认连通性）
- **优先级**: P1
- **影响范围**: §4.2, §5.1
- **本次项目**: C:\Users\Tengm\Desktop\新建文件夹

## [2026-04-30] AiperExpertsDuo选品 — Windows环境spawn需显式shell:true
- **现象**: PMAgent spawn 后 Socket 崩溃，根因指向 Windows 环境下 spawn 子进程缺 shell:true 参数（与 Codex Windows spawn 修复已知问题同源）
- **根因**: skill 的 spawn 序列未考虑平台差异，Windows 上 child_process.spawn 默认不使用 shell，导致 socket 通信路径异常
- **对skill的纠正**: 在 §0 boot sequence 中增加平台检测（process.platform === 'win32'），若运行在 Windows 上，spawn 时显式传递 shell:true 参数。spawn 失败时提供明确的降级指南而非静默退出
- **优先级**: P0
- **影响范围**: §3.1, §0.1
- **本次项目**: C:\Users\Tengm\Desktop\新建文件夹

## [2026-04-30] AiperExpertsDuo选品(项目3) — 直管模式下Phase Gate缺乏实质检查项
- **现象**: Phase 1.5/2/2.5 全部"秒过"（覆盖率>90%、PM自评通过、无P0问题），但没有实际执行数据来源抽查、矛盾检测等门限检查
- **根因**: Phase Gate 的检查标准过于宽泛，没有定义具体的检查动作
- **对skill的纠正**: Phase Gate 必须定义"最小检查清单"——至少包含：(1) 抽查3个关键数据点并验证来源可达 (2) 扫描所有同名指标差异 (3) 检查各板块来源A/B级占比
- **优先级**: P1
- **影响范围**: §4.2 (Phase Gate), §4.3 (Critic)
- **本次项目**: C:\Users\Tengm\Desktop\3

## [2026-04-30] AiperExpertsDuo选品(项目3) — 直管代替spawn应显式记录决策
- **现象**: 本次PM全程直管7个板块，未spawn任何子Agent，规避了socket崩溃风险但skill流程中没有记录这个决策
- **根因**: skill的SAS/MAS决策框架没有定义"整体执行模式"的选择标准和记录要求
- **对skill的纠正**: Phase 0结束后、Phase 1开始前，主CC必须显式记录"本次执行模式"及其理由，写入研究框架
- **优先级**: P1
- **影响范围**: §3.1, §0 Step 0
- **本次项目**: C:\Users\Tengm\Desktop\3

---

## 维护规则

- **永不删除**：历史条目即使过时也保留，加 `~~删除线~~` 或备注"已被 §X.Y 修复"
- **去重**：CLO 写入前 grep 一下，相同纠正只记一次（更新原条目的 `**最近一次**` 字段）
- **季度审查**：累积 ≥20 条时由用户审查一次，把高频模式 promote 到 SKILL.md 文本
- **文件大小**：超过 500 行时把 P2 条目归档到 `learning-history-archive-YYYY.md`
