const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const codePath = path.join(root, 'apps-script', 'Code.gs');
const appHtmlPath = path.join(root, 'apps-script', 'Checklist.html');

function loadServer(initialRows = []) {
  assert.ok(fs.existsSync(codePath), 'apps-script/Code.gs must be versioned with the site');
  const rows = initialRows.map((row) => [...row]);
  let writeCount = 0;
  const sheet = {
    getLastRow: () => rows.length + 1,
    getRange(row, column, rowCount, columnCount) {
      return {
        getValues() {
          return rows.slice(row - 2, row - 2 + rowCount).map((values) =>
            values.slice(column - 1, column - 1 + columnCount),
          );
        },
        setValues(values) {
          writeCount += 1;
          const target = row - 2;
          while (rows.length <= target) rows.push([]);
          values[0].forEach((value, index) => {
            rows[target][column - 1 + index] = value;
          });
        },
      };
    },
  };
  const output = {
    title: '',
    xFrameMode: '',
    setTitle(value) { this.title = value; return this; },
    setXFrameOptionsMode(value) { this.xFrameMode = value; return this; },
  };
  const context = {
    HtmlService: {
      XFrameOptionsMode: { ALLOWALL: 'ALLOWALL' },
      createHtmlOutputFromFile: () => output,
    },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({ getSheetByName: () => sheet }),
      flush: () => {},
    },
    LockService: {
      getDocumentLock: () => ({ waitLock: () => {}, releaseLock: () => {} }),
      getScriptLock: () => null,
    },
    Date,
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(codePath, 'utf8'), context, { filename: codePath });
  return { context, output, rows, getWriteCount: () => writeCount };
}

test('unknown checklist IDs are rejected before any sheet write', () => {
  const server = loadServer();
  assert.throws(
    () => server.context.saveChecklistItem('attacker-created-item', true),
    /不允許|不存在|未知/,
  );
  assert.equal(server.getWriteCount(), 0);
});

test('known checklist IDs update one stable row', () => {
  const server = loadServer([['flight', false, new Date(0)]]);
  assert.deepEqual(
    JSON.parse(JSON.stringify(server.context.saveChecklistItem('flight', true))),
    { id: 'flight', checked: true },
  );
  assert.equal(server.rows.length, 1);
  assert.equal(server.rows[0][0], 'flight');
  assert.equal(server.rows[0][1], true);
});

test('Apps Script HTML explicitly permits iframe hosting', () => {
  const server = loadServer();
  const result = server.context.doGet();
  assert.equal(result.xFrameMode, 'ALLOWALL');
  assert.equal(result.title, '出發準備清單｜東京・湯澤跨年行程');
});

test('Apps Script UI exposes the same 35 stable items accepted by the server', () => {
  assert.ok(fs.existsSync(appHtmlPath), 'apps-script/Checklist.html must be versioned with the site');
  const html = fs.readFileSync(appHtmlPath, 'utf8');
  const ids = [...html.matchAll(/^\['([^']+)'/gm)].map((match) => match[1]);
  assert.equal(ids.length, 35);
  assert.equal(new Set(ids).size, 35);

  const rows = ids.map((id) => [id, false, '', '', '']);
  const server = loadServer(rows);
  ids.forEach((id) => assert.doesNotThrow(() => server.context.saveChecklistItem(id, true)));
  assert.equal(server.getWriteCount(), 35);
});

test('GitHub Pages embeds one private Apps Script URL with a visible fallback', () => {
  const html = fs.readFileSync(path.join(root, 'checklist.html'), 'utf8');
  const iframe = html.match(/<iframe[^>]+src="([^"]+)"[^>]*>/i);
  const fallback = html.match(/<a[^>]+class="[^"]*private-fallback[^"]*"[^>]+href="([^"]+)"[^>]*>/i);
  assert.ok(iframe, 'checklist page needs an iframe');
  assert.ok(fallback, 'checklist page needs a visible new-tab fallback');
  assert.equal(iframe[1], fallback[1]);
  assert.match(iframe[1], /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/);
  assert.match(iframe[0], /title="私人出發準備清單"/);
  assert.match(fallback[0], /target="_blank"/);
  assert.match(html, /第三方 Cookie|登入/);
});

test('homepage routes checklist actions through the protected checklist page', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /href="\.\/checklist\.html"/);
  assert.doesNotMatch(html, /docs\.google\.com\/spreadsheets/);
});
