---
title: "Sandbox Agents Runtime Contract"
graphId: "md:sandbox-agents-runtime"
doc_type: "Runtime Contract Reference"
date: "2026-12-30"
lang: "en-US"
schema: "agentic-canvas-os-runtime-reference/v1"
frontmatter_contract: "required"
status: "source-reference"
owner: "agentic-os"
source: "github.com/huijoohwee/agentic-os/runtime/agents/docs/SANDBOX-AGENTS.md"
---

# Sandbox Agents Runtime

[Agentic OS](https://github.com/huijoohwee/agentic-os/blob/main/runtime/agents/docs/SANDBOX-AGENTS.md) owns this contract. The version this repository runs is
installed as `agentic-os/agent-docs/SANDBOX-AGENTS.md`. Edit it at the owner; this page repeats none of it.

Canvas evidence, as last recorded here: the local Node runtime has a real Podman adapter, deny-first authorizer, atomic file state store, and bounded independent local proof; the default Worker remains unconfigured and unverified.

Current Canvas status is in [RUNTIME-READINESS.md](RUNTIME-READINESS.md).

Canvas checks: `npm run sandbox-podman:check`, with `AGENTIC_SANDBOX_IMAGE` set to an immutable digest.
