<script setup lang="ts">
import { chapters, turnCount, messageCount } from '../content';
import plan from '../roadmap-index.json';
import ImageGallery from '../components/ImageGallery.vue';
import { images } from '../images';
import { contentReport, documents, lengthLabel, assetUrl } from '../documents';
const square = images.find(image => image.id === 'zocalo-square')!;
</script>
<template>
  <div class="overview">
    <div class="breadcrumb">项目档案 <span>/</span> 总览 <span class="right">ORIGINAL GAME CONCEPT</span></div>
    <section class="hero">
      <div class="hero-copy"><p class="eyebrow"><span class="gold-line"></span> A MAGICAL REALIST JOURNEY</p><h1>Yellow<br><em>Rain<span>.</span></em></h1><p class="hero-tagline">有些故事，<br>变成了世界的一部分。</p><p class="hero-description">在粘土质感的小镇里，以第一人称探索解谜，跟随黄蝶走进拉美魔幻现实主义的世界。</p>
        <div class="hero-actions"><RouterLink class="button gold" to="/documents">完整文档库 <span>↗</span></RouterLink><RouterLink class="text-link" to="/design/production">制作与验收 <span>→</span></RouterLink></div>
      </div>
      <figure class="hero-visual town-plate">
        <a :href="assetUrl(square.file)" target="_blank" rel="noopener noreferrer" aria-label="查看蝴蝶镇广场原图"><img :src="assetUrl(square.file)" :alt="square.title" :width="square.width" :height="square.height" fetchpriority="high"></a>
        <figcaption><span>01　蝴蝶镇 · 中央广场</span><span>建筑参考图，非实机 ↗</span></figcaption>
      </figure>
    </section>
    <RouterLink class="current-plan" to="/design/production"><span>首关候选</span><strong>{{ plan.recommendation }}</strong><span>查看制作计划 →</span></RouterLink>
    <section class="manifesto"><span class="asterisk">✳</span><p>Everything is Memory.<br><em>Everything is a Metaphor.</em></p><div>旅人。见证者。修复者。<br><small>世界本身就是谜题。</small></div></section>
    <section class="home-artwork"><div class="section-top"><div><p class="eyebrow">FROM THE ORIGINAL CONVERSATIONS</p><h2>一个世界，逐渐显影。</h2></div><RouterLink to="/images">{{ images.length }} 张原始生成图 ↗</RouterLink></div><ImageGallery :items="images.filter(image => ['town-layout-revised','wedding-moth-veil','wedding-symbols-hexagon'].includes(image.id))"/></section>
    <section class="document-feature"><div><p class="eyebrow">THE COMPLETE DESIGN DOCUMENTS</p><h2>设计的细节，都在这里。</h2><p>{{ contentReport.primaryDocuments }} 份输出文档，{{ contentReport.totalChats }} 篇讨论全文，共 {{ contentReport.characters.toLocaleString("zh-CN") }} 个字符。统计包括版本间的重复段落和讨论引用，未对内容去重。</p><RouterLink class="button gold" to="/documents">阅读完整文档库 ↗</RouterLink></div><div class="featured-documents"><RouterLink v-for="doc in documents.filter(d => d.kind === '输出文档')" :key="doc.slug" :to="`/documents/${doc.slug}`"><strong>{{ doc.title }}</strong><span>{{ lengthLabel(doc.characters) }} ↗</span></RouterLink></div></section>
    <section class="section-top"><div><p class="eyebrow">THE DESIGN COLLECTION</p><h2>从一个念头，到可玩的世界。</h2></div><span class="soft">{{ chapters.length }} 个设计专题 / 正文完整展开</span></section>
    <div class="chapter-grid"><RouterLink v-for="item in chapters" :key="item.slug" :to="`/design/${item.slug}`" class="chapter-card" :class="`card-${item.slug}`"><div class="card-top"><span>{{ item.number }} / {{ item.category }}</span><span>↗</span></div><h3>{{ item.title }}</h3><p>{{ item.intro }}</p><span class="card-bottom">{{ item.en }}</span></RouterLink></div>
    <section class="archive-banner"><div><p class="eyebrow">BEHIND EVERY IDEA</p><h2>设计有来处，变化有迹可循。</h2><p>收录 {{ contentReport.totalChats }} 条设计聊天的可读取文本，保留早期提案与后续修正。</p><small>输出文档优先阅读；档案保留用户与助手发言及来源。</small></div><div class="archive-numbers"><strong>{{ contentReport.totalChats }}<span>条设计讨论</span></strong><strong>{{ turnCount }}<span>个收录轮次</span></strong><strong>{{ messageCount }}<span>条文本消息</span></strong></div><RouterLink to="/archive" class="button outline">检索对话档案 ↗</RouterLink></section>
    <section class="journey"><span>THE FIRST WONDER</span><p>最初，有人带你去看冰块。<br><em>后来，你主动驶向未知。</em></p><span>THE JOURNEY CONTINUES →</span></section>
  </div>
</template>
