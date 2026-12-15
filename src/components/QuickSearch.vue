<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { chapterNames, chapters } from '../content';
import { documents } from '../documents';
import Icon from './Icon.vue';

const route = useRoute();
const router = useRouter();
const dialog = ref<HTMLDialogElement>();
const input = ref<HTMLInputElement>();
const search = ref('');
const query = computed(() => search.value.trim());
const entries = [
  ...chapters.map(c => ({ title: chapterNames[c.slug], path: '/design/' + c.slug, kind: '专题', description: c.intro })),
  ...documents.map(d => ({ title: d.title, path: '/documents/' + d.slug, kind: d.kind, description: d.description }))
];
const matches = computed(() => {
  const needle = query.value.toLowerCase();
  if (!needle) return entries.filter(e => ['/design/butterfly', '/design/abilities', '/documents/project-concept', '/documents/slice-goals'].includes(e.path));
  return entries.filter(e => (e.title + e.description).toLowerCase().includes(needle)).slice(0, 7);
});
async function show() {
  if (document.querySelector('dialog[open]')) return;
  search.value = '';
  dialog.value?.showModal();
  await nextTick();
  input.value?.focus();
}
function submit() {
  dialog.value?.close();
  void router.push({ path: '/documents', query: { q: query.value || undefined } });
}
function shortcut(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.isComposing) {
    event.preventDefault();
    void show();
  }
}
window.addEventListener('keydown', shortcut);
onBeforeUnmount(() => window.removeEventListener('keydown', shortcut));
watch(() => route.fullPath, () => dialog.value?.close());
</script>

<template>
  <button class="quick-launch" aria-label="搜索文档和专题" aria-haspopup="dialog" @click="show">
    <Icon name="search"/><span>搜索</span><kbd>Ctrl K</kbd>
  </button>
  <dialog class="quick-dialog" ref="dialog" aria-label="快速搜索" @click.self="dialog?.close()">
    <div>
      <form @submit.prevent="submit">
        <Icon name="search"/>
        <input ref="input" type="search" v-model="search" aria-label="输入搜索关键词" placeholder="搜索文档和专题…" autocomplete="off">
        <button type="button" aria-label="关闭搜索" @click="dialog?.close()"><Icon name="close"/></button>
      </form>
      <div class="quick-options">
        <small role="status">{{ query ? (matches.length ? '标题与简介匹配' : '标题与简介中没有匹配项，可继续搜索全文') : '推荐阅读' }}</small>
        <RouterLink v-for="entry in matches" :key="entry.path" :to="entry.path" @click="dialog?.close()">
          <span>{{ entry.kind }}</span>{{ entry.title }}<Icon name="arrow"/>
        </RouterLink>
      </div>
      <button class="quick-submit" @click="submit">{{ query ? '在全部正文中查找「' + query + '」' : '进入完整文档库' }} <kbd>Enter ↵</kbd></button>
    </div>
  </dialog>
</template>
