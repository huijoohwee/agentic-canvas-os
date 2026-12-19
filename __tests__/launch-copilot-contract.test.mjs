import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

test("Launch Copilot contract duplicate is retired in favor of Graph single owner with zero runtime dependencies", () => {
  assert.equal(existsSync("src/launch-copilot-contract.js"), false);
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.deepEqual(pkg.dependencies ?? {}, {});
  const reference = readFileSync('docs/PROMPT-PRESETS.md', 'utf8');
  assert.match(reference, /agentic-gateway\/catalog\/PROMPT-PRESETS\.md/);
  assert.doesNotMatch(reference, /^prompt_presets:/m);
});
