// OMNIAFORE — Google Sheets Inquiry Webhook
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Service', 'Name', 'Email', 'Company', 'Timeline', 'Brief']);
    }
    var p = e.parameter || {};
    sheet.appendRow([
      p.timestamp || new Date().toISOString(),
      p.service || '',
      p.name || '',
      p.email || '',
      p.company || '-',
      p.timeline || '',
      p.brief || ''
    ]);
    return ContentService.createTextOutput(JSON.stringify({ status: 'ok' })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
