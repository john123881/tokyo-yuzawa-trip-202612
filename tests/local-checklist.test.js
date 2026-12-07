const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const appPath = path.join(root, 'checklist-app.js');
const appExists = fs.existsSync(appPath);
const app = appExists ? require(appPath) : null;

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
  };
}

test('local checklist application is versioned with the page', () => {
  assert.ok(appExists, 'checklist-app.js must exist');
});

test('checklist exposes exactly 35 unique stable IDs', () => {
  assert.ok(app);
  const ids = app.groups.flatMap((group) => group.items.map((item) => item[0]));
  assert.equal(ids.length, 35);
  assert.equal(new Set(ids).size, 35);
});

test('malformed localStorage data falls back to an empty state', () => {
  assert.ok(app);
  const storage = memoryStorage({ [app.STORAGE_KEY]: '{broken-json' });
  assert.deepEqual(app.readState(storage), {});
});

test('toggling a known item persists and restores its checked state', () => {
  assert.ok(app);
  const storage = memoryStorage();
  const state = app.setItemState(storage, {}, 'flight', true);
  assert.deepEqual(state, { flight: true });
  assert.deepEqual(app.readState(storage), { flight: true });
  assert.equal(app.completedCount(state), 1);
});

test('unknown item IDs are ignored', () => {
  assert.ok(app);
  const storage = memoryStorage();
  assert.deepEqual(app.setItemState(storage, {}, 'attacker-created-item', true), {});
  assert.deepEqual(app.readState(storage), {});
});

test('published checklist contains no Google or iframe integration', () => {
  const html = fs.readFileSync(path.join(root, 'checklist.html'), 'utf8');
  assert.doesNotMatch(html, /docs\.google\.com|script\.google\.com|<iframe\b|google\.script/i);
  assert.match(html, /checklist-app\.js/);
  assert.match(html, /清除網站資料|同一.*瀏覽器/);
});

test('checklist covers first-time ski safety and the booked return flight', () => {
  const source = fs.readFileSync(appPath, 'utf8');
  const requiredDetails = [
    '1/4 回程航班',
    '第三人責任',
    '救援／搜索費用',
    '排汗內層',
    '不要穿兩雙襪子',
    '手套通常只販售、不出租',
    '腳跟明顯浮動',
    '不要停在雪道中央',
    '025-785-6444',
    '119',
  ];

  for (const detail of requiredDetails) {
    assert.ok(source.includes(detail), `missing checklist detail: ${detail}`);
  }
});
