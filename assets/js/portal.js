// Ruang Kelas Digital — Portal Pengumpulan & Rekap Tugas Siswa (Kelas X, XI, XII)
(function () {
  const WA_NUMBER = "6282210497542";
  const DEFAULT_CONFIG = {
    googleScriptUrl: "",
    maxFileBytes: 15 * 1024 * 1024,
    allowedExtensions: ["pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx", "zip", "py", "html", "jpg", "jpeg", "png"],
    grades: {
      "Kelas X": ["X1", "X2", "X3", "X4", "X5"],
      "Kelas XI": ["XI IPA 1", "XI IPA 2", "XI IPS 1", "XI IPS 2"],
      "Kelas XII": ["XII IPA 1", "XII IPA 2", "XII IPS 1", "XII IPS 2"]
    },
    catalog: {}
  };

  const DRIVE_CONFIG = Object.assign({}, DEFAULT_CONFIG, window.RKD_DRIVE_CONFIG || {});
  const CLASSES_BY_GRADE = DRIVE_CONFIG.grades;
  const CATALOG_BY_GRADE = DRIVE_CONFIG.catalog || {};
  const GOOGLE_SCRIPT_URL = String(DRIVE_CONFIG.googleScriptUrl || "").trim();
  const MAX_FILE_BYTES = Number(DRIVE_CONFIG.maxFileBytes) || 15 * 1024 * 1024;
  const ALLOWED_EXTENSIONS = Array.isArray(DRIVE_CONFIG.allowedExtensions)
    ? DRIVE_CONFIG.allowedExtensions.map(function (e) { return String(e).toLowerCase(); })
    : DEFAULT_CONFIG.allowedExtensions;

  const LOCAL_STORAGE_KEY = "rkd_static_submissions_v1";

  function hasGoogleBackend() {
    return Boolean(GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith("https://"));
  }

  function isStaticHosting() {
    return (
      location.hostname.endsWith("github.io") ||
      location.hostname === "tiknururrahman.my.id" ||
      location.hostname === "www.tiknururrahman.my.id" ||
      location.protocol === "file:"
    );
  }

  function findGradeForClass(className) {
    const target = String(className || "").trim().toLowerCase();
    const gradeNames = Object.keys(CLASSES_BY_GRADE);
    for (let i = 0; i < gradeNames.length; i++) {
      const grade = gradeNames[i];
      const list = CLASSES_BY_GRADE[grade] || [];
      for (let j = 0; j < list.length; j++) {
        if (list[j].toLowerCase() === target) {
          return { grade: grade, exactClass: list[j] };
        }
      }
    }
    return null;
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
    return (
      d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds())
    );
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

  function validatePickedFile(file) {
    if (!file) return "Silakan pilih file tugas Anda terlebih dahulu.";
    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      return "Ukuran file harus antara 1 byte hingga maksimal 15 MB.";
    }
    const parts = String(file.name || "").split(".");
    const ext = parts.length > 1 ? parts.pop().toLowerCase() : "";
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return "Format file ." + (ext || "?") + " tidak didukung. Gunakan PDF, DOCX, PPTX, XLSX, ZIP, PY, HTML, atau gambar JPG/PNG.";
    }
    return "";
  }

  function renderTaskTitleCell(row) {
    const babBadge = row.bab
      ? "<span class='card-badge' style='margin:0 0 0.3rem 0;display:inline-block;'>" + escapeHtml(row.bab) + "</span><br>"
      : "";
    const note = row.catatan
      ? "<div style='font-size:0.8rem;color:var(--text-muted);'>Catatan: " + escapeHtml(row.catatan) + "</div>"
      : "";
    return babBadge + escapeHtml(row.judul_tugas) + note;
  }

  // =========================================================================
  // Portal Siswa (/tik-kelas-xi.html)
  // =========================================================================
  const portalRoot = document.querySelector("[data-portal-root]");
  if (portalRoot) {
    const params = new URLSearchParams(window.location.search);
    const matchedQuery = findGradeForClass(params.get("kelas"));
    let activeClass = matchedQuery ? matchedQuery.exactClass : "XI IPS 2";
    let activeGrade = matchedQuery ? matchedQuery.grade : "Kelas XI";

    const gradeSelect = document.querySelector("[data-grade-select]");
    const classPillsBox = document.querySelector("[data-class-pills]");
    const activeClassLabels = document.querySelectorAll("[data-active-class]");
    const activeGradeLabels = document.querySelectorAll("[data-active-grade]");
    const submissionCountEl = document.querySelector("[data-submission-count]");
    const submissionTableBody = document.querySelector("[data-submissions-body]");
    const formKelasSelect = document.querySelector("[data-form-kelas]");
    const formBabSelect = document.querySelector("[data-form-bab]");
    const formTaskSelect = document.querySelector("[data-form-task]");
    const formJenjangInput = document.querySelector("[data-form-jenjang]");
    const driveTargetHint = document.querySelector("[data-drive-target]");

    function syncUrl() {
      const url = new URL(window.location.href);
      url.searchParams.set("kelas", activeClass);
      window.history.replaceState({}, "", url.toString());
    }

    function getCurrentBabs() {
      return CATALOG_BY_GRADE[activeGrade] || [];
    }

    function getSelectedBabObj() {
      if (!formBabSelect) return null;
      const val = formBabSelect.value;
      return getCurrentBabs().find(function (b) { return b.label === val; }) || null;
    }

    function getSelectedTaskObj() {
      const babObj = getSelectedBabObj();
      if (!babObj || !formTaskSelect) return null;
      const val = formTaskSelect.value;
      return (babObj.tasks || []).find(function (t) { return t.label === val; }) || null;
    }

    function resolveFolderId(taskObj, kelasName) {
      if (!taskObj) return "";
      if (taskObj.folderIds && taskObj.folderIds[kelasName]) {
        return String(taskObj.folderIds[kelasName]).trim();
      }
      return String(taskObj.folderId || "").trim();
    }

    function resolveBabFolderId(babObj, kelasName) {
      if (!babObj || !babObj.babFolderIds) return "";
      return String(babObj.babFolderIds[kelasName] || "").trim();
    }

    function updateDriveTargetHint() {
      if (!driveTargetHint) return;
      const babObj = getSelectedBabObj();
      const taskObj = getSelectedTaskObj();
      if (!babObj || !taskObj) {
        driveTargetHint.innerHTML =
          "Tujuan Google Drive akan otomatis mengikuti <strong>" + escapeHtml(activeClass) + "</strong>, Bab, dan Tugas yang Anda pilih.";
        return;
      }
      const folderId = resolveFolderId(taskObj, activeClass);
      const babFolderId = resolveBabFolderId(babObj, activeClass);
      const isTaskMapped = Boolean(folderId && !folderId.startsWith("ISI_FOLDER_ID"));
      const isBabMapped = Boolean(babFolderId && !babFolderId.startsWith("ISI_FOLDER_ID"));
      const folderPath =
        "<strong>" + escapeHtml(activeClass) + "</strong> / " +
        "<strong>" + escapeHtml(babObj.driveFolderName || babObj.label) + "</strong> / " +
        "<strong>" + escapeHtml(taskObj.label) + "</strong>";
      driveTargetHint.innerHTML = isTaskMapped
        ? "Folder Drive tujuan: " + folderPath + " <span style='color:#166534;font-weight:700;'>(Folder Tugas terhubung ✓)</span>"
        : isBabMapped
        ? "Folder Drive tujuan: " + folderPath + " <span style='color:#0369a1;font-weight:700;'>(Subfolder otomatis di Folder Bab ✓)</span>"
        : "Folder Drive tujuan: " + folderPath;
    }

    function syncTaskOptions(preferredTask) {
      if (!formTaskSelect) return;
      const babObj = getSelectedBabObj();
      const tasks = babObj ? (babObj.tasks || []) : [];
      if (!tasks.length) {
        formTaskSelect.innerHTML = '<option value="">-- Pilih Kategori / Bab terlebih dahulu --</option>';
        updateDriveTargetHint();
        return;
      }
      formTaskSelect.innerHTML =
        '<option value="">-- Pilih Tugas --</option>' +
        tasks.map(function (t) {
          const selected = t.label === preferredTask ? " selected" : "";
          return '<option value="' + escapeHtml(t.label) + '"' + selected + ">" + escapeHtml(t.label) + "</option>";
        }).join("");
      updateDriveTargetHint();
    }

    function syncBabOptions(preferredBab, preferredTask) {
      if (!formBabSelect) return;
      const babs = getCurrentBabs();
      if (!babs.length) {
        formBabSelect.innerHTML = '<option value="">-- Belum ada bab untuk jenjang ini --</option>';
        syncTaskOptions();
        return;
      }
      const hasPreferred = babs.some(function (b) { return b.label === preferredBab; });
      const chosenBab = hasPreferred ? preferredBab : babs[0].label;

      formBabSelect.innerHTML =
        '<option value="">-- Pilih Kategori / Bab --</option>' +
        babs.map(function (b) {
          const selected = b.label === chosenBab ? " selected" : "";
          return '<option value="' + escapeHtml(b.label) + '"' + selected + ">" + escapeHtml(b.label) + "</option>";
        }).join("");

      syncTaskOptions(preferredTask);
    }

    function syncFormKelasOptions() {
      if (!formKelasSelect) return;
      const gradeNames = Object.keys(CLASSES_BY_GRADE);
      formKelasSelect.innerHTML = gradeNames.map(function (grade) {
        const list = CLASSES_BY_GRADE[grade] || [];
        const opts = list.map(function (cls) {
          const selected = cls === activeClass ? " selected" : "";
          return '<option value="' + escapeHtml(cls) + '"' + selected + ">" + escapeHtml(cls) + "</option>";
        }).join("");
        return '<optgroup label="' + escapeHtml(grade) + '">' + opts + "</optgroup>";
      }).join("");

      if (formJenjangInput) formJenjangInput.value = activeGrade;
    }

    function renderClassPills() {
      if (!classPillsBox) return;
      const list = CLASSES_BY_GRADE[activeGrade] || CLASSES_BY_GRADE["Kelas XI"] || [];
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
          renderAll(false);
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
          const res = await fetch(GOOGLE_SCRIPT_URL + "?kelas=" + encodeURIComponent(activeClass));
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
          "</strong>. Silakan unggah tugas pertama melalui formulir Upload Tugas!</td></tr>";
        return;
      }

      submissionTableBody.innerHTML = rows.map(function (row) {
        const statusBadge = '<span class="card-badge" style="margin:0;">Terkumpul ✓</span>';

        return (
          "<tr>" +
            "<td><strong>" + escapeHtml(row.nama_siswa) + "</strong></td>" +
            "<td>" + renderTaskTitleCell(row) + "</td>" +
            "<td><span class='badge-ext'>" + escapeHtml(row.file_ext) + "</span> " + escapeHtml(row.original_filename) + " <small style='color:var(--text-muted);'>(" + formatBytes(row.file_size) + ")</small></td>" +
            "<td>" + escapeHtml(row.uploaded_at) + "</td>" +
            "<td>" + statusBadge + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    function renderAll(preserveBabAndTask) {
      const currentBab = preserveBabAndTask && formBabSelect ? formBabSelect.value : "";
      const currentTask = preserveBabAndTask && formTaskSelect ? formTaskSelect.value : "";

      if (gradeSelect) gradeSelect.value = activeGrade;
      renderClassPills();
      activeClassLabels.forEach(function (el) { el.textContent = activeClass; });
      activeGradeLabels.forEach(function (el) { el.textContent = activeGrade; });
      syncFormKelasOptions();
      syncBabOptions(currentBab, currentTask);
      loadSubmissions();
    }

    if (gradeSelect) {
      gradeSelect.addEventListener("change", function () {
        activeGrade = gradeSelect.value;
        const list = CLASSES_BY_GRADE[activeGrade] || [];
        activeClass = activeGrade === "Kelas XI" ? "XI IPS 2" : (list[0] || "XI IPS 2");
        syncUrl();
        renderAll(false);
      });
    }

    if (formKelasSelect) {
      formKelasSelect.addEventListener("change", function () {
        const matched = findGradeForClass(formKelasSelect.value);
        if (matched) {
          const gradeChanged = matched.grade !== activeGrade;
          activeGrade = matched.grade;
          activeClass = matched.exactClass;
          syncUrl();
          renderAll(!gradeChanged);
        }
      });
    }

    if (formBabSelect) {
      formBabSelect.addEventListener("change", function () {
        syncTaskOptions();
      });
    }

    if (formTaskSelect) {
      formTaskSelect.addEventListener("change", updateDriveTargetHint);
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

    if (window.location.hash === "#daftar-tugas") {
      activateTab("daftar");
    } else {
      activateTab("upload");
    }

    document.querySelectorAll("[data-jump-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-jump-tab");
        activateTab(target);
        const tabsEl = document.querySelector(".portal-tabs");
        if (tabsEl) tabsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Drag & Drop File Upload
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
      const errMsg = validatePickedFile(file);
      if (errMsg) {
        if (uploadStatus) {
          uploadStatus.className = "upload-status error";
          uploadStatus.textContent = errMsg;
        }
        fileInput.value = "";
        fileChip.style.display = "none";
        fileChip.textContent = "";
        return;
      }
      if (uploadStatus && uploadStatus.classList.contains("error")) {
        uploadStatus.className = "upload-status";
        uploadStatus.textContent = "";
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
        const pickedFile = fileInput && fileInput.files ? fileInput.files[0] : null;
        const fileError = validatePickedFile(pickedFile);
        if (fileError) {
          if (uploadStatus) {
            uploadStatus.className = "upload-status error";
            uploadStatus.textContent = fileError;
          }
          return;
        }

        const fd = new FormData(uploadForm);
        const namaSiswa = String(fd.get("nama_siswa") || "").trim();
        const selectedClass = String(fd.get("kelas") || activeClass).trim();
        const selectedBab = String(fd.get("bab") || "").trim();
        const selectedTask = String(fd.get("judul_tugas") || "").trim();
        const catatan = String(fd.get("catatan") || "").trim();

        if (!namaSiswa || !selectedClass || !selectedBab || !selectedTask) {
          if (uploadStatus) {
            uploadStatus.className = "upload-status error";
            uploadStatus.textContent = "Lengkapi Nama Lengkap, Kelas, Kategori/Bab, dan Judul Tugas sebelum mengunggah.";
          }
          return;
        }

        const babObj = getSelectedBabObj();
        const taskObj = getSelectedTaskObj();
        const targetFolderId = resolveFolderId(taskObj, selectedClass);
        const targetBabFolderId = resolveBabFolderId(babObj, selectedClass);
        const targetBabFolderName = babObj ? (babObj.driveFolderName || babObj.label) : selectedBab;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Mengunggah file...";
        }

        try {
          let savedSubmission = null;
          const usingGoogle = hasGoogleBackend();
          let staticMode = !usingGoogle && isStaticHosting();

          if (usingGoogle) {
            const base64Data = await fileToBase64(pickedFile);
            const payload = {
              nama_siswa: namaSiswa,
              jenjang: activeGrade,
              kelas: selectedClass,
              bab: selectedBab,
              drive_folder_name: targetBabFolderName,
              drive_folder_id: targetFolderId,
              bab_folder_id: targetBabFolderId,
              judul_tugas: selectedTask,
              catatan: catatan,
              file_name: pickedFile.name,
              mime_type: pickedFile.type || "application/octet-stream",
              file_base64: base64Data
            };
            const res = await fetch(GOOGLE_SCRIPT_URL, {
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
              nama_siswa: namaSiswa,
              jenjang: activeGrade,
              kelas: selectedClass,
              bab: selectedBab,
              judul_tugas: selectedTask,
              catatan: catatan,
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
                "</strong> (" + escapeHtml(savedSubmission.kelas) + " • " +
                escapeHtml(savedSubmission.bab || selectedBab) + " — " +
                escapeHtml(savedSubmission.judul_tugas) +
                ") sudah tersimpan di Google Drive pada " +
                escapeHtml(savedSubmission.uploaded_at) + ".";
            } else if (staticMode) {
              const waMsg = [
                "Halo Guru Ruang Kelas Digital,",
                "Saya telah mengumpulkan tugas:",
                "- Nama: " + savedSubmission.nama_siswa,
                "- Kelas: " + savedSubmission.kelas,
                "- Bab: " + savedSubmission.bab,
                "- Tugas: " + savedSubmission.judul_tugas,
                "- Nama File: " + savedSubmission.original_filename,
                "Saya lampirkan file tugasnya di chat WhatsApp ini. Terima kasih!"
              ].join("\n");
              const waLink = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waMsg);
              uploadStatus.innerHTML =
                "<strong>Tersimpan di browser!</strong> URL Google Apps Script belum diisi di <code>assets/js/drive-config.js</code>. Sementara Anda dapat mengirim file lewat WhatsApp Guru:<br>" +
                "<a class='btn btn-wa btn-sm' style='margin-top:0.65rem;' href='" + waLink + "' target='_blank' rel='noopener noreferrer'>Kirim File Tugas ke WhatsApp Guru</a>";
            } else {
              uploadStatus.innerHTML =
                "<strong>Berhasil terkumpul!</strong> File <strong>" +
                escapeHtml(savedSubmission.original_filename) +
                "</strong> untuk kelas <strong>" +
                escapeHtml(savedSubmission.kelas) +
                "</strong> telah tersimpan di server pada " +
                escapeHtml(savedSubmission.uploaded_at) + ".";
            }
          }

          uploadForm.reset();
          showSelectedFile(null);
          activeClass = savedSubmission.kelas;
          const matchedAfter = findGradeForClass(activeClass);
          if (matchedAfter) activeGrade = matchedAfter.grade;
          syncUrl();
          renderAll(false);
          if (formBabSelect && selectedBab) formBabSelect.value = selectedBab;
          syncTaskOptions(selectedTask);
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

    renderAll(false);
  }

  // =========================================================================
  // Halaman Rekap Tugas Guru (/rekap-tugas.html) — Khusus Guru + Password
  // =========================================================================
  const teacherRoot = document.querySelector("[data-teacher-root]");
  if (teacherRoot) {
    const TEACHER_SESSION_KEY = "rkd_teacher_pw_v1";
    const TEACHER_LAST_ACTIVE_KEY = "rkd_teacher_last_active_v1";
    const TEACHER_IDLE_TIMEOUT_MS = 5 * 1000; // 5 detik tanpa aktivitas -> otomatis keluar

    const gateEl = document.querySelector("[data-teacher-gate]");
    const workspaceEl = document.querySelector("[data-teacher-workspace]");
    const loginForm = document.querySelector("[data-teacher-login-form]");
    const passwordInput = document.querySelector("[data-teacher-password]");
    const togglePasswordBtn = document.querySelector("[data-toggle-password]");
    const loginBtn = document.querySelector("[data-teacher-login-btn]");
    const authStatus = document.querySelector("[data-teacher-auth-status]");

    const classFilter = document.querySelector("[data-teacher-class]");
    const searchBox = document.querySelector("[data-teacher-search]");
    const tbody = document.querySelector("[data-teacher-tbody]");
    const totalEl = document.querySelector("[data-teacher-total]");
    const sheetLinkEl = document.querySelector("[data-teacher-sheet-link]");
    const exportStatusEl = document.querySelector("[data-teacher-export-status]");
    const exportBtns = document.querySelectorAll("[data-teacher-export]");
    const refreshBtn = document.querySelector("[data-teacher-refresh]");
    const logoutBtn = document.querySelector("[data-teacher-logout]");
    const idleTimerEl = document.querySelector("[data-teacher-idle-timer]");

    let activePassword = "";
    let allTeacherRows = [];
    let lastActiveAt = 0;
    let idleIntervalId = null;
    let activityListenersAttached = false;
    let isTeacherRequestPending = false;

    function formatCountdown(ms) {
      const totalSec = Math.max(0, Math.ceil(ms / 1000));
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;
      return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
    }

    function updateIdleDisplay() {
      if (!idleTimerEl || !activePassword) return;
      const remaining = Math.max(0, TEACHER_IDLE_TIMEOUT_MS - (Date.now() - lastActiveAt));
      idleTimerEl.textContent = "Otomatis terkunci: " + formatCountdown(remaining);
    }

    function touchTeacherActivity(force) {
      if (!activePassword) return;
      const now = Date.now();
      if (!force && now - lastActiveAt < 250) return;
      lastActiveAt = now;
      try { sessionStorage.setItem(TEACHER_LAST_ACTIVE_KEY, String(now)); } catch (_) {}
      updateIdleDisplay();
    }

    function checkTeacherIdleTimeout() {
      if (!activePassword) return false;
      if (isTeacherRequestPending) {
        touchTeacherActivity(true);
        return false;
      }
      const elapsed = Date.now() - lastActiveAt;
      if (elapsed >= TEACHER_IDLE_TIMEOUT_MS) {
        lockTeacherWorkspace("Sesi guru dikunci otomatis karena tidak ada aktivitas selama 5 detik.");
        return true;
      }
      updateIdleDisplay();
      return false;
    }

    function onUserActivity() {
      touchTeacherActivity(false);
    }

    function onVisibilityChange() {
      if (!document.hidden) {
        checkTeacherIdleTimeout();
      }
    }

    function startIdleMonitor() {
      touchTeacherActivity(true);
      if (idleIntervalId) clearInterval(idleIntervalId);
      idleIntervalId = setInterval(checkTeacherIdleTimeout, 250);

      if (!activityListenersAttached) {
        ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"].forEach(function (evt) {
          window.addEventListener(evt, onUserActivity, { passive: true });
        });
        document.addEventListener("visibilitychange", onVisibilityChange);
        activityListenersAttached = true;
      }
    }

    function stopIdleMonitor() {
      if (idleIntervalId) {
        clearInterval(idleIntervalId);
        idleIntervalId = null;
      }
      if (activityListenersAttached) {
        ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"].forEach(function (evt) {
          window.removeEventListener(evt, onUserActivity);
        });
        document.removeEventListener("visibilitychange", onVisibilityChange);
        activityListenersAttached = false;
      }
    }

    function setAuthStatus(type, msg) {
      if (!authStatus) return;
      if (!msg) {
        authStatus.className = "upload-status";
        authStatus.textContent = "";
        return;
      }
      authStatus.className = "upload-status " + type;
      authStatus.textContent = msg;
    }

    function setExportStatus(type, msg) {
      if (!exportStatusEl) return;
      if (!msg) {
        exportStatusEl.className = "upload-status";
        exportStatusEl.textContent = "";
        return;
      }
      exportStatusEl.className = "upload-status " + type;
      exportStatusEl.textContent = msg;
    }

    function triggerBase64Download(base64, mimeType, filename) {
      const binary = atob(base64);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType || "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "Rekap_Tugas_TIK.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    }

    function renderTeacherTable() {
      if (!tbody) return;
      const kelas = classFilter ? classFilter.value : "all";
      const q = searchBox ? searchBox.value.trim().toLowerCase() : "";

      const rows = allTeacherRows.filter(function (r) {
        const matchKelas = kelas === "all" || String(r.kelas || "").toLowerCase() === kelas.toLowerCase();
        const text = (
          (r.nama_siswa || "") + " " +
          (r.kelas || "") + " " +
          (r.bab || "") + " " +
          (r.judul_tugas || "") + " " +
          (r.catatan || "") + " " +
          (r.original_filename || "")
        ).toLowerCase();
        const matchQ = !q || text.includes(q);
        return matchKelas && matchQ;
      });

      if (totalEl) totalEl.textContent = rows.length + " Tugas";

      if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-muted);">Belum ada file tugas yang sesuai filter ini.</td></tr>';
        return;
      }

      tbody.innerHTML = rows.map(function (r) {
        const directDownloadUrl = r.drive_file_id
          ? "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(r.drive_file_id)
          : "";
        const driveBtn = r.drive_url
          ? "<a class='btn btn-navy btn-sm' href='" + escapeHtml(r.drive_url) + "' target='_blank' rel='noopener noreferrer'>Buka di Drive</a>"
          : "";
        const fileDlBtn = directDownloadUrl
          ? "<a class='btn btn-outline btn-sm' href='" + escapeHtml(directDownloadUrl) + "' target='_blank' rel='noopener noreferrer'>Unduh</a>"
          : "";
        const dlAction = (driveBtn || fileDlBtn)
          ? "<div class='teacher-dl-group'>" + driveBtn + fileDlBtn + "</div>"
          : "<span style='font-size:0.8rem;color:var(--text-muted);'>—</span>";

        return (
          "<tr>" +
            "<td><strong>" + escapeHtml(r.nama_siswa) + "</strong></td>" +
            "<td><span class='card-badge' style='margin:0;'>" + escapeHtml(r.kelas) + "</span></td>" +
            "<td>" + renderTaskTitleCell(r) + "</td>" +
            "<td><span class='badge-ext'>" + escapeHtml(r.file_ext) + "</span> " + escapeHtml(r.original_filename) + " <small>(" + formatBytes(r.file_size) + ")</small></td>" +
            "<td>" + escapeHtml(r.uploaded_at) + "</td>" +
            "<td>" + dlAction + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    function lockTeacherWorkspace(message) {
      stopIdleMonitor();
      activePassword = "";
      lastActiveAt = 0;
      allTeacherRows = [];
      try {
        sessionStorage.removeItem(TEACHER_SESSION_KEY);
        sessionStorage.removeItem(TEACHER_LAST_ACTIVE_KEY);
      } catch (_) {}
      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;">Terkunci.</td></tr>';
      }
      if (workspaceEl) workspaceEl.hidden = true;
      if (gateEl) gateEl.hidden = false;
      if (sheetLinkEl) {
        sheetLinkEl.hidden = true;
        sheetLinkEl.removeAttribute("href");
      }
      setExportStatus("", "");
      if (message) setAuthStatus("error", message);
    }

    async function unlockAndLoad(password, isAutoSession) {
      if (!hasGoogleBackend()) {
        setAuthStatus("error", "URL Google Apps Script belum dikonfigurasi di assets/js/drive-config.js.");
        return;
      }

      const trimmed = String(password || "").trim();
      if (!trimmed) {
        setAuthStatus("error", "Silakan masukkan password guru terlebih dahulu.");
        return;
      }

      if (loginBtn) {
        loginBtn.disabled = true;
        loginBtn.textContent = "Memverifikasi...";
      }
      if (!isAutoSession) setAuthStatus("", "");

      try {
        const res = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "teacher_submissions",
            password: trimmed
          })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error((data && data.message) || "Gagal memverifikasi password guru.");
        }

        activePassword = trimmed;
        try { sessionStorage.setItem(TEACHER_SESSION_KEY, trimmed); } catch (_) {}
        allTeacherRows = Array.isArray(data.submissions) ? data.submissions : [];

        if (sheetLinkEl && data.spreadsheet_url) {
          sheetLinkEl.href = data.spreadsheet_url;
          sheetLinkEl.hidden = false;
        }
        if (gateEl) gateEl.hidden = true;
        if (workspaceEl) workspaceEl.hidden = false;
        if (passwordInput) passwordInput.value = "";
        setAuthStatus("", "");
        startIdleMonitor();
        renderTeacherTable();
      } catch (err) {
        lockTeacherWorkspace(isAutoSession ? "" : (err.message || "Password salah atau gagal terhubung ke server."));
      } finally {
        if (loginBtn) {
          loginBtn.disabled = false;
          loginBtn.textContent = "Buka Rekap Guru";
        }
      }
    }

    if (togglePasswordBtn && passwordInput) {
      togglePasswordBtn.addEventListener("click", function () {
        const isPw = passwordInput.type === "password";
        passwordInput.type = isPw ? "text" : "password";
        togglePasswordBtn.textContent = isPw ? "Tutup" : "Lihat";
      });
    }

    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        unlockAndLoad(passwordInput ? passwordInput.value : "", false);
      });
    }

    if (refreshBtn) {
      refreshBtn.addEventListener("click", async function () {
        if (!activePassword) return;
        refreshBtn.disabled = true;
        refreshBtn.textContent = "Memuat...";
        setExportStatus("", "");
        await unlockAndLoad(activePassword, false);
        refreshBtn.disabled = false;
        refreshBtn.textContent = "Refresh";
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        lockTeacherWorkspace("");
      });
    }

    exportBtns.forEach(function (btn) {
      btn.addEventListener("click", async function () {
        if (!activePassword) return;
        const fmt = btn.getAttribute("data-teacher-export") || "xlsx";
        const originalLabel = btn.textContent;
        btn.disabled = true;
        btn.textContent = "Menyiapkan...";
        setExportStatus("", "");
        isTeacherRequestPending = true;
        touchTeacherActivity(true);

        try {
          const res = await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "teacher_export",
              password: activePassword,
              format: fmt,
              kelas: classFilter ? classFilter.value : "all"
            })
          });
          const data = await res.json();
          if (!res.ok || !data.ok || !data.base64) {
            if (data && data.auth_error) {
              lockTeacherWorkspace(data.message || "Sesi berakhir. Silakan masukkan password kembali.");
              return;
            }
            throw new Error((data && data.message) || "Gagal mengekspor spreadsheet.");
          }

          triggerBase64Download(data.base64, data.mime_type, data.filename);
          setExportStatus("success", "Berhasil mengunduh file rekap: " + data.filename);
        } catch (err) {
          setExportStatus("error", err.message || "Gagal mengunduh file spreadsheet.");
        } finally {
          isTeacherRequestPending = false;
          touchTeacherActivity(true);
          btn.disabled = false;
          btn.textContent = originalLabel;
        }
      });
    });

    if (classFilter) classFilter.addEventListener("change", renderTeacherTable);
    if (searchBox) searchBox.addEventListener("input", renderTeacherTable);

    // Pulihkan sesi login guru selama tab browser masih terbuka & belum idle > 5 detik
    try {
      const savedPw = sessionStorage.getItem(TEACHER_SESSION_KEY);
      const savedLastActive = Number(sessionStorage.getItem(TEACHER_LAST_ACTIVE_KEY) || 0);
      if (savedPw && savedLastActive && (Date.now() - savedLastActive) < TEACHER_IDLE_TIMEOUT_MS) {
        lastActiveAt = savedLastActive;
        unlockAndLoad(savedPw, true);
      } else if (savedPw) {
        lockTeacherWorkspace("Sesi guru sebelumnya otomatis dikunci karena tidak ada aktivitas.");
      }
    } catch (_) {}
  }
})();
