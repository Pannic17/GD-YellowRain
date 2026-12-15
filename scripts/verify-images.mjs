import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const entries = JSON.parse(await readFile(new URL('../source-documents/image-provenance.json', import.meta.url), 'utf8'));
const expectedFiles = new Set(entries.map(image => image.file.split('/').at(-1)));
const publishedFiles = await readdir(new URL('../public/images/originals/',import.meta.url));
if (publishedFiles.length !== expectedFiles.size || publishedFiles.some(file => !expectedFiles.has(file))) throw new Error('Public image files do not match the active artwork manifest.');
const retired = ['town-layout-initial', 'wedding-symbols-ornate', 'wedding-symbols-modern'];
const references = JSON.stringify(entries) + await readFile(new URL('../public/documents/YellowRain-Complete-Design-Collection.md', import.meta.url), 'utf8');
for (const id of retired) {
  if (references.includes(id)) throw new Error(`Retired artwork: ${id}`);
}
for (const id of ['town-layout-revised', 'wedding-symbols-hexagon']) {
  if (!entries.some(image => image.id === id && image.status === '后续修订')) throw new Error(`Missing current revision: ${id}`);
}
const signatures = new Set();
for (const image of entries) {
  if (!/^images\/originals\/[a-z0-9-]+\.png$/.test(image.file)) throw new Error(`Invalid image path: ${image.file}`);
  const bytes = await readFile(new URL(`../public/${image.file}`, import.meta.url));
  const digest = createHash('sha256').update(bytes).digest('hex');
  if (bytes.subarray(0,8).toString('hex') !== '89504e470d0a1a0a' || bytes.readUInt32BE(16) !== image.width || bytes.readUInt32BE(20) !== image.height || bytes.length !== image.bytes || digest !== image.sha256) throw new Error(`Image integrity check failed: ${image.id}`);
  if (signatures.has(digest)) throw new Error(`Duplicate image: ${image.id}`);
  signatures.add(digest);
}
await mkdir(new URL('../public/images/',import.meta.url),{recursive:true});
await writeFile(new URL('../src/image-index.json',import.meta.url),JSON.stringify(entries,null,2)+'\n');
await writeFile(new URL('../public/images/manifest.json',import.meta.url),JSON.stringify(entries,null,2)+'\n');
console.log(`Verified ${entries.length} distinct original PNG files, dimensions and SHA-256 hashes.`);
