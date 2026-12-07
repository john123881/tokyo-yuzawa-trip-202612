const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('confirmed itinerary stops use verified entrance or facility coordinates', () => {
  const verifiedStops = [
    '["桃園機場",25.0814254,121.237503]',
    '["桃園機場第 1 航廈",25.0814254,121.237503]',
    '["成田機場",35.7641916,140.3849528]',
    '["レストランゆざわ",36.936421627615,138.81109266773]',
    '["本陣ダイニング",36.9361549,138.8087984]',
    '["GALA 湯澤滑雪中心",36.9507163,138.7995577]',
    '["GALA PALPAL",36.9506502,138.7916013]',
    '["東京王子大飯店 PORTO",35.6589002,139.7479026]',
    '["雜司谷鬼子母神堂",35.7221228,139.7132761]',
    '["Sunshine 水族館",35.7289254,139.7201573]',
    '["築地食堂 源ちゃん",35.7291789,139.7187677]',
    '["鎌倉高校前平交道",35.306694,139.502083]',
    '["江之島 Sea Candle",35.299722,139.478333]',
  ];

  for (const stop of verifiedStops) {
    assert.ok(html.includes(stop), `missing verified map stop: ${stop}`);
  }

  assert.doesNotMatch(html, /\["鎌倉高校前平交道",35\.3067,139\.5008\]/);
  assert.doesNotMatch(html, /\["江之島 Sea Candle",35\.2997,139\.4803\]/);
});
