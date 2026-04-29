# 学术模式：academic-research 协作接口

> 来源：SKILL.md §1.5（v4.2 提取）
> 核心理念：`/multi-agent-research` 是通用研究框架，`/academic-research` 是学术专项能力插件。两者不合并——MAR 保持通用性，AR 按需注入学术能力。

---

## 学术模式识别信号

PM 在 Phase 0 框架设计时，检测到以下任一信号即**激活学术模式**：

| 信号类型 | 示例 |
|---------|------|
| 用户提供本地 PDF 论文 | "我下载了XX篇论文"、"论文在XX目录" |
| 研究题目含学术关键词 | "机理研究"、"实证分析"、"文献综述"、"影响机制" |
| 用户明确要求学术格式 | "学术引用格式"、"GB/T 7714"、"参考文献" |
| 研究领域是学术细分领域 | "气候政策不确定性"、"绿色金融配置效率" |

## 学术模式目录结构

```
项目根/
├── 00_研究规划/
│   ├── 研究框架.md          ← 增加 "学术模式：已激活" 标注
│   ├── sources_registry.md  ← 使用 academic-research 的格式
├── 0X_论文结构化分析/        ← 学术模式专属板块（非学术模式不创建）
│   ├── 论文结构化分析.md    ← 每张表格/数据/回归结果的解读
│   └── paper_analyses/      ← 单篇论文的详细分析
├── 01-05_各研究板块/
│   └── data/
│       └── sources_registry.md  ← 学术来源分级（A/B/C/D）
├── 09_最终报告/
│   └── 最终报告.md          ← 学术引用格式（GB/T 7714 或 APA）
└── CLAUDE.md
```

## academic-research 能力清单

| 能力 | 对应脚本/方法 | 调用时机 |
|------|-------------|---------|
| PDF 全文提取（MinerU） | `~/.claude/skills/academic-research/scripts/fast_batch_parse.py` | Phase 0.5：已有PDF时立即提取 |
| Agent直接读 MinerU md | 三层信息区分法 + 结构化阅读顺序 | Phase 1：Agent读minerU输出的md |
| 论文结构化分析 | 按"作者想表达什么"而非"文字是什么"解读 | Phase 1：论文分析板块 |
| 参考文献格式化 | `export_bibliography.py`（GB/T 7714、APA、MLA等） | Phase 3：最终报告导出前 |
| 学术搜索 | `search_arxiv.py`、`search_semantic.py`、`search_openalex.py` | Phase 1：探索者补充搜索 |
| 批量下载 | `batch_download_scihub_nodriver.py`、`batch_download_google.py` | Phase 0.5：需要补充论文时 |

## 学术模式在各 Phase 中的操作

详见 SKILL.md §4.2 学术模式强制流程。核心：
- Phase 0：创建论文分析板块 + 启动 EvolutionRecorder
- Phase 0.5：PDF 提取（不等用户指示）
- Phase 1：Agent 直接读 MinerU md，按结构化阅读顺序分析
- Phase 2：批判者检查三层信息分类合理性
- Phase 3：学术引用格式 + 数据核验

## PDF 提取与阅读经验库

```
✅ 首选方案（提取）：MinerU Precision API
   ~/.claude/skills/academic-research/scripts/fast_batch_parse.py
   - 全篇提取，无页数截断；支持公式LaTeX、HTML表格、图片提取、OCR
   - 批量并发：3 worker（实测41篇6.4分钟，100%成功）
✅ 首选方案（阅读）：Agent 直接读 MinerU 输出的 .md 文件
   - 结构化阅读顺序：abstract+intro → 实证/回归表格 → 稳健性检验 → 异质性分析
   - 三层信息区分：论文声称的 vs 数据证明的 vs 我推断的
✅ 备选方案：PyMuPDF (fitz) + PYTHONIOENCODING=utf-8（仅当MinerU不可用时）
❌ 不可用：WSL 中 pdftoppm（缺 poppler-utils）
⚠️ 中文 PDF 可能有编码乱码；表格/图表/公式结构化信息丢失
⚠️ MinerU 限制：单文件≤200MB、≤200页；异步解析需轮询
⚠️ 降级策略：MinerU 失败立即降级 PyMuPDF，不要反复重试
```

## 非学术模式处理

如果未检测到学术模式信号：
- 不创建论文分析板块
- 不使用 academic-research 脚本
- 引用格式使用简单 URL 链接
- sources_registry 使用通用格式

**核心原则**：academic-research 是 multi-agent-research 的学术能力插件，按需调用，不改变通用框架的基础逻辑。


---

## 附录：字数失控实战数据（CPU_GreenFinance_Review 项目，2026-04-23）

> v1.0 时代的真实项目数据。为什么学术模式必须强制字数检查点——证据。

### 失控统计

| Agent | 目标字数 | 实际字数 | 超标率 | 后果 |
|-------|---------|---------|--------|------|
| CPUAgent | 1800-2200 | 6890 | **313%** | 需 EditorAgent 大量精简 |
| GreenFinanceAgent | 1800-2200 | 5200 | 236% | 初稿 22090 字→精简至 7300 字 |
| MechanismAgent | 1800-2200 | 4900 | 222% | 精简率 67%，大量工作浪费 |
| SynthesisAgent | 800-1200 | 2700 | 270% | PM 需额外 spawn EditorAgent |

### 根因（写入 spawn prompt 时务必避免）

1. Agent 写作时**没有实时字数监控**
2. 学术写作天然倾向"展开论述"，容易失控
3. Spawn Prompt 中只说"目标 1800 字"，**没有强制检查点**

### 解决方案：强制检查点

Agent Spawn Prompt 中必须加入：

```
你的目标字数是 1800 字（学术模式严格控制）。

【强制字数检查点】：
- 写到 1200 字（2/3）时：立即检查当前字数，开始收尾，不再展开新论点
- 写到 1800 字（100%）时：立即停止写作，开始自我精简
- 绝不超过 2200 字（120%）：达到此上限视为失败，需 PM 接管精简

【检查方法】：每写完一个小节后用 `wc -m <文件路径>` 检查中文字符数
【精简策略】：删重复 / 合并相似观点 / 用表格替文字 / 详细数据移到 data/
```

### PM 监控规则
- Agent 完成板块后 PM 必须检查字数
- 超过 120% 上限 → PM 立即接管精简或要求重写
- 在 learning-log 记录"字数超标"事件，触发学习闭环
