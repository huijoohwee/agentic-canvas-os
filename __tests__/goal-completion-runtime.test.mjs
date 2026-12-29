import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import * as owner from "agentic-os/planning/goal";
import * as local from "../scripts/goal-completion-runtime-contract.mjs";

const command = fileURLToPath(new URL("../scripts/goal-completion-runtime.mjs", import.meta.url));

// Goal planning behaviour is tested by its owner, Agentic OS. These cases cover only the paths kept here.
test("the goal completion path forwards to its Agentic OS owner", () => {
  assert.deepEqual({ ...local }, { ...owner });
});

test("the goal completion command advances a goal and reports a usage error", t => {
  const directory = mkdtempSync(join(tmpdir(), "goal-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const input = join(directory, "goal.json");
  writeFileSync(input, JSON.stringify({ schema: local.GOAL_SCHEMA, goalId: "test-goal", capacity: 1, units: [{
    id: "first", kind: "code", state: "pending", dependencies: [], declaredWriteSet: ["path:first.mjs", "semantic:first"], authorityState: "current",
  }] }));
  const planned = spawnSync(process.execPath, [command, "plan", `--input=${input}`, "--json"], { encoding: "utf8" });
  assert.equal(planned.status, 0, planned.stderr);
  assert.deepEqual(JSON.parse(planned.stdout).nextUnitIds, ["first"]);
  assert.equal(spawnSync(process.execPath, [command], { encoding: "utf8" }).status, 2);
});
