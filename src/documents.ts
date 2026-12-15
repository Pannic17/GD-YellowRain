import index from './documents-index.json';
import report from './content-report.json';
export type DesignDocument = (typeof index)[number];
export const documents: DesignDocument[] = index;
export const contentReport = report;
export const relatedDocuments = (topic: string) => documents.filter(d => d.topics.includes(topic));
export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export const lengthLabel = (count: number) => count >= 10000 ? `${(count / 10000).toFixed(1)} 万字` : `${count.toLocaleString('zh-CN')} 字`;

export async function fetchBody(file: string) {
  const response = await fetch(assetUrl(file));
  if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error('Document unavailable');
  const text = await response.text();
  if (!text.trim() || /^\s*(?:<!doctype html|<html\b)/i.test(text)) throw new Error('Missing text');
  return text;
}
