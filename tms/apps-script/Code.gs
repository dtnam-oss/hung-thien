/**
 * TMS - Transport Management System
 * Google Apps Script Backend
 * 
 * Deploy as Web App:
 * 1. Extensions → Apps Script
 * 2. Deploy → New deployment → Web app
 * 3. Execute as: Me | Access: Anyone
 */

const SPREADSHEET_ID = '14uoKnsxkx-n7D8H7UCjIgPxG0fxY-d0WXJKyk-HpGDU';

const SHEETS = {
  chuyen_di: 'chuyen_di',
  khach_hang: 'khach_hang',
  phuong_tien: 'phuong_tien',
  bang_gia: 'bang_gia',
  nhan_vien: 'nhan_vien',
  cau_hinh: 'cau_hinh',
  ke_hoach: 'ke_hoach',
};

function getSheet(name) {
  return SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(name);
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// ─── READ ────────────────────────────────────────────
function readSheet(sheetName) {
  const sheet = getSheet(sheetName);
  if (!sheet) return { success: false, error: `Sheet "${sheetName}" not found` };

  const data = sheet.getDataRange().getValues();
  if (data.length === 0) return { success: true, data: [] };

  const headers = data[0].map(h => String(h).trim());
  const rows = data.slice(1).map((row, idx) => {
    const obj = { _rowIndex: idx + 2 };
    headers.forEach((h, i) => {
      let val = row[i];
      if (val instanceof Date) {
        val = Utilities.formatDate(val, Session.getScriptTimeZone(), "yyyy-MM-dd'T'HH:mm:ss");
      }
      obj[h] = val;
    });
    return obj;
  });

  return { success: true, data: rows, headers };
}

// ─── CREATE ──────────────────────────────────────────
function createRow(sheetName, rowData) {
  const sheet = getSheet(sheetName);
  if (!sheet) return { success: false, error: `Sheet "${sheetName}" not found` };

  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const newRow = headers.map(h => rowData[h] !== undefined ? rowData[h] : '');

  sheet.appendRow(newRow);
  return { success: true, message: 'Row created', id: rowData['Id'] || rowData['id'] };
}

// ─── UPDATE ──────────────────────────────────────────
function updateRow(sheetName, rowIndex, rowData) {
  const sheet = getSheet(sheetName);
  if (!sheet) return { success: false, error: `Sheet "${sheetName}" not found` };

  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const ri = parseInt(rowIndex);

  headers.forEach((h, i) => {
    if (rowData[h] !== undefined) {
      sheet.getRange(ri, i + 1).setValue(rowData[h]);
    }
  });

  return { success: true, message: 'Row updated' };
}

// ─── DELETE ──────────────────────────────────────────
function deleteRow(sheetName, rowIndex) {
  const sheet = getSheet(sheetName);
  if (!sheet) return { success: false, error: `Sheet "${sheetName}" not found` };

  sheet.deleteRow(parseInt(rowIndex));
  return { success: true, message: 'Row deleted' };
}

// ─── NEXT ID ─────────────────────────────────────────
function getNextId(sheetName) {
  const prefixes = {
    chuyen_di: 'CD',
    khach_hang: 'KH',
    phuong_tien: 'PT',
    bang_gia: 'BG',
    nhan_vien: 'NV',
    cau_hinh: 'CH',
    ke_hoach: 'KE',
  };

  const sheet = getSheet(sheetName);
  if (!sheet) return { success: false, error: `Sheet "${sheetName}" not found` };

  const prefix = prefixes[sheetName] || 'XX';
  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return { success: true, nextId: `${prefix}001` };
  }

  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues()
    .map(r => String(r[0]))
    .filter(id => id.startsWith(prefix))
    .map(id => parseInt(id.replace(prefix, ''), 10))
    .filter(n => !isNaN(n));

  const maxNum = ids.length > 0 ? Math.max(...ids) : 0;
  const nextNum = String(maxNum + 1).padStart(3, '0');

  return { success: true, nextId: `${prefix}${nextNum}` };
}

// ─── ROUTES ──────────────────────────────────────────
function doGet(e) {
  const params = e.parameter;
  const action = params.action || 'read';
  const sheet = params.sheet;

  try {
    if (action === 'read' && sheet) {
      return jsonResponse(readSheet(sheet));
    }
    if (action === 'nextId' && sheet) {
      return jsonResponse(getNextId(sheet));
    }
    if (action === 'ping') {
      return jsonResponse({ success: true, message: 'TMS API is alive', timestamp: new Date().toISOString() });
    }
    return jsonResponse({ success: false, error: 'Invalid action. Use: read, nextId, ping' });
  } catch (err) {
    return jsonResponse({ success: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const { action, sheet, data, rowIndex } = body;

    if (!sheet) return jsonResponse({ success: false, error: 'Missing "sheet" parameter' });

    switch (action) {
      case 'create':
        return jsonResponse(createRow(sheet, data));
      case 'update':
        if (!rowIndex) return jsonResponse({ success: false, error: 'Missing "rowIndex"' });
        return jsonResponse(updateRow(sheet, rowIndex, data));
      case 'delete':
        if (!rowIndex) return jsonResponse({ success: false, error: 'Missing "rowIndex"' });
        return jsonResponse(deleteRow(sheet, rowIndex));
      default:
        return jsonResponse({ success: false, error: `Unknown action: ${action}` });
    }
  } catch (err) {
    return jsonResponse({ success: false, error: err.message });
  }
}
