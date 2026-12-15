<script lang="ts">
import { images } from '../images';
import { assetUrl } from '../documents';
export const featured = ['world', 'abilities', 'ice', 'letters'];
const artwork: Record<string, string> = {
  motifs: 'wedding-moth-veil', art: 'zocalo-square', butterfly: 'town-church',
  narrative: 'town-layout-revised', production: 'manor-garden'
};
</script>
<script setup lang="ts">
defineProps<{ slug: string }>();
function cover(slug: string) {
  if (slug === 'bar') return assetUrl('illustrations/cantina.webp');
  const image = images.find(i => i.id === artwork[slug]);
  return image ? assetUrl(image.file) : assetUrl('illustrations/chapters.webp');
}
</script>
<template>
  <div class="topic-art" :class="'art-' + slug">
    <img :class="{sheet: featured.includes(slug)}" :src="cover(slug)" alt="" loading="lazy">
  </div>
</template>
