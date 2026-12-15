<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { chapters } from './content';
import { documents, contentReport } from './documents';
import { images } from './images';
const route = useRoute();
const open = ref(false);
const menu = ref<HTMLButtonElement>();
const panel = ref<HTMLElement>();
const mobile = window.matchMedia('(max-width: 900px)');
function closeMenu() {
  open.value = false;
  menu.value?.focus({ preventScroll: true });
}
async function toggleMenu() {
  if (open.value) return closeMenu();
  open.value = true;
  await nextTick();
  (panel.value?.querySelector<HTMLElement>('a.current') ?? panel.value?.querySelector<HTMLElement>('a.nav-home'))?.focus();
}
function menuKeys(event: KeyboardEvent) {
  if (!open.value) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
  } else if (event.key === 'Tab') {
    const links = panel.value?.querySelectorAll('a');
    if (!links?.length) return;
    const first = links[0], last = links[links.length - 1];
    if (event.shiftKey && event.target === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && event.target === last) { event.preventDefault(); first.focus(); }
  }
}
function resizeMenu() { open.value = false; }
mobile.addEventListener('change', resizeMenu);
onBeforeUnmount(() => mobile.removeEventListener('change', resizeMenu));
watch(() => route.fullPath, () => { open.value = false; });
const groups = ['概念与世界', '玩法与关卡', '开发与生产'];
function onNavClick(event: MouseEvent) {
  if (open.value && (event.target as HTMLElement).closest('a')) {
    open.value = false;
    document.getElementById('main')?.focus({ preventScroll: true });
  }
}
function focusMain() { const main = document.getElementById('main'); main?.focus(); main?.scrollIntoView(); }
</script>

<template>
  <a class="skip-link" href="#main" @click.prevent="focusMain">跳至内容</a>
  <header class="topbar">
    <RouterLink to="/" class="brand"><span class="brand-mark" aria-hidden="true">✦</span><span>YELLOW RAIN<small>世界记忆档案 / DESIGN JOURNAL</small></span></RouterLink>
    <div class="top-note"><span class="status-dot"></span>一个仍在生长的世界 <span class="edition">VOL. 01 / 2026</span></div>
    <button ref="menu" class="menu-button" @click="toggleMenu" @keydown.esc="closeMenu" :aria-expanded="open" aria-controls="sidebar">{{ open ? '关闭目录 −' : '展开目录 ＋' }}</button>
  </header>
  <aside ref="panel" id="sidebar" class="sidebar" :class="{ open }" @keydown="menuKeys" @click="onNavClick">
    <div class="sidebar-intro"><span class="eyebrow">FIELD NOTES</span><h2>关于世界，<br>和它记得的一切。</h2></div>
    <nav aria-label="设计档案目录">
      <RouterLink to="/" class="nav-home" exact-active-class="current">项目总览 <span>↗</span></RouterLink>
      <RouterLink to="/documents" class="nav-documents" active-class="current">完整文档库 <span class="pill">{{ documents.length }}</span></RouterLink>
      <RouterLink to="/images" class="nav-images" active-class="current">生成图稿 <span class="pill">{{ images.length }}</span></RouterLink>
      <div v-for="group in groups" :key="group" class="nav-group"><h3>{{ group }}</h3><RouterLink v-for="item in chapters.filter(c => c.category === group)" :key="item.slug" :to="`/design/${item.slug}`" active-class="current"><span class="nav-number">{{ item.number }}</span>{{ item.en.split(' / ')[0] === 'THE WORLD & ITS MEMORY' ? '世界与旅程' : ({motifs:'意象图谱', art:'美术与参考', abilities:'能力与生态', butterfly:'蝴蝶镇与显现', ice:'冰块镇', letters:'信件镇', bar:'酒吧长谈', narrative:'叙事与程序框架', production:'生产与验收'} as Record<string,string>)[item.slug] }}<span class="nav-dot">·</span></RouterLink></div>
      <RouterLink to="/archive" class="nav-archive" active-class="current"><span>▤</span> 对话档案 <span class="pill">{{ contentReport.totalChats }}</span></RouterLink>
    </nav>
    <div class="sidebar-bottom"><span class="tiny-star">✳</span><p>一切皆为记忆。<br>一切皆是隐喻。</p><small>原创游戏 · 设计整理<br>收录范围与缺项见对话档案</small></div>
  </aside>
  <main id="main" class="main-shell" tabindex="-1" @click="open = false"><RouterView /></main>
  <footer class="footer"><span>© 2026 Pannic17 · 保留所有权利</span><span>原创内容未经书面授权不得复制、改编或再发布</span><RouterLink to="/license">版权与使用限制 ↗</RouterLink><RouterLink to="/archive">回到来源 ↗</RouterLink></footer>
</template>
