# Ruang Kelas Digital — Portal Pembelajaran TIK

Website pembelajaran Teknologi Informatika (TIK) untuk siswa jenjang SD, SMP, SMA (Kelas X, XI, XII) dengan akses materi pembelajaran, simulasi/upload tugas siswa, serta integrasi konsultasi WhatsApp (`0822-1049-7542`).

## Halaman Utama
- `index.html` — Beranda & akses cepat portal kelas
- `tik-kelas-xi.html` — Portal pembelajaran & upload tugas siswa (mendukung query `?kelas=XI+IPS+2`)
- `rekap-tugas.html` — Halaman rekap pengumpulan tugas untuk guru
- `kelas-tik.html` — Daftar kelas & paket bimbingan TIK
- `materi-tik.html` — Katalog materi & silabus interaktif
- `tentang-kami.html` — Profil, metode belajar & pengajar
- `cara-pesan.html` — Panduan pendaftaran & Tanya Jawab (FAQ)
- `kontak.html` — Informasi WhatsApp, alamat, jam buka & peta lokasi

## Catatan GitHub Pages vs Server PHP Lokal
- **Di GitHub Pages (gratis, hosting statis):** Seluruh halaman, navigasi, materi bacaan, unduhan ringkasan modul, dan pengiriman konfirmasi tugas via WhatsApp berjalan penuh. Karena GitHub Pages tidak menjalankan PHP, daftar tugas tersimpan sementara di browser (`localStorage`) dan langsung menyediakan tombol kirim file tugas ke WhatsApp Guru.
- **Di Server PHP Lokal (`php -S 127.0.0.1:8787 router.php`):** Mendukung penyimpanan file tugas fisik secara nyata ke folder `uploads/` melalui endpoint `api/upload.php`.
