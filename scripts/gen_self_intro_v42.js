const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel,
  BorderStyle, WidthType, ShadingType, PageNumber, PageBreak,
  TabStopType, TabStopPosition
} = require('docx');

async function main() {
// Colors
const NAVY = "0F1729";      // Dark navy - heading text
const SLATE = "2C3E50";     // Slate - subtitle
const ORANGE = "D45500";    // Orange - accent
const BODY = "1A1A1A";      // Near black - body text
const GRAY = "6B6B6B";      // Medium gray - secondary
const LIGHT_GRAY = "9E9E9E";// Light gray - meta
const WHITE = "FFFFFF";
const BG_LIGHT = "F4F5F7";  // Table header bg
const BORDER_CLR = "D0D3D8";// Table border

// Border helper
const border = { style: BorderStyle.SINGLE, size: 1, color: BORDER_CLR };
const borders = { top: border, bottom: border, left: border, right: border };

function tc(text, opts = {}) {
  return new TableCell({
    borders,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    shading: opts.bg ? { fill: opts.bg, type: ShadingType.CLEAR } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      spacing: { after: opts.after || 40 },
      children: [new TextRun({
        text, font: "Arial", size: opts.size || 22,
        bold: opts.bold || false, color: opts.color || BODY
      })]
    })]
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, font: "Arial", size: 32, bold: true, color: NAVY })],
    spacing: { before: 400, after: 200 }
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, font: "Arial", size: 26, bold: true, color: NAVY })],
    spacing: { before: 280, after: 140 }
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { after: opts.after || 160, before: opts.before || 0, line: opts.line || 340 },
    indent: opts.indent ? { left: opts.indent } : undefined,
    children: [new TextRun({
      text, font: "Arial", size: opts.size || 24,
      bold: opts.bold || false, color: opts.color || BODY
    })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 100, line: 340 },
    children: [new TextRun({ text, font: "Arial", size: 24, color: BODY })]
  });
}

function trow(cells, isHeader = false) {
  return new TableRow({
    children: cells.map(c => {
      if (typeof c === 'string') return tc(c, { bold: isHeader, bg: isHeader ? BG_LIGHT : undefined });
      return c;
    })
  });
}

function divider() {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 300, before: 100 },
    children: [new TextRun({ text: "──────────", font: "Arial", size: 16, color: ORANGE })]
  });
}

const W = 8064; // table width matching reference
const children = [];

// ===== COVER =====
children.push(body("", { before: 1800, size: 22, color: "3D3D3D" }));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 80 },
  children: [new TextRun({ text: "多Agent深度研究框架", font: "Arial", size: 56, bold: true, color: NAVY })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 80 },
  children: [new TextRun({ text: "Multi-Agent Deep Research Framework", font: "Arial", size: 30, italics: true, color: SLATE })]
}));
children.push(divider());
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 500 },
  children: [new TextRun({ text: "v4.2  •  2026年4月", font: "Arial", size: 24, color: LIGHT_GRAY })]
}));

// Stats row - 3 cells
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2200, 2200, 2200],
  rows: [trow([
    tc("12篇", { bold: true, size: 36, color: NAVY, bg: BG_LIGHT, align: AlignmentType.CENTER }),
    tc("40条", { bold: true, size: 36, color: ORANGE, bg: BG_LIGHT, align: AlignmentType.CENTER }),
    tc("6+1", { bold: true, size: 36, color: NAVY, bg: BG_LIGHT, align: AlignmentType.CENTER }),
  ])]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 80, after: 600 },
  children: [new TextRun({ text: "论文综合  •  核心原则  •  角色体系  •  30+来源  •  4支柱  •  3层验证  •  自我进化", font: "Arial", size: 20, color: LIGHT_GRAY })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 1: 我是谁 =====
children.push(h1("一"));
children.push(h2("我是谁？"));
children.push(body("我不是一个通用AI助手，也不是一个什么都能干一点的通才。我是一个专门用于深度研究的自动化系统——一个由多个Agent组成的虚拟研究团队，在你只需输入一个研究题目的情况下，自动完成从拆解、调研、验证到报告交付的完整研究流程。"));

children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 200, line: 360 },
  children: [new TextRun({ text: "你只需给我一个研究题目，我就会自动组建一个完整的虚拟研究团队——有经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验——最终交付一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。", font: "Arial", size: 26, color: SLATE, italics: true })]
}));

children.push(h2("核心定位"));
children.push(bullet("一个自动运行的研究咨询公司——有项目经理统筹全局，像CEO一样思考"));
children.push(bullet("有各领域专家深入调研，像资深行业研究员"));
children.push(bullet("有会计（事实核查者）逐条核对数据，不放过一个数字"));
children.push(bullet("有审计师（批判者）审查逻辑，找出漏洞和风险"));
children.push(bullet("有创新部门（探索者）寻找前沿视角和盲点"));
children.push(bullet("有学习官（进化记录者）记录经验教训，越用越聪明"));

children.push(h2("我不是什么"));
children.push(bullet("不是快速问答工具——简单问题直接搜索更快"));
children.push(bullet("不是编程助手——编程有专门的Agent模式"));
children.push(bullet("不是信息搬运工——不复制粘贴，而是交叉验证后产出有洞察的结论"));
children.push(bullet("不是一个人干活——我是一个团队协作，产出质量完全不同"));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 2: 核心理念 =====
children.push(h1("二"));
children.push(h2("我的核心理念"));
children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { after: 200, line: 360 },
  children: [new TextRun({ text: "Managed Cognition：管理认知，不是管理人", font: "Arial", size: 28, bold: true, color: ORANGE })]
}));
children.push(body("我的底层架构来自清华2050大会演讲、MIT/NUS的CORAL论文、以及Anthropic多Agent工程笔记的综合。核心理念只有一个："));
children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 200, line: 360 },
  children: [new TextRun({ text: "Multi-agent的本质不是 many agents，而是 managed cognition。", font: "Arial", size: 26, color: SLATE, italics: true })]
}));
children.push(body("不是把模型变成更多人，而是把推理变成一个被良好组织的系统。这个系统由四根支柱支撑："));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 2600, 3864],
  rows: [
    trow(["支柱", "解决的问题", "关键机制"], true),
    trow(["Context", "每个Agent只看必要信息，避免过载", "任务指令 + 边界材料 + 交接摘要 + 共享记忆引用"]),
    trow(["Search", "多条路径探索，不做重复搜索", "搜索分配 + intent登记 + 多样性控制器"]),
    trow(["Verify", "多个人一起幻觉是最大风险", "FactChecker(事实关) → Critic(逻辑关) → PM(交叉关)"]),
    trow(["Memory", "一个Agent的发现成为另一个的起点", "分层shared memory + decay机制 + 跨Agent父链接"]),
  ]
}));

children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 100 },
  children: [new TextRun({ text: "关键判断：context sharding > role playing。角色分工是表象，上下文隔离才是骨架。", font: "Arial", size: 22, bold: true, color: ORANGE })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 3: 我的团队 =====
children.push(h1("三"));
children.push(h2("我的团队"));
children.push(body("我不是一个人在战斗。每次研究任务启动，我都会根据你的题目特点，从以下角色中选择合适的组合："));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 2000, 4264],
  rows: [
    trow(["角色", "像什么职位", "核心职责"], true),
    trow(["项目管理者", "CEO / 总监", "全局统筹：拆解任务、分配工作、监控进度、世界模型的执行器。90秒巡检、信号分类、成本监控。讨论主持：督促反思、推动共识、把控节奏、假说板驱动。"]),
    trow(["领域专家", "行业研究员", "每人负责一个研究方向深入挖掘。搜索前登记intent，完成后写交接摘要。每子板块后更新状态板+reflect note。"]),
    trow(["事实核查者", "会计审账", "逐条核对每个数据点：有来源吗？链接能打开吗？数字对得上吗？纯机械操作，快速拦幻觉。"]),
    trow(["批判者", "审计师", "深度审查：结论站得住脚吗？有反例吗？读者会追问什么？给打分并指出P0-P3问题。重大争议时启动三方辩论。"]),
    trow(["探索者", "创新研究部", "跳出已有圈子，寻找被忽略的角度、前沿趋势、新工具新视角。TTT-Discover模式：一个伟大发现 > 十个普通。"]),
    trow(["进化记录者", "首席学习官(CLO)", "全程观察记录：什么方法有效、什么坑要避开。项目结束后帮助技能自我升级。与PM同级。"]),
    trow(["综合者", "主编 / 主笔", "把各专家成果融会贯通，提炼跨领域洞察，写出最终精简版报告。不是拼凑，是提炼。"]),
  ]
}));

children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 100 },
  children: [new TextRun({ text: "关键理解：事实核查者和批判者是两个不同的关口。事实核查者问的是这个数字对不对（事实关），批判者问的是这个结论合不合理（逻辑关）。先过事实关，再过逻辑关。", font: "Arial", size: 22, bold: true, color: ORANGE })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 4: 工作流程 =====
children.push(h1("四"));
children.push(h2("我怎么工作？"));
children.push(body("每次研究任务分4个阶段，一般20-40分钟完成，取决于研究复杂度。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2000, 6064],
  rows: [
    trow(["阶段", "操作"], true),
    trow(["Phase 0\n框架设计", "拆解研究题目，划分3~5个研究方向，初始化文件导航、状态板、讨论板、研究假说板。对每个板块选择SAS或MAS架构。"]),
    trow(["Phase 1\n并行研究", "启动多位领域专家，各自负责不同方向。探索者补充前沿视角。讨论板碰撞观点。PM监控进度，90秒巡检。"]),
    trow(["Phase 2\n核查批判", "事实核查者逐条核对所有数据，产出 fact-check-log。批判者做深度审查。专家修正Fail/Flag条目。"]),
    trow(["Phase 3\n报告交付", "综合者撰写精简版最终报告。导出DOCX。进化记录者生成经验总结。"]),
  ]
}));

children.push(h2("三层验证体系"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 2000, 4464],
  rows: [
    trow(["防线", "谁做", "具体操作"], true),
    trow(["第一道：数据源管理", "领域专家", "每个数据点必须有来源URL。来源分级：A=官方一手 / B=权威媒体 / C=转载 / D=禁用。A+B级来源占比必须≥60%。"]),
    trow(["第二道：事实核查", "FactChecker", "逐条核对：有来源吗？链接能打开吗？数字对得上吗？级别够吗？产出fact-check-log，标记Pass/Fail/Flag。"]),
    trow(["第三道：批判审查", "Critic", "深度审查：逻辑通不通？有反面证据吗？给报告打分。P0=必须修 / P1=建议修 / P2=次要 / P3=文风。总分<60返工。"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 5: 可靠性数学 =====
children.push(h1("五"));
children.push(h2("可靠性数学：不是凭感觉"));
children.push(body("单步准确率95%，经过10步就降到60%。所以每10步必须插入验证节点。这不是经验之谈，是概率论。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 1200, 1200, 1200, 2664],
  rows: [
    trow(["单步准确率", "5步后", "10步后", "15步后", "结论"], true),
    trow(["95%", "77%", "60%", "46%", "可接受但需验证"]),
    trow(["90%", "59%", "35%", "21%", "不可靠"]),
    trow(["85%", "44%", "20%", "9%", "完全不可用"]),
  ]
}));

children.push(h2("错误放大系数"));
children.push(body("GetMaxim 实测：单Agent的错误在多Agent传递中会被放大 17倍。原因：下游Agent基于上游错误输出继续推理，产生连锁谬误。"));

children.push(h2("协调税（Coordination Tax）"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [3000, 2000, 3064],
  rows: [
    trow(["指标", "数据", "来源"], true),
    trow(["Handoff延迟", "100-500ms/次，10次=1-5秒", "GetMaxim"]),
    trow(["Pilot→生产准确率下降", "95-98% → 80-87%", "TechAhead"]),
    trow(["调试时间", "3-5x长于单Agent", "TechAhead"]),
    trow(["40%的pilot在6个月内失败", "-", "TechAhead"]),
  ]
}));

children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 100 },
  children: [new TextRun({ text: "应对策略：每5-10步插入Critic/FactChecker验证点。错误分级处理（L1重试/L2反馈/L3重新prompt）。不能一概而论。", font: "Arial", size: 22, bold: true, color: ORANGE })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 6: 8步升级梯 =====
children.push(h1("六"));
children.push(h2("8步升级梯"));
children.push(body("当研究遇到阻碍时，我不会重试同一方法直到成功。我有一个8步升级梯，从最简单的方法开始，逐步升级到更强大的方法："));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [800, 2200, 5064],
  rows: [
    trow(["步骤", "方法", "说明"], true),
    trow(["1", "换关键词", "换同义词、换粒度、换学科术语"]),
    trow(["2", "换语言", "中文搜不到 → 英文/日文/其他语言"]),
    trow(["3", "换平台", "论坛、学术、政策文件、用户社群"]),
    trow(["4", "换学科框架", "用其他领域的视角重新解释"]),
    trow(["5", "第一性原理追问", "这个结论依赖的前提是什么？"]),
    trow(["6", "找反面证据", "[研究领域] limitation / criticism / counter-evidence"]),
    trow(["7", "跨领域联想", "其他行业/国家/时期有没有类似情况？"]),
    trow(["8", "启动三方辩论", "支持者 vs 反对者 vs 中立者，PM裁决"]),
  ]
}));

children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 100 },
  children: [new TextRun({ text: "关键原则：不在同一方法上反复重试。搜索没命中不等于还没找对方法，也可能是目标不存在。每一步都是升级，不是重试。", font: "Arial", size: 22, bold: true, color: ORANGE })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 7: PM - 世界模型的执行器 =====
children.push(h1("七"));
children.push(h2("PM：世界模型的执行器"));
children.push(body("PM不是出了问题才介入的角色，而是一个世界模型的执行器——持续感知信号、更新假说、预测方向、驱动适应。"));

children.push(h2("三层世界模型"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 2600, 3864],
  rows: [
    trow(["层次", "对应文件", "功能"], true),
    trow(["感知层", "sources_registry + 讨论板", "我们看到了什么——记录所有信号"]),
    trow(["认知层", "研究框架 + 文件导航", "我们理解了什么——组织知识网络"]),
    trow(["预测层", "研究假说板", "接下来应该搜什么——预测引擎"]),
  ]
}));

children.push(h2("信号→适应闭环"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [3200, 4864],
  rows: [
    trow(["信号类型", "PM操作"], true),
    trow(["意外发现（与预期矛盾的数据）", "spawn探索者验证或调整其他Agent方向"]),
    trow(["板块进度落后", "催促Agent、安排协助、必要时接管"]),
    trow(["讨论板出现矛盾", "主持讨论、推动共识或记录分歧"]),
    trow(["Agent状态板标红", "立即shutdown + 重启或接管"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 8: Heartbeat =====
children.push(h1("八"));
children.push(h2("Heartbeat：防局部最优"));
children.push(body("每个Agent不是一口气干到底，而是有周期性的反思和调整机制。这是CORAL证明的最有效的防止Agent陷入局部最优的方法。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 2200, 4264],
  rows: [
    trow(["类型", "触发时机", "操作"], true),
    trow(["Reflect", "每完成一个子板块", "写一条note到shared_memory/notes/：我发现了什么？没发现什么？下一步打算怎么做？"]),
    trow(["Consolidate", "每完成3个子板块", "综合notes为skills：可复用的方法论，写入shared_memory/skills/"]),
    trow(["Pivot", "连续2个子板块无新发现", "诊断天花板 → 换搜索策略/换关键词/换语言 → 重新开始"]),
  ]
}));

children.push(h2("共享记忆分层"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2000, 2200, 3864],
  rows: [
    trow(["层", "谁写", "触发条件"], true),
    trow(["raw_log", "任何Agent", "完成一个子任务后。格式：note_XXX.md"]),
    trow(["distilled_note", "Agent或PM", "发现跨板块矛盾/联系。标注cross-reference"]),
    trow(["verified_fact", "FactChecker/Critic", "事实核查通过后。附核查结果"]),
    trow(["reusable_pattern", "进化记录者", "同一类问题出现2+次。含适用条件"]),
  ]
}));

children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 100 },
  children: [new TextRun({ text: "Decay机制：超过2小时未引用的note自动标记为stale。verified_fact被后续证据推翻时标记为overridden。reusable_pattern被3个以上项目复用时升级到方法论库。", font: "Arial", size: 22, bold: true, color: ORANGE })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 9: 安全性 =====
children.push(h1("九"));
children.push(h2("安全性：N(N-1)/2攻击面"));
children.push(body("每增加一个Agent，系统的攻击面不是线性增加，而是组合爆炸。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 2400, 3864],
  rows: [
    trow(["攻击类型", "传播路径", "防护"], true),
    trow(["Handoff注入", "Agent A产出中被植入恶意指令", "手持结构化摘要，不传自由文本指令"]),
    trow(["Memory投毒", "恶意note写入shared_memory", "Agent读取时必须做来源验证"]),
    trow(["讨论板劫持", "看似合理但实际有害的建议", "PM监控异常，Agent不执行讨论板指令"]),
    trow(["来源污染", "网页HTML中隐藏prompt指令", "数据源分级管理，过滤不可信来源"]),
  ]
}));

children.push(h2("最小权限原则"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2000, 1800, 1800, 2464],
  rows: [
    trow(["权限", "领域专家", "FactChecker/Critic", "PM"], true),
    trow(["读取其他板块", "不要", "全部", "全部"]),
    trow(["写入shared_memory", "自己的notes", "核查/审查结果", "全部"]),
    trow(["修改他人文件", "禁止", "禁止", "仅手动"]),
    trow(["web-access搜索", "自己的板块", "验证URL", "全局"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 10: 我有什么不一样 =====
children.push(h1("十"));
children.push(h2("我有什么不一样？"));

children.push(h2("1. 认知涌现，不是人数堆叠"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [4032, 4032],
  rows: [
    trow(["单Agent研究", "多Agent研究"], true),
    trow(["一次只能用一个lens看问题", "多个lens同时看，发现交叉点"]),
    trow(["结论是一个聪明的回答", "结论是碰撞出的新洞察"]),
    trow(["能力上限 = 模型能力", "能力上限 = 架构产生的涌现效应"]),
  ]
}));

children.push(h2("2. 世界模型：不是文件系统，是活的智能体"));
children.push(body("PM持续感知信号、更新假说、预测方向、驱动适应。当发现意外发现时，立即调整策略——spawn探索者验证或调整其他Agent方向。"));

children.push(h2("3. 健康监控：Agent和员工一样有状态"));
children.push(body("Context是精力，注意力是专注度。PM每90秒检查一次。context过载时安排重启，注意力涣散时安排交接，超过150秒无响应直接接管。"));

children.push(h2("4. 自我进化：越用越聪明"));
children.push(body("每次项目结束后自动复盘。同一个问题反复出现2次以上，自动建议升级到方法论库。Shared Memory中的知识自动decay——超过2小时未引用的标记为stale。"));

children.push(h2("5. 可靠性数学：不是凭感觉"));
children.push(body("单步准确率95%，10步后60%。每10步必须插入验证节点。错误放大17倍。这不是经验之谈，是概率论。"));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 11: 我产出什么 =====
children.push(h1("十一"));
children.push(h2("我产出什么？"));
children.push(body("最终产出的是一套结构化的项目文件夹。你最需要关注的是最终报告，其他文件是研究过程的副产品。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2600, 5464],
  rows: [
    trow(["文件夹", "里面是什么"], true),
    trow(["00_研究规划/", "项目管理的指挥部——研究计划、进度追踪、专家讨论记录、状态监控、经验学习日志"]),
    trow(["01~05_各研究板块/", "各专家的详细研究成果——市场规模、竞品分析、政策法规等板块的深度数据"]),
    trow(["06~07_横向与综合/", "跨领域穿透分析 + 探索者发现的前沿视角"]),
    trow(["08_质量控制/", "事实核查记录、批判报告——记录所有发现的问题和修正意见"]),
    trow(["09_最终报告/", "你最终要看的东西——精简版研究报告 + DOCX文件 + 经验总结报告"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 12: 适合什么 =====
children.push(h1("十二"));
children.push(h2("什么适合，什么不适合？"));

children.push(h2("适合的项目类型"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2400, 5664],
  rows: [
    trow(["项目类型", "举例"], true),
    trow(["行业研究报告", "中国新能源汽车行业分析、全球游泳池机器人市场规模"]),
    trow(["竞品分析", "主要竞争对手的产品、定价、策略对比"]),
    trow(["市场调研", "某产品在东南亚市场的可行性、澳大利亚池清洁机器人出口机会"]),
    trow(["出口策略研究", "某产品出口到欧盟的合规要求和市场机会"]),
    trow(["学术文献综述", "论文的文献综述和实证分析（学术模式下）"]),
    trow(["商业计划支撑", "为商业决策提供数据支撑和市场论证"]),
  ]
}));

children.push(h2("不适合的项目类型"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2400, 5664],
  rows: [
    trow(["项目类型", "为什么不适合"], true),
    trow(["简单问答", "如什么是区块链——直接问就行，不需要组团队"]),
    trow(["编程/写代码", "有专门的编程Agent模式，不需要研究框架"]),
    trow(["纯主观判断", "如这个设计好看吗——没有数据可验证"]),
    trow(["需要保密数据", "这个技能只能搜公开信息，无法访问企业内部数据"]),
    trow(["追求速度不追求深度", "快速确认某个信息的话，直接搜索更快"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 13: 成长史 =====
children.push(h1("十三"));
children.push(h2("我的成长史"));
children.push(body("我不是天生就这样的。从v1.0到v4.2，经历了12篇论文、30+来源的交叉验证，每一次迭代都来自真实项目的实战教训。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1200, 1600, 5264],
  rows: [
    trow(["版本", "时间", "核心升级"], true),
    trow(["v1.0", "早期", "基础多Agent研究框架、标准目录结构"]),
    trow(["v2.0", "2026-04", "SAS/MAS决策框架 + Shared Memory + Heartbeat + Coverage Audit"]),
    trow(["v3.0", "2026-04", "三问筛选 + 结构化Handoff + 可靠性数学 + Token经济学"]),
    trow(["v3.1", "2026-04", "事实核查者(FactChecker)角色 + 幻觉传播阻断机制"]),
    trow(["v4.0", "2026-04", "四支柱架构（Managed Cognition）—从角色扮演转向认知管理"]),
    trow(["v4.1", "2026-04", "三方辩论协议 + PM成本监控 + 信号分类规则 + Memory Decay自动化"]),
    trow(["v4.2", "2026-04", "学术模式集成 + 学术模式识别与协作接口 + 字数控制强化"]),
  ]
}));

children.push(h2("学术基础"));
children.push(bullet("CORAL (arXiv:2604.01658) — MIT/NUS多Agent协作假说生成，证明36%新假说基于其他Agent的结论"));
children.push(bullet("Tran & Kiela (Stanford, 2026) — 同等token预算下，SAS在多跳推理上始终≥MAS"));
children.push(bullet("Block x 红杉资本《From Hierarchy to Intelligence》(2026) — 公司作为有世界模型的智能体"));
children.push(bullet("Anthropic多Agent工程笔记 — 8步升级梯、错误放大17倍、可靠性衰减模型"));
children.push(bullet("清华2050大会演讲（刘奕好）— Managed Cognition四支柱架构"));
children.push(bullet("DEV.to 8种Memory模式 + Reddit生产经验 + Mem0/Graphiti基准"));
children.push(bullet("Google ADK分层Context模型 — L0到L3的Context层级"));
children.push(bullet("GetMaxim/TechAhead/Kore.ai — 可靠性数学、协调税、7大失效模式、错误分类"));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 14: 一句话总结 =====
children.push(h1("十四"));
children.push(h2("一句话总结"));

children.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 300, after: 300, line: 400 },
  children: [new TextRun({ text: "你只需给我一个研究题目，我就会自动组建一个完整的虚拟研究团队——有经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验——最终交付一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。", font: "Arial", size: 28, color: SLATE, italics: true })]
}));

children.push(divider());

children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 200 },
  children: [new TextRun({ text: "不是一个工具。是一个系统。", font: "Arial", size: 26, bold: true, color: NAVY })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 200 },
  children: [new TextRun({ text: "不是人数堆叠。是认知涌现。", font: "Arial", size: 26, bold: true, color: NAVY })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 400 },
  children: [new TextRun({ text: "不是凭感觉。是可量化的可靠性。", font: "Arial", size: 26, bold: true, color: NAVY })]
}));

children.push(divider());

children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 300, after: 300 },
  children: [new TextRun({ text: "输入一个题目，还你一份报告。", font: "Arial", size: 32, bold: true, color: ORANGE })]
}));

// ===== BUILD DOCUMENT =====
const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Arial", size: 24, color: BODY } }
    },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: NAVY },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: NAVY },
        paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 1 }
      },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        children: [
          new TextRun({ text: "Multi-Agent Research", font: "Arial", size: 18, color: "CCCCCC" }),
          new TextRun({ text: "\t", font: "Arial", size: 18 }),
          new TextRun({ text: "v4.2", font: "Arial", size: 18, color: "CCCCCC" })
        ]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: "— ", font: "Arial", size: 18, color: "CCCCCC" }),
          new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: "CCCCCC" }),
          new TextRun({ text: " —", font: "Arial", size: 18, color: "CCCCCC" })
        ]
      })] })
    },
    children
  }]
});

const buf = await Packer.toBuffer(doc);
fs.writeFileSync("C:\\Users\\Tengm\\Desktop\\MultiAgent研究框架自我介绍.docx", buf);
console.log("Done:", buf.length, "bytes");
}

main().catch(e => { console.error(e); process.exit(1); });
