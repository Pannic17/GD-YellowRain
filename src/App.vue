<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { chapterNames, chapters } from './content';
import { documents, contentReport, assetUrl } from './documents';
import { images } from './images';
import Icon from './components/Icon.vue';
import QuickSearch from './components/QuickSearch.vue';

const route = useRoute();
const topics = ref(false);
const focused = ref(false);
const large = ref(false);
watch(() => route.path, () => { focused.value = false; });
const dropdown = ref<HTMLElement>();
const trigger = ref<HTMLButtonElement>();
function dismiss(event: Event) {
  if (!dropdown.value?.contains(event.target as Node)) topics.value = false;
}
function escapeTopics() {
  topics.value = false;
  trigger.value?.focus();
}
document.addEventListener('pointerdown', dismiss);
document.addEventListener('focusin', dismiss);
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', dismiss);
  document.removeEventListener('focusin', dismiss);
});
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
function resizeMenu() { open.value = false; topics.value = false; }
mobile.addEventListener('change', resizeMenu);
onBeforeUnmount(() => mobile.removeEventListener('change', resizeMenu));
watch(() => route.fullPath, resizeMenu);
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
    <RouterLink to="/" class="brand"><img :src="assetUrl('illustrations/mark.svg')" width="45" height="36" alt="">Yellow Rain</RouterLink>
    <nav class="top-links" aria-label="主导航">
      <RouterLink to="/" exact-active-class="selected">项目总览</RouterLink>
      <div ref="dropdown" class="topic-trigger" @keydown.esc="escapeTopics">
        <button ref="trigger" :aria-expanded="topics" :class="{selected: route.path.startsWith('/design/')}" @click="topics = !topics">设计专题 <Icon name="down"/></button>
        <div v-if="topics" class="topic-menu" @click="topics = false">
          <div v-for="group in groups" :key="group">
            <strong>{{ group }}</strong>
            <RouterLink v-for="c in chapters.filter(c => c.category === group)" :key="c.slug" :to="'/design/' + c.slug">{{ chapterNames[c.slug] }}</RouterLink>
          </div>
        </div>
      </div>
      <RouterLink to="/documents" active-class="selected">文档库</RouterLink>
      <RouterLink to="/images" active-class="selected">图稿库</RouterLink>
      <RouterLink to="/archive" active-class="selected">对话档案</RouterLink>
    </nav>
    <div class="header-tools">
      <div class="reader-tools" v-if="route.params.slug || route.path === '/roadmap'">
        <button :aria-pressed="large" aria-label="放大正文" title="放大正文" @click="large = !large">A<span>+</span></button>
        <button :aria-pressed="focused" aria-label="专注阅读" :title="focused ? '恢复侧栏' : '专注阅读'" @click="focused = !focused"><Icon name="expand"/></button>
      </div>
      <QuickSearch/>
    </div>
    <button ref="menu" class="menu-button" @click="toggleMenu" @keydown.esc="closeMenu" :aria-expanded="open" aria-controls="sidebar" :aria-label="open ? '关闭目录' : '展开目录'"><Icon :name="open ? 'close' : 'menu'"/></button>
    <div v-if="route.params.slug || route.params.id || route.path === '/roadmap'" class="reading-meter" aria-hidden="true"></div>
  </header>
  <aside ref="panel" id="sidebar" class="sidebar" :class="{ open, 'home-nav': route.path === '/' || focused }" @keydown="menuKeys" @click="onNavClick">
    <div class="sidebar-intro"><span class="eyebrow">FIELD NOTES</span><h2>关于世界，<br>和它记得的一切。</h2></div>
    <nav aria-label="设计档案目录">
      <RouterLink to="/" class="nav-home" exact-active-class="current">项目总览 <span>↗</span></RouterLink>
      <RouterLink to="/documents" class="nav-documents" active-class="current">完整文档库 <span class="pill">{{ documents.length }}</span></RouterLink>
      <RouterLink to="/images" class="nav-images" active-class="current">生成图稿 <span class="pill">{{ images.length }}</span></RouterLink>
      <div v-for="group in groups" :key="group" class="nav-group"><h3>{{ group }}</h3><RouterLink v-for="item in chapters.filter(c => c.category === group)" :key="item.slug" :to="`/design/${item.slug}`" active-class="current"><span class="nav-number">{{ item.number }}</span>{{ chapterNames[item.slug] }}<span class="nav-dot">·</span></RouterLink></div>
      <RouterLink to="/archive" class="nav-archive" active-class="current"><span>▤</span> 对话档案 <span class="pill">{{ contentReport.totalChats }}</span></RouterLink>
    </nav>
    <div class="sidebar-bottom"><span class="tiny-star">✳</span><p>一切皆为记忆。<br>一切皆是隐喻。</p><small>原创游戏 · 设计整理<br>收录范围与缺项见对话档案</small></div>
  </aside>
  <main id="main" class="main-shell" :class="{front: route.path === '/', focused, 'large-print': large}" tabindex="-1" @click="open = false"><RouterView /></main>
  <footer class="footer"><span>© 2026 Pannic17 · 保留所有权利</span><span>原创内容未经书面授权不得复制、改编或再发布</span><RouterLink to="/license">版权与使用限制 ↗</RouterLink><RouterLink to="/archive">回到来源 ↗</RouterLink></footer>
</template>
