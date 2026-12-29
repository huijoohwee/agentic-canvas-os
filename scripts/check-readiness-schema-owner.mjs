// Agentic Graph owns the readiness schema. This copy must match its record and, in CI, the pinned Graph checkout.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const copy = new URL("../docs/schemas/production-runtime-readiness.v2.schema.json", import.meta.url);
const record = new URL("../docs/schemas/production-runtime-readiness.v2.owner.json", import.meta.url);

export function checkReadinessSchemaOwner({ graphRoot = null, bytes = readFileSync(copy) } = {}) {
  const { owner, source, sha256 } = JSON.parse(readFileSync(record, "utf8"));
  if (createHash("sha256").update(bytes).digest("hex") !== sha256) {
    throw new Error(`The readiness schema differs from its owner record. Change it in ${owner} and copy it here.`);
  }
  if (graphRoot !== null && !readFileSync(join(graphRoot, source)).equals(bytes)) {
    throw new Error(`The readiness schema differs from ${owner}/${source}. Copy the owner's file and update its record.`);
  }
  return { owner, source, sha256, compared: graphRoot !== null };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const graphRoot = process.argv.find(argument => argument.startsWith("--graph="))?.slice("--graph=".length);
  if (!graphRoot) throw new Error("Usage: check-readiness-schema-owner.mjs --graph=<agentic-graph checkout>");
  console.log(JSON.stringify(checkReadinessSchemaOwner({ graphRoot })));
}
