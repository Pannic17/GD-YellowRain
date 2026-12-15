import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { LocationQuery } from 'vue-router';

// Store reading state in the hash route, never in a server request.
export function useField(key: string, fallback = '') {
  const route = useRoute();
  const router = useRouter();
  return computed({
    get: () => typeof route.query[key] === 'string' ? route.query[key] as string : fallback,
    set(value: string) {
      const query = { ...route.query, [key]: value === fallback ? undefined : value };
      if (key === 'q' || key === 'role') {
        delete query.at;
        delete query.section;
        delete query.turn;
      }
      void router.replace({ path: route.path, query });
    },
  });
}

export function readingPoint(query: LocationQuery, at: string) {
  return { query: { ...query, at, section: undefined } };
}

export function useReturnTo(path: string, keys: string[]) {
  const route = useRoute();
  const router = useRouter();
  const back = computed(() => {
    const prior = window.history.state?.back;
    const query = Object.fromEntries(keys.filter(k => route.query[k]).map(k => [k, route.query[k]]));
    return typeof prior === 'string' && prior.split('?')[0] === path
      ? prior : router.resolve({ path, query }).fullPath;
  });
  function go(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (back.value === window.history.state?.back) router.back();
    else void router.push(back.value);
  }
  return { back, go };
}

export function focusPoint(el: HTMLElement) {
  document.querySelector('.reading-target')?.classList.remove('reading-target');
  el.classList.add('reading-target');
  if (!el.matches('button,a,input,select')) el.tabIndex = -1;
  el.focus({ preventScroll: true });
}

// Capture native errors for Vue images and sanitized inline illustrations alike.
export function showImageRetry(event: Event) {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.closest('#main')) return;
  const origin = image.closest<HTMLElement>('a,button') ?? image;
  if (origin.nextElementSibling?.classList.contains('image-retry')) return;
  const notice = document.createElement('div');
  notice.className = 'image-retry';
  notice.setAttribute('role', 'alert');
  notice.textContent = `${image.alt || '图片'}暂时无法载入。`;
  const retry = document.createElement('button');
  retry.textContent = '重试图片';
  retry.type = 'button';
  retry.onclick = () => {
    const src = image.src;
    notice.remove();
    (origin === image ? image.closest('dialog')?.querySelector('button') : origin)?.focus({ preventScroll: true });
    image.removeAttribute('src');
    image.src = src;
  };
  notice.append(retry);
  origin.after(notice);
  image.addEventListener('load', () => notice.remove(), { once: true });
  if (image.closest('dialog')) {
    const viewer = image.closest('dialog')!;
    viewer.addEventListener('close', () => notice.remove(), { once: true });
  }
}
