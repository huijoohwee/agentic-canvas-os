import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { previewRevisionHeaders } from 'agentic-os/dev-release';

// The selected Graph workspace owns Vite, its native config and the dashboard.
const [config, host, port] = process.argv.slice(2);
const graph = createRequire(path.resolve('package.json'));
const { createServer } = await import(pathToFileURL(graph.resolve('vite')).href);
const headers = previewRevisionHeaders(process.env.AGENTIC_CANVAS_OS_ROOT);
const server = await createServer({
  configFile: path.resolve(config), configLoader: 'runner',
  server: { host, port: Number(port), strictPort: true },
  plugins: [{
    name: 'canvas-os-preview-revision', enforce: 'pre',
    configureServer({ middlewares }) {
      middlewares.use((_request, response, next) => {
        for (const [name, value] of Object.entries(headers)) response.setHeader(name, value);
        next();
      });
    },
  }],
});
await server.listen();
server.printUrls();
