// NetPortal tanıtım sayfası için DEV ortamından çekilen gerçek 12 uygulama ekranı ve kategori tanımları.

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
    title: "Eğitimlerim & Sertifika Ekranı",
    badge: "İSG + KVKK",
    description: "Personelin atanan zorunlu İSG ve KVKK eğitimlerini, bitiş tarihlerini, tamamlama durumunu ve sertifikalarını tek panelde takip ettiği ekran.",
    url: "app.netportal.com.tr/mypages/myeducations",
    thumb: "screenshots/thumbs/egitim-lms.jpg",
    image: "screenshots/egitim-lms.jpg",
    sealVerified: true,
    alt: "NetPortal Eğitimlerim, zorunlu İSG ve KVKK eğitimleri ekranı"
  },
  {
    id: "video-oynatici",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitim Sihirbazı & Atama Yönetimi",
    badge: "Online Video + ISCO-08",
    description: "İSG, İlk Yardım ve KVKK eğitim tanımlarının, StrictEducationPlayer video içeriklerinin ve departman/personel atamalarının yönetildiği ekran.",
    url: "app.netportal.com.tr/definitions/education",
    thumb: "screenshots/thumbs/video-oynatici.jpg",
    image: "screenshots/video-oynatici.jpg",
    sealVerified: false,
    alt: "NetPortal Eğitim Sihirbazı ve çevrimiçi İSG eğitim yönetimi ekranı"
  },
  {
    id: "sinav-motoru",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Ön Test & Son Test Sınav Merkezi",
    badge: "%70 Baraj · Gelişim",
    description: "Ön değerlendirme testi ve %70 geçme barajlı Son Test sertifika sınavlarının sonuç ve tarihlerinin yönetildiği personel sınav ekranı.",
    url: "app.netportal.com.tr/mypages/myquizies",
    thumb: "screenshots/thumbs/sinav-motoru.jpg",
    image: "screenshots/sinav-motoru.jpg",
    sealVerified: true,
    alt: "NetPortal Ön Test ve Son Test sertifika sınavları ekranı"
  },
  {
    id: "sertifika-qr",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Genel Eğitim & Gelişim Analizi Raporu",
    badge: "Resmi PDF Rapor",
    description: "Departman, personel ve tarih bazlı eğitim tamamlama durumu, sınav sonucu, Ön Test / Son Test gelişim farkı (Δ) ve resmi PDF dışa aktarım ekranı.",
    url: "app.netportal.com.tr/reports/educationreport",
    thumb: "screenshots/thumbs/sertifika-qr.jpg",
    image: "screenshots/sertifika-qr.jpg",
    sealVerified: true,
    alt: "NetPortal Genel Eğitim ve Ön Test Son Test gelişim raporu ekranı"
  },
  {
    id: "sks-dokuman",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "Kalite Doküman Yönetimi (ISO 9001 / SKS)",
    badge: "120+ SKS Dokümanı",
    description: "Sağlıkta Kalite Standartları (SKS) prosedür, form ve planlarının revizyon, kontrollü kopya, zimmet ve denetim izi yönetimi.",
    url: "app.netportal.com.tr/quality-documents",
    thumb: "screenshots/thumbs/sks-dokuman.jpg",
    image: "screenshots/sks-dokuman.jpg",
    sealVerified: true,
    alt: "NetPortal Kalite Doküman Yönetimi ISO 9001 ve Sağlıkta SKS ekranı"
  },
  {
    id: "iobs-olay",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "İstenmeyen Olay & Ramak Kala (İOBS)",
    badge: "KVKK & SealCore DÖF",
    description: "Anonim ve kayıtlı olay bildirimi, ramak kala oranları, DÖF entegrasyonu ve SealCore zaman damgası takibini birleştiren SKS bildirim merkezi.",
    url: "app.netportal.com.tr/incidents",
    thumb: "screenshots/thumbs/iobs-olay.jpg",
    image: "screenshots/iobs-olay.jpg",
    sealVerified: false,
    alt: "NetPortal İOBS istenmeyen olay ve ramak kala bildirim sistemi ekranı"
  },
  {
    id: "dof-puko",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "DÖF (Düzeltici Önleyici Faaliyet) & PUKÖ",
    badge: "ISO 9001 & SKS PUKÖ",
    description: "Kök neden analizi, sorumlu departman ataması ve Planla-Uygula-Kontrol Et-Önlem Al (PUKÖ) aşama takibini yöneten kalite ekranı.",
    url: "app.netportal.com.tr/capa",
    thumb: "screenshots/thumbs/dof-puko.jpg",
    image: "screenshots/dof-puko.jpg",
    sealVerified: false,
    alt: "NetPortal DÖF CAPA PUKÖ döngüsü yönetim ekranı"
  },
  {
    id: "cihaz-kalibrasyon",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "Cihaz Bakım & Kalibrasyon Yönetimi (SKS)",
    badge: "≤30 Gün Uyarı Takibi",
    description: "Tıbbi cihaz envanteri, risk sınıfı, sonraki bakım tarihi, kalibrasyon geçerliliği ve süresi yaklaşan cihaz uyarılarını izleyen ekran.",
    url: "app.netportal.com.tr/equipment/manage",
    thumb: "screenshots/thumbs/cihaz-kalibrasyon.jpg",
    image: "screenshots/cihaz-kalibrasyon.jpg",
    sealVerified: true,
    alt: "NetPortal SKS Cihaz Bakım ve Kalibrasyon Yönetimi ekranı"
  },
  {
    id: "izin-4857",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Şirket İzin Takvimi & 4857 Onayları",
    badge: "Resmi Tatil + CSV",
    description: "Onaylanan, bekleyen ve reddedilen izin taleplerini resmi tatillerle takvim ve liste görünümünde sunan 4857 İK izin yönetimi ekranı.",
    url: "app.netportal.com.tr/companyPermissionCalendar",
    thumb: "screenshots/thumbs/izin-4857.jpg",
    image: "screenshots/izin-4857.jpg",
    sealVerified: true,
    alt: "NetPortal Şirket İzin Takvimi ve Tüm İzinler ekranı"
  },
  {
    id: "ozluk-kvkk",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Personel Özlük Dosyaları (AES-256 & e-Devlet)",
    badge: "TCKN Maskeli Matris",
    description: "4857 Md. 75, e-Devlet barkod, NVI/TCKN doğrulama, AES-256 şifreli evrak arşivi ve personel yasal doluluk oranlarını gösteren İK paneli.",
    url: "app.netportal.com.tr/personnel-dossiers",
    thumb: "screenshots/thumbs/ozluk-kvkk.jpg",
    image: "screenshots/ozluk-kvkk.jpg",
    sealVerified: true,
    alt: "NetPortal Personel Özlük Dosyaları e-Devlet ve AES-256 yönetim paneli"
  },
  {
    id: "dashboard-ozet",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Platform & DevOps Yönetim Merkezi",
    badge: "Çoklu Kiracı SuperAdmin",
    description: "Çoklu kiracı kurum açılışı, SaaS abonelik lisans kilidi, yönetici atama, sistem hata günlüğü, WhatsApp altyapısı ve yedekleme kontrol merkezi.",
    url: "app.netportal.com.tr/dashboard/default",
    thumb: "screenshots/thumbs/dashboard-ozet.jpg",
    image: "screenshots/dashboard-ozet.jpg",
    sealVerified: false,
    alt: "NetPortal Platform DevOps çoklu kiracı yönetim merkezi ekranı"
  },
  {
    id: "sealcore-denetci",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "SKS Denetim Kanıt Paketi & SealCore (.tsr)",
    badge: "4 Klasörlü ZIP + SHA-256",
    description: "ISO 9001/SKS dış denetimleri için doküman revizyonlarını, DÖF kayıtlarını, TCKN maskeli imza föylerini ve RFC 3161 (.tsr) kanıtlarını ZIP paketler.",
    url: "app.netportal.com.tr/quality/audit-evidence",
    thumb: "screenshots/thumbs/sealcore-denetci.jpg",
    image: "screenshots/sealcore-denetci.jpg",
    sealVerified: true,
    alt: "NetPortal SKS Denetim Kanıt Paketi ve SealCore RFC 3161 dışa aktarım ekranı"
  }
];
