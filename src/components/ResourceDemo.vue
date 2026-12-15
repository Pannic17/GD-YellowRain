<script lang="ts">
import { computed, ref } from 'vue';

// Keep the exercise intact when a reader follows a source link and returns.
const capacity = 10;
const heal = 6;
const reserve = 3;
const names = ['庭院', '拱门'];
const abilities = [
  ['Alpha', '击退灰蛾', 'Alpha：字母'], ['Snap', '响指驱散', 'Snap：临时'],
  ['Bloom', '建立节点', 'Bloom：永久'], ['Thread', '连接与恢复', 'Thread：受'],
  ['Echo', '读取记忆', 'Echo：付出'], ['Manifest', '路径压制', 'Manifest：全量'],
];
const stock = ref([8, 1]);
const position = ref(0);
const built = ref(true);
const blocked = ref(false);
const connected = ref(false);
const revealed = ref(false);
const log = ref<string[]>([]);
</script>

<script setup lang="ts">
const nearest = computed(() => [position.value, 1 - position.value].find(i => stock.value[i] > 0));
const target = computed(() => nearest.value === undefined ? '无可用黄蝶' :
  `将清空${names[nearest.value]}的 ${stock.value[nearest.value]} 只黄蝶`);
const count = () => stock.value.join(' / ');
function reset(mode = 'default') {
  stock.value = mode === 'empty' ? [0, 0] : [8, mode === 'build' ? 0 : 1];
  built.value = mode !== 'build';
  blocked.value = !built.value;
  position.value = 0;
  connected.value = false;
  revealed.value = false;
  log.value = [];
}
function use(key: string) {
  const before = count();
  const i = nearest.value;
  let why = '';
  if (key === 'Alpha') {
    blocked.value = false;
    why = '书写击退了拱门前的小群灰蛾，不消耗黄蝶。';
  } else if (key === 'Snap') {
    blocked.value = false;
    const cost = i === undefined ? 0 : Math.max(0, Math.min(3, stock.value[i] - reserve));
    if (cost && i !== undefined) stock.value[i] -= cost;
    why = cost ? `${names[i!]}支援 ${cost} 只盈余黄蝶，响指加速。库存不会因此降到保护线以下。`
      : '没有可用盈余，基础响指仍能击退灰蛾并打开短暂窗口。';
  } else if (key === 'Bloom') {
    if (built.value) why = '两处已有永久节点。选择“从建点开始”可重演建立过程。';
    else if (blocked.value) why = '拱门前的灰蛾太密。先用 Alpha 或 Snap 打开窗口。';
    else {
      built.value = true;
      why = '拱门节点建立，初始库存为零。软排斥已经生效，灰蛾仍能穿越。';
    }
  } else if (key === 'Thread') {
    if (!built.value) why = '缺少拱门端点，请先建立 Bloom。';
    else {
      const first = !connected.value;
      connected.value = true;
      stock.value = stock.value.map(n => Math.min(capacity, n + 2));
      why = `${first ? '两点连通，' : ''}经过一个恢复周期，两端各补充最多 2 只，达到容量后停止。`;
    }
  } else if (i === undefined) {
    why = key === 'Echo' ? '没有黄蝶，无法读取新记忆。已知信息保留，仍能观察环境线索。' : '两处都没有黄蝶，无法释放。可用 Thread 恢复。';
  } else if (key === 'Echo') {
    stock.value[i]--;
    revealed.value = true;
    why = `从${names[i]}取用 1 只，可用到最后一只。线索永久保留。`;
  } else {
    const spent = stock.value[i];
    stock.value[i] = 0;
    why = `从最近的非空节点${names[i]}调用全部 ${spent} 只。路径压制结束后不留排斥场，节点和已有连线保留。`;
  }
  log.value.unshift(`${key}　${before} → ${count()}。${why}`);
}
</script>

<template>
  <section class="resource-demo" aria-label="黄蝶资源演示">
    <header><div><p class="eyebrow">网页交互示意 · 非实机</p><h2>最后一只黄蝶，留给谁？</h2></div>
      <button type="button" @click="reset()">重置 ↺</button>
    </header>
    <p>选择站位，再使用能力。试着站到拱门旁，用 Echo 取走最后一只黄蝶，看看 Manifest 会转向哪里。</p>
    <div class="bloom-field">
      <button v-for="(n,i) in stock" :key="i" class="bloom-node" :aria-pressed="position === i" @click="position = i">
        <span class="node-title"><span>{{ names[i] }} <small>{{ position === i ? '· 当前站位' : '· 移到这里' }}</small></span><b>{{ i && !built ? '待建' : n + ' / ' + capacity }}</b></span>
        <span class="butterflies" aria-hidden="true">
          <svg v-for="v in capacity" :key="v" viewBox="0 0 30 25" :class="{ filled: v <= n }"><path d="M14 13C10 4 3 1 1 2Q0 11 7 14Q1 19 8 23Q14 22 14 15M16 13C20 4 27 1 29 2Q30 11 23 14Q29 19 22 23Q16 22 16 15M15 11V21" fill="currentColor" stroke="currentColor"/></svg>
        </span>
        <span class="node-flags" v-if="!i || built"><span>{{ n >= heal ? '可以回血' : '暂停回血' }}</span><span>{{ n > reserve ? '响指加速' : '基础响指' }}</span></span>
        <span class="node-flags" v-else>{{ blocked ? '灰蛾密度过高' : '可建立 Bloom' }}</span>
      </button>
      <span class="thread-line" :class="{ connected }">{{ connected ? '已连接' : '未连接' }}</span>
    </div>
    <div class="demo-options"><span>示意参数 · 治疗线 {{ heal }} / 响指保护线 {{ reserve }}</span><button @click="reset('empty')">零库存测试</button><button @click="reset('build')">从建点开始</button></div>
    <div class="ability-list">
      <div v-for="[key,label,section] in abilities" :key="key">
        <button :data-action="key" @click="use(key)" :aria-describedby="key === 'Manifest' ? 'manifest-preview' : undefined">
          <strong>{{ key }}</strong><span>{{ key === 'Thread' && connected ? '再恢复一轮' : label }}</span>
        </button>
        <RouterLink :aria-label="key+' 原文'" :to="{path:'/documents/butterfly-core',query:{section},state:{readingReturn:true}}">原文 ↗</RouterLink>
      </div>
    </div>
    <p id="manifest-preview">Manifest 预览 · {{ target }}<span v-if="revealed">　已知线索 · 翅纹藏在拱门背面</span></p>
    <div class="demo-result" role="status">{{ log[0] || '每一步按「庭院 / 拱门」记录库存。灰蛾可以穿过 Bloom。' }}</div>
    <details v-if="log.length > 1"><summary>此前操作 · {{ log.length - 1 }} 步</summary><ol><li v-for="(event,i) in log.slice(1).reverse()" :key="i">{{ event }}</li></ol></details>
    <small>两个位置都在有效距离内，连线无遮挡。演示按最近非空节点取蝶，Thread 每次推进一个恢复周期。以下原稿保留完整条件，数值待原型验证。</small>
  </section>
</template>
