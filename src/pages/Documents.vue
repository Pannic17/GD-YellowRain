<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { documents, contentReport, assetUrl, lengthLabel } from '../documents';
import { chapters } from '../content';
import DocumentBody from '../components/DocumentBody.vue';
import ImageGallery from '../components/ImageGallery.vue';
import { images, imagesForDocument } from '../images';
const route = useRoute(); const query = ref(''); const kind = ref('全部'); const topic = ref('全部');
const topicNames: Record<string,string> = {world:'世界与旅程',motifs:'意象图谱',art:'美术与参考',abilities:'能力与生态',butterfly:'蝴蝶镇与显现',ice:'冰块镇',letters:'信件镇',bar:'酒吧长谈',narrative:'叙事与程序框架',production:'生产与验收'};
const selected = computed(() => documents.find(d => d.slug === route.params.slug));
const artwork = computed(() => imagesForDocument(String(route.params.slug || '')));
const sourceTexts = ref<Record<string, string>>({}); const searching = ref(false); const searchError = ref('');
let searchPromise: Promise<void> | undefined;
async function loadSearch() {
  if (!searchPromise) searchPromise = (async () => {
    searching.value = true; searchError.value = '';
    try { const values = await Promise.all(documents.map(async d => { const r = await fetch(assetUrl(d.file)); if (!r.ok) throw new Error('load'); return [d.slug, await r.text()] as const; })); sourceTexts.value = Object.fromEntries(values); }
    catch { searchError.value = '全文检索加载失败，请刷新重试。'; searchPromise = undefined; }
    finally { searching.value = false; }
  })();
  return searchPromise;
}
watch(query, value => { if (value.trim() && !selected.value) void loadSearch(); });
watch(() => route.params.slug, () => { query.value = ''; });
const filtered = computed(() => documents.filter(d => {
  const needle = query.value.trim().toLocaleLowerCase();
  return (kind.value === '全部' || d.kind === kind.value) && (topic.value === '全部' || d.topics.includes(topic.value)) && (!needle || `${d.title}\n${d.description}\n${sourceTexts.value[d.slug] || ''}`.toLocaleLowerCase().includes(needle));
}));
const primary = computed(() => filtered.value.filter(d => d.kind === '输出文档'));
const discussions = computed(() => filtered.value.filter(d => d.kind === '完整讨论'));
function top() { document.getElementById('main')?.scrollIntoView(); }
</script>
<template>
  <div class="documents-page"><div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span><RouterLink to="/documents">完整文档库</RouterLink><span class="right">DESIGN DOCUMENTS</span></div>
    <template v-if="selected">
      <header class="archive-header document-header"><p class="eyebrow">THE COMPLETE DESIGN DOCUMENT</p><h1>{{ selected.title }}</h1><p>{{ selected.description }}</p><div class="document-meta"><span>{{ selected.kind }}</span><span>{{ lengthLabel(selected.characters) }}</span><span>{{ selected.headings }} 个标题</span><span v-if="selected.tables">{{ selected.tables }} 张表</span></div></header>
      <aside v-if="selected.note" class="document-note">{{ selected.note }}</aside>
      <div class="document-actions"><a :href="assetUrl(selected.file)" download>下载 Markdown ↓</a><a v-if="selected.download" :href="assetUrl(selected.download)" download>下载原始 Word ↓</a><RouterLink :to="`/archive/${selected.sourceId}`">相关聊天档案 ↗</RouterLink><a :href="selected.sourceUrl" target="_blank" rel="noopener noreferrer">原聊天 ↗</a></div>
      <label class="search-box document-search"><span aria-hidden="true">⌕</span><input v-model="query" type="search" aria-label="高亮本篇关键词" placeholder="高亮本篇关键词，例如 Thread、誓言、阈值…"></label>
      <details v-if="artwork.length" class="document-artwork artwork-panel"><summary>配套生成图稿 · {{ artwork.length }} 张（展开查看）</summary><p>保留原始图片与历史版本。<RouterLink to="/images">进入完整图稿库 ↗</RouterLink></p><ImageGallery :items="artwork"/></details>
      <DocumentBody :key="selected.slug" :file="selected.file" :prefix="selected.slug" :search="query"/>
      <div class="next-note"><RouterLink to="/documents">← 返回完整文档库</RouterLink><a href="#main" @click.prevent="top">回到篇首 ↑</a></div>
    </template>
    <template v-else>
      <header class="archive-header"><p class="eyebrow">FROM CONCEPT TO PLAYABLE SYSTEMS</p><h1>让设计，保留它的全部细节。</h1><p>以已输出的设计文档为阅读主线，完整保留正文、表格、流程、示例与参数。14 条设计聊天按主题编成讨论全文，供追溯提案与修订。</p></header>
      <div class="document-stat-row"><strong>{{ contentReport.primaryDocuments }}<span>份输出文档</span></strong><strong>14<span>篇讨论全文</span></strong><strong>{{ (contentReport.characters / 10000).toFixed(1) }} 万<span>字收录正文</span></strong><strong>20<span>张核心系统表</span></strong></div>
      <aside class="document-note"><strong>阅读顺序</strong><p>先读项目概设，再读核心交互系统及“全镇的祝福”。用户后续修订优先于旧稿：Snap 始终保留基础版本；Grey Veil 是 Grey Wing 的教堂局部显现；婚礼成功完成；符号采用统一六边形、简洁现代图形与 Maya 元素，Seating 只用一把椅子，Blessing 不出现新人。</p></aside>
      <div class="document-actions"><RouterLink class="button outline" to="/images">查看 {{ images.length }} 张生成图稿 ↗</RouterLink><a class="button outline" :href="assetUrl('documents/YellowRain-Complete-Design-Collection.md')" download>下载完整设计文集 ↓</a><RouterLink to="/archive">按用户 / 助手追溯聊天 →</RouterLink></div>
      <div class="archive-tools"><label class="search-box"><span aria-hidden="true">⌕</span><input v-model="query" type="search" aria-label="搜索全部文档正文" placeholder="搜索全部正文中的能力、流程、参数…"></label><select v-model="kind" aria-label="筛选文档类型"><option>全部</option><option>输出文档</option><option>完整讨论</option></select><select v-model="topic" aria-label="筛选文档主题"><option value="全部">全部主题</option><option v-for="chapter in chapters" :key="chapter.slug" :value="chapter.slug">{{ chapter.number }} · {{ topicNames[chapter.slug] }}</option></select></div>
      <p v-if="searching" role="status">正在检索全部正文…</p><p v-if="searchError" role="alert">{{ searchError }}</p>
      <template v-for="group in [{title:'输出文档 · 正文与原稿',items:primary},{title:'完整讨论 · 设计的展开与修订',items:discussions}]" :key="group.title"><section v-if="group.items.length" class="document-group"><h2>{{ group.title }}</h2><div class="document-grid"><RouterLink v-for="doc in group.items" :key="doc.slug" :to="`/documents/${doc.slug}`" class="document-card"><div class="card-top"><span>{{ doc.kind }}</span><span>↗</span></div><h3>{{ doc.title }}</h3><p>{{ doc.description }}</p><span class="document-card-meta">{{ lengthLabel(doc.characters) }} · {{ doc.headings }} 个标题<span v-if="doc.tables"> · {{ doc.tables }} 张表</span></span></RouterLink></div></section></template>
      <p v-if="!filtered.length && !searching" class="empty-state">没有找到匹配文档。</p>
      <aside class="coverage"><strong>收录说明</strong><p>当前完整保存已取得的 {{ contentReport.primaryDocuments }} 份输出文档和 14 条聊天文字。正文共 {{ contentReport.turns }} 轮、{{ contentReport.messages }} 条消息，页面补录与接口内容合并去重；“字数”按字符计，全文讨论含文档重复引用。此前一条长回复的接口截断已通过原页面补齐。尚未完成全量导出核对，已补入 {{ images.length }} 张原聊天生成图；用户上传的参考截图尚未归档。补录轮次缺少原始时间时明确标注。</p></aside>
    </template>
  </div>
</template>
