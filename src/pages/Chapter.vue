<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { chapters, sourcesFor } from '../content';
import { relatedDocuments, assetUrl, lengthLabel } from '../documents';
import DocumentBody from '../components/DocumentBody.vue';
import ImageGallery from '../components/ImageGallery.vue';
import { imagesForTopic } from '../images';
const route = useRoute();
const chapter = computed(() => chapters.find(c => c.slug === route.params.slug));
const reading = computed(() => relatedDocuments(String(route.params.slug)));
const artwork = computed(() => imagesForTopic(String(route.params.slug)));
const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
</script>
<template>
  <article v-if="chapter" class="chapter-page full-chapter">
    <div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span>{{ chapter.category }}<span class="right">CHAPTER {{ chapter.number }}</span></div>
    <header class="chapter-header"><p class="eyebrow">{{ chapter.en }}</p><h1>{{ chapter.title }}</h1><p>{{ chapter.intro }}</p><div class="chapter-meta"><span>设计专题 {{ chapter.number }}</span><span>{{ reading.length }} 篇完整正文</span><RouterLink to="/documents">完整文档库 ↗</RouterLink></div></header>
    <blockquote class="chapter-quote"><span>“</span>{{ chapter.quote }}</blockquote>
    <aside class="document-note"><strong>本专题阅读顺序</strong><p>输出文档在前，相关讨论全文在后。保留所有已取得段落、表格、流程与实例；历史提案须结合后续用户修订阅读。</p><p v-if="chapter.slug === 'butterfly' || chapter.slug === 'art'">后续修订：婚礼成功完成，Grey Veil 是 Grey Wing 的教堂局部显现。六符号统一为融入 Maya 元素的六边形；Seating 只用一把椅子，Blessing 不出现新人。</p><p v-if="chapter.slug === 'abilities'">资源细则以核心交互系统文档为准：Snap 保留基础版本，Thread 增长两端资源，Manifest 清空最近有效非空节点，Echo 可以消耗最后的蝴蝶。</p></aside>
    <nav class="topic-reading-list" aria-label="本专题完整文档"><a v-for="doc in reading" :key="doc.slug" :href="`#read-${doc.slug}`" @click.prevent="jump(`read-${doc.slug}`)"><span>{{ doc.kind }}</span><strong>{{ doc.title }}</strong><small>{{ lengthLabel(doc.characters) }} ↓</small></a></nav>
    <details v-if="artwork.length" class="document-artwork artwork-panel"><summary>本专题原始图稿 · {{ artwork.length }} 张（展开查看）</summary><p><RouterLink to="/images">进入完整图稿库 ↗</RouterLink></p><ImageGallery :items="artwork"/></details>
    <section v-for="doc in reading" :key="doc.slug" :id="`read-${doc.slug}`" class="chapter-document"><header><p class="eyebrow">{{ doc.kind }}</p><h2>{{ doc.title }}</h2><p>{{ doc.description }}</p></header><p v-if="doc.note" class="document-note">{{ doc.note }}</p><div class="document-actions"><RouterLink :to="`/documents/${doc.slug}`">单独阅读 / 关键词高亮 ↗</RouterLink><a :href="assetUrl(doc.file)" download>下载完整正文 ↓</a><a v-if="doc.download" :href="assetUrl(doc.download)" download>原始 Word ↓</a></div><DocumentBody :file="doc.file" :prefix="`topic-${doc.slug}`"/></section>
    <section class="sources"><p class="eyebrow">TRACE THE IDEA</p><h2>原始讨论与用户修订</h2><RouterLink v-for="source in sourcesFor(chapter)" :key="source.id" :to="`/archive/${source.id}`"><span>↳ {{ source.title }}</span><span>阅读档案 ↗</span></RouterLink></section>
    <div class="next-note"><RouterLink to="/">← 返回总览</RouterLink><RouterLink :to="`/design/${chapters[(chapters.indexOf(chapter) + 1) % chapters.length].slug}`">下一专题 →</RouterLink></div>
  </article>
  <div v-else class="empty-state"><h1>未找到此专题。</h1><RouterLink to="/">回到总览 →</RouterLink></div>
</template>
