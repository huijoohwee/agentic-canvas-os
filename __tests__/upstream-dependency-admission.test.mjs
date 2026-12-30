import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  UPSTREAM_ADMISSION_SCHEMA,
  evaluateUpstreamDependencies,
} from "../agent-api/src/upstream-dependency-admission.js";

const revision = (character) => character.repeat(40);
const digest = (character) => character.repeat(64);
const evaluationTime = "2026-07-30T00:00:00.000Z";

function owner(ownerId = "source-owner", scopeId = "source/scope") {
  return { ownerId, scopeId, fenceRevision: revision("f") };
}

function fallback(type = "omit") {
  if (type === "protected-equivalent") {
    return {
      type,
      capabilityId: "equivalent-capability",
      sourceRevision: revision("e"),
      evidenceDigest: digest("e"),
    };
  }
  return { type, capabilityId: null, sourceRevision: null, evidenceDigest: null };
}

function dependency(overrides = {}) {
  return {
    dependencyId: "upstream",
    capabilityId: "required-capability",
    sourceRevision: revision("a"),
    sourceState: "protected",
    owners: [owner()],
    closureDigest: digest("c"),
    evidenceRevision: revision("a"),
    requiredChecks: [{ name: "source-check", status: "pass" }],
    consumers: ["consumer"],
    decisionDeadline: "2026-07-30T00:10:00.000Z",
    fallback: fallback(),
    projectionRequested: false,
    ...overrides,
  };
}

function input(overrides = {}) {
  return {
    evaluationTime,
    units: [
      { unitId: "consumer", dependencies: [] },
      { unitId: "downstream", dependencies: ["consumer"] },
      { unitId: "independent", dependencies: [] },
    ],
    dependencies: [dependency()],
    requestedPlanStop: false,
    ...overrides,
  };
}

test("protected source with joined evidence is eligible", () => {
  const result = evaluateUpstreamDependencies(input());

  assert.equal(result.schema, UPSTREAM_ADMISSION_SCHEMA);
  assert.equal(result.decisions[0].status, "eligible");
  assert.deepEqual(result.waitingUnits, []);
  assert.deepEqual(result.readyUnits, ["consumer", "downstream", "independent"]);
  assert.deepEqual(result.findings, []);
  assert.match(result.evidenceDigest, /^[0-9a-f]{64}$/);
  assert.equal(Object.isFrozen(result), true);
});

test("projection is admitted only when protected source evidence is eligible", () => {
  const result = evaluateUpstreamDependencies(input({
    dependencies: [dependency({ projectionRequested: true })],
  }));

  assert.equal(result.decisions[0].status, "eligible");
  assert.equal(
    result.findings.some((finding) => finding.type === "upstream-projection-premature"),
    false,
  );
});

test("candidate deferral isolates the exact consumer closure and continues disjoint work", () => {
  const result = evaluateUpstreamDependencies(input({
    dependencies: [dependency({
      sourceState: "candidate",
      fallback: fallback("defer"),
    })],
  }));

  assert.equal(result.decisions[0].status, "deferred");
  assert.deepEqual(result.waitingUnits, ["consumer", "downstream"]);
  assert.deepEqual(result.readyUnits, ["independent"]);
  assert.equal(result.nextEvaluationAt, "2026-07-30T00:10:00.000Z");
});

test("local-only source and premature projection fail closed", () => {
  const result = evaluateUpstreamDependencies(input({
    dependencies: [dependency({
      sourceState: "local-only",
      projectionRequested: true,
    })],
  }));

  assert.equal(result.decisions[0].status, "blocked");
  assert.deepEqual(
    result.findings.map((finding) => finding.type),
    ["upstream-projection-premature", "upstream-source-unadmitted"],
  );
  assert.deepEqual(result.readyUnits, ["independent"]);
});

test("ambiguous and overlapping owners are rejected", () => {
  const ambiguous = dependency({
    owners: [owner("alpha"), owner("beta")],
  });
  const result = evaluateUpstreamDependencies(input({ dependencies: [ambiguous] }));

  assert.equal(result.decisions[0].status, "blocked");
  assert.equal(
    result.findings.some((finding) => finding.type === "upstream-owner-ambiguous"),
    true,
  );

  const overlapping = evaluateUpstreamDependencies(input({
    dependencies: [
      dependency({ dependencyId: "alpha", owners: [owner("alpha", "shared")] }),
      dependency({
        dependencyId: "beta",
        sourceRevision: revision("b"),
        evidenceRevision: revision("b"),
        owners: [owner("beta", "shared")],
        consumers: ["independent"],
      }),
    ],
  }));
  assert.equal(
    overlapping.findings.filter((finding) => finding.type === "upstream-owner-ambiguous").length,
    2,
  );
});

test("stale source evidence invalidates protected eligibility", () => {
  const result = evaluateUpstreamDependencies(input({
    dependencies: [dependency({ evidenceRevision: revision("b") })],
  }));

  assert.equal(result.decisions[0].status, "blocked");
  assert.equal(result.findings[0].type, "upstream-evidence-stale");
});

test("elapsed candidate deadline applies omit or protected-equivalent fallback", () => {
  const omitted = evaluateUpstreamDependencies(input({
    dependencies: [dependency({
      sourceState: "candidate",
      decisionDeadline: "2026-07-29T23:59:00.000Z",
      fallback: fallback("omit"),
    })],
  }));
  assert.equal(omitted.decisions[0].fallbackApplied, "omit");
  assert.deepEqual(omitted.omittedUnits, ["consumer", "downstream"]);
  assert.deepEqual(omitted.readyUnits, ["independent"]);

  const superseded = evaluateUpstreamDependencies(input({
    dependencies: [dependency({
      sourceState: "candidate",
      decisionDeadline: "2026-07-29T23:59:00.000Z",
      fallback: fallback("protected-equivalent"),
    })],
  }));
  assert.equal(superseded.decisions[0].status, "superseded");
  assert.deepEqual(superseded.waitingUnits, []);
});

test("elapsed defer fallback cannot create an unbounded wait", () => {
  const result = evaluateUpstreamDependencies(input({
    dependencies: [dependency({
      sourceState: "candidate",
      decisionDeadline: "2026-07-29T23:59:00.000Z",
      fallback: fallback("defer"),
    })],
  }));

  assert.equal(result.decisions[0].status, "blocked");
  assert.equal(result.findings[0].type, "upstream-wait-unbounded");
  assert.equal(result.nextEvaluationAt, null);
});

test("an equivalent fallback cannot reuse the unprotected candidate revision", () => {
  const result = evaluateUpstreamDependencies(input({
    dependencies: [dependency({
      sourceState: "candidate",
      fallback: {
        type: "protected-equivalent",
        capabilityId: "equivalent-capability",
        sourceRevision: revision("a"),
        evidenceDigest: digest("e"),
      },
    })],
  }));

  assert.equal(result.decisions[0].status, "blocked");
  assert.equal(
    result.findings.some((finding) => finding.type === "upstream-fallback-invalid"),
    true,
  );
});

test("a plan-wide stop with continuable units emits an overblocking finding", () => {
  const result = evaluateUpstreamDependencies(input({
    dependencies: [dependency({ sourceState: "local-only" })],
    requestedPlanStop: true,
  }));

  assert.equal(result.readyUnits.includes("independent"), true);
  assert.equal(
    result.findings.some((finding) => finding.type === "upstream-plan-overblocked"),
    true,
  );
});

test("evaluation is deterministic across input order", () => {
  const first = evaluateUpstreamDependencies(input());
  const reordered = input({
    units: [...input().units].reverse(),
  });
  const second = evaluateUpstreamDependencies(reordered);

  assert.deepEqual(second, first);
});

test("structurally invalid inputs fail before evaluation", () => {
  assert.throws(
    () => evaluateUpstreamDependencies(input({ evaluationTime: "not-an-instant" })),
    /ISO-8601/,
  );
  assert.throws(
    () => evaluateUpstreamDependencies(input({
      units: [{ unitId: "consumer", dependencies: ["missing"] }],
    })),
    /Unknown plan dependency/,
  );
  assert.throws(
    () => evaluateUpstreamDependencies(input({
      dependencies: [dependency({ fallback: {
        type: "omit",
        capabilityId: "forbidden",
        sourceRevision: null,
        evidenceDigest: null,
      } })],
    })),
    /cannot carry equivalent-source evidence/,
  );
});

test("documentation points at the owner and keeps only this application's route and deployment", async () => {
  const documentation = await readFile(
    new URL("../docs/UPSTREAM-DEPENDENCY-ADMISSION.md", import.meta.url),
    "utf8",
  );
  // Agentic OS tests the neutral contract and its guideline provenance next to the text it owns.
  assert.match(documentation, /\nowner: "agentic-os"\n/);
  assert.ok(documentation.includes("agentic-os/agent-docs/UPSTREAM-DEPENDENCY-ADMISSION.md"));
  assert.doesNotMatch(documentation, /## Typed Input/);
  assert.ok(documentation.includes("POST /api/upstream-dependency-admission/evaluate"));
  assert.match(documentation, /\n## Dev Deployment\n/);
});
