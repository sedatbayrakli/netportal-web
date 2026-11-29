// NetPortal tanıtım sayfası etkileşimleri: süreç sekmeleri, 18 ekranlı 2 satırlı yatay slider,
// tam boy lightbox modalı, mobil menü kapanışı ve çalışan demo talep formu.
import { SCREENSHOT_ITEMS } from "../data/screenshots.js";

const EKRAN_HARITASI = new Map(SCREENSHOT_ITEMS.map((oge) => [oge.id, oge]));

function etkilesimiBaslat() {
  // 1. Lightbox modal kontrolü (hem süreç önizlemeleri hem 18 galeri kartı açar)
  const diyalog = document.getElementById("np-lightbox");
  const lbBaslik = document.getElementById("np-lb-title");
  const lbKategori = document.getElementById("np-lb-cat");
  const lbUrl = document.getElementById("np-lb-url");
  const lbGorunum = document.getElementById("np-lb-viewport");
  const lbAciklama = document.getElementById("np-lb-desc");
  const lbSayac = document.getElementById("np-lb-counter");
  const lbKapat = document.getElementById("np-lb-close");
  const lbOnceki = document.getElementById("np-lb-prev");
  const lbSonraki = document.getElementById("np-lb-next");

  let lbListe = SCREENSHOT_ITEMS;
  let lbIndeks = 0;
  let sonTetikleyen = null;

  function lightboxGuncelle() {
    const kayit = lbListe[lbIndeks];
    if (!kayit || !diyalog) return;
    lbBaslik.textContent = kayit.title;
    lbKategori.textContent = kayit.categoryLabel;
    lbUrl.textContent = kayit.url;
    lbAciklama.textContent = kayit.description;
    if (lbSayac) lbSayac.textContent = `${lbIndeks + 1} / ${lbListe.length}`;
    lbGorunum.innerHTML = `<img src="${kayit.image}" alt="${kayit.alt}" width="1280" height="800">`;
  }

  function lightboxAc(screenId, tetikleyen, liste = SCREENSHOT_ITEMS) {
    if (!diyalog) return;
    lbListe = liste.length ? liste : SCREENSHOT_ITEMS;
    const bulunan = lbListe.findIndex((item) => item.id === screenId);
    lbIndeks = bulunan >= 0 ? bulunan : 0;
    sonTetikleyen = tetikleyen || null;
    lightboxGuncelle();
    if (typeof diyalog.showModal === "function") {
      diyalog.showModal();
    } else {
      diyalog.setAttribute("open", "");
    }
  }

  function lightboxGezin(yon) {
    if (!lbListe.length) return;
    lbIndeks = (lbIndeks + yon + lbListe.length) % lbListe.length;
    lightboxGuncelle();
  }

  if (diyalog) {
    lbKapat?.addEventListener("click", () => diyalog.close());
    lbOnceki?.addEventListener("click", () => lightboxGezin(-1));
    lbSonraki?.addEventListener("click", () => lightboxGezin(1));
    diyalog.addEventListener("click", (olay) => {
      if (olay.target === diyalog) diyalog.close();
    });
    diyalog.addEventListener("keydown", (olay) => {
      if (olay.key === "ArrowLeft") {
        olay.preventDefault();
        lightboxGezin(-1);
      } else if (olay.key === "ArrowRight") {
        olay.preventDefault();
        lightboxGezin(1);
      }
    });
    diyalog.addEventListener("close", () => {
      if (sonTetikleyen && typeof sonTetikleyen.focus === "function") {
        sonTetikleyen.focus();
      }
    });
  }

  // 2. Şirket İçi İSG ve Sağlıkta SKS bölümlerindeki etkileşimli süreç sekmeleri
  for (const kapsayici of document.querySelectorAll("[data-np-tabs]")) {
    const sekmeler = Array.from(kapsayici.querySelectorAll(".np-step-tab"));
    const urlEl = kapsayici.querySelector("[data-tab-url]");
    const badgeEl = kapsayici.querySelector("[data-tab-badge]");
    const imgEl = kapsayici.querySelector("[data-tab-img]");
    const titleEl = kapsayici.querySelector("[data-tab-title]");
    const descEl = kapsayici.querySelector("[data-tab-desc]");
    const zoomBtn = kapsayici.querySelector("[data-tab-zoom]");

    let aktifEkranId = sekmeler[0]?.getAttribute("data-screen") || "";

    function sekmeSec(buton) {
      const ekranId = buton.getAttribute("data-screen");
      const kayit = EKRAN_HARITASI.get(ekranId);
      if (!kayit) return;
      aktifEkranId = ekranId;

      for (const s of sekmeler) {
        const secili = s === buton;
        s.setAttribute("aria-selected", secili ? "true" : "false");
        s.classList.toggle("is-active", secili);
      }

      if (urlEl) urlEl.textContent = kayit.url;
      if (badgeEl) badgeEl.textContent = kayit.badge || kayit.categoryLabel;
      if (titleEl) titleEl.textContent = kayit.title;
      if (descEl) descEl.textContent = kayit.description;
      if (imgEl) {
        imgEl.src = kayit.thumb;
        imgEl.alt = kayit.alt;
      }
    }

    for (const sekme of sekmeler) {
      sekme.addEventListener("click", () => sekmeSec(sekme));
    }

    zoomBtn?.addEventListener("click", () => {
      lightboxAc(aktifEkranId, zoomBtn, SCREENSHOT_ITEMS);
    });
  }

  // 3. 18 Ekranlı Galeri: Kategori Filtreleme + 2 Satırlı İleri/Geri Yatay Kaydırmalı Slider
  const bolum = document.getElementById("ekranlar");
  if (bolum) {
    const filtreButonlari = Array.from(bolum.querySelectorAll(".np-filter-btn"));
    const sliderRayi = bolum.querySelector("#np-slider-track");
    const oncekiBtn = bolum.querySelector("#np-slider-prev");
    const sonrakiBtn = bolum.querySelector("#np-slider-next");
    const sayacBilgi = bolum.querySelector("#np-slider-info");
    const tumKartlar = Array.from(bolum.querySelectorAll(".np-screen-card"));

    let aktifKategori = "all";
    let baslangicIndeks = 0;

    function gorunurKayitlar() {
      return SCREENSHOT_ITEMS.filter(
        (oge) => aktifKategori === "all" || oge.category === aktifKategori
      );
    }

    function sutunSayisiBul() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function galeriGuncelle(yon = "") {
      for (const btn of filtreButonlari) {
        const secili = btn.getAttribute("data-filter") === aktifKategori;
        btn.setAttribute("aria-pressed", secili ? "true" : "false");
      }

      const eslesenKartlar = tumKartlar.filter((kart) => {
        const kartKat = kart.getAttribute("data-category");
        return aktifKategori === "all" || kartKat === aktifKategori;
      });

      const sutun = sutunSayisiBul();
      const satir = eslesenKartlar.length <= sutun ? 1 : 2;
      const gorunenKapasite = sutun * satir;
      const adim = satir; // Her tıklamada 1 tam sütun (2 satır = 2 kart) ileri/geri kayar
      const maxBaslangic = Math.max(0, eslesenKartlar.length - gorunenKapasite);

      if (baslangicIndeks > maxBaslangic) {
        baslangicIndeks = maxBaslangic;
      }
      if (baslangicIndeks < 0) {
        baslangicIndeks = 0;
      }

      const aktifPencere = eslesenKartlar.slice(baslangicIndeks, baslangicIndeks + gorunenKapasite);

      for (const kart of tumKartlar) {
        kart.hidden = !aktifPencere.includes(kart);
      }

      if (sliderRayi) {
        sliderRayi.classList.toggle("is-single-row", satir === 1);
        sliderRayi.classList.remove("is-next", "is-prev");
        if (yon) {
          void sliderRayi.offsetWidth;
          sliderRayi.classList.add(yon === "next" ? "is-next" : "is-prev");
        }
        sliderRayi.replaceChildren(...eslesenKartlar);
      }

      if (oncekiBtn) oncekiBtn.disabled = baslangicIndeks <= 0;
      if (sonrakiBtn) sonrakiBtn.disabled = baslangicIndeks >= maxBaslangic;

      if (sayacBilgi) {
        const bas = eslesenKartlar.length ? baslangicIndeks + 1 : 0;
        const bit = baslangicIndeks + aktifPencere.length;
        sayacBilgi.textContent = `${bas}–${bit} / ${eslesenKartlar.length}`;
      }

      // Kaydırma adımını veri niteliğinde sakla
      if (sliderRayi) sliderRayi.dataset.step = String(adim);
    }

    for (const btn of filtreButonlari) {
      btn.addEventListener("click", () => {
        aktifKategori = btn.getAttribute("data-filter") || "all";
        baslangicIndeks = 0;
        galeriGuncelle("next");
      });
    }

    function ilerle(delta) {
      const adim = Number(sliderRayi?.dataset.step || "2");
      const eski = baslangicIndeks;
      baslangicIndeks += delta * adim;
      galeriGuncelle(delta > 0 ? "next" : "prev");
      if (baslangicIndeks === eski && delta < 0) baslangicIndeks = 0;
    }

    oncekiBtn?.addEventListener("click", () => ilerle(-1));
    sonrakiBtn?.addEventListener("click", () => ilerle(1));

    // Dokunmatik ve trackpad yatay kaydırma (swipe) desteği
    let dokunusX = 0;
    sliderRayi?.addEventListener("touchstart", (e) => {
      dokunusX = e.changedTouches[0]?.clientX || 0;
    }, { passive: true });

    sliderRayi?.addEventListener("touchend", (e) => {
      const bitisX = e.changedTouches[0]?.clientX || 0;
      const fark = dokunusX - bitisX;
      if (Math.abs(fark) > 42) {
        ilerle(fark > 0 ? 1 : -1);
      }
    }, { passive: true });

    window.addEventListener("resize", () => galeriGuncelle(""));

    for (const kart of tumKartlar) {
      const tetik = kart.querySelector(".np-screen-card__trigger");
      if (!tetik) continue;
      tetik.addEventListener("click", () => {
        lightboxAc(kart.getAttribute("data-screen-id"), tetik, gorunurKayitlar());
      });
    }

    galeriGuncelle("");
  }

  // 4. Mobil menüde bölüm bağlantısına tıklandığında menüyü kapat
  const ustBar = document.querySelector("header.nav");
  const menuToggle = document.querySelector(".nav__toggle");
  if (ustBar) {
    for (const link of ustBar.querySelectorAll('.nav__links a[href^="#"]')) {
      link.addEventListener("click", () => {
        if (ustBar.classList.contains("is-open")) {
          ustBar.classList.remove("is-open");
          document.body.classList.remove("nav-locked");
          menuToggle?.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  // 5. Çalışan Demo Talep Formu (E-posta taslağı + Pano kopyalama, form action yok)
  const demoForm = document.getElementById("np-demo-form");
  const demoSonuc = document.getElementById("np-demo-result");
  const demoMailto = document.getElementById("np-demo-mailto");
  const demoKopyala = document.getElementById("np-demo-copy");
  const demoOzet = document.getElementById("np-demo-summary");

  if (demoForm && demoSonuc) {
    let sonMetin = "";
    demoForm.addEventListener("submit", (olay) => {
      olay.preventDefault();
      if (!demoForm.checkValidity()) return;

      const ad = document.getElementById("f-name")?.value.trim() || "";
      const kurum = document.getElementById("f-org")?.value.trim() || "";
      const eposta = document.getElementById("f-email")?.value.trim() || "";
      const modul = document.getElementById("f-module")?.value.trim() || "";

      sonMetin = [
        "NetPortal Kurumsal Demo Talebi",
        `Ad Soyad: ${ad}`,
        `Kurum Adı: ${kurum}`,
        `Kurumsal E-posta: ${eposta}`,
        `Öncelikli Kapsam: ${modul}`
      ].join("\n");

      const konu = encodeURIComponent(`NetPortal Demo Talebi - ${kurum}`);
      const govde = encodeURIComponent(sonMetin);
      if (demoMailto) {
        demoMailto.href = `mailto:info@netportal.com.tr?subject=${konu}&body=${govde}`;
      }
      if (demoOzet) {
        demoOzet.textContent = `${kurum} (${ad}) için canlı demo talebiniz hazırlandı. E-posta taslağını açabilir veya özeti kopyalayabilirsiniz.`;
      }
      demoSonuc.hidden = false;
    });

    demoKopyala?.addEventListener("click", async () => {
      if (!sonMetin) return;
      try {
        await navigator.clipboard.writeText(sonMetin);
        demoKopyala.textContent = "Talep Kopyalandı ✓";
        setTimeout(() => {
          demoKopyala.textContent = "Özeti Kopyala";
        }, 2400);
      } catch {
        demoKopyala.textContent = "info@netportal.com.tr";
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", etkilesimiBaslat);
} else {
  etkilesimiBaslat();
}
