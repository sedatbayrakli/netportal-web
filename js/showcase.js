// NetPortal tanıtım sayfası etkileşimleri: süreç sekmeleri, tek satırlı yatay slider,
// tam boy lightbox modalı, mobil menü kapanışı ve demo@netportal.com.tr canlı demo formu.
import { SCREENSHOT_ITEMS } from "../data/screenshots.js?v=20261201d";

const EKRAN_HARITASI = new Map(SCREENSHOT_ITEMS.map((oge) => [oge.id, oge]));

function etkilesimiBaslat() {
  // 1. Lightbox modal kontrolü (hem süreç önizlemeleri hem galeri kartları açar)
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

  // 3. Uygulama Ekranları Galerisi: Kategori Filtreleme + Tek Satırlı Yatay Slider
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
      const gorunenKapasite = sutun;
      const adim = sutun;
      const maxBaslangic = Math.max(0, eslesenKartlar.length - gorunenKapasite);

      if (baslangicIndeks > maxBaslangic) baslangicIndeks = maxBaslangic;
      if (baslangicIndeks < 0) baslangicIndeks = 0;

      const aktifPencere = eslesenKartlar.slice(baslangicIndeks, baslangicIndeks + gorunenKapasite);

      for (const kart of tumKartlar) {
        kart.hidden = !aktifPencere.includes(kart);
      }

      if (sliderRayi) {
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
      const adim = Number(sliderRayi?.dataset.step || "3");
      const eski = baslangicIndeks;
      baslangicIndeks += delta * adim;
      galeriGuncelle(delta > 0 ? "next" : "prev");
      if (baslangicIndeks === eski && delta < 0) baslangicIndeks = 0;
    }

    oncekiBtn?.addEventListener("click", () => ilerle(-1));
    sonrakiBtn?.addEventListener("click", () => ilerle(1));

    // Dokunmatik yatay kaydırma (swipe) desteği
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

  // 5. Canlı Demo Talep Formu (demo@netportal.com.tr AJAX gönderimi + mailto/WhatsApp/Kopyala yedeği)
  const demoForm = document.getElementById("np-demo-form");
  const demoSonuc = document.getElementById("np-demo-result");
  const demoMailto = document.getElementById("np-demo-mailto");
  const demoWhatsapp = document.getElementById("np-demo-wa");
  const demoKopyala = document.getElementById("np-demo-copy");
  const demoOzet = document.getElementById("np-demo-summary");
  const gonderBtn = demoForm?.querySelector('button[type="submit"]');

  if (demoForm && demoSonuc) {
    let sonMetin = "";
    demoForm.addEventListener("submit", async (olay) => {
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
        demoMailto.href = `mailto:demo@netportal.com.tr?subject=${konu}&body=${govde}`;
      }
      if (demoWhatsapp) {
        demoWhatsapp.href = `https://wa.me/905512541122?text=${govde}`;
      }

      const orijinalYazi = gonderBtn?.textContent || "Demo Talep Et";
      if (gonderBtn) {
        gonderBtn.disabled = true;
        gonderBtn.textContent = "Gönderiliyor...";
      }

      let iletildi = false;
      try {
        const yanit = await fetch("https://formsubmit.co/ajax/demo@netportal.com.tr", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: ad,
            organization: kurum,
            email: eposta,
            scope: modul,
            _subject: `NetPortal Demo Talebi - ${kurum}`,
            _template: "table"
          })
        });
        if (yanit.ok) {
          const veri = await yanit.json();
          iletildi = veri?.success === "true" || veri?.success === true;
        }
      } catch {
        iletildi = false;
      } finally {
        if (gonderBtn) {
          gonderBtn.disabled = false;
          gonderBtn.textContent = orijinalYazi;
        }
      }

      if (demoOzet) {
        demoOzet.textContent = iletildi
          ? `${kurum} (${ad}) için demo talebiniz demo@netportal.com.tr adresine iletildi. Ekibimiz iş günlerinde en geç 24 saat içinde dönüş yapacaktır.`
          : `${kurum} (${ad}) için demo talebiniz hazırlandı. Aşağıdan demo@netportal.com.tr adresine e-posta açabilir, WhatsApp üzerinden iletebilir veya özeti kopyalayabilirsiniz.`;
      }
      demoSonuc.hidden = false;
      if (iletildi) demoForm.reset();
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
        demoKopyala.textContent = "demo@netportal.com.tr";
      }
    });
  }

  // Mobil uygulama vitrini (Bölüm 7): üst sekme ve telefon alt çubuğu senkron ekran geçişi
  const mobilBolum = document.getElementById("mobil");
  if (mobilBolum) {
    const mobilSekmeler = mobilBolum.querySelectorAll("[data-mobile-tab]");
    const mobilEkranlar = mobilBolum.querySelectorAll("[data-mobile-screen]");

    const mobilEkranGoster = (hedef) => {
      mobilEkranlar.forEach((ekran) => {
        const aktif = ekran.getAttribute("data-mobile-screen") === hedef;
        ekran.hidden = !aktif;
        ekran.classList.toggle("is-active", aktif);
      });

      mobilSekmeler.forEach((buton) => {
        const eslesiyor = buton.getAttribute("data-mobile-tab") === hedef;
        if (buton.getAttribute("role") === "tab" || buton.closest(".np-mob-tabbar")) {
          buton.classList.toggle("is-active", eslesiyor);
        }
        if (buton.getAttribute("role") === "tab") {
          buton.setAttribute("aria-selected", eslesiyor ? "true" : "false");
        }
      });
    };

    mobilSekmeler.forEach((buton) => {
      buton.addEventListener("click", () => {
        const hedef = buton.getAttribute("data-mobile-tab");
        if (hedef) mobilEkranGoster(hedef);
      });
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", etkilesimiBaslat);
} else {
  etkilesimiBaslat();
}
