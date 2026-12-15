import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';
import './style.css';
import './reading.css';
import './access.css';
import './journal.css';
import { focusPoint, showImageRetry } from './reading';

document.addEventListener('error', showImageRetry, true);

// Wait for earlier long-form articles before restoring a position in a topic.
function waitForReadingLayout() {
  return new Promise<void>(resolve => {
    const main = document.getElementById('main')!;
    const done = () => {
      observer.disconnect();
      clearTimeout(timer);
      resolve();
    };
    const observer = new MutationObserver(() => {
      if (!main.querySelector('[data-reading-pending]')) done();
    });
    const timer = window.setTimeout(done, 10000);
    if (main.querySelector('[data-reading-pending]')) observer.observe(main, { childList: true, subtree: true });
    else done();
  });
}


const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: () => import('./pages/Overview.vue') },
    { path: '/design/:slug', component: () => import('./pages/Chapter.vue') },
    { path: '/roadmap', component: () => import('./pages/Roadmap.vue') },
    { path: '/documents', component: () => import('./pages/Documents.vue') },
    { path: '/documents/:slug', component: () => import('./pages/Documents.vue') },
    { path: '/images', component: () => import('./pages/Images.vue') },
    { path: '/archive', component: () => import('./pages/Archive.vue') },
    { path: '/archive/:id', component: () => import('./pages/Archive.vue') },
    { path: '/license', component: () => import('./pages/License.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  async scrollBehavior(to, from, saved) {
    const { at, turn, section, task, stage } = to.query;
    const target = at || (turn && `chat-${turn}`) || to.hash.slice(1);
    const samePage = to.path === from.path;
    if (!saved && samePage && !target && !section && to.path !== '/roadmap') return false;
    if (saved || target || section) await waitForReadingLayout();
    if (router.currentRoute.value.fullPath !== to.fullPath) return false;
    if (saved) return { ...saved, behavior: 'instant' };
    let el: HTMLElement | null | undefined;
    if (target && typeof target === 'string') {
      el = document.getElementById(target);
      if (!el?.closest('#main') || !el.matches('.chapter-document, .document-prose :is(h2,h3,h4,h5,h6,mark), .turn-toggle')) el = null;
    } else if (typeof section === 'string' && section) {
      const headings = document.querySelectorAll<HTMLElement>('.document-prose :is(h2,h3,h4,h5,h6)');
      el = Array.from(headings).find(h => h.textContent?.includes(section));
    } else if (to.path === '/roadmap') {
      el = document.getElementById(task ? String(task) : `stage-${stage}`);
    }
    if (!el) {
      if (samePage && to.path !== '/roadmap') return false;
      document.getElementById('main')?.focus({ preventScroll: true });
      return { top: 0, behavior: 'instant' };
    }
    focusPoint(el);
    return { el, top: document.querySelector('.finder.active') ? 205 : 115, behavior: 'instant' };
  },
});
router.afterEach((to) => { document.title = `${to.path === '/roadmap' ? '制作路线图' : to.path.startsWith('/archive') ? '对话档案' : to.path.startsWith('/documents') ? '完整文档库' : to.path.startsWith('/images') ? '生成图稿' : '设计档案'} · Yellow Rain`; });
router.onError(() => {
  const notice = document.getElementById('route-failure');
  if (notice) { notice.hidden = false; notice.focus(); }
});
router.afterEach((_to, _from, failure) => {
  const notice = document.getElementById('route-failure');
  if (!failure && notice) notice.hidden = true;
});
createApp(App).use(router).mount('#app');
