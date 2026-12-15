import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { thirdPartyNotices } from './third-party-notices.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
await writeFile(path.join(root, 'public', 'LICENSE.txt'), await readFile(path.join(root, 'LICENSE'), 'utf8'));
// A UTF-8 signature avoids legacy decoding when a static server omits the charset.
await writeFile(path.join(root, 'public', 'THIRD_PARTY_NOTICES.txt'), '\uFEFF' + await thirdPartyNotices(root));
await writeFile(path.join(root, 'public', '.nojekyll'), '');
console.log('Prepared project license and third-party notices.');
