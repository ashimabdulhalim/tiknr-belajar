// Ruang Kelas Digital — Portal Pembelajaran & Upload Tugas Siswa
(function () {
  const WA_NUMBER = "6282210497542";
  // Tempel URL Web App Google Apps Script (.../exec) di bawah ini agar upload tugas tersimpan ke Google Drive & Google Sheets
  const GOOGLE_SCRIPT_URL = "";
  const MAX_GDRIVE_BYTES = 10 * 1024 * 1024; // 10 MB

  const MATERI_BY_GRADE = {
    "Kelas XI": [
      {
        id: "xi-bab-1",
        kode: "BAB 01 • BERPIKIR KOMPUTASIONAL",
        judul: "Strategi Algoritmik & Pemecahan Masalah",
        durasi: "35 menit baca + latihan",
        ringkas: "Mempelajari dekomposisi, pengenalan pola, abstraksi, dan algoritma greedy untuk masalah sehari-hari.",
        poin: [
          "Menyederhanakan persoalan kompleks menjadi sub-masalah kecil",
          "Membuat flowchart keputusan dan perulangan",
          "Studi kasus penjadwalan kegiatan kelas & rute tercepat"
        ],
        kontenHtml: `
          <div class="lesson-block">
            <h4>Tujuan Pembelajaran</h4>
            <p>Siswa mampu merancang langkah penyelesaian masalah secara sistematis menggunakan dekomposisi, pola, abstraksi, dan representasi algoritma.</p>
          </div>
          <div class="lesson-block">
            <h4>Ringkasan Materi Inti</h4>
            <p><strong>1. Dekomposisi:</strong> Memecah masalah besar (misalnya menyelenggarakan acara pentas seni kelas XI) menjadi bagian kecil: panitia, anggaran, rundown, dan dokumentasi.</p>
            <p><strong>2. Pengenalan Pola:</strong> Mencari kesamaan antar masalah agar solusi dapat dipakai ulang.</p>
            <p><strong>3. Algoritma Greedy:</strong> Memilih opsi terbaik pada setiap langkah (contoh: memilih pecahan uang kembalian paling sedikit).</p>
          </div>
          <div class="lesson-block">
            <h4>Contoh Pseudocode</h4>
            <pre class="mono" style="background:#080f24;color:#e2e8f0;padding:0.9rem;border-radius:10px;overflow-x:auto;">MULAI
  INPUT nilai_tugas, nilai_ujian
  rata_rata &lt;- (nilai_tugas * 0.4) + (nilai_ujian * 0.6)
  JIKA rata_rata &gt;= 75 MAKA
    TAMPILKAN "Tuntas"
  SELAIN ITU
    TAMPILKAN "Perlu Pendampingan"
SELESAI</pre>
          </div>
          <div class="lesson-block">
            <h4>Tugas Latihan (Upload di Tab Upload Tugas)</h4>
            <p>Buatlah flowchart atau pseudocode sederhana untuk menghitung total belanja kantin siswa dengan diskon 10% jika belanja di atas Rp 50.000, lalu simpan sebagai PDF/DOCX/gambar dan unggah.</p>
          </div>
        `
      },
      {
        id: "xi-bab-2",
        kode: "BAB 02 • PEMROGRAMAN PYTHON",
        judul: "Percabangan, Perulangan & Fungsi Dasar",
        durasi: "45 menit praktik",
        ringkas: "Menulis program Python terstruktur menggunakan kondisi if-elif-else, loop for/while, serta fungsi modular.",
        poin: [
          "Struktur sintaks if, elif, dan else yang bersih",
          "Mengolah daftar nilai siswa dengan perulangan for",
          "Membuat fungsi hitung_rata_rata() yang rapi"
        ],
        kontenHtml: `
          <div class="lesson-block">
            <h4>Tujuan Pembelajaran</h4>
            <p>Siswa mampu menerjemahkan logika algoritma ke dalam bahasa pemrograman Python dan menjalankan program tanpa galat sintaks.</p>
          </div>
          <div class="lesson-block">
            <h4>Contoh Kode Python Kelas XI</h4>
            <pre class="mono" style="background:#080f24;color:#e2e8f0;padding:0.9rem;border-radius:10px;overflow-x:auto;">def status_kelulusan(nilai):
    if nilai >= 85:
        return "Sangat Baik (A)"
    elif nilai >= 75:
        return "Baik / Tuntas (B)"
    else:
        return "Remedial (C)"

daftar_nilai = [88, 76, 92, 70]
for i, n in enumerate(daftar_nilai, start=1):
    print(f"Siswa ke-{i}: {n} -> {status_kelulusan(n)}")</pre>
          </div>
          <div class="lesson-block">
            <h4>Latihan Praktik</h4>
            <p>Modifikasi program di atas agar membaca input nama dan 3 nilai ulangan harian, menghitung rata-ratanya, lalu menyimpan file <code>.py</code> atau tangkapan layar hasilnya untuk diunggah.</p>
          </div>
        `
      },
      {
        id: "xi-bab-3",
        kode: "BAB 03 • ANALISIS DATA",
        judul: "Pengolahan Data & Grafik Spreadsheet",
        durasi: "40 menit praktik",
        ringkas: "Mengolah data survei kelas memakai rumus IF, COUNTIF, VLOOKUP/XLOOKUP, Pivot Table, dan grafik informatif.",
        poin: [
          "Validasi data dan pembersihan tabel",
          "Rumus agregasi bersyarat (SUMIF & COUNTIF)",
          "Menyajikan grafik batang dan garis untuk laporan"
        ],
        kontenHtml: `
          <div class="lesson-block">
            <h4>Rumus Penting yang Wajib Dikuasai</h4>
            <ul class="check-list">
              <li><code>=AVERAGE(B2:B35)</code> — Menghitung rata-rata nilai satu kelas</li>
              <li><code>=COUNTIF(C2:C35, "&gt;=75")</code> — Menghitung jumlah siswa tuntas</li>
              <li><code>=IF(B2&gt;=75, "Tuntas", "Belum Tuntas")</code> — Menentukan status otomatis</li>
              <li><code>=VLOOKUP(A2, TabelReferensi!A:C, 3, FALSE)</code> — Mengambil data dari tabel lain</li>
            </ul>
          </div>
          <div class="lesson-block">
            <h4>Proyek Mini Kelas XI</h4>
            <p>Buatlah rekap data kehadiran atau nilai 10 siswa di Excel / Google Sheets beserta 1 grafik ringkasan, lalu simpan sebagai file <code>.xlsx</code> atau <code>.pdf</code> dan unggah di halaman Upload Tugas.</p>
          </div>
        `
      },
      {
        id: "xi-bab-4",
        kode: "BAB 04 • DESAIN WEB",
        judul: "Membangun Halaman Web dengan HTML & CSS",
        durasi: "50 menit praktik",
        ringkas: "Merancang halaman profil kelas atau portofolio pribadi yang rapi di HP maupun laptop dengan Flexbox & Grid.",
        poin: [
          "Tag semantik HTML5 (header, main, section, footer)",
          "Menata kartu & grid responsif dengan CSS",
          "Menambahkan tautan, gambar, dan tombol interaktif"
        ],
        kontenHtml: `
          <div class="lesson-block">
            <h4>Kerangka Dasar Halaman Web</h4>
            <pre class="mono" style="background:#080f24;color:#e2e8f0;padding:0.9rem;border-radius:10px;overflow-x:auto;">&lt;!DOCTYPE html&gt;
&lt;html lang="id"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Profil Kelas XI&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;header&gt;&lt;h1&gt;Selamat Datang di Web Kelas Kami&lt;/h1&gt;&lt;/header&gt;
  &lt;main&gt;&lt;p&gt;Ini adalah proyek praktik HTML pertama kami.&lt;/p&gt;&lt;/main&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
          </div>
          <div class="lesson-block">
            <h4>Pengumpulan Proyek</h4>
            <p>Kumpulkan file <code>index.html</code> (atau folder proyek dalam format <code>.zip</code>) melalui form Upload File Tugas.</p>
          </div>
        `
      },
      {
        id: "xi-bab-5",
        kode: "BAB 05 • JARINGAN & KEAMANAN",
        judul: "Jaringan Internet, HTTP/HTTPS & Keamanan Akun",
        durasi: "30 menit baca",
        ringkas: "Memahami alur permintaan web, perbedaan HTTP dan HTTPS, serta perlindungan dari phishing.",
        poin: [
          "Peran IP Address, DNS, Router, dan Server",
          "Mengapa enkripsi HTTPS penting saat mengirim tugas/login",
          "Praktik membuat kata sandi kuat & mengaktifkan 2FA"
        ],
        kontenHtml: `
          <div class="lesson-block">
            <h4>Cara Kerja Saat Kamu Membuka Website</h4>
            <p>1. Browser menanyakan alamat IP domain ke server <strong>DNS</strong>.</p>
            <p>2. Browser mengirim permintaan melalui protokol <strong>HTTPS</strong> yang terenkripsi.</p>
            <p>3. Server mengirimkan kode HTML, CSS, dan gambar untuk ditampilkan di layar HP/laptop kamu.</p>
          </div>
          <div class="lesson-block">
            <h4>Checklist Keamanan Siswa</h4>
            <ul class="check-list">
              <li>Selalu cek alamat domain sebelum memasukkan kata sandi</li>
              <li>Gunakan kombinasi huruf besar, kecil, angka, dan simbol minimal 12 karakter</li>
              <li>Jangan membagikan kode OTP kepada siapa pun</li>
            </ul>
          </div>
        `
      },
      {
        id: "xi-bab-6",
        kode: "BAB 06 • LITERASI AI",
        judul: "Dampak Sosial Informatika & Etika AI",
        durasi: "30 menit baca",
        ringkas: "Memanfaatkan kecerdasan buatan secara kritis, jujur secara akademik, dan menjaga etika jejak digital.",
        poin: [
          "Membedakan bantuan belajar AI vs plagiarisme",
          "Memverifikasi fakta dan mengenali informasi keliru",
          "Menjaga hak cipta dan privasi di media sosial"
        ],
        kontenHtml: `
          <div class="lesson-block">
            <h4>Prinsip Bijak Menggunakan AI di Sekolah</h4>
            <ul class="check-list">
              <li>Gunakan AI untuk meminta penjelasan konsep langkah demi langkah</li>
              <li>Selalu pahami dan tulis ulang dengan pemahaman sendiri</li>
              <li>Cek ulang kebenaran data dan cantumkan sumber referensi yang sah</li>
            </ul>
          </div>
        `
      }
    ],
    "Kelas X": [
      {
        id: "x-bab-1",
        kode: "KELAS X • BAB 01",
        judul: "Pengantar Informatika & Sistem Komputer",
        durasi: "30 menit",
        ringkas: "Mengenal perangkat keras, sistem operasi, perangkat lunak aplikasi, dan sistem bilangan biner.",
        poin: ["Hardware, Software & Brainware", "Konversi biner & desimal dasar", "Manajemen file yang rapi"],
        kontenHtml: `<div class="lesson-block"><h4>Materi Kelas X</h4><p>Pelajari cara kerja CPU, RAM, penyimpanan, dan konversi bilangan biner (0 dan 1) yang menjadi dasar semua pemrosesan digital.</p></div>`
      },
      {
        id: "x-bab-2",
        kode: "KELAS X • BAB 02",
        judul: "Algoritma Visual & Pengolah Dokumen",
        durasi: "40 menit",
        ringkas: "Menyusun dokumen ilmiah rapi (daftar isi otomatis) dan logika algoritma pemula.",
        poin: ["Heading & daftar isi otomatis", "Flowchart berurutan & percabangan", "Kolaborasi dokumen cloud"],
        kontenHtml: `<div class="lesson-block"><h4>Praktik Kelas X</h4><p>Gunakan Heading 1 dan Heading 2 pada pengolah kata untuk menghasilkan daftar isi otomatis dalam 2 klik.</p></div>`
      }
    ],
    "Kelas XII": [
      {
        id: "xii-bab-1",
        kode: "KELAS XII • BAB 01",
        judul: "Basis Data & Aplikasi Web Dinamis",
        durasi: "45 menit",
        ringkas: "Merancang tabel relasional, query SQL dasar, serta alur kirim data dari form web ke server.",
        poin: ["Primary key & relasi antar tabel", "Perintah SELECT, INSERT, UPDATE", "Studi kasus sistem pengumpulan tugas"],
        kontenHtml: `<div class="lesson-block"><h4>Materi Kelas XII</h4><p>Memahami bagaimana formulir web mengirimkan data siswa beserta berkas ke server dan menyimpannya secara terstruktur.</p></div>`
      },
      {
        id: "xii-bab-2",
        kode: "KELAS XII • BAB 02",
        judul: "Persiapan Portofolio Digital & Literasi Lanjut",
        durasi: "40 menit",
        ringkas: "Menyusun karya proyek TIK terbaik sebagai portofolio menuju perguruan tinggi atau dunia kerja.",
        poin: ["Dokumentasi proyek perangkat lunak", "Presentasi karya digital yang meyakinkan", "Keamanan data & privasi lanjutan"],
        kontenHtml: `<div class="lesson-block"><h4>Proyek Akhir Kelas XII</h4><p>Kemas proyek web, analisis data, atau program Python terbaikmu menjadi portofolio digital yang siap dipresentasikan.</p></div>`
      }
    ]
  };

  const CLASSES_BY_GRADE = {
    "Kelas X": ["X1", "X2", "X3", "X4", "X5"],
    "Kelas XI": ["XI IPA 1", "XI IPA 2", "XI IPS 1", "XI IPS 2"],
    "Kelas XII": ["XII IPA 1", "XII IPA 2", "XII IPS 1", "XII IPS 2"]
  };

  const LOCAL_STORAGE_KEY = "rkd_static_submissions_v1";

  function hasGoogleBackend() {
    return Boolean(GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.trim().startsWith("https://"));
  }

  function isStaticHosting() {
    return (
      location.hostname.endsWith("github.io") ||
      location.hostname === "tiknururrahman.my.id" ||
      location.hostname === "www.tiknururrahman.my.id" ||
      location.protocol === "file:"
    );
  }

  function fileToBase64(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        const result = typeof reader.result === "string" ? reader.result : "";
        const commaIdx = result.indexOf(",");
        resolve(commaIdx !== -1 ? result.slice(commaIdx + 1) : result);
      };
      reader.onerror = function () {
        reject(new Error("Gagal membaca file dari perangkat Anda."));
      };
      reader.readAsDataURL(file);
    });
  }

  function readLocalSubmissions() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveLocalSubmission(record) {
    const items = readLocalSubmissions();
    items.unshift(record);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  }

  function formatNow() {
    const d = new Date();
    const pad = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(2) + " MB";
  }

  // Jalankan hanya pada halaman yang memiliki root portal
  const portalRoot = document.querySelector("[data-portal-root]");
  if (portalRoot) {
    const params = new URLSearchParams(window.location.search);
    let activeClass = params.get("kelas") || "XI IPS 2";
    let activeGrade = activeClass.startsWith("XII")
      ? "Kelas XII"
      : activeClass.startsWith("XI")
      ? "Kelas XI"
      : activeClass.startsWith("X")
      ? "Kelas X"
      : "Kelas XI";

    const gradeSelect = document.querySelector("[data-grade-select]");
    const classPillsBox = document.querySelector("[data-class-pills]");
    const activeClassLabels = document.querySelectorAll("[data-active-class]");
    const activeGradeLabels = document.querySelectorAll("[data-active-grade]");
    const materiGrid = document.querySelector("[data-portal-materi-grid]");
    const materiCountEl = document.querySelector("[data-materi-count]");
    const submissionCountEl = document.querySelector("[data-submission-count]");
    const submissionTableBody = document.querySelector("[data-submissions-body]");
    const formKelasSelect = document.querySelector("[data-form-kelas]");
    const formJenjangInput = document.querySelector("[data-form-jenjang]");

    // Modal Reader elements
    const readerModal = document.querySelector("[data-reader-modal]");
    const readerTitle = document.querySelector("[data-reader-title]");
    const readerKode = document.querySelector("[data-reader-kode]");
    const readerBody = document.querySelector("[data-reader-body]");
    const readerWa = document.querySelector("[data-reader-wa]");
    const readerDownload = document.querySelector("[data-reader-download]");
    const readerClose = document.querySelector("[data-reader-close]");

    let currentOpenedMateri = null;

    function syncUrl() {
      const url = new URL(window.location.href);
      url.searchParams.set("kelas", activeClass);
      window.history.replaceState({}, "", url.toString());
    }

    function renderClassPills() {
      if (!classPillsBox) return;
      const list = CLASSES_BY_GRADE[activeGrade] || CLASSES_BY_GRADE["Kelas XI"];
      if (!list.includes(activeClass)) {
        activeClass = activeGrade === "Kelas XI" ? "XI IPS 2" : (list[0] || "XI IPS 2");
      }
      classPillsBox.innerHTML = list.map(function (cls) {
        const isActive = cls === activeClass ? " active" : "";
        return '<button type="button" class="class-pill' + isActive + '" data-pick-class="' + escapeHtml(cls) + '">' + escapeHtml(cls) + "</button>";
      }).join("");

      classPillsBox.querySelectorAll("[data-pick-class]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeClass = btn.getAttribute("data-pick-class") || "XI IPS 2";
          syncUrl();
          renderAll();
        });
      });
    }

    function downloadStudySheet(item) {
      const docHtml = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>${escapeHtml(item.judul)} - Ruang Kelas Digital</title>
<style>body{font-family:Segoe UI,Arial,sans-serif;max-width:780px;margin:2rem auto;padding:0 1.25rem;line-height:1.65;color:#141c31;}
h1{color:#0d1734;border-bottom:3px solid #d4942a;padding-bottom:0.5rem;} .meta{color:#68738d;font-size:0.9rem;margin-bottom:1.5rem;}
.lesson-block{background:#faf8f4;border:1px solid #e5e0d5;border-radius:10px;padding:1rem 1.2rem;margin:1rem 0;}</style>
</head><body>
<div class="meta">Ruang Kelas Digital • ${escapeHtml(activeGrade)} (${escapeHtml(activeClass)}) • ${escapeHtml(item.kode)}</div>
<h1>${escapeHtml(item.judul)}</h1>
<p>${escapeHtml(item.ringkas)}</p>
${item.kontenHtml}
<hr><p style="font-size:0.85rem;color:#68738d;">Butuh bimbingan materi ini? Hubungi guru via WhatsApp: 0822-1049-7542</p>
</body></html>`;
      const blob = new Blob([docHtml], { type: "text/html;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Materi_" + item.id + "_" + activeClass.replace(/\s+/g, "-") + ".html";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(a.href);
    }

    function openMateriReader(item) {
      if (!readerModal) return;
      currentOpenedMateri = item;
      if (readerKode) readerKode.textContent = item.kode + " • " + activeClass;
      if (readerTitle) readerTitle.textContent = item.judul;
      if (readerBody) readerBody.innerHTML = item.kontenHtml;
      if (readerWa) {
        const msg = "Halo Guru Ruang Kelas Digital, saya siswa kelas " + activeClass + " ingin bertanya tentang materi: " + item.judul;
        readerWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
      }
      readerModal.classList.add("open");
    }

    if (readerDownload) {
      readerDownload.addEventListener("click", function () {
        if (currentOpenedMateri) downloadStudySheet(currentOpenedMateri);
      });
    }
    if (readerClose && readerModal) {
      readerClose.addEventListener("click", function () {
        readerModal.classList.remove("open");
      });
      readerModal.addEventListener("click", function (e) {
        if (e.target === readerModal) readerModal.classList.remove("open");
      });
    }

    function renderMateri() {
      if (!materiGrid) return;
      const items = MATERI_BY_GRADE[activeGrade] || MATERI_BY_GRADE["Kelas XI"];
      if (materiCountEl) materiCountEl.textContent = items.length + " Modul";

      materiGrid.innerHTML = items.map(function (item) {
        const pointsHtml = item.poin.map(function (p) {
          return "<li>" + escapeHtml(p) + "</li>";
        }).join("");
        return (
          '<article class="card">' +
            '<div class="materi-meta">' +
              '<span class="card-badge mono" style="margin:0;">' + escapeHtml(item.kode) + '</span>' +
              '<span style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">' + escapeHtml(item.durasi) + '</span>' +
            '</div>' +
            '<h3>' + escapeHtml(item.judul) + '</h3>' +
            '<p>' + escapeHtml(item.ringkas) + '</p>' +
            '<ul class="check-list">' + pointsHtml + '</ul>' +
            '<div class="materi-actions">' +
              '<button type="button" class="btn btn-navy btn-sm" data-read-materi="' + escapeHtml(item.id) + '">Baca Materi</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-dl-materi="' + escapeHtml(item.id) + '">Unduh Modul</button>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      materiGrid.querySelectorAll("[data-read-materi]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.getAttribute("data-read-materi");
          const found = items.find(function (m) { return m.id === id; });
          if (found) openMateriReader(found);
        });
      });

      materiGrid.querySelectorAll("[data-dl-materi]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.getAttribute("data-dl-materi");
          const found = items.find(function (m) { return m.id === id; });
          if (found) downloadStudySheet(found);
        });
      });
    }

    async function loadSubmissions() {
      if (!submissionTableBody) return;
      let rows = [];
      let usedStatic = false;
      const usingGoogle = hasGoogleBackend();

      if (usingGoogle) {
        try {
          const res = await fetch(GOOGLE_SCRIPT_URL.trim() + "?kelas=" + encodeURIComponent(activeClass));
          const data = await res.json();
          if (!res.ok || data.ok === false) {
            throw new Error(data.message || "Gagal memuat data Google Sheets.");
          }
          rows = Array.isArray(data.submissions) ? data.submissions : [];
        } catch (err) {
          submissionTableBody.innerHTML =
            '<tr><td colspan="5" style="text-align:center;padding:2rem;color:#991b1b;">Gagal memuat daftar tugas dari Google Sheets: ' +
            escapeHtml(err.message) + "</td></tr>";
          return;
        }
      } else if (!isStaticHosting()) {
        try {
          const res = await fetch("api/submissions.php?kelas=" + encodeURIComponent(activeClass));
          const ctype = res.headers.get("content-type") || "";
          if (!res.ok || !ctype.includes("application/json")) {
            throw new Error("Non-PHP host");
          }
          const data = await res.json();
          rows = Array.isArray(data.submissions) ? data.submissions : [];
        } catch (_) {
          usedStatic = true;
        }
      } else {
        usedStatic = true;
      }

      if (usedStatic) {
        rows = readLocalSubmissions().filter(function (r) {
          return String(r.kelas || "").toLowerCase() === activeClass.toLowerCase();
        });
      }

      if (submissionCountEl) submissionCountEl.textContent = rows.length + " File";

      if (!rows.length) {
        submissionTableBody.innerHTML =
          '<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--text-muted);">Belum ada file tugas terkumpul untuk kelas <strong>' +
          escapeHtml(activeClass) +
          '</strong>. Silakan unggah tugas pertama melalui formulir Upload Tugas!</td></tr>';
        return;
      }

      submissionTableBody.innerHTML = rows.map(function (row) {
        const dlAction = row.drive_url
          ? '<span class="card-badge" style="margin:0;">Tersimpan di Drive ✓</span>'
          : row.local_data_url
          ? '<a class="btn btn-outline btn-sm" href="' + row.local_data_url + '" download="' + escapeHtml(row.original_filename) + '">Unduh</a>'
          : row.id && !usedStatic
          ? '<a class="btn btn-outline btn-sm" href="api/download.php?id=' + encodeURIComponent(row.id) + '">Unduh</a>'
          : '<span style="font-size:0.8rem;color:var(--text-muted);">Tercatat di browser</span>';

        return (
          "<tr>" +
            "<td><strong>" + escapeHtml(row.nama_siswa) + "</strong>" + (row.nis ? "<div style='font-size:0.78rem;color:var(--text-muted);'>NIS: " + escapeHtml(row.nis) + "</div>" : "") + "</td>" +
            "<td>" + escapeHtml(row.judul_tugas) + "</td>" +
            "<td><span class='badge-ext'>" + escapeHtml(row.file_ext) + "</span> " + escapeHtml(row.original_filename) + " <small style='color:var(--text-muted);'>(" + formatBytes(row.file_size) + ")</small></td>" +
            "<td>" + escapeHtml(row.uploaded_at) + "</td>" +
            "<td>" + dlAction + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    function syncFormKelasOptions() {
      if (!formKelasSelect) return;
      const allClasses = [
        ...CLASSES_BY_GRADE["Kelas X"],
        ...CLASSES_BY_GRADE["Kelas XI"],
        ...CLASSES_BY_GRADE["Kelas XII"]
      ];
      formKelasSelect.innerHTML = allClasses.map(function (c) {
        const selected = c === activeClass ? " selected" : "";
        return '<option value="' + escapeHtml(c) + '"' + selected + ">" + escapeHtml(c) + "</option>";
      }).join("");
      if (formJenjangInput) formJenjangInput.value = activeGrade;
    }

    function renderAll() {
      if (gradeSelect) gradeSelect.value = activeGrade;
      renderClassPills();
      activeClassLabels.forEach(function (el) { el.textContent = activeClass; });
      activeGradeLabels.forEach(function (el) { el.textContent = activeGrade; });
      syncFormKelasOptions();
      renderMateri();
      loadSubmissions();
    }

    if (gradeSelect) {
      gradeSelect.addEventListener("change", function () {
        activeGrade = gradeSelect.value;
        const list = CLASSES_BY_GRADE[activeGrade] || [];
        activeClass = activeGrade === "Kelas XI" ? "XI IPS 2" : (list[0] || "XI IPS 2");
        syncUrl();
        renderAll();
      });
    }

    // Tabs switching
    const tabBtns = document.querySelectorAll("[data-portal-tab]");
    const tabPanels = document.querySelectorAll("[data-portal-panel]");
    function activateTab(tabName) {
      tabBtns.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-portal-tab") === tabName);
      });
      tabPanels.forEach(function (p) {
        p.classList.toggle("active", p.getAttribute("data-portal-panel") === tabName);
      });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateTab(btn.getAttribute("data-portal-tab"));
      });
    });

    if (window.location.hash === "#upload-tugas") {
      activateTab("upload");
    } else if (window.location.hash === "#daftar-tugas") {
      activateTab("daftar");
    }

    document.querySelectorAll("[data-jump-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-jump-tab");
        activateTab(target);
        const tabsEl = document.querySelector(".portal-tabs");
        if (tabsEl) tabsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Drag & Drop File Upload + Real Fetch POST ke /api/upload.php
    const uploadForm = document.querySelector("[data-upload-form]");
    const dropzone = document.querySelector("[data-dropzone]");
    const fileInput = document.querySelector("[data-file-input]");
    const fileChip = document.querySelector("[data-file-chip]");
    const uploadStatus = document.querySelector("[data-upload-status]");
    const submitBtn = document.querySelector("[data-upload-submit]");

    function showSelectedFile(file) {
      if (!fileChip) return;
      if (!file) {
        fileChip.style.display = "none";
        fileChip.textContent = "";
        return;
      }
      fileChip.style.display = "inline-flex";
      fileChip.textContent = "📎 " + file.name + " (" + formatBytes(file.size) + ")";
    }

    if (dropzone && fileInput) {
      dropzone.addEventListener("click", function () {
        fileInput.click();
      });
      fileInput.addEventListener("change", function () {
        showSelectedFile(fileInput.files && fileInput.files[0]);
      });
      dropzone.addEventListener("dragover", function (e) {
        e.preventDefault();
        dropzone.classList.add("dragover");
      });
      dropzone.addEventListener("dragleave", function () {
        dropzone.classList.remove("dragover");
      });
      dropzone.addEventListener("drop", function (e) {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          fileInput.files = e.dataTransfer.files;
          showSelectedFile(e.dataTransfer.files[0]);
        }
      });
    }

    if (uploadForm) {
      uploadForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (!fileInput || !fileInput.files || !fileInput.files.length) {
          if (uploadStatus) {
            uploadStatus.className = "upload-status error";
            uploadStatus.textContent = "Silakan pilih file tugas Anda terlebih dahulu.";
          }
          return;
        }

        const fd = new FormData(uploadForm);
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Mengunggah file...";
        }

        try {
          let savedSubmission = null;
          const usingGoogle = hasGoogleBackend();
          let staticMode = !usingGoogle && isStaticHosting();

          if (usingGoogle) {
            const pickedFile = fileInput.files[0];
            if (pickedFile.size > MAX_GDRIVE_BYTES) {
              throw new Error("Ukuran file maksimal 10 MB untuk upload ke Google Drive.");
            }
            const base64Data = await fileToBase64(pickedFile);
            const payload = {
              nama_siswa: String(fd.get("nama_siswa") || ""),
              nis: String(fd.get("nis") || ""),
              jenjang: String(fd.get("jenjang") || "Kelas XI"),
              kelas: String(fd.get("kelas") || activeClass),
              judul_tugas: String(fd.get("judul_tugas") || ""),
              catatan: String(fd.get("catatan") || ""),
              file_name: pickedFile.name,
              mime_type: pickedFile.type || "application/octet-stream",
              file_base64: base64Data
            };
            const res = await fetch(GOOGLE_SCRIPT_URL.trim(), {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
              throw new Error(data.message || "Gagal mengunggah tugas ke Google Drive.");
            }
            savedSubmission = data.submission;
          } else if (!staticMode) {
            const res = await fetch("api/upload.php", { method: "POST", body: fd });
            const ctype = res.headers.get("content-type") || "";
            if (ctype.includes("application/json")) {
              const data = await res.json();
              if (!res.ok || !data.ok) {
                throw new Error(data.message || "Gagal mengunggah tugas.");
              }
              savedSubmission = data.submission;
            } else {
              staticMode = true;
            }
          }

          if (staticMode) {
            const pickedFile = fileInput.files[0];
            const ext = (pickedFile.name.split(".").pop() || "file").toLowerCase();
            let dataUrl = "";
            if (pickedFile.size <= 1.5 * 1024 * 1024) {
              dataUrl = await new Promise(function (resolve) {
                const reader = new FileReader();
                reader.onload = function () { resolve(typeof reader.result === "string" ? reader.result : ""); };
                reader.onerror = function () { resolve(""); };
                reader.readAsDataURL(pickedFile);
              });
            }
            savedSubmission = {
              id: "local-" + Date.now(),
              nama_siswa: String(fd.get("nama_siswa") || ""),
              nis: String(fd.get("nis") || ""),
              jenjang: String(fd.get("jenjang") || "Kelas XI"),
              kelas: String(fd.get("kelas") || activeClass),
              judul_tugas: String(fd.get("judul_tugas") || ""),
              catatan: String(fd.get("catatan") || ""),
              original_filename: pickedFile.name,
              file_size: pickedFile.size,
              file_ext: ext,
              uploaded_at: formatNow(),
              local_data_url: dataUrl
            };
            saveLocalSubmission(savedSubmission);
          }

          if (uploadStatus) {
            uploadStatus.className = "upload-status success";
            if (usingGoogle) {
              uploadStatus.innerHTML =
                "<strong>Berhasil terkumpul!</strong> File <strong>" +
                escapeHtml(savedSubmission.original_filename) +
                "</strong> untuk kelas <strong>" +
                escapeHtml(savedSubmission.kelas) +
                "</strong> sudah tersimpan di Google Drive &amp; tercatat di Google Sheets pada " +
                escapeHtml(savedSubmission.uploaded_at) +
                ".";
            } else if (staticMode) {
              const waMsg = [
                "Halo Guru Ruang Kelas Digital,",
                "Saya telah mengumpulkan tugas:",
                "- Nama: " + savedSubmission.nama_siswa,
                "- Kelas: " + savedSubmission.kelas,
                "- Tugas: " + savedSubmission.judul_tugas,
                "- Nama File: " + savedSubmission.original_filename,
                "Saya lampirkan file tugasnya di chat WhatsApp ini. Terima kasih!"
              ].join("\n");
              const waLink = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waMsg);
              uploadStatus.innerHTML =
                "<strong>Tersimpan di browser!</strong> Karena backend Google Drive/Sheets belum dihubungkan, klik tombol di bawah untuk mengirim file tugas langsung ke WhatsApp Guru:<br>" +
                "<a class='btn btn-wa btn-sm' style='margin-top:0.65rem;' href='" + waLink + "' target='_blank' rel='noopener noreferrer'>Kirim File Tugas ke WhatsApp Guru</a>";
            } else {
              uploadStatus.innerHTML =
                "<strong>Berhasil terkumpul!</strong> File <strong>" +
                escapeHtml(savedSubmission.original_filename) +
                "</strong> untuk kelas <strong>" +
                escapeHtml(savedSubmission.kelas) +
                "</strong> telah tersimpan di server pada " +
                escapeHtml(savedSubmission.uploaded_at) +
                ".";
            }
          }

          activeClass = savedSubmission.kelas;
          syncUrl();
          uploadForm.reset();
          showSelectedFile(null);
          renderAll();
        } catch (err) {
          if (uploadStatus) {
            uploadStatus.className = "upload-status error";
            uploadStatus.textContent = err.message || "Terjadi kesalahan saat mengunggah file.";
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Kirim & Upload Tugas Sekarang";
          }
        }
      });
    }

    renderAll();
  }

  // Halaman Rekap Tugas Guru (/rekap-tugas)
  const teacherRoot = document.querySelector("[data-teacher-root]");
  if (teacherRoot) {
    const classFilter = document.querySelector("[data-teacher-class]");
    const searchBox = document.querySelector("[data-teacher-search]");
    const tbody = document.querySelector("[data-teacher-tbody]");
    const totalEl = document.querySelector("[data-teacher-total]");

    async function fetchAllSubmissions() {
      const kelas = classFilter ? classFilter.value : "all";
      const q = searchBox ? searchBox.value.trim().toLowerCase() : "";
      let rows = [];
      const usingGoogle = hasGoogleBackend();
      let usedStatic = !usingGoogle && isStaticHosting();

      if (usingGoogle) {
        try {
          const res = await fetch(
            GOOGLE_SCRIPT_URL.trim() +
              "?kelas=" + encodeURIComponent(kelas) +
              "&q=" + encodeURIComponent(q)
          );
          const data = await res.json();
          if (!res.ok || data.ok === false) {
            throw new Error(data.message || "Gagal memuat data dari Google Sheets.");
          }
          rows = Array.isArray(data.submissions) ? data.submissions : [];
        } catch (err) {
          tbody.innerHTML =
            '<tr><td colspan="6" style="text-align:center;padding:2rem;color:#991b1b;">Gagal memuat data dari Google Sheets: ' +
            escapeHtml(err.message) + "</td></tr>";
          return;
        }
      } else if (!usedStatic) {
        try {
          const res = await fetch("api/submissions.php?kelas=" + encodeURIComponent(kelas) + "&q=" + encodeURIComponent(q));
          const ctype = res.headers.get("content-type") || "";
          if (!res.ok || !ctype.includes("application/json")) {
            throw new Error("Non-PHP host");
          }
          const data = await res.json();
          rows = Array.isArray(data.submissions) ? data.submissions : [];
        } catch (_) {
          usedStatic = true;
        }
      }

      if (usedStatic) {
        rows = readLocalSubmissions().filter(function (r) {
          const matchKelas = kelas === "all" || String(r.kelas || "").toLowerCase() === kelas.toLowerCase();
          const text = ((r.nama_siswa || "") + " " + (r.kelas || "") + " " + (r.judul_tugas || "") + " " + (r.original_filename || "")).toLowerCase();
          const matchQ = !q || text.includes(q);
          return matchKelas && matchQ;
        });
      }

      if (totalEl) totalEl.textContent = rows.length + " Tugas";

      if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-muted);">Belum ada file tugas yang sesuai filter ini.</td></tr>';
        return;
      }

      tbody.innerHTML = rows.map(function (r) {
        const dlBtn = r.drive_url
          ? "<a class='btn btn-navy btn-sm' href='" + escapeHtml(r.drive_url) + "' target='_blank' rel='noopener noreferrer'>Buka di Drive</a>"
          : r.local_data_url
          ? "<a class='btn btn-navy btn-sm' href='" + r.local_data_url + "' download='" + escapeHtml(r.original_filename) + "'>Unduh File</a>"
          : r.id && !usedStatic
          ? "<a class='btn btn-navy btn-sm' href='api/download.php?id=" + encodeURIComponent(r.id) + "'>Unduh File</a>"
          : "<span style='font-size:0.8rem;color:var(--text-muted);'>Tersimpan di browser</span>";

        return (
          "<tr>" +
            "<td><strong>" + escapeHtml(r.nama_siswa) + "</strong>" + (r.nis ? "<div style='font-size:0.78rem;color:var(--text-muted);'>NIS: " + escapeHtml(r.nis) + "</div>" : "") + "</td>" +
            "<td><span class='card-badge' style='margin:0;'>" + escapeHtml(r.kelas) + "</span></td>" +
            "<td>" + escapeHtml(r.judul_tugas) + (r.catatan ? "<div style='font-size:0.8rem;color:var(--text-muted);'>Catatan: " + escapeHtml(r.catatan) + "</div>" : "") + "</td>" +
            "<td><span class='badge-ext'>" + escapeHtml(r.file_ext) + "</span> " + escapeHtml(r.original_filename) + " <small>(" + formatBytes(r.file_size) + ")</small></td>" +
            "<td>" + escapeHtml(r.uploaded_at) + "</td>" +
            "<td>" + dlBtn + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    if (classFilter) classFilter.addEventListener("change", fetchAllSubmissions);
    if (searchBox) searchBox.addEventListener("input", fetchAllSubmissions);
    fetchAllSubmissions();
  }
})();
