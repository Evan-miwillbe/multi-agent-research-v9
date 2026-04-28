# Web Source Findings -- Group C (Production Experience)

---

## Source 1: How We Built Our Multi-Agent Research System: Architecture and Key Lessons

- **URL:** https://key-g.com/how-we-built-our-multi-agent-research-system-architecture-and-key-lessons
- **Published:** 2025-12-10
- **Key findings:**
  - 32-agent test: average message latency under 25ms on localhost; throughput scaled linearly up to 128 msgs/sec before contention required backpressure strategies
  - Convergence time: 60ms with swarm coordination vs 190ms single-agent (3.2x faster)
  - Production deployments achieve sub-20ms inter-agent calls and support 1000+ concurrent interactions
  - K8s deployment: HPA at 60-70% CPU target, queue-length threshold 200 tasks/pod, min 4 to max 128 pods
  - Latency target: <200ms for teamweb_search_agent, monitored every 2 minutes
  - Architecture: lightweight interface layer + message bus + simulation core; agents as separate processes via pub/sub channel
  - Core stack: async message bus with topic-based pub/sub, request-reply for critical tasks, backpressure control
  - Model stack: gpt-4o-mini as primary backend for planning/analysis; smaller models for rapid iterations
  - Provenance schema: run_id, timestamp, input_hash, config, code_version, dependencies_versions, agent_patterns, multiagent/parallelization flags
  - Reliability: retries with exponential backoff, snapshot results to blob storage with versioning
  - Two-tier readiness: lightweight in-process monitor during execution + post-run evaluation within minutes
- **Practical lessons:**
  - Keep components decoupled; maintain regression bench; document interface contracts thoroughly
  - Subagents need independent lifecycles to prevent cascading delays
  - Monitor 95th percentile latency, cap backlogs to avoid spikes
  - Versioned prompts and prompt-edit templates are essential for consistent behavior
  - Strict separation between planning, execution, and evaluation reduces cross-flow of data/decisions
  - Feature flags and staged rollouts are standard practice
- **Novel conclusions not from academic papers:**
  - The 60ms vs 190ms convergence time measurement for swarm vs single-agent is production-observed, not benchmark-derived
  - The explicit message schema design (fixed header + variables map, correlation IDs for tracing) is a practical pattern not discussed in academic work
  - K8s HPA configuration with specific thresholds (60-70% CPU, 200 tasks/pod, 4-128 pods) is concrete operational knowledge
- **Should update skill:** YES -- update the architecture/orchestration section with pub/sub message bus patterns, backpressure strategies, and K8s scaling configuration details.

---

## Source 2: Playbook for Building Production-Ready Multi-Agent Systems (DeepLearning.AI x CrewAI)

- **URL:** https://www.deeplearning.ai/blog/engineering-multi-agent-systems-a-path-from-prototype-to-production/
- **Published:** 2025-11-19
- **Author:** DeepLearning.AI (course instructor: Joao Moura, CrewAI CEO)
- **Key findings:**
  - 80/20 rule for agent development: spend 80% effort on well-defined tasks, 20% on agent personas
  - Case study -- global bank KYC automation: reduced customer onboarding from 1 week to 15-30 minutes, accuracy improved beyond human baselines
  - Case study -- CPG pricing: 97% accuracy, 84% efficiency gains
  - Case study -- telecom: agents analyze customer behavior for personalized services (new revenue streams)
  - 3-phase development approach: (1) Concept to Prototype, (2) Prototype to Reliability, (3) Reliability to Production
  - Crews (autonomous/exploratory) vs Flows (controlled/sequential) architecture choice
  - "Opt-in agency" pattern: add AI decision-making only where it provides clear value
- **Practical lessons:**
  - Specialists outperform generalists; create focused agents ("financial data analyst") not generic ones ("research agent")
  - Teams that skip planning struggle with unclear success criteria and unmeasurable outcomes
  - Not every problem needs full agency -- choose Crews, Flows, or hybrid based on problem type
  - Observability, versioning, and testing must be built in from start, not afterthoughts
  - MCP integration for standardized tool access is now a production concern
  - Human-in-the-loop checkpoints for critical decisions; validation sets to measure improvements objectively
- **Novel conclusions not from academic papers:**
  - The specific Fortune 500 case study metrics (1 week -> 15-30 min KYC, 97% accuracy/84% efficiency for CPG pricing) are production deployment data not found in academic literature
  - The "opt-in agency" pattern as a design principle is practical wisdom, not academic theory
  - The Crews vs Flows distinction as an architecture decision framework is CrewAI-specific production experience
- **Should update skill:** YES -- add the 80/20 rule to agent design principles; include the 3-phase development model; reference the case study metrics as production evidence for multi-agent ROI.

---

## Source 3: Designing Cooperative Agent Architectures in 2025

- **URL:** https://samiranama.com/posts/Designing-Cooperative-Agent-Architectures-in-2025/
- **Published:** 2025-05-27
- **Key findings:**
  - **Five-layer stack (2025):** Interface & Perception, Memory & Knowledge, Reasoning & Planning, Execution & Tooling, Coordination & Oversight
  - **Dual-thread Parallelised Planning-Acting:** 35% wall time reduction through concurrent execution
  - **Mem0 dynamic store:** 26% higher LOCOMO accuracy, 91% p95 latency reduction vs naive RAG
  - **Graphiti temporal KG:** 18% accuracy improvement on LongMemEval, 90% response time cut via stale edge pruning
  - **M+ latent compression:** retains 160k+ tokens without additional GPU memory
  - **AutoGen GroupChat (peer debate):** boosts BugFixEval scores by ~9 F1 points through structured argumentation
  - **VillagerBench auction model:** 22% agent idle time reduction via task bidding
  - **MultiAgentBench:** graph-orchestrated teams complete 42% more complex milestones than manager-worker, at cost of coordination overhead
  - **Cross-LLM consensus (voting ensembles):** drops successful jailbreak attempts by 40%
  - **Agent-SafetyBench:** 80% of security failures eliminated with comprehensive least-privilege tooling
  - Four coordination topologies: Manager->Workers, Peer Debate/Socratic, Blackboard/Shared KG, Swarm/Market
  - Communication hierarchy: plain-text chat (prototype), MCP JSON-RPC (production), shared vector/KG events, Kafka/Redpanda event streams (sub-10ms)
  - Three deployment patterns: Prototype (serverless), Mid-tier (<500 req/s, K8s + GPU queues), Enterprise mesh (side-car MCP, Linkerd service mesh)
- **Practical lessons:**
  - Lock MCP as standard before writing any tools -- retrofitting is painful
  - Pair fast vector memory with slower but auditable knowledge graphs
  - Budget compute explicitly -- planners are notorious for infinite loops and exponential resource consumption
  - Automate safety testing -- treat red-team exercises as blocking deployments
  - Stamp provenance everywhere -- SHA hashes and source attribution on every decision/memory write/tool call
  - Separate GPU and CPU resource allocation -- most agent workloads need brief GPU bursts but sustained CPU for tool execution
  - Enterprise scale challenge: preventing tool fan-out explosions where agents trigger cascading API calls
- **Novel conclusions not from academic papers:**
  - The specific benchmark numbers (Mem0: 26% LOCOMO + 91% p95 reduction; Graphiti: 18% LongMemEval + 90% response time cut; AutoGen: +9 F1 BugFixEval; VillagerBench: 22% idle reduction; MultiAgentBench: 42% more milestones; voting ensembles: 40% jailbreak reduction; least-privilege: 80% security failures eliminated) are aggregated from multiple 2025 papers but presented as a comparative landscape not found in any single academic source
  - The deployment scale tiering (prototype/mid-tier/enterprise) with specific thresholds (<500 req/s, side-car MCP enforcement) is operational wisdom
  - The MCP-as-USB-C-for-AI framing and the retrofitting pain warning is production experience
- **Should update skill:** YES -- comprehensive update to memory architecture section (Mem0/Graphiti/M+ benchmarks), coordination topology selection guide, security practices (80% failure reduction with least-privilege), and deployment tiering framework.

---

## Source 4: Lessons Learned: A Multi-Agent Framework for Code LLMs to Learn and Improve (IBM Research, NeurIPS 2025)

- **URL:** https://research.ibm.com/publications/lessons-learned-a-multi-agent-framework-for-code-llms-to-learn-and-improve
- **Published:** 2025-12-02 (NeurIPS 2025)
- **Authors:** Yuanzhe Liu, Ryan Deng, Tim Kaler, Xuhao Chen, Charles Leiserson, Yao Ma, Jie Chen (MIT, IBM Research, RPI, MSU)
- **Key findings:**
  - **LessonL framework:** solicitation-banking-selection mechanism where agents learn from each other's successes/failures
  - ParEval benchmark: LessonL achieves 0.91 correctness, 0.21 >2x speedup rate, 2.16x geometric mean speedup (serial mode); 0.86 correctness, 0.62 >2x, 3.46x speedup (OpenMP mode) -- outperforming GPT-4o (0.80/0.16/1.72 serial; 0.73/0.58/2.93 OpenMP)
  - PolyBench: LessonL achieves 0.77 correctness, 1.32x speedup (serial); 0.71 correctness, 3.40x speedup (OpenMP) -- vs GPT-4o at 0.51/1.12 serial; 0.60/2.73 OpenMP
  - Code generation: LessonL pass@1 of 0.915 on HumanEval, 0.878 on HumanEval+, 0.899 on MBPP, 0.765 on MBPP+ -- best on 3 of 4 benchmarks
  - Team of small LLMs (Deepseek7B + Qwen7B + Qwen14B) outperforms GPT-4o and even OpenAI o3 in cost-adjusted terms
  - 3-agent teams produce the greatest improvement; adding more agents yields diminishing returns
  - LessonL is Pareto optimal on speedup-vs-cost; MapCoder and MoA are least cost-effective
  - Case study: O(n^2) to O(n log n) divide-and-conquer optimization achieved 74.31x speedup
  - Case study: DFT precomputation optimization achieved 10.83x speedup
  - Ablation: lessons selected by speedup+relevance hybrid (half/half split) outperforms either alone; no-lessons variant consistently underperforms
  - Performance continuously improves with more rounds (tested up to 10); MoA degrades after 3 rounds, MapCoder plateaus after 2
- **Practical lessons:**
  - Agents do not need pre-specified roles when complementary strengths are unknown a priori
  - Lessons are more concise than code for communication -- reduces prompt costs
  - Negative lessons (failure cases) are essential -- they help agents avoid similar mistakes
  - Dynamic effectiveness adjustment of lessons is critical -- original speedup may not predict future performance
  - In serial mode, prioritize high-speedup lesson selection with dynamic adjustments; in OpenMP mode, favor high-relevance lessons
  - Lessons are interpretable and reusable -- creates educational artifacts as a byproduct
  - Main limitation: lesson solicitation and trials increase time-to-first-token (deferred latency)
- **Novel conclusions not from academic papers:**
  - This IS an academic paper (NeurIPS 2025), but the practical lessons about lesson selection strategy differences between serial vs parallel modes, and the specific observation that MoA degrades after 3 rounds while LessonL continues improving, are actionable insights beyond the paper's abstract claims
  - The cost analysis showing small-model teams are Pareto optimal while MapCoder/MoA are least cost-effective is a critical production insight
  - The specific case studies (74.31x speedup via algorithm change, 10.83x via precomputation) demonstrate what multi-agent collaboration can actually achieve
- **Should update skill:** YES -- add the lesson-based collaboration pattern to multi-agent collaboration strategies; note the 3-agent sweet spot; include the cost-effectiveness comparison (small teams Pareto optimal vs expensive multi-agent frameworks).

---

## Source 5: Notes from the 2025 "AI Agents in Production" Conference

- **URL:** https://markptorres.com/ai_workflows/2025-11-18-ai-agents-in-production-conference-notes
- **Published:** 2025-11-18
- **Author:** Mark P. Torres (conference notes from MLOps Community event)
- **Key findings:**
  - **Prosus stat:** shipped 7949 agents, only 15% worked; rest were "learning experiences"
  - **Voice AI (Elyos AI):** latency is critical -- warm starts, TTS provider diversity, tools close to orchestration layer, avoid unnecessary RAG
  - **Voice metrics:** TTFT, groundedness, interruptions, repetitions, outcome success, sentiment, most common failures
  - **Simulation-driven testing:** embed automated simulation suites into CI/CD; evaluate goal completion, brand-compliance, empathy, edge-case handling
  - **Fact-checking agents (5-agent system):** Classifier, Indexer, Extractor, Corrector, Verification -- automates fact-checker workflow
  - **Structured dissent pattern:** believer, skeptic, neutral agents debate decisions before consensus; first deployment: MCP server security swarm
  - Search agents: query-time content classification improves retrieval; scoring beyond LLM-as-judge (CTR, latency, retry rate)
- **Practical lessons:**
  - Adoption is best bottoms-up; give people tools and guardrails to experiment at scale
  - Hard work comes in encoding domain knowledge
  - 99.999% accuracy becoming table stakes; customers expect problems solved regardless of AI
  - Traditional TDD breaks for AI agents -- create eval suites and "golden path" user journeys
  - AI lets you ship quicker, revealing code was never the bottleneck
  - Always have escalation path to human (voice AI)
  - For long conversations: summarize well and often, leave tool calls outside context, push context compression
  - Good software engineering principles never expire -- AIOps piggybacks on MLOps on Ops
- **Novel conclusions not from academic papers:**
  - The 7949 agents / 15% success rate from Prosus is the most concrete production deployment statistic available anywhere -- the other 85% were learning experiences
  - The structured dissent pattern (believer/skeptic/neutral) as a production deployment for MCP server security is a specific real-world use case
  - The observation that "code was never the bottleneck" when AI lets you ship quicker is a business insight, not technical
  - The field diverging into specializations (voice AI vs MCP servers vs workplace adoption) with different considerations is an emerging meta-trend
- **Should update skill:** YES -- add the Prosus 15% success rate as a reality check; include structured dissent pattern for reliability; update evaluation section to note TDD breaks for agents and golden path testing is needed.

---

## Source 6: Memory Architecture Is the Real Bottleneck in Multi-Agent AI, Not Prompt Engineering (Reddit Discussion)

- **URL:** https://www.reddit.com/r/AI_Agents/comments/1r7e8jo/memory_architecture_is_the_real_bottleneck_in/
- **Published:** ~2026-04 (based on post ID)
- **Author:** arapkuliev (36 upvotes, 37 comments)
- **Key findings:**
  - **Core thesis:** Agent coordination needs distributed systems primitives -- persistent state, atomic operations, conflict resolution, performance optimization
  - **Token ratio observation:** ~90% of tokens used are input tokens (reading prompts, other AI answers, internet sources), only 10% output tokens -- millions of tokens/day, caching is critical
  - **Documentation-as-memory:** some teams use 15%+ of total LOC as documentation for agent state sharing (devlog.md pattern)
  - **Memory architecture failure mode:** agent A doesn't know what agent B discovered last week; facts exist in silos; confident wrong answers from missing context
  - **Granularity problem:** storing documents = bloated retrieval + token waste; storing atomic facts = lost relational meaning
  - **Working pattern:** event logs (who changed what, when) + derived state (current truth) + semantic summaries that decay over time
- **Practical lessons:**
  - Treat memory like a proper data layer: conflict resolution, atomic writes, the whole database playbook
  - Memory decaying matters -- otherwise memory accumulates entropy
  - The bottleneck shifts from prompt engineering to memory architecture at multi-agent scale
  - Concurrent retrieval under real agent load is the part that breaks most shared memory setups
  - File-based memory + git works: SOUL.md (identity), MEMORY.md (long-term), session-state.md (current context), daily logs
  - Teams treating this as distributed systems problems (not AI problems) are the ones shipping
  - Hindsight tool mentioned as working for structured memory layer instead of passing summaries
- **Novel conclusions not from academic papers:**
  - The 90/10 input-output token ratio is a real production observation with significant cost implications (caching could save millions)
  - The "15% of LOC as documentation" for agent state sharing is a concrete practice from a production team
  - The framing "stateless functions that happen to speak English" captures a fundamental production failure mode
  - The 3-tier memory structure (event logs + derived state + decaying semantic summaries) is practitioner wisdom not in papers
  - The concurrent retrieval under load as the breaking point for shared memory is a real-world observation
- **Should update skill:** YES -- critical update to memory architecture section: add the 90/10 token ratio observation, the 3-tier memory structure (event logs/derived state/decaying summaries), the concurrent retrieval warning, and the distributed systems framing for multi-agent memory.

---

## Cross-Source Synthesis

### Consistent Themes Across All 6 Sources

1. **Memory is the bottleneck:** Source 3 (Mem0/Graphiti benchmarks), Source 4 (lesson banking), Source 5 (context engineering), Source 6 (explicit thesis) all converge on memory architecture as the primary production constraint.

2. **Specialization beats generalization:** Source 2 (80/20 rule), Source 3 (five-layer stack with pluggable components), Source 4 (complementary strengths of small LLMs), Source 5 (specialized agent roles for fact-checking) all support focused agents.

3. **Coordination overhead is real:** Source 1 (128 msgs/sec contention threshold), Source 3 (42% more milestones but increased overhead), Source 4 (MapCoder/MoA least cost-effective), Source 6 (concurrent retrieval breaking point) all warn about coordination costs.

4. **Production reality vs. academic ideal:** Source 5 (15% success rate out of 7949 agents) is the most sobering statistic, contrasting sharply with academic benchmarks that assume controlled conditions.

5. **Distributed systems framing:** Sources 1, 3, and 6 explicitly frame multi-agent challenges as distributed systems problems (message buses, atomic operations, conflict resolution) rather than AI/ML problems.
