/* ============================================================
   KOMPYUTER TIZIMI — ELEKTRON KATALOG
   Batafsil oyna (modal), alohida qurilma sahifasi va rasm himoyasi
   ============================================================ */
window.DETAIL = (function () {
  "use strict";

  const KATALOG = window.KATALOG_DATA;
  const FALLBACK = KATALOG.FALLBACK_IMG;

  function escapeHTML(matn) {
    return String(matn).replace(/[&<>"']/g, function (belgi) {
      return {
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[belgi];
    });
  }

  /* Har qanday <img> xatolik bersa, zaxira rasmga almashtiriladi (cheksiz sikl yo‘q) */
  document.addEventListener("error", function (hodisa) {
    const rasm = hodisa.target;
    if (!rasm || rasm.tagName !== "IMG") return;
    if (rasm.dataset.zaxira === "1") return;
    rasm.dataset.zaxira = "1";
    rasm.src = FALLBACK;
  }, true);

  function rasmHTML(manzil, nomi, klass) {
    const manba = KATALOG.rasmManbili(manzil);
    return '<img src="' + escapeHTML(manba) + '" alt="' + escapeHTML(nomi || "Qurilma") +
      ' rasmi"' + (klass ? ' class="' + escapeHTML(klass) + '"' : "") + ' loading="lazy">';
  }

  function xususiyatlarJadvali(qurilma, klass) {
    return '<table class="' + (klass || "xususiyat-jadval") + '"><tbody>' +
      qurilma.xususiyatlar.map(function (qator) {
        return "<tr><th>" + escapeHTML(qator[0]) + "</th><td>" + escapeHTML(qator[1]) + "</td></tr>";
      }).join("") +
      "</tbody></table>";
  }

  function batafsilQism(qurilma) {
    return [
      '<section class="batafsil-qism"><h3>Vazifasi</h3><p>' + escapeHTML(qurilma.vazifa) + "</p></section>",
      '<section class="batafsil-qism"><h3>Qanday ishlaydi?</h3><p>' + escapeHTML(qurilma.ishlash) + "</p></section>",
      '<section class="batafsil-qism"><h3>Texnik xususiyatlari</h3>' + xususiyatlarJadvali(qurilma) + "</section>",
      '<section class="batafsil-qism"><h3>Imkoniyatlari</h3><ul class="afzalliklar">' +
        qurilma.imkoniyatlar.map(function (band) { return "<li>" + escapeHTML(band) + "</li>"; }).join("") +
        "</ul></section>",
      '<div class="maslahat"><strong>Tanlashda e’tibor bering:</strong> ' + escapeHTML(qurilma.maslahat) + "</div>"
    ].join("");
  }

  /* Bosh sahifadagi modal mazmuni */
  function modalHTML(qurilma) {
    return [
      '<div class="modal-bosh">',
      '  <div class="modal-rasm" data-kattalashtirish="' + escapeHTML(qurilma.id) + '" title="Rasmni kattalashtirish">',
      rasmHTML(qurilma.rasm, qurilma.nomi),
      "    <small>Rasmni kattalashtirish uchun bosing</small>",
      "  </div>",
      '  <div class="modal-sarlavha">',
      '    <span class="kategoriya-yorliq">' + escapeHTML(qurilma.kategoriya) + "</span>",
      '    <h2 id="modalSarlavha">' + escapeHTML(qurilma.nomi) + "</h2>",
      '    <p class="namuna">' + escapeHTML(qurilma.namuna) + "</p>",
      '    <p class="modal-tavsif">' + escapeHTML(qurilma.tavsif) + "</p>",
      '    <div class="modal-harakatlar">',
      '      <a class="tugma tugma-asosiy" href="qurilma.html?id=' + encodeURIComponent(qurilma.id) + '">Alohida sahifa</a>',
      '      <button class="tugma tugma-chevron" type="button" data-modal-saqlash="' + escapeHTML(qurilma.id) + '">Saqlanganlarga qo‘shish</button>',
      "    </div>",
      "  </div>",
      "</div>",
      batafsilQism(qurilma)
    ].join("");
  }

  /* Alohida qurilma sahifasi (qurilma.html) mazmuni */
  function sahifaHTML(qurilma) {
    const index = KATALOG.QURILMALAR.findIndex(function (q) { return q.id === qurilma.id; });
    const oldingi = index > 0 ? KATALOG.QURILMALAR[index - 1] : null;
    const keyingi = index < KATALOG.QURILMALAR.length - 1 ? KATALOG.QURILMALAR[index + 1] : null;

    return [
      '<nav class="nonlar" aria-label="Sahifa yo‘li">',
      '  <a href="index.html">Bosh sahifa</a><span>/</span>',
      '  <a href="index.html#katalog">Katalog</a><span>/</span>',
      '  <span>' + escapeHTML(qurilma.nomi) + "</span>",
      "</nav>",
      '<section class="sahifa-bosh">',
      '  <div class="sahifa-rasm" data-kattalashtirish="' + escapeHTML(qurilma.id) + '" title="Rasmni kattalashtirish">',
      rasmHTML(qurilma.rasm, qurilma.nomi),
      "    <small>Rasmni kattalashtirish uchun bosing</small>",
      "  </div>",
      '  <div class="sahifa-malumot">',
      '    <span class="kategoriya-yorliq">' + escapeHTML(qurilma.kategoriya) + "</span>",
      "    <h1>" + escapeHTML(qurilma.nomi) + "</h1>",
      '    <p class="qisqa-tavsif">' + escapeHTML(qurilma.qisqa) + "</p>",
      '    <p class="namuna">' + escapeHTML(qurilma.namuna) + "</p>",
      '    <p class="modal-tavsif">' + escapeHTML(qurilma.tavsif) + "</p>",
      '    <div class="modal-harakatlar">',
      '      <a class="tugma tugma-asosiy" href="index.html#katalog">Katalogga qaytish</a>',
      '      <button class="tugma tugma-chevron" type="button" data-sahifa-saqlash="' + escapeHTML(qurilma.id) + '">Saqlanganlarga qo‘shish</button>',
      "    </div>",
      "  </div>",
      "</section>",
      '<section class="sahifa-tafsilot">' + batafsilQism(qurilma) + "</section>",
      '<nav class="qoshni-qurilmalar" aria-label="Qo‘shni qurilmalar">',
      oldingi
        ? '<a class="qoshni-karta" href="qurilma.html?id=' + encodeURIComponent(oldingi.id) + '"><small>← Oldingi qurilma</small><strong>' + escapeHTML(oldingi.nomi) + "</strong></a>"
        : "<span></span>",
      keyingi
        ? '<a class="qoshni-karta qoshni-ong" href="qurilma.html?id=' + encodeURIComponent(keyingi.id) + '"><small>Keyingi qurilma →</small><strong>' + escapeHTML(keyingi.nomi) + "</strong></a>"
        : "<span></span>",
      "</nav>"
    ].join("");
  }

  function topilmadiHTML() {
    return [
      '<div class="topilmadi">',
      "  <h1>Qurilma topilmadi</h1>",
      "  <p>So‘ralgan qurilma katalogda mavjud emas. Katalogdan kerakli qurilmani tanlang.</p>",
      '  <a class="tugma tugma-asosiy" href="index.html#katalog">Katalogga o‘tish</a>',
      "</div>"
    ].join("");
  }

  /* Modalni boshqarish */
  const modal = document.getElementById("detailModal");
  const modalBody = document.getElementById("detailModalBody");
  let oxirgiFokus = null;

  function openModal(id) {
    const qurilma = KATALOG.getQurilma(id);
    if (!modal || !modalBody || !qurilma) return false;
    oxirgiFokus = document.activeElement;
    modalBody.innerHTML = modalHTML(qurilma);
    modalBody.dataset.id = qurilma.id;
    modal.hidden = false;
    document.body.classList.add("modal-ochiq");
    const yopish = modal.querySelector(".modal-yopish");
    if (yopish) yopish.focus();
    return true;
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-ochiq");
    if (oxirgiFokus && typeof oxirgiFokus.focus === "function") oxirgiFokus.focus();
  }

  if (modal) {
    modal.querySelectorAll("[data-yopish]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  /* Alohida sahifani avtomatik to‘ldirish */
  const sahifaContent = document.getElementById("qurilmaContent");
  if (sahifaContent) {
    const params = new URLSearchParams(window.location.search);
    const qurilma = KATALOG.getQurilma(params.get("id"));
    sahifaContent.innerHTML = qurilma ? sahifaHTML(qurilma) : topilmadiHTML();
    document.title = qurilma
      ? qurilma.nomi + " — Kompyuter tizimi | Elektron katalog"
      : "Qurilma topilmadi — Kompyuter tizimi | Elektron katalog";

    const SEVIMLILAR_KALITI = "katalog_sevimlilar";
    function sevimlilarniOqi() {
      try {
        const qiymat = localStorage.getItem(SEVIMLILAR_KALITI);
        return new Set(qiymat ? JSON.parse(qiymat) : []);
      } catch (xato) { return new Set(); }
    }

    /* Rasmni kattalashtirish (alohida sahifada) */
    const oyna = document.createElement("div");
    oyna.className = "rasm-oynasi";
    oyna.id = "sahifaRasmOynasi";
    oyna.hidden = true;
    oyna.innerHTML =
      '<div class="modal-orqa" data-yopish></div>' +
      '<div class="rasm-oynasi-ich">' +
      '  <button class="modal-yopish" type="button" data-yopish aria-label="Oynani yopish">&times;</button>' +
      '  <img src="' + escapeHTML(FALLBACK) + '" alt="">' +
      "  <p></p>" +
      "</div>";
    document.body.appendChild(oyna);
    oyna.querySelectorAll("[data-yopish]").forEach(function (el) {
      el.addEventListener("click", function () {
        oyna.hidden = true;
        document.body.classList.remove("modal-ochiq");
      });
    });

    sahifaContent.addEventListener("click", function (hodisa) {
      const saqlash = hodisa.target.closest("[data-sahifa-saqlash]");
      const kattalashtirish = hodisa.target.closest("[data-kattalashtirish]");
      if (saqlash) {
        const id = saqlash.dataset.sahifaSaqlash;
        const q = KATALOG.getQurilma(id);
        if (!q) return;
        const royxat = sevimlilarniOqi();
        if (royxat.has(id)) {
          royxat.delete(id);
          saqlash.textContent = "Saqlanganlarga qo‘shish";
          saqlash.classList.remove("faol");
        } else {
          royxat.add(id);
          saqlash.textContent = "★ Saqlangan";
          saqlash.classList.add("faol");
        }
        try { localStorage.setItem(SEVIMLILAR_KALITI, JSON.stringify(Array.from(royxat))); } catch (xato) { /* cheklov */ }
      } else if (kattalashtirish) {
        const q = KATALOG.getQurilma(kattalashtirish.dataset.kattalashtirish);
        if (!q) return;
        const img = oyna.querySelector("img");
        img.dataset.zaxira = "";
        img.src = KATALOG.rasmManbili(q.rasm);
        img.alt = q.nomi + " rasmi";
        oyna.querySelector("p").textContent = q.nomi + " — " + q.qisqa;
        oyna.hidden = false;
        document.body.classList.add("modal-ochiq");
        oyna.querySelector(".modal-yopish").focus();
      }
    });

    if (qurilma) {
      const tugma = sahifaContent.querySelector("[data-sahifa-saqlash]");
      if (tugma && sevimlilarniOqi().has(qurilma.id)) {
        tugma.textContent = "★ Saqlangan";
        tugma.classList.add("faol");
      }
    }

    document.addEventListener("keydown", function (hodisa) {
      if (hodisa.key === "Escape" && !oyna.hidden) {
        oyna.hidden = true;
        document.body.classList.remove("modal-ochiq");
      }
    });
  }

  return {
    escapeHTML,
    rasmHTML,
    modalHTML,
    sahifaHTML,
    topilmadiHTML,
    openModal,
    closeModal
  };
})();
