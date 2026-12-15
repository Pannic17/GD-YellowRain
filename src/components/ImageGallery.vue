<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue';
import type { DesignImage } from '../images';
import { imageSize } from '../images';
import { assetUrl, documents } from '../documents';
const props = defineProps<{ items: DesignImage[]; showRelated?: boolean }>();
const viewer = ref<HTMLDialogElement>(); const activeIndex = ref(-1);
const active = computed(() => props.items[activeIndex.value]);
const titleId = `image-viewer-${useId()}`;
let source: HTMLElement | null = null;
async function open(index: number, event: MouseEvent) {
  source = event.currentTarget as HTMLElement;
  activeIndex.value = index;
  await nextTick();
  viewer.value?.showModal();
}
function restore() {
  activeIndex.value = -1;
  source?.focus({ preventScroll: true });
  source = null;
}
function close() { viewer.value?.close(); activeIndex.value = -1; }
function move(step: number) { viewer.value?.querySelector('.image-retry')?.remove(); activeIndex.value = (activeIndex.value + step + props.items.length) % props.items.length; }
function documentTitle(slug: string) { return documents.find(d => d.slug === slug)?.title || slug; }
watch(() => props.items, close);
</script>
<template>
  <div class="image-gallery">
    <figure v-for="(item,index) in items" :key="item.id" class="image-card">
      <button class="image-open" :aria-label="`放大查看：${item.title}`" aria-haspopup="dialog" @click="open(index, $event)"><img :src="assetUrl(item.file)" :alt="item.title" :width="item.width" :height="item.height" loading="lazy" decoding="async"><span>放大查看 ↗</span></button>
      <figcaption><div class="image-card-meta"><span>{{ item.category }}</span><span class="image-status" :class="{historic:item.status === '历史方案',revised:item.status === '后续修订'}">{{ item.status }}</span></div><h3>{{ item.title }}</h3><p>{{ item.caption }}</p><div class="image-links"><a :href="assetUrl(item.file)" :download="`${item.id}.png`">原图 PNG ↓ <small>{{ imageSize(item.bytes) }}</small></a><a :href="item.sourceUrl" target="_blank" rel="noopener noreferrer">原聊天 ↗</a></div><div v-if="showRelated" class="image-related"><RouterLink v-for="slug in item.documents.filter(d=>!d.startsWith('discussion-')).slice(0,2)" :key="slug" :to="`/documents/${slug}`">↳ {{ documentTitle(slug) }}</RouterLink></div></figcaption>
    </figure>
  </div>
  <dialog ref="viewer" class="image-viewer" :aria-labelledby="titleId" @close="restore" @click="event => { if(event.target === viewer) close(); }" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
    <template v-if="active"><header><div><p>{{ active.status }} · {{ activeIndex + 1 }} / {{ items.length }}</p><h2 :id="titleId" aria-live="polite">{{ active.title }}</h2></div><button class="viewer-close" autofocus aria-label="关闭图片预览" @click="close">关闭 ×</button></header><div class="image-viewer-stage"><button v-if="items.length > 1" class="viewer-previous" aria-label="上一张图片" @click="move(-1)">←</button><img :key="active.id" :src="assetUrl(active.file)" :alt="active.title" :width="active.width" :height="active.height"><button v-if="items.length > 1" class="viewer-next" aria-label="下一张图片" @click="move(1)">→</button></div><footer><p>{{ active.caption }}</p><div class="image-links"><a :href="assetUrl(active.file)" :download="`${active.id}.png`">下载原图 PNG · {{ active.width }} × {{ active.height }} ↓</a><a :href="assetUrl(active.file)" target="_blank" rel="noopener noreferrer">单独打开原图 ↗</a></div><small>原聊天生成图，非游戏实机。可用 ← / → 切换，Esc 关闭。</small></footer></template>
  </dialog>
</template>
