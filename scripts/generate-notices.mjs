import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { thirdPartyNotices } from './third-party-notices.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
await writeFile(path.join(root, 'public', 'LICENSE.txt'), await readFile(path.join(root, 'LICENSE'), 'utf8'));
await writeFile(path.join(root, 'public', 'THIRD_PARTY_NOTICES.txt'), await thirdPartyNotices(root));
await writeFile(path.join(root, 'public', '.nojekyll'), '');
console.log('Prepared project license and third-party notices.');
