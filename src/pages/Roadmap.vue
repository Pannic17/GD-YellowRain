<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import DOMPurify from 'dompurify';
import { marked } from 'marked';
import plan from '../roadmap-index.json';
import { assetUrl } from '../documents';

const router = useRouter();
const route = useRoute();
const tasks = plan.sections.flatMap(s => s.tasks);
const completed = tasks.filter(t => t.state === 'x');
const next = tasks.find(t => t.state === '~') ?? tasks.find(t => t.state === ' ');
const selected = computed(() => tasks.find(t => t.id === route.query.task));
function render(md: string) {
  const fragment = DOMPurify.sanitize(marked.parse(md, { async: false }), { RETURN_DOM_FRAGMENT: true });
  if (!fragment) return '';
  for (const link of fragment.querySelectorAll('a')) {
    if (link.getAttribute('href')?.startsWith('./documents/')) link.download = '';
  }
  const container = document.createElement('div');
  container.append(fragment);
  return container.innerHTML;
}
const sections = plan.sections.map(s => ({ ...s, html: render(s.body) }));
const intro = render(plan.intro);
function locate(event: Event) {
  const task = (event.target as HTMLSelectElement).value;
  if (task) router.push({ path: '/roadmap', query: { task } });
}
</script>

<template>
  <article class="plan">
    <div class="breadcrumb"><RouterLink to="/">项目总览</RouterLink> / <RouterLink to="/design/production">生产与验收</RouterLink><span class="right">制作计划 · {{ plan.date }}</span></div>
    <header class="chapter-header">
      <p class="eyebrow">蝴蝶镇 / VERTICAL SLICE</p>
      <h1>单关制作路线图</h1>
      <p>按游戏路线图记录，{{ tasks.length }} 项任务中有 {{ completed.length }} 项已完成。{{ completed.length ? '完成依据见相应任务。' : '尚无已标记完成的实机验收项。' }}</p>
      <div class="plan-tools">
        <RouterLink v-if="next" class="button gold" :to="{ query: { task: next.id } }">下一步 · {{ next.id }} {{ next.name }} ↓</RouterLink>
        <select aria-label="按任务编号定位" :value="selected?.id || ''" @change="locate">
          <option value="" disabled>按任务编号定位</option>
          <optgroup v-for="s in sections.filter(s => s.tasks.length)" :key="s.title" :label="s.title">
            <option v-for="t in s.tasks" :key="t.id" :value="t.id">{{ t.id }} · {{ t.name }} · {{ t.status }}</option>
          </optgroup>
        </select>
        <a :href="assetUrl('documents/YellowRain-Vertical-Slice-Roadmap.md')" download>下载路线图 ↓</a>
      </div>
    </header>
    <nav class="plan-index" aria-label="路线图阶段">
      <RouterLink v-for="(s,i) in sections" :key="s.title" :to="{ query: { stage: i + 1 } }">{{ s.title.split(' · ')[0] }}</RouterLink>
    </nav>
    <div class="document-prose markdown" v-html="intro"></div>
    <section v-for="(s,i) in sections" :key="s.title" class="document-prose markdown">
      <h2 :id="`stage-${i+1}`">{{ s.title }}</h2>
      <div v-html="s.html"></div>
    </section>
    <div class="next-note"><RouterLink to="/design/production">← 回到生产专题</RouterLink><RouterLink to="/roadmap">回到路线图开头 ↑</RouterLink></div>
  </article>
</template>
