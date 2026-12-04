const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const checklist = fs.readFileSync(path.join(root, 'checklist-app.js'), 'utf8');

test('booked Yuzawa stay replaces the former candidate everywhere', () => {
  assert.match(html, /Sansan Yuzawa Backpackers/);
  assert.match(html, /12\/29–12\/31/);
  assert.match(html, /¥22,000/);
  assert.match(html, /NT\$4,512/);
  assert.match(html, /湯沢4丁目1-36/);
  assert.doesNotMatch(html, /Kaido Yuzawa Onsen Hostel/);
});

test('check-in, check-out, and official luggage storage rules are recorded', () => {
  assert.match(html, /15:00–21:00/);
  assert.match(html, /10:00 前退房/);
  assert.match(html, /入住日 08:00 起免費寄放/);
  assert.match(html, /退房日可免費寄放至 20:00/);
  assert.match(html, /貴重物品不可寄放/);
  assert.match(html, /https:\/\/sansanyuzawa\.com\//);
});

test('checklist treats the Yuzawa accommodation as booked', () => {
  assert.match(checklist, /Sansan Yuzawa Backpackers 已預訂/);
  assert.match(checklist, /¥22,000/);
  assert.match(checklist, /NT\$4,512/);
  assert.doesNotMatch(checklist, /Kaido Yuzawa Onsen Hostel/);
});
