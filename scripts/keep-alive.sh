#!/usr/bin/env bash
# keep-alive.sh — SubagentStop hook for multi-agent-research
# When PM or CLO subagent tries to stop, check if project is still in progress.
# If yes → block exit, tell agent what to do next.
# If no  → allow exit.

# Read hook context from stdin (JSON from Claude Code)
INPUT=$(cat)

# Extract project root from the agent's working context
# The script receives: {"session_id", "stop_reason", "tool_name", ...}
# We scan for project root by looking at recent file patterns

# Strategy: check if any 00_研究规划/目录 exists in common locations
# The agent knows its project root — check status board

# Find project root by looking for agent状态板.md
PROJECT_ROOT=""

# Check recent directories for active research projects
for dir in "$HOME/Desktop"/*; do
  if [ -f "$dir/00_研究规划/agent状态板.md" ]; then
    PROJECT_ROOT="$dir"
    break
  fi
done

if [ -z "$PROJECT_ROOT" ]; then
  # No active project found, allow exit
  echo '{"decision": "allow"}'
  exit 0
fi

# Read the progress tracker
PROGRESS_FILE="$PROJECT_ROOT/00_研究规划/研究进度追踪.md"
STATUS_FILE="$PROJECT_ROOT/00_研究规划/agent状态板.md"

if [ ! -f "$PROGRESS_FILE" ]; then
  echo '{"decision": "allow"}'
  exit 0
fi

# Check if Phase 3 is completed (project finished)
if grep -qi "Phase 3.*完成\|全部完成\|项目结束\|Phase 3 END" "$PROGRESS_FILE" 2>/dev/null; then
  echo '{"decision": "allow"}'
  exit 0
fi

# Check if final deliverables exist (DOCX + 进化报告)
DOCX_COUNT=$(find "$PROJECT_ROOT/09_最终报告" -name "*.docx" 2>/dev/null | wc -l)
EVOLUTION_EXISTS=$(test -f "$PROJECT_ROOT/09_最终报告/进化报告.md" && echo "yes" || echo "no")

if [ "$DOCX_COUNT" -gt 0 ] && [ "$EVOLUTION_EXISTS" = "yes" ]; then
  # Both deliverables exist, project is done
  echo '{"decision": "allow"}'
  exit 0
fi

# Project still in progress — determine current phase from progress file
CURRENT_PHASE=""
if grep -qi "Phase 0" "$PROGRESS_FILE" | grep -qi "进行中\|in.progress"; then
  CURRENT_PHASE="Phase 0"
elif grep -qi "Phase 0.5" "$PROGRESS_FILE" | grep -qi "进行中\|in.progress"; then
  CURRENT_PHASE="Phase 0.5"
elif grep -qi "Phase 1" "$PROGRESS_FILE" | grep -qi "进行中\|in.progress"; then
  CURRENT_PHASE="Phase 1"
elif grep -qi "Phase 2" "$PROGRESS_FILE" | grep -qi "进行中\|in.progress"; then
  CURRENT_PHASE="Phase 2"
elif grep -qi "Phase 2.5" "$PROGRESS_FILE" | grep -qi "进行中\|in.progress"; then
  CURRENT_PHASE="Phase 2.5"
elif grep -qi "Phase 3" "$PROGRESS_FILE" | grep -qi "进行中\|in.progress"; then
  CURRENT_PHASE="Phase 3"
else
  # Fallback: check what's NOT done
  if ! grep -qi "Phase 1.*完成" "$PROGRESS_FILE" 2>/dev/null; then
    CURRENT_PHASE="Phase 1"
  elif ! grep -qi "Phase 2.*完成" "$PROGRESS_FILE" 2>/dev/null; then
    CURRENT_PHASE="Phase 2"
  else
    CURRENT_PHASE="Phase 3"
  fi
fi

# Block exit — tell the agent what to do
REASON="研究项目仍在${CURRENT_PHASE}进行中，尚未交付最终报告。请继续工作：Read 00_研究规划/研究进度追踪.md 了解当前进度，继续推进未完成的任务。项目根目录：${PROJECT_ROOT}"

echo "{\"decision\": \"block\", \"reason\": \"${REASON}\"}"
