(function (global, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.TripChecklist = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const STORAGE_KEY = 'tokyo-yuzawa-checklist-v1';
  const groups=[
{title:'優先預訂與申請',hint:'先確認機票與兩地住宿，再處理跨年活動和滑雪。',items:[
['flight','確認 12/29 去程與 1/4 回程航班','12/28 晚抵達桃園機場；去程 MM620 於 12/29 02:25 起飛，回程 MM859 於 1/4 05:45 從羽田起飛。核對航廈、報到時間與行李額度。','https://www.flypeach.com/tw','優先'],
['yuzawa-stay','Sansan Yuzawa Backpackers 已預訂','12/29 入住、12/31 退房，共 2 晚；¥22,000，實付 NT$4,512（含稅費）。入住 15:00–21:00，10:00 前退房。','https://sansanyuzawa.com/','已完成'],
['tokyo-stay','預訂東京 12/31—1/3 三晚住宿','選擇跨年後能返回的地點，確認晚間入住、行李寄放與取消條件。','https://www3.apahotel.com/en/','優先'],
['countdown','申請 12/31 台場跨年入場票','免費但須事先申請；官方期限 12/10 23:59（日本時間），抽選結果預計約 12/18 以郵件通知。前活動和倒數票要分開申請。','https://tokyo-nighttime-project.jp/en/entry.html','有期限'],
['ski-early','查看 GALA 目前雪票方案','¥4,800 早鳥已於 11/30 23:00（日本時間）截止；現在依官方現售票種核對日期、售價與取消條件。','https://gala.co.jp/winter/','先確認'],
['lesson','預約 12/30 滑雪教練','先選單板或雙板、語言與團體／私人課。官方列有中文課程；價格及 2026/27 可訂時段以預約頁為準。','https://gala.co.jp/winter/school/','優先'],
['restaurant-newyear','預訂 12/31 跨年晚餐','確認餐廳年末營業、單人可訂與用餐結束後到台場的時間。','https://www.princehotels.co.jp/tokyo/','優先'],
['restaurant-wagyu','預訂 1/2 和牛燒肉','確認單人用餐、年始營業、價格與取消規則；以當日行程選定的餐廳為準。','https://www.nikugen.jp/akasaka/','優先']
]},
{title:'交通與滑雪',hint:'依航班落地時間安排，留入境與雪場裝備時間。',items:[
['narita-transfer','確認成田機場到東京的交通','核對落地航廈、N’EX 時刻與接續上越新幹線的轉乘時間。','https://www.jreast.co.jp/en/'],
['shinkansen-out','預訂 12/29 東京 → 越後湯澤新幹線','指定席可在 JR 東日本官網查詢；一般從搭乘日前一個月 10:00（日本時間）開放。','https://www.jreast.co.jp/en/multi/faq/'],
['shinkansen-back','預訂 12/31 越後湯澤 → 東京新幹線','12/31 是返鄉與跨年移動日，先確認滑雪結束、取行李與搭車時間。','https://www.eki-net.com/jreast-train-reservation/Top/Index'],
['gala-operating','查 12/30 與 12/31 GALA 開放和雪況','2026/27 南區關閉；出發前查中央／北區、纜車、接駁車及天氣。','https://gala.co.jp/winter/'],
['gala-ticket','購買 GALA 12/30 雪票，12/31 視是否滑雪再決定','教練費不一定含雪票；依實際課程、天氣和體力決定第二天。','https://gala.co.jp/winter/hours-pricing/'],
['gala-rental','預約雪具與必要雪衣','雪板、雪鞋、雪衣褲、安全帽與護目鏡可能分開租借；手套通常只販售、不出租。一般租借可先網上申請取得 QR code。領取雪鞋時確認不麻、不痛，腳跟明顯浮動就請工作人員換尺寸。','https://gala.co.jp/winter/rental/'],
['airport-return','核對 1/3 東京 → 機場交通與報到時間','最後一天退房、寄行李、取行李和搭機之間預留緩衝。','https://www.jreast.co.jp/en/'],
['pass','比較交通套票與單買車票','以確定的新幹線班次及市區搭乘次數計算；先不要為了套票改動慢旅行程。','https://www.jreast.co.jp/en/multi/pass/']
]},
{title:'證件、支付與網路',hint:'訂妥後整理離線備份與入境資料。',items:[
['passport','確認護照有效、姓名與機票一致','台灣護照免簽適用條件等以日本外務省公告為準。','https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html'],
['vjw','填寫 Visit Japan Web 入境與海關資料','出發前取得 QR code，並在手機備妥護照與住宿資訊。','https://services.digital.go.jp/en/visit-japan-web/guide/'],
['insurance','確認旅遊保險涵蓋滑雪活動','核對醫療、第三人責任、雪場救援／搜索費用、器材損失及取消／延誤保障是否適用。',''],
['internet','準備日本 eSIM／漫遊與備用網路','確認手機支援 eSIM、開通日與抵達後可用的流量。',''],
['payments','準備信用卡、日圓現金和交通 IC 卡','年末部分小店或置物櫃可能需要現金；留一張備用支付方式。',''],
['offline','保存機票、住宿、教練和跨年抽選確認信','將確認號、地址、聯絡方式與車票儲存成離線可讀資料。','']
]},
{title:'行李與登機檢查',hint:'這裡以行程暫列的樂桃航班為例；確定航空公司後要重新核對。',items:[
['baggage-quota','確認實際票種的手提與託運額度','樂桃手提 2 件合計 7 kg、三邊合計 115 cm；託運依票種／加購選項。','https://www.flypeach.com/tw/lm/ai/airports/baggage/carry_on_bag'],
['baggage-purchase','需要託運時提前加購','冬季衣物和回程伴手禮易超重；購買前核對去回程各自額度。','https://www.flypeach.com/tw/lm/ai/airports/baggage/checked_in_bag'],
['powerbank','行動電源放隨身行李，不能託運','樂桃限最多 2 個、每個不超過 160 Wh；放座位旁可見位置，機上不得使用或充電。','https://www.flypeach.com/tw/news/20260414'],
['liquids','把手提液體分裝至 100 ml 以下容器','國際線容器須放入 1 L 透明可封口袋，每人一袋；較大瓶洗漱用品依規定託運。','https://www.flypeach.com/tw/lm/ai/airports/baggage/carry_on_bag'],
['restricted','檢查刀具、噴霧、打火機和電池規定','不要把刀具放手提；煙火等危險物品手提和託運都不行。依航空公司品項表逐項核對。','https://www.flypeach.com/tw/lm/ai/airports/baggage/limited_bag'],
['winter-clothes','準備排汗內層、保暖中層與防水外層','避免棉質衣物和牛仔褲，另備脖圍、防水手套、防滑鞋及乾襪／替換衣物。',''],
['ski-personal','準備滑雪用品並記住雪道安全規則','穿一雙及膝滑雪襪，不要穿兩雙襪子；準備護目鏡、安全帽、防曬及護唇。進入雪道前看上坡、下方滑雪者優先；跌倒後移到側邊，不要停在雪道中央或視線死角，也不要跨越封鎖繩。腿抖或無法穩定煞車就提早休息。','https://gala.co.jp/winter/rental/'],
['essentials','護照、手機、藥品與貴重物品放隨身包','證件和預訂憑證容易取用；滑雪時攜帶水、簡單點心、手機與行動電源。緊急聯絡：GALA 025-785-6444；日本救護車 119。','']
]},
{title:'出發前與當日再確認',hint:'這些事項需靠近日期再看最新公告。',items:[
['hotel-luggage','確認東京住宿寄放行李','Sansan 官方已確認入住日 08:00 起、退房日至 20:00 可免費寄放；貴重物品不可寄放。目前只剩東京住宿的行李規則待確認。','https://sansanyuzawa.com/'],
['newyear-transit','核對 12/31 深夜台場回飯店的交通','活動官方表示散場分流，周邊車站可能擁擠；深夜班次待官方公布。','https://tokyo-nighttime-project.jp/en/entry.html'],
['newyear-food','再次確認 1/1、1/2 餐廳營業和訂位','年始營業可能與平日不同，出發前保留替代用餐地點。',''],
['weather','出發前與滑雪當天查看天氣、雪況與營業公告','雪場和交通可能依天候調整；12/31 上午滑雪可以取消。','https://gala.co.jp/winter/'],
['flight-status','確認兩段航班的報到航廈、行李與航班動態','手機通知、郵件與官方網站都確認一次。','https://www.flypeach.com/tw']
]}
];
  const allowedIds = new Set(groups.flatMap(group => group.items.map(item => item[0])));
  function cleanState(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const result = {};
    for (const [id, checked] of Object.entries(value)) if (allowedIds.has(id) && checked === true) result[id] = true;
    return result;
  }
  function readState(storage) {
    try { const raw = storage.getItem(STORAGE_KEY); return raw ? cleanState(JSON.parse(raw)) : {}; }
    catch { return {}; }
  }
  function writeState(storage, state) {
    try { storage.setItem(STORAGE_KEY, JSON.stringify(cleanState(state))); return true; }
    catch { return false; }
  }
  function updateState(state, id, checked) {
    const next = cleanState(state);
    if (!allowedIds.has(id)) return next;
    if (checked) next[id] = true; else delete next[id];
    return next;
  }
  function setItemState(storage, state, id, checked) {
    const next = updateState(state, id, checked); writeState(storage, next); return next;
  }
  function completedCount(state) { return Object.values(cleanState(state)).filter(Boolean).length; }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
  }
  function start(documentObject, storage) {
    const root = documentObject.querySelector('#groups');
    const progress = documentObject.querySelector('#progress');
    const status = documentObject.querySelector('#storage-status');
    if (!root || !progress || !status) return;
    root.innerHTML = groups.map(group => `<section class="group"><h2>${escapeHtml(group.title)}</h2><p>${escapeHtml(group.hint)}</p>${group.items.map(([id,title,detail,url,tag]) => `<div class="item" data-id="${id}"><input type="checkbox" id="task-${id}"><div><label for="task-${id}">${tag ? `<span class="tag ${tag === '有期限' ? 'urgent' : ''}">${escapeHtml(tag)}</span>` : ''}${escapeHtml(title)}</label><span class="meta">${escapeHtml(detail)} ${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">官方／參考資料 ↗</a>` : ''}</span></div></div>`).join('')}</section>`).join('');
    let state = readState(storage);
    const inputs = [...root.querySelectorAll('input[type="checkbox"]')];
    function render() {
      inputs.forEach(input => {
        const item = input.closest('.item');
        input.checked = state[item.dataset.id] === true;
        item.classList.toggle('done', input.checked);
      });
      progress.textContent = `已完成 ${completedCount(state)} / ${allowedIds.size} 項。`;
    }
    inputs.forEach(input => input.addEventListener('change', () => {
      const id = input.closest('.item').dataset.id;
      const next = updateState(state, id, input.checked);
      if (writeState(storage, next)) {
        state = next; status.textContent = '勾選狀態已儲存在這個瀏覽器。'; status.classList.remove('error');
      } else {
        status.textContent = '瀏覽器無法儲存資料；這次勾選不會保留。'; status.classList.add('error');
      }
      render();
    }));
    render();
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      try { start(document, globalThis.localStorage); }
      catch {
        const status = document.querySelector('#storage-status');
        if (status) { status.textContent = '瀏覽器無法使用本機儲存空間；清單仍可閱讀。'; status.classList.add('error'); }
      }
    });
  }
  return { STORAGE_KEY, groups, readState, writeState, updateState, setItemState, completedCount, start };
});
