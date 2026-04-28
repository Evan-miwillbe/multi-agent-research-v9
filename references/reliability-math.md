# Reliability Mathematics & Cost Control

> 来源: GetMaxim + Kore.ai + n1n.ai + InfraSketch + Anthropic + 清华演讲

---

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
- SKILL.md §十五 中的可靠性预检查基于此公式

---

## 错误放大

单agent错误在multi-agent传递中放大17x（GetMaxim实测）

### 放大机制

Agent A输出错误 → Agent B基于错误输出推理 → Agent C基于B的推理做决策
→ 最终结论偏离正确方向的程度 = 原始错误 × 传播深度

### 阻断策略

1. Evaluator Cascade（AlphaEvolve）: 先便宜后贵的验证
2. Cross-check（CORAL）: 多个agent独立验证同一结论
3. Structured dissent（Conference notes）: believer/skeptic/neutral三方辩论

---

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

### 90/10 Token比例

Reddit 生产经验: ~90% tokens是输入（读来源/他人工作），仅10%是输出
→ 缓存和context reuse是成本控制的关键
→ Shared Memory中记录"已读来源"可避免重复消耗

---

## 硬限制清单

| 限制 | 值 | 理由 |
|------|-----|------|
| 最大迭代 | 15步 | 超过则human intervention |
| API超时 | 30秒 | 必须async + polling |
| 层级深度 | 2层 | 3层以上overhead > gain |
| Context上限 | 200K | Lost in the Middle |
| 单文件输出 | 2500字 | 避免截断 |
| Shared Memory并发 | atomic write | 防止冲突 |

---

## 错误分类与处理（3级）

来源: InfraSketch 生产经验

| 级别 | 类型 | 示例 | 处理方式 |
|------|------|------|---------|
| L1 | 瞬态错误 | 网络超时、API限流 | 重试（指数退避，最多3次） |
| L2 | 输入错误 | 参数格式错、数据缺失 | 反馈给模型让其修正 |
| L3 | 逻辑错误 | 推理链断裂、幻觉 | 重新prompt + 额外上下文，或human intervention |

**关键原则**: "Demo和生产agent的区别在于failure handling"

---

*生成于 2026-04-28，来源: GetMaxim + Kore.ai + n1n.ai + InfraSketch + Anthropic + 清华演讲 + Reddit*
