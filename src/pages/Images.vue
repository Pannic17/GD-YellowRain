<script setup lang="ts">
import { computed } from 'vue';
import { useField } from '../reading';
import { images } from '../images';
import { assetUrl } from '../documents';
import ImageGallery from '../components/ImageGallery.vue';
const query = useField('q'); const category = useField('category', '全部'); const status = useField('status', '全部');
const filtered = computed(() => images.filter(image => (category.value === '全部' || category.value === image.category) && (status.value === '全部' || status.value === image.status) && `${image.title} ${image.caption}`.toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase())));
</script>
<template>
  <div class="images-page"><div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span>生成图稿<span class="right">THE VISUAL ARCHIVE</span></div><header class="archive-header"><p class="eyebrow">A WORLD, TAKING SHAPE</p><h1>让文字中的世界，成为可见的图景。</h1><p>从原聊天找回的 {{ images.length }} 张生成图：城市布局、广场、教堂、火车站、庄园与花园，以及灰蛾婚纱和最新版婚礼符号。保留原始 PNG，可放大阅读并下载。</p></header>
    <aside class="document-note"><strong>当前保留的图稿</strong><p>城市布局与婚礼符号仅保留最后一版：河流两岸布局、六边形与 Maya 元素符号。广场和教堂位于同一岸的陆地，火车站、邮局和庄园在对岸。这里展示原聊天概念参考，网页插画和交互示意另行标注。当前未收录实机截图。</p></aside>
    <div class="archive-tools"><label class="search-box"><span aria-hidden="true">⌕</span><input v-model="query" type="search" aria-label="搜索生成图稿" placeholder="搜索建筑、婚纱、Maya、符号…"></label><select v-model="category" aria-label="筛选图片主题"><option>全部</option><option>城镇与建筑</option><option>婚礼与符号</option></select><select v-model="status" aria-label="筛选图稿版本"><option>全部</option><option>后续修订</option><option>参考稿</option></select></div>
    <p class="image-results" role="status">{{ filtered.length }} / {{ images.length }} 张图稿 · 点击图片放大</p><ImageGallery :items="filtered" show-related/><p v-if="!filtered.length" class="empty-state">没有找到匹配图稿。<RouterLink replace to="/images">清除筛选</RouterLink></p>
    <aside class="coverage"><strong>图稿来源与保存</strong><p>2026-12-07 从两条原聊天的图片查看器下载，当前保留六张城镇建筑图、两张婚礼与符号图；布局与符号仅保留最后一版，共用图稿仅保存一份。{{ images.length }} 张原始 PNG 未重绘、未裁切；保存尺寸、SHA-256 与来源记录，可下载<a :href="assetUrl('images/manifest.json')" download>图稿来源清单 ↓</a>。图中生成文字或局部细节应结合设计文档阅读。</p></aside>
  </div>
</template>
