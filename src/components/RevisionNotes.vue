<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ slug: string }>();
const notes = [
  { pages: ['butterfly', 'butterfly-concept', 'butterfly-town-gdd', 'wedding-blessing', 'wedding-design-notes', 'discussion-6a6833c4'],
    status: '当前采用', text: '教堂是剧情高潮。Grey Veil 是 Grey Wing 在教堂的局部显现，新人在全镇祝福中完成婚礼。',
    source: 'wedding-blessing', section: '最终遭遇', link: '灰色婚纱与婚礼演出' },
  { pages: ['butterfly', 'butterfly-concept', 'butterfly-town-gdd', 'wedding-blessing', 'discussion-6a6833c4'],
    status: '当前采用', text: '庄园承担最终玩法高潮。重建初遇后，黄蝶覆盖并转化 Grey Wing。尾声依然允许恋人离开。',
    source: 'butterfly-concept', section: '庄园关卡', link: '庄园终战与尾声' },
  { pages: ['butterfly', 'wedding-visual', 'wedding-design-notes', 'wedding-blessing', 'art', 'discussion-6a6833c4', 'butterfly-concept'],
    status: '当前采用', text: '六个婚礼符号统一采用带 Maya 元素的六边形。座次只画一把椅子，祝福不出现新人。',
    source: 'discussion-6a6833c4', section: '我希望有六边形', link: '符号修订原话' },
  { pages: ['butterfly', 'art', 'wedding-visual', 'discussion-6a6833c4'],
    status: '历史提案', text: '早期的复杂纹章方案留在视觉设计稿中，现用符号以最后一轮修订为准。',
    source: 'wedding-visual', section: '六个婚礼符号', link: '早期视觉规范' },
  { pages: ['butterfly-town-gdd', 'butterfly', 'wedding-blessing'],
    status: '历史提案', text: '总稿曾以新人说出选择结束仪式，后续分关稿补全了婚礼成功的结局。',
    source: 'butterfly-town-gdd', section: '婚礼关卡', link: '总稿的教堂段落' },
  { pages: ['project-brief', 'project-concept', 'abilities', 'butterfly-core', 'core-interaction', 'discussion-6a6b1112'],
    status: '当前采用', text: '没有黄蝶仍能使用基础 Snap。Bloom 施加软排斥，灰蛾依然可以穿越。', source: 'butterfly-core', section: 'Snap：临时', link: '响指与生态节点' },
  { pages: ['abilities', 'butterfly-core', 'core-interaction', 'discussion-6a6b1112'],
    status: '尚待验证', text: '治疗线、保护线、产能和冷却倍率都需要实机调试。', source: 'butterfly-core', section: '原型参数清单', link: '参数清单' },
  { pages: ['ice', 'discussion-6a6ef95a'], status: '当前采用', text: '冰减缓行动，为玩家争取时间。玩家调整场地内的磁场，改变空间关系。',
    source: 'discussion-6a6ef95a', section: '我不希望磁铁太喧宾夺主', link: '冰与磁场的分工' },
];
const visible = computed(() => notes.filter(n => n.pages.includes(props.slug)));
</script>
<template>
  <section v-if="visible.length" class="revision-notes" aria-label="修订与依据">
    <h2>修订与依据</h2>
    <div v-for="note in visible" :key="note.link">
      <strong :class="{ historical: note.status === '历史提案' }">{{ note.status }}</strong>
      <span>{{ note.text }}</span>
      <RouterLink :to="{ path: '/documents/' + note.source, query: { section: note.section }, state: { readingReturn: true } }">{{ note.link }} ↗</RouterLink>
    </div>
  </section>
</template>
