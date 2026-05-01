#!/usr/bin/env bash
# scripts/activator.sh
# 每次会话启动时提醒检查过往学习日志
cat << 'EOF'
<multi-agent-research: self-improvement>
开始研究任务前，快速检查：
- 过往项目的 learning-log 是否有可复用的教训
- 同类研究是否出现过相同的踩坑模式
项目结束后，立即记录新发现到 learning-log
详见：references/self-evolution.md
</multi-agent-research: self-improvement>
EOF
