const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType, ShadingType, PageNumber, PageBreak, TabStopType, TabStopPosition } = require('docx');

async function main() {
const border = { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(text, opts = {}) {
  return new TableCell({
    borders,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    shading: opts.bg ? { fill: opts.bg, type: ShadingType.CLEAR } : undefined,
    margins: { top: 100, bottom: 100, left: 140, right: 140 },
    verticalAlign: opts.vAlign || "center",
    children: [new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      children: [new TextRun({
        text, font: "Arial", size: opts.size || 22,
        bold: opts.bold || false, color: opts.color || "2C3E50",
        italics: opts.italics || false
      })]
    })]
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, font: "Arial", size: 40, bold: true, color: "1A1A1A" })],
    spacing: { before: 600, after: 300 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: "3498DB", space: 8 } }
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, font: "Arial", size: 32, bold: true, color: "2C3E50" })],
    spacing: { before: 480, after: 240 }
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    children: [new TextRun({ text, font: "Arial", size: 26, bold: true, color: "34495E" })],
    spacing: { before: 360, after: 180 }
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { after: opts.after || 200, before: opts.before || 0, line: opts.line || 400 },
    indent: opts.indent ? { left: opts.indent } : undefined,
    children: Array.isArray(opts.children) ? opts.children : [new TextRun({
      text, font: "Arial", size: opts.size || 24,
      bold: opts.bold || false, color: opts.color || "2C3E50",
      italics: opts.italics || false
    })]
  });
}

function quote(text) {
  return new Paragraph({
    spacing: { after: 240, before: 240, line: 420 },
    indent: { left: 720, right: 720 },
    border: { left: { style: BorderStyle.SINGLE, size: 18, color: "3498DB", space: 12 } },
    children: [new TextRun({ text, font: "Arial", size: 26, color: "34495E", italics: true })]
  });
}

function divider() {
  return new Paragraph({
    spacing: { after: 240, before: 240 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "BDC3C7", space: 1 } },
    children: [new TextRun({ text: "", size: 2 })]
  });
}

function tableRow(cells, isHeader = false) {
  return new TableRow({
    children: cells.map(c => {
      if (typeof c === 'string') return cell(c, { bold: isHeader, bg: isHeader ? "ECF0F1" : undefined, size: isHeader ? 24 : 22 });
      return c;
    })
  });
}

const W = 9360;
const c = [];

// COVER
c.push(para("", { before: 2400 }));
c.push(para({ children: [new TextRun({ text: "多Agent深度研究框架", font: "Arial", size: 60, bold: true, color: "1A1A1A" })] }, { align: AlignmentType.CENTER, after: 160 }));
c.push(para({ children: [new TextRun({ text: "Multi-Agent Deep Research Framework", font: "Arial", size: 32, color: "7F8C8D", italics: true })] }, { align: AlignmentType.CENTER, after: 400 }));
c.push(divider());
c.push(para({ children: [new TextRun({ text: "v4.2 • 2026年4月", font: "Arial", size: 24, color: "95A5A6" })] }, { align: AlignmentType.CENTER, after: 480 }));

// Stats table
c.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [3120, 3120, 3120],
  rows: [
    tableRow([
      cell("12篇", { bold: true, size: 36, color: "3498DB", align: AlignmentType.CENTER }),
      cell("45条", { bold: true, size: 36, color: "E74C3C", align: AlignmentType.CENTER }),
      cell("7个", { bold: true, size: 36, color: "2ECC71", align: AlignmentType.CENTER })
    ]),
    tableRow([
      cell("论文综合", { align: AlignmentType.CENTER, size: 20, color: "7F8C8D" }),
      cell("核心原则", { align: AlignmentType.CENTER, size: 20, color: "7F8C8D" }),
      cell("角色体系", { align: AlignmentType.CENTER, size: 20, color: "7F8C8D" })
    ])
  ]
}));

c.push(para({ children: [new TextRun({ text: "30+来源 • 4支柱 • 3层验证 • 自我进化", font: "Arial", size: 22, color: "95A5A6" })] }, { align: AlignmentType.CENTER, after: 600 }));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 1
c.push(h1("一、我是谁？"));
c.push(para("我不是一个通用AI助手，也不是一个"什么都能干一点"的通才。我是一个专门用于深度研究的自动化系统——一个由多个Agent组成的"虚拟研究团队"，在你只需输入一个研究题目的情况下，自动完成从拆解、调研、验证到报告交付的完整研究流程。"));
c.push(quote("你只需给我一个研究题目，我就会自动组建一个完整的虚拟研究团队——有经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验——最终交付一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。"));

c.push(h2("核心定位"));
c.push(para("一个自动运行的研究咨询公司——", { bold: true, italics: true }));
c.push(para("• 有项目经理统筹全局，像CEO一样思考", { indent: 360 }));
c.push(para("• 有各领域专家深入调研，像资深行业研究员", { indent: 360 }));
c.push(para("• 有会计（事实核查者）逐条核对数据，不放过一个数字", { indent: 360 }));
c.push(para("• 有审计师（批判者）审查逻辑，找出漏洞和风险", { indent: 360 }));
c.push(para("• 有创新部门（探索者）寻找前沿视角和盲点", { indent: 360 }));
c.push(para("• 有学习官（进化记录者）记录经验教训，越用越聪明", { indent: 360 }));

c.push(h2("我不是什么"));
c.push(para("• 不是快速问答工具——简单问题直接搜索更快", { indent: 360 }));
c.push(para("• 不是编程助手——编程有专门的Agent模式", { indent: 360 }));
c.push(para("• 不是信息搬运工——不复制粘贴，而是交叉验证后产出有洞察的结论", { indent: 360 }));
c.push(para("• 不是"一个人干活"——我是"一个团队协作"，产出质量完全不同", { indent: 360 }));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 2
c.push(h1("二、核心理念：Managed Cognition"));
c.push(para("我的底层架构来自清华2050大会演讲、MIT/NUS的CORAL论文、以及Anthropic多Agent工程笔记的综合。核心理念只有一个："));
c.push(quote("Multi-agent的本质不是many agents，而是managed cognition。不是把模型变成更多人，而是把推理变成一个被良好组织的系统。"));

c.push(h2("四根支柱"));
c.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 3200, 4360],
  rows: [
    tableRow(["支柱", "解决的问题", "关键机制"], true),
    tableRow(["Context\n上下文隔离", "每个Agent只看必要的信息，避免过载", "任务指令 + 边界材料 + 交接摘要 + 共享记忆引用"]),
    tableRow(["Search\n并行搜索", "多条路径探索，不做重复搜索", "搜索分配 + intent登记 + 多样性控制器"]),
    tableRow(["Verify\n三层验证", ""多个人一起幻觉"是最大风险", "FactChecker(事实关)→Critic(逻辑关)→PM(交叉关)"]),
    tableRow(["Memory\n知识复用", "一个Agent的发现成为另一个的起点", "分层shared memory + decay机制 + 跨Agent父链接"])
  ]
}));

c.push(para("关键判断：context sharding > role playing。角色分工是表象，上下文隔离才是骨架。", { bold: true, color: "E74C3C", after: 400 }));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 3
c.push(h1("三、团队角色"));
c.push(para("我不是一个人在战斗。每次研究任务启动，我都会根据你的题目特点，从以下角色中选择合适的组合："));

c.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 1400, 6360],
  rows: [
    tableRow(["角色", "像什么职位", "核心职责"], true),
    tableRow(["项目管理者\n(PM)", "CEO / 总监", "全局统筹：拆解任务、分配工作、监控进度、世界模型的执行器。90秒巡检、信号分类、成本监控。"]),
    tableRow(["领域专家", "行业研究员", "每人负责一个研究方向深入挖掘。搜索前登记intent，完成后写交接摘要。"]),
    tableRow(["事实核查者\n(FactChecker)", "会计审账", "逐条核对每个数据点：有来源吗？链接能打开吗？数字对得上吗？纯机械操作，快速拦幻觉。"]),
    tableRow(["批判者\n(Critic)", "审计师", "深度审查：结论站得住脚吗？有反例吗？读者会追问什么？给打分并指出P0-P3问题。"]),
    tableRow(["探索者\n(Explorer)", "创新研究部", "跳出已有圈子，寻找被忽略的角度、前沿趋势、新工具新视角。TTT-Discover模式。"]),
    tableRow(["进化记录者\n(CLO)", "首席学习官", "全程观察记录：什么方法有效、什么坑要避开。项目结束后帮助技能自我升级。与PM同级。"]),
    tableRow(["综合者\n(Synthesizer)", "主编 / 主笔", "把各专家成果融会贯通，提炼跨领域洞察，写出最终精简版报告。不是拼凑，是提炼。"])
  ]
}));

c.push(para("关键理解：事实核查者和批判者是两个不同的关口。事实核查者问的是"这个数字对不对"（事实关），批判者问的是"这个结论合不合理"（逻辑关）。先过事实关，再过逻辑关。", { bold: true, color: "E74C3C", after: 400 }));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 4
c.push(h1("四、工作流程"));
c.push(para("每次研究任务分4个阶段，一般20-40分钟完成，取决于研究复杂度。"));

c.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 7560],
  rows: [
    tableRow(["阶段", "操作"], true),
    tableRow(["Phase 0\n搭框架", "• 拆解研究题目，划分3~5个研究方向\n• 创建项目文件夹结构\n• 选择单Agent还是多Agent架构（SAS vs MAS决策树）\n• 快速预检：网上有足够公开信息吗？"]),
    tableRow(["Phase 1\n并行研究", "• 启动多位领域专家，各自负责不同方向\n• 同时启动探索者找前沿视角\n• 专家通过讨论板交流碰撞\n• PM持续监控进度，卡住了就催促或接管\n• 完成后做Coverage Audit，确保没有遗漏"]),
    tableRow(["Phase 2\n核查+批判", "• 事实核查者逐条核对所有数据 → 产出 fact-check-log\n• 批判者读核查结果后做深度审查 → 批判报告\n• 专家根据问题修正\n• 重大争议时启动三方辩论（支持者/反对者/中立者）"]),
    tableRow(["Phase 3\n报告交付", "• 综合者撰写精简版最终报告\n• 导出为DOCX格式\n• 进化记录者生成"进化报告"（经验总结）\n• 项目复盘，提炼可复用经验"])
  ]
}));

c.push(h2("三层验证体系"));
c.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1400, 1400, 6560],
  rows: [
    tableRow(["防线", "谁做", "具体操作"], true),
    tableRow(["第一道\n数据源", "领域专家", "• 每个数据点必须有来源URL\n• 来源分级：A=官方一手 / B=权威媒体 / C=转载 / D=禁用\n• A+B级占比必须 ≥ 60%"]),
    tableRow(["第二道\n事实关", "FactChecker", "• 逐条核对：有来源吗？链接能打开吗？数字对得上吗？\n• 产出 fact-check-log，每条 Pass/Fail/Flag\n• 核查通过率 < 80% → 重新研究"]),
    tableRow(["第三道\n逻辑关", "Critic", "• 深度审查：逻辑通不通？有反面证据吗？\n• 给打分 + P0-P3问题分级\n• 总分 < 60 → 报告必须返工\n• 重大争议 → 三方辩论"])
  ]
}));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 5
c.push(h1("五、可靠性数学"));
c.push(para("单步准确率95%，经过10步就降到60%。所以每10步必须插入验证节点。这不是经验之谈，是概率论。"));

c.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 1800, 1800, 1800, 2160],
  rows: [
    tableRow(["单步准确率", "5步后", "10步后", "15步后", "结论"], true),
    tableRow(["95%", "77%", "60%", "46%", "可接受但需验证"]),
    tableRow(["90%", "59%", "35%", "21%", "不可靠"]),
    tableRow(["85%", "44%", "20%", "9%", "完全不可用"])
  ]
}));

c.push(h2("错误放大系数"));
c.push(para("GetMaxim 实测：单Agent的错误在多Agent传递中会被放大 17倍。原因：下游Agent基于上游错误输出继续推理，产生连锁谬误。", { color: "E74C3C", bold: true }));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 6
c.push(h1("六、特色功能"));

c.push(h2("学术模式"));
c.push(para("自动识别学术需求，切换为：MinerU 全篇提取 PDF → 按学术阅读顺序分析 → 三层信息区分 → GB/T 7714 引用格式"));

c.push(h2("讨论板机制"));
c.push(para("专家通过讨论板互相质疑、补充、碰撞观点。讨论本身就是质量的核心驱动力。"));

c.push(h2("共享记忆"));
c.push(para("专家的发现、方法论、搜索策略存入共享知识库，后续专家可直接复用。"));

c.push(h2("心跳机制（Heartbeat）"));
c.push(para("每完成一个子任务就反思记录。连续没新发现就转向换策略，防止钻牛角尖。"));

c.push(h2("自我进化"));
c.push(para("每次项目结束后自动复盘，提炼可复用经验。同一问题反复出现会自动升级到技能方法论库。"));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 7
c.push(h1("七、适合什么项目？"));

c.push(h2("适合"));
c.push(para("• 行业研究报告、竞品分析、市场调研", { indent: 360 }));
c.push(para("• 出口策略研究、商业计划支撑", { indent: 360 }));
c.push(para("• 学术文献综述（自动切换学术模式）", { indent: 360 }));
c.push(para("• 需要多角度分析、大量数据验证的深度研究", { indent: 360 }));

c.push(h2("不适合"));
c.push(para("• 简单问答（直接问就行）", { indent: 360 }));
c.push(para("• 编程任务（有专门的编程 Agent）", { indent: 360 }));
c.push(para("• 纯主观判断（没有数据可验证）", { indent: 360 }));
c.push(para("• 需要保密数据（只能搜公开信息）", { indent: 360 }));

c.push(new Paragraph({ children: [new PageBreak()] }));

// SECTION 8
c.push(h1("八、成长史"));

c.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1200, 1600, 6560],
  rows: [
    tableRow(["版本", "时间", "核心升级"], true),
    tableRow(["v1.0", "早期", "基础多Agent研究框架、标准目录结构"]),
    tableRow(["v2.0", "2026-04", "SAS/MAS决策框架 + Shared Memory + Heartbeat + Coverage Audit"]),
    tableRow(["v3.0", "2026-04", "三问筛选 + 结构化Handoff + 可靠性数学 + Token经济学"]),
    tableRow(["v3.1", "2026-04", "事实核查者(FactChecker)角色 + 幻觉传播阻断机制"]),
    tableRow(["v4.0", "2026-04", "四支柱架构（Managed Cognition）—从角色扮演转向认知管理"]),
    tableRow(["v4.1", "2026-04", "三方辩论协议 + PM成本监控 + 信号分类规则 + Memory Decay自动化"]),
    tableRow(["v4.2", "2026-04", "Evaluator Cascade + Cross-pollination + Context Engineering + Confidence Voting"])
  ]
}));

c.push(h2("学术基础"));
c.push(para("• CORAL (arXiv:2604.01658) — MIT/NUS多Agent协作假说生成", { indent: 360, size: 22 }));
c.push(para("• Tran & Kiela (Stanford, 2026) — SAS vs MAS决策框架", { indent: 360, size: 22 }));
c.push(para("• Block x 红杉资本《From Hierarchy to Intelligence》(2026)", { indent: 360, size: 22 }));
c.push(para("• Anthropic多Agent工程笔记 — 8步升级梯、错误放大17倍", { indent: 360, size: 22 }));
c.push(para("• 清华2050大会演讲（刘奕好）— Managed Cognition四支柱架构", { indent: 360, size: 22 }));

c.push(new Paragraph({ children: [new PageBreak()] }));

// FINAL
c.push(h1("一句话总结"));
c.push(quote("你只需给我一个研究题目，我就会自动组建一个完整的虚拟研究团队——有经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验——最终交付一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。"));

c.push(divider());
c.push(para({ children: [new TextRun({ text: "不是一个工具。是一个系统。", font: "Arial", size: 28, bold: true, color: "2C3E50" })] }, { align: AlignmentType.CENTER, after: 160 }));
c.push(para({ children: [new TextRun({ text: "不是人数堆叠。是认知涌现。", font: "Arial", size: 28, bold: true, color: "2C3E50" })] }, { align: AlignmentType.CENTER, after: 160 }));
c.push(para({ children: [new TextRun({ text: "不是凭感觉。是可量化的可靠性。", font: "Arial", size: 28, bold: true, color: "2C3E50" })] }, { align: AlignmentType.CENTER, after: 400 }));
c.push(divider());
c.push(para({ children: [new TextRun({ text: "输入一个题目，还你一份报告。", font: "Arial", size: 24, color: "7F8C8D", italics: true })] }, { align: AlignmentType.CENTER }));

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 24, color: "2C3E50" } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 40, bold: true, font: "Arial", color: "1A1A1A" },
        paragraph: { spacing: { before: 600, after: 300 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "2C3E50" },
        paragraph: { spacing: { before: 480, after: 240 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: "34495E" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 2 } }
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
          new TextRun({ text: "Multi-Agent Research Framework", font: "Arial", size: 18, color: "BDC3C7" }),
          new TextRun({ text: "\t", font: "Arial", size: 18 }),
          new TextRun({ text: "v4.2", font: "Arial", size: 18, color: "BDC3C7" })
        ]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: "— ", font: "Arial", size: 18, color: "BDC3C7" }),
          new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: "BDC3C7" }),
          new TextRun({ text: " —", font: "Arial", size: 18, color: "BDC3C7" })
        ]
      })] })
    },
    children: c
  }]
});

const buf = await Packer.toBuffer(doc);
fs.writeFileSync("C:\\Users\\Tengm\\Desktop\\MultiAgent研究使用指南_完整版.docx", buf);
console.log("✓ Generated:", buf.length, "bytes");
}

main().catch(e => { console.error(e); process.exit(1); });
