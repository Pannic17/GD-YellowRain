<script setup lang="ts">
import { computed } from 'vue';
import { assetUrl, documents, type DesignDocument } from '../documents';

const props = defineProps<{ doc: DesignDocument; topic?: boolean }>();
const related = computed(() => (props.doc.related ?? []).map(slug => documents.find(d => d.slug === slug)!));
</script>

<template>
  <aside v-if="doc.note || doc.local || related.length" class="document-note">
    <strong v-if="doc.local">项目资料 · {{ doc.local.path }}<template v-if="doc.local.entry"> → {{ doc.local.entry }}</template></strong>
    <p v-if="doc.note">{{ doc.note }}</p>
    <nav v-if="related.length" class="related-editions" aria-label="版本与相关原文">
      <span>对照阅读</span>
      <RouterLink v-for="other in related" :key="other.slug" :to="{ path: `/documents/${other.slug}`, state: { readingReturn: true } }">{{ other.title }} ↗</RouterLink>
    </nav>
  </aside>
  <div class="document-actions">
    <RouterLink v-if="topic" :to="`/documents/${doc.slug}`">单独阅读 / 关键词高亮 ↗</RouterLink>
    <a :href="assetUrl(doc.file)" :download="doc.local?.entry || doc.local?.path.split('/').pop() || ''">下载 Markdown ↓</a>
    <a v-if="doc.download" :href="assetUrl(doc.download)" :download="doc.local?.path.split('/').pop() || ''">
      {{ doc.local?.entry ? '下载原始 ZIP（含插图）' : '下载原始 Word' }} ↓
    </a>
    <RouterLink v-if="doc.slug === 'slice-goals'" to="/roadmap">阅读制作路线图 ↗</RouterLink>
    <a v-if="doc.slug === 'slice-goals'" :href="assetUrl('documents/YellowRain-Vertical-Slice-Roadmap.md')" download>下载游戏路线图 ↓</a>
    <RouterLink v-if="!topic && doc.sourceId" :to="`/archive/${doc.sourceId}`">相关聊天档案 ↗</RouterLink>
    <a v-if="!topic && doc.sourceUrl" :href="doc.sourceUrl" target="_blank" rel="noopener noreferrer">原聊天 ↗</a>
  </div>
</template>
