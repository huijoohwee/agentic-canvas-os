import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { assertAnnotationTargets, supportedResponsiveTargets } from 'agentic-design-system/annotation-targets';
import { chromium } from 'playwright';
import { GRAPH_ENTRY, resolveObservabilityWorkspace } from '../web/observability-workspace.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const workspace = resolveObservabilityWorkspace(root);
const graphRequire = createRequire(join(workspace.graphRoot, 'canvas', 'package.json'));
const { preview } = await import(pathToFileURL(graphRequire.resolve('vite')).href);
const manifestRoute = '/agentic-os/api/observability-workspace/manifest';
const server = await preview({
  root, configFile: false, appType: 'mpa', build: { outDir: 'web/dist' },
  preview: { host: '127.0.0.1', port: 0, strictPort: true },
  plugins: [{
    name: 'observability-preview-manifest',
    configurePreviewServer({ middlewares }) {
      middlewares.use((request, _response, next) => {
        // Serve the artifact's public manifest at the published entry's manifest URL.
        if (request.method === 'GET' && request.url === manifestRoute) {
          request.url = '/observability-workspace.json';
        }
        next();
      });
    },
  }],
});
const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/' + GRAPH_ENTRY;
let browser;
try {
  browser = await chromium.launch();
  for (const [device, profile] of Object.entries(supportedResponsiveTargets)) {
    const context = await browser.newContext({ ...profile, serviceWorkers: 'block' });
    try {
      const page = await context.newPage();
      const [manifest, document] = await Promise.all([
        page.waitForResponse(response => new URL(response.url()).pathname === manifestRoute),
        page.goto(url),
      ]);
      assert.ok(document?.ok(), 'Built Observability page failed to load');
      assert.ok(manifest.ok() && (await manifest.json()).repositories.some(row => row.id === 'agentic-graph'),
        'Built Observability page did not load its Graph repository');
      await page.getByRole('main', { name: 'Observability workspace' })
        .getByRole('button', { name: 'Repository', exact: true }).waitFor();
      await page.evaluate(assertAnnotationTargets, {
        requiredTargets: ['observability-workspace', 'observability-repository-selection'],
        scrollIntoView: true, checkOverlayStylesheet: true,
      });
      console.log(device + ' Canvas OS Observability pointer and overlay passed');
    } finally {
      await context.close();
    }
  }
} finally {
  await browser?.close();
  await server.close();
}
