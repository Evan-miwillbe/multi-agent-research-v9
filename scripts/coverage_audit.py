#!/usr/bin/env python3
"""
Coverage Audit for multi-agent-research projects.

Reads key data items from 研究框架.md, scans sources_registry.md files across
all research sections, matches coverage by keyword, and generates a markdown report.

Usage:
    python coverage_audit.py <project_root>

Output:
    <project_root>/00_研究规划/coverage_audit_report.md
"""

import io
import os
import re
import sys
from datetime import datetime

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")


def parse_key_data_list(project_root):
    """Extract key data items from 研究框架.md."""
    framework_path = os.path.join(project_root, "00_研究规划", "研究框架.md")
    if not os.path.exists(framework_path):
        # Try alternate location
        for root, dirs, files in os.walk(project_root):
            if "研究框架.md" in files:
                framework_path = os.path.join(root, "研究框架.md")
                break

    if not os.path.exists(framework_path):
        print(f"WARNING: 研究框架.md not found, scanning all markdown files for data items")
        return []

    with open(framework_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Extract key data items from various formats:
    # - Table rows with data descriptions
    # - Bullet points under "关键数据" sections
    # - Checklist items
    items = []
    # Pattern 1: markdown table rows (| ... |)
    for line in content.split("\n"):
        line = line.strip()
        if "|" in line and any(kw in line for kw in ["数据", "指标", "关键", "验证", "来源"]):
            # Clean markdown table formatting
            cleaned = re.sub(r"\|", "", line).strip()
            if cleaned and len(cleaned) > 5:
                items.append(cleaned)

    # Pattern 2: bullet points under key data sections
    in_key_section = False
    for line in content.split("\n"):
        line = line.strip()
        if "关键数据" in line or "数据清单" in line or "需要验证" in line:
            in_key_section = True
            continue
        if in_key_section:
            if line.startswith("- ") or line.startswith("* "):
                items.append(line[2:].strip())
            elif line.startswith("#") and "关键" not in line:
                in_key_section = False

    # Deduplicate
    seen = set()
    unique = []
    for item in items:
        if item not in seen:
            seen.add(item)
            unique.append(item)
    return unique


def scan_sources_registry(project_root):
    """Scan all sources_registry.md files and collect covered data points."""
    covered = []
    for root, dirs, files in os.walk(project_root):
        if "sources_registry.md" in files:
            reg_path = os.path.join(root, "sources_registry.md")
            with open(reg_path, "r", encoding="utf-8") as f:
                content = f.read()
            # Extract data point descriptions from table rows
            for line in content.split("\n"):
                if "|" in line:
                    cleaned = re.sub(r"\|", "", line).strip()
                    # Skip header rows
                    if "---" in cleaned or "数据点" in cleaned or "来源" in cleaned:
                        continue
                    if cleaned and len(cleaned) > 5:
                        covered.append(cleaned)
    return covered


def check_coverage(key_items, covered_items):
    """Check coverage of key items by keyword matching."""
    results = []
    for key_item in key_items:
        # Normalize for matching
        key_normalized = re.sub(r"[\s\-\_\|]", "", key_item.lower())
        found = False
        matching_source = None
        for cov_item in covered_items:
            cov_normalized = re.sub(r"[\s\-\_\|]", "", cov_item.lower())
            # Keyword overlap check
            key_words = set(re.findall(r"[一-鿿\w]+", key_item))
            cov_words = set(re.findall(r"[一-鿿\w]+", cov_item))
            overlap = key_words & cov_words
            # If >= 2 significant words overlap, consider it covered
            if len(overlap) >= 2:
                found = True
                matching_source = cov_item
                break
        results.append({
            "item": key_item,
            "covered": found,
            "matched": matching_source,
        })
    return results


def generate_report(results, project_root):
    """Generate markdown coverage audit report."""
    total = len(results)
    covered = sum(1 for r in results if r["covered"])
    uncovered = total - covered
    rate = (covered / total * 100) if total > 0 else 0

    report_lines = [
        "# Coverage Audit Report",
        f"\n生成时间: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        f"\n覆盖率: {covered}/{total} ({rate:.1f}%)",
        f"\n判定: {'通过 (>=80%)' if rate >= 80 else '不通过 (<80%)，需要定向补搜'}",
        "\n---\n",
        "\n## 已覆盖数据点\n",
    ]

    for r in results:
        if r["covered"]:
            report_lines.append(f"- [COVERED] {r['item']}")

    report_lines.append(f"\n## 未覆盖数据点 ({uncovered})\n")
    for r in results:
        if not r["covered"]:
            report_lines.append(f"- [ ] **{r['item']}** — 需要补充搜索")

    report_lines.append("\n---\n")
    if rate < 80:
        report_lines.append("## 建议操作\n")
        report_lines.append("1. 针对每个未覆盖数据点 spawn 定向补搜 Agent\n")
        report_lines.append("2. 补搜完成后重新运行本脚本\n")
        report_lines.append("3. 覆盖率 >= 80% 后方可进入 Phase 2\n")
    else:
        report_lines.append("覆盖率达标，可进入 Phase 2。\n")

    report_content = "\n".join(report_lines)

    # Write report
    report_dir = os.path.join(project_root, "00_研究规划")
    os.makedirs(report_dir, exist_ok=True)
    report_path = os.path.join(report_dir, "coverage_audit_report.md")
    with open(report_path, "w", encoding="utf-8") as f:
        f.write(report_content)

    print(report_content)
    print(f"\n报告已写入: {report_path}")
    return rate


def main():
    if len(sys.argv) < 2:
        print("Usage: python coverage_audit.py <project_root>")
        sys.exit(1)

    project_root = sys.argv[1]
    if not os.path.isdir(project_root):
        print(f"Error: {project_root} is not a directory")
        sys.exit(1)

    print(f"=== Coverage Audit: {project_root} ===\n")

    key_items = parse_key_data_list(project_root)
    print(f"从研究框架中提取关键数据点: {len(key_items)} 个")

    covered_items = scan_sources_registry(project_root)
    print(f"从sources_registry中扫描到数据点: {len(covered_items)} 个")

    results = check_coverage(key_items, covered_items)
    rate = generate_report(results, project_root)

    sys.exit(0 if rate >= 80 else 1)


if __name__ == "__main__":
    main()
