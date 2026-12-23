import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

let failures = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`PASS: ${name}`);
  } catch (err) {
    failures++;
    console.error(`FAIL: ${name}\n  -> ${err.message}`);
  }
}

check('site-data.js exists and defines valid window.THBL_DATA', () => {
  assert.ok(exists('site-data.js'), 'Missing site-data.js');
  const code = read('site-data.js');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  const d = ctx.window.THBL_DATA;
  assert.ok(d, 'window.THBL_DATA is undefined');
  assert.equal(d.brand.hotline, '02466874816');
  assert.equal(d.brand.email, 'ptkd.thienhabaola@gmail.com');
  assert.equal(d.brand.companyName, 'CÔNG TY TNHH GIẢI TRÍ SỐ THIÊN HÀ BAO LA');
  assert.equal(d.brand.ticketPlatformUrl, 'https://1zone.vn/');
  assert.equal(d.shows.length, 5);
  assert.equal(d.shows.filter((s) => s.status === 'on_sale').length, 3);
  assert.ok(
    d.shows.filter((s) => s.status === 'on_sale').every((s) => s.ticketUrl && s.ticketUrl.startsWith('https://1zone.vn')),
    'Every on_sale show must link to 1zone.vn'
  );
  assert.equal(d.shows.filter((s) => s.status === 'coming_soon').length, 2);
  assert.ok(d.merchandise.length >= 4, 'Expected at least 4 merchandise items');
  assert.equal(d.about.highlights.length, 4);
  assert.equal(d.about.stats.length, 4);
  assert.equal(d.domiHero.quotes.length, 3);
  assert.equal(d.domiProfile.bullets.length, 4);
});

check('index.html is upgraded to B2C Homepage without legacy B2B strings', () => {
  const html = read('index.html');
  assert.ok(html.includes('site-data.js'), 'index.html must load site-data.js');
  const forbidden = [
    '0902.088.246',
    'Cung Cẩm Tú',
    'Chương trình thiết kế riêng',
    'Sơ đồ chỗ ngồi DOME',
    'so-do-vom',
    'Tìm chương trình, dòng nhạc',
    'ticketModal',
    'Xác nhận giữ vé'
  ];
  for (const term of forbidden) {
    assert.ok(!html.includes(term), `Legacy B2B string still present in index.html: ${term}`);
  }
  const required = [
    'celestialMeshCanvas',
    'heroWordHa',
    'portalToggle',
    'heroDomiBtn',
    'dang-mo-ban',
    'merchandise.html',
    've-chung-toi',
    'lien-he',
    'captchaBadge',
    'ĐẶT VÉ'
  ];
  for (const token of required) {
    assert.ok(html.includes(token), `Missing required element/link in index.html: ${token}`);
  }
});

check('merchandise.html exists with shared header/footer and product showcase', () => {
  assert.ok(exists('merchandise.html'), 'Missing merchandise.html');
  const html = read('merchandise.html');
  assert.ok(html.includes('site-data.js'), 'merchandise.html must load site-data.js');
  assert.ok(html.includes('index.html#dang-mo-ban'), 'Missing nav link to index.html#dang-mo-ban');
  assert.ok(html.includes('index.html#ve-chung-toi'), 'Missing nav link to index.html#ve-chung-toi');
  assert.ok(html.includes('index.html#lien-he'), 'Missing nav link to index.html#lien-he');
  assert.ok(html.includes('merchGrid'), 'Missing merchGrid container');
});

check('universe.html exists with 5 show planets, autonomous Domi, Home button & media gallery', () => {
  assert.ok(exists('universe.html'), 'Missing universe.html');
  const html = read('universe.html');
  assert.ok(html.includes('site-data.js'), 'universe.html must load site-data.js');
  assert.ok(html.includes('homeReturnBtn'), 'Missing #homeReturnBtn');
  assert.ok(html.includes('domiTraveler'), 'Missing domiTraveler autonomous flight group');
  assert.ok(html.includes('__thblDomiState'), 'Missing __thblDomiState debug hook');
  assert.ok(html.includes('leftShowMeta'), 'Missing #leftShowMeta');
  assert.ok(html.includes('showConsoleContent'), 'Missing #showConsoleContent');
  assert.ok(html.includes('ticketUrl:'), 'Missing ticketUrl mapping in GALAXY_DEFS');
  assert.ok(html.includes('1zone.vn'), 'Missing 1zone.vn fallback in universe.html');
  assert.ok(!html.includes('body.in-portal .hud-top { padding-right: 78px; }'), 'Old portal toggle padding rule should be removed');
});

if (failures > 0) {
  console.error(`\nTotal failures: ${failures}`);
  process.exit(1);
}
console.log('\nAll overhaul structural checks passed.');
