<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useField, readingPoint } from '../reading';
defineProps<{ label: string }>();
const query = useField('q');
const route = useRoute();
const router = useRouter();
const matches = ref<string[]>([]);
const loading = ref(false);
const incomplete = ref(false);
const index = computed(() => matches.value.indexOf(String(route.query.at)));
let observer: MutationObserver;
let frame = 0;
function update() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const root = document.getElementById('main')!;
    loading.value = !!root.querySelector('[data-reading-pending]');
    incomplete.value = !!root.querySelector('.document-loading[role="alert"]');
    const ids = Array.from(root.querySelectorAll('.document-prose mark[id]'), m => m.id);
    if (ids.length !== matches.value.length || ids.some((id,i) => id !== matches.value[i])) matches.value = ids;
  });
}
onMounted(() => {
  observer = new MutationObserver(update);
  observer.observe(document.getElementById('main')!, { childList: true, subtree: true });
  update();
});
onBeforeUnmount(() => { observer?.disconnect(); cancelAnimationFrame(frame); });
function move(step: number) {
  const n = matches.value.length;
  if (!n) return;
  const i = index.value < 0 ? (step > 0 ? 0 : n - 1) : (index.value + step + n) % n;
  void router.replace(readingPoint(route.query, matches.value[i]));
}
</script>
<template>
  <div class="finder" :class="{ active: query.trim() }">
    <label class="search-box"><span aria-hidden="true">⌕</span><input v-model="query" type="search" :aria-label="label" :placeholder="label" @keydown.enter.prevent="!$event.isComposing && move($event.shiftKey ? -1 : 1)"></label>
    <template v-if="query.trim()">
      <span role="status">{{ loading ? '检索中…' : (matches.length ? (index < 0 ? '共 ' + matches.length + ' 处' : (index + 1) + ' / ' + matches.length) : '无匹配') }}{{ incomplete ? ' · 正文未齐' : '' }}</span>
      <button :disabled="!matches.length" aria-label="上一处匹配" @click="move(-1)">↑</button>
      <button :disabled="!matches.length" aria-label="下一处匹配" @click="move(1)">↓</button>
      <button aria-label="清空关键词" @click="query = ''">清空</button>
    </template>
  </div>
</template>
