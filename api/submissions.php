<?php
require_once __DIR__ . '/common.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_response(405, ['ok' => false, 'message' => 'Metode harus GET.']);
}

$kelasFilter = trim((string) ($_GET['kelas'] ?? ''));
$jenjangFilter = trim((string) ($_GET['jenjang'] ?? ''));
$search = mb_strtolower(trim((string) ($_GET['q'] ?? '')), 'UTF-8');

$items = read_submissions();
$filtered = array_values(array_filter($items, function ($item) use ($kelasFilter, $jenjangFilter, $search) {
    if ($kelasFilter !== '' && strcasecmp($kelasFilter, 'all') !== 0) {
        if (strcasecmp((string) ($item['kelas'] ?? ''), $kelasFilter) !== 0) {
            return false;
        }
    }
    if ($jenjangFilter !== '' && strcasecmp($jenjangFilter, 'all') !== 0) {
        if (strcasecmp((string) ($item['jenjang'] ?? ''), $jenjangFilter) !== 0) {
            return false;
        }
    }
    if ($search !== '') {
        $haystack = mb_strtolower(
            ($item['nama_siswa'] ?? '') . ' ' .
            ($item['kelas'] ?? '') . ' ' .
            ($item['judul_tugas'] ?? '') . ' ' .
            ($item['original_filename'] ?? ''),
            'UTF-8'
        );
        if (mb_strpos($haystack, $search) === false) {
            return false;
        }
    }
    return true;
}));

json_response(200, [
    'ok' => true,
    'total' => count($filtered),
    'submissions' => $filtered,
]);
