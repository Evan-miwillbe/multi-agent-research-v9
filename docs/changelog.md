# multi-agent-research Skill 演化日志

## v6.0 — 扁平化 + 按需加载 + 角色合并（2026-05-02）

**核心重构**：从 ~5585 行/18 文件 → ~1091 行/10 运行时文件

架构变更：
- 消除 PM 二级 spawn → 主 CC 直接 spawn 所有 agent（扁平星型拓扑）
- CLO 60s 连续扫描 → 主 CC 监控循环内持续日志 + Phase 末审计
- 7 Phase → 4 Phase（合并相邻阶段，减少 Gate 跳过风险）
- 9 角色 → 4 类型（Domain Expert / QualityReviewer / Synthesizer + 主 CC）
- SKILL.md 全量加载（893 行）→ 按需加载 role 文件（每 agent ~120-200 行）
- 18 个 reference 文件 → 拆分为 roles/ + protocols/（运行时）+ docs/（归档）

动因（来自 4 个项目的 learning-history P0）：
- PM 二级 spawn 在 Windows 上不可靠（多次验证失败）
- CLO one-shot 执行后退出，无法持续运行
- Phase Gate 被跳过（4 次记录）、QC 被跳过（3 次记录）
- 并发 agent 上限 3-5 个（超过触发 429 限速）

## v5.5 — Reference 恢复 + 历史补全（2026-05-02）

从 v2.0-v4.2 git history 恢复 8 个 reference 文件（production-reality, structured-dissent, managed-cognition, agent-playbook, self-evolution, agent-health, reliability-math, skill-improvement-plan-v3），防止知识断层。

## v5.0-5.4 — 精简与迭代（2026-05-02）

- v5.0: 大精简 1382→~600 行，保留 v4.3 全部已验证机制
- v5.1: Agent 安全边界（防注入）、/clear 上下文清零、spawn 验证微环
- v5.2: P0 强制修复 Phase 2.5、执行模式记录、30s 心跳检查
- v5.3: 6 条强制规则（并发控制、二级 spawn 降级、进度验证）、Phase Gate 铁律、QC 拦截门
- v5.4: PM 领域摸底前置（先理解课题再划分板块）

## v4.0-4.3 — 理论体系与紧急修复

- v4.0: 四支柱架构（managed-cognition）引入
- v4.1: 三方辩论、production-reality 失效模式
- v4.2: Evaluator Cascade、Cross-pollination、完整 reference 体系
- v4.3: **紧急修复** — 主 CC 不再扮演 PM（分工明确化）、强制门禁

## v3.0 — 自迭代引入

- learning-history.md 自进化通道
- CLO（EvolutionRecorder）角色
- Phase 3 收口写回 Δ 机制

## v2.0 — 基础多 Agent 框架

- PM + 领域专家 + FactChecker + Critic + Synthesizer
- 基本 Phase 流程
- agent-playbook、agent-health 操作手册

## v1.0 — 初始版本

- 单文件 SKILL.md
- 基础研究流程
