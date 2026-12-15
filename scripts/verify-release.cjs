// Run after npm run build. Use --live only after Pages has deployed the same commit.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readFile } = require('node:fs/promises');
const { chromium } = require('playwright');

const live = process.argv.includes('--live');
const site = 'https://pannic17.github.io/GD-YellowRain/';
const normalize = text => text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trimEnd();

async function verify(page, base) {
  const find = selector => page.locator(selector);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
  });
  async function ready(selector) {
    await find(selector).first().waitFor();
    await page.waitForFunction(() => !document.querySelector('[data-reading-pending]'));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), page.url());
  }
  async function download(selector, source) {
    const [file] = await Promise.all([page.waitForEvent('download'), find(selector).first().click()]);
    const bytes = await readFile(await file.path());
    assert(bytes.equals(await readFile(source)), 'Download differs from ' + source);
  }

  await page.goto(base + '#/');
  await ready('.hero-actions');
  await find('.hero-actions a[href="#/design/production"]').click();
  await ready('.production-lead');
  await find('.production-lead a[href="#/roadmap"]').click();
  const goals = '.plan .document-prose a[href="#/documents/slice-goals"]';
  await ready(goals);
  assert(await find('.task-status').count() > 0);
  await find(goals).first().click();
  await ready('.documents-page .document-prose');
  assert.match(await find('.documents-page .document-prose').innerText(), /单一关卡/);
  await download('.document-actions a[download][href$="/slice-goals.md"]', 'docs/Vertical Slice 阶段与目标.md');

  await find('.breadcrumb a').last().click();
  await ready('.document-card');
  await page.getByLabel('搜索全部文档正文').fill('Command Override');
  const original = '.document-card[href*="/core-interaction?"]';
  await ready(original);
  await find(original).click();
  await ready('.document-prose mark');
  assert.match(await find('.document-prose mark').first().innerText(), /Command Override/i);
  await download('.document-actions a[download][href$=".docx"]',
    'source-documents/Yellow_Rain_Butterfly_Town_Core_Interaction_System.docx');

  await page.goto(base + '#/images');
  await ready('.image-card');
  const opener = find('.image-open').first();
  await opener.click();
  await ready('dialog[open] .image-viewer-stage img');
  await find('.image-viewer-stage img').evaluate(img => img.decode());
  await page.keyboard.press('Escape');
  await ready('.image-open:focus');
  assert(await opener.evaluate(button => button === document.activeElement));
  const related = find('.image-card .image-related a').first();
  const target = await related.getAttribute('href');
  assert(target?.startsWith('#/documents/'));
  await related.click();
  await ready('.documents-page .document-prose');
  assert.equal(new URL(page.url()).hash, target);

  await find('footer.footer a[href="#/license"]').click();
  await ready('.license-text');
  assert.equal(normalize(await find('.license-text').textContent()), normalize(await readFile('LICENSE', 'utf8')));
  await download('.license-downloads a[download]', 'LICENSE');
  const notices = 'THIRD_PARTY_NOTICES.txt';
  await Promise.all([
    page.waitForURL(base + notices),
    find('.license-downloads a[href$="THIRD_PARTY_NOTICES.txt"]').click()
  ]);
  // Compare the rendered text as well as bytes. A browser may guess GBK without a charset.
  const expected = await readFile('dist/' + notices);
  assert.equal(await page.evaluate(() => document.characterSet), 'UTF-8');
  assert.equal(normalize(await find('body').innerText()), normalize(expected.toString('utf8')));
  const raw = await page.evaluate(async () => Array.from(new Uint8Array(await (await fetch(location.href)).arrayBuffer())));
  assert(Buffer.from(raw).equals(expected), 'Third-party notices differ from the build');
  if (live) {
    const revision = await page.goto(base + 'revision.txt');
    assert.equal((await revision.text()).trim(), execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim());
  }
  assert.deepEqual(errors, []);
}

(async () => {
  let server, browser;
  try {
    if (!live) {
      const { preview } = await import('vite');
      server = await preview({ preview: { host: '127.0.0.1', port: 43883, strictPort: false } });
    }
    const base = live ? site : server.resolvedUrls.local[0];
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    for (const viewport of [{ width: 1366, height: 880 }, { width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport, reducedMotion: 'reduce', acceptDownloads: true });
      await verify(page, base);
      await page.close();
      console.log('Release checks passed', base, viewport.width, viewport.height);
    }
  } finally {
    await browser?.close();
    await server?.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
