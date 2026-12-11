// 使い方：node marketing/column-figures/render.mjs <記事ID>
// marketing/column-figures/<記事ID>/figures.html の <section class="fig" id="fig-XXX"> を1枚ずつJPGにして
// assets/column/<記事ID>/XXX.jpg（幅1280px）と XXX-sp.jpg（幅720px、body.sp のレイアウト）に書き出す。
// figures.html は <link rel="stylesheet" href="../base.css"> で共通の部品を読み込む。
import { createRequire } from 'node:module';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const id = process.argv[2];
if (!id) { console.error('記事IDを指定してください'); process.exit(1); }
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../../assets/column', id);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(here, id, 'figures.html'));
await page.evaluate(() => document.fonts.ready);
const ids = await page.$$eval('section.fig[id^="fig-"]', els => els.map(e => e.id));
const sizes = {};
for (const sp of [false, true]) {
  if (sp) { await page.setViewportSize({ width: 720, height: 900 }); await page.evaluate(() => document.body.classList.add('sp')); }
  for (const fid of ids) {
    const name = fid.replace(/^fig-/, '') + (sp ? '-sp' : '') + '.jpg';
    const el = page.locator('#' + fid);
    const box = await el.boundingBox();
    await el.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 88 });
    sizes[name] = [Math.round(box.width), Math.round(box.height)];
  }
}
await browser.close();
console.log(JSON.stringify(sizes, null, 1));
