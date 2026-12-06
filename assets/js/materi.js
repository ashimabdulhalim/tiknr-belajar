// Ruang Kelas Digital — Hierarki Materi TIK (Kelas XI)
(function () {
  const CANVA_MODULES = [
    {
      id: "pertemuan-1",
      pertemuan: "Pertemuan 1",
      slideCount: "11 Slide",
      judul: "Pengenalan & Navigasi Canva",
      ringkas:
        "Memahami sejarah perkembangan Canva, cara membuat akun Canva Edukasi, 6 fitur kemudahan utama, eksplorasi antarmuka (Side Toolbar, Menu File, Workspace Kanvas), opsi ekspor dokumen, serta alur kerja desain.",
      file: "materi/kelas-xi/bab-1-canva/pertemuan-1-pengenalan-dan-navigasi-canva.pdf",
      fileName: "Pertemuan-1-Pengenalan-dan-Navigasi-Canva.pdf",
      kontenHtml: `
        <div class="lesson-block">
          <h4>1. Sejarah Singkat &amp; Akun Canva Edukasi</h4>
          <p>Canva didirikan pada tahun <strong>2012 oleh Melanie Perkins</strong> di Australia (berawal dari platform tahunan sekolah <em>Fusion Books</em>) untuk mempermudah semua orang membuat desain grafis tanpa keahlian teknis yang rumit.</p>
          <ul class="check-list">
            <li>Buka <strong>canva.com</strong> atau aplikasi Canva di perangkat Anda.</li>
            <li>Daftar / login menggunakan akun Google (disarankan akun <strong>Belajar.id / Email Sekolah</strong>).</li>
            <li>Pilih tujuan penggunaan <strong>Pelajar</strong> agar mendapatkan rekomendasi template yang sesuai.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>2. Eksplorasi Antarmuka (UI) Canva</h4>
          <ul class="check-list">
            <li><strong>Side Toolbar:</strong> Pusat akses <em>Uploads</em> (foto, video, audio), <em>Elements &amp; Photos</em> (bentuk, stiker, grafik, ilustrasi), <em>Text &amp; Media</em>, serta <em>Background &amp; Folders</em>.</li>
            <li><strong>Navigasi &amp; File:</strong> Pengaturan <em>Rename &amp; Save</em> otomatis, <em>Guides &amp; Margins</em> (penggaris, margin, print bleed), <em>Make a Copy</em>, dan <em>Resolve Comments</em> untuk kolaborasi.</li>
            <li><strong>Workspace Kanvas:</strong> Area kerja utama tempat menyusun, merevisi, dan memvisualisasikan desain.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>3. Alur Kerja Desain &amp; Opsi Ekspor</h4>
          <p><strong>Alur Kerja:</strong> 1. Pilih Kanvas → 2. Olah Aset → 3. Edit &amp; AI → 4. Bagikan / Unduh.</p>
          <ul class="check-list">
            <li><strong>PNG:</strong> Gambar kualitas tinggi dan mendukung latar belakang transparan.</li>
            <li><strong>JPG:</strong> Ukuran file ringan untuk berbagi cepat.</li>
            <li><strong>PDF Standard / Print:</strong> Dokumen digital maupun cetak brosur/poster dengan batas <em>bleed</em> presisi.</li>
            <li><strong>MP4 Video / GIF:</strong> Media bergerak untuk video pembelajaran pendek dan animasi.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>4. Refleksi &amp; Tugas Mandiri</h4>
          <p>Lakukan simulasi login menggunakan akun masing-masing, eksplorasi antarmuka workspace Canva, lalu catat <strong>5 menu penting</strong> yang paling sering Anda gunakan.</p>
        </div>
      `
    },
    {
      id: "pertemuan-2",
      pertemuan: "Pertemuan 2",
      slideCount: "13 Slide",
      judul: "Desain Grafis & Fitur AI Canva",
      ringkas:
        "Panduan praktis memilih layout sesuai media (poster, presentasi, media sosial, cetak vs digital), menerapkan teori tipografi & hierarki visual font, praktik komponen drag-and-drop, serta memanfaatkan fitur AI Canva (Magic Write, Magic Design, Image Generator, Magic Media).",
      file: "materi/kelas-xi/bab-1-canva/pertemuan-2-dasar-desain-grafis-dan-fitur-ai-canva.pdf",
      fileName: "Pertemuan-2-Desain-Grafis-dan-Fitur-AI-Canva.pdf",
      kontenHtml: `
        <div class="lesson-block">
          <h4>Bagian 01 — Layout Desain Sesuai Media</h4>
          <ul class="check-list">
            <li><strong>Poster:</strong> Fokus visual tunggal yang kuat dengan pesan inti yang mudah terbaca dari jarak jauh.</li>
            <li><strong>Presentasi:</strong> Struktur informasi berurutan, ruang kosong (<em>white space</em>), dan nyaman dibaca per slide.</li>
            <li><strong>Media Sosial:</strong> Rasio khusus (<strong>1:1</strong> atau <strong>9:16</strong>) dengan komposisi padat yang menarik perhatian.</li>
            <li><strong>Cetak vs Digital:</strong> Menyesuaikan batas margin, hierarki teks, dan orientasi layar.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>Bagian 02 — Teori Tipografi &amp; Hierarki Visual</h4>
          <ul class="check-list">
            <li>Gunakan font berkarakter tegas (seperti <em>Bebas Neue</em>, <em>Anton</em>, atau <em>League Spartan</em>) untuk judul utama (Headline).</li>
            <li>Atur kombinasi ukuran, ketebalan (<em>bold/regular</em>), dan kontras warna untuk mengarahkan fokus pembaca.</li>
            <li><strong>Aturan Emas:</strong> Gunakan <strong>maksimal 1–2 jenis font</strong> dalam satu desain agar tetap rapi dan mudah dibaca (<em>readability</em>).</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>Bagian 03 — Praktik Komponen Canva</h4>
          <ul class="check-list">
            <li><strong>Navigasi Drag-and-Drop:</strong> Menyeret elemen visual langsung ke kanvas secara fleksibel dan presisi.</li>
            <li><strong>Shapes &amp; Vektor Dasar:</strong> Memanfaatkan persegi, lingkaran, dan garis sebagai pembatas area atau latar teks.</li>
            <li><strong>Ikonografi Pendukung:</strong> Memperjelas poin informasi tanpa membebani tampilan dengan teks berlebih.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>Bagian 04 — Fitur Generatif AI Canva</h4>
          <ul class="check-list">
            <li><strong>Magic Write:</strong> AI pembuat teks otomatis (paragraf, garis besar konten) dari deskripsi singkat.</li>
            <li><strong>Magic Design:</strong> Pembuat draf presentasi atau tata letak otomatis sesuai topik dan gaya visual.</li>
            <li><strong>Image Generator:</strong> Fitur <em>Text-to-Image</em> yang mengubah deskripsi teks menjadi gambar/ilustrasi unik.</li>
            <li><strong>Magic Media:</strong> Membuat gambar, ilustrasi vektor, dan video animasi pendek dari perintah teks (<em>prompt</em>).</li>
          </ul>
          <p style="margin-top:0.6rem;"><em>Catatan:</em> AI hadir sebagai alat <em>brainstorming</em> untuk mempercepat ideasi, bukan menggantikan kreativitas desainer.</p>
        </div>
      `
    },
    {
      id: "pertemuan-3",
      pertemuan: "Pertemuan 3",
      slideCount: "11 Slide",
      judul: "Dasar Desain Grafis & Poster",
      ringkas:
        "Memahami psikologi warna (hangat vs dingin), kode Hexadecimal & Color Picker, skema harmoni palet warna (monokromatis, analog, komplementer, triadic), prinsip tata letak poster (grid, margin, white space), serta logika layering dan grouping.",
      file: "materi/kelas-xi/bab-1-canva/pertemuan-3-dasar-desain-grafis-dan-poster.pdf",
      fileName: "Pertemuan-3-Dasar-Desain-Grafis-dan-Poster.pdf",
      kontenHtml: `
        <div class="lesson-block">
          <h4>Modul 1 — Psikologi &amp; Palet Warna</h4>
          <ul class="check-list">
            <li><strong>Warna Hangat (Merah, Kuning, Oranye):</strong> Memancarkan energi tinggi, antusiasme, dan urgensi — cocok untuk poster acara live atau promosi.</li>
            <li><strong>Warna Dingin (Biru, Hijau, Ungu):</strong> Memberikan kesan tenang, profesional, dan terpercaya — ideal untuk poster edukasi, seminar, dan teknologi.</li>
            <li><strong>Kode Hex &amp; Color Picker:</strong> Kode 6 karakter (misal <code>#FF5733</code>) merepresentasikan RGB; gunakan <em>Eyedropper / Color Picker</em> untuk konsistensi warna.</li>
            <li><strong>Harmoni Warna:</strong> <em>Monokromatis &amp; Analog</em> memberi nuansa selaras; <em>Komplementer &amp; Triadic</em> menghadirkan kontras tajam yang dinamis.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>Modul 2 — Prinsip Dasar Tata Letak Poster</h4>
          <ul class="check-list">
            <li><strong>Sistem Grid &amp; Margin:</strong> Garis panduan pembagi untuk menjaga posisi elemen rapi, simetris, dan seimbang.</li>
            <li><strong>Hierarki Visual:</strong> Mengatur ukuran dan kontras agar mata audiens langsung tertuju pada pesan terpenting.</li>
            <li><strong>White Space (Ruang Kosong):</strong> Memberikan jeda bernapas antar-objek agar poster tidak sesak dan mudah dicerna.</li>
            <li><strong>Keseimbangan Proporsional:</strong> Membagi bobot visual secara seimbang, baik simetris formal maupun asimetris modern.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>Logika Layering &amp; Grouping</h4>
          <ul class="check-list">
            <li><strong>Layering (Penumpukan Objek):</strong> Mengatur urutan bidang depan (<em>foreground</em>) dan belakang (<em>background</em>) agar latar tidak menutupi teks penting.</li>
            <li><strong>Grouping (Pengelompokan):</strong> Menggabungkan elemen-elemen berkaitan menjadi satu grup agar mudah dipindahkan sekaligus dan tetap rapi.</li>
          </ul>
        </div>
      `
    },
    {
      id: "pertemuan-4",
      pertemuan: "Pertemuan 4",
      slideCount: "8 Slide",
      judul: "Manipulasi Gambar & AI Photo Editing",
      ringkas:
        "Panduan isolasi objek dan edit foto dengan AI (BG Remover, Magic Eraser, Magic Edit, Magic Grab, Image Expander, Sketch to Life), serta teknik compositing realistis melalui pengaturan layer, opacity, bayangan manual, dan konsistensi pencahayaan.",
      file: "materi/kelas-xi/bab-1-canva/pertemuan-4-panduan-manipulasi-gambar-dan-ai-editing.pdf",
      fileName: "Pertemuan-4-Manipulasi-Gambar-dan-AI-Editing.pdf",
      kontenHtml: `
        <div class="lesson-block">
          <h4>Bagian 01 — Fitur AI Edit Foto Utama</h4>
          <ul class="check-list">
            <li><strong>BG Remover:</strong> Mengisolasi objek utama dengan menghapus latar belakang otomatis hanya dalam satu klik.</li>
            <li><strong>Magic Eraser:</strong> Menghapus objek atau gangguan pada foto tanpa merusak tekstur latar belakang asli.</li>
            <li><strong>Magic Edit:</strong> Mengganti atau menambahkan elemen baru pada foto menggunakan sapuan kuas dan perintah teks (<em>prompt AI</em>).</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>Fitur AI Lanjutan &amp; Generatif</h4>
          <ul class="check-list">
            <li><strong>Magic Grab:</strong> Memisahkan dan memindahkan subjek foto utama secara bebas sambil mempertahankan background.</li>
            <li><strong>Image Expander:</strong> Memperluas area kanvas foto ke berbagai arah secara otomatis dengan teknologi <em>outpainting</em>.</li>
            <li><strong>Sketch to Life:</strong> Mengubah sketsa garis tangan sederhana menjadi gambar AI yang kaya detail.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>Bagian 03 — Compositing &amp; Pencahayaan Realistis</h4>
          <ul class="check-list">
            <li><strong>Layer &amp; Transparansi:</strong> Atur kedalaman objek dengan <em>Bring Forward / Send Backward</em> dan pengaturan <em>Opacity</em>.</li>
            <li><strong>Bayangan Manual:</strong> Duplikat objek → ubah warna menjadi hitam → terapkan efek <em>Blur</em> → turunkan <em>Opacity</em> agar tampak alami.</li>
            <li><strong>Efek Dramatis &amp; Pencahayaan:</strong> Gunakan efek <em>Blur, Shadow, Glow, Duotone</em>, serta elemen <em>Light / Lens Flare</em> dengan arah datang cahaya yang konsisten.</li>
          </ul>
        </div>
      `
    },
    {
      id: "pertemuan-5",
      pertemuan: "Pertemuan 5",
      slideCount: "11 Slide",
      judul: "Animasi Desain & Fitur AI Canva",
      ringkas:
        "Mempelajari dasar teori animasi (halaman, teks, dan elemen), pengaturan durasi & musik (Timeline Controller, transisi), fitur AI lanjutan (Video Generator, Beat Sync, AI Voice, Magic Charts, Dream Lab, Magic Formulas), kolaborasi tim real-time, serta finalisasi ekspor & Latihan 4.",
      file: "materi/kelas-xi/bab-1-canva/pertemuan-5-canva-advanced-and-animation-presentation.pdf",
      fileName: "Pertemuan-5-Animasi-Desain-dan-Fitur-AI-Canva.pdf",
      kontenHtml: `
        <div class="lesson-block">
          <h4>1. Dasar Teori Animasi Desain &amp; Pengaturan Audio</h4>
          <ul class="check-list">
            <li><strong>Animasi Halaman &amp; Teks:</strong> <em>Fade, Pan, Zoom, Tumble</em> untuk kanvas; serta <em>Typewriter, Rise, Bounce</em> untuk teks.</li>
            <li><strong>Animasi Elemen &amp; Ikon:</strong> Efek <em>Pop</em> (kejutan), <em>Drift</em> (melayang halus), dan <em>Breathe</em> (denyut halus).</li>
            <li><strong>Durasi &amp; Audio:</strong> Atur durasi tiap slide melalui <em>Timeline Controller</em>, sinkronkan musik latar, terapkan transisi (<em>Dissolve, Slide, Circle Wipe</em>), dan cek lewat <em>Preview Real-Time</em>.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>2. Fitur AI Canva: Video, Audio &amp; Data</h4>
          <ul class="check-list">
            <li><strong>Video Generator &amp; Beat Sync:</strong> Mengubah prompt teks menjadi klip video kreatif dan menyelaraskan potongan klip dengan irama musik.</li>
            <li><strong>AI Voice &amp; Translate:</strong> Mengubah teks menjadi narasi suara alami (<em>Text to Audio</em>) dan menerjemahkan desain ke berbagai bahasa.</li>
            <li><strong>Magic Charts, Dream Lab &amp; Magic Formulas:</strong> Mengubah data mentah jadi grafik interaktif, membuat logo/ilustrasi berbasis Leonardo.Ai, serta membuat rumus otomatis di Canva Sheets.</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>3. Kolaborasi Tim Real-Time &amp; Format Ekspor</h4>
          <ul class="check-list">
            <li>Bagikan tautan kolaborasi dengan izin <strong>Edit, Komentar, atau View</strong>, gunakan tag <code>@nama</code> untuk umpan balik, dan revisi tersimpan otomatis di cloud.</li>
            <li><strong>Format Ekspor:</strong> <strong>PNG</strong> (transparan/tajam), <strong>JPG</strong> (ringan), <strong>PDF Print</strong> (300 DPI cetak), <strong>MP4 Video</strong> (animasi + audio HD), dan <strong>GIF</strong> (animasi pendek berulang).</li>
          </ul>
        </div>
        <div class="lesson-block">
          <h4>4. Orientasi Tugas Rumah (Latihan 4)</h4>
          <p>Pilih topik mandiri untuk karya berupa <strong>Presentasi, Video, atau Instagram Post</strong> (Buku Paket Hal. 24–25). Terapkan animasi halaman, teks, elemen, transisi slide, serta sinkronisasi musik, lalu ekspor dalam format <strong>MP4 atau GIF</strong>.</p>
        </div>
      `
    }
  ];

  const BAB_INFO = {
    canva: {
      eyebrow: "LEVEL 3 • KELAS XI — BAB 1",
      title: "Bab 1: Materi Canva (Pertemuan 1 – 5)",
      subtitle: "Klik \"Baca Materi\" untuk membaca ringkasan & preview slide PDF, atau klik \"Download Modul\" untuk mengunduh file presentasi aslinya."
    },
    capcut: {
      eyebrow: "LEVEL 3 • KELAS XI — BAB 2",
      title: "Bab 2: Materi CapCut",
      subtitle: "Daftar modul pembelajaran video editing dengan CapCut."
    },
    html: {
      eyebrow: "LEVEL 3 • KELAS XI — BAB 3",
      title: "Bab 3: Materi HTML",
      subtitle: "Daftar modul pemrograman web dasar menggunakan HTML."
    }
  };

  const babButtons = document.querySelectorAll("[data-bab-card]");
  const level3Panel = document.getElementById("level3Panel");
  const modal = document.querySelector("[data-materi-modal]");
  const modalBadge = document.querySelector("[data-modal-badge]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalSummaryView = document.querySelector("[data-modal-summary-view]");
  const modalPdfView = document.querySelector("[data-modal-pdf-view]");
  const modalPdfFrame = document.querySelector("[data-modal-pdf-frame]");
  const modalOpenTab = document.querySelector("[data-modal-open-tab]");
  const modalDownload = document.querySelector("[data-modal-download]");
  const modalClose = document.querySelector("[data-materi-modal-close]");
  const viewTabButtons = document.querySelectorAll("[data-modal-view-tab]");

  if (!level3Panel || !babButtons.length) return;

  function renderCanvaModules() {
    const rowsHtml = CANVA_MODULES.map(function (item) {
      return `
        <article class="module-row">
          <div class="module-info">
            <div class="module-meta">
              <span class="card-badge gold mono" style="margin-bottom:0;">${item.pertemuan}</span>
              <span class="card-badge mono" style="margin-bottom:0;">PDF • ${item.slideCount}</span>
            </div>
            <h4>${item.pertemuan}: ${item.judul}</h4>
            <p>${item.ringkas}</p>
          </div>
          <div class="module-actions">
            <button class="btn btn-primary btn-sm" type="button" data-read-module="${item.id}">Baca Materi</button>
            <a class="btn btn-navy btn-sm" href="${item.file}" download="${item.fileName}">Download Modul</a>
          </div>
        </article>
      `;
    }).join("");

    return `<div class="module-list">${rowsHtml}</div>`;
  }

  function renderEmptyBab(babTitle) {
    return `
      <div class="empty-bab-box">
        <span class="card-badge muted mono">BELUM TERSEDIA</span>
        <h4>Materi akan segera diunggah</h4>
        <p>Modul pembelajaran untuk <strong>${babTitle}</strong> sedang disiapkan oleh guru TIK dan akan segera tersedia di halaman ini.</p>
      </div>
    `;
  }

  function selectBab(babKey, shouldScroll) {
    const info = BAB_INFO[babKey];
    if (!info) return;

    babButtons.forEach(function (btn) {
      const isSelected = btn.getAttribute("data-bab-card") === babKey;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    const bodyHtml = babKey === "canva" ? renderCanvaModules() : renderEmptyBab(info.title);

    level3Panel.innerHTML = `
      <div class="level3-header">
        <div>
          <span class="eyebrow mono" style="margin-bottom:0.2rem;">${info.eyebrow}</span>
          <h3>${info.title}</h3>
          <p style="margin:0.25rem 0 0;font-size:0.92rem;color:var(--text-muted);">${info.subtitle}</p>
        </div>
      </div>
      ${bodyHtml}
    `;

    level3Panel.querySelectorAll("[data-read-module]").forEach(function (readBtn) {
      readBtn.addEventListener("click", function () {
        const modId = readBtn.getAttribute("data-read-module");
        const mod = CANVA_MODULES.find(function (m) {
          return m.id === modId;
        });
        if (mod) openModuleModal(mod);
      });
    });

    if (shouldScroll) {
      level3Panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function switchModalView(viewName) {
    viewTabButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-modal-view-tab") === viewName);
    });
    if (modalSummaryView) {
      modalSummaryView.style.display = viewName === "summary" ? "block" : "none";
    }
    if (modalPdfView) {
      modalPdfView.style.display = viewName === "pdf" ? "block" : "none";
    }
  }

  function openModuleModal(mod) {
    if (!modal) return;
    if (modalBadge) modalBadge.textContent = "Kelas XI • Bab 1: Canva • " + mod.pertemuan;
    if (modalTitle) modalTitle.textContent = mod.pertemuan + ": " + mod.judul;
    if (modalSummaryView) modalSummaryView.innerHTML = mod.kontenHtml;
    if (modalPdfFrame) modalPdfFrame.setAttribute("src", mod.file + "#view=FitH");
    if (modalOpenTab) modalOpenTab.setAttribute("href", mod.file);
    if (modalDownload) {
      modalDownload.setAttribute("href", mod.file);
      modalDownload.setAttribute("download", mod.fileName);
    }
    switchModalView("summary");
    modal.classList.add("open");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    if (modalPdfFrame) modalPdfFrame.setAttribute("src", "about:blank");
  }

  babButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectBab(btn.getAttribute("data-bab-card"), true);
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectBab(btn.getAttribute("data-bab-card"), true);
      }
    });
  });

  viewTabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchModalView(btn.getAttribute("data-modal-view-tab"));
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });
})();
