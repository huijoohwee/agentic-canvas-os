import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import * as owner from "agentic-os/planning/scheduler";
import schema from "agentic-os/planning/scheduler-schema" with { type: "json" };
import * as local from "../scripts/coordination-scheduler-contract.mjs";

const command = fileURLToPath(new URL("../scripts/coordination-scheduler.mjs", import.meta.url));

// Scheduling behaviour is tested by its owner, Agentic OS. These cases cover only the paths kept here.
test("the coordination scheduler path forwards to its Agentic OS owner", () => {
  assert.deepEqual({ ...local }, { ...owner });
  assert.equal(schema.properties.schema.const, local.COORDINATION_SCHEDULER_REPORT_SCHEMA);
});

test("the coordination scheduler command plans a wave and reports a usage error", t => {
  const directory = mkdtempSync(join(tmpdir(), "coordination-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const input = join(directory, "input.json");
  writeFileSync(input, JSON.stringify({ schema: local.COORDINATION_SCHEDULER_INPUT_SCHEMA, capacity: 2, tasks: ["alpha", "beta"].map(id => ({
    id, priority: 0, dependencies: [], declaredWriteSet: [`path:${id}.mjs`, `semantic:${id}`], authorityState: "current", findings: [],
  })) }));
  const planned = spawnSync(process.execPath, [command, "plan", `--input=${input}`, "--json"], { encoding: "utf8" });
  assert.equal(planned.status, 0, planned.stderr);
  assert.deepEqual(JSON.parse(planned.stdout).waves[0].taskIds, ["alpha", "beta"]);
  const refused = spawnSync(process.execPath, [command, "run", "--json"], { encoding: "utf8" });
  assert.equal(refused.status, 1);
  assert.equal(JSON.parse(refused.stdout).ok, false);
});
