<script setup lang="ts">
import license from '../../LICENSE?raw';
const base = import.meta.env.BASE_URL;
</script>

<template>
  <article class="chapter-page license-page">
    <div class="breadcrumb"><RouterLink to="/">项目档案</RouterLink><span>/</span>版权与使用限制</div>
    <header class="chapter-header"><p class="eyebrow">COPYRIGHT & PERMISSIONS</p><h1>可以阅读，复用需要授权。</h1><p>© 2026 Pannic17。保留所有权利。本项目采用与 AllPower 相同的专有许可；公开可见不代表开源。法定例外、第三方权利及 GitHub 平台权限依下列条款处理。</p></header>
    <div class="license-downloads"><a :href="`${base}LICENSE.txt`" download>下载完整许可 ↓</a><a :href="`${base}THIRD_PARTY_NOTICES.txt`">第三方软件许可 ↗</a></div>
    <pre class="license-text">{{ license }}</pre>
  </article>
</template>
