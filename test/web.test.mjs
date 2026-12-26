// Browser checks of the built website (dist/). `npm test` builds it first.
// Uses Playwright's Chromium, or the browser named in CHROMIUM_PATH (as build/pdf.mjs does).
// Everything is served from this computer: no live site is contacted.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const PHONES = [320, 360, 375];
const PROCEDURES = JSON.parse(readFileSync(join(dist, 'sw.js'), 'utf8').match(/PRECACHE = (\[[^\]]*\])/)[1])
  .filter((f) => f.endsWith('.html') && readFileSync(join(dist, f), 'utf8').includes('data-tab="action"'));

let browser, server, base;
const serve = () => createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = join(dist, path.endsWith('/') ? path + 'index.html' : path);
  if (!existsSync(file) || statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
const stopServer = () => { server.closeAllConnections(); return new Promise((r) => server.close(r)); };

before(async () => {
  server = serve();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
});
after(async () => { await browser?.close(); if (server.listening) await stopServer(); });

async function open(t, path, width = 320, height = 568) {
  const context = await browser.newContext({ viewport: { width, height } });
  t.after(() => context.close());
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

// Where the visible card starts, against the bottom of the two sticky bars
const cardStart = (page) => page.evaluate(() => {
  const card = document.querySelector('.sheet:not([hidden])').getBoundingClientRect();
  return { card: card.top, bars: document.querySelector('.tabs').getBoundingClientRect().bottom, view: innerHeight };
});
const assertStartVisible = (at, label) => {
  assert.ok(at.card >= at.bars - 1, `${label}: card starts at ${at.card}, hidden behind the bars ending at ${at.bars}`);
  assert.ok(at.card < at.view / 2, `${label}: card starts too far down, at ${at.card}`);
};

test('B01: changing tabs after a long scroll shows the start of the other card', async (t) => {
  for (const width of [320, 360]) {
    const page = await open(t, 'dc-cardioversion.html', width);
    for (const tab of ['action', 'prepare']) {
      await page.evaluate(() => window.scrollTo(0, 1500));
      await page.click(`[data-tab="${tab}"]`);
      assertStartVisible(await cardStart(page), `${tab} at ${width}px`);
    }
  }
});

test('B01: opening a page at #action shows the start of the action card', async (t) => {
  const page = await open(t, 'dc-cardioversion.html#action');
  assert.equal(await page.getAttribute('[data-tab="action"]', 'aria-selected'), 'true');
  await page.waitForTimeout(200);
  assertStartVisible(await cardStart(page), '#action');
});

test('B02: the WETFLAG boxes under the table are not cut off on narrow phones', async (t) => {
  for (const width of PHONES) {
    const page = await open(t, 'wetflag-reference.html', width);
    const cut = await page.evaluate(() => {
      const card = document.querySelector('.page').getBoundingClientRect();
      return [...document.querySelectorAll('.page table + div > div')].filter((b) => {
        const r = b.getBoundingClientRect();
        return r.right > card.right || r.left < card.left || b.scrollWidth > b.clientWidth;
      }).map((b) => b.textContent.trim().slice(0, 30));
    });
    assert.equal(await page.locator('.page table + div > div').count(), 3);
    assert.deepEqual(cut, [], `cut off at ${width}px`);
  }
});

test('B03: printing a web card keeps every instruction', async (t) => {
  assert.equal(PROCEDURES.length, 13);
  for (const file of [...PROCEDURES, 'wetflag-reference.html', 'guide.html', 'debrief.html']) {
    const page = await open(t, file, 794, 1123); // A4 at 96 dpi
    await page.emulateMedia({ media: 'print' });
    const lost = await page.evaluate(() => [...document.querySelectorAll('.page')].flatMap((p) => {
      const card = p.getBoundingClientRect();
      const clips = getComputedStyle(p).overflowY !== 'visible';
      return [...p.querySelectorAll('*')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.height && ((clips && r.bottom > card.bottom + 1) || r.right > innerWidth + 1);
      }).map((el) => el.textContent.trim().slice(0, 40)).filter(Boolean);
    }));
    assert.deepEqual(lost.slice(0, 5), [], `${file} loses text when printed`);
    assert.equal(await page.evaluate(() => [...document.querySelectorAll('.sheet')].every((s) => s.getBoundingClientRect().height > 0)), true, `${file} prints both cards`);
    await page.context().close();
  }
});

test('B04: with no signal, the PDF button and link say so instead of failing silently', async (t) => {
  const page = await open(t, '');
  await page.evaluate(async () => {
    await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r));
  });
  const { port } = server.address();
  await stopServer();
  try {
    await page.context().setOffline(true);
    const pdf = await page.evaluate(() => fetch('HALO-QRH-Paediatrics.pdf').then((r) => r.status, (e) => String(e)));
    assert.equal(pdf, 503, 'a PDF that was never saved gives a clear "unavailable" answer');

    await page.click('.pdf-btn');
    const note = page.locator('.pdf-note');
    await note.waitFor({ timeout: 3000 });
    assert.match(await note.textContent(), /signal/);

    // Opening the PDF address itself must not show the home page as if it were the PDF
    const direct = await page.context().newPage();
    await direct.goto(base + 'HALO-QRH-Paediatrics.pdf');
    assert.match(await direct.title(), /PDF not saved/);
    await direct.click('a[href="booklet.html"]');
    assert.match(await direct.title(), /HALO QRH/);
    assert.ok(await direct.locator('.page').count() > 1, 'the offline booklet opens from the message');
  } finally {
    server = serve();
    await new Promise((r) => server.listen(port, '127.0.0.1', r));
  }

  // Once the PDF has been fetched it is kept, and still comes back with no signal
  await page.context().setOffline(false);
  await page.evaluate(() => fetch('HALO-QRH-Paediatrics.pdf').then((r) => r.blob()));
  await page.waitForFunction(() => caches.match('HALO-QRH-Paediatrics.pdf').then(Boolean));
  await page.context().setOffline(true);
  assert.equal(await page.evaluate(() => fetch('HALO-QRH-Paediatrics.pdf').then((r) => r.headers.get('content-type'))), 'application/pdf');
});

test('B05: diagrams open, hold focus and close with the keyboard alone', async (t) => {
  const page = await open(t, 'chest-drain.html');
  const img = page.locator('.diagram-img').first();
  assert.equal(await img.evaluate((el) => el.tabIndex), 0, 'the diagram can be reached with Tab');
  for (const key of ['Enter', 'Space']) {
    await img.focus();
    await page.keyboard.press(key);
    await page.locator('.fig-zoom').waitFor({ timeout: 3000 });
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('Tab');
      assert.ok(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest('.fig-zoom')), 'Tab stays inside the viewer');
    }
    await page.keyboard.press('Escape');
    await page.locator('.fig-zoom').waitFor({ state: 'detached', timeout: 3000 });
    assert.ok(await img.evaluate((el) => document.activeElement === el), 'focus returns to the diagram');
  }
  await img.click();
  const box = await page.locator('.fig-zoom').boundingBox();
  assert.deepEqual([box.x, box.y, box.width, box.height], [0, 0, 320, 568], 'the viewer fills the screen');
  await page.click('.fig-zoom-close');
  assert.equal(await page.locator('.fig-zoom').count(), 0);
});

test('B06: the printable booklet buttons do not overlap on phones', async (t) => {
  for (const width of PHONES) {
    const page = await open(t, 'booklet.html', width);
    const [a, b, first] = await page.evaluate(() => [...document.querySelectorAll('.print-btn'), document.querySelector('.page')].map((el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left, r: r.right, t: r.top, b: r.bottom };
    }));
    assert.ok(a.r <= b.l || b.r <= a.l || a.b <= b.t || b.b <= a.t, `buttons overlap at ${width}px`);
    for (const btn of [a, b]) {
      assert.ok(btn.l >= 0 && btn.r <= width, `button off the screen at ${width}px`);
      assert.ok(btn.b <= first.t, `button covers the booklet at ${width}px`);
    }
  }
});

test('B07: booklet tick-boxes work with the keyboard and with a click', async (t) => {
  const page = await open(t, 'booklet.html', 1200, 900);
  const item = page.locator('.checklist-item').first();
  const state = () => item.evaluate((el) => [el.getAttribute('role'), el.getAttribute('aria-checked'), el.querySelector('.checkbox').classList.contains('checked')]);
  await item.focus();
  assert.deepEqual(await state(), ['checkbox', 'false', false]);
  await page.keyboard.press('Space');
  assert.deepEqual(await state(), ['checkbox', 'true', true]);
  await page.keyboard.press('Enter');
  assert.deepEqual(await state(), ['checkbox', 'false', false]);
  await item.click();
  assert.deepEqual(await state(), ['checkbox', 'true', true]);
});

test('B08: searching finds the debrief and the booklet', async (t) => {
  const page = await open(t, '');
  const visible = () => page.locator('.proc-card:visible .proc-name').allTextContents();
  const all = await visible();
  for (const [term, name] of [['debrief', 'STOP 5 Hot Debrief'], ['STOP 5', 'STOP 5 Hot Debrief'], ['booklet', 'Full printable booklet']]) {
    await page.fill('#q', term);
    assert.ok((await visible()).includes(name), `"${term}" finds ${name}`);
    assert.equal(await page.isVisible('#no-results'), false);
  }
  await page.fill('#q', 'zzzz');
  assert.deepEqual(await visible(), []);
  assert.equal(await page.isVisible('#no-results'), true);
  await page.fill('#q', '');
  assert.deepEqual(await visible(), all);
});
