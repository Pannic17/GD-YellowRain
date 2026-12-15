<script setup lang="ts">
import { images } from '../images';
import { assetUrl } from '../documents';

const stops = [
  ['玫瑰园', '指尖的第一只黄蝶', '初始关卡', 'manor-garden', '庄园花园 · 植被参考', 'butterfly-town-gdd', '初始关卡', '总稿开场'],
  ['平房街区', '让四条路重新相交', '街道关卡', 'town-layout-revised', '两岸布局', 'separated-quarter', '核心玩法循环', '街区分关稿'],
  ['教堂', '一场属于新人的婚礼', '婚礼关卡', 'wedding-moth-veil', '灰蛾婚纱', 'wedding-blessing', '三轮仪式结构', '婚礼三轮方案'],
  ['庄园', '从初遇到灰翼转化', '庄园关卡', 'ruined-manor', '庄园外观', 'butterfly-town-gdd', '庄园关卡', '终战阶段表'],
  ['尾声', '没有蝴蝶的房子', '尾声：没有', 'zocalo-square', '广场 · 镇貌参考', 'butterfly-town-gdd', 'Post 收尾', '尾声对照稿'],
].map(([name, story, section, image, caption, source, target, link]) =>
  ({ name, story, section, image: images.find(i => i.id === image)!, caption, source, target, link }));
function read(slug: string, section: string) {
  return { path: '/documents/' + slug, query: { section }, state: { readingReturn: true } };
}
</script>
<template>
  <section class="town-guide">
    <h2>沿着黄蝶，走过五段故事</h2>
    <p>半枯萎玫瑰园是首关候选，选址尚待确认。五段故事呈现整镇规划。<RouterLink to="/roadmap?task=VS-01">核对单关范围 ↗</RouterLink></p>
    <nav aria-label="蝴蝶镇章节">
      <article v-for="(stop,i) in stops" :key="stop.name">
        <a :href="assetUrl(stop.image.file)" target="_blank" rel="noopener noreferrer" :aria-label="stop.caption + '，打开参考图'">
          <img :src="assetUrl(stop.image.file)" :alt="stop.image.title" width="1448" height="1086">
          <small>{{ stop.caption }} ↗</small>
        </a>
        <RouterLink class="stop-name" :to="read('butterfly-concept',stop.section)"><span>0{{ i+1 }}</span> {{ stop.name }}<small>{{ stop.story }} →</small></RouterLink>
        <RouterLink :to="read(stop.source,stop.target)">{{ stop.link }} ↗</RouterLink>
      </article>
    </nav>
  </section>
</template>
