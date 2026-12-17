/**
 * Fuel → Google Sheet sync.
 *
 * Paste this into your "Macros Calculator" sheet (Extensions → Apps Script),
 * then Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone.
 * Copy the Web app URL into Fuel → Settings → Google Sheet sync.
 *
 * Each time you log something, Fuel sends a snapshot and this script rewrites
 * the "Fuel Log" tab. Your other tabs are never touched.
 *
 * Layout of the "Fuel Log" tab (read by the Daily Macros widget):
 *   Row 1  Updated | <time> | Today | <yyyy-mm-dd>
 *   Row 2  Targets | kcal | protein | carbs | fat
 *   Row 4  Date | Calories | Protein | Carbs | Fat | Drinks | Alcohol   (A:G, newest day first)
 *          Time | Meal | Food | Calories | Protein | Carbs | Fat        (I:O, today's items)
 */
const TAB = 'Fuel Log';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
    sh.clearContents();
    sh.getRange(1, 1, Math.max(sh.getMaxRows(), 60), 15).setNumberFormat('@');

    const T = d.targets || {};
    sh.getRange(1, 1, 2, 5).setValues([
      ['Updated', new Date().toISOString(), 'Today', d.today || '', ''],
      ['Targets', n(T.cal), n(T.p), n(T.c), n(T.f)],
    ]);

    const days = (d.days || []).slice(0, 45).map(x => [x.date, n(x.cal), n(x.p), n(x.c), n(x.f), n(x.drinks), n(x.alc)]);
    sh.getRange(4, 1, 1, 7).setValues([['Date', 'Calories', 'Protein', 'Carbs', 'Fat', 'Drinks', 'Alcohol']]);
    if (days.length) sh.getRange(5, 1, days.length, 7).setValues(days);

    const items = (d.items || []).slice(0, 50).map(x => [x.time, x.meal, x.name, n(x.cal), n(x.p), n(x.c), n(x.f)]);
    sh.getRange(4, 9, 1, 7).setValues([['Time', 'Meal', 'Food', 'Calories', 'Protein', 'Carbs', 'Fat']]);
    if (items.length) sh.getRange(5, 9, items.length, 7).setValues(items);

    sh.getRange('A1:O4').setFontWeight('bold');
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

// Visiting the URL in a browser shows this, so you can check the deployment works.
function doGet() {
  return ContentService.createTextOutput('Fuel sync is ready. Paste this page\'s URL into Fuel → Settings.');
}

function n(v) { return String(Math.round((Number(v) || 0) * 10) / 10); }
