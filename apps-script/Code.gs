/**
 * @OnlyCurrentDoc
 */

const TAB_NAME = 'Checklist';
const CHECKLIST_IDS = Object.freeze([
  'flight', 'yuzawa-stay', 'tokyo-stay', 'countdown', 'ski-early',
  'lesson', 'restaurant-newyear', 'restaurant-wagyu', 'narita-transfer',
  'shinkansen-out', 'shinkansen-back', 'gala-operating', 'gala-ticket',
  'gala-rental', 'airport-return', 'pass', 'passport', 'vjw', 'insurance',
  'internet', 'payments', 'offline', 'baggage-quota', 'baggage-purchase',
  'powerbank', 'liquids', 'restricted', 'winter-clothes', 'ski-personal',
  'essentials', 'hotel-luggage', 'newyear-transit', 'newyear-food', 'weather',
  'flight-status',
]);

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Checklist')
    .setTitle('出發準備清單｜東京・湯澤跨年行程')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function checklistSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error('請從指定 Google 試算表的「擴充功能 → Apps Script」建立專案。');
  }
  const sheet = spreadsheet.getSheetByName(TAB_NAME);
  if (!sheet) throw new Error('找不到 Checklist 工作表。');
  return sheet;
}

function checklistRows_(sheet) {
  const count = Math.max(0, sheet.getLastRow() - 1);
  return count ? sheet.getRange(2, 1, count, 2).getValues() : [];
}

function getChecklistState() {
  const allowed = new Set(CHECKLIST_IDS);
  const result = {};
  checklistRows_(checklistSheet_()).forEach(([id, checked]) => {
    if (allowed.has(id)) result[id] = checked === true;
  });
  return result;
}

function saveChecklistItem(id, checked) {
  if (typeof checked !== 'boolean') throw new Error('勾選狀態格式不正確。');
  if (typeof id !== 'string' || !CHECKLIST_IDS.includes(id)) {
    throw new Error('不允許的清單項目。');
  }

  const lock = LockService.getDocumentLock() || LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = checklistSheet_();
    const rows = checklistRows_(sheet);
    const index = rows.findIndex(([rowId]) => rowId === id);
    if (index < 0) throw new Error('清單項目不存在於試算表。');
    sheet.getRange(index + 2, 2, 1, 1).setValues([[checked]]);
    SpreadsheetApp.flush();
    return { id, checked };
  } finally {
    lock.releaseLock();
  }
}
