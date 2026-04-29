const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel,
  BorderStyle, WidthType, ShadingType, PageNumber, PageBreak,
  TabStopType, TabStopPosition
} = require('docx');

async function main() {
// ── Anthropic-inspired palette ──
const ACCENT  = "C44536";  // warm coral — key highlights
const NAVY    = "1D1D1F";   // near-black — heading text (Apple-like)
const SLATE   = "424245";   // dark gray — subtitle / emphasis
const BODY    = "1D1D1F";   // body text
const GRAY    = "6E6E73";   // secondary text (Apple gray)
const LIGHT   = "AEAEB2";   // light gray — dividers
const WHITE   = "FFFFFF";
const T_HEAD  = "F5F5F7";   // table header bg (Apple light)
const T_ALT   = "FAFAFA";   // table alt row
const BORDER  = "D2D2D7";   // table border

// Border helper
const bdr = { style: BorderStyle.SINGLE, size: 1, color: BORDER };
const borders = { top: bdr, bottom: bdr, left: bdr, right: bdr };

function cell(text, opts = {}) {
  const paras = [];
  if (typeof text === 'string') {
    paras.push(new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      spacing: { after: opts.after || 40, before: opts.before || 0 },
      children: [new TextRun({
        text, font: opts.font || "Microsoft YaHei",
        size: opts.size || 22, bold: !!opts.bold,
        color: opts.color || BODY, italics: !!opts.italic
      })]
    }));
  } else {
    paras.push(text);
  }
  return new TableCell({
    borders,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    shading: opts.bg ? { fill: opts.bg, type: ShadingType.CLEAR } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: paras
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 500, after: 200 },
    children: [new TextRun({ text, font: "Microsoft YaHei", size: 34, bold: true, color: NAVY })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 320, after: 140 },
    children: [new TextRun({ text, font: "Microsoft YaHei", size: 28, bold: true, color: NAVY })]
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { after: opts.after ?? 160, before: opts.before || 0, line: opts.line || 360 },
    indent: opts.indent ? { left: opts.indent } : undefined,
    children: [new TextRun({
      text, font: opts.font || "Microsoft YaHei",
      size: opts.size || 24, bold: !!opts.bold,
      color: opts.color || BODY, italics: !!opts.italic
    })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 100, line: 340 },
    children: [new TextRun({ text, font: "Microsoft YaHei", size: 24, color: BODY })]
  });
}

function row(cells, header = false) {
  return new TableRow({
    children: cells.map((c, i) => {
      if (typeof c === 'string') {
        return cell(c, {
          bold: header,
          bg: header ? T_HEAD : (i % 2 === 1 && !header ? T_ALT : undefined),
          size: header ? 22 : 22
        });
      }
      return c;
    })
  });
}

function divider() {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 300, before: 100 },
    children: [new TextRun({ text: "───", font: "Microsoft YaHei", size: 16, color: ACCENT })]
  });
}

function quote(text) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: 600 },
    spacing: { before: 200, after: 200, line: 380 },
    children: [new TextRun({
      text, font: "Microsoft YaHei", size: 26,
      color: SLATE, italics: true
    })]
  });
}

const W = 8600; // table width
const children = [];

// ═══════════════════════════════════════════════
// COVER PAGE
// ═══════════════════════════════════════════════
children.push(p("", { before: 1600 }));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 60 },
  children: [new TextRun({
    text: "多Agent深度研究框架", font: "Microsoft YaHei",
    size: 56, bold: true, color: NAVY
  })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 60 },
  children: [new TextRun({
    text: "Multi-Agent Deep Research Framework", font: "Microsoft YaHei",
    size: 28, italics: true, color: GRAY
  })]
}));
children.push(divider());
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 500 },
  children: [new TextRun({
    text: "v5.1  •  2026年4月", font: "Microsoft YaHei",
    size: 24, color: LIGHT
  })]
}));

// Key stats
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2000, 2000, 2000, 2000],
  rows: [row([
    { children: [p("647行", { align: AlignmentType.CENTER, bold: true, size: 36, color: NAVY })], borders, width: { size: 2000, type: WidthType.DXA }, shading: { fill: T_HEAD, type: ShadingType.CLEAR }, margins: { top: 120, bottom: 120, left: 80, right: 80 } },
    { children: [p("13个", { align: AlignmentType.CENTER, bold: true, size: 36, color: ACCENT })], borders, width: { size: 2000, type: WidthType.DXA }, shading: { fill: T_HEAD, type: ShadingType.CLEAR }, margins: { top: 120, bottom: 120, left: 80, right: 80 } },
    { children: [p("7+1", { align: AlignmentType.CENTER, bold: true, size: 36, color: NAVY })], borders, width: { size: 2000, type: WidthType.DXA }, shading: { fill: T_HEAD, type: ShadingType.CLEAR }, margins: { top: 120, bottom: 120, left: 80, right: 80 } },
    { children: [p("6道门", { align: AlignmentType.CENTER, bold: true, size: 36, color: NAVY })], borders, width: { size: 2000, type: WidthType.DXA }, shading: { fill: T_HEAD, type: ShadingType.CLEAR }, margins: { top: 120, bottom: 120, left: 80, right: 80 } },
  ])]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 80, after: 600 },
  children: [new TextRun({
    text: "精简 53%  •  角色体系  •  四支柱  •  三层验证  •  自我进化  •  强制门禁",
    font: "Microsoft YaHei", size: 20, color: LIGHT
  })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §1 我是谁
// ═══════════════════════════════════════════════
children.push(h1("一"));
children.push(h2("我是谁？"));

children.push(quote("我不是一个通用AI助手。我是一个专门用于深度研究的自动化系统——一个由多个Agent组成的虚拟研究团队，在你只需输入一个研究题目的情况下，自动完成从拆解、调研、验证到报告交付的完整流程。"));

children.push(h2("核心定位"));
children.push(bullet("一个自动运行的研究咨询公司——有项目经理（PM）统筹全局，像CEO一样思考"));
children.push(bullet("有各领域专家深入调研，像资深行业研究员"));
children.push(bullet("有会计（FactChecker）逐条核对数据，不放过一个数字"));
children.push(bullet("有审计师（Critic）审查逻辑，找出漏洞和风险"));
children.push(bullet("有创新部门（Explorer）寻找前沿视角和盲点"));
children.push(bullet("有首席学习官（CLO）记录经验教训，让系统越用越聪明"));
children.push(bullet("有调度者（主CC）组建团队、主持讨论、转达消息"));

children.push(h2("我不是什么"));
children.push(bullet("不是快速问答工具——简单问题直接搜索更快"));
children.push(bullet("不是编程助手——编程有专门的Agent模式"));
children.push(bullet("不是信息搬运工——不复制粘贴，而是交叉验证后产出有洞察的结论"));
children.push(bullet("不是一个人干活——我是团队协作，产出质量完全不同"));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §2 核心理念
// ═══════════════════════════════════════════════
children.push(h1("二"));
children.push(h2("我的核心理念"));

children.push(new Paragraph({
  spacing: { after: 200, line: 380 },
  children: [new TextRun({
    text: "Managed Cognition：管理认知，不是管理人",
    font: "Microsoft YaHei", size: 28, bold: true, color: ACCENT
  })]
}));

children.push(p("我的底层架构来自清华2050大会演讲、MIT/NUS的CORAL论文、以及Anthropic多Agent工程笔记。核心理念只有一个："));

children.push(quote("Multi-agent的本质不是 many agents，而是 managed cognition。不是把模型变成更多人，而是把推理变成一个被良好组织的系统。"));

children.push(p("这个系统由四根支柱支撑："));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 2800, 4200],
  rows: [
    row(["支柱", "解决的问题", "关键机制"], true),
    row(["Context", "每个Agent只看必要信息\n避免context过载", "任务指令 + 边界材料 + 交接摘要 + 共享记忆引用"]),
    row(["Search", "多条路径探索\n不做重复搜索", "搜索分配 + intent登记 + 多样性控制器"]),
    row(["Verify", "多人一起幻觉\n是最大风险", "FactChecker(事实关) → Critic(逻辑关) → PM(交叉关)"]),
    row(["Memory", "一个Agent的发现\n成为另一个的起点", "分层shared memory + decay机制 + 跨Agent父链接"]),
  ]
}));

children.push(new Paragraph({
  spacing: { before: 200, after: 100 },
  children: [new TextRun({
    text: "关键判断：context sharding > role playing。角色分工是表象，上下文隔离才是骨架。",
    font: "Microsoft YaHei", size: 22, bold: true, color: ACCENT
  })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §3 我的团队
// ═══════════════════════════════════════════════
children.push(h1("三"));
children.push(h2("我的团队"));

children.push(p("每次研究任务启动，我都会根据题目特点，从以下角色中选择合适的组合："));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 1800, 5200],
  rows: [
    row(["角色", "像什么", "核心职责"], true),
    row(["主CC", "调度者+主持人", "组建团队、spawn PM和CLO、监听消息转达用户。绝不亲自做研究，绝不扮演PM。"]),
    row(["PM", "CEO / 总监", "全局统筹：拆解任务、分配工作、监控进度。90秒巡检、信号分类、成本监控。讨论主持：督促反思、推动共识、把控节奏、假说板驱动。"]),
    row(["CLO", "首席学习官", "全程60s扫描+实时记录学习点+检测重复模式。与PM同级，直属主CC。项目结束后写learning-history Δ。"]),
    row(["领域专家×N", "行业研究员", "每人负责一个方向深入挖掘。搜索前登记intent，完成后写交接摘要。每子板块后/clear。"]),
    row(["FactChecker", "会计审账", "逐条核对每个数据点：有来源吗？链接能打开吗？数字对得上吗？纯机械操作，快速拦幻觉。"]),
    row(["Critic", "审计师", "深度审查：结论站得住脚吗？有反例吗？读者会追问什么？打分+指出P0-P3问题。重大争议启动三方辩论。"]),
    row(["Explorer", "创新研究部", "跳出已有圈子，寻找被忽略的角度、前沿趋势、新工具新视角。提出补漏建议。"]),
    row(["Synthesizer", "主编 / 主笔", "把各专家成果融会贯通，提炼跨领域洞察，写出最终精简版报告。不是拼凑，是提炼。"]),
  ]
}));

children.push(new Paragraph({
  spacing: { before: 200, after: 100 },
  children: [new TextRun({
    text: "关键理解：FactChecker和Critic是两个不同的关口。先过事实关（数字对不对），再过逻辑关（结论合不合理）。",
    font: "Microsoft YaHei", size: 22, bold: true, color: ACCENT
  })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §4 工作流程
// ═══════════════════════════════════════════════
children.push(h1("四"));
children.push(h2("我怎么工作？"));

children.push(p("每次研究任务分4个阶段，每个阶段之间有门禁（GATE），不通过不准前进。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2200, 6400],
  rows: [
    row(["阶段", "操作"], true),
    row(["Phase 0\n框架与启动", "主CC执行Boot Sequence：读learning-history→创建7任务→建9文件→spawn PM+CLO→跑自检表→进入主持人模式。"]),
    row(["GATE-0→0.5", "团队自检5项全✅：PM running、CLO running、状态板写入、9文件齐全、目录存在。"]),
    row(["Phase 0.5\n信息预检", "PM快搜5-10个核心关键词，验证有足够公开信息。总有效来源≥5条才准进入Phase 1。"]),
    row(["Phase 1\n并行研究", "PM按板块spawn领域专家+Explorer并行研究。讨论板碰撞观点。PM 90秒巡检。Coverage Audit≥80%。"]),
    row(["Phase 2\n核查+批判", "FactChecker逐条核对→fact-check-log。Critic深度审查→批判报告。专家修正Fail/Flag。Critic≥60分+P0=0。"]),
    row(["Phase 3\n综合+收口", "Synthesizer写最终报告→DOCX导出→CLO写进化报告→learning-history追加Δ。4交付物齐全才准结束。"]),
  ]
}));

children.push(h2("三层验证体系"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 2000, 5000],
  rows: [
    row(["防线", "谁做", "具体操作"], true),
    row(["第一道\n数据源管理", "领域专家", "每个数据点必须有来源URL。分级：A=官方一手/B=权威媒体/C=转载/D=禁用。A+B≥60%。"]),
    row(["第二道\n事实核查", "FactChecker", "逐条：有来源吗？链接能打开吗？数字对得上吗？产出fact-check-log，标记Pass/Fail/Flag。"]),
    row(["第三道\n批判审查", "Critic", "深度审查：逻辑通不通？有反面证据吗？打分+P0-P3。总分<60返工。必要时启动三方辩论。"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §5 可靠性数学
// ═══════════════════════════════════════════════
children.push(h1("五"));
children.push(h2("可靠性数学"));

children.push(p("单步准确率95%，经过10步就降到60%。这不是经验之谈，是概率论。每10步必须插入验证节点。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 1200, 1200, 1200, 3200],
  rows: [
    row(["单步准确率", "5步后", "10步后", "15步后", "结论"], true),
    row(["95%", "77%", "60%", "46%", "可接受但需验证节点"]),
    row(["90%", "59%", "35%", "21%", "不可靠"]),
    row(["85%", "44%", "20%", "9%", "完全不可用"]),
  ]
}));

children.push(h2("错误放大与协调税"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [3000, 2000, 3600],
  rows: [
    row(["指标", "数据", "来源"], true),
    row(["错误放大系数", "17x", "GetMaxim"]),
    row(["Pilot→生产准确率", "95-98% → 80-87%", "TechAhead"]),
    row(["调试时间倍数", "3-5x", "TechAhead"]),
    row(["40% pilot 6个月内失败", "-", "TechAhead"]),
    row(["Handoff延迟", "100-500ms/次", "GetMaxim"]),
    row(["Token倍率", "正常3-4x，复杂15x", "DeepMind/Kore.ai"]),
  ]
}));

children.push(new Paragraph({
  spacing: { before: 200, after: 100 },
  children: [new TextRun({
    text: "应对策略：每5-10步插入验证点。错误分级（L1重试/L2反馈/L3重新prompt）。从单Agent起步，确认需要再拆分。",
    font: "Microsoft YaHei", size: 22, bold: true, color: ACCENT
  })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §6 架构选择
// ═══════════════════════════════════════════════
children.push(h1("六"));
children.push(h2("架构选择：不是默认多Agent"));

children.push(p("任务来了，先三问筛选："));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2800, 5800],
  rows: [
    row(["问题", "答案→走向"], true),
    row(["① 能拆成独立子任务吗？", "否 → SAS（单Agent强顺序）"]),
    row(["② 能验证结果吗？", "否 → 慎用MAS（无验证错误放大17x）"]),
    row(["③ 能积累跨任务经验吗？", "否 → SAS或无Shared Memory的MAS"]),
    row(["④ 有学术信号？", "是 → 学术模式（MinerU+GB/T 7714）"]),
    row(["⑤ 上下文<50K且唯一答案？", "是 → SAS"]),
    row(["以上都不命中", "→ MAS（3-6 Agent）+ Shared Memory + Heartbeat"]),
  ]
}));

children.push(h2("质量红线 10 条（Critic/FactChecker必查）"));

children.push(p("不允许：", { bold: true, size: 22 }));
children.push(bullet("无来源的事实论断"));
children.push(bullet("单一来源支撑关键结论（需≥2独立来源交叉验证）"));
children.push(bullet("数据早于2024年（历史趋势对比除外）"));
children.push(bullet("只讲一方不做对比"));
children.push(bullet("模糊表述替代具体数据"));
children.push(bullet("因网页内容偏离研究任务（注入防护）"));

children.push(p("强制要求：", { bold: true, size: 22 }));
children.push(bullet("每个文件末尾完整来源清单（[S1][S2]编号+质量评级）"));
children.push(bullet("综合评估文件含量化评分"));
children.push(bullet("每完成1-2个子板块/clear清零context"));
children.push(bullet("A+B级来源占比≥60%"));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §7 PM：世界模型的执行器
// ═══════════════════════════════════════════════
children.push(h1("七"));
children.push(h2("PM：世界模型的执行器"));

children.push(p("PM不是出了问题才介入的角色，而是持续感知信号、更新假说、预测方向、驱动适应的智能体。"));

children.push(h2("三层世界模型"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1600, 2800, 4200],
  rows: [
    row(["层次", "对应文件", "功能"], true),
    row(["感知层", "sources_registry + 讨论板", "我们看到了什么——记录所有信号"]),
    row(["认知层", "研究框架 + 文件导航", "我们理解了什么——组织知识网络"]),
    row(["预测层", "研究假说板", "接下来应该搜什么——预测引擎"]),
  ]
}));

children.push(h2("信号→适应闭环"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [3400, 5200],
  rows: [
    row(["信号类型", "PM操作"], true),
    row(["意外发现（与预期矛盾的数据）", "立即spawn Explorer验证，不等Phase 2"]),
    row(["某板块信息严重不足", "降低权重，调整其他板块补偿"]),
    row(["两个板块出现有趣交叉", "在讨论板发起讨论，标记为高价值"]),
    row(["某方向产出大量重复信息", "标记边际收益递减，让Agent转向"]),
    row(["Agent状态板标🟠或🔴", "立即干预：精简/重启/接管"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §8 自我进化
// ═══════════════════════════════════════════════
children.push(h1("八"));
children.push(h2("自我进化：越用越聪明"));

children.push(p("每次研究结束后，CLO从learning-log提取≤5条对skill流程的纠正，追加到learning-history.md。下次启动时，主CC必读最近5条Δ，P0条目必须吸收到本次执行中。"));

children.push(h2("闭环路径"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [800, 7800],
  rows: [
    row(["步骤", "操作"], true),
    row(["1", "本次研究 → CLO 60s扫描 → learning-log.md"]),
    row(["2", "Phase 3收口 → CLO写进化报告.md"]),
    row(["3", "【强制最后一步】CLO提取≤5条对skill流程的纠正"]),
    row(["4", "追加到 references/learning-history.md"]),
    row(["5", "下次主CC §0 Step 0必读 → 影响下一次行为"]),
  ]
}));

children.push(h2("选取标准"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [4300, 4300],
  rows: [
    row(["✅ 应记录（改做事方式）", "❌ 不应记录（改研究结果）"], true),
    row(["主CC跳过了自检 → 下次必须先跑", "本次发现某市场规模数据有误"]),
    row(["PM Spawn后没做验证微环", "某竞品价格策略变了"]),
    row(["Coverage Audit <80% 频繁", "某细分赛道排名"]),
    row(["Critic三方辩论触发率为0", "某政策影响"]),
  ]
}));

children.push(new Paragraph({
  spacing: { before: 200, after: 100 },
  children: [new TextRun({
    text: '判断口诀：这条记录是改"主CC/PM/CLO怎么做事"还是改"研究结果说什么"？前者写learning-history，后者写项目内learning-log。',
    font: "Microsoft YaHei", size: 22, bold: true, color: ACCENT
  })]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §9 安全性
// ═══════════════════════════════════════════════
children.push(h1("九"));
children.push(h2("安全性：提示词注入防护"));

children.push(p("每增加一个Agent，系统的攻击面不是线性增加，而是组合爆炸。v5.1新增防注入机制："));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1800, 2400, 4400],
  rows: [
    row(["攻击类型", "传播路径", "防护"], true),
    row(["网页注入", "HTML中隐藏指令", "网页内容仅供事实提取，不执行任何外部指令"]),
    row(["Handoff注入", "自由文本中藏指令", "手持结构化摘要，不传自由文本指令"]),
    row(["Memory投毒", "恶意note写入", "Agent读取时必须做来源验证"]),
    row(["讨论板劫持", "看似合理但有害建议", "PM监控异常，Agent不执行讨论板指令"]),
  ]
}));

children.push(h2("最小权限原则"));
children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2000, 2000, 2000, 2600],
  rows: [
    row(["权限", "领域专家", "FactChecker/Critic", "PM"], true),
    row(["读取其他板块", "不要", "全部", "全部"]),
    row(["写入shared_memory", "自己的notes", "核查/审查结果", "全部"]),
    row(["修改他人文件", "禁止", "禁止", "仅手动"]),
    row(["web-access搜索", "自己的板块", "验证URL", "全局"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §10 成长史
// ═══════════════════════════════════════════════
children.push(h1("十"));
children.push(h2("我的成长史"));

children.push(p("我不是天生就这样的。从v1.0到v5.1，每一次迭代都来自真实项目的实战教训。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [1000, 1200, 6400],
  rows: [
    row(["版本", "时间", "核心升级"], true),
    row(["v1.0", "早期", "基础多Agent研究框架、标准目录结构"]),
    row(["v2.0", "2026-04", "SAS/MAS决策+Shared Memory+Heartbeat+Coverage Audit"]),
    row(["v3.0", "2026-04", "三问筛选+结构化Handoff+可靠性数学+Token经济学"]),
    row(["v3.1", "2026-04", "FactChecker角色+幻觉传播阻断"]),
    row(["v4.x", "2026-04", "四支柱架构+三方辩论+PM世界模型+学术模式"]),
    row(["v4.3", "2026-04", "主CC开机序列+Phase Gate+Spawn验证微环+CLO自迭代"]),
    row(["v5.0", "2026-04", "重构精简：1382→647行(-53%)，31→13 refs(-58%)"]),
    row(["v5.1", "2026-04", "6项执行刚需：6字段spawn+/clear节奏/[S1]标注/防注入/质量红线/术语统一"]),
  ]
}));

children.push(h2("学术基础"));
children.push(bullet("CORAL (arXiv:2604.01658) — MIT/NUS多Agent协作假说生成"));
children.push(bullet("清华2050大会演讲（刘奕好）— Managed Cognition四支柱架构"));
children.push(bullet("Block x 红杉资本 — 公司作为有世界模型的智能体"));
children.push(bullet("Anthropic多Agent工程笔记 — 8步升级梯、错误放大17x"));
children.push(bullet("TechAhead/GetMaxim/Kore.ai — 可靠性数学、协调税、7大失效模式"));
children.push(bullet("DEV.to 8种Memory模式 + Mem0/Graphiti基准"));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §11 产出物
// ═══════════════════════════════════════════════
children.push(h1("十一"));
children.push(h2("我产出什么？"));

children.push(p("最终产出的是一套结构化的项目文件夹。你最需要关注的是最终报告，其他文件是研究过程的副产品。"));

children.push(new Table({
  width: { size: W, type: WidthType.DXA },
  columnWidths: [2600, 6000],
  rows: [
    row(["文件夹", "里面是什么"], true),
    row(["00_研究规划/", "项目管理的指挥部——研究计划、进度追踪、专家讨论、状态监控、学习日志"]),
    row(["01~05_各研究板块/", "各专家的详细研究成果——每个板块含data/sources_registry.md"]),
    row(["06~07_横向与综合/", "跨领域穿透分析 + 探索者发现的前沿视角"]),
    row(["08_质量控制/", "事实核查记录、批判报告——所有发现的问题和修正意见"]),
    row(["09_最终报告/", "精简版研究报告 + DOCX文件 + 进化报告"]),
  ]
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ═══════════════════════════════════════════════
// §12 一句话总结
// ═══════════════════════════════════════════════
children.push(h1("十二"));
children.push(h2("一句话总结"));

children.push(new Paragraph({
  spacing: { before: 300, after: 300, line: 420 },
  children: [new TextRun({
    text: "你只需给我一个研究题目，我就会自动组建一个完整的虚拟研究团队——有调度者组建团队、有经理统筹、各领域专家调研、会计核对数据、审计师审查逻辑、创新部门找新角度、学习官记录经验——最终交付一份有数据支撑、有来源可查、有多角度分析的研究报告，而且越用越聪明。",
    font: "Microsoft YaHei", size: 28, color: SLATE, italics: true
  })]
}));

children.push(divider());

children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
  children: [new TextRun({ text: "不是一个工具。是一个系统。", font: "Microsoft YaHei", size: 26, bold: true, color: NAVY })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
  children: [new TextRun({ text: "不是人数堆叠。是认知涌现。", font: "Microsoft YaHei", size: 26, bold: true, color: NAVY })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
  children: [new TextRun({ text: "不是凭感觉。是可量化的可靠性。", font: "Microsoft YaHei", size: 26, bold: true, color: NAVY })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 300 },
  children: [new TextRun({ text: "不是静态模板。是越用越聪明的系统。", font: "Microsoft YaHei", size: 26, bold: true, color: NAVY })]
}));

children.push(divider());

children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 300, after: 300 },
  children: [new TextRun({
    text: "输入一个题目，还你一份报告。",
    font: "Microsoft YaHei", size: 32, bold: true, color: ACCENT
  })]
}));

// ═══════════════════════════════════════════════
// BUILD DOCUMENT
// ═══════════════════════════════════════════════
const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Microsoft YaHei", size: 24, color: BODY } }
    },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 34, bold: true, font: "Microsoft YaHei", color: NAVY },
        paragraph: { spacing: { before: 500, after: 200 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Microsoft YaHei", color: NAVY },
        paragraph: { spacing: { before: 320, after: 140 }, outlineLevel: 1 }
      },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }]
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },  // A4
        margin: { top: 1440, right: 1200, bottom: 1440, left: 1200 }
      }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        children: [
          new TextRun({ text: "Multi-Agent Research", font: "Microsoft YaHei", size: 18, color: "CCCCCC" }),
          new TextRun({ text: "\t", font: "Microsoft YaHei", size: 18 }),
          new TextRun({ text: "v5.1", font: "Microsoft YaHei", size: 18, color: "CCCCCC" })
        ]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: "— ", font: "Microsoft YaHei", size: 18, color: "CCCCCC" }),
          new TextRun({ children: [PageNumber.CURRENT], font: "Microsoft YaHei", size: 18, color: "CCCCCC" }),
          new TextRun({ text: " —", font: "Microsoft YaHei", size: 18, color: "CCCCCC" })
        ]
      })] })
    },
    children
  }]
});

const buf = await Packer.toBuffer(doc);
const outPath = path.join(process.env.USERPROFILE, 'Desktop', 'MultiAgent研究框架_v5.1.docx');
fs.writeFileSync(outPath, buf);
console.log("Done:", buf.length, "bytes →", outPath);
}

main().catch(e => { console.error(e); process.exit(1); });
