# Web Source Findings — Group D+E (Context/Memory + Frameworks)

---

## Source 1: Architecting Efficient Context-Aware Multi-Agent Framework for Production
- **URL:** https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/
- **Author/Date:** Google ADK Team / 2025-12-04
- **Key findings:**
  - Google ADK (Agent Development Kit) treats **context as a compiled view** over a richer stateful system, not a mutable string buffer. Three design principles: (1) separate storage from presentation, (2) explicit transformations via named processors, (3) scope by default — every sub-agent sees minimum context required.
  - **Tiered context model:** Working Context (ephemeral, per-call), Session (durable Event log), Memory (long-lived searchable knowledge), Artifacts (large binary/text data addressed by handle).
  - **Context Compaction:** async LLM-based summarization on sliding window with configurable intervals and overlap size. Compaction writes summary as new Event, prunes raw events. Filtering as sibling operation for deterministic rule-based reduction.
  - **Context caching:** prefix caching divides context into stable prefixes (system instructions, agent identity, summaries) and variable suffixes (latest turn, new tool outputs). ADK's `static instruction` primitive guarantees immutability for cache-valid system prompts.
  - **Artifact handle pattern:** large data lives in artifact store, not prompt. Agents see lightweight reference (name + summary) by default. `LoadArtifactsTool` loads on-demand. Ephemeral expansion: artifact offloaded after task completion.
  - **MemoryService:** two patterns — Reactive recall (agent calls `load_memory_tool` explicitly) and Proactive recall (pre-processor runs similarity search before model invocation).
  - **Multi-agent handoff:** `include_contents` knob controls context flow. Default = full working context passed. `none` mode = sub-agent sees no prior history, only new prompt.
  - **Conversation translation during handoff:** ADK reframes prior "Assistant" messages as narrative context (e.g., `[For context]: Agent B said...`) to prevent sub-agents from hallucinating they performed previous actions. Tool calls from other agents marked/summarized.
  - Two multi-agent patterns: **Agents as Tools** (callee sees only specific instructions + artifacts, no history) and **Agent Transfer/Hierarchy** (control fully handed off, sub-agent inherits Session view).
- **Novel conclusions not from academic papers:**
  - The "context as compiler" thesis is a practical engineering framework that maps directly to systems engineering concepts (intermediate representation, compaction passes, observable transformations).
  - ADK's artifact handle pattern with ephemeral expansion solves the "5MB CSV in every prompt" problem elegantly — this is a production pattern not discussed in academic papers.
  - The conversation translation/reframing during agent handoff is a critical insight: foundation models don't understand "Assistant A" vs "Assistant B", so role confusion must be actively prevented.
  - Static instruction primitive for cache-friendliness is a full-stack optimization linking context engineering to hardware-level tensor computation reuse.
- **Should update skill:** YES — multi-agent-research skill's context management section should incorporate: (1) compiled view thesis, (2) artifact handle pattern, (3) handoff scoping mechanics, (4) conversation translation for agent transfer.

---

## Source 2: Context Engineering — LLM Memory and Retrieval for AI Agents (Weaviate)
- **URL:** https://weaviate.io/blog/context-engineering
- **Author/Date:** Femke Plantinga, Prajjwal Yadav, Victoria Slocum / 2025-12-09 (21 min read)
- **Key findings:**
  - **Four context failure modes defined:** Context Poisoning (hallucinated info enters and compounds), Context Distraction (agent burdened by past info, repeats behavior), Context Confusion (irrelevant tools/docs crowd context), Context Clash (contradictory info misleads agent).
  - **Six Pillars of Context Engineering:** Agents, Query Augmentation, Retrieval, Prompting, Memory, Tools.
  - **Chunking strategy trade-off:** small chunks = precision but lack context for LLM answer; large chunks = rich context but noisy embeddings and displace other info in window.
  - **Memory architecture layers:** Short-term (live context window, recent turns, tool outputs), Long-term (external vector DB, episodic/semantic/procedural data), Working memory (temporary for multi-step tasks).
  - **Memory selectivity principle:** effective agents filter which interactions get promoted to long-term storage by letting the model "reflect" and assign importance score before saving. Periodic pruning, merging duplicates, replacing transcripts with summaries.
  - **MCP (Model Context Protocol):** described as "USB-C for AI" — transforms M×N integration problem into M+N problem. JSON-RPC based client-server communication.
  - **Elysia framework:** Weaviate's open-source agentic RAG framework using decision-tree architecture. Five built-in tools: `query`, `aggregate`, `text_response`, `cited_summarize`, `visualize`. Decision agent evaluates environment, available tools, past actions, future options before choosing next step.
  - **Thought-Action-Observation cycle** as fundamental reasoning loop in agentic frameworks.
- **Novel conclusions not from academic papers:**
  - The four context failure modes (Poisoning, Distraction, Confusion, Clash) provide a practical taxonomy for debugging agent behavior — not from academic literature but highly actionable.
  - MCP as "USB-C for AI" framing captures the standardization trend: moving from custom integrations to universal protocol. The M×N → M+N reduction is a concrete engineering benefit.
  - The "model is commodity, harness is the moat" insight (appearing in related context) applies broadly: domain-specific runtimes that combine general LLM with deep context, specialized tools, and monitoring outperform generic agents bolted with domain knowledge.
- **Should update skill:** YES — add four context failure modes taxonomy; MCP standardization insight; memory selectivity + reflection principles.

---

## Source 3: Context Management in AI Agents: Production Patterns (Plain English / Medium)
- **URL:** https://ai.plainenglish.io/context-management-in-ai-agents-production-patterns-for-llm-memory-tool-calling-and-e-commerce-1de6f331d3d5
- **Author/Date:** Indie Quant / 2025-12-21 (5 min read)
- **Status:** **PAYWALLED on Medium.** Only title, author, and brief intro accessible via Jina. The intro mentions: "practical guide to context management in production AI agents, covering LLM memory, tool calling, and scalable e-commerce architectures for real-world e-commerce AI assistants." Full content behind Medium registration wall.
- **Key findings:** Insufficient data — only introductory framing visible. Topic covers context management for e-commerce AI agents with LangGraph.
- **Novel conclusions not from academic papers:** Not accessible.
- **Should update skill:** NO — content inaccessible. Recommend retrying with CDP or finding alternative source on same topic.

---

## Source 4: 8 AI Agent Memory Patterns for Production Systems (Beyond Basic RAG)
- **URL:** https://dev.to/dohkoai/8-ai-agent-memory-patterns-for-production-systems-beyond-basic-rag-5795
- **Author/Date:** dohko / 2026-04-01
- **Key findings:**
  - **8 memory patterns ranked simplest to most sophisticated:**
    1. **Sliding Window with Smart Summarization:** keep recent messages, summarize old ones. Key insight: use fast/cheap model (Claude Haiku) for summarization, not main model. Summarize oldest half at 80% threshold.
    2. **Semantic Memory with Vector Search:** embeddings-based retrieval with importance scoring (0-1), duplicate detection (cosine similarity >0.95), garbage collection. Scoring formula: `similarity * 0.6 + importance * 0.25 + recency * 0.15`.
    3. **Episodic Memory:** chronological event sequences with outcomes (success/failure/partial/abandoned), lessons learned, tags. Recall similar past episodes when facing new problems.
    4. **Working Memory (Scratchpad):** structured state with goal, plan, findings, hypotheses, blockers, decisions. Serialized as context block for prompt injection.
    5. **Persistent Memory Store (SQLite):** zero-config, handles concurrent reads, survives restarts. Four tables: memories, episodes, conversations, kv_store.
    6. **Memory Consolidation (Sleep-Like Processing):** between-session cycle: merge near-duplicates (cosine >0.92), extract patterns from recent episodes, decay unused memories (20% decay after 14 days inactive), promote frequently accessed (access_count >= 5, boost 1.2x).
    7. **Context-Aware Memory Retrieval:** factors in task_type (debugging/creating/analyzing/chatting), urgency level, user sentiment. Token-budgeted retrieval with max_tokens cap.
    8. **Unified Memory Manager:** single interface coordinating all subsystems.
  - **Memory Architecture Stack table:** Immediate (Sliding Window), Short-term (Working Memory), Long-term (Semantic Memory), Experiential (Episodic Memory), Persistent (SQLite Store), Maintenance (Consolidation), Retrieval (Contextual), Unified (Manager).
  - **Key insight:** "Memory isn't one thing. Humans have multiple memory systems working together. Your agents should too."
- **Novel conclusions not from academic papers:**
  - The explicit scoring weights (0.6 similarity + 0.25 importance + 0.15 recency) provide a concrete, tunable retrieval formula not found in academic papers.
  - Consolidation cycle as "sleep-like processing" between sessions — a practical operational pattern with specific decay rates (20% after 14 days, 30-day half-life) that mirrors human memory research but is presented as an engineering pattern.
  - The task-type-aware retrieval (debugging vs. creating vs. chatting each trigger different memory subsystems) is a production pattern not in academic literature.
  - Episodic memory with lessons-learned extraction from past episodes — practical experience reuse pattern.
- **Should update skill:** YES — the 8-pattern taxonomy, especially consolidation mechanics and context-aware retrieval, directly applicable to multi-agent-research's memory architecture section.

---

## Source 5: Memory Architectures for AI Agents (GitHub — devwithmohit)
- **URL:** https://github.com/devwithmohit/ai-agent-architecture-patterns/blob/main/02-production/memory-architectures.md
- **Author/Date:** Mohit (devwithmohit) / Open-source repo (no date)
- **Key findings:**
  - **Four memory types defined:** Short-term (working memory, 4K-200K tokens), Long-term (persistent external), Semantic (vector store), Episodic (event-based, time-ordered).
  - **Hybrid Memory pattern:** combines short-term + long-term + semantic. `_is_important` heuristic: messages >50 chars or containing "?" stored long-term.
  - **Hierarchical Memory pattern:** Level 1 (Raw messages) → Level 2 (Summaries) → Level 3 (Extracted facts) → Level 4 (Knowledge graph).
  - **Memory Consolidation pattern:** 30-day cutoff, group by week, summarize weekly interactions, replace detailed memories with summaries.
  - **Cost Analysis (1000 DAU, 20 msgs/day):** Short-term = $0, Long-term (PostgreSQL) = $0.33/month, Semantic (Pinecone) = $6.22/month. **Grand total: ~$6.55/month.** Optimization: embed only important messages (80% reduction) → $1.50/month.
  - **6 Common Pitfalls:** Infinite memory growth, No memory prioritization, Context window overflow, Privacy leakage (PII storage), Stale memory problem, No memory verification.
  - **Forgetting mechanism:** Memory strength formula: `strength = exp(-age_days/30) * (1 + access_count * 0.1) * importance`. Prune below threshold 0.1.
  - **Token-aware context building:** budget allocation with system_tokens (200), query_tokens, response_buffer (1000), available_for_memory = max - reserved.
- **Novel conclusions not from academic papers:**
  - Concrete TCO figures for memory systems at scale ($6.55/month for 1000 DAU) — actionable cost data not in academic papers.
  - Memory decay formula with explicit half-life (30 days) and reinforcement factor — bridges cognitive psychology with practical engineering.
  - The 6-pitfall taxonomy with code-level solutions is directly applicable to production systems.
  - Token-aware context building with explicit budget allocation per component.
- **Should update skill:** YES — cost analysis data and pitfall taxonomy valuable for multi-agent-research's operational planning section.

---

## Source 6: LangChain vs CrewAI vs AutoGen — Which to Use (2026)
- **URL:** https://www.trixlyai.com/blogs/langchain-vs-crewai-vs-autogen-which-ai-agent-framework-should-you-actually-use
- **Author/Date:** TrixlyAI / 2026 (no specific date)
- **Key findings:**
  - **Mental model framing:** "LangChain gives you LEGO bricks. CrewAI gives you a crew and a mission briefing. AutoGen gives you the conversation itself."
  - **LangChain stats:** 600+ native integrations; 30-40% of dev time spent navigating abstractions (not building); 12-week project estimate becomes 16-18 weeks; steep learning curve but maximum flexibility.
  - **CrewAI stats:** 2-layer architecture (Crews for autonomy, Flows for control); fastest prototyping; built on LangChain; 40-60% extra cost for inexperienced teams across all frameworks.
  - **AutoGen stats:** #1 for mix-and-match LLM flexibility (Claude for reasoning + GPT-4o for tool execution in same system); native sandboxed code execution; AutoGen 0.4 shipped Jan 2025; Microsoft migrating to Microsoft Agent Framework with GA target Q1 2026.
  - **Memory comparison:** LangGraph = state-based with checkpointing (can replay from intermediate checkpoint — only framework with this capability). CrewAI = role-based memory with RAG. AutoGen = conversation history as primary memory (context window fills in very long workflows).
  - **Cost breakdown:** LangChain projects consistently run 30-40% over estimates. CrewAI licensing costs offset by faster prototyping. AutoGen migration risk is hidden cost.
  - **Decision framework (4 questions):** (1) Is workflow multi-role? → CrewAI/AutoGen. (2) Team knows LangChain? → Stay there. (3) Deep in Azure? → AutoGen. (4) Need fast demo? → CrewAI.
  - **Observability:** LangSmith works across all three frameworks, not just LangChain. Tightest native integration with LangGraph.
- **Novel conclusions not from academic papers:**
  - The "LEGO bricks vs crew vs conversation" mental model is a highly effective framework comparison heuristic.
  - Specific finding: LangGraph is the only framework that supports replaying workflows from intermediate checkpoints (not restarting from beginning).
  - AutoGen's migration risk to Microsoft Agent Framework is a practical consideration not discussed in academic contexts.
  - The "start with something you can ship, switch after six months of production is genuinely painful" advice is pragmatic engineering wisdom.
- **Should update skill:** YES — framework comparison insights, especially the checkpointing uniqueness of LangGraph and the migration risk warnings.

---

## Source 7: AI Agent Frameworks Compared — LangChain vs AutoGen vs CrewAI vs OpenClaw (2026)
- **URL:** https://sparkco.ai/blog/ai-agent-frameworks-compared-langchain-autogen-crewai-and-openclaw-in-2026
- **Author/Date:** Sparkco / 2026-02-26 (45 min read)
- **Key findings:**
  - **LangChain v0.3.0:** low latency (200-500ms LLM calls); median memory footprint 1.2GB (IBM case study); 12,400 tokens/query efficiency; 500+ integrations; Apache-2.0 license. Klarna case study: reduced query latency 40% (2s → 1.2s), cut operational costs 25%, handled 1M+ daily users in 3 months.
  - **AutoGen v0.4.5:** 25% productivity gains (Microsoft benchmarks); $0.35/query; 24,200 avg tokens; CPU footprint up to 2.5GB; API shifts broke 20% of legacy code (GitHub issues). Hugging Face evaluation: limits at 200 agents with 85% throughput under high load (vs vendor claim of 1,000). 92% recovery rate in community benchmarks for hallucination cascades. Fortune 500 telecom case: 35% detection accuracy improvement, $500K downtime cost savings, 500K+ device metrics.
  - **CrewAI v0.5.2:** prototyping under 3 hours; 89% success rate (Deloitte 2025 case study); $0.12/query; ~50 integrations. p99 latency under 500ms for 10-agent crews on Kubernetes. Marketing agency case: 50% content output boost (20 → 30 pieces/day), 20% cost reduction, 200K+ monthly users in 4 weeks.
  - **OpenClaw v1.0 beta:** unverified benchmarks (1-2s latency); no major 2025 features; no enterprise adopters.
  - **Benchmark table (public findings):** LangChain p99=2.1s, throughput=8.5 req/s, memory=4.2GB; AutoGen p99=1.8s, throughput=12.2 req/s, memory=3.8GB; CrewAI p99=2.5s, throughput=10.1 req/s, memory=5.1GB; OpenClaw p99=3.0s, throughput=7.3 req/s, memory=6.0GB.
  - **Optimization tactics:** Batching 4-8 requests → 40% throughput increase (+10-15% latency); Redis caching → 25-35% p99 reduction, 20% cost savings; smaller models → 70% cost cut (+20% latency); warm-start → cold-start 5s → <1s, 50% overall speedup.
  - **TCO ranges:** Prototype $0-500/mo; Mid-scale $2,000-10,000/mo; Enterprise $50,000-500,000/mo. Inference = 60% of cost, storage = 20%, support = 20-30%.
  - **Memory persistence options (LangChain):** in-memory (Redis/SQLite) sub-10ms access but volatile; PostgreSQL with pgvector adds 20-50ms latency. Summarization chains increase token costs by 15-30%.
  - **GitHub trends 2025:** LangChain 50k+ stars; AutoGen 20k stars (200+ open bugs); CrewAI 15k stars; OpenClaw 5k stars.
  - **Domain-specific runtimes trend:** "The model is commodity — the harness is the moat." Example: SimpleFunctions for prediction markets with 29 MCP-compatible tools, thesis decomposition engine, 24/7 heartbeat monitoring.
  - **Token waste problem:** Modern AI agents cut context costs by 38% with semantic compression, adaptive pruning, and caching.
- **Novel conclusions not from academic papers:**
  - Concrete vendor vs independent benchmark discrepancies (AutoGen vendor claims 1,000 agents, Hugging Face shows 200 at 85% throughput) — critical for production planning.
  - Specific cost-per-query figures across frameworks ($0.12 CrewAI vs $0.18 LangChain vs $0.35 AutoGen) — actionable procurement data.
  - The "domain-specific runtime" trend as an alternative to general-purpose frameworks is a forward-looking insight.
  - LangChain API breaking changes (15 major breaks since 2024, 40% migration cost in case studies) — lock-in risk data.
- **Should update skill:** YES — extensive benchmark data, cost analysis, framework comparison specifics all relevant to multi-agent-research's framework selection and operational planning sections.

---

## Cross-Source Synthesis

### Consensus Memory/Context Patterns
All sources converge on these principles:
1. **Multi-layer memory is essential** — no single memory type suffices. At minimum: short-term (context window) + long-term (vector store) + working (task scratchpad).
2. **Context must be actively managed**, not passively accumulated. Compaction, summarization, and pruning are mandatory for production.
3. **Token budgeting** is a practical necessity — allocate fixed portions of context window to system, query, memory, and response buffer.
4. **Memory selectivity** — agents should "reflect" on interactions and score importance before persisting to long-term storage.

### Framework Comparison Consensus
- **LangChain/LangGraph:** most flexible, steepest learning curve, best for complex/regulated workflows. Only framework with checkpoint replay capability.
- **CrewAI:** fastest prototyping, role-based abstraction, built on LangChain. Best for startups and pipeline workflows.
- **AutoGen:** best multi-agent conversation flexibility, native code execution, Azure alignment. Migration risk to Microsoft Agent Framework.
- **Cost per query range:** $0.12 (CrewAI) to $0.35 (AutoGen), with LangChain at $0.18.

### Data Gaps
- Source 3 (Medium paywalled) could not be fully read. Recommendation: retry with CDP browser automation or find alternative source covering e-commerce AI agent context management patterns.
