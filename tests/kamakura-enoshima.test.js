const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const { transitByDay } = require('../transit-map.js');

function kamakuraBlock() {
  const start = html.indexOf('{title:"鎌倉大佛、灌籃高手平交道與江之島"');
  const end = html.indexOf('{title:"東京最後一天與羽田過夜"', start);
  return start >= 0 && end > start ? html.slice(start, end) : '';
}

test('1/2 follows the approved Great Buddha to Enoshima sequence', () => {
  const block = kamakuraBlock();
  assert.ok(block, 'approved 1/2 itinerary block must exist');
  assert.match(block, /鎌倉大佛/);
  assert.match(block, /長谷寺（可刪）/);
  assert.match(block, /鎌倉高校前/);
  assert.match(block, /江島神社/);
  assert.match(block, /湘南の宝石/);
  assert.match(block, /NIKUGEN 赤坂/);
  assert.doesNotMatch(block, /北鎌倉|圓覺寺|由比濱冬日海邊/);
});

test('1/2 timing protects sunset, illumination, and the late dinner', () => {
  const block = kamakuraBlock();
  assert.match(block, /08:00–08:50/);
  assert.match(block, /10:05–10:45/);
  assert.match(block, /15:50–16:40/);
  assert.match(block, /17:00–18:30/);
  assert.match(block, /18:30–19:05.*下山/);
  assert.match(block, /20:45–22:15/);
});

test('crossing visit includes safe photography guidance', () => {
  const block = kamakuraBlock();
  assert.match(block, /不要站進車道/);
  assert.match(block, /私人土地/);
});

test('day-five transit lists every station on the confirmed route', () => {
  const routes = transitByDay[4];
  const ids = routes.map(route => route.id);
  assert.deepEqual(ids, [
    'hotel-to-kamakura-pending',
    'kamakura-hase',
    'hase-kamakurakokomae',
    'kamakurakokomae-enoshima',
    'enoshima-fujisawa',
    'fujisawa-shimbashi',
    'shimbashi-akasaka',
    'akasaka-hotel-pending',
  ]);

  const haseToCrossing = routes.find(route => route.id === 'hase-kamakurakokomae');
  assert.deepEqual(haseToCrossing.stations.map(station => station.en), [
    'Hase', 'Gokurakuji', 'Inamuragasaki', 'Shichirigahama', 'Kamakurakoko-mae',
  ]);

  const crossingToEnoshima = routes.find(route => route.id === 'kamakurakokomae-enoshima');
  assert.deepEqual(crossingToEnoshima.stations.map(station => station.en), [
    'Kamakurakoko-mae', 'Koshigoe', 'Enoshima',
  ]);

  const returnToShimbashi = routes.find(route => route.id === 'fujisawa-shimbashi');
  const enoshimaToFujisawa = routes.find(route => route.id === 'enoshima-fujisawa');
  assert.equal(enoshimaToFujisawa.time, '19:05–19:25');
  assert.deepEqual(returnToShimbashi.stations.map(station => station.en), [
    'Fujisawa', 'Ofuna', 'Totsuka', 'Yokohama', 'Kawasaki', 'Shinagawa', 'Shimbashi',
  ]);
});
