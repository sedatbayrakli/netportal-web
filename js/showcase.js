// NetPortal ekran görüntüleri vitrini: veri eşitleme, kategori filtreleme ve lightbox modalı.
import { SCREENSHOT_ITEMS } from "../data/screenshots.js";

// Her ekran kartı için gerçek görsel yoksa gösterilecek yüksek detaylı canlı NetPortal arayüz şablonları
const MOCK_HTML_MAP = {
  "egitim-lms": `
    <div class="np-mock">
      <div class="np-mock__head"><span>Eğitimlerim · StrictEducationPlayer</span><span class="np-mock__pill">%94 İzlendi (≥%90)</span></div>
      <div class="np-mock__table">
        <div class="np-mock__row"><span>Çok Tehlikeli İSG Eğitimi (16 Saat)</span><b>Tamamlandı</b></div>
        <div class="np-mock__row"><span>Ön Test 55 → Son Test 90 (+%64 Gelişim)</span><b>Baraj: 70 Geçti</b></div>
        <div class="np-mock__row"><span>KVKK Farkındalık ve Veri Güvenliği</span><b>Sınav Açık</b></div>
        <div class="np-mock__row"><span>Eğitim Takvimi · 4 Aktif Oturum</span><b>Atandı</b></div>
      </div>
    </div>`,
  "sertifika-qr": `
    <div class="np-mock">
      <div class="np-mock__head"><span>Public QR Sertifika Doğrulama (İSG Ek-1)</span><span class="np-mock__pill np-mock__pill--seal">ACTIVE · KVKK Maskeli</span></div>
      <div class="np-mock__table">
        <div class="np-mock__row"><span>Katılımcı (Zero-TCKN): Se*** Ba***</span><b>ISCO-08: 2211</b></div>
        <div class="np-mock__row"><span>Tehlike Sınıfı: Çok Tehlikeli (1 Yıl Geçerli)</span><b>28.11.2027</b></div>
        <div class="np-mock__row"><span>Otomatik Yenileme: 30-15-7 Gün Hatırlatıcı</span><b>WhatsApp Aktif</b></div>
      </div>
    </div>`,
  "izin-ozluk": `
    <div class="np-mock">
      <div class="np-mock__head"><span>4857 İzin ve KVKK Özlük Dosyası</span><span class="np-mock__pill np-mock__pill--seal">Zero-TCKN Koruma</span></div>
      <div class="np-mock__table">
        <div class="np-mock__row"><span>4857 Md. 53 Hakediş (6–14 Yıl · 50+ Yaş)</span><b>20 Gün Yıllık</b></div>
        <div class="np-mock__row"><span>Resmi A4 PDF İzin Formu (3 İmza)</span><b>Onaylandı</b></div>
        <div class="np-mock__row"><span>Özlük Evrak Kontrolü (SHA-256 · Barkod Tekil)</span><b>Doğrulandı</b></div>
        <div class="np-mock__row"><span>e-Devlet 4A İşe Giriş &amp; Bordro İcmali</span><b>Güncel</b></div>
      </div>
    </div>`,
  "kalite-edys": `
    <div class="np-mock">
      <div class="np-mock__head"><span>ISO 9001 / SKS Doküman ve Okudum-Anladım</span><span class="np-mock__pill np-mock__pill--seal">Filigranlı PDF</span></div>
      <div class="np-mock__table">
        <div class="np-mock__row"><span>PR-SKS-012 · Enfeksiyon Kontrol v4.2</span><b>%98 Okundu</b></div>
        <div class="np-mock__row"><span>Son Sayfa Kilitli Okudum-Anladım Onayı</span><b>WhatsApp İletildi</b></div>
        <div class="np-mock__row"><span>OnlyOffice Ön İzleme &amp; Obsolete Arşiv</span><b>Revizyon Aktif</b></div>
      </div>
    </div>`,
  "dof-cihaz": `
    <div class="np-mock">
      <div class="np-mock__head"><span>DÖF / CAPA, İOBS ve Birim Cihazları</span><span class="np-mock__pill np-mock__pill--navy">Denetim Bulgusu</span></div>
      <div class="np-mock__table">
        <div class="np-mock__row"><span>DÖF-418 · Denetim Bulgusundan PUKÖ Dönüşümü</span><b>Doğrulamada</b></div>
        <div class="np-mock__row"><span>İOBS-104 · Ameliyathane Olay Bildirimi</span><b>Komite Onaylı</b></div>
        <div class="np-mock__row"><span>MR-02 Radyoloji Cihazı · Kalibrasyon Takvimi</span><b>14 Gün Kaldı</b></div>
      </div>
    </div>`,
  "sealcore-denetim": `
    <div class="np-mock">
      <div class="np-mock__head"><span>SealCore RFC 3161 (.tsr) ve Dış Denetçi</span><span class="np-mock__pill np-mock__pill--seal">Zero-PII Mühür</span></div>
      <div class="np-mock__hash">RFC 3161 .tsr · SHA-256: 9f4c82d1...e71b · 28.11.2026 15:04:12 UTC+3</div>
      <div class="np-mock__table">
        <div class="np-mock__row"><span>5 Klasörlü Denetim Kanıt Paketi (ZIP)</span><b>Hazır</b></div>
        <div class="np-mock__row"><span>Süreli Dış Denetçi Bağlantısı (24/48/72s)</span><b>Salt-Okunur</b></div>
      </div>
    </div>`
};

// Sayfadaki kartları data/screenshots.js ile senkronize eder ve lightbox'ı yönetir
function vitriniBaslat() {
  const bolum = document.getElementById("ekranlar");
  const diyalog = document.getElementById("np-lightbox");
  if (!bolum || !diyalog) return;

  const filtreButonlari = Array.from(bolum.querySelectorAll(".np-filter-btn"));
  const kartlar = Array.from(bolum.querySelectorAll(".np-screen-card"));

  const ogeHaritasi = new Map(SCREENSHOT_ITEMS.map((oge) => [oge.id, oge]));
  let aktifKategori = "all";
  let aktifIndeks = 0;
  let sonTetikleyen = null;

  // Gerçek ekran görüntüsü dosyası tanımlanmış kartlarda yer tutucuyu <img> ile değiştir
  for (const kart of kartlar) {
    const id = kart.getAttribute("data-screen-id");
    const kayit = ogeHaritasi.get(id);
    if (!kayit) continue;

    const gorunumAlani = kart.querySelector(".np-browser__viewport");
    if (gorunumAlani && kayit.image) {
      gorunumAlani.innerHTML = `<img class="np-browser__img" src="${kayit.image}" alt="${kayit.alt}" loading="lazy">`;
    }
  }

  // Seçili kategoriye göre görünür kartların dizinini döndürür
  function gorunurKayitlar() {
    return SCREENSHOT_ITEMS.filter(
      (oge) => aktifKategori === "all" || oge.category === aktifKategori
    );
  }

  // Kategori filtresini uygular
  function filtreUygula(kategori) {
    aktifKategori = kategori;
    for (const btn of filtreButonlari) {
      const secili = btn.getAttribute("data-filter") === kategori;
      btn.setAttribute("aria-pressed", secili ? "true" : "false");
    }
    for (const kart of kartlar) {
      const kartKat = kart.getAttribute("data-category");
      const goster = kategori === "all" || kartKat === kategori;
      kart.hidden = !goster;
    }
  }

  for (const btn of filtreButonlari) {
    btn.addEventListener("click", () => {
      filtreUygula(btn.getAttribute("data-filter") || "all");
    });
  }

  // Lightbox içeriğini belirli bir kayda göre günceller
  const lbBaslik = document.getElementById("np-lb-title");
  const lbKategori = document.getElementById("np-lb-cat");
  const lbUrl = document.getElementById("np-lb-url");
  const lbGorunum = document.getElementById("np-lb-viewport");
  const lbAciklama = document.getElementById("np-lb-desc");
  const lbKapat = document.getElementById("np-lb-close");
  const lbOnceki = document.getElementById("np-lb-prev");
  const lbSonraki = document.getElementById("np-lb-next");

  function lightboxGuncelle(kayit) {
    if (!kayit) return;
    lbBaslik.textContent = kayit.title;
    lbKategori.textContent = kayit.categoryLabel;
    lbUrl.textContent = kayit.url;
    lbAciklama.textContent = kayit.description;

    if (kayit.image) {
      lbGorunum.innerHTML = `<img src="${kayit.image}" alt="${kayit.alt}">`;
    } else {
      lbGorunum.innerHTML = MOCK_HTML_MAP[kayit.id] || `<div class="np-mock"><div class="np-mock__head"><span>${kayit.title}</span></div></div>`;
    }
  }

  function lightboxAc(screenId, tetikleyen) {
    const liste = gorunurKayitlar();
    const bulunan = liste.findIndex((item) => item.id === screenId);
    aktifIndeks = bulunan >= 0 ? bulunan : 0;
    sonTetikleyen = tetikleyen || null;
    lightboxGuncelle(liste[aktifIndeks]);
    if (typeof diyalog.showModal === "function") {
      diyalog.showModal();
    } else {
      diyalog.setAttribute("open", "");
    }
  }

  function lightboxGezin(yon) {
    const liste = gorunurKayitlar();
    if (!liste.length) return;
    aktifIndeks = (aktifIndeks + yon + liste.length) % liste.length;
    lightboxGuncelle(liste[aktifIndeks]);
  }

  for (const kart of kartlar) {
    const tetik = kart.querySelector(".np-screen-card__trigger");
    if (!tetik) continue;
    tetik.addEventListener("click", () => {
      lightboxAc(kart.getAttribute("data-screen-id"), tetik);
    });
  }

  lbKapat?.addEventListener("click", () => diyalog.close());
  lbOnceki?.addEventListener("click", () => lightboxGezin(-1));
  lbSonraki?.addEventListener("click", () => lightboxGezin(1));

  // Dış alana tıklandığında modalı kapat
  diyalog.addEventListener("click", (olay) => {
    if (olay.target === diyalog) diyalog.close();
  });

  // Açıkken klavye ok tuşlarıyla gezinme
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

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", vitriniBaslat);
} else {
  vitriniBaslat();
}
