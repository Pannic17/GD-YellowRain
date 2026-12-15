<script setup lang="ts">
const paths = {
  search: 'M21 21l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  book: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  back: 'M21 12H3m7-7-7 7 7 7',
  down: 'm6 9 6 6 6-6',
  up: 'm5 13 7-7 7 7M12 6v15',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M5 19 19 5',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-5-5-3 7-7 3 3-7Z',
  external: 'M5 19 19 5M6 5h13v13',
};
defineProps<{ name: keyof typeof paths }>();
</script>
<template>
  <svg aria-hidden="true" class="yr-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path :d="paths[name]"/>
  </svg>
</template>
