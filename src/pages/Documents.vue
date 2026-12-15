<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useField, useReturnTo } from '../reading';
import ReadingFinder from '../components/ReadingFinder.vue';
import { documents, contentReport, assetUrl, lengthLabel, fetchBody } from '../documents';
import { chapters } from '../content';
import RevisionNotes from '../components/RevisionNotes.vue';
import DocumentLinks from '../components/DocumentLinks.vue';
import DocumentBody from '../components/DocumentBody.vue';
import ImageGallery from '../components/ImageGallery.vue';
import { images, imagesForDocument } from '../images';
const route = useRoute();
const query = useField('q');
const kind = useField('kind', '全部');
const topic = useField('topic', '全部');
const { back, go } = useReturnTo('/documents', ['q', 'kind', 'topic']);
const topicNames: Record<string,string> = {world:'世界与旅程',motifs:'意象图谱',art:'美术与参考',abilities:'能力与生态',butterfly:'蝴蝶镇与显现',ice:'冰块镇',letters:'信件镇',bar:'酒吧长谈',narrative:'叙事与程序框架',production:'生产与验收'};
const canReturn = ref(false);
watch(() => route.fullPath, () => { canReturn.value = Boolean(window.history.state?.readingReturn); }, { immediate: true });
const selected = computed(() => documents.find(d => d.slug === route.params.slug));
const artwork = computed(() => imagesForDocument(String(route.params.slug || '')));
const sourceTexts = ref<Record<string, string>>({}); const searching = ref(false); const searchError = ref('');
async function loadSearch() {
  if (searching.value) return;
  searching.value = true;
  searchError.value = '';
  const pending = documents.filter(d => !sourceTexts.value[d.slug]);
  const results = await Promise.allSettled(pending.map(d => fetchBody(d.file)));
  const values = { ...sourceTexts.value };
  results.forEach((result, i) => {
    const doc = pending[i];
    if (result.status === 'fulfilled') values[doc.slug] = result.value.replace(/\\([.+_-])/g, '$1');
  });
  const failed = results.filter(item => item.status === 'rejected').length;
  sourceTexts.value = values;
  if (failed) searchError.value = `有 ${failed} 篇正文未能载入，当前结果可能不完整。`;
  searching.value = false;
}
watch([query, selected], ([value, doc]) => {
  if (!doc && value.trim()) void loadSearch();
}, { immediate: true });
const filtered = computed(() => documents.filter(d => {
  const needle = query.value.trim().toLocaleLowerCase();
  return (kind.value === '全部' || d.kind === kind.value) && (topic.value === '全部' || d.topics.includes(topic.value)) && (!needle || `${d.title}\n${d.local?.path ?? ""}\n${d.description}\n${sourceTexts.value[d.slug] || ''}`.toLocaleLowerCase().includes(needle));
}));
const primary = computed(() => filtered.value.filter(d => d.kind === '输出文档'));
const discussions = computed(() => filtered.value.filter(d => d.kind === '完整讨论'));
function top() { document.getElementById('main')?.scrollIntoView(); }
</script>
<template>
  <div class="documents-page"><div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span><a v-if="route.params.slug" :href="'#'+back" @click="go">完整文档库</a><span v-else>完整文档库</span><span class="right">DESIGN DOCUMENTS</span></div>
    <template v-if="selected">
      <header class="archive-header document-header"><p class="eyebrow">THE COMPLETE DESIGN DOCUMENT</p><h1>{{ selected.title }}</h1><p>{{ selected.description }}</p><div class="document-meta"><span>{{ selected.kind }}</span><span>{{ lengthLabel(selected.characters) }}</span><span>{{ selected.headings }} 个标题</span><span v-if="selected.tables">{{ selected.tables }} 张表</span></div></header>
      <button v-if="canReturn" class="reading-return" @click="$router.back()">← 返回原阅读位置</button>
      <DocumentLinks :doc="selected"/>
      <RevisionNotes :slug="selected.slug"/>
      <ReadingFinder label="高亮本篇关键词"/>
      <details v-if="artwork.length" class="document-artwork artwork-panel"><summary>配套生成图稿 · {{ artwork.length }} 张（展开查看）</summary><p>保留原始图片与历史版本。<RouterLink to="/images">进入完整图稿库 ↗</RouterLink></p><ImageGallery :items="artwork"/></details>
      <DocumentBody :key="selected.slug" :file="selected.file" :prefix="selected.slug" :search="query"/>
      <div class="next-note"><a :href="'#'+back" @click="go">← 返回完整文档库</a><a href="#main" @click.prevent="top">回到篇首 ↑</a></div>
    </template>
    <div v-else-if="route.params.slug" class="empty-state" role="alert">未找到这篇文档。<a :href="'#'+back" @click="go">返回文档库</a></div>
    <template v-else>
      <header class="archive-header"><p class="eyebrow">FROM CONCEPT TO PLAYABLE SYSTEMS</p><h1>让设计，保留它的全部细节。</h1><p>以已输出的设计文档为阅读主线，完整保留正文、表格、流程、示例与参数。{{ contentReport.totalChats }} 条设计聊天按主题编成讨论全文，供追溯提案与修订。</p></header>
      <div class="document-stat-row"><strong>{{ contentReport.primaryDocuments }}<span>份输出文档</span></strong><strong>{{ contentReport.totalChats }}<span>篇讨论全文</span></strong><strong>{{ (contentReport.characters / 10000).toFixed(1) }} 万<span>字收录正文</span></strong><strong>{{ contentReport.coreTables }}<span>张核心系统表</span></strong></div>
      <aside class="document-note"><strong>阅读顺序</strong><p>先读《Vertical Slice 阶段与目标》，再看项目概设与蝴蝶镇合稿。标有“项目资料”的版本保留本地原文，可在正文上方对照历史稿。用户后续修订优先于旧稿：Snap 始终保留基础版本；Grey Veil 是 Grey Wing 的教堂局部显现；婚礼成功完成；符号采用统一六边形、简洁现代图形与 Maya 元素，Seating 只用一把椅子，Blessing 不出现新人。</p></aside>
      <div class="document-actions"><RouterLink class="button outline" to="/images">查看 {{ images.length }} 张生成图稿 ↗</RouterLink><a class="button outline" :href="assetUrl('documents/YellowRain-Complete-Design-Collection.md')" download>下载完整设计文集 ↓</a><RouterLink to="/archive">按用户 / 助手追溯聊天 →</RouterLink></div>
      <div class="archive-tools"><label class="search-box"><span aria-hidden="true">⌕</span><input v-model="query" type="search" aria-label="搜索全部文档正文" placeholder="搜索全部正文中的能力、流程、参数…"></label><select v-model="kind" aria-label="筛选文档类型"><option>全部</option><option>输出文档</option><option>完整讨论</option></select><select v-model="topic" aria-label="筛选文档主题"><option value="全部">全部主题</option><option v-for="chapter in chapters" :key="chapter.slug" :value="chapter.slug">{{ chapter.number }} · {{ topicNames[chapter.slug] }}</option></select></div>
      <p v-if="searching" data-reading-pending role="status">正在检索全部正文…</p><p v-if="searchError && query.trim()" role="alert">{{ searchError }} <button @click="loadSearch">重试检索</button></p>
      <template v-for="group in [{title:'输出文档 · 正文与原稿',items:primary},{title:'完整讨论 · 设计的展开与修订',items:discussions}]" :key="group.title"><section v-if="group.items.length" class="document-group"><h2>{{ group.title }}</h2><div class="document-grid"><RouterLink v-for="doc in group.items" :key="doc.slug" :to="{ path: `/documents/${doc.slug}`, query: route.query }" class="document-card"><div class="card-top"><span>{{ doc.local ? "项目资料" : doc.kind }}</span><span>↗</span></div><h3>{{ doc.title }}</h3><p>{{ doc.description }}</p><span class="document-card-meta">{{ lengthLabel(doc.characters) }} · {{ doc.headings }} 个标题<span v-if="doc.tables"> · {{ doc.tables }} 张表</span></span></RouterLink></div></section></template>
      <p v-if="!filtered.length && !searching && !searchError" class="empty-state">没有找到匹配文档。<RouterLink replace to="/documents">清除筛选</RouterLink></p>
      <aside class="coverage"><strong>收录说明</strong><p>当前完整保存已取得的 {{ contentReport.primaryDocuments }} 份输出文档和 {{ contentReport.totalChats }} 条聊天文字。正文共 {{ contentReport.turns }} 轮、{{ contentReport.messages }} 条消息，页面补录与接口内容合并去重；“字数”按字符计，全文讨论含文档重复引用。此前一条长回复的接口截断已通过原页面补齐。尚未完成全量导出核对，已补入 {{ images.length }} 张原聊天生成图；用户上传的参考截图尚未归档。补录轮次缺少原始时间时明确标注。</p></aside>
    </template>
  </div>
</template>
