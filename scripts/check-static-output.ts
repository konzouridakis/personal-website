import { readFile, access, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const output = process.argv[2] || 'dist/client';
for (const route of ['', 'interests', 'education', 'experience']) {
  const file = join(output, route, 'index.html');
  const html = await readFile(file, 'utf8');
  if (!html.includes('Konstantinos Zouridakis')) throw new Error(`Missing rendered profile content in ${file}`);
  if (html.includes('data-lovable-blank-page-placeholder')) throw new Error(`Placeholder remains in ${file}`);
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = match[1];
    if (!url || !url.includes('/assets/') || url.startsWith('https:')) continue;
    const assetPath = url.slice(url.indexOf('/assets/') + 1).split('?')[0];
    if (assetPath) await access(join(output, assetPath));
  }
  console.log(`Verified static page: /${route}`);
}
await writeFile(join(output, '.nojekyll'), '');
console.log('Only this static output directory is deployed; no application server is required.');
