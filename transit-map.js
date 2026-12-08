(function (global) {
  'use strict';

  const st = (zh, ja, en) => Object.freeze({ zh, ja, en });
  const label = (zh, ja, en) => Object.freeze({ zh, ja, en });
  const S = Object.freeze({
    NARITA_1: st('成田機場第1航廈', '成田空港', 'Narita Airport Terminal 1'),
    NARITA_2: st('機場第2航廈', '空港第2ビル', 'Narita Airport Terminal 2·3'),
    TOKYO: st('東京', '東京', 'Tokyo'),
    UENO: st('上野', '上野', 'Ueno'),
    OMIYA: st('大宮', '大宮', 'Omiya'),
    KUMAGAYA: st('熊谷', '熊谷', 'Kumagaya'),
    HONJO_WASEDA: st('本庄早稻田', '本庄早稲田', 'Honjo-Waseda'),
    TAKASAKI: st('高崎', '高崎', 'Takasaki'),
    JOMO_KOGEN: st('上毛高原', '上毛高原', 'Jomo-Kogen'),
    ECHIGO_YUZAWA: st('越後湯澤', '越後湯沢', 'Echigo-Yuzawa'),
    GALA_YUZAWA: st('GALA 湯澤', 'ガーラ湯沢', 'GALA Yuzawa'),
    SHIMBASHI: st('新橋', '新橋', 'Shimbashi'),
    SHIODOME: st('汐留', '汐留', 'Shiodome'),
    TAKESHIBA: st('竹芝', '竹芝', 'Takeshiba'),
    HINODE: st('日之出', '日の出', 'Hinode'),
    SHIBAURA_FUTO: st('芝浦埠頭', '芝浦ふ頭', 'Shibaura-futo'),
    ODAIBA_KAIHINKOEN: st('御台場海濱公園', 'お台場海浜公園', 'Odaiba-kaihinkoen'),
    KAMAKURA: st('鎌倉', '鎌倉', 'Kamakura'),
    WADAZUKA: st('和田塚', '和田塚', 'Wadazuka'),
    YUIGAHAMA: st('由比濱', '由比ヶ浜', 'Yuigahama'),
    HASE: st('長谷', '長谷', 'Hase'),
    GOKURAKUJI: st('極樂寺', '極楽寺', 'Gokurakuji'),
    INAMURAGASAKI: st('稻村崎', '稲村ヶ崎', 'Inamuragasaki'),
    SHICHIRIGAHAMA: st('七里濱', '七里ヶ浜', 'Shichirigahama'),
    KAMAKURAKOKO_MAE: st('鎌倉高校前', '鎌倉高校前', 'Kamakurakoko-mae'),
    KOSHIGOE: st('腰越', '腰越', 'Koshigoe'),
    ENOSHIMA: st('江之島', '江ノ島', 'Enoshima'),
    SHONAN_KAIGAN_KOEN: st('湘南海岸公園', '湘南海岸公園', 'Shonan-kaigan-koen'),
    KUGENUMA: st('鵠沼', '鵠沼', 'Kugenuma'),
    YANAGIKOJI: st('柳小路', '柳小路', 'Yanagikoji'),
    ISHIGAMI: st('石上', '石上', 'Ishigami'),
    FUJISAWA: st('藤澤', '藤沢', 'Fujisawa'),
    KITA_KAMAKURA: st('北鎌倉', '北鎌倉', 'Kita-Kamakura'),
    OFUNA: st('大船', '大船', 'Ofuna'),
    TOTSUKA: st('戶塚', '戸塚', 'Totsuka'),
    HIGASHI_TOTSUKA: st('東戶塚', '東戸塚', 'Higashi-Totsuka'),
    HODOGAYA: st('保土谷', '保土ケ谷', 'Hodogaya'),
    YOKOHAMA: st('橫濱', '横浜', 'Yokohama'),
    KAWASAKI: st('川崎', '川崎', 'Kawasaki'),
    SHIN_KAWASAKI: st('新川崎', '新川崎', 'Shin-Kawasaki'),
    MUSASHI_KOSUGI: st('武藏小杉', '武蔵小杉', 'Musashi-Kosugi'),
    NISHI_OI: st('西大井', '西大井', 'Nishi-Oi'),
    SHINAGAWA: st('品川', '品川', 'Shinagawa'),
    TORANOMON: st('虎之門', '虎ノ門', 'Toranomon'),
    TAMEIKE_SANNO: st('溜池山王', '溜池山王', 'Tameike-sanno'),
    SHIN_NIHOMBASHI: st('新日本橋', '新日本橋', 'Shin-Nihombashi'),
    BAKUROCHO: st('馬喰町', '馬喰町', 'Bakurocho'),
    KINSHICHO: st('錦糸町', '錦糸町', 'Kinshicho'),
    SHIN_KOIWA: st('新小岩', '新小岩', 'Shin-Koiwa'),
    ICHIKAWA: st('市川', '市川', 'Ichikawa'),
    FUNABASHI: st('船橋', '船橋', 'Funabashi'),
    TSUDANUMA: st('津田沼', '津田沼', 'Tsudanuma'),
    INAGE: st('稻毛', '稲毛', 'Inage'),
    CHIBA: st('千葉', '千葉', 'Chiba'),
    HIGASHI_CHIBA: st('東千葉', '東千葉', 'Higashi-Chiba'),
    TSUGA: st('都賀', '都賀', 'Tsuga'),
    YOTSUKAIDO: st('四街道', '四街道', 'Yotsukaido'),
    MONOI: st('物井', '物井', 'Monoi'),
    SAKURA: st('佐倉', '佐倉', 'Sakura'),
    SHISUI: st('酒酒井', '酒々井', 'Shisui'),
    NARITA: st('成田', '成田', 'Narita'),
    KUZUMI: st('久住', '久住', 'Kuzumi'),
    NAMEGAWA: st('滑河', '滑河', 'Namegawa'),
    SHIMOSA_KOZAKI: st('下總神崎', '下総神崎', 'Shimosa-Kozaki'),
    OTO: st('大戶', '大戸', 'Oto'),
    SAWARA: st('佐原', '佐原', 'Sawara'),
  });
  const joetsuStations = [S.TOKYO, S.UENO, S.OMIYA, S.KUMAGAYA, S.HONJO_WASEDA, S.TAKASAKI, S.JOMO_KOGEN, S.ECHIGO_YUZAWA];
  const yurikamomeStations = [S.SHIMBASHI, S.SHIODOME, S.TAKESHIBA, S.HINODE, S.SHIBAURA_FUTO, S.ODAIBA_KAIHINKOEN];

  const transitByDay = [
    [
      {
        id: 'nex-narita-tokyo', event: 5, from: 1, to: 2,
        time: '08:45–09:50', title: '成田機場 → 東京站',
        line: 'JR 成田特快 N’EX', color: '#d71920', direction: '東京方向',
        stations: [S.NARITA_1, S.NARITA_2, S.TOKYO],
        note: '以直達東京的建議班次呈現；實際停靠站以購票班次為準。',
      },
      {
        id: 'joetsu-tokyo-yuzawa', event: 6, from: 2, to: 3,
        time: '10:40–12:05', title: '東京站 → 越後湯澤站',
        line: 'JR 上越新幹線', color: '#1f5a91', direction: '新潟方向',
        stations: joetsuStations,
        transfers: [{ at: S.OMIYA, line: label('東北・北陸新幹線', '東北・北陸新幹線', 'Tohoku / Hokuriku Shinkansen'), color: '#2b8a4b' }],
        note: '顯示路線上的所有車站；實際列車可能跳站。',
      },
    ],
    [
      {
        id: 'gala-shuttle-out', event: 1, from: 1, to: 2,
        time: '08:00–08:25', title: '越後湯澤站 → GALA 湯澤',
        line: 'GALA 免費接駁巴士', color: '#b78b00', direction: 'GALA 湯澤方向',
        stations: [S.ECHIGO_YUZAWA, S.GALA_YUZAWA], note: '接駁巴士站牌與中途停靠以當日公告為準。',
      },
      {
        id: 'gala-shuttle-back', event: 6, from: 2, to: 1,
        time: '16:10–17:00', title: 'GALA 湯澤 → 越後湯澤站',
        line: 'GALA 免費接駁巴士', color: '#b78b00', direction: '越後湯澤站方向',
        stations: [S.GALA_YUZAWA, S.ECHIGO_YUZAWA], note: '接駁巴士站牌與中途停靠以當日公告為準。',
      },
    ],
    [
      {
        id: 'gala-shuttle-second-day', event: 1, from: 1, to: 2,
        time: '08:30–09:00', title: '越後湯澤站 → GALA 湯澤',
        line: 'GALA 免費接駁巴士', color: '#b78b00', direction: 'GALA 湯澤方向',
        stations: [S.ECHIGO_YUZAWA, S.GALA_YUZAWA], note: '上午滑雪取消時，這段交通也一併取消。',
      },
      {
        id: 'joetsu-yuzawa-tokyo', event: 5, from: 1, to: 3,
        time: '13:00–14:30', title: '越後湯澤站 → 東京站',
        line: 'JR 上越新幹線', color: '#1f5a91', direction: '東京方向',
        stations: joetsuStations.slice().reverse(),
        transfers: [{ at: S.OMIYA, line: label('東北・北陸新幹線', '東北・北陸新幹線', 'Tohoku / Hokuriku Shinkansen'), color: '#2b8a4b' }],
        note: '顯示路線上的所有車站；實際列車可能跳站。',
      },
      {
        id: 'tokyo-to-hotel-pending', event: 6, from: 3, to: 4,
        time: '14:30–15:20', title: '東京站 → 東京市區住宿',
        line: '住宿交通待確認', color: '#77888d', direction: '待確認', stations: [], pending: true,
        note: '住宿確定後更新起站、路線、轉乘與沿途各站。',
      },
      {
        id: 'yurikamome-out', event: 10, from: 7, to: 6,
        time: '20:30–21:30', title: '新橋站 → 台場海濱公園站',
        line: '百合海鷗線', color: '#0096c7', direction: '豐洲方向',
        stations: yurikamomeStations,
        transfers: [{ at: S.SHIMBASHI, line: label('JR／東京 Metro／都營淺草線', 'JR線／東京メトロ／都営浅草線', 'JR / Tokyo Metro / Toei Asakusa Line'), color: '#6e7b80' }],
        note: '住宿到新橋的前段交通，待住宿確定後補上。',
      },
      {
        id: 'yurikamome-back', event: 13, from: 6, to: 7,
        time: '00:10–01:30', title: '台場海濱公園站 → 新橋站',
        line: '百合海鷗線臨時列車', color: '#0096c7', direction: '新橋方向',
        stations: yurikamomeStations.slice().reverse(),
        note: '跨年臨時列車及停靠方式以當晚官方公告為準。',
      },
    ],
    [
      {
        id: 'hotel-to-zoshigaya-pending', event: 0, from: 0, to: 1,
        time: '08:00–08:50', title: '東京市區住宿 → 雜司谷',
        line: '市區電車待確認', color: '#77888d', direction: '待確認', stations: [], pending: true,
        note: '住宿確定後更新起站、路線、轉乘與沿途各站。',
      },
      {
        id: 'ikebukuro-hotel-pending', event: 8, from: 6, to: 0,
        time: '18:30–19:30', title: '池袋 → 東京市區住宿',
        line: '市區電車待確認', color: '#77888d', direction: '待確認', stations: [], pending: true,
        note: '住宿確定後更新終站、路線、轉乘與沿途各站。',
      },
    ],
    [
      {
        id: 'hotel-to-kamakura-pending', event: 0, from: 0, to: 2,
        time: '06:20–07:20', title: '東京市區住宿 → 鎌倉站',
        line: 'JR 橫須賀線（市區起點待確認）', color: '#1976a3', direction: '久里濱方向', stations: [], pending: true,
        note: '住宿確定後更新前段路線；若住新橋，將補上橫須賀線沿途各站。',
      },
      {
        id: 'kamakura-hase', event: 1, from: 2, to: 3,
        time: '07:20–07:45', title: '鎌倉站 → 長谷站',
        line: '江之電', color: '#168b67', direction: '藤澤方向',
        stations: [S.KAMAKURA, S.WADAZUKA, S.YUIGAHAMA, S.HASE],
        transfers: [{ at: S.KAMAKURA, line: label('JR 橫須賀線', 'JR横須賀線', 'JR Yokosuka Line'), color: '#1976a3' }],
        note: '預留正月轉乘與排隊時間；沿途各站完整列出。',
      },
      {
        id: 'hase-kamakurakokomae', event: 4, from: 3, to: 6,
        time: '09:45–10:05', title: '長谷站 → 鎌倉高校前站',
        line: '江之電', color: '#168b67', direction: '藤澤方向',
        stations: [S.HASE, S.GOKURAKUJI, S.INAMURAGASAKI, S.SHICHIRIGAHAMA, S.KAMAKURAKOKO_MAE],
        note: '沿途各站完整列出；正月實際車程依候車人潮調整。',
      },
      {
        id: 'kamakurakokomae-enoshima', event: 6, from: 6, to: 7,
        time: '10:45–11:00', title: '鎌倉高校前站 → 江之島站',
        line: '江之電', color: '#168b67', direction: '藤澤方向',
        stations: [S.KAMAKURAKOKO_MAE, S.KOSHIGOE, S.ENOSHIMA],
        note: '江之島站下車後步行前往江之島；不要搭到湘南江之島單軌站。',
      },
      {
        id: 'enoshima-fujisawa', event: 11, from: 7, to: 11,
        time: '19:05–19:25', title: '江之島站 → 藤澤站',
        line: '江之電', color: '#168b67', direction: '藤澤方向',
        stations: [S.ENOSHIMA, S.SHONAN_KAIGAN_KOEN, S.KUGENUMA, S.YANAGIKOJI, S.ISHIGAMI, S.FUJISAWA],
        note: '下山與步行回江之島站的時間已包含在行程緩衝內。',
      },
      {
        id: 'fujisawa-shimbashi', event: 11, from: 11, to: 1,
        time: '19:30–20:20', title: '藤澤站 → 新橋站',
        line: 'JR 東海道線', color: '#f68b1f', direction: '東京方向',
        stations: [S.FUJISAWA, S.OFUNA, S.TOTSUKA, S.YOKOHAMA, S.KAWASAKI, S.SHINAGAWA, S.SHIMBASHI],
        transfers: [{ at: S.FUJISAWA, line: label('江之電轉乘 JR', '江ノ電からJRへ乗換', 'Transfer from Enoden to JR'), color: '#168b67' }],
        note: '以東海道線普通列車完整停靠站呈現；實際班次以當日資訊為準。',
      },
      {
        id: 'shimbashi-akasaka', event: 12, from: 1, to: 12,
        time: '20:20–20:45', title: '新橋站 → 赤坂',
        line: '東京Metro銀座線', color: '#f39700', direction: '澀谷方向',
        stations: [S.SHIMBASHI, S.TORANOMON, S.TAMEIKE_SANNO],
        transfers: [{ at: S.TAMEIKE_SANNO, line: label('南北線／步行至赤坂', '南北線／赤坂まで徒歩', 'Namboku Line / walk to Akasaka'), color: '#00ada9' }],
        note: '溜池山王站下車後步行前往 NIKUGEN 赤坂。',
      },
      {
        id: 'akasaka-hotel-pending', event: 13, from: 12, to: 0,
        time: '22:15–22:55', title: '赤坂 → 東京市區住宿',
        line: '市區電車待確認', color: '#77888d', direction: '待確認', stations: [], pending: true,
        note: '住宿確定後更新終站、路線、轉乘與沿途各站。',
      },
    ],
    [
      {
        id: 'hotel-to-tokyo-pending', event: 1, from: 0, to: 1,
        time: '06:45–07:00', title: '東京市區住宿 → 東京站',
        line: '市區電車待確認', color: '#77888d', direction: '東京站方向', stations: [], pending: true,
        note: '住宿確定後更新起站、轉乘與沿途各站。',
      },
      {
        id: 'tokyo-chiba', event: 1, from: 1, to: 2,
        time: '07:00–07:40', title: '東京站 → 千葉站',
        line: 'JR 總武快速線', color: '#f4b23b', direction: '千葉方向',
        stations: [S.TOKYO, S.SHIN_NIHOMBASHI, S.BAKUROCHO, S.KINSHICHO, S.SHIN_KOIWA, S.ICHIKAWA, S.FUNABASHI, S.TSUDANUMA, S.INAGE, S.CHIBA],
        note: '列出總武快速線此區間各站；實際班次及轉乘時間出發前重查。',
      },
      {
        id: 'chiba-narita', event: 1, from: 1, to: 2,
        time: '07:40–08:25', title: '千葉站 → 成田站',
        line: 'JR 總武本線／成田線', color: '#00a7e1', direction: '成田方向',
        stations: [S.CHIBA, S.HIGASHI_CHIBA, S.TSUGA, S.YOTSUKAIDO, S.MONOI, S.SAKURA, S.SHISUI, S.NARITA],
        note: '列出普通列車路線各站；部分班次可能需要在千葉或成田轉車。',
      },
      {
        id: 'narita-sawara', event: 1, from: 1, to: 2,
        time: '08:25–09:05', title: '成田站 → 佐原站',
        line: 'JR 成田線', color: '#00a7e1', direction: '銚子方向',
        stations: [S.NARITA, S.KUZUMI, S.NAMEGAWA, S.SHIMOSA_KOZAKI, S.OTO, S.SAWARA],
        note: '時刻為行程目標區間；實際轉乘及班次出發前重查，必要時提前離開住宿。',
      },
      {
        id: 'sawara-narita', event: 7, from: 2, to: 1,
        time: '14:30–15:15', title: '佐原站 → 成田站',
        line: 'JR 成田線', color: '#00a7e1', direction: '成田方向',
        stations: [S.SAWARA, S.OTO, S.SHIMOSA_KOZAKI, S.NAMEGAWA, S.KUZUMI, S.NARITA],
        note: '最晚 14:30 離開佐原；實際班次若更早，行程一併提前。',
      },
      {
        id: 'narita-chiba', event: 7, from: 2, to: 1,
        time: '15:15–16:00', title: '成田站 → 千葉站',
        line: 'JR 成田線／總武本線', color: '#00a7e1', direction: '千葉方向',
        stations: [S.NARITA, S.SHISUI, S.SAKURA, S.MONOI, S.YOTSUKAIDO, S.TSUGA, S.HIGASHI_CHIBA, S.CHIBA],
        note: '列出普通列車路線各站；以當日轉乘搜尋結果為準。',
      },
      {
        id: 'chiba-tokyo', event: 7, from: 2, to: 1,
        time: '16:00–16:40', title: '千葉站 → 東京站',
        line: 'JR 總武快速線', color: '#f4b23b', direction: '東京方向',
        stations: [S.CHIBA, S.INAGE, S.TSUDANUMA, S.FUNABASHI, S.ICHIKAWA, S.SHIN_KOIWA, S.KINSHICHO, S.BAKUROCHO, S.SHIN_NIHOMBASHI, S.TOKYO],
        note: '列出總武快速線此區間各站；實際抵達時間依轉乘等待調整。',
      },
      {
        id: 'hotel-haneda-pending', event: 10, from: 0, to: 7,
        time: '19:00–20:30', title: '東京市區住宿 → 羽田機場第3航廈',
        line: '京急線（市區起點待確認）', color: '#00a7db', direction: '羽田機場方向', stations: [], pending: true,
        note: '住宿確定後更新起站、直通班次、轉乘與沿途各站。',
      },
    ],
    [],
  ];

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

  const safeColor = value => /^#[0-9a-f]{6}$/i.test(value) ? value : '#61747a';

  function renderRailDiagram(route) {
    if (route.pending || !route.stations.length) {
      return `<p class="transit-pending">${escapeHtml(route.note)}</p>`;
    }
    const step = 72;
    const height = 60 + (route.stations.length - 1) * step;
    const lineColor = safeColor(route.color);
    const stations = route.stations.map((station, index) => {
      const y = 30 + index * step;
      const endpoint = index === 0 || index === route.stations.length - 1;
      const transfer = (route.transfers || []).find(item => item.at === station || item.at.zh === station.zh);
      const branch = transfer
        ? `<line class="rail-transfer-line" x1="126" y1="${y}" x2="146" y2="${y}" stroke="${safeColor(transfer.color)}"/><text class="rail-transfer-label" x="152" y="${y - 8}"><tspan x="152">${escapeHtml(transfer.line.zh)}</tspan><tspan x="152" dy="12">${escapeHtml(transfer.line.ja)}</tspan><tspan x="152" dy="12">${escapeHtml(transfer.line.en)}</tspan></text>`
        : '';
      const emphasis = endpoint ? ' endpoint-label' : '';
      return `${branch}<circle class="rail-stop${endpoint ? ' endpoint' : ''}" cx="26" cy="${y}" r="${endpoint ? 9 : 6}" fill="var(--white)" stroke="${lineColor}"/><text class="rail-station-zh${emphasis}" x="48" y="${y - 10}">${escapeHtml(station.zh)}</text><text class="rail-station-ja${emphasis}" x="48" y="${y + 5}">${escapeHtml(station.ja)}</text><text class="rail-station-en${emphasis}" x="48" y="${y + 20}">${escapeHtml(station.en)}</text>`;
    }).join('');
    return `<svg class="rail-diagram" viewBox="0 0 300 ${height}" role="img" aria-label="${escapeHtml(route.title)}鐵道路線圖"><line class="rail-main-line" x1="26" y1="30" x2="26" y2="${height - 30}" stroke="${lineColor}"/>${stations}</svg><p class="rail-disclaimer">路線上的車站，不代表列車每站停靠；實際停靠站以選定班次為準。</p>`;
  }

  function renderTransitOverview(routes, dayIndex) {
    if (!routes.length) {
      return '<section class="transit-overview"><h4>當日鐵道路線</h4><p class="transit-empty">這天沒有需要顯示的鐵道路線。</p></section>';
    }
    const cards = routes.map((route, index) => `<details class="transit-route" data-transit-index="${index}"${index === 0 ? ' open' : ''}><summary><span class="transit-time">${escapeHtml(route.time)}</span><span><strong>${escapeHtml(route.title)}</strong><small><i style="--line-color:${safeColor(route.color)}"></i>${escapeHtml(route.line)} · ${escapeHtml(route.direction)}</small></span><span class="transit-toggle" aria-hidden="true">＋</span></summary><div class="transit-route-body">${renderRailDiagram(route)}${route.pending ? '' : `<p class="transit-note">${escapeHtml(route.note || '')}</p>`}</div></details>`).join('');
    return `<section class="transit-overview" aria-labelledby="transit-title-${dayIndex}"><div class="transit-heading"><h4 id="transit-title-${dayIndex}">當日大眾運輸路線</h4><span>共 ${routes.length} 段 · 點選可聚焦地圖</span></div>${cards}</section>`;
  }

  const api = { transitByDay, renderRailDiagram, renderTransitOverview };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.TransitMap = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
