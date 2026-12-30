---
title: "Upstream Dependency Admission Runtime"
graphId: "md:upstream-dependency-admission-runtime"
doc_type: "Runtime Contract Reference"
date: "2026-12-30"
lang: "en-US"
schema: "agentic-canvas-os-runtime-reference/v1"
frontmatter_contract: "required"
status: "source-reference"
owner: "agentic-os"
source: "github.com/huijoohwee/agentic-os/runtime/agents/docs/UPSTREAM-DEPENDENCY-ADMISSION.md"
---

# Upstream Dependency Admission Runtime

[Agentic OS](https://github.com/huijoohwee/agentic-os/blob/main/runtime/agents/docs/UPSTREAM-DEPENDENCY-ADMISSION.md) owns this contract. The version this repository runs is
installed as `agentic-os/agent-docs/UPSTREAM-DEPENDENCY-ADMISSION.md`. Edit it at the owner; this page repeats none of it.

Canvas evidence, as last recorded here: deterministic model-free evaluator behind a bounded authenticated application route; evaluator performs no filesystem, network, repository, release, or deployment mutation.

Current Canvas status is in [RUNTIME-READINESS.md](RUNTIME-READINESS.md).

## Application Runtime

The application exposes
`POST /api/upstream-dependency-admission/evaluate` through the existing
Agent-API and Cloudflare Worker. It requires the existing session Bearer token
and accepts at most 512 KiB of JSON.

- `200` returns any structurally valid domain result, including `blocked`
- `400` rejects invalid JSON or invalid admission structure with a typed code
- `401` rejects a missing, invalid, or expired session
- `405` rejects unsupported methods
- `413` rejects a body over the fixed limit
- `501` fails closed when session authentication is not configured

`GET /api/ready` exposes only sanitized route, authentication, source,
continuation, mutation, and model-free execution metadata. It never exposes the
session signing secret.

The guideline revision and module digest bind this implementation to exact
protected source bytes. Any source, implementation, dependency, or focused-proof
drift invalidates this runtime claim until the bound evidence is regenerated and
the focused check passes again.

## Validation

Run:

```sh
npm run upstream-dependency-admission:check
npm run upstream-dependency-admission:application:check
```

The checks cover the pure decisions plus authenticated HTTP routing, sanitized
readiness, valid blocked responses, disjoint continuation, invalid structure,
unsupported methods, and fail-closed missing authentication.

## Dev Deployment

Deployment is a separate product gate. Run only from a clean canonical `main`
at the exact protected source revision accepted through ADLC:

```sh
npm run upstream-dependency-admission:deploy:dev
```

The command reruns application proof and the web build, then invokes the pinned
Wrangler dependency for the `dev` environment with `--keep-vars` and `--strict`.
It preserves remote variables and secrets that this model-free endpoint does
not own and fails on conflicting remote configuration. It cannot deploy an
Agentic Canvas OS production Worker; production remains owned by the protected
consumer product-deployment owner.

`runtime-ready` applies to the evaluator and application route at the recorded
protected source revision. It does not promote evaluated dependencies or
consumers, and it does not establish deployment until an exact-revision Dev
version and live authenticated response are recorded.
