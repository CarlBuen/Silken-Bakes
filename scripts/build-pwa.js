const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'src');
const output = path.join(root, 'dist');
const rendererOutput = path.join(output, 'renderer', 'browser-runtime.js');
const wasmSource = path.join(root, 'node_modules', 'sql.js', 'dist', 'sql-wasm-browser.wasm');
const wasmOutput = path.join(output, 'pwa', 'sql-wasm-browser.wasm');

try {
  fs.rmSync(output, { recursive: true, force: true });
} catch (error) {
  console.warn('Could not remove existing dist folder (may be locked by another process). Proceeding with overwrite:', error.message);
}
const browserOnlyFiles = new Set([
  'browser-entry.js',
  'browser-database.js',
  'browser-token-store.js',
  'browser-crypto.js'
]);
fs.cpSync(source, output, {
  recursive: true,
  filter: (sourcePath) => !browserOnlyFiles.has(path.basename(sourcePath))
});
fs.mkdirSync(path.dirname(wasmOutput), { recursive: true });
fs.copyFileSync(wasmSource, wasmOutput);

esbuild.build({
  entryPoints: [path.join(source, 'renderer', 'browser-entry.js')],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2022'],
  outfile: rendererOutput,
  alias: {
    'node:crypto': path.join(source, 'renderer', 'browser-crypto.js')
  }
}).then(() => {
  const serviceWorkerPath = path.join(output, 'service-worker.js');
  const serviceWorker = fs.readFileSync(serviceWorkerPath, 'utf8');
  fs.writeFileSync(
    serviceWorkerPath,
    serviceWorker.replace('__BUILD_VERSION__', Date.now().toString(36))
  );
  console.log(`Built the Silken Bakes PWA in ${output}`);
}).catch((error) => {
  console.error('Unable to build the Silken Bakes PWA:', error);
  process.exitCode = 1;
});
