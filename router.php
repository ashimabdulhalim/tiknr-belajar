<?php
// Router untuk PHP Built-in Server agar clean URL seperti /tik-kelas-xi?kelas=XI+IPS+2 berjalan mulus
$uriPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$docRoot = __DIR__;

// Normalisasi path
$cleanPath = '/' . ltrim($uriPath, '/');
if ($cleanPath === '/') {
    include $docRoot . '/index.html';
    return true;
}

// Cek file statis atau skrip PHP langsung
$targetFile = realpath($docRoot . $cleanPath);
if ($targetFile !== false && strpos($targetFile, realpath($docRoot)) === 0 && is_file($targetFile)) {
    return false; // biarkan PHP server menangani file statis atau .php langsung
}

// Mapping clean URL -> .html
$htmlCandidate = realpath($docRoot . $cleanPath . '.html');
if ($htmlCandidate !== false && strpos($htmlCandidate, realpath($docRoot)) === 0 && is_file($htmlCandidate)) {
    header('Content-Type: text/html; charset=UTF-8');
    readfile($htmlCandidate);
    return true;
}

// Fallback 404 sederhana
http_response_code(404);
header('Content-Type: text/html; charset=UTF-8');
echo '<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Halaman Tidak Ditemukan</title></head><body style="font-family:sans-serif;padding:2rem;"><h1>404 - Halaman Tidak Ditemukan</h1><p><a href="/">Kembali ke Beranda Ruang Kelas Digital</a></p></body></html>';
return true;
