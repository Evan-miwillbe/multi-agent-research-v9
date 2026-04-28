# Production Reality: Multi-Agent Systems in the Real World

> 2026-04-28 新建：综合 TechAhead + GetMaxim + Prosus + DeepLearning.AI + Kore.ai

---

## 关键统计数据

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

## 7大失效模式

1. 协调税 — 路由/交接/冲突解决，复杂度指数增长
2. Token成本爆炸 — 冗余处理+上下文膨胀
3. 延迟级联 — 顺序叠加
4. 可靠性悖论 — 链式相乘
5. 可观测性黑洞 — 长流程无法追踪
6. 跨边界Prompt注入 — Agent互信=攻击高速公路
7. 角色混乱 — 模糊任务→范围膨胀

## 缓解策略

- **Start Simple**: 单Agent起步，确认需要后再拆分
- **State Machine**: 显式控制流 + 确定性路由
- **Atomic Tools**: 每个工具做一件事
- **Observability**: 完整对话日志 + 唯一追踪ID
- **Circuit Breakers**: 绕过失败Agent的备用路径
- **Structured Handoffs**: 带schema的数据传递，不是自由文本

---

*2026-04-28 | Sources: TechAhead, GetMaxim, Prosus, DeepLearning.AI, Kore.ai*

---

## MAS 成熟度模型（4 级 progression）

> 来源：Kore.ai 多 Agent 生产部署观察 + Anthropic 官方博客
> **核心理念**：团队不要一上来就搞 fully autonomous MAS，而是按成熟度阶梯逐步升级。

### 4 级成熟度

| 级别 | 名称 | 特征 | 适用场景 | 风险 |
|------|------|------|---------|------|
| **L1** | Single + Assist | 1 个主 Agent + 工具调用（web-access/脚本） | 简单研究、快速确认 | 最低 |
| **L2** | Coordinated | 2-3 个 Agent，PM 手动调度（人类做 PM） | 中等复杂度，2-3 个板块 | 低 |
| **L3** | Autonomous MAS | 4-6 个 Agent + 自动 PM 调度 + Shared Memory | 深度研究项目 | 中 |
| **L4** | Adaptive Swarm | N 个 Agent + 动态 spawn/shutdown + 自我进化 | 高价值开放问题 | 高 |

### 升级条件

| 从 → 到 | 必须满足的条件 |
|---------|---------------|
| L1 → L2 | 任务可拆分为 2+ 独立子任务 |
| L2 → L3 | 已有 2+ 个成功 L2 项目 + PM 有监控经验 |
| L3 → L4 | 已有 5+ 个成功 L3 项目 + learning-log 检测到重复模式 + Shared Memory 有效 |

### 降级条件

| 触发信号 | 动作 |
|---------|------|
| token 消耗 > 预期 5x | 降级到 L2（减少 agent 数） |
| 连续 2 个项目失败 | 降级到 L2，复盘失败模式 |
| 可靠性 < 50% | 降级到 L1 + SAS，插入人工审查 |

### 对我们的启示

当前 multi-agent-research skill 默认运行在 **L3（Autonomous MAS）**。但 PM 应该根据项目复杂度判断是否需要降级到 L2 或 L1：
- 简单确认型问题 → L1（直接单 Agent 搜索）
- 2-3 个板块的中等研究 → L2（PM 手动调度 2-3 个专家）
- 4+ 板块的深度研究 → L3（全自动 MAS）
- 极高价值开放问题（愿意支付 15x token） → L4（允许动态 spawn 探索者集群）
