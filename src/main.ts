import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';
import './style.css';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: () => import('./pages/Overview.vue') },
    { path: '/design/:slug', component: () => import('./pages/Chapter.vue') },
    { path: '/documents', component: () => import('./pages/Documents.vue') },
    { path: '/documents/:slug', component: () => import('./pages/Documents.vue') },
    { path: '/archive', component: () => import('./pages/Archive.vue') },
    { path: '/archive/:id', component: () => import('./pages/Archive.vue') },
    { path: '/license', component: () => import('./pages/License.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
});
router.afterEach((to) => { document.title = `${to.path.startsWith('/archive') ? '对话档案' : to.path.startsWith('/documents') ? '完整文档库' : '设计档案'} · Yellow Rain`; });
createApp(App).use(router).mount('#app');
