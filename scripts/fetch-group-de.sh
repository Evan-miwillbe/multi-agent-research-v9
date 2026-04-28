#!/usr/bin/env bash
# fetch-group-de.sh — Fetch Group D+E web sources (Context/Memory + Frameworks)
# Usage: bash scripts/fetch-group-de.sh
# Output: references/web-findings-group-de.md
#
# Sources are fetched via Jina reader. Paywalled sources (Medium) fallback to CDP.

set -euo pipefail

OUTPUT_DIR="$(cd "$(dirname "$0")/.." && pwd)/references"
mkdir -p "$OUTPUT_DIR"

URLS=(
  "https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/"
  "https://weaviate.io/blog/context-engineering"
  "https://ai.plainenglish.io/context-management-in-ai-agents-production-patterns-for-llm-memory-tool-calling-and-e-commerce-1de6f331d3d5"
  "https://dev.to/dohkoai/8-ai-agent-memory-patterns-for-production-systems-beyond-basic-rag-5795"
  "https://github.com/devwithmohit/ai-agent-architecture-patterns/blob/main/02-production/memory-architectures.md"
  "https://www.trixlyai.com/blogs/langchain-vs-crewai-vs-autogen-which-ai-agent-framework-should-you-actually-use"
  "https://sparkco.ai/blog/ai-agent-frameworks-compared-langchain-autogen-crewai-and-openclaw-in-2026"
)

NAMES=(
  "01-google-adk-context"
  "02-weaviate-context-engineering"
  "03-medium-context-management"
  "04-devto-memory-patterns"
  "05-github-memory-architectures"
  "06-trixlyai-framework-comparison"
  "07-sparkco-frameworks-2026"
)

RAW_DIR="${OUTPUT_DIR}/raw-group-de"
mkdir -p "$RAW_DIR"

for i in "${!URLS[@]}"; do
  url="${URLS[$i]}"
  name="${NAMES[$i]}"
  outfile="${RAW_DIR}/${name}.md"

  if [[ -f "$outfile" ]]; then
    echo "[SKIP] ${name} already exists at ${outfile}"
    continue
  fi

  echo "[FETCH] ${name} from ${url}"
  content=$(curl -sL --max-time 30 "https://r.jina.ai/${url}" 2>/dev/null || true)

  if [[ -z "$content" ]] || echo "$content" | grep -q "Create an account to read"; then
    echo "[WARN] ${name} fetch failed or paywalled — marking as PAYWALLED"
    echo "# PAYWALLED — Full content not accessible via Jina\nURL: ${url}" > "$outfile"
  else
    echo "$content" > "$outfile"
    lines=$(wc -l < "$outfile")
    echo "[OK] ${name} — ${lines} lines saved to ${outfile}"
  fi
done

echo ""
echo "=== Fetch Summary ==="
echo "Raw files saved to: ${RAW_DIR}/"
echo "Paywalled sources need CDP fallback (agent-browser-clawdbot)"
echo "Next step: Analyze raw files and update ${OUTPUT_DIR}/web-findings-group-de.md"
