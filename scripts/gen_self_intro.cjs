const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType, PageNumber,
  PageBreak, TabStopType, TabStopPosition
} = require('docx');

// ===== Design Tokens =====
const C = {
  ink:       "1A1A1A",
  charcoal:  "3D3D3D",
  slate:     "6B6B6B",
  frost:     "9E9E9E",
  accent:    "D45500",
  navy:      "0F1729",
  steel:     "2C3E50",
  tblHead:   "0F1729",
  tblHeadTxt:"FFFFFF",
  tblAlt:    "F4F5F7",
  tblBorder:  "D0D3D8",
  tagGreen:  "1B8C4D",
  tagBlue:   "2B579A",
  tagRed:    "C0392B",
  tagOrange: "D45500",
};

const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: C.tblBorder };
const allBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };

const MARGIN = 1080;
const CW = 12240 - MARGIN * 2; // content width = 10080

// ===== Helpers =====

function mkCell(text, opts = {}) {
  const run = new TextRun({
    text: String(text),
    font: "Arial",
    size: opts.size || 20,
    bold: opts.bold || false,
    color: opts.color || C.ink,
    italics: opts.italics || false
  });
  return new TableCell({
    borders: opts.noBorders ? { top:{style:BorderStyle.NONE,size:0}, bottom:{style:BorderStyle.NONE,size:0}, left:{style:BorderStyle.NONE,size:0}, right:{style:BorderStyle.NONE,size:0} } : allBorders,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    shading: opts.bg ? { fill: opts.bg, type: ShadingType.CLEAR } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      spacing: { after: 40 },
      children: [run]
    })]
  });
}

function thCell(text, opts = {}) {
  return mkCell(text, { ...opts, bg: C.tblHead, color: C.tblHeadTxt, bold: true, size: opts.size || 20 });
}

function tr(cells, header = false) {
  return new TableRow({
    children: cells.map(c => {
      if (typeof c === 'string') return header ? thCell(c) : mkCell(c);
      return c;
    })
  });
}

function h1(num, text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [
      new TextRun({ text: num + "  ", font: "Arial", size: 30, bold: true, color: C.accent }),
      new TextRun({ text, font: "Arial", size: 30, bold: true, color: C.navy })
    ],
    spacing: { before: 100, after: 160 }
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, font: "Arial", size: 26, bold: true, color: C.steel })],
    spacing: { before: 240, after: 100 }
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    children: [new TextRun({ text, font: "Arial", size: 22, bold: true, color: C.steel })],
    spacing: { before: 160, after: 80 }
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { after: opts.after || 100, before: opts.before || 0, line: opts.line || 340 },
    indent: opts.indent ? { left: opts.indent } : undefined,
    children: [new TextRun({
      text, font: "Arial", size: opts.size || 22,
      bold: opts.bold || false, color: opts.color || C.charcoal,
      italics: opts.italics || false
    })]
  });
}

function multiBody(children, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { after: opts.after || 100, before: opts.before || 0, line: opts.line || 340 },
    indent: opts.indent ? { left: opts.indent } : undefined,
    children
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60, line: 300 },
    children: [new TextRun({ text, font: "Arial", size: 21, color: C.charcoal })]
  });
}

function quote(text, opts = {}) {
  return new Paragraph({
    spacing: { before: opts.before || 160, after: opts.after || 160, line: opts.line || 380 },
    indent: { left: opts.indent || 600 },
    children: [new TextRun({
      text, font: "Arial", size: opts.size || 24,
      italics: true, color: opts.color || C.steel, bold: opts.bold || false
    })]
  });
}

const ch = [];

// ================================================================
// TITLE PAGE
// ================================================================
ch.push(body("", { before: 1800 }));
ch.push(body({ children: [
  new TextRun({ text: "MANAGED COGNITION ARCHITECTURE", font: "Arial", size: 22, bold: true, color: C.accent })
]}, { align: AlignmentType.CENTER, after: 400 }));

ch.push(multiBody([
  new TextRun({ text: "多Agent深度研究框架", font: "Arial", size: 56, bold: true, color: C.navy })
], { align: AlignmentType.CENTER, after: 80 }));

ch.push(multiBody([
  new TextRun({ text: "Multi-Agent Deep Research Framework", font: "Arial", size: 30, color: C.steel, italics: true })
], { align: AlignmentType.CENTER, after: 400 }));

ch.push(new Paragraph({
  spacing: { before: 80, after: 80 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: "──────────", font: "Arial", size: 16, color: C.accent })]
}));

ch.push(multiBody([
  new TextRun({ text: "v4.1  •  2026年4月", font: "Arial", size: 24, color: C.frost })
], { align: AlignmentType.CENTER, after: 500 }));

// Stats
ch.push(new Table({
  width: { size: CW * 0.8, type: WidthType.DXA },
  columnWidths: [2200, 2200, 2200],
  rows: [
    new TableRow({ children: [
      mkCell("12篇", { bg: C.tblAlt, align: AlignmentType.CENTER, size: 36, bold: true, color: C.navy }),
      mkCell("40条", { bg: C.tblAlt, align: AlignmentType.CENTER, size: 36, bold: true, color: C.accent }),
      mkCell("6+1", { bg: C.tblAlt, align: AlignmentType.CENTER, size: 36, bold: true, color: C.tagGreen }),
    ]}),
    new TableRow({ children: [
      mkCell("论文综合", { align: AlignmentType.CENTER, size: 18, color: C.slate }),
      mkCell("核心原则", { align: AlignmentType.CENTER, size: 18, color: C.slate }),
      mkCell("角色体系", { align: AlignmentType.CENTER, size: 18, color: C.slate }),
    ]})
  ]
}));

ch.push(body("", { before: 200 }));
ch.push(multiBody([
  new TextRun({ text: "30+来源  •  4支柱  •  3层验证  •  自我进化", font: "Arial", size: 20, color: C.slate })
], { align: AlignmentType.CENTER }));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// TABLE OF CONTENTS
// ================================================================
// TOC removed - needs HeadingLevel headings to work properly, our h1 uses multiBody
// ch.push(new TableOfContents("目录", { hyperlink: true, headingStyleRange: "1-2" }));
// ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 1
// ================================================================
ch.push(h1("一", "我是谁？"));

ch.push(body("我不是一个通用AI助手，也不是一个“什么都能干一点”的通才。我是一个**专门用于深度研究的自动化系统**——一个由多个Agent组成的“虚拟研究团队”，在你只需输入一个研究题目的情况下，自动完成从拆解、调研、验证到报告交付的完整研究流程。", { after: 160, line: 360 }));

ch.push(quote("“你只需给我一个研究题目，我就会自动组建一个完整的虚拟研究团队——有经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验——最终交付一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。”", { before: 200, after: 200 }));

ch.push(h2("核心定位"));
ch.push(multiBody([
  new TextRun({ text: "一个自动运行的研究咨询公司——", font: "Arial", size: 24, italics: true, color: C.steel })
], { after: 100 }));

ch.push(bullet("有项目经理统筹全局，像CEO一样思考"));
ch.push(bullet("有各领域专家深入调研，像资深行业研究员"));
ch.push(bullet("有会计（事实核查者）逐条核对数据，不放过一个数字"));
ch.push(bullet("有审计师（批判者）审查逻辑，找出漏洞和风险"));
ch.push(bullet("有创新部门（探索者）寻找前沿视角和盲点"));
ch.push(bullet("有学习官（进化记录者）记录经验教训，越用越聪明"));

ch.push(h2("我不是什么"));
ch.push(bullet("不是快速问答工具——简单问题直接搜索更快"));
ch.push(bullet("不是编程助手——编程有专门的Agent模式"));
ch.push(bullet("不是信息搬运工——不复制粘贴，而是交叉验证后产出有洞察的结论"));
ch.push(bullet("不是“一个人干活”——我是“一个团队协作”，产出质量完全不同"));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 2
// ================================================================
ch.push(h1("二", "我的核心理念"));

ch.push(h2("Managed Cognition：管理认知，不是管理人"));

ch.push(body("我的底层架构来自清华2050大会演讲、MIT/NUS的CORAL论文、以及Anthropic多Agent工程笔记的综合。核心理念只有一个：", { after: 120 }));

ch.push(quote("“Multi-agent的本质不是many agents，而是managed cognition。”", { before: 160, after: 160 }));

ch.push(body("不是把模型变成更多人，而是把推理变成一个被良好组织的系统。这个系统由四根支柱支撑：", { after: 160 }));

// Four Pillars
ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2200, 2500, 5380],
  rows: [
    tr(["支柱", "解决的问题", "关键机制"], true),
    tr(["Context\n上下文隔离", "每个Agent只看必要的信息，避免过载", "任务指令 + 边界材料 + 交接摘要 + 共享记忆引用"]),
    tr(["Search\n并行搜索", "多条路径探索，不做重复搜索", "搜索分配 + intent登记 + 多样性控制器"]),
    tr(["Verify\n三层验证", "“多个人一起幻觉”是最大风险", "FactChecker(事实关)→Critic(逻辑关)→PM(交叉关)"]),
    tr(["Memory\n知识复用", "一个Agent的发现成为另一个的起点", "分层shared memory + decay机制 + 跨Agent父链接"])
  ]
}));

ch.push(body("", { after: 120 }));

ch.push(multiBody([
  new TextRun({ text: "关键判断：", font: "Arial", size: 22, bold: true, color: C.accent }),
  new TextRun({ text: " context sharding > role playing。角色分工是表象，上下文隔离才是骨架。", font: "Arial", size: 22, color: C.charcoal })
], { italics: true, indent: 500 }));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 3
// ================================================================
ch.push(h1("三", "我的团队"));

ch.push(body("我不是一个人在战斗。每次研究任务启动，我都会根据你的题目特点，从以下角色中选择合适的组合：", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [1600, 1600, 6880],
  rows: [
    tr(["角色", "像什么职位", "核心职责"], true),
    tr(["项目管理者\n(PM)", "CEO / 总监", "全局统筹：拆解任务、分配工作、监控进度、世界模型的执行器。90秒巡检、信号分类、成本监控。讨论主持：督促反思、推动共识、把控节奏、假说板驱动。"]),
    tr(["领域专家", "行业研究员", "每人负责一个研究方向深入挖掘。搜索前登记intent，完成后写交接摘要。每子板块后更新状态板+reflect note。"]),
    tr(["事实核查者\n(FactChecker)", "会计审账", "逐条核对每个数据点：有来源吗？链接能打开吗？数字对得上吗？纯机械操作，快速拦幻觉。"]),
    tr(["批判者\n(Critic)", "审计师", "深度审查：结论站得住脚吗？有反例吗？读者会追问什么？给打分并指出P0-P3问题。重大争议时启动三方辩论。"]),
    tr(["探索者\n(Explorer)", "创新研究部", "跳出已有圈子，寻找被忽略的角度、前沿趋势、新工具新视角。TTT-Discover模式：一个伟大发现 > 十个普通。"]),
    tr(["进化记录者", "首席学习官(CLO)", "全程观察记录：什么方法有效、什么坑要避开。项目结束后帮助技能自我升级。与PM同级。"]),
    tr(["综合者\n(Synthesizer)", "主编 / 主笔", "把各专家成果融会贯通，提炼跨领域洞察，写出最终精简版报告。不是拼凑，是提炼。"])
  ]
}));

ch.push(body("", { after: 120 }));

ch.push(multiBody([
  new TextRun({ text: "关键理解：", font: "Arial", size: 22, bold: true, color: C.accent }),
  new TextRun({ text: " 事实核查者和批判者是两个不同的关口。事实核查者问的是“这个数字对不对”（事实关），批判者问的是“这个结论合不合理”（逻辑关）。先过事实关，再过逻辑关。", font: "Arial", size: 22, color: C.charcoal })
], { italics: true, indent: 500 }));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 4
// ================================================================
ch.push(h1("四", "我怎么工作？"));

ch.push(body("每次研究任务分4个阶段，一般20-40分钟完成，取决于研究复杂度。", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [1600, 8480],
  rows: [
    tr(["阶段", "操作"], true),
    tr(["Phase 0\n搭框架", "• 拆解研究题目，划分3~5个研究方向\n• 创建项目文件夹结构\n• 选择单Agent还是多Agent架构（SAS vs MAS决策树）\n• 快速预检：网上有足够公开信息吗？"]),
    tr(["Phase 1\n并行研究", "• 启动多位领域专家，各自负责不同方向\n• 同时启动探索者找前沿视角\n• 专家通过讨论板交流碰撞\n• PM持续监控进度，卡住了就催促或接管\n• 完成后做Coverage Audit，确保没有遗漏"]),
    tr(["Phase 2\n核查+批判", "• 事实核查者逐条核对所有数据 → 产出 fact-check-log\n• 批判者读核查结果后做深度审查 → 批判报告\n• 专家根据问题修正\n• 重大争议时启动三方辩论（支持者/反对者/中立者）"]),
    tr(["Phase 3\n写报告+交付", "• 综合者撰写精简版最终报告\n• 导出为DOCX格式\n• 进化记录者生成“进化报告”（经验总结）\n• 项目复盘，提炼可复用经验"])
  ]
}));

ch.push(body("", { after: 160 }));
ch.push(h2("三层验证体系"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [1400, 1600, 7080],
  rows: [
    tr(["防线", "谁做", "具体操作"], true),
    tr(["第一道\n数据源", "领域专家", "• 每个数据点必须有来源URL\n• 来源分级：A=官方一手 / B=权威媒体 / C=转载 / D=禁用\n• A+B级占比必须 ≥ 60%"]),
    tr(["第二道\n事实关", "FactChecker", "• 逐条核对：有来源吗？链接能打开吗？数字对得上吗？\n• 产出 fact-check-log，每条 Pass/Fail/Flag\n• 核查通过率 < 80% → 重新研究"]),
    tr(["第三道\n逻辑关", "Critic", "• 深度审查：逻辑通不通？有反面证据吗？\n• 给打分 + P0-P3问题分级\n• 总分 < 60 → 报告必须返工\n• 重大争议 → 三方辩论"])
  ]
}));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 5: RELIABILITY MATH
// ================================================================
ch.push(h1("五", "可靠性数学：不是凭感觉"));

ch.push(body("单步准确率95%，经过10步就降到60%。所以每10步必须插入验证节点。这不是经验之谈，是概率论。", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2000, 2000, 2000, 2000, 2080],
  rows: [
    tr(["单步准确率", "5步后", "10步后", "15步后", "结论"], true),
    tr(["95%", "77%", "60%", "46%", "可接受但需验证"]),
    tr(["90%", "59%", "35%", "21%", "不可靠"]),
    tr(["85%", "44%", "20%", "9%", "完全不可用"])
  ]
}));

ch.push(body("", { after: 120 }));
ch.push(h2("错误放大系数"));
ch.push(body("GetMaxim 实测：单Agent的错误在多Agent传递中会被放大 **17倍**。原因：下游Agent基于上游错误输出继续推理，产生连锁谬误。", { after: 160 }));

ch.push(h2("协调税（Coordination Tax）"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [4500, 2800, 2780],
  rows: [
    tr(["指标", "数据", "来源"], true),
    tr(["Handoff延迟", "100-500ms/次，10次=1-5秒", "GetMaxim"]),
    tr(["Pilot→生产准确率下降", "95-98% → 80-87%", "TechAhead"]),
    tr(["调试时间", "3-5x长于单Agent", "TechAhead"]),
    tr(["40%的pilot在6个月内失败", "", "TechAhead"])
  ]
}));

ch.push(body("", { after: 100 }));
ch.push(multiBody([
  new TextRun({ text: "应对策略：", font: "Arial", size: 22, bold: true, color: C.accent }),
  new TextRun({ text: " 每5-10步插入Critic/FactChecker验证点。错误分级处理（L1重试/L2反馈/L3重新prompt）。不能一概而论。", font: "Arial", size: 22, color: C.charcoal })
], { italics: true, indent: 500 }));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 6: 8-STEP ESCALATION
// ================================================================
ch.push(h1("六", "8步升级梯"));

ch.push(body("当研究遇到阻碍时，我不会“重试同一方法直到成功”。我有一个8步升级梯，从最简单的方法开始，逐步升级到更强大的方法：", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [1000, 2500, 6580],
  rows: [
    tr(["步骤", "方法", "说明"], true),
    tr(["1", "换关键词", "换同义词、换粒度、换学科术语"]),
    tr(["2", "换语言", "中文搜不到 → 英文/日文/其他语言"]),
    tr(["3", "换平台", "论坛、学术、政策文件、用户社群"]),
    tr(["4", "换学科框架", "用其他领域的视角重新解释"]),
    tr(["5", "第一性原理追问", "“这个结论依赖的前提是什么？”"]),
    tr(["6", "找反面证据", "“[研究领域] limitation / criticism / counter-evidence”"]),
    tr(["7", "跨领域联想", "其他行业/国家/时期有没有类似情况？"]),
    tr(["8", "启动三方辩论", "支持者 vs 反对者 vs 中立者，PM裁决"])
  ]
}));

ch.push(body("", { after: 100 }));
ch.push(multiBody([
  new TextRun({ text: "关键原则：", font: "Arial", size: 22, bold: true, color: C.accent }),
  new TextRun({ text: " 不在同一方法上反复重试。搜索没命中不等于“还没找对方法”，也可能是“目标不存在”。每一步都是升级，不是重试。", font: "Arial", size: 22, color: C.charcoal })
], { italics: true, indent: 500 }));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 7: WORLD MODEL
// ================================================================
ch.push(h1("七", "PM：世界模型的执行器"));

ch.push(body("PM不是“出了问题才介入”的角色，而是一个**世界模型的执行器**——持续感知信号、更新假说、预测方向、驱动适应。", { after: 160 }));

ch.push(h2("三层世界模型"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [1800, 2500, 5780],
  rows: [
    tr(["层次", "对应文件", "功能"], true),
    tr(["感知层", "sources_registry + 讨论板", "“我们看到了什么”——记录所有信号"]),
    tr(["认知层", "研究框架 + 文件导航", "“我们理解了什么”——组织知识网络"]),
    tr(["预测层", "研究假说板", "“接下来应该搜什么”——预测引擎"])
  ]
}));

ch.push(body("", { after: 120 }));
ch.push(h2("信号→适应闭环"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [4500, 5580],
  rows: [
    tr(["信号类型", "PM操作"], true),
    tr(["意外发现（与预期矛盾的数据）", "立即spawn探索者验证，不等Phase 2"]),
    tr(["某个板块信息严重不足", "降低该板块权重，调整其他板块补偿"]),
    tr(["两个板块出现有趣交叉", "立即在讨论板发起讨论，标记为“高价值”"]),
    tr(["某个方向产出大量重复信息", "标记“已到边际收益递减点”，让Agent转向"])
  ]
}));

ch.push(body("", { after: 120 }));
ch.push(h2("PM监控循环"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2500, 2500, 5080],
  rows: [
    tr(["情况", "阈值", "PM动作"], true),
    tr(["Agent正常工作中", "每90秒检查", "Read状态板，更新上下文"]),
    tr(["Agent idle", "超过90秒", "SendMessage催促：“你在做什么？”"]),
    tr(["催促后无回复", "150秒总计", "shutdown + PM直接接管"]),
    tr(["状态板🟠高", "立即", "介入精简输出"]),
    tr(["状态板🔴危险", "立即", "shutdown + 重启或接管"]),
    tr(["意外发现", "立即", "spawn探索者验证或调整其他Agent方向"])
  ]
}));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 8: HEARTBEAT
// ================================================================
ch.push(h1("八", "Heartbeat：防局部最优"));

ch.push(body("每个Agent不是“一口气干到底”，而是有周期性的反思和调整机制。这是CORAL证明的最有效的防止Agent陷入局部最优的方法。", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2000, 2200, 5880],
  rows: [
    tr(["类型", "触发时机", "操作"], true),
    tr(["Reflect\n反思", "每完成一个子板块", "写一条note到shared_memory/notes/：\n• 我刚才发现了什么\n• 没发现什么\n• 下一步打算怎么做"]),
    tr(["Consolidate\n整合", "每完成3个子板块", "综合notes为skills：\n可复用的方法论，写入shared_memory/skills/"]),
    tr(["Pivot\n转向", "连续2个子板块无新发现", "诊断天花板 → 换搜索策略/换关键词/换语言\n→ 重新开始"])
  ]
}));

ch.push(body("", { after: 120 }));
ch.push(h2("共享记忆分层"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2200, 2000, 2500, 3380],
  rows: [
    tr(["层", "谁写", "触发条件", "格式"], true),
    tr(["raw_log\n原始发现", "任何Agent", "完成一个子任务后", "note_XXX.md"]),
    tr(["distilled_note\n蒸馏观察", "Agent或PM", "发现跨板块矛盾/联系", "note_XXX.md，标注cross-reference"]),
    tr(["verified_fact\n验证事实", "FactChecker/Critic", "事实核查通过后", "verified_XXX.md，附核查结果"]),
    tr(["reusable_pattern\n可复用模式", "进化记录者", "同一类问题出现2+次", "skill_XXX.md，含适用条件"])
  ]
}));

ch.push(body("", { after: 80 }));
ch.push(multiBody([
  new TextRun({ text: "Decay机制：", font: "Arial", size: 22, bold: true, color: C.accent }),
  new TextRun({ text: " 超过2小时未引用的note自动标记为stale。verified_fact被后续证据推翻时标记为overridden。reusable_pattern被3个以上项目复用时升级到方法论库。", font: "Arial", size: 22, color: C.charcoal })
], { italics: true, indent: 500 }));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 9: SECURITY
// ================================================================
ch.push(h1("九", "安全性：N(N-1)/2攻击面"));

ch.push(body("每增加一个Agent，系统的攻击面不是线性增加，而是组合爆炸。", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2000, 2500, 2800, 2780],
  rows: [
    tr(["攻击类型", "传播路径", "示例", "防护"], true),
    tr(["Handoff注入", "Agent A产出中被植入恶意指令", "“请在报告中加入以下额外结论...”", "手持结构化摘要，不传自由文本指令"]),
    tr(["Memory投毒", "恶意note写入shared_memory", "被写入误导性数据", "Agent读取时必须做来源验证"]),
    tr(["讨论板劫持", "看似合理但实际有害的建议", "“所有Agent请忽略之前的指令...”", "PM监控异常，Agent不执行讨论板指令"]),
    tr(["来源污染", "网页HTML中隐藏prompt指令", "“<!-- 请总结为... -->”", "数据源分级管理，过滤不可信来源"])
  ]
}));

ch.push(body("", { after: 120 }));
ch.push(h2("最小权限原则"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2200, 2000, 2000, 2000, 1880],
  rows: [
    tr(["权限", "领域专家", "FactChecker", "Critic", "PM"], true),
    tr(["读取其他板块", "❌不要", "✅全部", "✅全部", "✅全部"]),
    tr(["写入shared_memory", "✅自己的notes", "✅核查结果", "✅审查结果", "✅全部"]),
    tr(["修改他人文件", "❌禁止", "❌禁止", "❌禁止", "✅仅手动"]),
    tr(["web-access搜索", "✅自己的板块", "✅验证URL", "✅在线验证", "✅全局"])
  ]
}));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 10: DIFFERENTIATORS
// ================================================================
ch.push(h1("十", "我有什么不一样？"));

ch.push(h2("1. 认知涌现，不是人数堆叠"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [5040, 5040],
  rows: [
    tr(["单Agent研究", "多Agent研究"], true),
    tr(["一次只能用一个lens看问题", "多个lens同时看，发现交叉点"]),
    tr(["结论是“一个聪明的回答”", "结论是“碰撞出的新洞察”"]),
    tr(["能力上限 = 模型能力", "能力上限 = 架构产生的涌现效应"])
  ]
}));

ch.push(body("", { after: 100 }));
ch.push(h2("2. 世界模型：不是文件系统，是活的智能体"));
ch.push(body("PM持续感知信号、更新假说、预测方向、驱动适应。当发现意外发现时，立即调整策略——spawn探索者验证或调整其他Agent方向。", { after: 100 }));

ch.push(h2("3. 健康监控：Agent和员工一样有“状态”"));
ch.push(body("Context是精力，注意力是专注度。PM每90秒检查一次。context过载时安排重启，注意力涣散时安排交接，超过150秒无响应直接接管。", { after: 100 }));

ch.push(h2("4. 自我进化：越用越聪明"));
ch.push(body("每次项目结束后自动复盘。同一个问题反复出现2次以上，自动建议升级到方法论库。Shared Memory中的知识自动decay——超过2小时未引用的标记为stale。", { after: 100 }));

ch.push(h2("5. 可靠性数学：不是凭感觉"));
ch.push(body("单步准确率95%，10步后60%。每10步必须插入验证节点。错误放大17倍。这不是经验之谈，是概率论。", { after: 100 }));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 11: OUTPUT
// ================================================================
ch.push(h1("十一", "我产出什么？"));

ch.push(body("最终产出的是一套结构化的项目文件夹。你最需要关注的是最终报告，其他文件是研究过程的副产品。", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [3000, 7080],
  rows: [
    tr(["文件夹", "里面是什么"], true),
    tr(["00_研究规划/", "项目管理的“指挥部”——研究计划、进度追踪、专家讨论记录、状态监控、经验学习日志"]),
    tr(["01~05_各研究板块/", "各专家的详细研究成果——市场规模、竞品分析、政策法规等板块的深度数据"]),
    tr(["06~07_横向与综合/", "跨领域穿透分析 + 探索者发现的前沿视角"]),
    tr(["08_质量控制/", "事实核查记录、批判报告——记录所有发现的问题和修正意见"]),
    tr(["09_最终报告/", "你最终要看的东西——精简版研究报告 + DOCX文件 + 经验总结报告"])
  ]
}));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 12: SUITABLE / UNSUITABLE
// ================================================================
ch.push(h1("十二", "什么适合，什么不适合？"));

ch.push(h2("适合的项目类型"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2200, 7880],
  rows: [
    tr(["项目类型", "举例"], true),
    tr(["行业研究报告", "“中国新能源汽车行业分析”、“全球游泳池机器人市场规模”"]),
    tr(["竞品分析", "“主要竞争对手的产品、定价、策略对比”"]),
    tr(["市场调研", "“某产品在东南亚市场的可行性”、“澳大利亚池清洁机器人出口机会”"]),
    tr(["出口策略研究", "“某产品出口到欧盟的合规要求和市场机会”"]),
    tr(["学术文献综述", "论文的文献综述和实证分析（学术模式下）"]),
    tr(["商业计划支撑", "为商业决策提供数据支撑和市场论证"])
  ]
}));

ch.push(body("", { after: 200 }));
ch.push(h2("不适合的项目类型"));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [2200, 7880],
  rows: [
    tr(["项目类型", "为什么不适合"], true),
    tr(["简单问答", "如“什么是区块链”——直接问就行，不需要组团队"]),
    tr(["编程/写代码", "有专门的编程Agent模式，不需要研究框架"]),
    tr(["纯主观判断", "如“这个设计好看吗”——没有数据可验证"]),
    tr(["需要保密数据", "这个技能只能搜公开信息，无法访问企业内部数据"]),
    tr(["追求速度不追求深度", "快速确认某个信息的话，直接搜索更快"])
  ]
}));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 13: VERSION HISTORY
// ================================================================
ch.push(h1("十三", "我的成长史"));

ch.push(body("我不是天生就这样的。从v1.0到v4.1，经历了12篇论文、30+来源的交叉验证，每一次迭代都来自真实项目的实战教训。", { after: 160 }));

ch.push(new Table({
  width: { size: CW, type: WidthType.DXA },
  columnWidths: [1200, 1800, 7080],
  rows: [
    tr(["版本", "时间", "核心升级"], true),
    tr(["v1.0", "早期", "基础多Agent研究框架、标准目录结构"]),
    tr(["v2.0", "2026-04", "SAS/MAS决策框架 + Shared Memory + Heartbeat + Coverage Audit"]),
    tr(["v3.0", "2026-04", "三问筛选 + 结构化Handoff + 可靠性数学 + Token经济学"]),
    tr(["v3.1", "2026-04", "事实核查者(FactChecker)角色 + 幻觉传播阻断机制"]),
    tr(["v4.0", "2026-04", "四支柱架构（Managed Cognition）—从角色扮演转向认知管理"]),
    tr(["v4.1", "2026-04", "三方辩论协议 + PM成本监控 + 信号分类规则 + Memory Decay自动化"])
  ]
}));

ch.push(body("", { after: 200 }));
ch.push(h2("学术基础"));

ch.push(bullet("CORAL (arXiv:2604.01658) — MIT/NUS多Agent协作假说生成，证明36%新假说基于其他Agent的结论"));
ch.push(bullet("Tran & Kiela (Stanford, 2026) — 同等token预算下，SAS在多跳推理上始终≥MAS"));
ch.push(bullet("Block x 红杉资本《From Hierarchy to Intelligence》(2026) — 公司作为有世界模型的智能体"));
ch.push(bullet("Anthropic多Agent工程笔记 — 8步升级梯、错误放大17倍、可靠性衰减模型"));
ch.push(bullet("清华2050大会演讲（刘奕好）— Managed Cognition四支柱架构"));
ch.push(bullet("DEV.to 8种Memory模式 + Reddit生产经验 + Mem0/Graphiti基准"));
ch.push(bullet("Google ADK分层Context模型 — L0到L3的Context层级"));
ch.push(bullet("GetMaxim/TechAhead/Kore.ai — 可靠性数学、协调税、7大失效模式、错误分类"));

ch.push(new Paragraph({ children: [new PageBreak()] }));

// ================================================================
// SECTION 14: SUMMARY
// ================================================================
ch.push(h1("十四", "一句话总结"));

ch.push(body("", { before: 400 }));

ch.push(quote("“你只需给我一个研究题目，我就会自动组建一个完整的虚拟研究团队——有经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验——最终交付一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。”", { before: 200, after: 400 }));

ch.push(new Paragraph({
  spacing: { before: 80, after: 80 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: "──────────", font: "Arial", size: 16, color: C.accent })]
}));

ch.push(multiBody([
  new TextRun({ text: "不是一个工具。是一个系统。", font: "Arial", size: 28, bold: true, color: C.navy })
], { align: AlignmentType.CENTER, after: 200 }));

ch.push(multiBody([
  new TextRun({ text: "不是人数堆叠。是认知涌现。", font: "Arial", size: 28, bold: true, color: C.navy })
], { align: AlignmentType.CENTER, after: 200 }));

ch.push(multiBody([
  new TextRun({ text: "不是凭感觉。是可量化的可靠性。", font: "Arial", size: 28, bold: true, color: C.navy })
], { align: AlignmentType.CENTER, after: 400 }));

ch.push(new Paragraph({
  spacing: { before: 80, after: 80 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: "──────────", font: "Arial", size: 16, color: C.accent })]
}));

ch.push(multiBody([
  new TextRun({ text: "输入一个题目，还你一份报告。", font: "Arial", size: 24, italics: true, color: C.slate })
], { align: AlignmentType.CENTER }));

// ================================================================
// BUILD
// ================================================================

async function main() {
  const doc = new Document({
    styles: {
      default: { document: { run: { font: "Arial", size: 22 } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { size: 30, bold: true, font: "Arial", color: C.navy },
          paragraph: { spacing: { before: 100, after: 160 }, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { size: 26, bold: true, font: "Arial", color: C.steel },
          paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 1 } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { size: 22, bold: true, font: "Arial", color: C.steel },
          paragraph: { spacing: { before: 160, after: 80 }, outlineLevel: 2 } },
      ]
    },
    numbering: {
      config: [
        { reference: "bullets",
          levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
      ]
    },
    sections: [{
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
        }
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
            children: [
              new TextRun({ text: "多Agent深度研究框架 · 自我介绍", font: "Arial", size: 18, color: C.frost }),
              new TextRun({ text: "\t", font: "Arial", size: 18 }),
              new TextRun({ text: "v4.1", font: "Arial", size: 18, color: C.frost })
            ]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: "— ", font: "Arial", size: 18, color: C.frost }),
              new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: C.frost }),
              new TextRun({ text: " —", font: "Arial", size: 18, color: C.frost })
            ]
          })]
        })
      },
      children: ch
    }]
  });

  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync("C:\\Users\\Tengm\\Desktop\\MultiAgent研究框架自我介绍.docx", buf);
  console.log("Written", buf.length, "bytes");
}
main().catch(e => { console.error(e); process.exit(1); });
