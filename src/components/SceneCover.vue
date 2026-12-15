<script setup lang="ts">
import { computed, ref } from 'vue';
import { assetUrl } from '../documents';
import { images } from '../images';
import Icon from './Icon.vue';

function original(id: string) { return images.find(i => i.id === id)!.file; }
const scenes = [
  { name: '蝴蝶镇 · 中央广场', credit: '网页概念插画', file: 'illustrations/butterfly-town.webp',
    alt: '夕阳照亮广场的双塔教堂，黄蝶飞过林荫下的石拱门', link: '/design/butterfly', action: '探索蝴蝶镇',
    note: '广场和教堂坐落在河的同一岸，火车站、邮局和庄园在另一岸。跟随黄蝶，读完小镇里五段关于遗忘和修复的故事。' },
  { name: '庄园 · 花园', credit: '建筑参考图', file: original('manor-garden'),
    alt: '庄园花园里，弯曲的小径和喷泉勾出蝴蝶的轮廓', link: '/design/abilities', action: '试用能力演示',
    note: '当黄蝶落在指尖，你可以选择恢复花园里的节点，也可以把蝴蝶留给下一次干预。到能力演示中，试试不同选择如何改变周围的生态。' },
  { name: '蝴蝶镇 · 教堂', credit: '建筑参考图', file: original('town-church'),
    alt: '暖阳照在古老教堂的石阶和钟楼上', link: '/documents/wedding-blessing', action: '阅读婚礼设计',
    note: '灰翼在教堂显现为灰纱（Grey Veil）。婚礼最终顺利举行，旅程还将继续，直到庄园里的最后一次相遇。' }
];
const current = ref(0);
const scene = computed(() => scenes[current.value]);
const viewer = ref<HTMLDialogElement>();
const pending = ref<number>();
const failed = ref(false);
async function select(index: number) {
  failed.value = false;
  pending.value = index;
  const img = new Image();
  img.src = assetUrl(scenes[index].file);
  try {
    await img.decode();
    if (pending.value === index) current.value = index;
  } catch {
    if (pending.value === index) failed.value = true;
  } finally {
    if (pending.value === index) pending.value = undefined;
  }
}
function change(step: number) {
  void select(((pending.value ?? current.value) + step + scenes.length) % scenes.length);
}
let start: [number, number] | undefined;
function touchStart(e: TouchEvent) {
  start = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : undefined;
}
function touchEnd(e: TouchEvent) {
  if (!start || e.touches.length) return;
  const dx = e.changedTouches[0].clientX - start[0];
  const dy = e.changedTouches[0].clientY - start[1];
  start = undefined;
  if (Math.abs(dx) > Math.max(56, Math.abs(dy) * 1.5)) change(dx < 0 ? 1 : -1);
}
</script>

<template>
  <section class="cover town-plate" aria-label="小镇风景" aria-roledescription="轮播图"
    @keydown.left.prevent="change(-1)" @keydown.right.prevent="change(1)" @touchstart.passive="touchStart" @touchend.passive="touchEnd">
    <div class="scene-paint" :class="{reference: current !== 0}">
      <img :key="scene.file" :src="assetUrl(scene.file)" :alt="scene.alt" fetchpriority="high">
    </div>
    <div class="cover-frame">
      <span class="scene-feedback" role="status" v-if="failed || pending !== undefined">{{ failed ? '图片未能载入，请重新选择风景' : '正在载入风景…' }}</span>
      <div class="cover-copy">
        <div class="cover-label"><span class="flourish" aria-hidden="true"></span>原创游戏设计档案</div>
        <h1>Yellow <em>Rain</em></h1>
        <p class="cover-intro">跟随黄蝶，走进拉美魔幻现实主义的粘土世界。<br>在第一人称探索与解谜中，找回小镇遗忘的记忆。</p>
        <div class="hero-actions">
          <RouterLink to="/documents"><Icon name="book"/>完整文档库</RouterLink>
          <RouterLink to="/design/production">制作与验收<Icon name="arrow"/></RouterLink>
        </div>
      </div>
      <div class="scene-tools">
        <div class="scene-nav">
          <button aria-label="上一幅风景" @click="change(-1)"><Icon name="back"/></button>
          <button aria-label="下一幅风景" @click="change(1)"><Icon name="arrow"/></button>
          <span class="scene-count">0{{ current + 1 }}</span>
          <div class="scene-steps">
            <button v-for="(item,i) in scenes" :key="item.file" :aria-label="'切换到' + item.name" :aria-pressed="current === i" @click="select(i)"></button>
          </div>
          <span class="scene-total">0{{ scenes.length }}</span>
        </div>
        <button class="scene-caption" aria-haspopup="dialog" @click="viewer?.showModal()">
          <Icon name="pin"/><span aria-live="polite">{{ scene.name }}</span><small>{{ scene.credit }}</small><Icon name="expand"/>
        </button>
      </div>
    </div>
    <dialog class="scene-dialog" ref="viewer" aria-labelledby="scene-title" @click.self="viewer?.close()">
      <div>
        <button class="scene-close" autofocus aria-label="关闭风景预览" @click="viewer?.close()"><Icon name="close"/></button>
        <img :key="scene.file" :src="assetUrl(scene.file)" :alt="scene.alt">
        <div class="scene-detail" aria-live="polite">
          <span v-if="failed" role="alert">图片未能载入，请重新切换。</span>
          <h2 id="scene-title">{{ scene.name }}</h2><small>{{ scene.credit }} · 非游戏实机</small>
          <p>{{ scene.note }}</p>
          <RouterLink :to="scene.link" @click="viewer?.close()">{{ scene.action }} <Icon name="arrow"/></RouterLink>
          <div class="scene-nav">
            <button aria-label="预览上一幅" @click="change(-1)"><Icon name="back"/></button>
            <button aria-label="预览下一幅" @click="change(1)"><Icon name="arrow"/></button>
          </div>
        </div>
      </div>
    </dialog>
  </section>
</template>
