<?php
// Helper bersama untuk penyimpanan dan validasi tugas siswa
date_default_timezone_set('Asia/Jakarta');

define('DATA_FILE', __DIR__ . '/../data/submissions.json');
define('UPLOAD_DIR', __DIR__ . '/../uploads');
define('MAX_FILE_BYTES', 15 * 1024 * 1024); // 15 MB

function json_response(int $status, array $payload): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

function read_submissions(): array {
    if (!file_exists(DATA_FILE)) {
        return [];
    }
    $fp = fopen(DATA_FILE, 'r');
    if (!$fp) {
        return [];
    }
    flock($fp, LOCK_SH);
    $raw = stream_get_contents($fp);
    flock($fp, LOCK_UN);
    fclose($fp);

    $decoded = json_decode($raw ?: '[]', true);
    return is_array($decoded) ? $decoded : [];
}

function write_submissions(array $items): bool {
    if (!is_dir(dirname(DATA_FILE))) {
        mkdir(dirname(DATA_FILE), 0755, true);
    }
    $fp = fopen(DATA_FILE, 'c+');
    if (!$fp) {
        return false;
    }
    if (!flock($fp, LOCK_EX)) {
        fclose($fp);
        return false;
    }
    ftruncate($fp, 0);
    rewind($fp);
    $ok = fwrite($fp, json_encode(array_values($items), JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT)) !== false;
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    return $ok;
}

function slug_safe(string $text): string {
    $clean = preg_replace('/[^A-Za-z0-9_-]+/', '-', trim($text));
    $clean = trim((string) $clean, '-_');
    return $clean !== '' ? substr($clean, 0, 50) : 'file';
}

function allowed_extensions(): array {
    return ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'zip', 'rar', 'txt', 'py', 'html', 'css', 'js', 'jpg', 'jpeg', 'png'];
}
