<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { chapters, sourcesFor } from '../content';
const route = useRoute();
const scrollToSection = (index: number) => document.getElementById(`section-${index}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
const scrollToSources = () => document.getElementById('sources')?.scrollIntoView();
const chapter = computed(() => chapters.find(c => c.slug === route.params.slug));
const count = ref(32);
const feedback = ref('选择一次投入，观察生态余量如何变化。');
watch(() => route.params.slug, () => { count.value = 32; feedback.value = '选择一次投入，观察生态余量如何变化。'; });
function act(action: string) {
  if (action === 'thread') { count.value = Math.min(60, count.value + 8); feedback.value = 'Thread：示意一次连接后的缓慢增长，+8。'; }
  if (action === 'snap') { const used = Math.max(0, Math.min(6, count.value - 12)); count.value -= used; feedback.value = used ? `Snap：消耗盈余 ${used}，获得冷却加速。` : 'Snap：达到保护阈值，不消耗该节点，不获得资源加速；基础版本细节待统一。'; }
  if (action === 'echo') { const used = Math.min(3, count.value); count.value -= used; feedback.value = used ? `Echo：为读取信息消耗 ${used}，不受 Snap 保护阈值约束。` : '节点已空，没有资源可读取。调查需另设防软锁路径。'; }
  if (action === 'manifest') { const used = count.value; count.value = 0; feedback.value = used ? `Manifest：最近且有效的节点被一次性投入，消耗 ${used}。` : '节点已空，不能再次投入。'; }
}
</script>
<template>
  <article v-if="chapter" class="chapter-page">
    <div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span>{{ chapter.category }}<span class="right">NOTE {{ chapter.number }}</span></div>
    <header class="chapter-header"><p class="eyebrow">{{ chapter.en }}</p><h1>{{ chapter.title }}</h1><p>{{ chapter.intro }}</p><div class="chapter-meta"><span>主题手记 {{ chapter.number }}</span><span>根据历史讨论整理</span><a href="#sources" @click.prevent="scrollToSources">{{ sourcesFor(chapter).length }} 条来源 ↙</a></div></header>
    <blockquote class="chapter-quote"><span>“</span>{{ chapter.quote }}</blockquote>
    <div class="article-layout"><div class="article-body"><section v-for="(section, index) in chapter.sections" :key="section.title" :id="`section-${index}`" class="article-section"><div class="article-kicker"><span>{{ String(index + 1).padStart(2, '0') }}</span><span v-if="section.label" class="state-label">{{ section.label }}</span></div><h2>{{ section.title }}</h2><p>{{ section.text }}</p></section></div><nav class="article-toc" aria-label="本篇目录"><p class="eyebrow">IN THIS NOTE</p><a v-for="(section, index) in chapter.sections" :key="section.title" :href="`#section-${index}`" @click.prevent="scrollToSection(index)">{{ section.title.split(' / ')[0] }}</a></nav></div>
    <section v-if="chapter.slug === 'abilities'" class="ecosystem-demo"><div><p class="eyebrow">A SMALL THOUGHT EXPERIMENT</p><h2>一簇蝴蝶，几种选择。</h2><p>概念演示。容量 60、保护阈值 12、治疗阈值 20 为网页示意参数，均非游戏定案数值。增长以点击代替时间；不模拟 Boids、距离和实战。</p></div><div class="demo-panel"><div class="demo-count"><strong>{{ count }}</strong><span>/ 60 只蝴蝶</span><small>{{ count >= 20 ? '达到示意治疗阈值' : '低于示意治疗阈值' }}</small></div><label for="population">节点蝴蝶数量</label><input id="population" type="range" min="0" max="60" v-model.number="count"><div class="demo-actions"><button @click="act('thread')">Thread +</button><button @click="act('snap')">Snap</button><button @click="act('echo')">Echo</button><button @click="act('manifest')">Manifest</button></div><p class="demo-feedback" role="status">{{ feedback }}</p></div></section>
    <section class="pending-box"><p class="eyebrow">OPEN QUESTIONS</p><h2>保留未定的部分。</h2><ul><li v-for="note in chapter.pending" :key="note">{{ note }}</li></ul></section>
    <section id="sources" class="sources"><p class="eyebrow">TRACE THE IDEA</p><h2>回到原始讨论</h2><RouterLink v-for="source in sourcesFor(chapter)" :key="source.id" :to="`/archive/${source.id}`"><span>↳ {{ source.title }}</span><span>阅读档案 ↗</span></RouterLink></section>
    <div class="next-note"><RouterLink to="/">← 返回总览</RouterLink><RouterLink :to="`/design/${chapters[(chapters.indexOf(chapter) + 1) % chapters.length].slug}`">下一篇设计手记 →</RouterLink></div>
  </article>
  <div v-else class="empty-state"><h1>这篇手记还没有写下。</h1><RouterLink to="/">回到总览 →</RouterLink></div>
</template>
