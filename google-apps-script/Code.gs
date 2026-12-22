// ============================================================================
// Google Apps Script — Backend Upload Tugas ke Google Drive & Google Sheets
// Ruang Kelas Digital — SMAIT Pesantren Nururrahman
//
// Mendukung 2 mode penyimpanan folder otomatis:
// 1. Jika `drive_folder_id` dikirim dari assets/js/drive-config.js (valid & bukan
//    placeholder "ISI_FOLDER_ID_..."), file disimpan langsung ke Folder ID itu.
// 2. Jika Folder ID belum diisi, script otomatis membuat struktur berjenjang:
//    Tugas TIK - SMAIT Pesantren Nururrahman -> <Kelas> -> <Bab> -> <Tugas>.
//
// Cara deploy & atur Password Guru:
// 1. Buka Google Sheet Anda -> menu Ekstensi -> Apps Script.
// 2. Tempel seluruh isi file ini ke Code.gs lalu Simpan.
// 3. Atur Password Guru (WAJIB agar halaman Rekap Tugas Guru terkunci):
//    - Klik ikon Pengaturan Project (Project Settings) di sidebar kiri.
//    - Gulir ke bagian "Script Properties" -> klik "Add script property".
//    - Property: TEACHER_PASSWORD   |   Value: <password_rahasia_guru>
//    - Simpan Script Properties.
// 4. Klik Terapkan -> Kelola deployment -> Edit -> Versi baru -> Aplikasi web:
//    - Jalankan sebagai: Saya (Me)
//    - Yang memiliki akses: Siapa saja (Anyone)
// 5. Jika sebelumnya sudah pernah deploy, pastikan URL Web App (.../exec)
//    sesuai dengan `googleScriptUrl` di assets/js/drive-config.js.
// ============================================================================

const LEGACY_SHEET_NAME = "Rekap Tugas";
const TASK_SECTION_PREFIX = "📌 ";
const TABLE_HEADERS = [
  "ID",
  "Waktu Unggah",
  "Nama Siswa",
  "Jenjang",
  "Kelas",
  "Kategori / Bab",
  "Judul Tugas",
  "Catatan",
  "Nama File Asli",
  "Ekstensi",
  "Ukuran (Byte)",
  "Drive Folder ID",
  "Drive File ID",
  "Link Google Drive"
];
const ROOT_DRIVE_FOLDER = "Tugas TIK - SMAIT Pesantren Nururrahman";
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_EXTENSIONS = [
  "pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx",
  "zip", "py", "html", "jpg", "jpeg", "png"
];

function sanitizeSheetName(kelas) {
  const cleaned = String(kelas || "Umum")
    .replace(/[\\/?*\[\]:]/g, "-")
    .trim()
    .slice(0, 100);
  return cleaned || "Umum";
}

function getOrCreateClassSheet(ss, kelas) {
  const sheetName = sanitizeSheetName(kelas);
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  return sheet;
}

function buildTaskSectionTitle(bab, judulTugas) {
  const babText = String(bab || "Umum").trim();
  const taskText = String(judulTugas || "Tugas").trim();
  return TASK_SECTION_PREFIX + babText + " — " + taskText;
}

function isSubmissionDataRow(row) {
  const col0 = String(row[0] || "").trim();
  const col2 = String(row[2] || "").trim();
  if (!col0 || col0 === "ID" || col0.indexOf(TASK_SECTION_PREFIX) === 0) {
    return false;
  }
  return col2 !== "";
}

function formatUploadedAtCell(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
  }
  return String(val || "");
}

function styleDataRow(sheet, rowNumber) {
  sheet
    .getRange(rowNumber, 1, 1, TABLE_HEADERS.length)
    .setFontWeight("normal")
    .setBackground(null)
    .setFontColor("#141c31");
}

function appendRowToClassTaskSection(sheet, bab, judulTugas, rowData) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sectionTitle = buildTaskSectionTitle(bab, judulTugas);
    const lastRow = sheet.getLastRow();
    const isFreshSheet = lastRow === 0;

    if (lastRow > 0) {
      const values = sheet.getDataRange().getValues();
      let sectionIdx = -1;
      for (let i = 0; i < values.length; i++) {
        if (String(values[i][0] || "").trim() === sectionTitle) {
          sectionIdx = i;
          break;
        }
      }

      if (sectionIdx !== -1) {
        let lastBlockRow = sectionIdx + 1;
        for (let k = sectionIdx + 1; k < values.length; k++) {
          const cellA = String(values[k][0] || "").trim();
          if (cellA.indexOf(TASK_SECTION_PREFIX) === 0) {
            break;
          }
          if (cellA !== "") {
            lastBlockRow = k + 1;
          }
        }

        if (lastBlockRow >= lastRow) {
          sheet.appendRow(rowData);
          styleDataRow(sheet, sheet.getLastRow());
        } else {
          sheet.insertRowAfter(lastBlockRow);
          const targetRow = lastBlockRow + 1;
          sheet.getRange(targetRow, 1, 1, rowData.length).setValues([rowData]);
          styleDataRow(sheet, targetRow);
        }
        return;
      }

      sheet.appendRow([""]);
    }

    sheet.appendRow([sectionTitle]);
    const bannerRow = sheet.getLastRow();
    sheet
      .getRange(bannerRow, 1, 1, TABLE_HEADERS.length)
      .setBackground("#0d1734")
      .setFontColor("#ffffff")
      .setFontWeight("bold");

    sheet.appendRow(TABLE_HEADERS);
    const headerRow = sheet.getLastRow();
    sheet
      .getRange(headerRow, 1, 1, TABLE_HEADERS.length)
      .setBackground("#fcf3e1")
      .setFontColor("#0d1734")
      .setFontWeight("bold");

    sheet.appendRow(rowData);
    styleDataRow(sheet, sheet.getLastRow());

    if (isFreshSheet) {
      sheet.autoResizeColumns(1, 10);
    }
  } finally {
    lock.releaseLock();
  }
}

function readSubmissionsFromSheets(ss, filterKelas, includePrivateFields) {
  const targetKelas = String(filterKelas || "all").trim();
  const useAll = !targetKelas || targetKelas.toLowerCase() === "all";
  let sheetsToRead = [];

  if (useAll) {
    sheetsToRead = ss.getSheets();
  } else {
    const classSheet = ss.getSheetByName(sanitizeSheetName(targetKelas));
    if (classSheet) sheetsToRead.push(classSheet);
    const legacySheet = ss.getSheetByName(LEGACY_SHEET_NAME);
    if (legacySheet && (!classSheet || legacySheet.getSheetId() !== classSheet.getSheetId())) {
      sheetsToRead.push(legacySheet);
    }
  }

  const seenIds = {};
  const results = [];

  for (let s = 0; s < sheetsToRead.length; s++) {
    const sheet = sheetsToRead[s];
    if (sheet.getLastRow() === 0) continue;
    const values = sheet.getDataRange().getValues();
    for (let i = 0; i < values.length; i++) {
      const row = values[i];
      if (!isSubmissionDataRow(row)) continue;

      const rowKelas = String(row[4] || "").trim();
      if (!useAll && rowKelas.toLowerCase() !== targetKelas.toLowerCase()) {
        continue;
      }

      const id = String(row[0] || "").trim();
      const uploadedAt = formatUploadedAtCell(row[1]);
      const dedupeKey = id || (uploadedAt + "|" + String(row[2] || "") + "|" + String(row[8] || ""));
      if (seenIds[dedupeKey]) continue;
      seenIds[dedupeKey] = true;

      const item = {
        id: id,
        uploaded_at: uploadedAt,
        nama_siswa: String(row[2] || ""),
        jenjang: String(row[3] || ""),
        kelas: rowKelas,
        bab: String(row[5] || ""),
        judul_tugas: String(row[6] || ""),
        original_filename: String(row[8] || ""),
        file_ext: String(row[9] || "file"),
        file_size: Number(row[10] || 0)
      };

      if (includePrivateFields) {
        item.catatan = String(row[7] || "");
        item.drive_folder_id = String(row[11] || "");
        item.drive_file_id = String(row[12] || "");
        item.drive_url = String(row[13] || "");
      }

      results.push(item);
    }
  }

  results.sort(function (a, b) {
    return b.uploaded_at.localeCompare(a.uploaded_at);
  });
  return results;
}

// Opsional: Jalankan sekali dari editor Apps Script jika ingin memindahkan data
// lama dari sheet "Rekap Tugas" ke sheet kelas masing-masing.
function rapikanSheetLamaKePerKelas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const legacySheet = ss.getSheetByName(LEGACY_SHEET_NAME);
  if (!legacySheet || legacySheet.getLastRow() <= 1) return;

  const values = legacySheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (!isSubmissionDataRow(row)) continue;
    const kelas = String(row[4] || "Umum").trim();
    const bab = String(row[5] || "Umum").trim();
    const judulTugas = String(row[6] || "Tugas").trim();
    const targetSheet = getOrCreateClassSheet(ss, kelas);
    const normalizedRow = row.slice(0, TABLE_HEADERS.length);
    normalizedRow[1] = formatUploadedAtCell(row[1]);
    appendRowToClassTaskSection(targetSheet, bab, judulTugas, normalizedRow);
  }
}

function sanitizeFolderPart(text, fallback) {
  const cleaned = String(text || "").replace(/[\\/:*?"<>|]/g, "-").trim();
  return cleaned || fallback;
}

function getOrCreateChildFolder(parentFolder, childName) {
  const iter = parentFolder.getFoldersByName(childName);
  return iter.hasNext() ? iter.next() : parentFolder.createFolder(childName);
}

function resolveTargetFolder(driveFolderId, babFolderId, kelas, babFolderName, judulTugas) {
  const trimmedId = String(driveFolderId || "").trim();
  if (trimmedId && trimmedId.indexOf("ISI_FOLDER_ID") !== 0) {
    try {
      return DriveApp.getFolderById(trimmedId);
    } catch (_) {
      // Lanjut ke cek babFolderId atau fallback hierarki otomatis
    }
  }

  const trimmedBabId = String(babFolderId || "").trim();
  if (trimmedBabId && trimmedBabId.indexOf("ISI_FOLDER_ID") !== 0) {
    try {
      const parentBabFolder = DriveApp.getFolderById(trimmedBabId);
      return getOrCreateChildFolder(parentBabFolder, sanitizeFolderPart(judulTugas, "Tugas"));
    } catch (_) {
      // Lanjut ke fallback hierarki otomatis
    }
  }

  const rootIter = DriveApp.getFoldersByName(ROOT_DRIVE_FOLDER);
  const rootFolder = rootIter.hasNext()
    ? rootIter.next()
    : DriveApp.createFolder(ROOT_DRIVE_FOLDER);

  const classFolder = getOrCreateChildFolder(rootFolder, sanitizeFolderPart(kelas, "Umum"));
  const babFolder = getOrCreateChildFolder(classFolder, sanitizeFolderPart(babFolderName, "Umum"));
  return getOrCreateChildFolder(babFolder, sanitizeFolderPart(judulTugas, "Tugas"));
}

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function getTeacherPassword() {
  const props = PropertiesService.getScriptProperties();
  return String(props.getProperty("TEACHER_PASSWORD") || "").trim();
}

function verifyTeacherAuth(passwordInput) {
  const expected = getTeacherPassword();
  if (!expected) {
    return {
      ok: false,
      message: "Password guru belum diatur. Tambahkan Script Property TEACHER_PASSWORD di Apps Script."
    };
  }
  const provided = String(passwordInput || "").trim();
  if (!provided || provided !== expected) {
    return {
      ok: false,
      message: "Password guru salah. Silakan periksa kembali."
    };
  }
  return { ok: true };
}

function handleTeacherSubmissions(data) {
  const auth = verifyTeacherAuth(data.password);
  if (!auth.ok) {
    return jsonOutput({ ok: false, auth_error: true, message: auth.message });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const results = readSubmissionsFromSheets(ss, "all", true);

  return jsonOutput({
    ok: true,
    spreadsheet_url: ss.getUrl(),
    spreadsheet_name: ss.getName(),
    submissions: results
  });
}

function escapeCsvCell(val) {
  const str = String(val === null || val === undefined ? "" : val);
  if (/[",\r\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function handleTeacherExport(data) {
  const auth = verifyTeacherAuth(data.password);
  if (!auth.ok) {
    return jsonOutput({ ok: false, auth_error: true, message: auth.message });
  }

  const format = String(data.format || "xlsx").toLowerCase();
  const filterKelas = String(data.kelas || "all").trim();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMdd_HHmm");

  if (format === "csv") {
    const rows = readSubmissionsFromSheets(ss, filterKelas, true);
    rows.sort(function (a, b) {
      return (
        a.kelas.localeCompare(b.kelas) ||
        a.bab.localeCompare(b.bab) ||
        a.judul_tugas.localeCompare(b.judul_tugas) ||
        b.uploaded_at.localeCompare(a.uploaded_at)
      );
    });
    const csvRows = [TABLE_HEADERS].concat(rows.map(function (r) {
      return [
        r.id,
        r.uploaded_at,
        r.nama_siswa,
        r.jenjang,
        r.kelas,
        r.bab,
        r.judul_tugas,
        r.catatan,
        r.original_filename,
        r.file_ext,
        r.file_size,
        r.drive_folder_id,
        r.drive_file_id,
        r.drive_url
      ];
    }));
    const csvLines = csvRows.map(function (row) {
      return row.map(escapeCsvCell).join(",");
    });
    const csvContent = "\uFEFF" + csvLines.join("\r\n");
    const base64Csv = Utilities.base64Encode(
      Utilities.newBlob(csvContent, "text/csv;charset=utf-8").getBytes()
    );
    const suffix = filterKelas && filterKelas.toLowerCase() !== "all"
      ? "_" + sanitizeSheetName(filterKelas).replace(/\s+/g, "_")
      : "";
    return jsonOutput({
      ok: true,
      filename: "Rekap_Tugas_TIK" + suffix + "_" + stamp + ".csv",
      mime_type: "text/csv;charset=utf-8",
      base64: base64Csv
    });
  }

  if (format === "xlsx") {
    const token = ScriptApp.getOAuthToken();
    const candidates = [
      "https://www.googleapis.com/drive/v3/files/" + ss.getId() + "/export?mimeType=application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "https://docs.google.com/spreadsheets/d/" + ss.getId() + "/export?format=xlsx"
    ];

    let resp = null;
    let lastCode = 0;
    for (let i = 0; i < candidates.length; i++) {
      resp = UrlFetchApp.fetch(candidates[i], {
        headers: { Authorization: "Bearer " + token },
        muteHttpExceptions: true
      });
      lastCode = resp.getResponseCode();
      if (lastCode === 200) {
        break;
      }
    }

    if (!resp || lastCode !== 200) {
      return jsonOutput({
        ok: false,
        message: "Gagal mengekspor Excel (.xlsx) dari Google Sheets (HTTP " + lastCode + "). Pastikan izin Apps Script sudah disetujui saat deployment, atau gunakan Download CSV."
      });
    }
    const base64Xlsx = Utilities.base64Encode(resp.getBlob().getBytes());
    return jsonOutput({
      ok: true,
      filename: "Rekap_Tugas_TIK_" + stamp + ".xlsx",
      mime_type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      base64: base64Xlsx
    });
  }

  return jsonOutput({ ok: false, message: "Format export tidak didukung." });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "";
    if (!raw) {
      return jsonOutput({ ok: false, message: "Data request kosong." });
    }

    const data = JSON.parse(raw);
    const action = String(data.action || "").trim();
    if (action === "teacher_submissions") {
      return handleTeacherSubmissions(data);
    }
    if (action === "teacher_export") {
      return handleTeacherExport(data);
    }
    const namaSiswa = String(data.nama_siswa || "").trim();
    const jenjang = String(data.jenjang || "Kelas XI").trim();
    const kelas = String(data.kelas || "").trim();
    const bab = String(data.bab || "").trim();
    const babFolderName = String(data.drive_folder_name || bab || "Umum").trim();
    const judulTugas = String(data.judul_tugas || "").trim();
    const catatan = String(data.catatan || "").trim();
    const driveFolderId = String(data.drive_folder_id || "").trim();
    const babFolderId = String(data.bab_folder_id || "").trim();
    const fileName = String(data.file_name || "tugas").trim();
    const mimeType = String(data.mime_type || "application/octet-stream").trim();
    const base64Data = String(data.file_base64 || "");

    if (!namaSiswa || !kelas || !bab || !judulTugas || !base64Data) {
      return jsonOutput({
        ok: false,
        message: "Nama lengkap, kelas, kategori/bab, judul tugas, dan file wajib diisi."
      });
    }

    const ext = fileName.indexOf(".") !== -1
      ? fileName.split(".").pop().toLowerCase()
      : "";
    if (ALLOWED_EXTENSIONS.indexOf(ext) === -1) {
      return jsonOutput({
        ok: false,
        message: "Format file tidak didukung. Gunakan PDF, DOCX, PPTX, XLSX, ZIP, PY, HTML, JPG, atau PNG."
      });
    }

    const bytes = Utilities.base64Decode(base64Data);
    if (bytes.length <= 0 || bytes.length > MAX_UPLOAD_BYTES) {
      return jsonOutput({
        ok: false,
        message: "Ukuran file maksimal 15 MB untuk upload ke Google Drive."
      });
    }

    const safeName = namaSiswa.replace(/[^a-zA-Z0-9_-]+/g, "_");
    const safeClass = kelas.replace(/[^a-zA-Z0-9_-]+/g, "_");
    const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMdd_HHmmss");
    const storedFileName = stamp + "_" + safeClass + "_" + safeName + "_" + fileName;

    const targetFolder = resolveTargetFolder(driveFolderId, babFolderId, kelas, babFolderName, judulTugas);
    const resolvedFolderId = targetFolder.getId();
    const blob = Utilities.newBlob(bytes, mimeType, storedFileName);
    const driveFile = targetFolder.createFile(blob);
    const driveFileId = driveFile.getId();
    const driveUrl = driveFile.getUrl();

    const id = Utilities.getUuid().slice(0, 12);
    const uploadedAt = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const classSheet = getOrCreateClassSheet(ss, kelas);
    appendRowToClassTaskSection(classSheet, bab, judulTugas, [
      id,
      uploadedAt,
      namaSiswa,
      jenjang,
      kelas,
      bab,
      judulTugas,
      catatan,
      fileName,
      ext,
      bytes.length,
      resolvedFolderId,
      driveFileId,
      driveUrl
    ]);

    return jsonOutput({
      ok: true,
      submission: {
        id: id,
        uploaded_at: uploadedAt,
        nama_siswa: namaSiswa,
        jenjang: jenjang,
        kelas: kelas,
        bab: bab,
        judul_tugas: judulTugas,
        catatan: catatan,
        original_filename: fileName,
        file_ext: ext,
        file_size: bytes.length
      }
    });
  } catch (err) {
    return jsonOutput({
      ok: false,
      message: "Terjadi kesalahan di server Google Apps Script: " + err.message
    });
  }
}

function doGet(e) {
  try {
    const kelasParam = String((e && e.parameter && e.parameter.kelas) || "all").trim();
    const queryParam = String((e && e.parameter && e.parameter.q) || "").trim().toLowerCase();

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const allRows = readSubmissionsFromSheets(ss, kelasParam, false);
    const results = allRows.filter(function (item) {
      if (!queryParam) return true;
      const haystack = (
        item.nama_siswa + " " +
        item.kelas + " " +
        item.bab + " " +
        item.judul_tugas + " " +
        item.original_filename
      ).toLowerCase();
      return haystack.indexOf(queryParam) !== -1;
    });

    return jsonOutput({ ok: true, submissions: results });
  } catch (err) {
    return jsonOutput({
      ok: false,
      submissions: [],
      message: err.message
    });
  }
}
