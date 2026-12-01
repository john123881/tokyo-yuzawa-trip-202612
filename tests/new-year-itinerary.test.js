const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function newYearBlock() {
  const start = html.indexOf('{title:"雜司谷初詣與 Sunshine 水族館"');
  const end = html.indexOf('{title:"鎌倉', start);
  return start >= 0 && end > start ? html.slice(start, end) : '';
}

test('1/1 tab advertises the aquarium itinerary', () => {
  assert.match(html, /1\/1（五）<\/b><small>初詣與水族館<\/small>/);
});

test('1/1 itinerary contains the approved stops and meals', () => {
  const block = newYearBlock();
  assert.ok(block, 'updated 1/1 itinerary block must exist');
  assert.match(block, /雜司谷鬼子母神堂/);
  assert.match(block, /Sunshine 水族館/);
  assert.match(block, /牛たん焼き仙台辺見/);
  assert.match(block, /Sunshine 60 展望台/);
  assert.match(block, /築地食堂 源ちゃん/);
  assert.doesNotMatch(block, /増上寺|東京タワー/);
});

test('1/1 schedule respects the aquarium and observatory holiday hours', () => {
  const block = newYearBlock();
  assert.match(block, /10:00–12:40/);
  assert.match(block, /16:00–17:15/);
  assert.match(block, /17:20–18:30/);
  assert.match(block, /19:00/);
});
