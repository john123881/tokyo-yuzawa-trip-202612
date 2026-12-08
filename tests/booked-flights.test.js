const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('trip dates and tabs include the January 4 return day', () => {
  assert.match(html, /2026\/12\/29—2027\/01\/04/);
  assert.match(html, /7 天 6 夜/);
  assert.match(html, /1\/3（日）<\/b><small>佐原與羽田<\/small>/);
  assert.match(html, /1\/4（一）<\/b><small>清晨返台<\/small>/);
  assert.match(html, /\^#day-\(\[1-7\]\)\$/);
});

test('outbound flight is recorded as booked without public booking credentials', () => {
  assert.match(html, /樂桃 MM620 已訂航班/);
  assert.match(html, /12\/29 02:25/);
  assert.match(html, /成田機場第 1 航廈/);
  assert.doesNotMatch(html, /88EE7F|LIU CHONGQING|16F|14F/);
});

test('outbound day starts with an explicit early airport process', () => {
  assert.match(html, /12\/28 深夜先到桃園機場，12\/29 凌晨完成報到/);
  assert.match(html, /routes:\[\[0\],\[0\],\[0\],\[0,1\]/);
  assert.match(html, /12\/28 23:15–12\/29 00:25/);
  assert.match(html, /抵達桃園機場、準備報到/);
  assert.match(html, /00:25–01:35/);
  assert.match(html, /最晚 01:35/);
  assert.match(html, /01:35–02:10/);
  assert.match(html, /安檢、出境與前往登機門/);
});

test('return flight and Haneda overnight plan match the booking', () => {
  assert.match(html, /樂桃 MM859 已訂航班/);
  assert.match(html, /01\/04 05:45/);
  assert.match(html, /羽田機場第 3 航廈/);
  assert.match(html, /03:15–04:00/);
  assert.match(html, /最晚 04:55/);
  assert.match(html, /05:15 前抵達登機門/);
  assert.match(html, /08:55/);
});

test('January 3 map routes stay aligned through luggage pickup and Haneda transfer', () => {
  assert.match(html, /title:"佐原老街與羽田過夜"[\s\S]*?routes:\[\[0\],\[0,1,2\],\[2,3,4\],\[4\],\[4,5\],\[5,6\],\[6\],\[6,2,1\],\[1\],\[1,0\],\[0,7\],\[7\]\],events:/);
});

test('paid round-trip airfare is included without exposing booking credentials', () => {
  assert.match(html, /來回機票實付 NT\$11,939/);
  assert.doesNotMatch(html, /88EE7F|LIU CHONGQING|16F|14F/);
});
