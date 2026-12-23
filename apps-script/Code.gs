/**
 * 新春闖關：把各台平板的「開始／過關」紀錄收進這份試算表。
 * 貼到「擴充功能 → Apps Script」，部署成網頁應用程式（說明見 說明.md）。
 */
const SHEET_NAME = "紀錄";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const rows = JSON.parse(e.postData.contents || "[]");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(["時間", "日期", "平板", "關卡", "事件", "秒數"]);
    const NAMES = { start: "開始", done: "過關", gold: "找到金福袋" };
    const values = rows.map(r => [r.ts, r.date, r.device, r.stage, NAMES[r.event] || r.event, r.seconds]);
    if (values.length) sh.getRange(sh.getLastRow() + 1, 1, values.length, 6).setValues(values);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
