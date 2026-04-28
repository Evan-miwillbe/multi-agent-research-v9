const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType, PageNumber,
  PageBreak, TabStopType, TabStopPosition
} = require('docx');

async function main() {
const border = { style: BorderStyle.SINGLE, size: 1, color: "E0E0E0" };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(text, opts = {}) {
  return new TableCell({
    borders,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    shading: opts.bg ? { fill: opts.bg, type: ShadingType.CLEAR } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      children: [new TextRun({
        text, font: "Arial", size: opts.size || 22,
        bold: opts.bold || false, color: opts.color || "191919"
      })]
    })]
  });
}

function heading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, font: "Arial", size: 36, bold: true, color: "191919" })],
    spacing: { before: 480, after: 240 }
  });
}

function heading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, font: "Arial", size: 28, bold: true, color: "191919" })],
    spacing: { before: 360, after: 180 }
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { after: opts.after || 160, before: opts.before || 0, line: opts.line || 360 },
    indent: opts.indent ? { left: opts.indent } : undefined,
    children: Array.isArray(opts.children)
      ? opts.children
      : [new TextRun({
          text, font: "Arial", size: opts.size || 24,
          bold: opts.bold || false, color: opts.color || "191919"
        })]
  });
}

function bulleted(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 100, line: 340 },
    children: [new TextRun({ text, font: "Arial", size: 24, color: "191919" })]
  });
}

function tableRow(cells, isHeader = false) {
  return new TableRow({
    children: cells.map(c => {
      if (typeof c === 'string') return cell(c, { bold: isHeader, bg: isHeader ? "F7F7F7" : undefined });
      return c;
    })
  });
}

const CONTENT_WIDTH = 9360;
const children = [];

// ===== COVER =====
children.push(para("", { before: 3200 }));
children.push(para({ children: [
  new TextRun({ text: "Multi-Agent Research", font: "Arial", size: 56, bold: true, color: "191919" })
]}, { align: AlignmentType.CENTER, after: 160 }));
children.push(para({ children: [
  new TextRun({ text: "使用指南", font: "Arial", size: 44, color: "191919" })
]}, { align: AlignmentType.CENTER, after: 600 }));
children.push(para({ children: [
  new TextRun({ text: "让 AI 团队为你完成深度研究", font: "Arial", size: 26, color: "666666" })
]}, { align: AlignmentType.CENTER, after: 1200 }));
children.push(para({ children: [
  new TextRun({ text: "Version 4.2  •  2026年4月", font: "Arial", size: 22, color: "999999" })
]}, { align: AlignmentType.CENTER }));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== SECTION 1 =====
children.push(heading1("这是什么"));
children.push(para("一个能自动组建虚拟研究团队的 AI 技能。你给它一个研究题目，它会启动项目经理、领域专家、事实核查员、批判者、探索者等多个角色，各自分工协作，最终交付一份有数据支撑、有来源可查、经过多层验证的研究报告。"));
children.push(para("不是简单的 AI 写报告，而是一个有组织架构、有质量控制、会自我进化的研究系统。"));

// ===== SECTION 2 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("核心理念：Managed Cognition"));
children.push(para("Multi-agent 的本质不是"很多 AI"，而是"被良好组织的推理系统"。"));
children.push(para("四个支柱："));
children.push(bulleted("Context — 每个 Agent 只看必要信息，避免信息过载"));
children.push(bulleted("Search — 探索多条路径，不做重复搜索"));
children.push(bulleted("Verify — 把候选答案转化为可验证的证据"));
children.push(bulleted("Memory — 一个 Agent 的发现成为另一个的起点"));

// ===== SECTION 3 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("团队角色"));

children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [1800, 7560],
  rows: [
    tableRow(["角色", "职责"], true),
    tableRow(["PM（项目经理）", "全局统筹、拆解任务、监控进度、做决策、实时推送进度给你"]),
    tableRow(["领域专家", "各自负责一个研究方向，深入挖掘数据和信息"]),
    tableRow(["事实核查者", "逐条核对数据：有来源吗？能打开吗？数字对得上吗？"]),
    tableRow(["批判者", "深度审查：逻辑通不通？有没有反例？给报告打分"]),
    tableRow(["探索者", "跳出已有圈子，寻找前沿视角和被忽略的角度"]),
    tableRow(["进化记录者（CLO）", "全程记录经验教训，项目结束后帮助技能自我升级"]),
    tableRow(["综合者", "融会贯通各专家成果，提炼跨领域洞察，撰写最终报告"])
  ]
}));

// ===== SECTION 4 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("质量控制：三道防线"));

children.push(heading2("第一道：数据源管理"));
children.push(bulleted("每个数据必须有来源 URL"));
children.push(bulleted("来源分级：A=官方一手 / B=权威媒体 / C=转载 / D=禁用"));
children.push(bulleted("报告中 A+B 级来源占比必须 ≥ 60%"));

children.push(heading2("第二道：事实核查（过事实关）"));
children.push(bulleted("逐条核对：来源能打开吗？数字一致吗？级别够吗？"));
children.push(bulleted("产出 fact-check-log，标记 Pass/Fail/Flag"));

children.push(heading2("第三道：批判者（过逻辑关）"));
children.push(bulleted("读事实核查结果后做深度审查"));
children.push(bulleted("打分：P0=必须修 / P1=建议修 / P2=次要 / P3=文风"));
children.push(bulleted("总分 < 60 → 报告返工"));
children.push(bulleted("重大争议 → 启动三方辩论"));

// ===== SECTION 5 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("工作流程"));

children.push(new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: [1600, 7760],
  rows: [
    tableRow(["阶段", "做什么"], true),
    tableRow(["Phase 0\n框架设计", "拆解研究题目、划分板块、创建项目结构、快速预检信息充分性"]),
    tableRow(["Phase 1\n并行研究", "启动多位专家并行研究、探索者补充、讨论板碰撞、PM 监控进度"]),
    tableRow(["Phase 2\n核查批判", "事实核查者逐条验证、批判者深度审查、专家修正问题"]),
    tableRow(["Phase 3\n报告交付", "综合者撰写报告、导出 DOCX、进化记录者生成经验总结"])
  ]
}));

// ===== SECTION 6 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("适合什么项目"));

children.push(heading2("适合"));
children.push(bulleted("行业研究报告、竞品分析、市场调研"));
children.push(bulleted("出口策略研究、商业计划支撑"));
children.push(bulleted("学术文献综述（自动切换学术模式）"));
children.push(bulleted("需要多角度分析、大量数据验证的深度研究"));

children.push(heading2("不适合"));
children.push(bulleted("简单问答（直接问就行）"));
children.push(bulleted("编程任务（有专门的编程 Agent）"));
children.push(bulleted("纯主观判断（没有数据可验证）"));
children.push(bulleted("需要保密数据（只能搜公开信息）"));

// ===== SECTION 7 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("特色功能"));

children.push(heading2("学术模式"));
children.push(para("自动识别学术需求，切换为：MinerU 全篇提取 PDF → 按学术阅读顺序分析 → 三层信息区分 → GB/T 7714 引用格式"));

children.push(heading2("讨论板机制"));
children.push(para("专家通过讨论板互相质疑、补充、碰撞观点。讨论本身就是质量的核心驱动力。"));

children.push(heading2("共享记忆"));
children.push(para("专家的发现、方法论、搜索策略存入共享知识库，后续专家可直接复用。"));

children.push(heading2("心跳机制"));
children.push(para("每完成一个子任务就反思记录。连续没新发现就转向换策略，防止钻牛角尖。"));

children.push(heading2("自我进化"));
children.push(para("每次项目结束后自动复盘，提炼可复用经验。同一问题反复出现会自动升级到技能方法论库。"));

// ===== SECTION 8 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("局限性"));

children.push(bulleted("不是"快"的代名词 — token 消耗是单 Agent 的 3-15 倍"));
children.push(bulleted("只能搜到公开信息 — 冷门主题效果有限"));
children.push(bulleted("Agent 可能卡住 — 约 15% 顺利完成，85% 需要迭代"));
children.push(bulleted("长任务可靠性下降 — 每 10 步降到 60%，需要验证节点"));
children.push(bulleted("报告字数容易超标 — 特别是学术模式"));

// ===== SECTION 9 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(heading1("使用方法"));

children.push(para("在 Claude Code 中输入研究题目即可启动。例如："));
children.push(para(""帮我研究中国新能源汽车行业趋势"", { indent: 720, color: "666666" }));
children.push(para(""分析全球游泳池机器人市场规模和竞争格局"", { indent: 720, color: "666666" }));
children.push(para(""某产品出口到澳大利亚的市场机会和合规要求"", { indent: 720, color: "666666" }));

children.push(para("", { after: 240 }));
children.push(para("PM 会实时推送进度消息，你不用盯着屏幕等。最终产出在项目文件夹的 09_最终报告/ 目录。"));

// ===== FOOTER =====
children.push(para("", { before: 600 }));
children.push(para({ children: [
  new TextRun({ text: "详细技术文档见 SKILL.md", font: "Arial", size: 20, color: "999999" })
]}, { align: AlignmentType.CENTER }));

// Build document
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 24, color: "191919" } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "191919" },
        paragraph: { spacing: { before: 480, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "191919" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 1 } },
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
fs.writeFileSync("C:\\Users\\Tengm\\Desktop\\MultiAgent研究使用指南_v4.2.docx", buf);
console.log("✓ Written to Desktop:", buf.length, "bytes");
}

main().catch(e => { console.error(e); process.exit(1); });
