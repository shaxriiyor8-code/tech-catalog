/* ============================================================
   KOMPYUTER TIZIMI — ELEKTRON KATALOG
   Bosh sahifa: qidiruv, filtr, mashhur qurilmalar, sxema, lug‘at
   ============================================================ */
(function () {
  "use strict";

  const KATALOG = window.KATALOG_DATA;
  const DETAIL = window.DETAIL;
  const $ = function (id) { return document.getElementById(id); };

  const SAQLASH = {
    sevimlilar: "katalog_sevimlilar",
    mavzu: "katalog_mavzu"
  };

  function yukla(kalit, zaxira) {
    try {
      const qiymat = localStorage.getItem(kalit);
      return qiymat ? JSON.parse(qiymat) : zaxira;
    } catch (xato) {
      return zaxira;
    }
  }
  function saqla(kalit, qiymat) {
    try { localStorage.setItem(kalit, JSON.stringify(qiymat)); } catch (xato) { /* cheklov bo‘lsa */ }
  }
  function escapeHTML(matn) { return DETAIL.escapeHTML(matn); }
  function normallashtir(matn) {
    return String(matn).toLowerCase().replace(/[‘’'`´]/g, "").normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").trim();
  }

  const holat = {
    qidiruv: "",
    kategoriya: "barchasi",
    saralash: "katalog",
    faqatSaqlangan: false,
    sevimlilar: new Set(yukla(SAQLASH.sevimlilar, [])),
    sxemaTugun: "ona-plata",
    jarayonQadam: 0,
    oxirgiFokus: null
  };

  /* ---------- Bildirishnoma ---------- */
  let bildirishnomaTaymer = null;
  function bildirishnoma(matn) {
    const el = $("bildirishnoma");
    if (!el) return;
    el.textContent = matn;
    el.hidden = false;
    clearTimeout(bildirishnomaTaymer);
    bildirishnomaTaymer = setTimeout(function () { el.hidden = true; }, 2300);
  }

  /* ---------- Mavzu ---------- */
  function mavzuniQollash(mavzu) {
    document.documentElement.dataset.theme = mavzu;
    saqla(SAQLASH.mavzu, mavzu);
  }
  mavzuniQollash(yukla(SAQLASH.mavzu, "qorong‘i"));
  if ($("mavzuTugma")) {
    $("mavzuTugma").addEventListener("click", function () {
      mavzuniQollash(document.documentElement.dataset.theme === "qorong‘i" ? "yorug‘" : "qorong‘i");
    });
  }

  /* ---------- Mobil menyu ---------- */
  const menyuTugma = $("menyuTugma");
  const asosiyMenyu = document.querySelector(".asosiy-menyu");
  if (menyuTugma && asosiyMenyu) {
    menyuTugma.addEventListener("click", function () {
      const ochilgan = asosiyMenyu.classList.toggle("ochiq");
      menyuTugma.setAttribute("aria-expanded", String(ochilgan));
    });
    asosiyMenyu.querySelectorAll("a").forEach(function (havola) {
      havola.addEventListener("click", function () {
        asosiyMenyu.classList.remove("ochiq");
        menyuTugma.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Statistika ---------- */
  $("statQurilma").textContent = KATALOG.QURILMALAR.length;
  $("statParametr").textContent = KATALOG.QURILMALAR.reduce(function (yigindi, q) {
    return yigindi + q.xususiyatlar.length;
  }, 0);
  $("statAtama").textContent = KATALOG.ATAMALAR.length;

  /* ---------- Kartalar ---------- */
  function kartaHTML(qurilma, tartib) {
    const saqlangan = holat.sevimlilar.has(qurilma.id);
    const birinchiXususiyatlar = qurilma.xususiyatlar.slice(0, 2);
    return (
      '<article class="qurilma-karta' + (saqlangan ? " saqlangan" : "") + '" data-id="' + escapeHTML(qurilma.id) +
      '" style="--animation-kechikish:' + Math.min(tartib || 0, 9) * 35 + 'ms">' +
      '  <div class="karta-rasm" data-harakat="rasm" title="Rasmni kattalashtirish">' +
      DETAIL.rasmHTML(qurilma.rasm, qurilma.nomi) +
      '    <span class="karta-nishon">' + escapeHTML(qurilma.turi) + "</span>" +
      '    <button class="karta-ikon" type="button" data-harakat="saqlash" title="Saqlash" aria-label="Saqlash" aria-pressed="' + saqlangan + '">' +
      '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>' +
      "    </button>" +
      "  </div>" +
      '  <div class="karta-matn">' +
      '    <h3>' + escapeHTML(qurilma.nomi) + "</h3>" +
      '    <p class="karta-qisqa">' + escapeHTML(qurilma.qisqa) + "</p>" +
      '    <div class="xususiyat-belgilari">' +
      birinchiXususiyatlar.map(function (x) {
        return '<span title="' + escapeHTML(x[0]) + '">' + escapeHTML(x[1]) + "</span>";
      }).join("") +
      "    </div>" +
      '    <div class="karta-past">' +
      '      <button class="tugma tugma-asosiy" type="button" data-harakat="batafsil">Batafsil ma’lumot</button>' +
      '      <a class="tugma tugma-chevron" href="qurilma.html?id=' + encodeURIComponent(qurilma.id) + '">Sahifa</a>' +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function mashhurQurilmalarniChiz() {
    const mashhur = KATALOG.QURILMALAR.filter(function (q) { return q.mashhur; }).slice(0, 6);
    $("mashhurQurilmalar").innerHTML = mashhur.map(function (q, i) { return kartaHTML(q, i); }).join("");
  }

  /* ---------- Filtrlash va qidiruv ---------- */
  function filtrlangan() {
    const sorov = normallashtir(holat.qidiruv);
    let royxat = KATALOG.QURILMALAR.filter(function (q) {
      if (holat.kategoriya !== "barchasi" && q.kategoriya !== holat.kategoriya) return false;
      if (holat.faqatSaqlangan && !holat.sevimlilar.has(q.id)) return false;
      if (!sorov) return true;
      const matn = normallashtir([
        q.nomi, q.turi, q.qisqa, q.kategoriya, q.namuna, q.tavsif,
        q.vazifa, q.ishlash, q.maslahat, q.kalitSozlar.join(" "),
        q.imkoniyatlar.join(" "),
        q.xususiyatlar.map(function (x) { return x.join(" "); }).join(" ")
      ].join(" "));
      return sorov.split(/\s+/).every(function (soz) { return matn.includes(soz); });
    });

    if (holat.saralash === "nomi") {
      royxat.sort(function (a, b) { return a.nomi.localeCompare(b.nomi, "uz"); });
    } else if (holat.saralash === "kategoriya") {
      royxat.sort(function (a, b) {
        return a.kategoriya.localeCompare(b.kategoriya, "uz") || a.nomi.localeCompare(b.nomi, "uz");
      });
    }
    return royxat;
  }

  function kategoriyaTugmalariniChiz() {
    const tugmalar = ["barchasi"].concat(KATALOG.KATEGORIYALAR);
    $("kategoriyaFiltrlari").innerHTML = tugmalar.map(function (kat) {
      const son = kat === "barchasi"
        ? KATALOG.QURILMALAR.length
        : KATALOG.QURILMALAR.filter(function (q) { return q.kategoriya === kat; }).length;
      return '<button class="filtr-tugma' + (holat.kategoriya === kat ? " faol" : "") +
        '" type="button" data-kategoriya="' + escapeHTML(kat) + '" aria-pressed="' + (holat.kategoriya === kat) + '">' +
        (kat === "barchasi" ? "Barchasi" : escapeHTML(kat)) + '<span class="filtr-son">' + son + "</span></button>";
    }).join("");
  }

  function katalogChiz() {
    const royxat = filtrlangan();
    $("natijaSon").textContent = royxat.length + " ta qurilma";
    $("boshNatija").hidden = royxat.length !== 0;
    $("qurilmaTarmoq").innerHTML = royxat.map(function (q, i) { return kartaHTML(q, i); }).join("");
  }

  function sevimliSoniniYangilash() {
    const nishon = $("saqlanganlarSon");
    nishon.textContent = holat.sevimlilar.size;
    nishon.hidden = holat.sevimlilar.size === 0;
    $("faqatSaqlanganlar").setAttribute("aria-pressed", String(holat.faqatSaqlangan));
    $("faqatSaqlanganlar").classList.toggle("faol", holat.faqatSaqlangan);
  }

  function sevimliniAlmashtirish(id) {
    const qurilma = KATALOG.getQurilma(id);
    if (!qurilma) return;
    if (holat.sevimlilar.has(id)) {
      holat.sevimlilar.delete(id);
      bildirishnoma(qurilma.nomi + " saqlanganlardan olib tashlandi");
    } else {
      holat.sevimlilar.add(id);
      bildirishnoma(qurilma.nomi + " saqlanganlarga qo‘shildi");
    }
    saqla(SAQLASH.sevimlilar, Array.from(holat.sevimlilar));
    sevimliSoniniYangilash();
    mashhurQurilmalarniChiz();
    katalogChiz();
    yangilashModalTugmasi(id);
  }

  function yangilashModalTugmasi(id) {
    const tugma = document.querySelector('[data-modal-saqlash="' + id + '"]');
    if (tugma) {
      tugma.textContent = holat.sevimlilar.has(id) ? "★ Saqlangan" : "Saqlanganlarga qo‘shish";
      tugma.classList.toggle("faol", holat.sevimlilar.has(id));
    }
    const sahifaTugma = document.querySelector('[data-sahifa-saqlash="' + id + '"]');
    if (sahifaTugma) {
      sahifaTugma.textContent = holat.sevimlilar.has(id) ? "★ Saqlangan" : "Saqlanganlarga qo‘shish";
      sahifaTugma.classList.toggle("faol", holat.sevimlilar.has(id));
    }
  }

  function filtrlarniTiklash() {
    holat.qidiruv = "";
    holat.kategoriya = "barchasi";
    holat.saralash = "katalog";
    holat.faqatSaqlangan = false;
    $("qidiruv").value = "";
    $("qidiruvTozalash").hidden = true;
    $("saralash").value = "katalog";
    kategoriyaTugmalariniChiz();
    sevimliSoniniYangilash();
    katalogChiz();
  }

  /* Kartadagi barcha harakatlar (mashhur + katalog) */
  function kartaBosish(hodisa) {
    const karta = hodisa.target.closest(".qurilma-karta");
    if (!karta) return;
    const id = karta.dataset.id;
    const harakatEl = hodisa.target.closest("[data-harakat]");
    const harakat = harakatEl ? harakatEl.dataset.harakat : "batafsil";
    if (harakat === "saqlash") sevimliniAlmashtirish(id);
    else if (harakat === "rasm") rasmOynasiniOchish(id);
    else DETAIL.openModal(id);
  }
  $("mashhurQurilmalar").addEventListener("click", kartaBosish);
  $("qurilmaTarmoq").addEventListener("click", kartaBosish);

  $("kategoriyaFiltrlari").addEventListener("click", function (hodisa) {
    const tugma = hodisa.target.closest("[data-kategoriya]");
    if (!tugma) return;
    holat.kategoriya = tugma.dataset.kategoriya;
    kategoriyaTugmalariniChiz();
    katalogChiz();
  });

  $("qidiruv").addEventListener("input", function () {
    holat.qidiruv = this.value;
    $("qidiruvTozalash").hidden = !holat.qidiruv;
    katalogChiz();
  });
  $("qidiruvTozalash").addEventListener("click", function () {
    $("qidiruv").value = "";
    holat.qidiruv = "";
    this.hidden = true;
    katalogChiz();
    $("qidiruv").focus();
  });
  $("saralash").addEventListener("change", function () {
    holat.saralash = this.value;
    katalogChiz();
  });
  $("faqatSaqlanganlar").addEventListener("click", function () {
    holat.faqatSaqlangan = !holat.faqatSaqlangan;
    sevimliSoniniYangilash();
    katalogChiz();
  });
  $("saqlanganlarTugma").addEventListener("click", function () {
    holat.faqatSaqlangan = !holat.faqatSaqlangan;
    sevimliSoniniYangilash();
    katalogChiz();
    $("katalog").scrollIntoView({ behavior: "smooth" });
  });
  $("filtrlarniTiklash").addEventListener("click", filtrlarniTiklash);
  $("tiklashTugma").addEventListener("click", filtrlarniTiklash);

  /* ---------- Rasmni kattalashtirish oynasi ---------- */
  const rasmOynasi = $("rasmOynasi");
  function rasmOynasiniOchish(id) {
    const qurilma = KATALOG.getQurilma(id);
    if (!qurilma) return;
    holat.oxirgiFokus = document.activeElement;
    const img = $("rasmOynasiImg");
    img.dataset.zaxira = "";
    img.src = KATALOG.rasmManbili(qurilma.rasm);
    img.alt = qurilma.nomi + " rasmi";
    $("rasmOynasiMatn").textContent = qurilma.nomi + " — " + qurilma.qisqa;
    rasmOynasi.hidden = false;
    document.body.classList.add("modal-ochiq");
    rasmOynasi.querySelector(".modal-yopish").focus();
  }
  function rasmOynasiniYopish() {
    if (rasmOynasi.hidden) return;
    rasmOynasi.hidden = true;
    if ($("detailModal").hidden) document.body.classList.remove("modal-ochiq");
    if (holat.oxirgiFokus && typeof holat.oxirgiFokus.focus === "function") holat.oxirgiFokus.focus();
  }
  rasmOynasi.querySelectorAll("[data-yopish]").forEach(function (el) {
    el.addEventListener("click", rasmOynasiniYopish);
  });

  /* Modal ichidagi harakatlar */
  $("detailModalBody").addEventListener("click", function (hodisa) {
    const saqlash = hodisa.target.closest("[data-modal-saqlash]");
    const kattalashtirish = hodisa.target.closest("[data-kattalashtirish]");
    if (saqlash) sevimliniAlmashtirish(saqlash.dataset.modalSaqlash);
    else if (kattalashtirish) rasmOynasiniOchish(kattalashtirish.dataset.kattalashtirish);
  });

  $("tasodifiyTugma").addEventListener("click", function () {
    const qurilma = KATALOG.QURILMALAR[Math.floor(Math.random() * KATALOG.QURILMALAR.length)];
    DETAIL.openModal(qurilma.id);
    yangilashModalTugmasi(qurilma.id);
  });

  /* ---------- «Kompyuter qanday ishlaydi?» sxemasi ---------- */
  function sxemaTugunlariniChiz() {
    const tugunlar = KATALOG.SXEMA.tugunlar;
    const qadam = KATALOG.SXEMA.qadamlar[holat.jarayonQadam];
    $("sxemaTugunlar").innerHTML = tugunlar.map(function (t) {
      const faol = t.id === holat.sxemaTugun || qadam.faol.includes(t.id);
      return '<button class="sxema-tugun' + (faol ? " faol" : "") +
        '" type="button" data-sxema="' + escapeHTML(t.id) + '" aria-pressed="' + (t.id === holat.sxemaTugun) + '">' +
        '<span class="sxema-rasm">' + DETAIL.rasmHTML(t.rasm, t.nomi) + "</span>" +
        "<strong>" + escapeHTML(t.nomi) + "</strong>" +
        "<small>" + escapeHTML(t.qisqa) + "</small>" +
        "</button>";
    }).join('<span class="sxema-aloqa" aria-hidden="true">⇄</span>');
  }

  function sxemaMalumotiniChiz() {
    const tugun = KATALOG.SXEMA.tugunlar.find(function (t) { return t.id === holat.sxemaTugun; });
    if (!tugun) return;
    $("sxemaMalumot").innerHTML =
      '<h3>' + escapeHTML(tugun.nomi) + "</h3>" +
      '<p><strong>Vazifasi:</strong> ' + escapeHTML(tugun.vazifa) + "</p>" +
      '<p><strong>Aloqasi:</strong> ' + escapeHTML(tugun.aloqa) + "</p>" +
      '<p class="sxema-izoh">' + escapeHTML(tugun.izoh) + "</p>";
  }

  function jarayonChiz() {
    const qadamlar = KATALOG.SXEMA.qadamlar;
    const qadam = qadamlar[holat.jarayonQadam];
    $("jarayonSarlavha").textContent = qadam.sarlavha;
    $("jarayonMatn").textContent = qadam.matn;
    $("jarayonBosqichlar").innerHTML = qadamlar.map(function (_, i) {
      return '<button class="bosqich-nuqta' + (i === holat.jarayonQadam ? " faol" : "") +
        '" type="button" data-qadam="' + i + '" aria-label="' + (i + 1) + '-qadam">' + (i + 1) + "</button>";
    }).join("");
    $("jarayonOldingi").disabled = holat.jarayonQadam === 0;
    $("jarayonKeyingi").disabled = holat.jarayonQadam === qadamlar.length - 1;
    sxemaTugunlariniChiz();
  }

  $("sxemaTugunlar").addEventListener("click", function (hodisa) {
    const tugma = hodisa.target.closest("[data-sxema]");
    if (!tugma) return;
    holat.sxemaTugun = tugma.dataset.sxema;
    sxemaTugunlariniChiz();
    sxemaMalumotiniChiz();
  });

  $("jarayonOldingi").addEventListener("click", function () {
    if (holat.jarayonQadam > 0) {
      holat.jarayonQadam -= 1;
      jarayonChiz();
    }
  });
  $("jarayonKeyingi").addEventListener("click", function () {
    if (holat.jarayonQadam < KATALOG.SXEMA.qadamlar.length - 1) {
      holat.jarayonQadam += 1;
      jarayonChiz();
    }
  });
  $("jarayonBoshidan").addEventListener("click", function () {
    holat.jarayonQadam = 0;
    jarayonChiz();
  });
  $("jarayonBosqichlar").addEventListener("click", function (hodisa) {
    const tugma = hodisa.target.closest("[data-qadam]");
    if (!tugma) return;
    holat.jarayonQadam = Number(tugma.dataset.qadam);
    jarayonChiz();
  });

  /* ---------- Atamalar lug‘ati ---------- */
  function atamalarniChiz(sorov) {
    const soz = normallashtir(sorov || "");
    const royxat = KATALOG.ATAMALAR.filter(function (a) {
      return !soz || normallashtir(a.atama + " " + a.izoh).includes(soz);
    });
    $("atamaSon").textContent = royxat.length + " ta atama";
    $("atamaRoyxat").innerHTML = royxat.length
      ? royxat.map(function (a) {
          return '<details class="atama-karta"><summary>' + escapeHTML(a.atama) + "</summary><p>" +
            escapeHTML(a.izoh) + "</p></details>";
        }).join("")
      : '<p class="atama-bosh">Bunday atama topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</p>';
  }
  $("atamaQidiruv").addEventListener("input", function () {
    atamalarniChiz(this.value);
  });

  /* ---------- Klaviatura va skrol ---------- */
  document.addEventListener("keydown", function (hodisa) {
    if (hodisa.key === "Escape") {
      if (!rasmOynasi.hidden) rasmOynasiniYopish();
      else DETAIL.closeModal();
    }
    if (hodisa.key === "/" && document.activeElement !== $("qidiruv") &&
        $("detailModal").hidden && rasmOynasi.hidden) {
      hodisa.preventDefault();
      $("qidiruv").focus();
      $("katalog").scrollIntoView({ behavior: "smooth" });
    }
  });

  const bolimlar = ["bosh", "katalog", "sxema", "atamalar", "loyiha"].map(function (id) { return $(id); });
  const menyuHavolalari = Array.from(document.querySelectorAll(".nav-havola"));
  window.addEventListener("scroll", function () {
    const y = window.scrollY + 150;
    let faol = "bosh";
    bolimlar.forEach(function (bolim) {
      if (bolim && bolim.offsetTop <= y) faol = bolim.id;
    });
    menyuHavolalari.forEach(function (havola) {
      havola.classList.toggle("faol", havola.getAttribute("href") === "#" + faol);
    });
  }, { passive: true });

  /* ---------- Boshlang‘ich chizish ---------- */
  mashhurQurilmalarniChiz();
  kategoriyaTugmalariniChiz();
  katalogChiz();
  sevimliSoniniYangilash();
  sxemaTugunlariniChiz();
  sxemaMalumotiniChiz();
  jarayonChiz();
  atamalarniChiz("");
})();
