// ============================================================================
// Google Apps Script — Backend Upload Tugas ke Google Drive & Google Sheets
// Ruang Kelas Digital — SMAIT Pesantren Nururrahman
//
// Cara pakai:
// 1. Buat Google Sheet baru di Google Drive Anda.
// 2. Klik menu: Ekstensi (Extensions) -> Apps Script.
// 3. Hapus semua isi Code.gs bawaan, lalu tempel seluruh kode ini dan Simpan.
// 4. Klik Terapkan (Deploy) -> Deployment baru (New deployment).
//    - Jenis: Aplikasi web (Web app)
//    - Jalankan sebagai (Execute as): Saya (Me)
//    - Yang memiliki akses (Who has access): Siapa saja (Anyone)
// 5. Klik Terapkan, izinkan akses Drive & Sheets, lalu salin URL Web App (.../exec).
// ============================================================================

const SHEET_NAME = "Rekap Tugas";
const ROOT_DRIVE_FOLDER = "Tugas TIK - SMAIT Pesantren Nururrahman";
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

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
      "NIS",
      "Jenjang",
      "Kelas",
      "Judul Tugas",
      "Catatan",
      "Nama File Asli",
      "Ekstensi",
      "Ukuran (Byte)",
      "Drive File ID",
      "Link Google Drive"
    ]);
    sheet.getRange(1, 1, 1, 13).setFontWeight("bold");
  }
  return sheet;
}

function getOrCreateClassFolder(kelas) {
  const rootIter = DriveApp.getFoldersByName(ROOT_DRIVE_FOLDER);
  const rootFolder = rootIter.hasNext()
    ? rootIter.next()
    : DriveApp.createFolder(ROOT_DRIVE_FOLDER);

  const safeKelas = String(kelas || "Umum").replace(/[\\/:*?"<>|]/g, "-").trim() || "Umum";
  const subIter = rootFolder.getFoldersByName(safeKelas);
  return subIter.hasNext() ? subIter.next() : rootFolder.createFolder(safeKelas);
}

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "";
    if (!raw) {
      return jsonOutput({ ok: false, message: "Data request kosong." });
    }

    const data = JSON.parse(raw);
    const namaSiswa = String(data.nama_siswa || "").trim();
    const nis = String(data.nis || "").trim();
    const jenjang = String(data.jenjang || "Kelas XI").trim();
    const kelas = String(data.kelas || "").trim();
    const judulTugas = String(data.judul_tugas || "").trim();
    const catatan = String(data.catatan || "").trim();
    const fileName = String(data.file_name || "tugas").trim();
    const mimeType = String(data.mime_type || "application/octet-stream").trim();
    const base64Data = String(data.file_base64 || "");

    if (!namaSiswa || !kelas || !judulTugas || !base64Data) {
      return jsonOutput({
        ok: false,
        message: "Nama siswa, kelas, judul tugas, dan file wajib diisi."
      });
    }

    const bytes = Utilities.base64Decode(base64Data);
    if (bytes.length <= 0 || bytes.length > MAX_UPLOAD_BYTES) {
      return jsonOutput({
        ok: false,
        message: "Ukuran file maksimal 10 MB untuk penyimpanan Google Drive."
      });
    }

    const ext = fileName.indexOf(".") !== -1
      ? fileName.split(".").pop().toLowerCase()
      : "file";
    const safeName = namaSiswa.replace(/[^a-zA-Z0-9_-]+/g, "_");
    const safeClass = kelas.replace(/[^a-zA-Z0-9_-]+/g, "_");
    const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMdd_HHmmss");
    const storedFileName = stamp + "_" + safeClass + "_" + safeName + "_" + fileName;

    const folder = getOrCreateClassFolder(kelas);
    const blob = Utilities.newBlob(bytes, mimeType, storedFileName);
    const driveFile = folder.createFile(blob);
    const driveFileId = driveFile.getId();
    const driveUrl = driveFile.getUrl();

    const id = Utilities.getUuid().slice(0, 12);
    const uploadedAt = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");

    const sheet = getOrCreateSheet();
    sheet.appendRow([
      id,
      uploadedAt,
      namaSiswa,
      nis,
      jenjang,
      kelas,
      judulTugas,
      catatan,
      fileName,
      ext,
      bytes.length,
      driveFileId,
      driveUrl
    ]);

    return jsonOutput({
      ok: true,
      submission: {
        id: id,
        uploaded_at: uploadedAt,
        nama_siswa: namaSiswa,
        nis: nis,
        jenjang: jenjang,
        kelas: kelas,
        judul_tugas: judulTugas,
        catatan: catatan,
        original_filename: fileName,
        file_ext: ext,
        file_size: bytes.length,
        drive_file_id: driveFileId,
        drive_url: driveUrl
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
        nis: String(row[3] || ""),
        jenjang: String(row[4] || ""),
        kelas: String(row[5] || ""),
        judul_tugas: String(row[6] || ""),
        catatan: String(row[7] || ""),
        original_filename: String(row[8] || ""),
        file_ext: String(row[9] || "file"),
        file_size: Number(row[10] || 0),
        drive_file_id: String(row[11] || ""),
        drive_url: String(row[12] || "")
      };

      const matchKelas = !kelasParam || kelasParam.toLowerCase() === "all" ||
        item.kelas.toLowerCase() === kelasParam.toLowerCase();
      const haystack = (item.nama_siswa + " " + item.kelas + " " + item.judul_tugas + " " + item.original_filename).toLowerCase();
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
