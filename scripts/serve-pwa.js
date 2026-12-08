const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(__dirname, '..', 'dist');
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json'
};

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('PWA build not found. Run npm run build:pwa first.');
  process.exitCode = 1;
} else {
  const server = http.createServer((request, response) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
      response.writeHead(400).end('Invalid request path.');
      return;
    }

    const relativePath = pathname === '/' ? 'index.html' : pathname.slice(1);
    const filePath = path.resolve(root, relativePath);
    const relativeFilePath = path.relative(root, filePath);
    if (
      relativeFilePath === '..' ||
      relativeFilePath.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relativeFilePath)
    ) {
      response.writeHead(403).end('Forbidden.');
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        response.writeHead(error.code === 'ENOENT' ? 404 : 500).end('Unable to read the requested file.');
        return;
      }
      const extension = path.extname(filePath);
      response.writeHead(200, {
        'Cache-Control': filePath.endsWith('service-worker.js') ? 'no-cache' : 'no-store',
        'Content-Type': mimeTypes[extension] || 'application/octet-stream',
        'Referrer-Policy': 'no-referrer',
        'X-Content-Type-Options': 'nosniff'
      });
      response.end(content);
    });
  });

  const port = Number(process.env.PORT) || 4173;
  server.listen(port, '127.0.0.1', () => {
    console.log(`Silken Bakes PWA is available at http://127.0.0.1:${port}`);
  });
}
