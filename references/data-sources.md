# 数据源管理

> 来源：SKILL.md §11（v4.2 提取）
> 包含：信息充分性预检 + 来源分级 + sources_registry 格式

---

### 信息充分性预检（Phase 0.5）

在启动 Agent 集群前，先做快速搜索判断研究可行性：

| 搜索结果 | 判断 | 操作 |
|---------|------|------|
| 有效来源 ≥ 15 条 | 正常推进 | 标准流程 |
| 有效来源 5-15 条 | 数据薄弱 | 在研究框架中标注薄弱板块，Phase 1 加大搜索力度 |
| 有效来源 < 5 条 | 信息不足 | 在报告中明确标注「信息不足」，降低分析深度，不做推测 |

**注意**：即使信息不足也要完成报告，但必须诚实标注哪些板块数据不够，绝不编造。

### 数据源保质保量规则

**这是研究的生命线。Agent 有偷懒倾向——会减少搜索次数、跳过深入阅读、复用同一来源。以下规则必须严格执行。**

#### 最低来源数量（每个研究板块）

| 板块类型 | 最低独立来源数 | 说明 |
|---------|-------------|------|
| 核心数据（市场规模、融资额、用户数等） | ≥ 3 个独立来源 | 交叉验证 |
| 竞品对比 | 每个竞品 ≥ 2 个来源 | 不只看官网 |
| 趋势判断 | ≥ 2 个权威来源 | 官方报告 > 媒体报道 |
| 定性描述（用户评价、口碑等） | ≥ 2 个来源 | 真实用户声音，不要只有官方 |

#### 来源质量分级

| 级别 | 来源类型 | 示例 |
|------|---------|------|
| A 一手 | 官方文件、创始人直接发言 | SEC文件、GitHub Release、官方博客、原创报道 |
| B 权威二手 | 权威媒体原创 | 36氪、晚点LatePost、极客公园、The Information |
| C 一般二手 | 转载/聚合/社区 | 知乎、微博、Reddit（需交叉验证） |
| D 不可用 | AI生成/百科/无法溯源 | 百度百科、AI摘要（禁止使用） |

**规则**：最终报告中 A+B 级来源必须占比 ≥ 60%。

#### sources_registry.md（强制维护）

每个板块目录下的 `data/sources_registry.md` 必须实时更新：

```markdown
## [板块名] - 数据来源注册表

| 数据点 | 来源URL | 来源级别 | 获取时间 | 备注 |
|--------|---------|---------|---------|------|
| 市场规模 $500亿 | https://... | A | 2026-04-14 | 官方年报 |
| 用户数 1.2亿 | https://... | B | 2026-04-14 | 36氪原创 |
```

**Phase 2 核验时**：检查每个板块的 sources_registry，来源数量不达标的板块必须补搜后再推进。

### 来源版本追踪

| 版本 | 阶段 | 数据来源 |
|------|------|---------|
| v1.0 | 框架搭建 + 初步联网搜索 | web-access 实搜为主，标注信息不足板块 |
| v2.0 | 深度数据补充 | 更多搜索词组合、深入一手来源、补齐薄弱板块 |
| v3.0 | 全面数据核验 | 多路并行验证 + 批量修正 + 来源质量检查 |

**触发升级**：Phase 1 完成 → v1.0；深度搜索完成后 → v2.0；并行核验通过 → v3.0


---

## 附录：网页来源登记格式（原 web-sources-registry.md 合并）

## Multi-Agent Research 网页来源清单

> 2026-04-28 补建：SKILL.md声称"12篇论文+30个来源"，但从未有清单。本文档补齐。

### 已完整阅读（5篇）

| # | 来源 | URL | 类型 |
|---|------|-----|------|
| 1 | Anthropic Engineering Blog | https://www.anthropic.com/engineering/built-multi-agent-research-system | 一手工程经验 |
| 2 | Phil Schmid - Single vs Multi | https://www.philschmid.de/single-vs-multi-agents | 技术博客 |
| 3 | Towards DS - Memory Guide | https://towardsdatascience.com/a-practical-guide-to-memory-for-autonomous-llm-agents/ | 技术博客 |
| 4 | Galileo - 10 Coordination Strategies | https://galileo.ai/blog/multi-agent-coordination-strategies | 行业分析 |
| 5 | Cognition - Don't Build Multi-Agents | https://cognition.ai/blog/dont-build-multi-agents | 一手工程经验 |

### 待阅读（25篇）

#### A组：架构模式与设计（6篇）
| # | 来源 | URL |
|---|------|-----|
| 6 | Eugene Yan - LLM Patterns | https://eugeneyan.com/writing/llm-patterns/ |
| 7 | n1n.ai - Multi-Agent Architecture | https://explore.n1n.ai/blog/building-multi-agent-ai-systems-architecture-best-practices-2026-02-09 |
| 8 | dasroot.net - Multi-Agent Multi-LLM | https://dasroot.net/posts/2026/02/multi-agent-multi-llm-systems-future-ai-architecture-guide-2026/ |
| 9 | agnt.gg - Complete Guide 2026 | https://agnt.gg/articles/the-complete-guide-to-ai-agent-architectures-2026 |
| 10 | Dev.to - Multi-Agent Best Practices | https://dev.to/matt_frank_usa/building-multi-agent-ai-systems-architecture-patterns-and-best-practices-5cf |
| 11 | Medium - LLM Architectures Research Assistant | https://medium.com/infinitgraph/llm-architectures-in-action-building-a-multi-agent-research-assistant-with-langchain-and-langgraph-1627f6770101 |

#### B组：失败模式与可靠性（5篇）
| # | 来源 | URL |
|---|------|-----|
| 12 | GetMaxim AI - System Reliability | https://www.getmaxim.ai/articles/multi-agent-system-reliability-failure-patterns-root-causes-and-production-validation-strategies/ |
| 13 | TechAhead - 7 Ways Multi-Agent Fails | https://www.techaheadcorp.com/blog/ways-multi-agent-ai-fails-in-production/ |
| 14 | Medium - Why Multi-Agent Fails Production | https://medium.com/@umairamin2004/why-multi-agent-systems-fail-in-production-and-how-to-fix-them-3bedbdd4975b |
| 15 | Kore.ai - Enterprise Systems Fail | https://www.kore.ai/blog/multi-agent-systems-fault-line |
| 16 | Zilliz - Coordination Failures | https://zilliz.com/ai-faq/how-do-multiagent-systems-handle-coordination-failures |

#### C组：生产经验与研究系统（5篇）
| # | 来源 | URL |
|---|------|-----|
| 17 | KeyGroup - Research System Architecture | https://key-g.com/how-we-built-our-multi-agent-research-system-architecture-and-key-lessons |
| 18 | DeepLearning.AI - Prototype to Production | https://www.deeplearning.ai/blog/engineering-multi-agent-systems-a-path-from-prototype-to-production/ |
| 19 | SamiranaMa - Cooperative Architectures | https://samiranama.com/posts/Designing-Cooperative-Agent-Architectures-in-2025/ |
| 20 | IBM - Lessons Learned Code LLMs | https://research.ibm.com/publications/lessons-learned-a-multi-agent-framework-for-code-llms-to-learn-and-improve |
| 21 | MarkPTorres - AI Agents Production Notes | https://markptorres.com/ai_workflows/2025-11-18-ai-agents-in-production-conference-notes |

#### D组：Context与Memory架构（5篇）
| # | 来源 | URL |
|---|------|-----|
| 22 | Google Dev Blog - Context-Aware Multi-Agent | https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/ |
| 23 | Weaviate - Context Engineering | https://weaviate.io/blog/context-engineering |
| 24 | AI Plain English - Context Management | https://ai.plainenglish.io/context-management-in-ai-agents-production-patterns-for-llm-memory-tool-calling-and-e-commerce-1de6f331d3d5 |
| 25 | Dev.to - 8 Agent Memory Patterns | https://dev.to/dohkoai/8-ai-agent-memory-patterns-for-production-systems-beyond-basic-rag-5795 |
| 26 | GitHub - AI Agent Architecture Memory | https://github.com/devwithmohit/ai-agent-architecture-patterns/blob/main/02-production/memory-architectures.md |

#### E组：框架对比（4篇）
| # | 来源 | URL |
|---|------|-----|
| 27 | TrixlyAI - LangChain vs CrewAI vs AutoGen | https://www.trixlyai.com/blogs/langchain-vs-crewai-vs-autogen-which-ai-agent-framework-should-you-actually-use |
| 28 | Turing - 6 AI Agent Frameworks | https://www.turing.com/resources/ai-agent-frameworks |
| 29 | Sparkco - LangChain AutoGen CrewAI OpenClaw | https://sparkco.ai/blog/ai-agent-frameworks-compared-langchain-autogen-crewai-and-openclaw-in-2026 |
| 30 | Cordum.io - AI Frameworks Comparison | https://cordum.io/blog/ai-agent-frameworks-comparison |


---

## 标注格式标准【v5.1 新增 — 实战形式】

> 实战教训：Agent 写法不一会让 Critic/FactChecker 难以核验。强制统一格式。

### 正文标注

每个事实性论断后用 `[S1]` `[S2]` 编号引用：

```markdown
全球 AI 算力中美份额：美国占 42%，中国占 19% [S1][S2]。
NVIDIA H100 制程领先昇腾 910 约 2 代 [S3]。
```

### 文末完整清单

每个 .md 文件末尾必有"信息源"区块：

```markdown
## 信息源

[S1] Stanford HAI AI Index 2025 | Stanford HAI | 2025-04 | https://aiindex.stanford.edu/... | ⭐⭐⭐
[S2] Epoch AI Compute Trends | Epoch AI | 2025-12 | https://epoch.ai/... | ⭐⭐⭐
[S3] CSET Chip Export Control Report | CSET | 2025-09 | https://cset.georgetown.edu/... | ⭐⭐
```

### 质量评级三级

| 级别 | 类型 | 用途 |
|------|------|------|
| ⭐⭐⭐ | 一手权威：官方文件、原始论文、政府数据 | 核心数据点首选 |
| ⭐⭐ | 二手可靠：主流权威媒体、知名研究机构 | 交叉验证 |
| ⭐ | 参考性：社区/转载/二手报道 | 必须找 ⭐⭐+ 交叉验证 |

### Critic / FactChecker 核验时按 [S?] 编号查表，效率显著高于查 URL。
