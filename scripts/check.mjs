import { readFile } from 'node:fs/promises';

const files = [
  'index.html',
  'resume.html',
  'src/main.js',
  'src/styles.css',
  'assets/billsetu-poster.jpg',
  'assets/resume-qr.svg',
  'server.mjs',
];
const missing = [];

for (const file of files) {
  const contents = await readFile(file).catch(() => null);
  if (!contents || contents.length === 0) missing.push(file);
}

if (missing.length) {
  console.error(`Missing or empty files: ${missing.join(', ')}`);
  process.exit(1);
}

const index = await readFile('index.html', 'utf8');
if (index.includes('href="/src') || index.includes('src="/src') || index.includes('src="/assets')) {
  console.error('Use relative asset paths so GitHub Pages works under /Portfolio/.');
  process.exit(1);
}

console.log('Static portfolio check passed.');
