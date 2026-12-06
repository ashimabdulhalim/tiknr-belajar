// Ruang Kelas Digital — Interactive Controls & WhatsApp Helper
(function () {
  const WA_NUMBER = "6282210497542";

  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Filterable Cards (Kelas TIK & Materi TIK)
  const filterButtons = document.querySelectorAll("[data-filter]");
  const filterCards = document.querySelectorAll("[data-category]");
  const searchInput = document.querySelector("[data-search]");
  const emptyNotice = document.querySelector("[data-empty-state]");

  let activeFilter = "all";

  function applyFilter() {
    if (!filterCards.length) return;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    filterCards.forEach(function (card) {
      const categories = (card.getAttribute("data-category") || "").toLowerCase().split(" ");
      const text = card.textContent.toLowerCase();
      const matchCategory = activeFilter === "all" || categories.includes(activeFilter);
      const matchQuery = !query || text.includes(query);

      if (matchCategory && matchQuery) {
        card.classList.remove("hidden-card");
        visibleCount += 1;
      } else {
        card.classList.add("hidden-card");
      }
    });

    if (emptyNotice) {
      emptyNotice.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      activeFilter = (btn.getAttribute("data-filter") || "all").toLowerCase();
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }

  // 3. FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // 4. Syllabus / Module Detail Modal (Materi TIK)
  const modal = document.querySelector("[data-modal]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalBody = document.querySelector("[data-modal-body]");
  const modalWa = document.querySelector("[data-modal-wa]");
  const modalClose = document.querySelector("[data-modal-close]");

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!modal) return;
      const title = btn.getAttribute("data-title") || "Detail Materi";
      const summary = btn.getAttribute("data-summary") || "";
      const topics = (btn.getAttribute("data-topics") || "").split("|").filter(Boolean);

      if (modalTitle) modalTitle.textContent = title;
      if (modalBody) {
        let html = "<p>" + summary + "</p>";
        if (topics.length) {
          html += "<ul class='check-list'>" + topics.map(function (t) {
            return "<li>" + t + "</li>";
          }).join("") + "</ul>";
        }
        modalBody.innerHTML = html;
      }
      if (modalWa) {
        const msg = "Halo Admin Ruang Kelas Digital, saya tertarik menanyakan materi: " + title;
        modalWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
      }
      modal.classList.add("open");
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", function () {
      modal.classList.remove("open");
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // 5. Copy Code Snippet Button
  document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const container = btn.closest(".code-card");
      const codeEl = container ? container.querySelector("pre code") : null;
      if (!codeEl) return;
      const original = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeEl.textContent).then(function () {
          btn.textContent = "Tersalin!";
          setTimeout(function () {
            btn.textContent = original;
          }, 1600);
        });
      }
    });
  });

  // 6. WhatsApp Quick Registration / Contact Form Builder
  document.querySelectorAll("[data-wa-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const nama = (form.querySelector("[name='nama']")?.value || "").trim();
      const jenjang = (form.querySelector("[name='jenjang']")?.value || "").trim();
      const kelas = (form.querySelector("[name='kelas']")?.value || "").trim();
      const catatan = (form.querySelector("[name='catatan']")?.value || "").trim();

      const lines = [
        "Halo Ruang Kelas Digital,",
        nama ? "Nama saya: " + nama : "",
        jenjang ? "Jenjang / Status: " + jenjang : "",
        kelas ? "Program / Topik diminati: " + kelas : "",
        catatan ? "Pesan tambahan: " + catatan : "",
        "Mohon info jadwal & pendaftarannya ya. Terima kasih!"
      ].filter(Boolean);

      const waUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      const feedback = form.querySelector("[data-form-feedback]");
      if (feedback) {
        feedback.innerHTML =
          "Pesan siap dikirim! <a href='" + waUrl + "' target='_blank' rel='noopener noreferrer' style='font-weight:700;text-decoration:underline;'>Klik di sini jika WhatsApp tidak terbuka otomatis</a>.";
        feedback.classList.add("show");
      }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });
})();
