const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const { transitByDay } = require('../transit-map.js');

function sawaraBlock() {
  const start = html.indexOf('{title:"佐原老街與羽田過夜"');
  const end = html.indexOf('{title:"樂桃清晨航班返台"', start);
  return start >= 0 && end > start ? html.slice(start, end) : '';
}

test('1/3 replaces the shopping-only day with the approved Sawara route', () => {
  const block = sawaraBlock();
  assert.ok(block, 'approved 1/3 Sawara itinerary block must exist');
  assert.match(html, /1\/3（日）<\/b><small>佐原與羽田<\/small>/);
  assert.match(block, /小野川沿岸老街/);
  assert.match(block, /伊能忠敬紀念館/);
  assert.match(block, /佐原三菱館/);
  assert.match(block, /水鄉佐原山車會館/);
  assert.match(block, /最晚 14:30/);
  assert.doesNotMatch(block, /\["[^"]*","[^"]*(?:香取神宮|觀光船)/);
});

test('1/3 preserves luggage pickup, Haneda buffer, and overnight check-in plan', () => {
  const block = sawaraBlock();
  assert.match(block, /06:15–06:45/);
  assert.match(block, /14:30–16:40/);
  assert.match(block, /18:10–19:00/);
  assert.match(block, /19:00–20:30/);
  assert.match(block, /20:30–03:15/);
});

test('Sawara map stops use verified coordinates', () => {
  const block = sawaraBlock();
  const verifiedStops = [
    '["佐原站",35.8949007,140.4937925]',
    '["伊能忠敬舊宅",35.888272,140.497911]',
    '["伊能忠敬紀念館",35.88839,140.497163]',
    '["佐原三菱館",35.888472,140.498944]',
    '["水鄉佐原山車會館",35.88972306,140.50119306]',
  ];
  for (const stop of verifiedStops) {
    assert.ok(block.includes(stop), `missing verified Sawara stop: ${stop}`);
  }
});

test('Sawara rail diagrams list every station for each JR segment', () => {
  const routes = transitByDay[5];
  assert.deepEqual(routes.map(route => route.id), [
    'hotel-to-tokyo-pending',
    'tokyo-chiba',
    'chiba-narita',
    'narita-sawara',
    'sawara-narita',
    'narita-chiba',
    'chiba-tokyo',
    'hotel-haneda-pending',
  ]);

  assert.deepEqual(routes.find(route => route.id === 'narita-sawara').stations.map(station => station.en), [
    'Narita', 'Kuzumi', 'Namegawa', 'Shimosa-Kozaki', 'Oto', 'Sawara',
  ]);
  assert.deepEqual(routes.find(route => route.id === 'tokyo-chiba').stations.map(station => station.en), [
    'Tokyo', 'Shin-Nihombashi', 'Bakurocho', 'Kinshicho', 'Shin-Koiwa',
    'Ichikawa', 'Funabashi', 'Tsudanuma', 'Inage', 'Chiba',
  ]);
});
