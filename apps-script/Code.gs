// ТехЁс → Google Sheet: сурагчдын үнэлгээний дүнг мөр мөрөөр бичнэ.
// Анги бүр тусдаа хуудсанд (tab) орно.
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var name = String(d['class'] || 'Дүн').replace(/[\[\]\*\?\/\\:]/g, ' ').slice(0, 90);
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    var head = ['Огноо', 'Сурагч', 'Анги, бүлэг', 'Үнэлгээ', 'Төрөл', 'Сонгох (зөв)', 'Автомат оноо', 'Дээд оноо', 'Хувь', 'Задгай даалгавар (дээд оноо)', 'Задгай даалгаврын оноо (багш бөглөнө)', 'Задгай хариултууд'];
    if (sh.getLastRow() === 0) {
      sh.appendRow(head);
      sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#e8eaff');
      sh.setFrozenRows(1);
    }
    sh.appendRow([
      new Date(d.time || new Date()), d.student || '', d.cls || '', d.title || '', d.kind || '',
      d.mcOk === null || d.mcOk === undefined ? '' : d.mcOk,
      Number(d.score) || 0, Number(d.max) || 0, d.max ? (Number(d.score) || 0) / Number(d.max) : '',
      Number(d.openMax) || 0, '', d.open || ''
    ]);
    var r = sh.getLastRow();
    sh.getRange(r, 1).setNumberFormat('yyyy-mm-dd hh:mm');
    sh.getRange(r, 9).setNumberFormat('0%');
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('ТехЁс → Google Sheet холболт ажиллаж байна');
}
