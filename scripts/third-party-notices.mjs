import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function thirdPartyNotices(root) {
  const project = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  const visited = new Set();
  const notices = ['THIRD-PARTY SOFTWARE NOTICES\n\nThe proprietary YELLOW RAIN license does not replace the licenses below.\n'];
  async function collect(name, parent = root) {
    let directory = parent;
    let packageRoot;
    let metadata;
    while (directory.startsWith(root)) {
      try {
        packageRoot = path.join(directory, 'node_modules', name);
        metadata = JSON.parse(await readFile(path.join(packageRoot, 'package.json'), 'utf8'));
        break;
      } catch {
        if (directory === root) throw new Error(`Missing license dependency: ${name}. Run npm ci first.`);
        directory = path.dirname(directory);
      }
    }
    if (!metadata || visited.has(packageRoot)) return;
    visited.add(packageRoot);
    let license;
    for (const file of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENCE', 'LICENCE.md', 'LICENSE-MIT', 'LICENSE-MIT.txt']) {
      try { license = await readFile(path.join(packageRoot, file), 'utf8'); break; } catch { /* Try the next conventional license filename. */ }
    }
    if (!license) {
      try { license = await readFile(path.join(root, 'licenses', name.replaceAll('/', '__') + '.txt'), 'utf8'); } catch { /* Require a verified vendored fallback. */ }
    }
    if (!license) throw new Error(`No license text found for ${name}`);
    notices.push(`\n${'='.repeat(72)}\n${metadata.name} ${metadata.version}\nLicense: ${metadata.license}\n\n${license}\n`);
    for (const dependency of Object.keys(metadata.dependencies || {})) await collect(dependency, packageRoot);
  }
  for (const name of Object.keys(project.dependencies)) await collect(name);
  return notices.join('\n').trimEnd() + '\n';
}
