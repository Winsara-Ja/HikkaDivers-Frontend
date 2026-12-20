import { copyFile, cp, mkdir } from 'node:fs/promises';
import { build } from 'esbuild';

await mkdir('dist', { recursive: true });
await build({
  entryPoints: { app: 'src/main.jsx' },
  outdir: 'dist',
  bundle: true,
  jsx: 'automatic',
  format: 'esm',
  minify: true,
  external: ['/assets/*'],
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
});
await Promise.all([
  copyFile('index.html', 'dist/index.html'),
  cp('assets', 'dist/assets', { recursive: true }),
]);
