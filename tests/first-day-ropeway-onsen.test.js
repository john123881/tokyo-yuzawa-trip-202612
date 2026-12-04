const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('December 29 schedules the approved ropeway, check-in, bath, and dinner sequence', () => {
  assert.match(html, /12:40–13:35[^\n]*レストランゆざわ午餐/);
  assert.match(html, /13:35–13:50[^\n]*步行前往湯澤高原纜車站/);
  assert.doesNotMatch(html, /中野屋：へぎ蕎麥午餐/);
  assert.match(html, /14:10–16:20[^\n]*湯澤高原觀光纜車與雪景/);
  assert.match(html, /16:20–17:00[^\n]*返回 Sansan 辦理入住/);
  assert.match(html, /17:10–18:10[^\n]*ぽんしゅ館酒風呂/);
  assert.match(html, /18:15–19:20[^\n]*本陣ダイニング晚餐/);
});

test('ropeway and bath constraints are explicit', () => {
  assert.match(html, /上山末班 16:20、下山末班 17:00/);
  assert.match(html, /14:30.*取消纜車/);
  assert.match(html, /21:00 最晚入住/);
  assert.match(html, /成人 ¥950.*毛巾組 ¥200/);
  assert.match(html, /https:\/\/www\.yuzawakogen\.com\/winter\/ropeway\//);
  assert.match(html, /https:\/\/www\.ponshukan\.com\/yuzawa\//);
  assert.doesNotMatch(html, /コマクサの湯.*入浴/);
});

test('first-day map includes the ropeway and sake bath stops', () => {
  assert.match(html, /\["レストランゆざわ",36\./);
  assert.match(html, /\["湯澤高原纜車",36\./);
  assert.match(html, /\["ぽんしゅ館 酒風呂",36\./);
  assert.match(html, /routes:\[\[0\],\[0\],\[0\],\[0,1\],\[1\],\[1,2\],\[2,3\],\[3,4\],\[4,5\],\[5,6\],\[6\],\[6,4\],\[4,7\],\[7,8,4\]\]/);
});
