# 私人 Apps Script 清單部署

1. 以要在手機與電腦使用的 Google 帳號開啟試算表 `1AikDZkSKir4rCZ5ZHd-k_MzezOSSQLn4nmXbZacC4dE`。
2. 選擇「擴充功能 → Apps Script」。
3. 以本資料夾的 `Code.gs` 覆蓋同名檔案；新增 HTML 檔 `Checklist`，貼上 `Checklist.html`。
4. 儲存後執行一次 `getChecklistState` 並完成 Google 授權。
5. 選擇「部署 → 新增部署作業 → 網頁應用程式」：
   - 執行身分：我
   - 誰可以存取：僅限我自己
6. 複製 `/exec` 網址，替換網站 `checklist.html` 中兩處 `REPLACE_WITH_DEPLOYMENT_ID`。
7. 確認 iframe 與「另開私人清單」連到完全相同的 `/exec` 網址。

不可改為「任何人」或「知道連結的任何人」。重新部署時使用「管理部署作業 → 編輯 → 新版本」，並保留原本的 `/exec` URL。
