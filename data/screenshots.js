// NetPortal tanıtım sayfası için normal kurum oturumundan yakalanan uygulama ekranları.

export const SCREENSHOT_CATEGORIES = [
  { id: "all", label: "Tümü" },
  { id: "isg", label: "İSG Eğitim & Sınav" },
  { id: "sks", label: "Sağlıkta SKS" },
  { id: "ik", label: "İK & Özlük" },
  { id: "sealcore", label: "SealCore & Yönetim" }
];

export const SCREENSHOT_ITEMS = [
  // İlk vitrinde öne çıkan dolu ekranlar (1-3)
  {
    id: "video-oynatici",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitim Sihirbazı & Otomatik Atama",
    badge: "İleri Sarma Engelli",
    description: "İSG, İlk Yardım ve KVKK video eğitimlerinin ileri sarma engelli oynatıcıyla sunulduğu ve departmanlara otomatik atandığı ekran.",
    url: "app.netportal.com.tr/egitim-yonetimi",
    thumb: "screenshots/thumbs/video-oynatici.jpg?v=4",
    image: "screenshots/video-oynatici.jpg?v=4",
    alt: "NetPortal Eğitim Sihirbazı ve Yönetim Sistemi ekranı"
  },
  {
    id: "sks-dokuman",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "SKS Kontrollü Dokümanlar",
    badge: "Filigranlı PDF",
    description: "Sağlıkta Kalite Standartları (SKS) prosedür, form ve planlarının revizyon, kontrollü kopya, zimmet ve denetim izi yönetimi.",
    url: "app.netportal.com.tr/sks-dokuman",
    thumb: "screenshots/thumbs/sks-dokuman.jpg?v=4",
    image: "screenshots/sks-dokuman.jpg?v=4",
    alt: "NetPortal Kalite Doküman Yönetimi ISO 9001 ve Sağlıkta SKS ekranı"
  },
  {
    id: "ozluk-kvkk",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Personel Özlük Dosyaları (İK)",
    badge: "AES-256 + e-Devlet",
    description: "4857 Md. 75, e-Devlet barkod, NVI/TCKN doğrulama, AES-256 şifreli arşiv ve yasal evrak doluluk denetim matrisi.",
    url: "app.netportal.com.tr/ozluk-ik",
    thumb: "screenshots/thumbs/ozluk-kvkk.jpg?v=4",
    image: "screenshots/ozluk-kvkk.jpg?v=4",
    alt: "NetPortal Personel Özlük Dosyaları e-Devlet ve AES-256 yönetim paneli"
  },
  {
    id: "sinav-motoru",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Ön Test & Son Test Gelişim Analizi",
    badge: "%70 Baraj · Gelişim",
    description: "Katılımcıların eğitim öncesi ve sonrası sınav puanlarını, bilgi kazanım artışını (Δ) ve sertifika hak edişini izleyen karşılaştırma ekranı.",
    url: "app.netportal.com.tr/sinav-analiz",
    thumb: "screenshots/thumbs/sinav-motoru.jpg?v=4",
    image: "screenshots/sinav-motoru.jpg?v=4",
    alt: "NetPortal Ön Test ve Son Test gelişim ve karşılaştırma raporu ekranı"
  },
  {
    id: "sertifika-qr",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Genel Eğitim & Resmi PDF Raporu",
    badge: "PDF Rapor · QR Ek-1",
    description: "Departman ve tarih bazlı eğitim tamamlama durumu, sınav sonucu, gelişim farkı ve denetime hazır resmi PDF raporu.",
    url: "app.netportal.com.tr/egitim-rapor",
    thumb: "screenshots/thumbs/sertifika-qr.jpg?v=4",
    image: "screenshots/sertifika-qr.jpg?v=4",
    alt: "NetPortal Genel Eğitim ve Resmi PDF raporu ekranı"
  },
  {
    id: "egitim-lms",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Personel Eğitimlerim Paneli",
    badge: "İSG + KVKK",
    description: "Çalışanların kendisine atanan zorunlu İSG, İlk Yardım ve KVKK eğitimlerini, tamamlama ve sertifika durumunu izlediği kişisel ekran.",
    url: "app.netportal.com.tr/egitimlerim",
    thumb: "screenshots/thumbs/egitim-lms.jpg?v=4",
    image: "screenshots/egitim-lms.jpg?v=4",
    alt: "NetPortal Personel Eğitimlerim ve sertifika takip ekranı"
  },
  {
    id: "egitim-takvimi",
    category: "isg",
    categoryLabel: "İSG Eğitim & Sınav",
    title: "Eğitim Takvimi & 6331 Uyumu",
    badge: "Takvim + Uyum",
    description: "Çok tehlikeli (16 saat), tehlikeli (12 saat) ve az tehlikeli (8 saat) sınıflara göre aylık İSG eğitim uyumunun takip edildiği ekran.",
    url: "app.netportal.com.tr/takvim",
    thumb: "screenshots/thumbs/egitim-takvimi.jpg?v=4",
    image: "screenshots/egitim-takvimi.jpg?v=4",
    alt: "NetPortal Eğitim Takvimi ve 6331 İSG Uyumu ekranı"
  },
  {
    id: "iobs-olay",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "İOBS Olay & Ramak Kala",
    badge: "SKS Güvenlik",
    description: "Anonim veya kayıtlı olay bildirimi, ramak kala oranları, DÖF entegrasyonu ve SealCore zaman damgası takibini birleştiren SKS merkezi.",
    url: "app.netportal.com.tr/iobs",
    thumb: "screenshots/thumbs/iobs-olay.jpg?v=4",
    image: "screenshots/iobs-olay.jpg?v=4",
    alt: "NetPortal İOBS istenmeyen olay ve ramak kala bildirim sistemi ekranı"
  },
  {
    id: "dof-puko",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "DÖF / CAPA PUKÖ Yönetimi",
    badge: "PUKÖ Döngüsü",
    description: "Kök neden analizi, sorumlu departman ataması ve Planla-Uygula-Kontrol Et-Önlem Al aşama takibini yöneten kalite ekranı.",
    url: "app.netportal.com.tr/dof-puko",
    thumb: "screenshots/thumbs/dof-puko.jpg?v=4",
    image: "screenshots/dof-puko.jpg?v=4",
    alt: "NetPortal DÖF CAPA PUKÖ döngüsü yönetim ekranı"
  },
  {
    id: "komiteler",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "SKS Komite & Toplantılar",
    badge: "SKS Teftiş",
    description: "Sağlıkta Kalite Standartları komiteleri, 90 günlük periyot takibi, toplantı tutanakları, kararlar ve gecikme uyarıları.",
    url: "app.netportal.com.tr/komiteler",
    thumb: "screenshots/thumbs/komiteler.jpg?v=4",
    image: "screenshots/komiteler.jpg?v=4",
    alt: "NetPortal Komite, Kurul ve Toplantı Yönetimi ekranı"
  },
  {
    id: "denetim-bulgulari",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "İç Denetim Bulguları & DÖF",
    badge: "Tek Tıkla DÖF",
    description: "Özdeğerlendirme ve iç denetim bulgularının ciddiyet derecesine göre izlendiği ve tek tıkla DÖF’e dönüştürüldüğü ekran.",
    url: "app.netportal.com.tr/denetim-bulgulari",
    thumb: "screenshots/thumbs/denetim-bulgulari.jpg?v=4",
    image: "screenshots/denetim-bulgulari.jpg?v=4",
    alt: "NetPortal İç Denetim Bulguları ve DÖF dönüşüm ekranı"
  },
  {
    id: "cihaz-kalibrasyon",
    category: "sks",
    categoryLabel: "Sağlıkta SKS",
    title: "Cihaz Bakım & Kalibrasyon",
    badge: "≤30 Gün Uyarı",
    description: "Tıbbi cihaz envanteri, risk sınıfı, sonraki bakım tarihi, kalibrasyon geçerliliği ve süresi yaklaşan cihaz uyarıları.",
    url: "app.netportal.com.tr/cihaz-kalibrasyon",
    thumb: "screenshots/thumbs/cihaz-kalibrasyon.jpg?v=4",
    image: "screenshots/cihaz-kalibrasyon.jpg?v=4",
    alt: "NetPortal SKS Cihaz Bakım ve Kalibrasyon Yönetimi ekranı"
  },
  {
    id: "izin-4857",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Şirket İzin Takvimi & 4857",
    badge: "Resmi Tatil + CSV",
    description: "Onaylanan, bekleyen ve reddedilen izin taleplerini resmi tatillerle takvim ve liste görünümünde sunan 4857 İK ekranı.",
    url: "app.netportal.com.tr/izin-takvimi",
    thumb: "screenshots/thumbs/izin-4857.jpg?v=4",
    image: "screenshots/izin-4857.jpg?v=4",
    alt: "NetPortal Şirket İzin Takvimi ve Tüm İzinler ekranı"
  },
  {
    id: "personel-listesi",
    category: "ik",
    categoryLabel: "İK & Özlük",
    title: "Personel Rehberi & 2FA Yetki",
    badge: "Rol Yetkisi + 2FA",
    description: "Personel rolleri, departman atamaları, WhatsApp 2FA etkinleştirme durumu ve Excel ile toplu personel aktarımı.",
    url: "app.netportal.com.tr/personel-rehberi",
    thumb: "screenshots/thumbs/personel-listesi.jpg?v=4",
    image: "screenshots/personel-listesi.jpg?v=4",
    alt: "NetPortal Personel listesi, rol ve 2FA yönetim ekranı"
  },
  {
    id: "sealcore-denetci",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Denetim Kanıt Paketi (ZIP)",
    badge: "RFC 3161 + SHA-256",
    description: "ISO 9001/SKS denetimleri için doküman revizyonlarını, DÖF kayıtlarını, TCKN maskeli imza föylerini ve zaman damgası kanıtlarını ZIP paketler.",
    url: "app.netportal.com.tr/kanit-paketi",
    thumb: "screenshots/thumbs/sealcore-denetci.jpg?v=4",
    image: "screenshots/sealcore-denetci.jpg?v=4",
    alt: "NetPortal SKS Denetim Kanıt Paketi ve SealCore RFC 3161 dışa aktarım ekranı"
  },
  {
    id: "dis-denetci-link",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Süreli Dış Denetçi Portalı",
    badge: "24/48/72s Geçici Erişim",
    description: "Dış denetçilere hesap açmadan 24, 48 veya 72 saatlik salt-okunur erişim ve WhatsApp bağlantı gönderimi sağlar.",
    url: "app.netportal.com.tr/dis-denetci",
    thumb: "screenshots/thumbs/dis-denetci-link.jpg?v=4",
    image: "screenshots/dis-denetci-link.jpg?v=4",
    alt: "NetPortal Süreli Dış Denetçi Erişim Bağlantıları ekranı"
  },
  {
    id: "hibrit-yedekleme",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "2'li Hibrit Yedekleme Merkezi",
    badge: "Disk + Google Drive",
    description: "Veritabanı, kalite dokümanları ve şifreli özlük yedeklerini yerel disk ile Google Drive üzerinde zamanlayıp geri yükler.",
    url: "app.netportal.com.tr/yedekleme",
    thumb: "screenshots/thumbs/hibrit-yedekleme.jpg?v=4",
    image: "screenshots/hibrit-yedekleme.jpg?v=4",
    alt: "NetPortal 2'li Hibrit Yedekleme ve Geri Yükleme Merkezi ekranı"
  },
  {
    id: "dashboard-ozet",
    category: "sealcore",
    categoryLabel: "SealCore & Yönetim",
    title: "Kurumsal Yönetici Paneli",
    badge: "Yönetim Özeti",
    description: "İSG eğitim tamamlanma oranları, SKS doküman onayları, yaklaşan sertifikalar ve kurum içi özet metrikler tek ekranda izlenir.",
    url: "app.netportal.com.tr/yonetici-ozeti",
    thumb: "screenshots/thumbs/dashboard-ozet.jpg?v=4",
    image: "screenshots/dashboard-ozet.jpg?v=4",
    alt: "NetPortal Kurumsal Yönetici Gösterge Paneli ekranı"
  }
];
