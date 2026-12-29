# agentic-canvas-os

Local observability workspace showing agentic-graph's native Mission Overview and Dashboard only.
`npm run dev` serves the Graph-owned entry with the repository allowlist in
`config/observability-workspace.json`. Mission documents retain their native archive schema;
existing agent and lifecycle owners retain execution authority.
The separate Worker API authenticates callers, forwards `/api/invoke` and `/api/run`
to its configured MCP control plane, and exposes runtime readiness.

This repo holds no model provider keys in source or client bundles. Runtime
secrets are Cloudflare secret bindings; the browser only sees public URLs.

Agent execution, orchestration, swarm, Toolkit, and their generic state transports
use the [pinned OS runtime](https://github.com/huijoohwee/agentic-os/blob/69c869816885c754fb1ee3d131d2b45e63b9896b/runtime/agents/README.md).
Fifty-eight optional capability modules use explicit OS package subpaths.
Owner tests are imported from the same protected packages. Existing HTTP and
Worker callers retain named-export contracts.
[Commerce owns admission](https://github.com/huijoohwee/agentic-commerce-os/tree/a632166eb8e4258f55301b5089aa78da663e0d21/src/admission)
and extends the generic state owner through an injected Worker extension.
The minified Worker retains the existing class names and same-Worker release probe.
Remaining application assets and deployment stay subject to the
[approved consolidation plan](https://github.com/huijoohwee/agentic-os/blob/69c869816885c754fb1ee3d131d2b45e63b9896b/guides/DURABLE-WORKFLOWS.md).
This source cutover does not prove a production deployment.

## Production retirement

The old `agentic-canvas-os` production Worker and its `CanvasRoom` namespace
were removed on 2026-09-16 after explicit operator approval. The only stored
room contained the `Production Smoke` test node and no links. Private graph
snapshot and deployed-code evidence are retained; the snapshot is not a full
Durable Object storage backup. The separate `agentic-canvas-os-dev` Worker
and its namespaces remain preserved.

The obsolete production workflow, uploader, activation controller and their
exclusive contracts/tests are removed. No package command prepares or executes
that retired production release. Shared deployment identity and receipt
contracts remain owned by their native packages and keep their tests.
Use the source-owned OS runtime and Commerce/Graph release owners for current
production work. This checkpoint does not claim full repository retirement.

## Retired one-off recovery tooling

The 12 PR #825 recovery controllers and their exclusive tests are retired.
They have no remaining source callers; current lifecycle operations use the pinned
OS commands below. Their exact source remains in [Git history](https://github.com/huijoohwee/agentic-canvas-os/tree/b35aef7a28fecf526a9cb6babcc8ff0d4c999418/scripts).
This source cleanup changes no retained recovery records, refs or provider state.

## Start Here

This repository consumes one pinned global ADLC harness. Read [AGENTS.md](./AGENTS.md)
first and continuously comply with the installed owners:

- `node_modules/agentic-os/guides/SYSTEM-PROMPT-RUNTIME.md`
- `node_modules/agentic-os/docs/adlc-runtime-rules.md`
- `node_modules/agentic-os/docs/START-WORKFLOW.md`
- `node_modules/agentic-os/docs/RELEASE-WORKFLOW.md`

Load `node_modules/agentic-os/guides/AUTONOMOUS-GOAL-PURSUIT.md` on demand
through the upstream guideline; do not copy its execution policy into ACOS.

ACOS retains only product, deployment, rollback, validation, runtime-readiness,
and authorization policy in [docs/PROJECT-RULES.md](./docs/PROJECT-RULES.md),
[docs/VALIDATION-RUNBOOK.md](./docs/VALIDATION-RUNBOOK.md),
[docs/RUNTIME-READINESS.md](./docs/RUNTIME-READINESS.md), the committed ADLC
profile, and the authenticated authority/transition policies.

Quick local path (installed Graph checkout required):

```bash
npm ci --ignore-scripts
npm run doctor
npm run doctor:product
npm run status
npm run check
npm run dev
```

The default workspace root is the canonical checkout's parent, including when Canvas runs in an
admitted worktree. Set `AGENTIC_WORKSPACE_ROOT` for another explicit repository collection and
`AGENTIC_GRAPH_ROOT` for an admitted Graph candidate containing the observability entry. The launcher
uses Graph's native preflight and Vite configuration, binds loopback with a strict port, and reports
the selected source identity. It never installs, fetches, replaces another server, or deploys.
Use `npm run dev -- --port 5175` to choose an available port. Use `npm run dev -- --check` to print each allowlisted repository's state and revision as JSON without starting the server. Source selection reads existing evidence;
explicit indexing is bounded and model-free. Missing run, index or provenance remains unavailable.

The shared UI contract reuses Graph's `AgentMissionOverview` / `AgentMissionDashboard` and the
Dashboard's built-in Explore D3 view. The entry must not import or show a separate source tree,
editor, canvas or module browser. Dashboard Source Evidence reads the exact archived mission bytes
and references at `/.workspace/<encoded-workflow-id>/agent-mission.manifest.json`.
The repository allowlist does not define another mission format or execution state.
Local verification at port 5175 confirms Dashboard-only archive/manifest evidence and built-in D3.
One explicit index read covered 443 sources, 38,032 nodes and 38,073 edges; the bounded view showed
200 nodes and 103 edges. At 1,106 px there was no horizontal overflow. Reading a fresh archive
without a linked index clears the prior graph. Native TypeScript checks pass; mobile verification remains pending.

`npm run web:build` invokes Graph's native build into `canvas/dist/observability`, then verifies
source identity, configuration digest, asset paths, sizes and hashes before atomic staging. It refuses an entry that loads an external asset and a published manifest that differs from the allowlist.
The inherited bundle and asset budgets are checked by the native build and required CI.
`npm run cloudflare:dev` remains the separate Worker API development command and also
requires a passing static build; its authentication and upstream bindings are separate
from local inspection. No deployment or release readiness is claimed.

Follow the pinned `node_modules/agentic-os/docs/START-WORKFLOW.md` and
`node_modules/agentic-os/docs/RELEASE-WORKFLOW.md`. Finish authorized unfinished
work and affected checks, LAND/publish, then END; inspect unpublished commits
even when the worktree is clean. Parking requires an explicit owner decision.
`npm run release:common` delegates directly to the pinned shared owner.
Required checks, independent candidate review (`evaluator != implementer`), protected
integration, integration proof, retirement, exact `remove-clean` worktree cleanup,
canonical synchronization, deployment, and rollback remain separate authorized
receipts under a hard USD 0 cap. The committed ACOS profile removes an exact
integrated clean worktree without force, quarantines ignored local bytes, and
retains dirty/uncertain checkouts, branches, reflogs, and Git objects.

Run the complete product collaboration and runtime-identity proof with:

```bash
npm run collaboration:gate
```

No local script, clean checkout, green check, merged pull request, or runtime response
creates lifecycle or deployment authority.

## Topology

```text
agentic-canvas-os Cloudflare Worker
  /                  -> Workers Static Assets from web/dist
  /api/auth/session  -> stateless Auth_Token
  /api/invoke        -> MCP forward to agentic-graph.agentic_canvas_os.docs.invoke
  /api/run           -> MCP forward to agentic-graph.video_remix.run
  /api/agent/run     -> opt-in authenticated composed agent execution
  /api/ready         -> sanitized runtime readiness

agentic-graph control plane
  airvio.co/agentic-os/control-plane/mcp
  airvio.co/agentic-os/doc-view?run=<runId>

application-registered model provider
  provider adapter + selected transport
```

The connector contracts are authored and proven in the agentic-graph (`agentic-graph`) repository. This
repo is the split product tier and keeps only the runtime seams it needs:
Cloudflare request adaptation, MCP forwarding, model-provider selection, and the
run-scoped canvas embed URL.

## Layout

| Path | Purpose |
|---|---|
| `wrangler.jsonc` | Cloudflare Worker source of truth: script, static assets, vars, required secrets. |
| `worker/index.js` | Cloudflare Worker entrypoint for API routes and static asset delegation. |
| `src/config.js` | Public config: Agent-API base and canvas base only. |
| `src/agent-api-endpoints.js` | Same-origin browser request helper for Cloudflare API routes. |
| `src/agentic-graph-mcp-client.js` | Keyless MCP Streamable HTTP client. |
| `src/canvas-embed.js` | Run-scoped agentic-graph canvas doc-view URL + embed descriptor. |
| `src/fail-soft-fan-out.js` | Provider- and transport-neutral all-branch settlement with successful values, sanitized audit records, and explicit partial or exhausted totals. |
| `agent-api/src/app.js` | Platform-neutral Agent-API core: auth, MCP forward, readiness. |
| `agent-api/src/auth.js` | Stateless HS256 session token; server-side secret only. |
| `agent-api/src/cache-context.js` | Bounded stable-prefix registry, revision invalidation, prompt assembly, and provider cache telemetry normalization. |
| `agent-api/src/reasoning-continuity.js` | Bounded cross-turn invariant registry, compatible request planning, active-turn serialization, and provider-effective context confirmation. |
| `agent-api/src/function-calling.js` | Strict direct function-call controller, exact call-id continuation, application-gateway dispatch, and bounded final evidence. |
| `agent-api/src/function-calling-manager.js` | Durable reviewed-call checkpoint, opaque resume token, atomic cross-isolate claim, and terminal settlement owner. |
| `agent-api/src/openai-responses-function-adapter.js` | Responses translation, strict function selection, same-response continuation, and usage-derived cost evidence. |
| `agent-api/src/agentic-graph-function-gateway.js` | Explicit allowlist, tool guardrails, signed-review pause, and policy-preserving agentic-graph MCP mapping. |
| `agent-api/src/agentic-graph-function-tools.js` | Strict status and immutable review-required run-note function records, validators, guardrails, and native output projections. |
| `agent-api/src/function-calling-handler.js` | Authenticated bounded start and review-resume HTTP boundaries for direct function calls. |
| `agent-api/src/programmatic-tool-calling.js` | Bounded hosted-program controller, caller-lineage enforcement, direct-call safety boundary, and compact final evidence. |
| `agent-api/src/tool-search.js` | Session-scoped deferred-definition controller, metadata-only initial exposure, exact search loading, and call authorization. |
| `agent-api/src/handler.js` | Request validation and fail-closed MCP forwarding. |
| `agent-api/src/model-config.js` | Strict provider-neutral environment adapter; stores only the API key binding name and presence. |
| `agent-api/src/model-providers.js` | Revision-fenced provider registry with explicit model defaults, transport selection, and feature matching. |
| `agent-api/src/guardrails-human-review.js` | Ordered validation plus exact-scoped, authenticated, single-consume human review. |
| `agent-api/src/durable-object-state-store.js` | Durable Object adapters for atomic review consumption, paused-turn claims, Function Calling continuation claims, and reviewed execution receipts. |
| `agent-api/src/function-execution-receipts.js` | Pre-side-effect receipt owner for stable idempotency keys, atomic execution claims, native mutation evidence, and terminal replay. |
| `worker/agent-state.js` | Per-identity transactional Durable Object state owner. |
| `agent-api/src/agent-runtime-composition.js` | Source-verified definition preparation, model selection, Running Agents lifecycle, final-output validation, and orchestration adapters. |
| `agent-api/src/autonomous-runtime-config.js` | Explicit runtime and spend gates, source digest verification, model alignment, and bounded default definition registration. |
| `agent-api/src/agent-runtime-handler.js` | Session-authenticated composed-agent HTTP boundary with strict caller fields and principal-scoped identities. |
| `agent-api/src/progressive-agents.js` | Incremental facade for one exact agent run, tool-bearing definitions, and explicit specialist workflows. |
| `agent-api/src/agent-orchestration.js` | Revision-fenced manager and specialist topology with explicit delegation, handoff, conversation, and final-answer ownership. |
| `agent-api/src/agent-swarm*.js` | Dynamic goal planning, durable atomic run ledger, horizontally claimable worker tasks, recovery, receipts, cancellation, and base-agent synthesis. |
| `docs/` | Agentic Canvas OS docs/control surface for `/`, `#`, and `@` invocation dictionaries. |
| `scripts/instruction-audit.mjs` | Model-free budgets, intent preservation, duplicate detection, and canonical-owner checks for durable guidance. |
| `scripts/instruction-task-quality.mjs` | Validates the task-quality scenario suite or scores provenance-bound candidate final answers. |
| `web/` | Static frontend source and offline build script. |
| `__tests__/` | Network-free deterministic tests. |

## Runtime Readiness

`GET /api/ready` returns a sanitized readiness payload. `configured: true`
requires:

- `AGENT_API_JWT_SECRET`
- `AGENTIC_OS_MCP_ENDPOINT`
- one complete `AGENT_MODEL_*` provider, model, adapter, and transport definition
- the secret binding named by `AGENT_MODEL_API_KEY_ENV`

The `modelProviders` response reports selection policy, bounded registry counters,
sanitized environment metadata, and `apiKeyPresent`; it never includes the secret
value. Model resolution uses agent selection, then a run default, then the process
default. A provider default can fill only an omitted model or transport. Exact
feature, delivery, and connection requirements fail closed before adapter execution.
Provider execution remains `unverified` until the Running Agents adapter completes
a real bounded run and reports evidence.

The shipped Worker keeps autonomous execution off. An operator can expose the
source-verified composed path at `POST /api/agent/run` only by aligning the
`AGENT_MODEL_*` and `OPENAI_AGENT_*` settings and supplying every
`AGENT_RUNTIME_*` enablement, spend, source, identity, and provider-call gate.
The request accepts only run id, conversation id, and bounded input; agent
identity, model, policy, and transport remain server-owned. See
[`docs/AUTONOMOUS-RUNTIME.md`](./docs/AUTONOMOUS-RUNTIME.md) and run
`npm run autonomous-runtime:check` for the zero-network acceptance proof.

It also reports the bounded cache-context policy and local registry counters.
`providerCacheStatus` remains `unverified` until the downstream model owner
returns cache-read or cache-write usage; a local stable-prefix reuse is not a
provider cache hit.

Readiness also exposes the reasoning-continuity policy and bounded counters.
Stable goals, assumptions, and priorities can produce an `all_turns` request
patch chained to the last completed response; drift resets requested reasoning
to `current_turn`. Provider-effective continuity remains `unverified` until the
downstream model response explicitly confirms the effective context.

Function-calling readiness exposes the separate direct-call controller. Strict
schemas, explicit selection modes, exact call-id outputs, reasoning-item replay,
and bounded parallel calls are contract-ready. A server-configured OpenAI
Responses adapter and explicit agentic-graph function allowlist wire
`POST /api/function-call` to the existing MCP owner; callers cannot submit
schemas, routing, credentials, or policy. A review pause returns an opaque token;
`POST /api/function-call/recover` can re-read that safe pause envelope after a
client restart without exposing the private provider checkpoint;
`POST /api/function-call/resume` atomically claims the private `AGENT_STATE`
checkpoint and accepts only a decision plus exact signed reviewer evidence.
Readiness reports only sanitized adapter, gateway, and manager state, and
`providerExecutionStatus` remains `unverified` until a bounded live run returns
actual usage and continuation evidence.

The accepted 2026-07-19 Dev proof satisfied that evidence gate for one exact
run: one recovered durable continuation completed two Responses requests, one
signed review, one applied native mutation, and persisted revision 1. See
[`docs/LIVE-REVIEWED-FUNCTION-PROOF.md`](./docs/LIVE-REVIEWED-FUNCTION-PROOF.md)
for the sanitized usage, receipt, version, and non-Prod evidence.

The reviewed Function Calling proof has an isolated Cloudflare Dev lane. Run
`npm run function-gateway:live-proof:check` and a Wrangler `--env dev --dry-run`
before deployment. `npm run function-gateway:deploy:dev` accepts only model and
pricing variables; credentials must be configured as Dev Worker secrets.
`npm run function-gateway:live-proof` then seeds one dry-run agentic-graph manifest,
pauses one forced run-note call for exact signed review, resumes the same
Responses chain, and emits sanitized usage plus application and native receipt
evidence. Neither Dev environment declares a production route.

Programmatic tool-calling readiness is also sanitized. The local controller is
contract-ready, but `configured` and `providerContextIsolation` remain false or
`unverified` until a downstream hosted-sandbox adapter and real tool gateway are
injected. Generated JavaScript is never executed locally; programmatic calls
are limited to validated read-only idempotent tools, while writes, approvals,
semantic judgment, citations, and native-artifact validation stay direct.

The native skill harness is also surfaced but shipped blocked by default:

| Readiness key | Shipped state | Why |
|---|---|---|
| `skillProposer` | `configured: false` | No live model adapter is attached. |
| `skillRegistryGate` | `configured: false` | No resolving operator-instruction owner is attached. |
| `adapterRegistration` | `configured: false` | No approval-resolving registration path is attached. |

See [`docs/NATIVE-SKILL-HARNESS.md`](./docs/NATIVE-SKILL-HARNESS.md) for the
recorded draft-store, allowlist, boundary, rollback, and rung decisions.

Running Agents readiness exposes a provider-neutral application-turn
controller. It sequences bounded model, tool, and handoff transitions, locks a
conversation to one of four continuation strategies, resumes pauses within the
same turn, and streams canonical events through the same loop used by ordinary
runs. The `AGENT_STATE` binding stores bounded paused turns per conversation;
atomic claims allow a fresh Worker isolate to resume once and commit, replace,
or release the state. Without the complete opt-in autonomous configuration the
Worker injects no agent-step adapter, so `configured` is false and provider
execution remains `unverified`.

Guardrails and Human Review adds one application control owner around that
lifecycle. Agent Runtime Composition runs source-referenced input checks before
adapter execution and output checks before public completion. Tool-input and
tool-output checks stay beside the real gateway. Sensitive actions produce a
bounded approval interruption and single-consume resume state; approve, reject,
and edit decisions require a purpose-scoped reviewer token before they resume
the same Running Agents turn, and edits must be validated again. The Worker
uses one Durable Object identity per review and per paused conversation. The
concrete agentic-graph gateway proves guarded status reads plus an intrinsically
reviewed run-note mutation with native receipt echo and one-revision recovery
offline; live provider and deployed Worker behavior remain unverified. See
[`docs/GUARDRAILS-HUMAN-REVIEW.md`](./docs/GUARDRAILS-HUMAN-REVIEW.md).

Agent Runtime Composition joins the previously separate contracts without
absorbing them. Each execution re-verifies the Agent Definition source, resolves
the exact provider, model, and transport, uses Running Agents for continuation
and settlement, and validates final output before Agent Orchestration may return
it. The default Worker wires the resolver and runner but has no definitions,
source verifier, execution adapter, or authorizer, so configuration is false and
live provider behavior stays `unverified`. See
[`docs/AGENT-RUNTIME-COMPOSITION.md`](./docs/AGENT-RUNTIME-COMPOSITION.md).

Application Composition adds a versioned application layer over those owners.
The canonical host aliases compile exact component, interface, schema, and
capability revisions into one immutable deterministic dependency plan; the
three `agentic-graph.application.*` MCP tools catalog, plan, and optionally sequence
bounded ready steps through existing agent, model, tool, integration, policy,
and persistence owners. Opaque integration profiles keep endpoints, commands,
and credentials outside manifests, while explicit migration diagnostics avoid
silent upgrades or technology lock-in. See
[`docs/APPLICATION-COMPOSITION.md`](./docs/APPLICATION-COMPOSITION.md).

Progressive Agents provides the application-facing growth path over those
owners: register one source-backed agent and run one bounded turn, add authorized
tool references through the existing Function Calling adapter boundary, then
register an explicit specialist workflow only when needed. The facade adds no
external SDK dependency and does not absorb definition, provider, tool, loop, or
answer-ownership policy. The default Worker remains unconfigured and provider
execution stays `unverified`. See
[`docs/PROGRESSIVE-AGENTS.md`](./docs/PROGRESSIVE-AGENTS.md).

Agent Orchestration readiness exposes a separate revision-fenced manager and
specialist topology. Each branch declares `delegate` or `handoff` plus its
conversation and final-answer owner. Delegation keeps the specialist behind the
source manager and returns only manager synthesis; handoff transfers both owners
to the target. The default Worker receives resolver and runner interfaces from
Agent Runtime Composition but no authorizer, so configuration is false and provider execution remains `unverified`. See
[`docs/AGENT-ORCHESTRATION.md`](./docs/AGENT-ORCHESTRATION.md).

Agent Swarm readiness is a separate dynamic horizontal-scaling path. A caller
supplies one exact base agent and goal, never roles, tasks, or workflow topology.
The runtime resolves the exact agent, validates generated task dependencies, coordinates short atomic
claims through the existing `AGENT_STATE` Durable Object, executes independent
work outside the ledger lock, binds each run to its session principal, fences stale output,
and requires durable-owner-verified receipts with stable task idempotency keys
for effects before only the base agent may synthesize the public result.
Authenticated `/api/agent-swarm/{start,work,settle,status,cancel}` routes fail
closed until resolver, planner, worker, synthesizer, receipt-verifier, and authorizer adapters are injected;
live provider execution remains `unverified`. See
[`docs/AGENT-SWARM.md`](./docs/AGENT-SWARM.md).

Agent Toolkit readiness adds a framework-neutral observation layer without
becoming another runner. Authenticated `/api/agent-toolkit/*` routes and the
local `instrument` wrapper persist only digest-bound caller-declared revision
metadata, server timing, one owner-aggregate cost, evaluator evidence,
deterministic same-cohort comparison, and review-pending proposals. An
application authorizer owns source verification; remote-submitted telemetry is
marked untrusted and excluded from comparison. Raw prompts, inputs, outputs,
tool payloads, private reasoning, default egress, and automatic application are
excluded; measured speed, quality, and cost improvements remain `unverified`.
See [`docs/AGENT-TOOLKIT.md`](./docs/AGENT-TOOLKIT.md).

Sandbox Agents readiness exposes a separate container-workspace control plane.
It validates one fresh workspace or saved snapshot, routes application-approved
file, command, package, and private-preview-port work to an injected provider,
serializes operations, and keeps provider session and resume state opaque. A
Node host can inject the repository-owned Podman CLI adapter, deny-first policy,
atomic file checkpoint store, and independent verifier. The live check uses an
immutable image, hardened internal networking, loopback-only preview proxies,
workspace snapshots, cross-controller resume, and complete resource cleanup.
The default Worker injects none of these owners, so its `configured` and
`liveContainerReady` fields remain false and its containment status stays
`unverified`.

Agent Definitions readiness exposes the separate registry that packages each
specialist's source URI and digest, model route, ordered instructions, and
optional reference-only tools, guardrails, MCP servers, handoffs, and output
contract. Preparation requires exact application source verification and
authorization for every capability reference, verifies
handoff targets, and preserves exact revisions. The default Worker registers no
agents, so `configured` is false; model execution remains owned by the Running
Agents adapter and provider execution remains `unverified`.

Tool Search readiness exposes a separate session-scoped controller. Direct
tools keep complete definitions, while deferred namespaces and functions expose
metadata until a bounded client or hosted search loads an exact catalog subset.
The initial context is immutable, programmatic search must happen before hosted
execution, and provider context reduction remains `unverified` without live
adapter evidence.

Instruction readiness is enforced separately from provider readiness.
`npm run instruction-audit:check` verifies that `docs/AGENTS.md` remains a
small always-on layer and `docs/SKILLS.md` remains a metadata-first catalog.
The check is model-free, reports exact zero token cost, and can compare context
size with an exact Git revision without rewriting either source.

`npm run instruction-quality:check` validates the separate final-answer evaluation suite and scorer. Use `npm run instruction-quality:evaluate -- --candidate=<path> --json` for a recorded or live candidate; the local evaluator invokes no model and does not claim general quality improvement.

No provider or model is baked into the repository. An operator must choose and
revision-bind each deployment route explicitly:

```bash
AGENT_MODEL_PROVIDER=primary
AGENT_MODEL_PROVIDER_REVISION=primary-v1
AGENT_MODEL_ADAPTER=registered-adapter
AGENT_MODEL_ENDPOINT=https://models.example.invalid/v1/run
AGENT_MODEL_ID=selected-model
AGENT_MODEL_API_KEY_ENV=PRIMARY_MODEL_KEY
AGENT_MODEL_TRANSPORT=request
AGENT_MODEL_TRANSPORT_DELIVERY=complete
AGENT_MODEL_TRANSPORT_CONNECTION=per-run
AGENT_MODEL_FEATURES=tool-calling,structured-output
```

See [`docs/MODELS-AND-PROVIDERS.md`](./docs/MODELS-AND-PROVIDERS.md) for
selection precedence, transport strategy, ownership, and acceptance proof.

See [`docs/SANDBOX-AGENTS.md`](./docs/SANDBOX-AGENTS.md) for container-provider
ownership, workspace and operation bounds, snapshot and resume semantics, and
the distinction between provider attestation and independent containment proof.

An independently approved Node-only proof can connect the composed agent owners
to OpenAI Responses without changing the default Worker. It hard-limits the run
to three requests, keeps delegation and handoff ownership explicit, reuses only
the specialist's stored prior response, and emits redacted usage-derived cost
evidence. See [`docs/LIVE-AGENT-PROVIDER-PROOF.md`](./docs/LIVE-AGENT-PROVIDER-PROOF.md).

On macOS start an initialized Podman machine before the check; stop it after owned work closes.
The provider is loaded only when explicitly injected and requires no Docker executable or engine.

```bash
AGENTIC_SANDBOX_IMAGE='node@sha256:<immutable-multiarch-digest>' npm run sandbox-podman:check
```

## Develop

```bash
npm run check
npm run cache-context:check
npm run reasoning-continuity:check
npm run function-gateway:check
npm run autonomous-runtime:check
npm run agent-runtime-composition:check
npm run instruction-audit:check
npm run instruction-quality:check
npm run dev
```

## GitHub Actions economics

This public repository reported zero billable Ubuntu runner minutes at the
2026-07-28 audit. Standard GitHub-hosted runners for public repositories are
free, so these controls reduce queued work, compute, and cache pressure rather
than an existing minutes invoice. The same audit found 2.35 GB of repository
caches, including 2.14 GB across 36 CodeQL entries; existing entries remain
subject to GitHub's normal eviction policy.

- ownership-only pull requests with no changed files do not start CI;
- protected CI check names and merge-queue coverage remain unchanged;
  dependency-free checks run on Node 22 `ubuntu-slim` without npm installation
  or cache restoration, while the web build installs locked dependencies to
  compile bounded assets and reuse verified local generation receipts;
- CodeQL runs for executable source, while dependency review and `npm audit`
  share one separate package-lock-scoped job plus the weekly sweep;
- lightweight auto-delivery and pull-request synchronization controllers also
  use `ubuntu-slim`;
- CodeQL's legacy TRAP cache is disabled, and every job has a short timeout.

Review current [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
and [dependency-cache behavior](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching)
before changing repository visibility, runner type, or retention assumptions.

## Cloudflare free-tier posture

The Worker configuration and runtime keep routine usage economical:

- static assets bypass Worker execution; only API, readiness, auth, run, function,
  and canvas routes run the Worker;
- invalid canvas upgrades are authenticated before a Durable Object request,
  and valid token/room admission is bounded per Cloudflare location before
  Durable Object dispatch;
- empty rooms do not create storage rows or alarms, and reconnects reuse the
  same unexpired one-hour room token;
- healthy agent-state reads do not rewrite SQLite rows, and room activity keeps
  the earliest expiry alarm until it fires; records and claims also have hard
  retention horizons;
- Workers Logs keep a 1% sample of secret-safe custom events; invocation URL
  logs and traces are disabled, and room capability ids are one-way hashed;
- Worker CPU is capped at the Free-plan 10 ms ceiling; root `workers_dev` and
  all version preview URLs are disabled, while the explicit `dev`
  `workers.dev` environment remains available.

At the 2026-07-28 audit, the key Free plan ceilings were 100,000 Worker
requests per day with 10 ms CPU per HTTP request; 100,000 Durable Object
requests, 5 million SQLite rows read, and 100,000 rows written per day; and
200,000 Workers Logs events per day with three-day retention.

These controls reduce usage; they do not guarantee zero cost. Check the current
[Workers limits](https://developers.cloudflare.com/workers/platform/limits/),
[Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/),
and [Workers Logs limits](https://developers.cloudflare.com/workers/observability/logs/workers-logs/)
before changing traffic or retention assumptions. The Worker rate-limit API is
per-location and eventually consistent, so Cloudflare WAF/Turnstile or an
authenticated creation grant remains the stronger production admission layer.

Configuration validation is deployment-free:

```bash
npm ci --engine-strict --ignore-scripts --no-audit --no-fund
npm run build
DRY_RUN_DIR="$(mktemp -d)"
npx wrangler deploy --env="" --dry-run --outdir "$DRY_RUN_DIR/root"
npx wrangler deploy --env dev --dry-run --outdir "$DRY_RUN_DIR/dev"
```

Deployment remains operator-gated and dev-only in this repository.
[`scripts/deploy-dev-function-gateway.mjs`](./scripts/deploy-dev-function-gateway.mjs)
defines all four required secret bindings and five required model/pricing
variables; do not run its deploy command until every binding is configured and
deployment is explicitly authorized.

For collaboration, open `?room=new` once and share the resulting URL. The
generated 128-bit room id is a bearer capability; anyone with that URL can join
the room, while generic session tokens and guessable room labels cannot.

Do not deploy this repo as part of local validation unless explicitly instructed.

The native observability entry consumes Design System section headers and scroll
regions through its exact Graph build revision in `config/observability-workspace.json`.
Dashboard disclosures use the same shared React section owner. Canvas adds no
second header renderer, collapse handler or scrolling stylesheet.

The native observation form also consumes Design System Markdown commands, text
transforms and color controls through Graph. Its rich editor is loaded on demand;
Graph retains field labels, validation and observation callbacks. Canvas adds no
Markdown parser, formatting toolbar or palette implementation.

The native mission-document Viewer uses Design System `ViewerSurface` through the
pinned Graph entry, with the original read-only `pre` content and product source
callbacks retained. Graph's Editor Workspace also activates editing on the existing
rendered content element. Canvas adds no replacement Viewer, parser or edit lifecycle.
