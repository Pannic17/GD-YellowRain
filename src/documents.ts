import index from './documents-index.json';
import report from './content-report.json';
export const documents = index;
export const contentReport = report;
export const relatedDocuments = (topic: string) => documents.filter(d => d.topics.includes(topic));
export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export const lengthLabel = (count: number) => count >= 10000 ? `${(count / 10000).toFixed(1)} 万字` : `${count.toLocaleString('zh-CN')} 字`;
