# DOCX 报告生成流程

> 工具链：Markdown → Node.js (docx库) → DOCX
> 适用于所有需要生成专业格式研究报告的项目

---

## 一、标准生成流程

```
1. 所有研究完成 → 写 Markdown 最终报告
2. 用 docx-js (npm install -g docx) 写 generate_report.js
3. 运行 node generate_report.js
4. 验证：文件大小 > 50KB？ZIP结构完整？文本字符数合理？
5. 如有问题，修复脚本重新生成
```

---

## 二、核心配置

```javascript
const MD_FILE = path.join(__dirname, '[报告文件名].md');
const OUT_FILE = path.join(__dirname, '[报告文件名].docx');
```

---

## 三、设计要点

### 页面设置
- 纸张：A4
- 字体：Microsoft YaHei（中文）
- 页眉页脚：报告标题 + 页码

### 标题层级
- H1 → Heading1（深蓝 #1F4E79）
- H2 → Heading2（蓝 #2E75B6）
- H3 → Heading3

### 表格
- 自动检测（`|` 开头行）转为docx Table
- 必须设置 columnWidths + 单元格 width（双宽度），用DXA单位
- 表头颜色 #D5E8F0

### 封面与目录
- 封面页：独立section，标题+副标题+元信息
- 目录页：使用TableOfContents，需HeadingLevel（不能用自定义样式）

### 列表
- 使用 LevelFormat.BULLET，不使用unicode符号

---

## 四、常见问题

| 问题 | 解决方案 |
|------|---------|
| 文件 < 50KB | 检查markdown解析是否遗漏内容 |
| 中文乱码 | 确保文件保存为UTF-8编码，Node.js docx库原生支持中文 |
| TOC不显示 | 确认使用HeadingLevel而非自定义样式 |
| 表格错位 | 检查columnWidths总和 = 表格width |
| 颜色方案不一致 | H1 #1F4E79，H2 #2E75B6，表头 #D5E8F0 |

---

*最后更新：2026-04-09*
