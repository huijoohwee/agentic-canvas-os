---
title: "Agentic Canvas OS Cache Context Contract"
graphId: "md:agentic-canvas-os-cache-context"
doc_type: "Runtime Contract Reference"
date: "2026-12-30"
lang: "en-US"
schema: "agentic-canvas-os-runtime-reference/v1"
frontmatter_contract: "required"
status: "source-reference"
owner: "agentic-os"
source: "github.com/huijoohwee/agentic-os/runtime/agents/docs/CACHE-CONTEXT.md"
---

# Cache Context

[Agentic OS](https://github.com/huijoohwee/agentic-os/blob/main/runtime/agents/docs/CACHE-CONTEXT.md) owns this contract. The version this repository runs is
installed as `agentic-os/agent-docs/CACHE-CONTEXT.md`. Edit it at the owner; this page repeats none of it.

Canvas evidence, as last recorded here: deterministic local stable-prefix reuse with provider cache status kept unverified until returned usage proves a read or write.

Current Canvas status is in [RUNTIME-READINESS.md](RUNTIME-READINESS.md).

## Storage and timing

The context registry is bounded, per-isolate memory. It adds no disk cache or durable user state.
For a local E2E sample, record the exact OS pin and policy input, then time cold initialization and
warm local reuse separately. Registry counters describe only this local owner; provider cache hits
remain unverified until response usage proves them. Do not clear browser data, Worker state or other
product storage as part of context-cache maintenance. Reuse shared Agentic OS validation receipts for
command elapsed time and supported CPU/RSS measurements; keep those host-process metrics separate
from isolate memory and provider-side cache evidence.
