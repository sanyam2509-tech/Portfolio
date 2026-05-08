import { readFile } from 'node:fs/promises';

const files = [
  'index.html',
  'src/main.js',
  'src/styles.css',
  'src/vendor/three/three.module.js',
  'src/vendor/three/three.core.js',
  'src/vendor/three/OrbitControls.js',
  'server.mjs',
];
const missing = [];

for (const file of files) {
  const contents = await readFile(file, 'utf8').catch(() => '');
  if (!contents.trim()) missing.push(file);
}

if (missing.length) {
  console.error(`Missing or empty files: ${missing.join(', ')}`);
  process.exit(1);
}

const index = await readFile('index.html', 'utf8');
const main = await readFile('src/main.js', 'utf8');
if (!index.includes('./src/vendor/three/three.module.js') || !main.includes('./vendor/three/OrbitControls.js')) {
  console.error('Three.js scene imports are missing.');
  process.exit(1);
}

if (index.includes('href="/src') || index.includes('src="/src')) {
  console.error('Use relative src asset paths so GitHub Pages works under /Portfolio/.');
  process.exit(1);
}

console.log('Static portfolio check passed.');
