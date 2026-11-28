// NetPortal tanıtım sayfası için 12 uygulama ekranı ve kategori tanımları.
// Ekran görselleri NetPortal v1.0.200 MUI tasarım dilinden üretilen demo ekranlarıdır.

export const SCREENSHOT_CATEGORIES = [
  { id: "all", label: "Tümü (12)" },
  { id: "isg", label: "İSG Eğitim & Sınav" },
  { id: "sks", label: "Sağlıkta SKS" },
  { id: "ik", label: "İK & Özlük" },
  { id: "sealcore", label: "SealCore & Yönetim" }
];

export const SCREENSHOT_ITEMS = [
  {
    id: "egitim-lms",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitimlerim & ISCO-08 Otomatik Atama",
    badge: "ISCO-08 + %90 Kuralı",
    description: "Tehlike sınıfı (8/12/16 saat · 3/2/1 yıl) ve ISCO-08 meslek koduyla otomatik atanan eğitimler; Devam Edenler, Tamamlananlar ve Eğitim Takvimi sekmeleriyle yönetilir.",
    url: "app.netportal.com.tr/egitimler",
    thumb: "screenshots/thumbs/egitim-lms.jpg",
    image: "screenshots/egitim-lms.jpg",
    sealVerified: false,
    alt: "NetPortal Eğitimlerim ve ISCO-08 otomatik İSG eğitim atama ekranı"
  },
  {
    id: "video-oynatici",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "StrictEducationPlayer (%90 Katı Video)",
    badge: "İleri Sarma Kilitli",
    description: "Videoda ileri sarma ve arka planda sekme değiştirme kısıtlaması uygulanır; en az %90 gerçek izleme tamamlanmadan Son Test ve sertifika kilidi açılmaz.",
    url: "app.netportal.com.tr/video-oynatici",
    thumb: "screenshots/thumbs/video-oynatici.jpg",
    image: "screenshots/video-oynatici.jpg",
    sealVerified: false,
    alt: "NetPortal StrictEducationPlayer yüzde 90 katı video doğrulama ekranı"
  },
  {
    id: "sinav-motoru",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Ön Test & Son Test Sınav Motoru",
    badge: "70 Baraj · +%64 Gelişim",
    description: "Eğitim öncesi Ön Test ve video sonrası Son Test karşılaştırmasıyla personelin gelişim oranı ölçülür; 70 barajı geçildiğinde İSG Ek-1 belgesi anında oluşur.",
    url: "app.netportal.com.tr/sinavlar",
    thumb: "screenshots/thumbs/sinav-motoru.jpg",
    image: "screenshots/sinav-motoru.jpg",
    sealVerified: true,
    alt: "NetPortal Ön Test ve Son Test kurumsal İSG sınav motoru ekranı"
  },
  {
    id: "sertifika-qr",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Resmi İSG Ek-1 & Public QR Doğrulama",
    badge: "KVKK Zero-TCKN QR",
    description: "Oturum açmadan doğrulanabilen QR kodlu İSG Ek-1 sertifikası; maskeli ad (Se*** Ba***), ISCO-08 kodu ve 30-15-7 gün WhatsApp yenileme takibi içerir.",
    url: "app.netportal.com.tr/verify-qr",
    thumb: "screenshots/thumbs/sertifika-qr.jpg",
    image: "screenshots/sertifika-qr.jpg",
    sealVerified: true,
    alt: "NetPortal Resmi İSG Ek-1 Public QR sertifika doğrulama ekranı"
  },
  {
    id: "sks-dokuman",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "SKS Kontrollü Doküman & Okudum-Anladım",
    badge: "Filigranlı PDF + OnlyOffice",
    description: "Sağlıkta Kalite Standartları (SKS) prosedür ve talimatları dinamik kullanıcı/tarih PDF filigranı taşır; son sayfa kaydırılmadan Okudum-Anladım onayı açılamaz.",
    url: "app.netportal.com.tr/sks-dokuman",
    thumb: "screenshots/thumbs/sks-dokuman.jpg",
    image: "screenshots/sks-dokuman.jpg",
    sealVerified: true,
    alt: "NetPortal Sağlıkta SKS kontrollü doküman ve Okudum-Anladım onay ekranı"
  },
  {
    id: "iobs-olay",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "İOBS (İstenmeyen Olay / Ramak Kala)",
    badge: "SKS Güvenlik Raporlama",
    description: "İlaç güvenliği, hasta düşmesi, cerrahi güvenlik ve enfeksiyon olayları anonim veya kayıtlı bildirilir; kök neden analiziyle ilgili komiteye ve DÖF'e bağlanır.",
    url: "app.netportal.com.tr/iobs",
    thumb: "screenshots/thumbs/iobs-olay.jpg",
    image: "screenshots/iobs-olay.jpg",
    sealVerified: false,
    alt: "NetPortal İOBS istenmeyen olay ve ramak kala bildirim ekranı"
  },
  {
    id: "dof-puko",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "DÖF / CAPA PUKÖ Döngüsü & Komiteler",
    badge: "Planla · Uygula · Kontrol · Önlem",
    description: "İç denetim bulguları ve İOBS kayıtları tek tıkla PUKÖ döngüsüne dönüştürülür; sorumlu birim, termin tarihi ve etkinlik doğrulama kanıtları izlenir.",
    url: "app.netportal.com.tr/dof-puko",
    thumb: "screenshots/thumbs/dof-puko.jpg",
    image: "screenshots/dof-puko.jpg",
    sealVerified: false,
    alt: "NetPortal DÖF CAPA PUKÖ döngüsü ve denetim bulguları ekranı"
  },
  {
    id: "cihaz-kalibrasyon",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "Biyomedikal & Birim Cihazları Kalibrasyonu",
    badge: "14/30 Gün Bakım Uyarısı",
    description: "MR, ventilatör, defibrilatör ve sterilizasyon cihazlarının periyodik bakım tarihleri, kalibrasyon sertifika PDF'leri ve otomatik WhatsApp uyarıları izlenir.",
    url: "app.netportal.com.tr/cihazlar",
    thumb: "screenshots/thumbs/cihaz-kalibrasyon.jpg",
    image: "screenshots/cihaz-kalibrasyon.jpg",
    sealVerified: true,
    alt: "NetPortal biyomedikal ve birim cihazları kalibrasyon takvim ekranı"
  },
  {
    id: "izin-4857",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "4857 Yıllık İzin Hakedişi & 3 İmzalı PDF",
    badge: "4857 Md. 53/56 Uyumlu",
    description: "1–5, 6–14 ve 15+ yıl kıdem ile 18/50 yaş altı üst sınır koruması otomatik hesaplanır; personel, yönetici ve İK imzalı resmi A4 PDF izin formu üretilir.",
    url: "app.netportal.com.tr/izin-4857",
    thumb: "screenshots/thumbs/izin-4857.jpg",
    image: "screenshots/izin-4857.jpg",
    sealVerified: true,
    alt: "NetPortal 4857 yıllık izin hakedişi ve 3 imzalı resmi PDF ekranı"
  },
  {
    id: "ozluk-kvkk",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "KVKK Zero-TCKN Özlük Dosyası & e-Devlet",
    badge: "SHA-256 + Barkod Tekil",
    description: "SHA-256 ve barkod ile mükerrer evrak yüklemesi engellenir; e-Devlet 4A, adli sicil ve bordro icmali tenant_{companyId} izole deposunda saklanır.",
    url: "app.netportal.com.tr/ozluk-kvkk",
    thumb: "screenshots/thumbs/ozluk-kvkk.jpg",
    image: "screenshots/ozluk-kvkk.jpg",
    sealVerified: true,
    alt: "NetPortal KVKK Zero-TCKN özlük dosyası ve SHA-256 doğrulama ekranı"
  },
  {
    id: "dashboard-ozet",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Yönetici Gösterge Paneli & SignalR",
    badge: "Gerçek Zamanlı İzleme",
    description: "Kurum genelinde İSG eğitim tamamlanma oranı, SKS doküman onayı, açık DÖF'ler ve yaklaşan kalibrasyonlar canlı grafiklerle takip edilir.",
    url: "app.netportal.com.tr/dashboard",
    thumb: "screenshots/thumbs/dashboard-ozet.jpg",
    image: "screenshots/dashboard-ozet.jpg",
    sealVerified: false,
    alt: "NetPortal yönetici gösterge paneli ve canlı KPI ekranı"
  },
  {
    id: "sealcore-denetci",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "SealCore RFC 3161 & SKS Dış Denetçi Portalı",
    badge: "5 Klasörlü Kanıt ZIP",
    description: "Zero-PII RFC 3161 (.tsr) zaman damgası doğrulaması, 5 klasörlü SKS denetim kanıt paketi ve 24/48/72 saatlik salt-okunur dış denetçi erişimi sunar.",
    url: "app.netportal.com.tr/sealcore",
    thumb: "screenshots/thumbs/sealcore-denetci.jpg",
    image: "screenshots/sealcore-denetci.jpg",
    sealVerified: true,
    alt: "NetPortal SealCore RFC 3161 zaman damgası ve dış denetçi portalı ekranı"
  }
];
