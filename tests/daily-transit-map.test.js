const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const {
  transitByDay,
  renderRailDiagram,
  renderTransitOverview,
} = require('../transit-map.js');

const page = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('daily transit data lists every station instead of an approximate range', () => {
  assert.equal(transitByDay.length, 7);
  const nex = transitByDay[0].find(route => route.id === 'nex-narita-tokyo');
  assert.deepEqual(nex.stations.map(station => station.zh), ['成田機場第1航廈', '機場第2航廈', '東京']);

  const joetsu = transitByDay[0].find(route => route.id === 'joetsu-tokyo-yuzawa');
  assert.deepEqual(joetsu.stations.map(station => station.zh), [
    '東京', '上野', '大宮', '熊谷', '本庄早稻田', '高崎', '上毛高原', '越後湯澤',
  ]);

  const serialized = JSON.stringify(transitByDay);
  assert.doesNotMatch(serialized, /約\s*\d+\s*[–~-]\s*\d+\s*個?(?:停靠)?站/);
});

test('rail diagram renders all stations with highlighted endpoints', () => {
  const route = transitByDay[0].find(item => item.id === 'joetsu-tokyo-yuzawa');
  const html = renderRailDiagram(route);

  assert.match(html, /<svg[^>]+class="rail-diagram"/);
  for (const station of route.stations) {
    assert.match(html, new RegExp(`>${station.zh}<`));
    assert.match(html, new RegExp(`>${station.ja}<`));
    assert.match(html, new RegExp(`>${station.en}<`));
  }
  assert.equal((html.match(/rail-stop endpoint/g) || []).length, 2);
  assert.match(html, /stroke="#1f5a91"/);
  assert.match(html, /路線上的車站，不代表列車每站停靠/);
});

test('daily overview uses accessible collapsible route cards and a no-route state', () => {
  const html = renderTransitOverview(transitByDay[0], 0);
  assert.match(html, /class="transit-overview"/);
  assert.match(html, /<details class="transit-route"/);
  assert.match(html, /<summary>/);
  assert.match(html, /成田機場第1航廈/);
  assert.match(html, /越後湯澤/);
  assert.match(renderTransitOverview([], 6), /這天沒有需要顯示的鐵道路線/);
});

test('unknown hotel routes remain pending rather than inventing stations', () => {
  const pending = transitByDay.flat().filter(route => route.pending);
  assert.ok(pending.length >= 3);
  for (const route of pending) {
    assert.deepEqual(route.stations, []);
    assert.match(route.note, /住宿確定後更新|班次確定後更新/);
  }
});

test('trip page mounts the daily schematic below every geographic map', () => {
  assert.match(page, /<script src="\.\/transit-map\.js"><\/script>/);
  assert.match(page, /TransitMap\.renderTransitOverview\(TransitMap\.transitByDay\[i\],i\)/);
  assert.match(page, /\.rail-diagram/);
});

test('selecting a transit card highlights geographic map endpoints', () => {
  assert.match(page, /function selectTransit\(dayIndex,transitIndex\)/);
  assert.match(page, /renderMap\(dayIndex,null,transitIndex\)/);
  assert.match(page, /L\.circleMarker/);
  assert.match(page, /isEndpoint\?11:5/);
  assert.match(page, /opacity:isEndpoint\?1:\.25/);
});

test('Odaiba transit highlights Shimbashi rather than the unknown hotel', () => {
  const outbound = transitByDay[2].find(route => route.id === 'yurikamome-out');
  const inbound = transitByDay[2].find(route => route.id === 'yurikamome-back');
  assert.equal(outbound.from, 7);
  assert.equal(inbound.to, 7);
  assert.match(page, /\["台場海濱公園",35\.6283,139\.7755\],\["新橋站",35\.666379,139\.7583398\]/);
});

test('transfer branches leave room for readable station labels on mobile', () => {
  const route = transitByDay[0].find(item => item.id === 'joetsu-tokyo-yuzawa');
  const html = renderRailDiagram(route);
  assert.match(html, /viewBox="0 0 300 /);
  assert.match(html, /class="rail-transfer-line" x1="126"/);
  assert.match(html, /class="rail-transfer-label" x="152"/);
});

test('every fixed station and transfer has Chinese Japanese and English names', () => {
  for (const route of transitByDay.flat().filter(route => !route.pending)) {
    for (const station of route.stations) {
      assert.equal(typeof station, 'object');
      for (const language of ['zh', 'ja', 'en']) {
        assert.equal(typeof station[language], 'string');
        assert.ok(station[language].trim(), `${route.id} is missing ${language}`);
      }
    }
    for (const transfer of route.transfers || []) {
      assert.equal(typeof transfer.line, 'object');
      for (const language of ['zh', 'ja', 'en']) assert.ok(transfer.line[language].trim());
    }
  }

  const joetsu = transitByDay[0].find(route => route.id === 'joetsu-tokyo-yuzawa');
  assert.deepEqual(joetsu.stations.at(-1), {
    zh: '越後湯澤', ja: '越後湯沢', en: 'Echigo-Yuzawa',
  });
});

test('rail diagram renders three escaped label rows per station', () => {
  const html = renderRailDiagram({
    title: '測試', color: '#123456', pending: false,
    stations: [{ zh: '<中文>', ja: '<日本語>', en: '<English>' }],
  });
  assert.match(html, /class="rail-station-zh endpoint-label"/);
  assert.match(html, /class="rail-station-ja endpoint-label"/);
  assert.match(html, /class="rail-station-en endpoint-label"/);
  assert.match(html, /&lt;中文&gt;/);
  assert.match(html, /&lt;日本語&gt;/);
  assert.match(html, /&lt;English&gt;/);
  assert.doesNotMatch(html, />\s*<中文>/);
});

test('long trilingual routes keep readable mobile text without height scaling', () => {
  assert.doesNotMatch(page, /\.rail-diagram\{[^}]*max-height/);
  assert.match(page, /\.rail-station-ja\{font-size:14px\}/);
  assert.match(page, /\.rail-station-en\{font-size:13px\}/);
  assert.match(page, /\.rail-transfer-label\{font-size:13px\}/);
});
