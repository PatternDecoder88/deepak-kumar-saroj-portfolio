export interface LabNode {
  id: string;
  step: string;
  title: string;
  purpose: string;
  input: string;
  output: string;
  technology: string;
  guardrail?: string;
}

export interface EcosystemTool {
  name: string;
  category:
    | "Agent Frameworks"
    | "Interoperability"
    | "Local Models & Inference"
    | "Retrieval & Vector Search"
    | "Model Routing"
    | "Evaluation"
    | "Observability"
    | "Backend & AI Integration";
  status: "USED" | "EXPERIMENTED" | "EXPLORING";
  role: string;
  notes: string;
  docsUrl: string;
  relatedProjectIds?: string[];
}

export interface RoadmapItem {
  code: string;
  title: string;
  status: "Exploring" | "Prototype Planned";
  challenge: string;
  architecture: string[];
  technologies: string[];
}

export const AGENTIC_NODES: LabNode[] = [
  {
    id: "input",
    step: "01",
    title: "User Input",
    purpose: "Captures natural-language operational questions while applying length, schema, and safety validation.",
    input: "Raw operator query + authenticated session context",
    output: "Validated, sanitized prompt payload",
    technology: "FastAPI · Pydantic",
    guardrail: "Input length caps & injection filtering",
  },
  {
    id: "intent",
    step: "02",
    title: "Context & Intent Analysis",
    purpose: "Resolves entity references (vehicle IDs, time windows, permissions) before invoking the model.",
    input: "Sanitized prompt + user scope",
    output: "Structured intent frame & scoped context",
    technology: "Python · Session State",
    guardrail: "Tenant & device access control scope",
  },
  {
    id: "orchestrator",
    step: "03",
    title: "Agent Orchestration",
    purpose: "Coordinates multi-step state transitions, retry budgets, and termination criteria.",
    input: "Intent frame + registered tool catalog",
    output: "Next action decision (tool call or final reply)",
    technology: "LLM Integration · State Graph",
    guardrail: "Bounded step count & timeout budget",
  },
  {
    id: "selection",
    step: "04",
    title: "Tool Selection",
    purpose: "Maps natural language to a typed, read-only tool schema with validated JSON arguments.",
    input: "Tool JSON schemas + conversation state",
    output: "Structured tool invocation request",
    technology: "LLM Tool Calling · Pydantic",
    guardrail: "Strict allowlist of approved functions",
  },
  {
    id: "execution",
    step: "05",
    title: "Tool Execution",
    purpose: "Executes deterministic backend handlers with human-approval gates for any mutating action.",
    input: "Validated tool arguments",
    output: "Raw operational records or structured error",
    technology: "FastAPI Handlers · REST APIs",
    guardrail: "Read-only default; human approval for mutations",
  },
  {
    id: "systems",
    step: "06",
    title: "External Systems / DB",
    purpose: "Queries live operational sources such as MongoDB collections and GPS tracking services.",
    input: "Parameterized database / service query",
    output: "Factual telemetry, trip history, or fleet status",
    technology: "MongoDB · GPS Services",
    guardrail: "No raw shell or unparameterized queries",
  },
  {
    id: "validation",
    step: "07",
    title: "Result Validation",
    purpose: "Verifies tool outputs are complete, handles empty/error states gracefully, and prevents hallucination.",
    input: "Tool execution result",
    output: "Verified grounding context or fallback error",
    technology: "Pydantic · Error Recovery",
    guardrail: "Explicit fallback when data is missing",
  },
  {
    id: "response",
    step: "08",
    title: "Final Response",
    purpose: "Formats grounded records into a concise, actionable operational answer.",
    input: "Verified tool output",
    output: "Structured JSON / natural-language reply",
    technology: "FastAPI · Structured Output",
  },
];

export const RAG_PIPELINE_NODES: LabNode[] = [
  { id: "docs", step: "01", title: "Documents", purpose: "Source operational manuals, fleet logs, or technical references.", input: "PDF, Markdown, structured records", output: "Raw document stream", technology: "Ingestion Pipeline" },
  { id: "extract", step: "02", title: "Extraction", purpose: "Parses clean text and structural metadata while stripping layout noise.", input: "Raw files", output: "Normalized text + source metadata", technology: "Python Parsers" },
  { id: "chunk", step: "03", title: "Chunking", purpose: "Splits text into semantically coherent passages with source IDs.", input: "Normalized text", output: "Indexed passages with doc/section IDs", technology: "Overlap Chunking" },
  { id: "embed", step: "04", title: "Embeddings", purpose: "Encodes chunks into dense vectors alongside lexical terms for hybrid recall.", input: "Document chunks", output: "Vector representations", technology: "Embedding Models (Exploring)" },
  { id: "vdb", step: "05", title: "Vector Database", purpose: "Stores embeddings and metadata filters for low-latency similarity search.", input: "Vectors + metadata", output: "Queryable index", technology: "Qdrant / pgvector (Exploring)" },
  { id: "retrieve", step: "06", title: "Retrieval", purpose: "Fetches top-K candidate passages matching the user query.", input: "Query tokens / vector", output: "Ranked candidate passages", technology: "Hybrid Search" },
  { id: "rerank", step: "07", title: "Optional Reranking", purpose: "Re-scores top candidates for higher precision before context assembly.", input: "Top-K passages", output: "Precision-ordered context", technology: "Cross-Encoder (Exploring)" },
  { id: "assemble", step: "08", title: "Context Assembly", purpose: "Packages passages with source IDs and prompt-injection delimiters.", input: "Top passages", output: "Grounded context prompt", technology: "Prompt Templates" },
  { id: "llm", step: "09", title: "LLM Synthesis", purpose: "Generates a concise answer strictly constrained to retrieved context.", input: "Assembled context + query", output: "Draft grounded answer", technology: "Hosted / Local LLM" },
  { id: "cite", step: "10", title: "Grounded Answer + Citations", purpose: "Returns verified citations or explicitly refuses when context is absent.", input: "Draft answer + source IDs", output: "Cited response or refusal", technology: "Citation Verifier" },
];

export const MCP_CONCEPTS: LabNode[] = [
  { id: "server", step: "01", title: "MCP Server", purpose: "Exposes domain capabilities (fleet telemetry, docs, sensors) via a standardized protocol.", input: "JSON-RPC / HTTP / stdio transport", output: "Discoverable tools & resources", technology: "Model Context Protocol" },
  { id: "discover", step: "02", title: "Tool Discovery", purpose: "Allows an AI client to dynamically list available tools without hardcoding endpoints.", input: "tools/list request", output: "Catalog of tool names & descriptions", technology: "MCP Client ↔ Server" },
  { id: "schemas", step: "03", title: "Tool Schemas", purpose: "Publishes strict JSON Schema contracts defining required arguments and types.", input: "Schema definition", output: "Typed parameter validation contract", technology: "JSON Schema · Pydantic" },
  { id: "invoke", step: "04", title: "Tool Invocation", purpose: "Calls a specific tool with structured arguments after policy checks.", input: "tools/call { name, arguments }", output: "Scoped execution trigger", technology: "Structured Tool Call" },
  { id: "result", step: "05", title: "Tool Result", purpose: "Returns deterministic JSON/text payloads back to the agent context.", input: "Backend service output", output: "Structured MCP content blocks", technology: "FastAPI · MongoDB" },
  { id: "boundary", step: "06", title: "Permission Boundary", purpose: "Enforces read-only defaults, rate limits, and human confirmation before any write action.", input: "Invocation + user role", output: "Allow / Deny / Require Approval", technology: "RBAC · Approval Gate" },
];

export const MODEL_SERVING_OPTIONS = [
  {
    id: "hosted",
    title: "Hosted Model APIs",
    status: "Used in AI Fleet Assistant",
    strengths: "Fastest path to strong tool-calling reliability with zero GPU infrastructure to maintain.",
    tradeoffs: "Per-token cost, external network latency, and strict data-privacy review required for enterprise records.",
    stack: "Python · FastAPI · REST APIs",
  },
  {
    id: "local",
    title: "Local Model Execution (Ollama)",
    status: "Experimented Locally · Architectural Demo Only",
    strengths: "Runs open-weight models locally for private prototyping and zero API billing during development.",
    tradeoffs: "Hardware-bound (VRAM/RAM); never expose a personal laptop's local Ollama port to the public internet.",
    stack: "Ollama · Local HTTP Streaming",
  },
  {
    id: "serving",
    title: "Dedicated Serving (vLLM)",
    status: "Exploring (Conceptual Architecture)",
    strengths: "High-throughput paged-attention serving for self-hosted production workloads on dedicated GPU nodes.",
    tradeoffs: "Requires GPU provisioning, autoscaling, and operational monitoring.",
    stack: "vLLM · OpenAI-Compatible API",
  },
  {
    id: "routing",
    title: "Model Routing (LiteLLM)",
    status: "Exploring (Conceptual Architecture)",
    strengths: "Unified gateway to route simple vs. complex queries across providers with fallback and spend limits.",
    tradeoffs: "Adds an extra proxy hop that must be monitored for latency and availability.",
    stack: "LiteLLM · Fallback Policies",
  },
];

export const EVAL_PILLARS = [
  { title: "Response Quality", detail: "Checks whether answers directly resolve the operator's operational question clearly and concisely." },
  { title: "Groundedness", detail: "Verifies every factual claim matches retrieved MongoDB/GPS tool outputs or cited passages." },
  { title: "Tool-Call Success", detail: "Tracks schema-valid argument generation, correct tool selection, and zero unintended mutations." },
  { title: "Latency & Token Usage", detail: "Measures end-to-end API response time (ms) and prompt/completion token efficiency per request." },
  { title: "Failure Handling", detail: "Tests timeout recovery, missing-entity refusals, rate-limit responses, and upstream DB outages." },
  { title: "Reproducible Test Cases", detail: "Maintains fixed golden query-to-tool test suites before deploying prompt or backend changes." },
];

export const ECOSYSTEM_TOOLS: EcosystemTool[] = [
  // Backend & AI Integration (USED in real projects)
  { name: "Python", category: "Backend & AI Integration", status: "USED", role: "Core language for FastAPI/Flask services, GPS ingestion, and AI backends.", notes: "Used in production across SIWI GPS Platform, SIWI AI Fleet Assistant, and MEDIX.", docsUrl: "https://docs.python.org/3/", relatedProjectIds: ["siwi-ai", "siwi-gps", "medix"] },
  { name: "FastAPI", category: "Backend & AI Integration", status: "USED", role: "Async Python API framework for telemetry pipelines and AI tool-calling backends.", notes: "Used in production for SIWI AI Fleet Assistant and SIWI GPS Tracking Platform.", docsUrl: "https://fastapi.tiangolo.com/", relatedProjectIds: ["siwi-ai", "siwi-gps"] },
  { name: "Pydantic", category: "Backend & AI Integration", status: "USED", role: "Typed schema validation for FastAPI payloads and structured LLM tool arguments.", notes: "Used alongside FastAPI to validate API contracts and tool parameters.", docsUrl: "https://docs.pydantic.dev/", relatedProjectIds: ["siwi-ai", "siwi-gps"] },
  { name: "REST APIs", category: "Backend & AI Integration", status: "USED", role: "Service contracts connecting mobile apps, GPS services, POS terminals, and AI backends.", notes: "Used across all mobile and backend projects.", docsUrl: "https://developer.mozilla.org/en-US/docs/Web/HTTP", relatedProjectIds: ["siwi-ai", "siwi-gps", "medix", "school-suite"] },
  { name: "WebSockets / Socket.IO", category: "Backend & AI Integration", status: "USED", role: "Real-time bidirectional event streaming for live transport maps and alerts.", notes: "Used in School Management & Bus Tracking Web App.", docsUrl: "https://socket.io/docs/v4/", relatedProjectIds: ["school-suite"] },

  // Agent Frameworks
  { name: "LangChain", category: "Agent Frameworks", status: "EXPERIMENTED", role: "Composable abstractions for LLM chains, prompts, and tool integrations.", notes: "Experimented with in prototype tool-calling and retrieval workflows.", docsUrl: "https://python.langchain.com/docs/introduction/" },
  { name: "LangGraph", category: "Agent Frameworks", status: "EXPLORING", role: "Stateful graph orchestration for cyclical agent workflows and human-in-the-loop checkpoints.", notes: "Exploring for multi-step operational agent state management.", docsUrl: "https://langchain-ai.github.io/langgraph/" },
  { name: "OpenAI Agents SDK", category: "Agent Frameworks", status: "EXPLORING", role: "Lightweight agent primitives for handoffs, guardrails, and typed tool execution.", notes: "Exploring agent handoff patterns and structured tracing.", docsUrl: "https://openai.github.io/openai-agents-python/" },
  { name: "CrewAI", category: "Agent Frameworks", status: "EXPLORING", role: "Role-based multi-agent collaboration framework.", notes: "Exploring multi-agent task delegation patterns.", docsUrl: "https://docs.crewai.com/" },
  { name: "Microsoft Agent Framework", category: "Agent Frameworks", status: "EXPLORING", role: "Enterprise multi-agent orchestration ecosystem (AutoGen / Semantic Kernel lineage).", notes: "Exploring enterprise agent architecture patterns.", docsUrl: "https://learn.microsoft.com/en-us/agent-framework/" },

  // Interoperability
  { name: "Model Context Protocol (MCP)", category: "Interoperability", status: "EXPERIMENTED", role: "Open standard connecting AI clients to external tools, schemas, and data sources.", notes: "Experimented with MCP tool discovery, schemas, and permission boundaries.", docsUrl: "https://modelcontextprotocol.io/" },
  { name: "Agent-to-Agent (A2A)", category: "Interoperability", status: "EXPLORING", role: "Open protocol enabling interoperable communication between independent AI agents.", notes: "Exploring cross-agent delegation standards.", docsUrl: "https://a2a-protocol.org/" },

  // Local Models & Inference
  { name: "Ollama", category: "Local Models & Inference", status: "EXPERIMENTED", role: "Local runtime for pulling and serving open-weight LLMs via HTTP streaming.", notes: "Experimented locally for private prototyping; not exposed publicly.", docsUrl: "https://ollama.com/" },
  { name: "vLLM", category: "Local Models & Inference", status: "EXPLORING", role: "High-throughput LLM inference and serving engine with PagedAttention.", notes: "Exploring self-hosted GPU serving architectures.", docsUrl: "https://docs.vllm.ai/" },
  { name: "Hugging Face Ecosystem", category: "Local Models & Inference", status: "EXPLORING", role: "Open-weight model hub, tokenizers, and evaluation datasets.", notes: "Exploring open models and embedding benchmarks.", docsUrl: "https://huggingface.co/docs" },

  // Retrieval & Vector Search
  { name: "Qdrant", category: "Retrieval & Vector Search", status: "EXPLORING", role: "High-performance vector search engine with payload filtering.", notes: "Exploring for dedicated RAG knowledge prototypes.", docsUrl: "https://qdrant.tech/documentation/" },
  { name: "pgvector", category: "Retrieval & Vector Search", status: "EXPLORING", role: "Vector similarity search extension directly inside PostgreSQL.", notes: "Exploring unified relational + vector indexing.", docsUrl: "https://github.com/pgvector/pgvector" },

  // Model Routing
  { name: "LiteLLM", category: "Model Routing", status: "EXPLORING", role: "Unified gateway for routing requests, fallbacks, and budgets across LLM providers.", notes: "Exploring multi-provider abstraction and fallback routing.", docsUrl: "https://docs.litellm.ai/" },

  // Evaluation
  { name: "Ragas", category: "Evaluation", status: "EXPLORING", role: "Evaluation framework for RAG faithfulness, context recall, and answer relevancy.", notes: "Exploring automated RAG quality gates.", docsUrl: "https://docs.ragas.io/" },
  { name: "DeepEval", category: "Evaluation", status: "EXPLORING", role: "Unit-testing framework for LLM outputs, hallucination checks, and tool-call accuracy.", notes: "Exploring regression testing for AI backends.", docsUrl: "https://docs.confident-ai.com/" },

  // Observability
  { name: "Arize Phoenix", category: "Observability", status: "EXPLORING", role: "Open-source tracing and evaluation platform for LLM spans and retrieval debugging.", notes: "Exploring visual trace inspection for agent steps.", docsUrl: "https://docs.arize.com/phoenix" },
  { name: "OpenTelemetry", category: "Observability", status: "EXPLORING", role: "Vendor-neutral distributed tracing and metrics standard across APIs and AI calls.", notes: "Exploring end-to-end latency and error telemetry.", docsUrl: "https://opentelemetry.io/docs/" },
];

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    code: "A",
    title: "RAG Knowledge Intelligence System",
    status: "Prototype Planned",
    challenge: "Building hybrid dense + lexical retrieval with strict citation grounding and refusal behavior for technical documentation.",
    architecture: ["Docs", "Chunking", "Qdrant / pgvector", "Rerank", "Cited Answer"],
    technologies: ["Python", "FastAPI", "Qdrant", "pgvector", "Ragas"],
  },
  {
    code: "B",
    title: "MCP Tool Server",
    status: "Exploring",
    challenge: "Exposing read-only fleet and device diagnostic tools over Model Context Protocol with typed JSON schemas and explicit permission boundaries.",
    architecture: ["MCP Client", "Tool Discovery", "Schema Check", "Read-Only API"],
    technologies: ["MCP", "Python", "FastAPI", "Pydantic"],
  },
  {
    code: "C",
    title: "Local LLM Model Playground",
    status: "Exploring",
    challenge: "Benchmarking local open-weight models for structured tool calling and latency trade-offs versus hosted APIs.",
    architecture: ["Prompt Suite", "Ollama / vLLM", "JSON Validator", "Latency Log"],
    technologies: ["Ollama", "vLLM", "LiteLLM", "Python"],
  },
  {
    code: "D",
    title: "AI Evaluation & Observability Dashboard",
    status: "Prototype Planned",
    challenge: "Tracking tool-call accuracy, groundedness, token budgets, and failure traces across prompt iterations.",
    architecture: ["Golden Dataset", "Runner", "OpenTelemetry", "Scorecard"],
    technologies: ["DeepEval", "Ragas", "Arize Phoenix", "OpenTelemetry"],
  },
  {
    code: "E",
    title: "Voice-Based AI Assistant",
    status: "Exploring",
    challenge: "Enabling hands-free operational queries for field technicians and drivers with low-latency speech-to-tool execution.",
    architecture: ["Speech Input", "Intent Router", "Tool Call", "Voice Reply"],
    technologies: ["Android SDK", "FastAPI", "WebSockets", "LLM Tool Calling"],
  },
  {
    code: "F",
    title: "Multi-Agent Operational Workflow",
    status: "Exploring",
    challenge: "Coordinating specialized telemetry, maintenance, and reporting agents with explicit human approval checkpoints.",
    architecture: ["Planner Agent", "Specialist Tools", "Approval Gate", "Audit Log"],
    technologies: ["LangGraph", "FastAPI", "MongoDB", "MCP"],
  },
];
