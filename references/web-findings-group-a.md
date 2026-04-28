# Web Source Findings -- Group A (Architecture Patterns)

## Source 1: Patterns for Building LLM-based Systems & Products
- **URL:** https://eugeneyan.com/writing/llm-patterns/
- **Author/Date:** Eugene Yan (Ziyou Yan), 2023-07-30
- **Key findings (bullet points with specific data):**
  - 7 key patterns organized on a 2x2 spectrum (data-to-user, defensive-to-offensive): Evals, RAG, Fine-tuning, Caching, Guardrails, Defensive UX, Collect User Feedback
  - GPT-4 as evaluator achieves Spearman correlation of 0.514 with human judgments (G-Eval framework)
  - GPT-4 self-enhancement bias: favors its own outputs with 10% higher win rate; Claude-v1 favors itself at 25%
  - GPT-4 grading agreement with humans: 85%, higher than human-to-human agreement (81%) -- Vicuna paper
  - Sequoia survey: 88% of respondents believe retrieval will be key component of their LLM stack
  - DPR achieves 65.2% top-5 accuracy vs. 42.9% for BM25 baseline
  - QLoRA reduces memory for fine-tuning 65B model from >780GB to 48GB
  - RETRO retrieves from 2T token database in 10ms using SCaNN
  - Anecdote: LLM-based customer support A/B test showed 12x more losses vs. human team
  - MMLU scores fluctuate widely based on implementation (HuggingFace comparison of original vs. HELM vs. EleutherAI)
  - HyDE reframes relevance modeling from representation learning to generation task
  - Hybrid retrieval (BM25 + semantic) outperforms either alone for named entities, acronyms, IDs
  - Top MTEB embedding models (as of Aug 2023): GTE family (Alibaba DAMO), 0.67GB for large, 0.22GB for base
  - Google People + AI Guidebook: 23 patterns; Microsoft Human-AI guidelines: 18 rules
- **Novel conclusions not from academic papers:**
  - MMLU and BLEU/ROUGE are unreliable for product eval due to implementation sensitivity and poor human correlation
  - Caching based on semantic similarity is risky; better to cache on Item IDs, pairs of IDs, or constrained inputs
  - "Chat is not the right UX for most user experiences" -- higher effort leads to higher expectations harder to meet
  - InstructGPT required 13k instruction-output samples for SFT, 33k comparisons for reward modeling, 31k unlabeled prompts
  - LLM-as-judge has position bias, verbosity bias, and self-enhancement bias that must be mitigated
- **Should update skill:** YES -- multi-agent-research skill should incorporate: (a) eval-driven development approach, (b) hybrid retrieval best practice, (c) cost control via token budgets and model routing, (d) human-in-the-loop as non-negotiable

---

## Source 2: Building Multi-Agent AI Systems: Architecture Patterns and Best Practices
- **URL:** https://explore.n1n.ai/blog/building-multi-agent-ai-systems-architecture-best-practices-2026-02-09
- **Author/Date:** n1n.ai team, 2026-02-09
- **Key findings (bullet points with specific data):**
  - Agent = continuous loop (vs. chatbot = stateless function). Four characteristics: Autonomous Action, Iterative Reasoning (ReAct), State Persistence, Goal-Directed Behavior
  - Core tool-calling loop pattern: `while True: invoke -> if tool_calls: execute + feed back -> else: return`
  - Multi-agent patterns table: Supervisor (general coding/research), Hierarchical (enterprise software dev), Joint Collaboration (creative writing), Debate/Consensus (high-stakes decisions)
  - Claude 3.5 Sonnet recommended for tool accuracy; OpenAI o3-mini for complex logical branching
  - "Tool confusion" occurs when single agent has too many tools or too large context window
  - Key recommendation: model agent as State Machine, not freeform Python while loop (LangGraph approach)
  - Deterministic routing: write unit tests for transition logic without calling LLM
  - Tool design rules: (1) verbose docstrings, (2) Pydantic/JSON Schema type safety, (3) atomic operations over monolithic tools, (4) inject context at runtime (never ask LLM for session_id/api_key)
  - Production cost: single user request might trigger 10 LLM calls
  - Cost control: model routing (small model for routing, large for work), semantic caching, hard-code max 15 iterations then human intervention
  - Observability: trace entire graph -- every tool call, exact prompt per step, latency per node, token usage per session
- **Novel conclusions not from academic papers:**
  - "Building multi-agent systems is more about software engineering than prompt engineering"
  - 15-step token budget as practical hard limit before human intervention
  - Atomic tool design (create_file + write_code + run_test vs. create_full_app) is critical for LLM recovery
  - You cannot debug an agent by looking at final output -- must trace entire graph execution
- **Should update skill:** YES -- directly relevant to skill's core: (a) state machine modeling requirement, (b) 15-step token budget rule, (c) atomic tool design principle, (d) observability requirements

---

## Source 3: Multi-Agent Multi-LLM Systems: The Future of AI Architecture (Complete Guide 2026)
- **URL:** https://dasroot.net/posts/2026/02/multi-agent-multi-llm-systems-future-ai-architecture-guide-2026/
- **Author/Date:** dasroot.net, 2026-02-08
- **Key findings (bullet points with specific data):**
  - DeepSeek R1 introduced RLVR (Reinforcement Learning with Verifiable Rewards) and GRPO algorithm
  - Training costs for SOTA models reduced from projected $50-500M to closer to $5M
  - Clear role definitions reduce task failure rates by up to 35% in large-scale AI projects
  - ChatDev framework: restricting agents to MCP-compliant tools improves security and efficiency
  - Integrating multiple LLMs reduces error rates by up to 40% in complex software development tasks
  - MetaGPT (LLM-A + LLM-B): 92% accuracy on multi-step coding vs. 73% with single LLM
  - GoA (Graph-of-Agents) framework: achieves 89.4% accuracy on MMLU-Pro by selecting only 3 of 6 available agents
  - MCP version 2.1 (2026): enhanced permission verification, real-time data access, secure API integration
  - A2A (Agent-to-Agent) Protocol enables unsupervised cross-functional collaboration (e.g., Sales + Finance)
  - Deloitte 2026 agent orchestration framework: 90% task completion in cross-functional AI workflows
  - qwen2.5:14b achieves 96.6% success rate with 7.3 seconds latency on commodity hardware
  - 89% of organizations implementing AI agent observability
  - GPT-5 and Gemini 3: up to 200k token context windows, native multimodal support
  - Kubernetes 1.35: improved CPU share-to-weight conversion, Ingress NGINX retirement -> Gateway API required
  - Monitoring platforms: Maxim AI (distributed tracing), Arize AI (drift detection), LangSmith, Langfuse, Levo.ai (runtime governance)
  - Common troubleshooting: infinite loops between agents, circular handoffs, stalled agents
- **Novel conclusions not from academic papers:**
  - Multi-LLM integration (not just multi-agent) is a distinct optimization axis -- different models for different sub-tasks
  - GoA's node sampling (selecting subset of agents) is more efficient than using all available agents
  - MCP is becoming a "must-have" for enterprise-level AI agent deployment
  - Procedural reliability testing framework covers tool initialization, parameter handling, and execution phases
  - 2026 infrastructure stack: Python 3.14, Kubernetes 1.35, Gateway API (replacing Ingress NGINX)
- **Should update skill:** YES -- (a) multi-LLM integration as distinct pattern, (b) GoA selective agent approach, (c) MCP protocol requirement, (d) observability platform landscape, (e) concrete benchmarks for model selection

---

## Source 4: The Complete Guide to AI Agent Architectures in 2026
- **URL:** https://agnt.gg/articles/the-complete-guide-to-ai-agent-architectures-2026
- **Author/Date:** Annie @ AGNT, 2026-01-31
- **Key findings (bullet points with specific data):**
  - Foundation for all architectures: Augmented LLM = Retrieval (RAG) + Tools + Memory
  - Single-agent patterns catalogued: ReAct, Reflexion (self-reflection), Tree of Thoughts (branch exploration), Plan-and-Execute (two-phase)
  - Anthropic's 5 canonical workflow patterns: Prompt Chaining, Routing, Parallelization (sectioning + voting), Orchestrator-Workers, Evaluator-Optimizer
  - Multi-agent orchestration patterns: Sequential Pipeline, Concurrent (Fan-out/Fan-in), Group Chat (AutoGen-style), Handoff (OpenAI Swarm-style), Magentic-One (Microsoft: Orchestrator + WebSurfer + FileSurfer + Coder + ComputerTerminal)
  - Cognitive/hybrid architectures: Reactive (stimulus-response), Deliberative (world model + planning), Hybrid Layered (fast reactive + slow deliberative), Neural-Symbolic (neural + symbolic reasoning)
  - Architecture comparison matrix with Complexity/Latency ratings for each pattern
  - Decision framework: 8-step escalation from single LLM call -> multi-agent system
  - Anthropic key quote: "Start with direct LLM API calls with prompt chaining, and only increase complexity when simpler solutions fall short"
- **Novel conclusions not from academic papers:**
  - "Complexity for complexity's sake is the #1 failure mode" (Anthropic warning)
  - Distinction: Workflows = predefined code paths; Agents = LLMs dynamically direct own processes
  - Free-form text between agents leads to error accumulation -- always use structured outputs (JSON/schema)
  - Most production agents use the Hybrid Layered pattern (reactive + deliberative combined)
  - Neural-Symbolic hybrid is essential for domains requiring both understanding AND precision (legal, medical, financial compliance)
- **Should update skill:** YES -- (a) Anthropic's workflow vs. agent distinction, (b) 8-step decision framework is directly applicable to skill design, (c) structured output requirement between agents, (d) Magentic-One as reference architecture

---

## Source 5: Building Multi-Agent AI Systems: Architecture Patterns and Best Practices
- **URL:** https://dev.to/matt_frank_usa/building-multi-agent-ai-systems-architecture-patterns-and-best-practices-5cf
- **Author/Date:** matt_frank_usa (InfraSketch), 2026-02-09
- **Key findings (bullet points with specific data):**
  - Agent = loop with branching logic, tool access, memory (vs. chatbot = input in, output out)
  - Tool-calling agents are the dominant production pattern: no brittle regex parsing, typed parameter validation, parallel tool execution, built-in self-correction
  - Plan-and-Execute trade-off: more token-expensive (extra LLM call for planning) but prevents agent from losing track during long tasks
  - Supervisor pattern: focused context window + smaller tool set + specific system prompt = reduces confusion, improves tool selection accuracy. Downside: supervisor bottleneck, inter-agent communication adds latency and cost
  - Hierarchical teams: in practice, most production systems use at most 2 levels (overhead at each level)
  - State machine benefits: explicit control flow, conditional routing via deterministic Python, composable graphs (nested sub-graphs)
  - LangGraph checkpointing: saves state at each step, enables resume from last successful step on failure (SQLite/PostgreSQL/Redis persistence)
  - Tool design principles: (1) descriptive names + docstrings, (2) typed parameters with enums/ranges, (3) atomic operations, (4) informative return values, (5) inject context automatically
  - Cost control strategies: model routing (Haiku for simple, Sonnet/Opus for complex), token budgets, session-level caching, early termination detection
  - Async execution: agent tasks exceed API gateway timeouts (typically 30 seconds); InfraSketch returns session ID immediately, frontend polls every 2 seconds
  - InfraSketch: complex diagrams take 30-60 seconds to generate
  - Error categorization: model error, tool error, timeout, validation failure -- essential for identifying systemic issues
  - Observability: structured logging (session ID, step type, inputs, outputs, duration), trace visualization, state snapshots, error categorization
- **Novel conclusions not from academic papers:**
  - "The difference between a demo and a production agent is failure handling" -- differentiate transient errors (retry with backoff), input errors (feed back to model), logic errors (re-prompt with additional context)
  - 30-second API gateway timeout is the typical ceiling; async pattern with polling is mandatory for production
  - Most production systems use at most 2 hierarchy levels (practical observation, not theoretical)
  - Session_id injection at runtime vs. asking LLM to provide it: eliminates hallucination of session identifiers
  - Early termination: detect when agent is looping without progress and kill it
- **Should update skill:** YES -- (a) async execution pattern for long tasks, (b) 3-level error classification (transient/input/logic), (c) 2-level hierarchy practical limit, (d) checkpointing/resume requirement

---

## Source 6: LLM Architectures in Action: Building a Multi-Agent Research Assistant with LangChain and LangGraph
- **URL:** https://medium.com/infinitgraph/llm-architectures-in-action-building-a-multi-agent-research-assistant-with-langchain-and-langgraph-1627f6770101
- **Author/Date:** Alaa Dania Adimi, 2025-04-17
- **Key findings (bullet points with specific data):**
  - Single-agent vs. multi-agent comparison: single-agent = low complexity, zero inter-agent coordination, potentially lighter compute; multi-agent = handles complexity, parallel processing, utilizes smaller specialized models but adds coordination overhead
  - Hand-off Pattern: agents pass tasks among themselves based on predefined rules/conditions
  - Collaborative Filtering Pattern: multiple expert agents (industry, technical, fundamental) contribute to recommendation
  - Three-phase research assistant workflow: (1) Decomposition -> (2) Search -> (3) Synthesis
  - Full code implementation using LangGraph StateGraph with TypedDict state schema
  - Uses gpt-4o-mini model for decomposition and synthesis; arxiv.Search with max_results=3 per subquestion
  - State includes: question, subquestions, results, reasoning, report
  - MACRec framework (arXiv:2402.15235) enhances recommendation systems through specialized agents
- **Novel conclusions not from academic papers:**
  - "Reasoning" component enables LLM agent to actively think throughout problem-solving (distinct from memory/tools/retrieval)
  - Short-term vs. long-term memory distinction in agent architecture: short-term holds immediate conversation context, long-term retains knowledge over time for personalization
  - The three-phase decomposition-search-synthesis workflow is a concrete, reproducible pattern for research tasks
  - Risk of "tool-overload confusion" when solo LLM has too many tool integrations
- **Should update skill:** YES -- (a) three-phase workflow pattern (decompose-search-synthesize) is directly applicable to research skill, (b) collaborative filtering as a pattern for recommendation tasks

---

## Cross-Source Synthesis: Common Themes

1. **Start Simple:** All 6 sources converge on "start with single agent, add complexity only when demonstrably needed." Anthropic's explicit warning: complexity for its own sake is the #1 failure mode.

2. **State Machine > Freeform Loop:** Sources 2, 3, and 5 all emphasize modeling agents as state machines with deterministic routing, not freeform while loops.

3. **Tool Design is Critical:** Sources 2, 4, and 5 agree: atomic operations, descriptive names, typed parameters, runtime context injection.

4. **Observability is Non-Negotiable:** Sources 2, 3, 5 all stress that you cannot debug what you cannot trace -- every tool call, every prompt, every state transition must be logged.

5. **Cost Control Strategies:** Token budgets (15-step limit), model routing, caching, early termination detection, async execution for long-running tasks.

6. **Multi-LLM Integration:** Source 3 introduces this as distinct from multi-agent -- using different models for different sub-tasks (e.g., one for NLU, one for code generation), showing 40% error rate reduction.

7. **Protocol Standards Emerging (2026):** MCP 2.1, A2A Protocol, Agent Communication Protocol (ACP) -- becoming must-haves for enterprise deployments.
