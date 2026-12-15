<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { Renderer } from 'marked';
import { useRoute, useRouter } from 'vue-router';
import { readingPoint } from '../reading';
import { renderMarkdown } from '../markdown';
import { assetUrl, documents, fetchBody } from '../documents';
const route = useRoute();
const router = useRouter();
const props = defineProps<{ file: string; prefix: string; search?: string }>();
const body = ref(''); const error = ref(''); const loading = ref(true);
let request = 0;
async function load() {
  const current = ++request; loading.value = true; error.value = '';
  try {
    const text = await fetchBody(props.file);
    if (current === request) body.value = text;
  } catch { if (current === request) error.value = '文档暂时无法加载，请重试。'; }
  finally { if (current === request) loading.value = false; }
}
onMounted(load); watch(() => props.file, load);
const rendered = computed(() => {
  const toc: { id: string; title: string; depth: number }[] = [];
  const renderer = new Renderer();
  const doc = documents.find(d => d.file === props.file);
  let section = 0;
  if (doc?.attachments.length) {
    renderer.image = function({ href }) {
      let path: string;
      try { path = decodeURIComponent(href).replaceAll(' ', '%20'); }
      catch { return '〔附件地址无效〕'; }
      const image = doc.attachments.find(a => a.href === path);
      if (!image) return '〔未找到对应附件〕';
      const url = assetUrl(image.file);
      return `<a class="inline-art" href="${url}" target="_blank" rel="noopener noreferrer"><img src="${url}" alt="${image.title}" loading="lazy"><span>${image.title} · 查看原图 ↗</span></a>`;
    };
  }
  renderer.heading = function(token) {
    const id = `${props.prefix}-heading-${toc.length}`;
    let title = token.text.replace(/[*`~]/g, '').replace(/\\([.-])/g, '$1');
    if (doc?.slug === 'butterfly-core' && token.depth === 1 && toc.length) {
      title = `${++section}. ${title.replace(/^\d+\.\s*/, '')}`;
    }
    if (token.text.includes('~~')) title += '（原稿已划去）';
    toc.push({ id, title, depth: token.depth });
    const level = Math.max(2, Math.min(6, token.depth + 1));
    return `<h${level} id="${id}">${this.parser.parseInline(token.tokens)}</h${level}>`;
  };
  return { html: renderMarkdown(body.value, renderer), toc };
});
const parsed = computed(() => {
  const { html, toc } = rendered.value;
  let hit = 0;
  if (!props.search?.trim()) return { html, toc };
  const dom = new DOMParser().parseFromString(html, 'text/html');
  const walker = document.createTreeWalker(dom.body, NodeFilter.SHOW_TEXT); const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  const needle = props.search.trim().toLocaleLowerCase();
  for (const node of nodes) {
    if (node.parentElement?.closest('mark')) continue;
    const text = node.textContent || ''; const lower = text.toLocaleLowerCase();
    let offset = 0; let position = lower.indexOf(needle); if (position < 0) continue;
    const fragment = dom.createDocumentFragment();
    while (position >= 0) {
      fragment.append(text.slice(offset, position)); const mark = dom.createElement('mark');
      mark.id = `${props.prefix}-hit-${++hit}`;
      mark.textContent = text.slice(position, position + needle.length); fragment.append(mark);
      offset = position + needle.length; position = lower.indexOf(needle, offset);
    }
    fragment.append(text.slice(offset)); node.replaceWith(fragment);
  }
  return { html: dom.body.innerHTML, toc };
});
async function retry() {
  await load();
  if (!error.value && (route.query.at || route.query.section)) void router.replace(route.fullPath);
}
</script>
<template>
  <div v-if="loading" data-reading-pending role="status" class="document-loading">正在载入完整正文…</div>
  <div v-else-if="error" role="alert" class="document-loading">{{ error }} <button @click="retry">重试</button> <RouterLink to="/documents">返回文档库</RouterLink></div>
  <template v-else><details class="document-outline"><summary>正文目录 · {{ parsed.toc.length }} 个标题</summary><nav aria-label="文档正文目录"><RouterLink replace v-for="item in parsed.toc" :key="item.id" :class="{sub:item.depth > 2}" :to="readingPoint(route.query, item.id)">{{ item.title }}</RouterLink></nav></details><div class="markdown document-prose" v-html="parsed.html"></div></template>
</template>
