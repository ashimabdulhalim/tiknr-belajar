<?php
require_once __DIR__ . '/common.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(405, ['ok' => false, 'message' => 'Metode harus POST.']);
}

$nama = trim((string) ($_POST['nama_siswa'] ?? ''));
$jenjang = trim((string) ($_POST['jenjang'] ?? 'Kelas XI'));
$kelas = trim((string) ($_POST['kelas'] ?? ''));
$bab = trim((string) ($_POST['bab'] ?? ''));
$judulTugas = trim((string) ($_POST['judul_tugas'] ?? ''));
$catatan = trim((string) ($_POST['catatan'] ?? ''));

if ($nama === '' || $kelas === '' || $judulTugas === '') {
    json_response(400, ['ok' => false, 'message' => 'Nama siswa, kelas, dan judul tugas wajib diisi.']);
}

if (!isset($_FILES['file_tugas']) || !is_array($_FILES['file_tugas'])) {
    json_response(400, ['ok' => false, 'message' => 'File tugas belum dipilih.']);
}

$file = $_FILES['file_tugas'];
if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    json_response(400, ['ok' => false, 'message' => 'Gagal mengunggah file (kode error: ' . (int) ($file['error'] ?? -1) . ').']);
}

$size = (int) ($file['size'] ?? 0);
if ($size <= 0 || $size > MAX_FILE_BYTES) {
    json_response(400, ['ok' => false, 'message' => 'Ukuran file harus antara 1 byte hingga 15 MB.']);
}

$originalName = basename((string) ($file['name'] ?? 'tugas'));
$ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
if (!in_array($ext, allowed_extensions(), true)) {
    json_response(400, [
        'ok' => false,
        'message' => 'Format file tidak didukung. Gunakan PDF, DOCX, PPTX, XLSX, ZIP, PY, HTML, atau gambar (JPG/PNG).'
    ]);
}

if (!is_dir(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0755, true);
}

$id = bin2hex(random_bytes(6));
$timestampSlug = date('Ymd_His');
$storedName = sprintf(
    '%s_%s_%s_%s.%s',
    $timestampSlug,
    slug_safe($kelas),
    slug_safe($nama),
    substr($id, 0, 6),
    $ext
);

$destPath = UPLOAD_DIR . '/' . $storedName;
if (!move_uploaded_file($file['tmp_name'], $destPath)) {
    json_response(500, ['ok' => false, 'message' => 'Gagal menyimpan file ke server.']);
}

$record = [
    'id' => $id,
    'nama_siswa' => $nama,
    'jenjang' => $jenjang,
    'kelas' => $kelas,
    'bab' => $bab,
    'judul_tugas' => $judulTugas,
    'catatan' => $catatan,
    'original_filename' => $originalName,
    'stored_filename' => $storedName,
    'file_size' => $size,
    'file_ext' => $ext,
    'uploaded_at' => date('Y-m-d H:i:s'),
];

$items = read_submissions();
array_unshift($items, $record);
if (!write_submissions($items)) {
    @unlink($destPath);
    json_response(500, ['ok' => false, 'message' => 'Gagal mencatat data tugas.']);
}

json_response(201, [
    'ok' => true,
    'message' => 'Tugas berhasil diunggah dan tersimpan!',
    'submission' => $record,
]);
