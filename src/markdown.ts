import DOMPurify from 'dompurify';
import { marked, Renderer } from 'marked';
import { assetUrl, documents } from './documents';
import { images } from './images';

const downloads = new Set(documents.flatMap(doc => [doc.file, doc.download]).filter(Boolean));
const originals = new Set(images.map(img => img.file));

export function renderMarkdown(raw: string, renderer = new Renderer()) {
  const input = raw.replace(/[\s\S]*?/g, '〔原聊天媒体或引用，见来源链接〕')
    .replace(/:chatgpt-content-reference\{[^}]*\}/g, '')
    .replace(/\]\(sandbox:\/mnt\/data\/([^/()]+)\)/g, (original, name) =>
      downloads.has(`documents/${name}`) ? `](documents/${name})` : original);
  const fragment = DOMPurify.sanitize(marked.parse(input, { async: false, renderer }), {
    RETURN_DOM_FRAGMENT: true, FORBID_TAGS: ['form', 'iframe', 'object', 'style', 'video', 'audio', 'svg'],
    FORBID_ATTR: ['style', 'srcset'],
  });
  if (!fragment) return '';
  for (const img of fragment.querySelectorAll('img')) {
    const src = img.getAttribute('src')?.replace(/^\.\//, '');
    if (!src || !originals.has(src)) img.replaceWith(img.alt || '〔原图未收录〕');
  }
  for (const link of fragment.querySelectorAll('a')) {
    const href = link.getAttribute('href') || '';
    if (/^https?:\/\/[^/]/i.test(href)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      continue;
    }
    let path = '';
    try { path = decodeURIComponent(href).replace(/^\.\//, ''); }
    catch { /* Keep the original link text when decoding fails. */ }
    if (originals.has(path)) {
      link.href = assetUrl(path);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else if (downloads.has(path)) {
      link.href = assetUrl(path);
      link.download = '';
    } else {
      link.replaceWith(...Array.from(link.childNodes), '〔链接不可用〕');
    }
  }
  for (const table of fragment.querySelectorAll('table')) {
    table.tabIndex = 0;
    table.setAttribute('aria-label', table.querySelector('tr')?.textContent?.trim().replace(/\s+/g, ' · ') || '正文表格');
  }
  const holder = document.createElement('div');
  holder.append(fragment);
  return holder.innerHTML;
}
