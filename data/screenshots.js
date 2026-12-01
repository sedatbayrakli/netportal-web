// NetPortal tanıtım sayfası için DEV ortamından 1536x960 genişliğinde çekilen uygulama ekranları.

export const SCREENSHOT_CATEGORIES = [
  { id: "all", label: "Tümü" },
  { id: "isg", label: "İSG Eğitim & Sınav" },
  { id: "sks", label: "Sağlıkta SKS" },
  { id: "ik", label: "İK & Özlük" },
  { id: "sealcore", label: "SealCore & Yönetim" }
];

export const SCREENSHOT_ITEMS = [
  // İSG Eğitim & Sınav (5)
  {
    id: "egitim-lms",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitimlerim & Sertifikalar",
    badge: "İSG + KVKK",
    description: "Personelin atanan zorunlu İSG ve KVKK eğitimlerini, bitiş tarihlerini, tamamlama durumunu ve sertifikalarını tek panelde izlediği ekran.",
    url: "app.netportal.com.tr/mypages/myeducations",
    thumb: "screenshots/thumbs/egitim-lms.jpg?v=3",
    image: "screenshots/egitim-lms.jpg?v=3",
    alt: "NetPortal Eğitimlerim, zorunlu İSG ve KVKK eğitimleri ekranı"
  },
  {
    id: "video-oynatici",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitim Sihirbazı & Atama",
    badge: "Video + Atama",
    description: "İSG, İlk Yardım ve KVKK video eğitim tanımlarının, StrictEducationPlayer içeriklerinin ve departman atamalarının yönetildiği ekran.",
    url: "app.netportal.com.tr/definitions/education",
    thumb: "screenshots/thumbs/video-oynatici.jpg?v=3",
    image: "screenshots/video-oynatici.jpg?v=3",
    alt: "NetPortal Eğitim Sihirbazı ve Yönetim Sistemi ekranı"
  },
  {
    id: "sinav-motoru",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Ön Test & Son Test Sınavları",
    badge: "%70 Baraj · Gelişim",
    description: "Ön değerlendirme testi ve %70 geçme barajlı Son Test sertifika sınavlarının sonuç ve tarihlerinin yönetildiği sınav ekranı.",
    url: "app.netportal.com.tr/mypages/myquizies",
    thumb: "screenshots/thumbs/sinav-motoru.jpg?v=3",
    image: "screenshots/sinav-motoru.jpg?v=3",
    alt: "NetPortal Ön Test ve Son Test sertifika sınavları ekranı"
  },
  {
    id: "egitim-takvimi",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitim Takvimi & İSG Uyumu",
    badge: "Takvim + Uyum",
    description: "Planlanan, tamamlanan ve bekleyen eğitimlerin aylık takvim çizelgesiyle İSG zorunlu uyum oranının izlendiği ekran.",
    url: "app.netportal.com.tr/mypages/educationcalendar",
    thumb: "screenshots/thumbs/egitim-takvimi.jpg?v=3",
    image: "screenshots/egitim-takvimi.jpg?v=3",
    alt: "NetPortal Eğitim Takvimi ve Zorunlu İSG Uyumu ekranı"
  },
  {
    id: "sertifika-qr",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitim & Gelişim Raporu",
    badge: "Resmi PDF Rapor",
    description: "Departman ve tarih bazlı eğitim tamamlama durumu, sınav sonucu, Ön Test / Son Test gelişim farkı (Δ) ve resmi PDF raporu.",
    url: "app.netportal.com.tr/reports/educationreport",
    thumb: "screenshots/thumbs/sertifika-qr.jpg?v=3",
    image: "screenshots/sertifika-qr.jpg?v=3",
    alt: "NetPortal Genel Eğitim ve Ön Test Son Test gelişim raporu ekranı"
  },

  // Sağlıkta SKS & Kalite (6)
  {
    id: "sks-dokuman",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "SKS Kontrollü Dokümanlar",
    badge: "120+ Doküman",
    description: "Sağlıkta Kalite Standartları (SKS) prosedür, form ve planlarının revizyon, kontrollü kopya, zimmet ve denetim izi yönetimi.",
    url: "app.netportal.com.tr/quality-documents",
    thumb: "screenshots/thumbs/sks-dokuman.jpg?v=3",
    image: "screenshots/sks-dokuman.jpg?v=3",
    alt: "NetPortal Kalite Doküman Yönetimi ISO 9001 ve Sağlıkta SKS ekranı"
  },
  {
    id: "iobs-olay",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "İOBS Olay & Ramak Kala",
    badge: "SKS Güvenlik",
    description: "Anonim veya kayıtlı olay bildirimi, ramak kala oranları, DÖF entegrasyonu ve SealCore zaman damgası takibini birleştiren SKS merkezi.",
    url: "app.netportal.com.tr/incidents",
    thumb: "screenshots/thumbs/iobs-olay.jpg?v=3",
    image: "screenshots/iobs-olay.jpg?v=3",
    alt: "NetPortal İOBS istenmeyen olay ve ramak kala bildirim sistemi ekranı"
  },
  {
    id: "dof-puko",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "DÖF / CAPA PUKÖ Yönetimi",
    badge: "PUKÖ Döngüsü",
    description: "Kök neden analizi, sorumlu departman ataması ve Planla-Uygula-Kontrol Et-Önlem Al aşama takibini yöneten kalite ekranı.",
    url: "app.netportal.com.tr/capa",
    thumb: "screenshots/thumbs/dof-puko.jpg?v=3",
    image: "screenshots/dof-puko.jpg?v=3",
    alt: "NetPortal DÖF CAPA PUKÖ döngüsü yönetim ekranı"
  },
  {
    id: "komiteler",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "SKS Komite & Toplantılar",
    badge: "SKS Teftiş",
    description: "Sağlıkta Kalite Standartları komiteleri, 90 günlük periyot takibi, toplantı tutanakları, kararlar ve gecikme uyarıları.",
    url: "app.netportal.com.tr/quality/committees",
    thumb: "screenshots/thumbs/komiteler.jpg?v=3",
    image: "screenshots/komiteler.jpg?v=3",
    alt: "NetPortal Komite, Kurul ve Toplantı Yönetimi ekranı"
  },
  {
    id: "denetim-bulgulari",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "İç Denetim Bulguları & DÖF",
    badge: "Tek Tıkla DÖF",
    description: "Özdeğerlendirme ve iç denetim bulgularının ciddiyet derecesine göre izlendiği ve tek tıkla DÖF’e dönüştürüldüğü ekran.",
    url: "app.netportal.com.tr/quality/audit-findings",
    thumb: "screenshots/thumbs/denetim-bulgulari.jpg?v=3",
    image: "screenshots/denetim-bulgulari.jpg?v=3",
    alt: "NetPortal İç Denetim Bulguları ve DÖF dönüşüm ekranı"
  },
  {
    id: "cihaz-kalibrasyon",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "Cihaz Bakım & Kalibrasyon",
    badge: "≤30 Gün Uyarı",
    description: "Tıbbi cihaz envanteri, risk sınıfı, sonraki bakım tarihi, kalibrasyon geçerliliği ve süresi yaklaşan cihaz uyarıları.",
    url: "app.netportal.com.tr/equipment/manage",
    thumb: "screenshots/thumbs/cihaz-kalibrasyon.jpg?v=3",
    image: "screenshots/cihaz-kalibrasyon.jpg?v=3",
    alt: "NetPortal SKS Cihaz Bakım ve Kalibrasyon Yönetimi ekranı"
  },

  // İK & Özlük (3)
  {
    id: "izin-4857",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Şirket İzin Takvimi & 4857",
    badge: "Resmi Tatil + CSV",
    description: "Onaylanan, bekleyen ve reddedilen izin taleplerini resmi tatillerle takvim ve liste görünümünde sunan 4857 İK ekranı.",
    url: "app.netportal.com.tr/companyPermissionCalendar",
    thumb: "screenshots/thumbs/izin-4857.jpg?v=3",
    image: "screenshots/izin-4857.jpg?v=3",
    alt: "NetPortal Şirket İzin Takvimi ve Tüm İzinler ekranı"
  },
  {
    id: "ozluk-kvkk",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Personel Özlük Dosyaları (İK)",
    badge: "AES-256 + e-Devlet",
    description: "4857 Md. 75, e-Devlet barkod, NVI/TCKN doğrulama, AES-256 kriptolu arşiv ve yasal doluluk denetim matrisi.",
    url: "app.netportal.com.tr/personnel-dossiers",
    thumb: "screenshots/thumbs/ozluk-kvkk.jpg?v=3",
    image: "screenshots/ozluk-kvkk.jpg?v=3",
    alt: "NetPortal Personel Özlük Dosyaları e-Devlet ve AES-256 yönetim paneli"
  },
  {
    id: "personel-listesi",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Personel Rehberi & 2FA Yetki",
    badge: "RBAC + WhatsApp 2FA",
    description: "Personel rolleri, departman atamaları, WhatsApp 2FA etkinleştirme durumu ve Excel ile toplu personel aktarımı.",
    url: "app.netportal.com.tr/definitions/personnels",
    thumb: "screenshots/thumbs/personel-listesi.jpg?v=3",
    image: "screenshots/personel-listesi.jpg?v=3",
    alt: "NetPortal Personel listesi, rol ve 2FA yönetim ekranı"
  },

  // SealCore & Yönetim (4)
  {
    id: "dashboard-ozet",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Kurumsal Yönetici Paneli",
    badge: "Yönetim Özeti",
    description: "İSG eğitim tamamlanma oranları, SKS doküman onayları, yaklaşan sertifikalar ve kurum içi özet metrikler tek gösterge panelinde toplanır.",
    url: "app.netportal.com.tr/dashboard/default",
    thumb: "screenshots/thumbs/dashboard-ozet.jpg?v=3",
    image: "screenshots/dashboard-ozet.jpg?v=3",
    alt: "NetPortal Kurumsal Yönetici Gösterge Paneli ekranı"
  },
  {
    id: "sealcore-denetci",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Denetim Kanıt Paketi (ZIP)",
    badge: "RFC 3161 + SHA-256",
    description: "ISO 9001/SKS denetimleri için doküman revizyonlarını, DÖF kayıtlarını, TCKN maskeli imza föylerini ve .tsr kanıtlarını ZIP paketler.",
    url: "app.netportal.com.tr/quality/audit-evidence",
    thumb: "screenshots/thumbs/sealcore-denetci.jpg?v=3",
    image: "screenshots/sealcore-denetci.jpg?v=3",
    alt: "NetPortal SKS Denetim Kanıt Paketi ve SealCore RFC 3161 dışa aktarım ekranı"
  },
  {
    id: "dis-denetci-link",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Süreli Dış Denetçi Portalı",
    badge: "24/48/72s Magic Link",
    description: "Dış denetçilere hesap açmadan 24/48/72 saatlik salt-okunur erişim ve SHA-256 özetli WhatsApp bağlantı gönderimi sağlar.",
    url: "app.netportal.com.tr/quality/auditor-links",
    thumb: "screenshots/thumbs/dis-denetci-link.jpg?v=3",
    image: "screenshots/dis-denetci-link.jpg?v=3",
    alt: "NetPortal Süreli Dış Denetçi Erişim Bağlantıları ekranı"
  },
  {
    id: "hibrit-yedekleme",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "2'li Hibrit Yedekleme Merkezi",
    badge: "Disk + Google Drive",
    description: "PostgreSQL (.dump), doküman (.zip) ve şifreli özlük yedeklerini yerel disk + Google Drive üzerinde zamanlayıp geri yükler.",
    url: "app.netportal.com.tr/management/backup",
    thumb: "screenshots/thumbs/hibrit-yedekleme.jpg?v=3",
    image: "screenshots/hibrit-yedekleme.jpg?v=3",
    alt: "NetPortal 2'li Hibrit Yedekleme ve Geri Yükleme Merkezi ekranı"
  }
];
