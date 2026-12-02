const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('trip dates and tabs include the January 4 return day', () => {
  assert.match(html, /2026\/12\/29—2027\/01\/04/);
  assert.match(html, /7 天 6 夜/);
  assert.match(html, /1\/3（日）<\/b><small>東京與羽田<\/small>/);
  assert.match(html, /1\/4（一）<\/b><small>清晨返台<\/small>/);
  assert.match(html, /\^#day-\(\[1-7\]\)\$/);
});

test('outbound flight is recorded as booked without public booking credentials', () => {
  assert.match(html, /樂桃 MM620 已訂航班/);
  assert.match(html, /12\/29 02:25/);
  assert.match(html, /成田機場第 1 航廈/);
  assert.doesNotMatch(html, /88EE7F|LIU CHONGQING|16F|14F/);
});

test('return flight and Haneda overnight plan match the booking', () => {
  assert.match(html, /樂桃 MM859 已訂航班/);
  assert.match(html, /01\/04 05:45/);
  assert.match(html, /羽田機場第 3 航廈/);
  assert.match(html, /03:15–04:00/);
  assert.match(html, /最晚 04:55/);
  assert.match(html, /08:55/);
});

test('paid round-trip airfare is included without exposing booking credentials', () => {
  assert.match(html, /來回機票實付 NT\$11,939/);
  assert.doesNotMatch(html, /88EE7F|LIU CHONGQING|16F|14F/);
});
