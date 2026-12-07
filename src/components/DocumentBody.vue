<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { marked, Renderer } from 'marked';
import DOMPurify from 'dompurify';
import { assetUrl } from '../documents';
const props = defineProps<{ file: string; prefix: string; search?: string }>();
const body = ref(''); const error = ref(''); const loading = ref(true);
let request = 0;
async function load() {
  const current = ++request; loading.value = true; error.value = '';
  try {
    const response = await fetch(assetUrl(props.file));
    if (!response.ok) throw new Error(String(response.status));
    const text = await response.text(); if (current === request) body.value = text;
  } catch { if (current === request) error.value = '文档暂时无法加载，请重试。'; }
  finally { if (current === request) loading.value = false; }
}
onMounted(load); watch(() => props.file, load);
const parsed = computed(() => {
  const toc: { id: string; title: string; depth: number }[] = [];
  const renderer = new Renderer();
  renderer.heading = function(token) {
    const id = `${props.prefix}-heading-${toc.length}`;
    toc.push({ id, title: token.text.replace(/[*`]/g, ''), depth: token.depth });
    const level = Math.max(2, Math.min(6, token.depth + 1));
    return `<h${level} id="${id}">${this.parser.parseInline(token.tokens)}</h${level}>`;
  };
  const text = body.value.replace(/[\s\S]*?/g, '〔原聊天媒体或引用，见来源链接〕')
    .replace(/:chatgpt-content-reference\{[^}]*\}/g, '')
    .replace(/\]\(sandbox:\/mnt\/data\/Yellow_Rain_Butterfly_Town_Core_Interaction_System\.docx\)/g, `](${assetUrl('documents/Yellow_Rain_Butterfly_Town_Core_Interaction_System.docx')})`);
  const html = DOMPurify.sanitize(marked.parse(text, { async: false, renderer }) as string);
  if (!props.search?.trim()) return { html, toc };
  const dom = new DOMParser().parseFromString(html, 'text/html');
  const walker = document.createTreeWalker(dom.body, NodeFilter.SHOW_TEXT); const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  const needle = props.search.trim().toLocaleLowerCase();
  for (const node of nodes) {
    if (node.parentElement?.closest('pre, code')) continue;
    const text = node.textContent || ''; const lower = text.toLocaleLowerCase();
    let offset = 0; let position = lower.indexOf(needle); if (position < 0) continue;
    const fragment = dom.createDocumentFragment();
    while (position >= 0) {
      fragment.append(text.slice(offset, position)); const mark = dom.createElement('mark');
      mark.textContent = text.slice(position, position + needle.length); fragment.append(mark);
      offset = position + needle.length; position = lower.indexOf(needle, offset);
    }
    fragment.append(text.slice(offset)); node.replaceWith(fragment);
  }
  return { html: dom.body.innerHTML, toc };
});
function jump(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'auto' }); }
</script>
<template>
  <div v-if="loading" role="status" class="document-loading">正在载入完整正文…</div>
  <div v-else-if="error" role="alert" class="document-loading">{{ error }} <button @click="load">重试</button></div>
  <template v-else><details class="document-outline"><summary>正文目录 · {{ parsed.toc.length }} 个标题</summary><nav aria-label="文档正文目录"><a v-for="item in parsed.toc" :key="item.id" :class="{sub:item.depth > 2}" :href="`#${item.id}`" @click.prevent="jump(item.id)">{{ item.title }}</a></nav></details><div class="markdown document-prose" v-html="parsed.html"></div></template>
</template>
