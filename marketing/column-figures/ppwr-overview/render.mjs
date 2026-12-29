// 使い方：node marketing/column-figures/ppwr-overview/render.mjs
// figures.html の各 .fig を JPG にして assets/column/ppwr-overview/ に書き出す
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../../../assets/column/ppwr-overview');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(here, 'figures.html'));
await page.evaluate(() => document.fonts.ready);
const ids = ['fig-directive-regulation', 'fig-four-layers', 'fig-schedule'];
for (const id of ids) {
  await page.locator('#' + id).screenshot({ path: path.join(out, id.replace('fig-', '') + '.jpg'), type: 'jpeg', quality: 88 });
}
// スマホ用（幅720px・縦長のレイアウト）。ファイル名の末尾に -sp
await page.setViewportSize({ width: 720, height: 900 });
await page.evaluate(() => document.body.classList.add('sp'));
for (const id of ids) {
  await page.locator('#' + id).screenshot({ path: path.join(out, id.replace('fig-', '') + '-sp.jpg'), type: 'jpeg', quality: 88 });
}
await browser.close();
