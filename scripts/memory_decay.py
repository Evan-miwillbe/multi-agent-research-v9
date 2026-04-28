#!/usr/bin/env python3
"""
Memory Decay: 自动标记 shared_memory/notes/ 中的 stale 条目。

用法: python scripts/memory_decay.py <项目根目录>

规则:
  1. 超过 2 小时未被任何后续 note 引用的 note → 标记 [STALE]
  2. verified_fact 如果被后续证据推翻 → 标记 [OVERRIDDEN] + 链接新证据
  3. reusable_pattern 被 3+ 个项目复用 → 输出升级建议

注意: 本脚本只做标记，不删除任何文件。
"""

import os
import sys
import re
from pathlib import Path
from datetime import datetime, timedelta, timezone

def get_mtime(filepath):
    """获取文件修改时间（UTC）"""
    return datetime.fromtimestamp(os.path.getmtime(filepath), tz=timezone.utc)

def find_references(note_content):
    """从 note 内容中找到所有引用其他 note 的链接"""
    # 匹配 "见 note_XXX"、"parent_note: note_XXX"、"基于 note_XXX" 等模式
    return set(re.findall(r'note_(\d+)', note_content))

def scan_notes(notes_dir):
    """扫描所有 note 文件，构建引用图"""
    notes = {}
    for f in Path(notes_dir).glob('*.md'):
        content = f.read_text(encoding='utf-8')
        notes[f.name] = {
            'path': f,
            'mtime': get_mtime(f),
            'content': content,
            'references': find_references(content),
            'referenced_by': set(),  # 被其他 note 引用
            'is_stale': False,
            'is_overridden': False,
        }
    # 构建反向引用: 如果 A 引用 B，则 B 的 referenced_by 加入 A
    for name, info in notes.items():
        for ref_id in info['references']:
            ref_name = f'note_{ref_id.zfill(3)}.md'
            if ref_name in notes:
                notes[ref_name]['referenced_by'].add(name)
    return notes

def mark_stale(notes, stale_hours=2):
    """标记超过 N 小时未被引用的 note"""
    now = datetime.now(timezone.utc)
    stale_cutoff = now - timedelta(hours=stale_hours)

    for name, info in notes.items():
        if not info['referenced_by'] and info['mtime'] < stale_cutoff:
            if '[STALE]' not in info['content']:
                content = info['content']
                # 在文件开头插入 STALE 标记
                if content.startswith('#'):
                    # 找到第一个标题行，在其后插入
                    first_line = content.split('\n')[0]
                    rest = content[len(first_line):]
                    new_content = f'{first_line}\n\n> [STALE] 超过{stale_hours}小时未被引用，{info["mtime"].strftime("%Y-%m-%d %H:%M UTC")}之后无后续引用\n{rest}'
                else:
                    new_content = f'> [STALE] 超过{stale_hours}小时未被引用，{info["mtime"].strftime("%Y-%m-%d %H:%M UTC")}之后无后续引用\n\n{content}'
                info['path'].write_text(new_content, encoding='utf-8')
                info['is_stale'] = True

def check_overridden(notes, verified_dir):
    """检查 verified_fact 是否被后续证据推翻"""
    if not Path(verified_dir).exists():
        return

    verified_files = list(Path(verified_dir).glob('verified_*.md'))
    for vf in verified_files:
        content = vf.read_text(encoding='utf-8')
        # 查找是否有后续的 contradictory evidence
        # 简单策略: 如果 verified_dir 中有更新的文件提到相同数据点但不同结论
        # 这需要更复杂的逻辑，这里只做基础检查
        for name, info in notes.items():
            if (vf.stem in info['content']) and ('矛盾' in info['content'] or '不一致' in info['content']):
                if '[OVERRIDDEN]' not in vf.read_text(encoding='utf-8'):
                    old = vf.read_text(encoding='utf-8')
                    new = f'> [OVERRIDDEN] 被后续证据挑战，见 {name}\n\n{old}'
                    vf.write_text(new, encoding='utf-8')

def check_pattern_reuse(notes, skills_dir):
    """检查 reusable_pattern 的复用次数"""
    skill_reuse = {}
    for name, info in notes.items():
        for skill_ref in re.findall(r'skill_(\d+)', info['content']):
            skill_name = f'skill_{skill_ref.zfill(3)}.md'
            skill_reuse[skill_name] = skill_reuse.get(skill_name, 0) + 1

    upgrades = []
    for skill_name, count in skill_reuse.items():
        if count >= 3:
            upgrades.append(f'  - {skill_name} 被引用 {count} 次，建议升级到方法论库')

    if upgrades:
        print('\n建议升级的 reusable_pattern:')
        for u in upgrades:
            print(u)
    else:
        print('\n暂无需要升级的 reusable_pattern')

def main():
    if len(sys.argv) < 2:
        print(f"用法: {sys.argv[0]} <项目根目录>")
        sys.exit(1)

    project_root = Path(sys.argv[1])
    notes_dir = project_root / '00_研究规划' / 'shared_memory' / 'notes'
    verified_dir = project_root / '00_研究规划' / 'shared_memory' / 'attempts'
    skills_dir = project_root / '00_研究规划' / 'shared_memory' / 'skills'

    if not notes_dir.exists():
        print(f'shared_memory/notes/ 不存在: {notes_dir}')
        sys.exit(1)

    print(f'扫描: {notes_dir}')
    notes = scan_notes(notes_dir)

    stale_count = 0
    overridden_count = 0

    mark_stale(notes)
    stale_count = sum(1 for n in notes.values() if n['is_stale'])

    check_overridden(notes, verified_dir)
    check_pattern_reuse(notes, skills_dir)

    print(f'\n摘要: {len(notes)} 条 note | {stale_count} 条标记 STALE | {overridden_count} 条标记 OVERRIDDEN')
    print(f'   引用最多的 note: ', end='')
    if notes:
        most_referenced = max(notes.values(), key=lambda n: len(n['referenced_by']))
        print(f'{most_referenced["path"].name} (被 {len(most_referenced["referenced_by"])} 条引用)')

if __name__ == '__main__':
    main()
