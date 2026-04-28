const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType, PageNumber,
  PageBreak, TabStopType, TabStopPosition,
  SectionType
} = require('docx');

async function main() {
const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(text, opts = {}) {
  return new TableCell({
    borders,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    shading: opts.bg ? { fill: opts.bg, type: ShadingType.CLEAR } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      children: [new TextRun({
        text, font: "Arial", size: opts.size || 22,
        bold: opts.bold || false, color: opts.color || "333333"
      })]
    })]
  });
}

function heading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, font: "Arial", size: 32, bold: true, color: "1A1A2E" })],
    spacing: { before: 400, after: 200 }
  });
}

function heading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, font: "Arial", size: 28, bold: true, color: "16213E" })],
    spacing: { before: 300, after: 150 }
  });
}

function heading3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    children: [new TextRun({ text, font: "Arial", size: 24, bold: true, color: "0F3460" })],
    spacing: { before: 200, after: 100 }
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { after: opts.after || 120, before: opts.before || 0, line: opts.line || 360 },
    indent: opts.indent ? { left: opts.indent } : undefined,
    children: Array.isArray(opts.children)
      ? opts.children
      : [new TextRun({
          text, font: "Arial", size: opts.size || 24,
          bold: opts.bold || false, color: opts.color || "333333",
          italics: opts.italics || false
        })]
  });
}

function bulleted(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 80, line: 320 },
    children: [new TextRun({ text, font: "Arial", size: 24, color: "333333" })]
  });
}

function tableRow(cells, isHeader = false) {
  return new TableRow({
    children: cells.map(c => {
      if (typeof c === 'string') return cell(c, { bold: isHeader, bg: isHeader ? "E8F0FE" : undefined });
      return c;
    })
  });
}

const CONTENT_WIDTH = 9360;

// Build all sections
const children = [];

// ===== TITLE PAGE =====
children.push(para("", { before: 2800 }));
children.push(para({ children: [
  new TextRun({ text: "多 Agent 深度研究报告", font: "Arial", size: 52, bold: true, color: "1A1A2E" })
]}, { align: AlignmentType.CENTER }));
children.push(para({ children: [
  new TextRun({ text: "技能使用说明书", font: "Arial", size: 40, bold: true, color: "16213E" })
]}, { align: AlignmentType.CENTER, after: 400 }));
children.push(para({ children: [
  new TextRun({ text: "让小白也能理解的多智能体研究框架", font: "Arial", size: 28, italics: true, color: "666666" })
]}, { align: AlignmentType.CENTER, after: 800 }));
children.push(para({ children: [
  new TextRun({ text: "v3.1 — 2026年4月", font: "Arial", size: 24, color: "999999" })
]}, { align: AlignmentType.CENTER }));
children.push(para("", { before: 600 }));
children.push(para({ children: [new TextRun({
  children: [
    new TextRun({ text: "适用对象", font: "Arial", size: 22, bold: true, color: "666666" }),
    new TextRun({ text: "  │  需要撰写深度研究报告的非技术用户", font: "Arial", size: 22, color: "666666" })
  ]
})]}, { align: AlignmentType.CENTER }));
children.push(para({ children: [new TextRun({
  children: [
    new TextRun({ text: "使用方式", font: "Arial", size: 22, bold: true, color: "666666" }),
    new TextRun({ text: "  │  在 Claude Code 中输入研究题目即可启动", font: "Arial", size: 22, color: "666666" })
  ]
})]}, { align: AlignmentType.CENTER }));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 1: Core Purpose =====
children.push(heading1("一、这个技能是什么？"));

children.push(para("想象你要写一份“中国新能源汽车行业研究报告”。一个人做的话，你需要自己搜资料、分析数据、核对事实、写报告——耗时耗力，还容易出错。", { after: 160 }));

children.push(para("这个技能做的就是："));
children.push(para({ children: [
  new TextRun({ text: "你只需要给它一个研究题目，它就会自动组建一个完整的“虚拟研究团队”，包括项目经理、各领域专家、数据核查员、审计师、创新调查员、学习官和主编，各自分工协作，最终交给你一份有数据、有来源、有多角度分析的研究报告。", font: "Arial", size: 26, bold: true, color: "0F3460" })
]}, { align: AlignmentType.CENTER, after: 300, before: 200, line: 400 }));

children.push(heading2("它解决的三个核心痛点"));

children.push(bulleted("研究报告需要大量数据收集和交叉验证，一个人做容易遗漏或出错"));
children.push(bulleted("AI 容易“一本正经地胡说八道”（编造数据、自圆其说），这个技能有多层防线来防止"));
children.push(bulleted("研究报告需要多角度分析，单一视角容易片面"));

// ===== SECTION 2: Roles =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("二、团队里有哪些角色？"));

children.push(para("每个角色就像一家研究咨询公司里的不同员工。它们各自有明确的职责，共同完成一个研究项目。"));

// Role table
children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [1600, 1800, 5960],
  rows: [
    tableRow(["角色", "像什么职位", "具体干什么"], true),
    tableRow([
      "项目管理者\n（PM）",
      "项目经理 / CEO",
      "全局统筹：拆解任务、分配工作、监控进度、做决策、向你实时推送进度。是整个团队的“大脑”。"
    ]),
    tableRow([
      "领域专家",
      "行业研究员",
      "每人负责一个研究方向（如市场规模、竞品分析、政策法规），深入挖掘数据和信息。"
    ]),
    tableRow([
      "事实核查者\n（FactChecker）",
      "会计审账",
      "逐条核对每个数据：这个数字有来源吗？链接能打开吗？原文和报告里的数字一致吗？纯机械操作，速度快。"
    ]),
    tableRow([
      "批判者\n（Critic）",
      "审计师",
      "在事实核查之后做深度审查：结论站得住脚吗？有没有反例？逻辑通不通？给报告打分并指出问题。"
    ]),
    tableRow([
      "探索者\n（Explorer）",
      "创新研究部",
      "跳出团队已有的研究圈子，寻找被忽略的角度、前沿趋势、新工具新视角。也可能给其他板块“查漏补缺”。"
    ]),
    tableRow([
      "进化记录者",
      "首席学习官（CLO）",
      "全程旁观记录：什么方法有效、什么坑要避开。项目结束后帮助技能“自我升级”。"
    ]),
    tableRow([
      "综合者\n（Synthesizer）",
      "主编 / 主笔",
      "把各专家的成果融会贯通，提炼跨领域的洞察，写出最终的精简版报告。不是“拼凑”，而是“提炼”。"
    ])
  ]
}));

children.push(para("", { after: 200 }));

children.push(para({ children: [
  new TextRun({ text: "关键理解：", font: "Arial", size: 24, bold: true, color: "0F3460" }),
  new TextRun({ text: " 事实核查者和批判者是两个不同的关口。事实核查者问的是“这个数字对不对”（事实关），批判者问的是“这个结论合不合理”（逻辑关）。先过事实关，再过逻辑关。", font: "Arial", size: 24, color: "333333" })
]}, { italics: true, indent: 400 }));

// ===== SECTION 3: Output =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("三、最终产出长什么样？"));

children.push(para("最终产出的是一套结构化的项目文件夹。你最需要关注的是最终报告，其他文件是研究过程的副产品，供需要深究的人查阅。"));

children.push(heading2("文件夹结构"));

children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [3000, 6360],
  rows: [
    tableRow(["文件夹", "里面是什么"], true),
    tableRow(["00_研究规划/", "项目管理的“指挥部”——研究计划、进度追踪、专家讨论记录、状态监控、经验学习日志"]),
    tableRow(["01~05_各研究板块/", "各专家的详细研究成果——市场规模、竞品分析、政策法规等板块的深度数据和分析"]),
    tableRow(["06~07_横向与综合/", "跨领域穿透分析 + 探索者发现的前沿视角"]),
    tableRow(["08_质量控制/", "事实核查记录、批判报告——记录所有发现的问题和修正意见"]),
    tableRow(["09_最终报告/", "你最终要看的东西——精简版研究报告 + 经验总结报告"])
  ]
}));

// ===== SECTION 4: Strengths =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("四、它擅长什么？"));

children.push(heading2("1. 防“胡说八道”的能力非常强"));
children.push(para("有五道防线防止AI编造数据："));
children.push(bulleted("禁止用“训练记忆”编造，每个数据必须有来源URL"));
children.push(bulleted("来源分级管理：A=官方一手 / B=权威媒体 / C=转载 / D=不可用，报告中A+B级必须占60%以上"));
children.push(bulleted("事实核查者逐条验证：链接能打开吗？数字对得上吗？"));
children.push(bulleted("批判者深度审查：逻辑通不通？有没有反例？"));
children.push(bulleted("遇到重大争议时，启动“三方辩论”：支持者、反对者、中立者分别找证据"));

children.push(heading2("2. 多视角碰撞产生新洞察"));
children.push(para("不同领域的专家并行研究，通过讨论板互相质疑和补充，能产生单一视角得不到的跨领域洞察。比如市场专家发现的趋势，可能被竞品专家质疑，最终得到更准确的结论。"));

children.push(heading2("3. 每条数据可追溯"));
children.push(para("报告中的每个数字、每个排名、每个比例都标注了来源URL。你可以点开链接直接核对原文，不像一些AI生成的报告只有结论没有依据。"));

children.push(heading2("4. 越用越聪明（自我进化）"));
children.push(para("每次项目结束后自动复盘：什么方法有效（记录为LRN）、什么坑要避开（记录为ERR）。如果同一个问题反复出现，会自动建议升级到技能的“方法论库”。下次使用时，它会比上次更准。"));

children.push(heading2("5. 支持学术模式"));
children.push(para("如果涉及学术论文，自动切换：专业工具提取PDF全文、按学术阅读顺序分析、三层信息区分法、自动生成GB/T 7714标准引用格式。"));

children.push(heading2("6. 全程透明，不用干等"));
children.push(para("PM会不断向你推送进度消息：“启动了市场专家”、“竞品板块完成，核心发现是…”、“发现意外线索”。你不用盯着屏幕干等。"));

// ===== SECTION 5: Limitations =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("五、它不擅长什么？"));

children.push(heading2("1. 不是“快”的代名词"));
children.push(para("多Agent并行研究比单干更耗时间和资源（token消耗可能是单Agent的3到15倍）。简单的问题用单Agent更快。这个技能为“深度”设计，不是为“速度”。"));

children.push(heading2("2. 只能搜到公开信息"));
children.push(para("如果研究对象在网上几乎没有公开资料（搜索结果很少），它会在报告中诚实地标注“信息不足”，但不会编造。所以对于非常冷门、保密性强的主题，效果有限。"));

children.push(heading2("3. Agent可能“卡住”"));
children.push(para("研究显示，部署的AI Agent中只有约15%能顺利完成任务，85%需要迭代或干预。所以项目经理有监控和接管机制，但你要理解“失败是常态”。"));

children.push(heading2("4. 长任务可靠性会下降"));
children.push(para("每经过10个步骤，整体可靠性会降到约60%。技能在流程中设计了强制的核查节点来“打断”错误传播，但这仍意味着越复杂的研究越需要人工审查。"));

children.push(heading2("5. 报告字数容易超标"));
children.push(para("特别是学术模式下，专家写起来容易失控。虽然有字数检查机制，但仍有超标风险。"));

// ===== SECTION 6: Suitable / Unsuitable =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("六、适合 vs 不适合的项目"));

children.push(heading2("适合的项目类型"));
children.push(para("简单判断标准：你的问题是不是需要搜很多资料、验证很多数据、从多个角度看？如果是，就很适合。"));

children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [2000, 7360],
  rows: [
    tableRow(["项目类型", "举例"], true),
    tableRow(["行业研究报告", "“中国新能源汽车行业趋势分析”、“全球游泳池机器人市场规模”"]),
    tableRow(["竞品分析", "“主要竞争对手的产品、定价、策略对比”"]),
    tableRow(["市场调研", "“某产品在东南亚市场的可行性”、“澳大利亚池清洁机器人出口机会”"]),
    tableRow(["出口策略研究", "“某产品出口到欧盟的合规要求和市场机会”"]),
    tableRow(["商业计划支撑", "为商业决策提供数据支撑和市场论证"]),
    tableRow(["学术文献综述", "论文的文献综述和实证分析（学术模式下）"])
  ]
}));

children.push(para("", { after: 200 }));

children.push(heading2("不适合的项目类型"));

children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [2000, 7360],
  rows: [
    tableRow(["项目类型", "为什么不适合"], true),
    tableRow(["简单问答", "如“什么是区块链”——直接问就行，不需要组团队"]),
    tableRow(["编程/写代码", "有专门的编程Agent模式，不需要研究框架"]),
    tableRow(["纯主观判断", "如“这个设计好看吗”——没有数据可验证"]),
    tableRow(["需要保密数据", "这个技能只能搜公开信息，无法访问企业内部数据"]),
    tableRow(["追求速度不追求深度", "快速确认某个信息的话，直接搜索更快"])
  ]
}));

// ===== SECTION 7: Quality Control =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("七、质量怎么控制？三道防线"));

children.push(heading2("第一道：数据源管理"));
children.push(bulleted("每个数据点必须有来源URL，没有就删除或标注“信息不足”"));
children.push(bulleted("来源分级：A级=官方一手 / B级=权威媒体 / C级=转载 / D级=禁用"));
children.push(bulleted("报告中A+B级来源占比必须 ≥ 60%"));
children.push(bulleted("禁止使用百度百科、AI摘要等不可溯源的页面"));

children.push(heading2("第二道：事实核查者（过“事实关”）"));
children.push(para("逐条、机械地核对所有数据："));

children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [1500, 3500, 4360],
  rows: [
    tableRow(["检查项", "问的是什么", "结果"], true),
    tableRow(["有来源吗？", "这个数字有对应的来源URL吗？", "无URL → 标记“无来源”"]),
    tableRow(["能打开吗？", "来源链接能正常访问吗？", "404/超时 → 标记“来源失效”"]),
    tableRow(["对得上吗？", "原文中的数字和报告里的一致吗？", "不一致 → 标记“数据不一致”"]),
    tableRow(["级别够吗？", "来源级别是否足够权威？", "D级核心数据 → 标记“级别不足”"])
  ]
}));

children.push(para("", { after: 100 }));

children.push(heading2("第三道：批判者（过“逻辑关”）"));
children.push(para("读事实核查结果后做深度审查："));
children.push(bulleted("逻辑通不通？结论是否依赖未证明的前提？"));
children.push(bulleted("有没有反面证据被忽略了？"));
children.push(bulleted("报告打分：P0=必须修 / P1=建议修 / P2=次要 / P3=文风"));
children.push(bulleted("总分低于60分→报告必须返工，不能交付"));
children.push(bulleted("重大争议→启动三方辩论（支持者/反对者/中立者）"));

// ===== SECTION 8: Workflow =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("八、典型工作流程：从零到交付"));

children.push(para("整个过程分4个阶段，一般20–40分钟完成（取决于研究复杂度）。"));

children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [1800, 7560],
  rows: [
    tableRow(["阶段", "做什么"], true),
    tableRow([
      "Phase 0\n搭框架",
      "• 拆解研究题目，划分3~5个研究方向\n• 创建项目文件夹结构（进度追踪、讨论板等）\n• 快速预检：网上有没有足够的公开信息支撑研究？"
    ]),
    tableRow([
      "Phase 1\n并行研究",
      "• 启动多位“领域专家”，各自负责不同方向\n• 同时启动“探索者”找前沿视角和补充线索\n• 专家之间通过讨论板交流碰撞\n• PM持续监控进度，卡住了就催促或接管\n• 完成后做“覆盖率审计”，确保没有遗漏"
    ]),
    tableRow([
      "Phase 2\n核查+批判",
      "• 事实核查者逐条核对所有数据\n• 批判者读核查结果后做深度审查，出具批判报告\n• 专家根据批判报告修正问题"
    ]),
    tableRow([
      "Phase 3\n写报告+交付",
      "• 综合者撰写精简版最终报告\n• 导出为DOCX格式\n• 进化记录者生成“进化报告”（经验总结）\n• 项目复盘，提炼可复用经验"
    ])
  ]
}));

// ===== SECTION 9: Special Features =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("九、特殊功能亮点"));

children.push(heading2("1. 学术模式"));
children.push(para("自动识别学术需求（你提供了PDF、题目含“文献综述”等关键词），然后自动切换："));
children.push(bulleted("MinerU全篇提取PDF内容（含公式、表格）"));
children.push(bulleted("按学术阅读顺序分析：摘要→数据表格→稳健性检验→结论"));
children.push(bulleted("三层信息区分法：论文声称的 / 数据证明的 / 我推断的"));
children.push(bulleted("自动生成GB/T 7714标准引用格式"));

children.push(heading2("2. 讨论板机制"));
children.push(para("专家之间不是各干各的，而是通过共享讨论板互相质疑、补充、碰撞观点。这是研究型Agent和编程型Agent最大的区别——讨论本身就是质量的核心驱动力。"));

children.push(heading2("3. 共享记忆"));
children.push(para("专家的研究发现、方法论、搜索策略都存入共享知识库，后面的专家可以直接复用，避免重复劳动。"));

children.push(heading2("4. 心跳机制（Heartbeat）"));
children.push(para("每完成一个子任务就“反思”记录。连续没新发现就“转向”换策略，防止AI钻牛角尖。"));

children.push(heading2("5. 三问筛选框架"));
children.push(para("在决定是否用多Agent之前，先问三个问题：能拆分吗？能验证吗？能复用吗？如果有一个答案是“否”，就退回单Agent模式，省时省钱。"));

children.push(heading2("6. 可靠性数学模型"));
children.push(para("有明确的数学模型来衡量风险：单步准确率95%，经过10步就降到60%。所以每10步必须插入验证节点，不是凭感觉。"));

// ===== SECTION 10: Summary =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("十、一句话总结"));

children.push(para({ children: [
  new TextRun({ text: "这个技能就像一个自动运行的研究咨询公司——有项目经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验教训。", font: "Arial", size: 26, color: "0F3460" })
]}, { line: 420, after: 200 }));

children.push(para({ children: [
  new TextRun({ text: "你只需要给它一个研究题目，它就能交给你一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。", font: "Arial", size: 26, color: "0F3460" })
]}, { line: 420, after: 400 }));

children.push(para({ children: [
  new TextRun({ text: "适合：", font: "Arial", size: 24, bold: true, color: "666666" }),
  new TextRun({ text: "需要深度调研、数据验证、多角度分析的研究项目", font: "Arial", size: 24, color: "666666" })
]}, { after: 100 }));

children.push(para({ children: [
  new TextRun({ text: "不适合：", font: "Arial", size: 24, bold: true, color: "666666" }),
  new TextRun({ text: "简单问答、编程、纯主观判断、需要保密数据的场景", font: "Arial", size: 24, color: "666666" })
]}, { after: 400 }));

children.push(para({ children: [
  new TextRun({ text: "使用方法：", font: "Arial", size: 24, bold: true, color: "666666" }),
  new TextRun({ text: "在 Claude Code 中输入研究题目即可启动", font: "Arial", size: 24, color: "666666" })
]}, { after: 400 }));

// Build document
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "1A1A2E" },
        paragraph: { spacing: { before: 300, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "16213E" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: "0F3460" },
        paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 2 } },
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
          new TextRun({ text: "多Agent深度研究技能使用说明书", font: "Arial", size: 18, color: "999999" }),
          new TextRun({ text: "\t", font: "Arial", size: 18 }),
          new TextRun({ text: "v3.1", font: "Arial", size: 18, color: "999999" })
        ]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "— ", font: "Arial", size: 18, color: "999999" }), new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: "999999" }), new TextRun({ text: " —", font: "Arial", size: 18, color: "999999" })]
      })] })
    },
    children
  }]
});

const buf = await Packer.toBuffer(doc);
fs.writeFileSync("C:\\Users\\Tengm\\Desktop\\MultiAgent研究技能使用说明书.docx", buf);
console.log("Written", buf.length, "bytes");
}
main().catch(e => { console.error(e); process.exit(1); });
