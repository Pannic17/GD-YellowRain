import index from './image-index.json';
export const images = index;
export type DesignImage = typeof images[number];
export const imagesForTopic = (topic: string) => images.filter(image => image.topics.includes(topic));
export const imagesForDocument = (slug: string) => images.filter(image => image.documents.includes(slug));
export const imagesForConversation = (id: string) => images.filter(image => image.sourceId === id || (id === '6a584bb6-6268-83ea-89e8-cf22eb25f366' && image.sourceId === '6a583fc6-c9a4-83ea-bd43-aa777d1a6e5b'));
export const imageSize = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
