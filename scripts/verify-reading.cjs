// Optional browser regression checks. Run from the project root after npm run build.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function verify(page, base) {
  const find = selector => page.locator(selector);
  const label = name => page.getByLabel(name, { exact: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(15000);

  async function ready(selector) {
    await find(selector).first().waitFor();
    await page.waitForFunction(() => !document.querySelector('[data-reading-pending]'));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), page.url());
  }
  async function open(path, selector) {
    await page.goto(`${base}#/${path}`);
    await ready(selector);
  }
  async function restoreScroll(y) {
    await page.waitForFunction(expected => Math.abs(scrollY - expected) < 6, y);
  }
  async function center(item) {
    return item.evaluate(el => {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      return scrollY;
    });
  }

  await open('', '.scene-caption');
  await page.route('**/images/originals/manor-garden.png', route => route.abort('failed'));
  await label('下一幅风景').click();
  await ready('.scene-feedback');
  await page.waitForFunction(() => document.querySelector('.scene-feedback')?.textContent.includes('重新选择'));
  assert.match(await find('.scene-paint img').getAttribute('src'), /butterfly-town/);
  await page.unroute('**/images/originals/manor-garden.png');
  await label('下一幅风景').click();
  await ready('.scene-paint img[src*="manor-garden"]');
  await find('.scene-caption').click();
  await ready('.scene-dialog[open]');
  await page.keyboard.press('ArrowRight');
  await ready('.scene-dialog img[src*="town-church"]');
  await page.keyboard.press('Escape');
  await ready('.scene-caption:focus');
  await find('.chapter-filter button').last().click();
  await ready('.illustrated-topic[href="#/design/bar"]');
  await find('.illustrated-topic[href="#/design/ice"]').click();
  await ready('.chapter-header .art-ice');
  await label('放大正文').click();
  await ready('.large-print .document-prose');
  await label('专注阅读').click();
  assert(!await find('.sidebar').isVisible());
  await label('放大正文').click();
  await page.goBack();
  await ready('.illustrated-topic[href="#/design/bar"]');
  assert.equal(await find('.illustrated-topic').count(), 10);
  await page.keyboard.press('Control+k');
  await ready('.quick-dialog[open] input:focus');
  await label('输入搜索关键词').fill('Command Override');
  await page.keyboard.press('Enter');
  await ready('.document-card[href*="core-interaction"]');
  assert.equal(await label('搜索全部文档正文').inputValue(), 'Command Override');

  await open('documents', '.document-card');
  await label('筛选文档类型').selectOption('输出文档');
  await label('筛选文档主题').selectOption('butterfly');
  await label('搜索全部文档正文').fill('蝴蝶');
  const result = find('.document-card[href*="wedding-blessing"]');
  await ready('.document-card[href*="wedding-blessing"]');
  const listY = await center(result);
  await result.click();
  await ready('.document-prose');
  await find('.breadcrumb a').last().click();
  await ready('.document-card');
  await restoreScroll(listY);
  assert.equal(await label('搜索全部文档正文').inputValue(), '蝴蝶');
  assert.equal(await label('筛选文档类型').inputValue(), '输出文档');
  assert.equal(await label('筛选文档主题').inputValue(), 'butterfly');
  await label('搜索全部文档正文').fill('nonexistent-03795');
  await ready('.empty-state');
  await find('.empty-state a').click();
  await ready('.document-card');

  await open('documents/butterfly-core', '.document-prose');
  await find('.document-outline summary').focus();
  await page.keyboard.press('Enter');
  await find('.document-outline a').last().focus();
  await page.keyboard.press('Enter');
  await ready('.reading-target');
  await page.reload();
  await ready('.reading-target');
  assert.match(await find('.reading-target').innerText(), /一句话/);
  assert.equal(await find('.document-prose table[tabindex]').count(), 20);
  await open('documents/discussion-6a6b1112', '.document-prose a[download][href*="docx"]');
  await open('documents/project-concept', '.document-prose');
  assert.equal(await find('.document-prose del').count(), 18);

  await open('design/butterfly', '.topic-reading-list');
  await find('.topic-reading-list a').last().click();
  await ready('.chapter-document.reading-target');
  await label('搜索专题全部正文').fill('Grey Wing');
  await ready('.document-prose mark');
  assert(await find('.document-prose:has(mark)').count() > 1);
  await label('下一处匹配').click();
  await ready('mark.reading-target');
  const hit = await find('mark.reading-target').getAttribute('id');
  await page.reload();
  await ready('mark.reading-target');
  assert.equal(await find('mark.reading-target').getAttribute('id'), hit);

  await open('archive', '.conversation-card');
  await label('排序').selectOption('newest');
  await label('筛选主题').selectOption('玩法与关卡');
  await label('搜索聊天全文').fill('蝴蝶');
  await page.waitForURL(/q=/);
  const chat = find('.conversation-card').last();
  const chatY = await center(chat);
  await chat.click();
  await ready('.turn-toggle');
  await find('.turn-toggle').last().click();
  await ready('.turn-body');
  await page.reload();
  await ready('.turn-toggle.reading-target');
  await find('.archive-result-line a').first().click();
  await ready('.conversation-list');
  await restoreScroll(chatY);
  assert.equal(await label('排序').inputValue(), 'newest');
  assert.equal(await label('筛选主题').inputValue(), '玩法与关卡');

  await page.setViewportSize({ width: 390, height: 844 });
  await open('', '.town-plate');
  await find('.menu-button').focus();
  await page.keyboard.press('Enter');
  await ready('.sidebar.open');
  await page.keyboard.press('Escape');
  await ready('.menu-button:focus');
  await page.keyboard.press('Enter');
  await ready('.sidebar.open');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await ready('.images-page');
  await find('.image-open').first().focus();
  await page.keyboard.press('Enter');
  await ready('dialog[open]');
  const title = await find('dialog h2').innerText();
  await page.keyboard.press('ArrowRight');
  assert.notEqual(await find('dialog h2').innerText(), title);
  await page.keyboard.press('Escape');
  await ready('.image-open:focus');
  await label('筛选图稿版本').selectOption('后续修订');
  await page.waitForFunction(() => document.querySelectorAll('.image-card').length === 2);
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  for (const path of ['documents/butterfly-core', 'documents/butterfly-concept', 'design/butterfly', 'design/production']) {
    await open(path, '.document-prose');
  }

  // Fail individual local requests without touching the actual files.
  const block = route => route.abort('failed');
  await page.route('**/documents/butterfly-core.md', block);
  await open('documents/butterfly-core', '.document-loading[role=alert]');
  await page.unroute('**/documents/butterfly-core.md');
  await find('.document-loading button').click();
  await ready('.document-prose');
  await label('放大正文').click();
  await ready('.large-print .document-prose table');
  assert.equal(await find('.document-prose').evaluate(el => getComputedStyle(el).fontSize), '18px');
  await label('放大正文').click();

  await page.route('**/archive.json', block);
  await open('archive', '.empty-state[role=alert]');
  await page.unroute('**/archive.json');
  await find('.empty-state button').click();
  await ready('.conversation-card');
  await page.route('**/images/originals/town-layout-revised.png', block);
  await page.goto(`${base}#/images`);
  await page.reload();
  await find('.image-card img').first().scrollIntoViewIfNeeded();
  await ready('.image-retry');
  await page.unroute('**/images/originals/town-layout-revised.png');
  await find('.image-retry button').first().click();
  await find('.image-card img').first().evaluate(img => img.decode());
  assert.deepEqual(errors, []);
}

(async () => {
  const { preview } = await import('vite');
  const server = await preview({ preview: { host: '127.0.0.1', port: 43882, strictPort: false } });
  let browser;
  try {
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const page = await browser.newPage({ viewport: { width: 1366, height: 880 }, reducedMotion: 'reduce' });
    await verify(page, server.resolvedUrls.local[0]);
    console.log('Reading, navigation, accessibility and retry checks passed.');
  } finally {
    await browser?.close();
    await server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
