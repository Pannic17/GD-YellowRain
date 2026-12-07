<script setup lang="ts">
import { chapters, turnCount, messageCount } from '../content';
import WorldArt from '../components/WorldArt.vue';
</script>
<template>
  <div class="overview">
    <div class="breadcrumb">项目档案 <span>/</span> 总览 <span class="right">ORIGINAL GAME CONCEPT</span></div>
    <section class="hero">
      <div class="hero-copy"><p class="eyebrow"><span class="gold-line"></span> A MAGICAL REALIST JOURNEY</p><h1>Yellow<br><em>Rain<span>.</span></em></h1><p class="hero-tagline">有些故事，<br>变成了世界的一部分。</p><p class="hero-description">雨记得悲伤，蝴蝶记得爱情。<br>你将走过一座座镇子，<br>让那些停下来的事，重新开始。</p><div class="hero-actions"><RouterLink class="button gold" to="/design/world">翻开设计手记 <span>↗</span></RouterLink><RouterLink class="text-link" to="/archive">追溯对话 <span>→</span></RouterLink></div></div>
      <div class="hero-visual"><WorldArt/><div class="art-caption"><span>FIG. 01 — FROM ICE TO YELLOW</span><span>意象插画 / 非实机</span></div></div>
    </section>
    <section class="manifesto"><span class="asterisk">✳</span><p>Everything is Memory.<br><em>Everything is a Metaphor.</em></p><div>旅人。见证者。修复者。<br><small>世界本身就是谜题。</small></div></section>
    <section class="section-top"><div><p class="eyebrow">THE DESIGN COLLECTION</p><h2>从一个念头，到可玩的世界。</h2></div><span class="soft">10 篇主题手记 / 持续演进</span></section>
    <div class="chapter-grid"><RouterLink v-for="item in chapters" :key="item.slug" :to="`/design/${item.slug}`" class="chapter-card" :class="`card-${item.slug}`"><div class="card-top"><span>{{ item.number }} / {{ item.category }}</span><span>↗</span></div><h3>{{ item.title }}</h3><p>{{ item.intro }}</p><span class="card-bottom">{{ item.en }}</span></RouterLink></div>
    <section class="archive-banner"><div><p class="eyebrow">BEHIND EVERY IDEA</p><h2>设计有来处，变化有迹可循。</h2><p>收录 14 条设计聊天的可读取文本，保留早期提案与后续修正。</p><small>接口未提供完整历史导出及原始图像；收录范围在档案页逐项说明。</small></div><div class="archive-numbers"><strong>14<span>条设计讨论</span></strong><strong>{{ turnCount }}<span>个可读取轮次</span></strong><strong>{{ messageCount }}<span>条文本消息</span></strong></div><RouterLink to="/archive" class="button outline">检索对话档案 ↗</RouterLink></section>
    <section class="journey"><span>THE FIRST WONDER</span><p>最初，有人带你去看冰块。<br><em>后来，你主动驶向未知。</em></p><span>THE JOURNEY CONTINUES →</span></section>
  </div>
</template>
