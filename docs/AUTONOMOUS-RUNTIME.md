---
title: "Opt-In Autonomous Runtime Contract"
graphId: "md:autonomous-runtime-contract"
doc_type: "Runtime Contract Reference"
date: "2026-12-30"
lang: "en-US"
schema: "agentic-canvas-os-runtime-reference/v1"
frontmatter_contract: "required"
status: "source-reference"
owner: "agentic-os"
source: "github.com/huijoohwee/agentic-os/runtime/agents/docs/AUTONOMOUS-RUNTIME.md"
---

# Opt-In Autonomous Runtime

[Agentic OS](https://github.com/huijoohwee/agentic-os/blob/main/runtime/agents/docs/AUTONOMOUS-RUNTIME.md) owns this contract. The version this repository runs is
installed as `agentic-os/agent-docs/AUTONOMOUS-RUNTIME.md`. Edit it at the owner; this page repeats none of it.

Canvas evidence, as last recorded here: the Worker can be explicitly configured for bounded composed agent execution while its shipped default remains fail-closed.

Current Canvas status is in [RUNTIME-READINESS.md](RUNTIME-READINESS.md).

The Worker exposes one authenticated composed-agent path at `POST /api/agent/run`. The path is absent in effect until an operator explicitly enables it, acknowledges provider spend, injects a trusted provider cost evidence verifier, supplies one source-bound definition, and aligns the generic model registry with the OpenAI Responses agent adapter. Missing or conflicting configuration returns `runtime_unconfigured` without a provider request.

Canvas checks: `npm run autonomous-runtime:check`.
