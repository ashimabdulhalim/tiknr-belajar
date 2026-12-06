<?php
require_once __DIR__ . '/common.php';

$id = trim((string) ($_GET['id'] ?? ''));
if ($id === '') {
    http_response_code(400);
    echo 'ID file tidak valid.';
    exit;
}

$items = read_submissions();
$found = null;
foreach ($items as $item) {
    if (($item['id'] ?? '') === $id) {
        $found = $item;
        break;
    }
}

if (!$found) {
    http_response_code(404);
    echo 'File tugas tidak ditemukan.';
    exit;
}

$storedName = basename((string) ($found['stored_filename'] ?? ''));
$filePath = realpath(UPLOAD_DIR . '/' . $storedName);
$uploadBase = realpath(UPLOAD_DIR);

if ($filePath === false || $uploadBase === false || strpos($filePath, $uploadBase) !== 0 || !is_file($filePath)) {
    http_response_code(404);
    echo 'Berkas fisik tidak ditemukan di server.';
    exit;
}

$downloadName = str_replace(["\r", "\n", '"'], '', (string) ($found['original_filename'] ?? $storedName));
$mime = function_exists('mime_content_type') ? (@mime_content_type($filePath) ?: 'application/octet-stream') : 'application/octet-stream';

header('Content-Type: ' . $mime);
header('Content-Length: ' . filesize($filePath));
header('Content-Disposition: attachment; filename="' . $downloadName . '"');
header('X-Content-Type-Options: nosniff');
readfile($filePath);
exit;
