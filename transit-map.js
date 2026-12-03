(function (global) {
  'use strict';

  const transitByDay = [
    [
      {
        id: 'nex-narita-tokyo', event: 5, from: 1, to: 2,
        time: '08:45–09:50', title: '成田機場 → 東京站',
        line: 'JR 成田特快 N’EX', color: '#d71920', direction: '東京方向',
        stations: ['成田機場第1航廈', '機場第2航廈', '東京'],
        note: '以直達東京的建議班次呈現；實際停靠站以購票班次為準。',
      },
      {
        id: 'joetsu-tokyo-yuzawa', event: 6, from: 2, to: 3,
        time: '10:40–12:05', title: '東京站 → 越後湯澤站',
        line: 'JR 上越新幹線', color: '#1f5a91', direction: '新潟方向',
        stations: ['東京', '上野', '大宮', '熊谷', '本庄早稻田', '高崎', '上毛高原', '越後湯澤'],
        transfers: [{ at: '大宮', line: '東北・北陸新幹線', color: '#2b8a4b' }],
        note: '顯示路線上的所有車站；實際列車可能跳站。',
      },
    ],
    [
      {
        id: 'gala-shuttle-out', event: 1, from: 1, to: 2,
        time: '08:00–08:25', title: '越後湯澤站 → GALA 湯澤',
        line: 'GALA 免費接駁巴士', color: '#b78b00', direction: 'GALA 湯澤方向',
        stations: ['越後湯澤站', 'GALA 湯澤'], note: '接駁巴士站牌與中途停靠以當日公告為準。',
      },
      {
        id: 'gala-shuttle-back', event: 6, from: 2, to: 1,
        time: '16:10–17:00', title: 'GALA 湯澤 → 越後湯澤站',
        line: 'GALA 免費接駁巴士', color: '#b78b00', direction: '越後湯澤站方向',
        stations: ['GALA 湯澤', '越後湯澤站'], note: '接駁巴士站牌與中途停靠以當日公告為準。',
      },
    ],
    [
      {
        id: 'gala-shuttle-second-day', event: 1, from: 1, to: 2,
        time: '08:30–09:00', title: '越後湯澤站 → GALA 湯澤',
        line: 'GALA 免費接駁巴士', color: '#b78b00', direction: 'GALA 湯澤方向',
        stations: ['越後湯澤站', 'GALA 湯澤'], note: '上午滑雪取消時，這段交通也一併取消。',
      },
      {
        id: 'joetsu-yuzawa-tokyo', event: 5, from: 1, to: 3,
        time: '13:00–14:30', title: '越後湯澤站 → 東京站',
        line: 'JR 上越新幹線', color: '#1f5a91', direction: '東京方向',
        stations: ['越後湯澤', '上毛高原', '高崎', '本庄早稻田', '熊谷', '大宮', '上野', '東京'],
        transfers: [{ at: '大宮', line: '東北・北陸新幹線', color: '#2b8a4b' }],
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
        stations: ['新橋', '汐留', '竹芝', '日之出', '芝浦埠頭', '御台場海濱公園'],
        transfers: [{ at: '新橋', line: 'JR／東京Metro／都營淺草線', color: '#6e7b80' }],
        note: '住宿到新橋的前段交通，待住宿確定後補上。',
      },
      {
        id: 'yurikamome-back', event: 13, from: 6, to: 7,
        time: '00:10–01:30', title: '台場海濱公園站 → 新橋站',
        line: '百合海鷗線臨時列車', color: '#0096c7', direction: '新橋方向',
        stations: ['御台場海濱公園', '芝浦埠頭', '日之出', '竹芝', '汐留', '新橋'],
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
        id: 'hotel-to-kita-kamakura-pending', event: 0, from: 0, to: 2,
        time: '08:30–10:00', title: '東京市區住宿 → 北鎌倉站',
        line: 'JR 橫須賀線（市區起點待確認）', color: '#1976a3', direction: '久里濱方向', stations: [], pending: true,
        note: '住宿確定後更新前段路線；JR 橫須賀線區間將完整列站。',
      },
      {
        id: 'kamakura-hase', event: 2, from: 4, to: 5,
        time: '11:15–12:00', title: '鎌倉站 → 長谷站',
        line: '江之電', color: '#168b67', direction: '藤澤方向',
        stations: ['鎌倉', '和田塚', '由比濱', '長谷'],
        transfers: [{ at: '鎌倉', line: 'JR 橫須賀線', color: '#1976a3' }],
        note: '北鎌倉先搭 JR 到鎌倉，再轉乘江之電。',
      },
      {
        id: 'kamakura-shimbashi', event: 6, from: 4, to: 1,
        time: '16:00–17:30', title: '鎌倉站 → 新橋站',
        line: 'JR 橫須賀線', color: '#1976a3', direction: '東京方向',
        stations: ['鎌倉', '北鎌倉', '大船', '戶塚', '東戶塚', '保土谷', '橫濱', '新川崎', '武藏小杉', '西大井', '品川', '新橋'],
        note: '顯示路線上的所有車站；實際快速運轉資訊以當日班次為準。',
      },
      {
        id: 'shimbashi-akasaka', event: 7, from: 1, to: 10,
        time: '18:30–20:00', title: '新橋站 → 赤坂',
        line: '東京Metro銀座線', color: '#f39700', direction: '澀谷方向',
        stations: ['新橋', '虎之門', '溜池山王'],
        transfers: [{ at: '溜池山王', line: '南北線／赤坂步行', color: '#00ada9' }],
        note: '溜池山王站下車後步行前往 NIKUGEN 赤坂。',
      },
      {
        id: 'akasaka-hotel-pending', event: 8, from: 10, to: 0,
        time: '20:00–20:40', title: '赤坂 → 東京市區住宿',
        line: '市區電車待確認', color: '#77888d', direction: '待確認', stations: [], pending: true,
        note: '住宿確定後更新終站、路線、轉乘與沿途各站。',
      },
    ],
    [
      {
        id: 'shopping-route-pending', event: 1, from: 0, to: 1,
        time: '10:00–18:30', title: '住宿 → 新橋／銀座／東京站',
        line: '採買地點待確認', color: '#77888d', direction: '待確認', stations: [], pending: true,
        note: '住宿確定後更新；最後採買地點也確定後補上完整路線。',
      },
      {
        id: 'hotel-haneda-pending', event: 4, from: 0, to: 2,
        time: '19:30–21:00', title: '東京市區住宿 → 羽田機場第3航廈',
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
    const step = 48;
    const height = 42 + (route.stations.length - 1) * step;
    const lineColor = safeColor(route.color);
    const stations = route.stations.map((station, index) => {
      const y = 22 + index * step;
      const endpoint = index === 0 || index === route.stations.length - 1;
      const transfer = (route.transfers || []).find(item => item.at === station);
      const branch = transfer
        ? `<line class="rail-transfer-line" x1="126" y1="${y}" x2="146" y2="${y}" stroke="${safeColor(transfer.color)}"/><text class="rail-transfer-label" x="152" y="${y + 4}">${escapeHtml(transfer.line)}</text>`
        : '';
      return `${branch}<circle class="rail-stop${endpoint ? ' endpoint' : ''}" cx="26" cy="${y}" r="${endpoint ? 9 : 6}" fill="var(--white)" stroke="${lineColor}"/><text class="rail-station-label${endpoint ? ' endpoint-label' : ''}" x="48" y="${y + 4}">${escapeHtml(station)}</text>`;
    }).join('');
    return `<svg class="rail-diagram" viewBox="0 0 300 ${height}" role="img" aria-label="${escapeHtml(route.title)}鐵道路線圖"><line class="rail-main-line" x1="26" y1="22" x2="26" y2="${height - 20}" stroke="${lineColor}"/>${stations}</svg><p class="rail-disclaimer">路線上的車站，不代表列車每站停靠；實際停靠站以選定班次為準。</p>`;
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
