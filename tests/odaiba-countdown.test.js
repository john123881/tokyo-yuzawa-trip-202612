const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('12/31 shows the confirmed Odaiba countdown timeline', () => {
  for (const text of [
    '19:30–20:30',
    '20:30–21:30',
    '21:30–23:30',
    '22:15 開放入場',
    '23:30–00:10',
    'TOKYO NEW YEAR’S EVE ’26/27',
    '1,000 架無人機',
    '新しい学校のリーダーズ',
    '00:10–01:30',
  ]) assert.match(html, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

test('lottery result and late-night return remain conditional', () => {
  for (const text of [
    'Fountain Area A／B 申請中',
    '12/10 23:59',
    '12/18 前後',
    '有明—新橋',
    '00:10～01:15',
    '分批散場',
    '未中籤',
    '返回東京市區',
  ]) assert.match(html, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

  assert.doesNotMatch(html, /Fountain Area [AB] 已中籤/);
});
