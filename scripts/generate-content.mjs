import { buildRoadmap } from './roadmap.mjs';
import { readFile, writeFile, copyFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const manifest = JSON.parse(await readFile(new URL('../source-documents/manifest.json', import.meta.url), 'utf8'));
const archive = JSON.parse(await readFile(new URL('../public/archive.json', import.meta.url), 'utf8'));
const output = new URL('../public/documents/', import.meta.url);
await mkdir(output, { recursive: true });
const artwork = JSON.parse(await readFile(new URL('../source-documents/image-provenance.json', import.meta.url), 'utf8'));
const digest = data => createHash('sha256').update(data).digest('hex');
const slugs = new Set(manifest.map(doc => doc.slug));
if (slugs.size !== manifest.length) throw new Error('Duplicate document slug');
const site = 'https://pannic17.github.io/GD-YellowRain/';
const documents = [];
const sections = ['# Yellow Rain 完整设计文集', '> 输出文档优先；历史讨论保留用户修订语境。'];
for (const item of manifest) {
  const text = (await readFile(new URL(`../source-documents/${item.slug}.md`, import.meta.url), 'utf8')).replace(/\r\n/g, '\n');
  if (text.trim().length < 100) throw new Error(`Unexpectedly short document: ${item.slug}`);
  const sha256 = digest(text);
  const source = item.local;
  const attachments = [];
  let collectionText = text;
  let origin = item.sourceUrl;
  for (const slug of item.related ?? []) {
    if (!slugs.has(slug)) throw new Error(`Missing related document: ${slug}`);
  }
  if (source) {
    const original = await readFile(new URL(`../${source.path}`, import.meta.url));
    if (digest(original) !== source.sha256 || sha256 !== source.bodySha256 ||
        (!source.entry && sha256 !== source.sha256)) {
      throw new Error(`Local source mismatch: ${item.slug}`);
    }
    origin = source.path + (source.entry ? ` → ${source.entry}` : '');
    for (const attachment of source.attachments ?? []) {
      const image = artwork.find(i => i.id === attachment.imageId);
      const href = attachment.path.replaceAll(' ', '%20');
      if (!image?.documents.includes(item.slug) || !text.includes(`](${href})`)) {
        throw new Error(`Unresolved illustration: ${attachment.path}`);
      }
      attachments.push({ href, file: image.file, title: image.title });
      collectionText = collectionText.replaceAll(`](${href})`, `](${site}${image.file})`);
    }
    if (item.download) await writeFile(new URL(item.download.split('/').at(-1), output), original);
  } else if (item.download) {
    const file = item.download.split('/').at(-1);
    await copyFile(new URL(`../source-documents/${file}`, import.meta.url), new URL(file, output));
  }
  await writeFile(new URL(`${item.slug}.md`, output), text);
  documents.push({
    ...item, attachments, characters: [...text].length,
    headings: (text.match(/^#{1,6} /gm) || []).length,
    tables: (text.match(/^\| ?[-: ]+\|/gm) || []).length, sha256,
  });
  sections.push(`\n\n---\n\n# ${item.title}`, `来源：${origin}`, item.note, collectionText);
}
await copyFile(new URL('../ROADMAP.md', import.meta.url), new URL('YellowRain-Vertical-Slice-Roadmap.md', output));
await buildRoadmap(documents);
const report = { documents: documents.length, primaryDocuments: documents.filter(d => d.kind === '输出文档').length, characters: documents.reduce((n,d) => n+d.characters,0), turns: archive.reduce((n,c) => n+c.turns.length,0), messages: archive.reduce((n,c) => n+c.turns.reduce((s,t) => s+t.messages.length,0),0), coreTables: documents.find(d => d.slug === 'core-interaction').tables, totalChats: archive.length };
const index = archive.map(({ turns, ...c }) => ({ ...c, turnCount: turns.length, messageCount: turns.reduce((n,t) => n+t.messages.length,0) }));
await writeFile(new URL('../src/documents-index.json', import.meta.url), JSON.stringify(documents,null,2)+'\n');
await writeFile(new URL('../src/content-report.json', import.meta.url), JSON.stringify(report,null,2)+'\n');
await writeFile(new URL('../src/archive-index.json', import.meta.url), JSON.stringify(index,null,2)+'\n');
sections.push('\n\n---\n\n# 原聊天生成图稿', '> 原始概念参考，非游戏实机。布局与婚礼符号仅收录最后一版，其他内容以设计文档为准。');
for (const image of artwork) sections.push(`## ${image.title}`, `版本：${image.status}\n\n${image.caption}`, `![${image.title}](https://pannic17.github.io/GD-YellowRain/${image.file})`, `来源：${image.sourceUrl}`);
await writeFile(new URL('YellowRain-Complete-Design-Collection.md', output), sections.join('\n\n'));
console.log(`Prepared ${documents.length} complete documents (${report.primaryDocuments} original outputs), ${report.characters} characters and ${report.coreTables} core tables.`);
