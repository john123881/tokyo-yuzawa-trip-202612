const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('December 30 dinner is Nomisugi Kenshin and remains marked for reservation', () => {
  assert.match(html, /18:00–19:15[^\n]*呑みすぎ謙信晚餐（待預約）/);
  assert.match(html, /https:\/\/www\.hotpepper\.jp\/strJ001216713\//);
  assert.match(html, /e\[8\]\|\|"資料來源"/);
  assert.match(html, /strJ001216713\/","線上預約"/);
  assert.doesNotMatch(html, /魚沼の畑晚餐/);
});

test('December 30 map uses the verified Nomisugi Kenshin location', () => {
  assert.ok(html.includes('["呑みすぎ謙信",36.93837706,138.8066657]'));
});
