import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveObservabilityWorkspace, inspectObservabilityWorkspace, observabilityDevPlan, runObservabilityDev } from '../web/observability-workspace.mjs';

try {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const workspace = resolveObservabilityWorkspace(root);
  const plan = observabilityDevPlan(workspace, process.argv.slice(2));
  const report = inspectObservabilityWorkspace(workspace);
  if (plan.check) {
    console.log(JSON.stringify({ ...report, url: plan.url }, null, 2));
    process.exitCode = report.canServe ? 0 : 1;
  } else {
    const missing = report.repositories.filter(row => row.state === 'missing').map(row => row.id);
    if (missing.length) throw new Error(`observability-workspace: missing repositories: ${missing.join(', ')}`);
    console.log(`Starting native Graph observability: ${plan.url}`);
    console.log(`Local preview source: ${workspace.sourceRevision}; dirty=${workspace.sourceDirty}. This is not protected release proof.`);
    console.log(`Graph checkout: ${path.resolve(workspace.graphRoot)}`);
    for (const row of report.repositories) console.log(`  ${row.id}: ${row.state}${row.revision ? ` ${row.revision.slice(0, 12)}` : ''}`);
    process.exitCode = await runObservabilityDev(plan);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
