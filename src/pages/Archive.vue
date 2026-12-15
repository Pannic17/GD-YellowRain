<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useField, useReturnTo } from '../reading';
import { renderMarkdown as render } from '../markdown';
import { chapters, dateLabel, messageCount, turnCount } from '../content';
import type { Conversation } from '../content';
import ImageGallery from '../components/ImageGallery.vue';
import { images, imagesForConversation } from '../images';
const conversations = ref<Conversation[]>([]);
const loading = ref(true);
const error = ref('');
async function loadArchive() {
  const retry = Boolean(error.value);
  loading.value = true;
  error.value = '';
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}archive.json`);
    if (!response.ok) throw new Error(String(response.status));
    const data: Conversation[] = await response.json();
    if (!Array.isArray(data) || !data.length || !data.every(c => typeof c.id === 'string' && typeof c.title === 'string'
      && Array.isArray(c.turns) && c.turns.every(t => typeof t.id === 'string' && Array.isArray(t.messages)
        && t.messages.every(m => typeof m.text === 'string')))) throw new Error('Invalid archive');
    conversations.value = data;
    if (retry && route.query.turn) void router.replace(route.fullPath);
  } catch { error.value = '对话文件暂时无法加载。请重试，或先阅读完整讨论。'; }
  finally { loading.value = false; }
}
onMounted(loadArchive);
const route = useRoute();
const router = useRouter();
const query = useField('q');
const category = useField('category', '全部主题');
const sort = useField('sort', 'oldest');
const role = useField('role', 'all');
const { back, go } = useReturnTo('/archive', ['q', 'category', 'sort']);
const expanded = ref(new Set<string>());
const selected = computed(() => conversations.value.find(item => item.id === route.params.id));
const artwork = computed(() => imagesForConversation(String(route.params.id || '')));
const needle = computed(() => query.value.trim().toLocaleLowerCase());
const includes = (text: string) => text.toLocaleLowerCase().includes(needle.value);
const filtered = computed(() => conversations.value.filter(item => {
  const related = category.value === '全部主题' || chapters.some(c => c.category === category.value && c.sources.includes(item.title));
  const matches = !needle.value || includes(item.title) || item.turns.some(turn => turn.messages.some(m => includes(m.text)));
  return related && matches;
}).sort((a, b) => sort.value === 'oldest' ? a.createdAt - b.createdAt : b.updatedAt - a.updatedAt));
const selectedTurns = computed(() => selected.value?.turns.filter(turn => turn.messages.some(m => (role.value === 'all' || m.role === role.value) && (!needle.value || includes(m.text)))) || []);
watch(() => route.params.id, () => { expanded.value = new Set(); });
watch(() => route.query.turn, id => {
  if (typeof id === 'string') expanded.value.add(id);
}, { immediate: true });
function locate(turn?: string) {
  void router.replace({ path: route.path, query: { ...route.query, turn } });
}
function toggle(id: string) {
  if (expanded.value.has(id)) {
    expanded.value.delete(id);
    if (route.query.turn === id) locate();
  } else {
    expanded.value.add(id);
    locate(id);
  }
}
function preview(text: string) { const pos = needle.value ? text.toLocaleLowerCase().indexOf(needle.value) : 0; return text.slice(Math.max(0, pos - 40), Math.max(0, pos - 40) + 140).replace(/[#*>_`]/g, ''); }
function download() { const blob = new Blob([JSON.stringify(selected.value || conversations.value, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = selected.value ? `YellowRain-${selected.value.id}.json` : 'YellowRain-readable-conversations.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
</script>
<template>
  <div class="archive-page">
    <div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span>对话档案<span class="right">THE SOURCE MATERIAL</span></div>
    <header class="archive-header"><p class="eyebrow">EVERY IDEA HAS A HISTORY</p><h1>{{ selected ? selected.title : '让每个想法，都有来处。' }}</h1><p>{{ selected ? '展开阅读原始发言，区分用户意图与助手提案。历史中的外链、建议和版本表述均保留原语境。' : '从最早的头脑风暴，到能力、关卡与程序框架。在这里找到设计发生变化的那一刻。' }}</p></header>
    <div class="document-actions"><RouterLink to="/documents">优先阅读完整输出文档 →</RouterLink></div><aside class="coverage"><strong>收录范围 / 2026.12.07 整理</strong><p>{{ conversations.length || "…" }} 条设计聊天 · {{ turnCount }} 个收录轮次 · {{ messageCount }} 条文本消息。已合并原聊天页面补录，并将输出文档单独编入完整文档库。尚未完成全量导出核对；已补入 {{ images.length }} 张原聊天生成图，用户上传的参考截图尚未归档，此前一条长回复的接口截断已通过原页面补齐。未取得原始时间的补录轮次单独标注，不推定日期或版本先后。</p></aside>
    <div class="archive-tools"><label class="search-box"><span aria-hidden="true">⌕</span><input v-model="query" type="search" placeholder="搜索意象、能力、关卡，或一句话…" aria-label="搜索聊天全文"></label><select v-if="!selected" v-model="category" aria-label="筛选主题"><option>全部主题</option><option>概念与世界</option><option>玩法与关卡</option><option>开发与生产</option></select><select v-if="!selected" v-model="sort" aria-label="排序"><option value="oldest">按创建时间</option><option value="newest">按最近更新</option></select><select v-else v-model="role" aria-label="筛选发言人"><option value="all">全部发言</option><option value="user">只看用户</option><option value="assistant">只看助手</option></select><button @click="download" class="download-button" :disabled="loading || !!error">导出 JSON ↓</button></div>
    <details v-if="artwork.length" class="document-artwork artwork-panel"><summary>本聊天原始生成图 · {{ artwork.length }} 张（展开查看）</summary><ImageGallery :items="artwork"/></details><div v-if="loading" data-reading-pending class="empty-state" role="status">正在翻开对话档案…</div><div v-else-if="error" class="empty-state" role="alert">{{ error }}<button @click="loadArchive">重试</button> <RouterLink to="/documents?kind=完整讨论">阅读讨论全文</RouterLink></div><template v-else-if="selected"><div class="archive-result-line"><a :href="'#'+back" @click="go">← 所有讨论</a><a :href="selected.url" target="_blank" rel="noopener noreferrer">在 ChatGPT 查看原聊天 ↗</a></div><div class="transcript-controls"><span>{{ selectedTurns.length }} / {{ selected.turns.length }} 个可读取轮次</span><button @click="expanded = new Set(selectedTurns.map(t => t.id))">全部展开</button><button @click="expanded = new Set(); locate()">全部收起</button></div><section v-for="turn in selectedTurns" :key="turn.id" class="turn"><button :id="'chat-'+turn.id" class="turn-toggle" :aria-expanded="expanded.has(turn.id)" :aria-controls="`turn-${turn.id}`" @click="toggle(turn.id)"><span>{{ dateLabel(turn.date) }}</span><strong>{{ turn.messages.find(m => m.role === 'user')?.text.slice(0,100) || '设计回复' }}</strong><span>{{ expanded.has(turn.id) ? '−' : '＋' }}</span></button><div v-if="expanded.has(turn.id)" :id="`turn-${turn.id}`" class="turn-body"><article v-for="message in turn.messages.filter(m => role === 'all' || m.role === role)" :key="message.id" class="message" :class="message.role"><span class="speaker">{{ message.role === 'user' ? '用户 / 原始需求与修正' : '助手 / 历史设计提案' }}</span><div class="markdown" v-html="render(message.text)"></div><p v-if="message.truncated" class="truncation">此回复达到接口字符上限，后半部分未返回。请在原聊天查看。</p></article></div></section><div v-if="!selectedTurns.length" class="empty-state">当前条件下没有匹配轮次。<button @click="router.replace({path:route.path,query:{category:route.query.category, sort:route.query.sort}})">清除筛选</button></div></template>
    <template v-else-if="route.params.id"><div class="empty-state"><h2>未找到这条聊天。</h2><RouterLink to="/archive">返回全部讨论 →</RouterLink></div></template>
    <template v-else><div class="archive-result-line"><span>{{ filtered.length }} 条匹配讨论</span><span>文本可检索 / 早期方案保留</span></div><div class="conversation-list"><RouterLink v-for="(item,index) in filtered" :key="item.id" :to="{path:`/archive/${item.id}`, query:route.query}" class="conversation-card"><span class="conversation-index">{{ String(index+1).padStart(2,'0') }}</span><div><div class="conversation-meta"><span>{{ dateLabel(item.createdAt) }}</span><span>{{ item.turns.length }} 轮可读取</span><span v-if="item.turns.some(t => t.messages.some(m => m.truncated))">含截断回复</span></div><h2>{{ item.title }}</h2><p>{{ preview((needle ? item.turns.flatMap(t => t.messages).find(m => includes(m.text))?.text : item.turns[0]?.messages[0]?.text) || item.title) }}</p></div><span class="conversation-arrow">↗</span></RouterLink></div><div v-if="!filtered.length" class="empty-state"><h2>还没有找到这个词。</h2><p>试试“Bloom”“冰块”“地址”或“Graph”。</p><button @click="router.replace('/archive')">清除筛选</button></div></template>
  </div>
</template>
