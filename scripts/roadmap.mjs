import { readFile, writeFile, copyFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const labels = { ' ': '待做', '~': '进行中', x: '已完成', '-': '已取消', '*': '已搁置' };

export async function buildRoadmap(documents) {
  const source = new URL('ROADMAP.md', root);
  const raw = (await readFile(source, 'utf8')).replace(/\r\n/g, '\n');
  const links = new Map();
  for (const doc of documents) {
    const route = `#/documents/${doc.slug}`;
    links.set(`source-documents/${doc.slug}.md`, route);
    if (doc.local) links.set(doc.local.path, route);
  }
  // Keep supporting files outside the design-document count.
  links.set('AGENTS.md', 'https://github.com/Pannic17/GD-YellowRain/blob/main/AGENTS.md');
  for (const path of ['Website-Roadmap.md', 'docs/CONTENT_SOURCES.md']) {
    const file = `documents/${path.split('/').at(-1)}`;
    await copyFile(new URL(path, root), new URL(`public/${file}`, root));
    links.set(path, `./${file}`);
  }
  const text = raw.replace(/\]\((?!https?:|#)([^)]+)\)/g, (_, path) => {
    const link = links.get(decodeURIComponent(path));
    if (!link) throw new Error(`Missing roadmap target: ${path}`);
    return `](${link})`;
  });
  const [intro, ...parts] = text.split(/^## /m);
  const date = intro.match(/更新于\s*(\d{4}-\d\d-\d\d)/)?.[1];
  const recommendation = intro.match(/^\*\*当前建议(.+?)。\*\*/m)?.[1];
  if (!date || !recommendation) throw new Error('Missing roadmap version or recommendation');
  const seen = new Set();
  const sections = parts.map(part => {
    const [title, ...lines] = part.split('\n');
    const tasks = [];
    const body = lines.map(line => {
      const match = line.match(/^([-|] )\[([ ~x*-]+)\] (\*{0,2})(VS-\d+)(.*)$/);
      if (!match) return line;
      const [, prefix, flag, bold, id, rest] = match;
      const state = flag.trim() || ' ';
      if (seen.has(id) || !labels[state]) throw new Error(`Invalid roadmap task: ${id}`);
      seen.add(id);
      const name = rest.replace(/^\s*\|?\s*/, '').split(/。\*\*| \| /)[0].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
      tasks.push({ id, name, state, status: labels[state] });
      return `${prefix}<span id="${id}" class="task-status">${labels[state]}</span> ${bold}${id}${rest}`;
    }).join('\n');
    return { title, body, tasks };
  });
  if (!seen.size) throw new Error('No VS tasks found');
  const result = { date, recommendation, intro: intro.slice(intro.indexOf('\n')).trim(), sections };
  await writeFile(new URL('src/roadmap-index.json', root), JSON.stringify(result, null, 2) + '\n');
}
