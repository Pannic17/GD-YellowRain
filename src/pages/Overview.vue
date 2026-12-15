<script setup lang="ts">
import { computed, ref } from 'vue';
import { chapters, chapterNames, turnCount, messageCount } from '../content';
import plan from '../roadmap-index.json';
import ImageGallery from '../components/ImageGallery.vue';
import SceneCover from '../components/SceneCover.vue';
import Icon from '../components/Icon.vue';
import { images } from '../images';
import TopicArt, { featured } from '../components/TopicArt.vue';
import { useField } from '../reading';
import { contentReport, documents, lengthLabel } from '../documents';

const filters = ['精选', '概念与世界', '玩法与关卡', '开发与生产', '全部'];
const group = useField('group', filters[0]);
const filter = computed(() => filters.includes(group.value) ? group.value : filters[0]);
const visible = computed(() => filter.value === '精选'
  ? featured.map(slug => chapters.find(c => c.slug === slug)!)
  : chapters.filter(c => filter.value === '全部' || c.category === filter.value));
const expanded = ref(false);
const outputs = documents.filter(d => d.kind === '输出文档');
</script>
<template>
  <div class="overview">
    <SceneCover/>
    <div class="journal">
      <section class="explore" aria-labelledby="explore-title">
        <div class="chapter-heading">
          <h2 id="explore-title">设计专题<span class="flourish" aria-hidden="true"></span></h2>
          <div class="chapter-filter" role="group" aria-label="筛选设计专题">
            <button v-for="item in filters" :key="item" :aria-pressed="item === filter" @click="group = item">
              {{ item }}<span v-if="item === '全部'"> {{ chapters.length }}</span>
            </button>
          </div>
        </div>
        <div class="illustrated-grid">
          <RouterLink class="illustrated-topic" v-for="item in visible" :key="item.slug" :to="'/design/' + item.slug">
            <TopicArt :slug="item.slug"/>
            <div class="topic-name"><span>{{ item.number }}</span><h3>{{ chapterNames[item.slug] }}</h3><Icon name="external"/></div>
            <p>{{ item.intro }}</p>
          </RouterLink>
        </div>
        <p class="illustration-note">专题封面为网页插画与项目参考图，非游戏实机。</p>
      </section>
      <RouterLink class="plan-ribbon" to="/roadmap?task=VS-01">
        <Icon name="compass"/><span>首关候选</span><strong>{{ plan.recommendation }}</strong><span>查看制作路线图 <Icon name="arrow"/></span>
      </RouterLink>
      <section class="document-feature">
        <div>
          <h2>完整文档库</h2>
          <p>{{ contentReport.primaryDocuments }} 份输出文档，{{ contentReport.totalChats }} 篇讨论全文。已收录 {{ contentReport.characters.toLocaleString("zh-CN") }} 个字符，包含不同版本和引用中的重复段落。</p>
          <RouterLink class="button gold" to="/documents">检索全部正文 <Icon name="arrow"/></RouterLink>
        </div>
        <div class="featured-documents">
          <RouterLink v-for="doc in expanded ? outputs : outputs.slice(0,4)" :key="doc.slug" :to="'/documents/' + doc.slug">
            <strong>{{ doc.title }}</strong><span>{{ lengthLabel(doc.characters) }} ↗</span>
          </RouterLink>
          <button :aria-expanded="expanded" @click="expanded = !expanded">{{ expanded ? '收起列表' : '展开其余 ' + (outputs.length - 4) + ' 份文档' }} <Icon name="down"/></button>
        </div>
      </section>
      <section class="home-artwork">
        <div class="chapter-heading"><h2>图稿选集<span class="flourish" aria-hidden="true"></span></h2><RouterLink to="/images">全部 {{ images.length }} 张原图 <Icon name="arrow"/></RouterLink></div>
        <ImageGallery :items="images.filter(image => ['town-layout-revised','wedding-moth-veil','wedding-symbols-hexagon'].includes(image.id))"/>
      </section>
      <RouterLink class="archive-strip" to="/archive">
        <strong>对话档案</strong><span>{{ contentReport.totalChats }} 条设计讨论 · {{ turnCount }} 个收录轮次 · {{ messageCount }} 条文本消息</span><Icon name="arrow"/>
      </RouterLink>
    </div>
  </div>
</template>
