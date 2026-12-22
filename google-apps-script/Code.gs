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

const SHEET_NAME = "Rekap Tugas";
const ROOT_DRIVE_FOLDER = "Tugas TIK - SMAIT Pesantren Nururrahman";
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_EXTENSIONS = [
  "pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx",
  "zip", "py", "html", "jpg", "jpeg", "png"
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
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
    ]);
    sheet.getRange(1, 1, 1, 14).setFontWeight("bold");
  }
  return sheet;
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
  const sheet = getOrCreateSheet();
  const values = sheet.getDataRange().getValues();
  const results = [];

  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    results.push({
      id: String(row[0] || ""),
      uploaded_at: String(row[1] || ""),
      nama_siswa: String(row[2] || ""),
      jenjang: String(row[3] || ""),
      kelas: String(row[4] || ""),
      bab: String(row[5] || ""),
      judul_tugas: String(row[6] || ""),
      catatan: String(row[7] || ""),
      original_filename: String(row[8] || ""),
      file_ext: String(row[9] || "file"),
      file_size: Number(row[10] || 0),
      drive_url: String(row[13] || "")
    });
  }

  results.reverse();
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
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMdd_HHmm");

  if (format === "csv") {
    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    const csvLines = values.map(function (row) {
      return row.map(escapeCsvCell).join(",");
    });
    const csvContent = "\uFEFF" + csvLines.join("\r\n");
    const base64Csv = Utilities.base64Encode(
      Utilities.newBlob(csvContent, "text/csv;charset=utf-8").getBytes()
    );
    return jsonOutput({
      ok: true,
      filename: "Rekap_Tugas_TIK_" + stamp + ".csv",
      mime_type: "text/csv;charset=utf-8",
      base64: base64Csv
    });
  }

  if (format === "xlsx") {
    const exportUrl = "https://docs.google.com/spreadsheets/d/" + ss.getId() + "/export?format=xlsx";
    const resp = UrlFetchApp.fetch(exportUrl, {
      headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() },
      muteHttpExceptions: true
    });
    const code = resp.getResponseCode();
    if (code !== 200) {
      return jsonOutput({
        ok: false,
        message: "Gagal mengekspor Excel (.xlsx) dari Google Sheets (HTTP " + code + "). Pastikan izin Apps Script sudah disetujui saat deployment, atau gunakan Download CSV."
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

    const sheet = getOrCreateSheet();
    sheet.appendRow([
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

    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    const results = [];

    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      const item = {
        id: String(row[0] || ""),
        uploaded_at: String(row[1] || ""),
        nama_siswa: String(row[2] || ""),
        jenjang: String(row[3] || ""),
        kelas: String(row[4] || ""),
        bab: String(row[5] || ""),
        judul_tugas: String(row[6] || ""),
        original_filename: String(row[8] || ""),
        file_ext: String(row[9] || "file"),
        file_size: Number(row[10] || 0)
      };

      const matchKelas = !kelasParam || kelasParam.toLowerCase() === "all" ||
        item.kelas.toLowerCase() === kelasParam.toLowerCase();
      const haystack = (
        item.nama_siswa + " " +
        item.kelas + " " +
        item.bab + " " +
        item.judul_tugas + " " +
        item.original_filename
      ).toLowerCase();
      const matchQuery = !queryParam || haystack.indexOf(queryParam) !== -1;

      if (matchKelas && matchQuery) {
        results.push(item);
      }
    }

    results.reverse();
    return jsonOutput({ ok: true, submissions: results });
  } catch (err) {
    return jsonOutput({
      ok: false,
      submissions: [],
      message: err.message
    });
  }
}
