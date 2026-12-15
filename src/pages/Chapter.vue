<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import ReadingFinder from '../components/ReadingFinder.vue';
import { readingPoint, useField } from '../reading';
import TopicArt, { featured } from '../components/TopicArt.vue';
import TownGuide from '../components/TownGuide.vue';
import ResourceDemo from '../components/ResourceDemo.vue';
import RevisionNotes from '../components/RevisionNotes.vue';
import plan from '../roadmap-index.json';
import { chapters, sourcesFor } from '../content';
import { relatedDocuments, lengthLabel } from '../documents';
import DocumentLinks from '../components/DocumentLinks.vue';
import DocumentBody from '../components/DocumentBody.vue';
import ImageGallery from '../components/ImageGallery.vue';
import { imagesForTopic } from '../images';
const route = useRoute();
const chapter = computed(() => chapters.find(c => c.slug === route.params.slug));
const reading = computed(() => relatedDocuments(String(route.params.slug)));
const artwork = computed(() => imagesForTopic(String(route.params.slug)));
const query = useField('q');
</script>
<template>
  <article v-if="chapter" class="chapter-page full-chapter">
    <div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span>{{ chapter.category }}<span class="right">CHAPTER {{ chapter.number }}</span></div>
    <header class="chapter-header" :class="{ illustrated: featured.includes(chapter.slug) || chapter.slug === 'bar' }"><figure v-if="featured.includes(chapter.slug) || chapter.slug === 'bar'"><TopicArt :slug="chapter.slug"/><figcaption>网页概念插画 · 非实机</figcaption></figure><p class="eyebrow">{{ chapter.en }}</p><h1>{{ chapter.title }}</h1><p>{{ chapter.intro }}</p><div class="chapter-meta"><span>设计专题 {{ chapter.number }}</span><span>{{ reading.length }} 篇完整正文</span><RouterLink to="/documents">完整文档库 ↗</RouterLink></div></header>
    <section v-if="chapter.slug === 'production'" class="production-lead">
      <div><p class="eyebrow">首关候选 · {{ plan.date }}</p><h2>{{ plan.recommendation }}</h2>
        <p>先验证玩家能否在一个关卡里读懂黄蝶与灰蛾的关系，再决定整镇的制作范围。选址尚待确认。</p>
      </div>
      <div><RouterLink class="button gold" to="/roadmap">阅读制作路线图 →</RouterLink>
        <RouterLink to="/documents/slice-goals">查看阶段目标原文 ↗</RouterLink></div>
    </section>
    <TownGuide v-else-if="chapter.slug === 'butterfly'"/>
    <ResourceDemo v-else-if="chapter.slug === 'abilities'"/>
    <blockquote v-else class="chapter-quote"><span>“</span>{{ chapter.quote }}</blockquote>
    <RevisionNotes :slug="chapter.slug"/>
    <aside class="document-note"><strong>本专题阅读顺序</strong><p>输出文档在前，相关讨论全文在后。保留所有已取得段落、表格、流程与实例。历史提案请结合后续修订阅读。</p></aside>
    <ReadingFinder label="搜索专题全部正文"/>
    <nav class="topic-reading-list" aria-label="本专题完整文档"><RouterLink replace v-for="doc in reading" :key="doc.slug" :to="readingPoint(route.query, 'read-'+doc.slug)"><span>{{ doc.kind }}</span><strong>{{ doc.title }}</strong><small>{{ lengthLabel(doc.characters) }} ↓</small></RouterLink></nav>
    <details v-if="artwork.length" class="document-artwork artwork-panel"><summary>本专题原始图稿 · {{ artwork.length }} 张（展开查看）</summary><p><RouterLink to="/images">进入完整图稿库 ↗</RouterLink></p><ImageGallery :items="artwork"/></details>
    <section v-for="doc in reading" :key="doc.slug" :id="`read-${doc.slug}`" class="chapter-document"><header><p class="eyebrow">{{ doc.kind }}</p><h2>{{ doc.title }}</h2><p>{{ doc.description }}</p></header><DocumentLinks :doc="doc" topic/><DocumentBody :search="query" :file="doc.file" :prefix="`topic-${doc.slug}`"/></section>
    <section class="sources"><p class="eyebrow">TRACE THE IDEA</p><h2>原始讨论与用户修订</h2><RouterLink v-for="source in sourcesFor(chapter)" :key="source.id" :to="`/archive/${source.id}`"><span>↳ {{ source.title }}</span><span>阅读档案 ↗</span></RouterLink></section>
    <div class="next-note"><RouterLink to="/">← 返回总览</RouterLink><RouterLink :to="`/design/${chapters[(chapters.indexOf(chapter) + 1) % chapters.length].slug}`">下一专题 →</RouterLink></div>
  </article>
  <div v-else class="empty-state"><h1>未找到此专题。</h1><RouterLink to="/">回到总览 →</RouterLink></div>
</template>
