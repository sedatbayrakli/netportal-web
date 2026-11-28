// NetPortal ekran görüntüleri vitrini için merkezi veri ve kategori tanımları.
// Yeni ekran görüntüsü eklemek için dosyayı screenshots/ klasörüne koyup
// `node scripts/sync-screenshots.mjs` komutunu çalıştırabilirsiniz.

export const SCREENSHOT_CATEGORIES = [
  {
    "id": "all",
    "label": "Tümü"
  },
  {
    "id": "egitim",
    "label": "Eğitim & İSG"
  },
  {
    "id": "ik",
    "label": "İK & Özlük"
  },
  {
    "id": "kalite",
    "label": "Kalite & Cihaz"
  },
  {
    "id": "sealcore",
    "label": "SealCore & Denetim"
  }
];

// Gerçek NetPortal (v1.0.200) ekran yuvaları.
// `image` alanı null olduğunda canlı arayüz önizlemesi gösterilir;
// gerçek görsel dosyası eklendiğinde `image` yolu ilgili görsele güncellenir.
export const SCREENSHOT_ITEMS = [
  {
    "id": "egitim-lms",
    "category": "egitim",
    "categoryLabel": "Eğitim & İSG",
    "title": "Eğitimlerim ve Katı Video Oynatıcı",
    "description": "StrictEducationPlayer ile %90 izleme doğrulaması, Ön/Son Test gelişim oranı, 70 baraj puanı ve Eğitim Takvimi tek ekranda yönetilir.",
    "url": "app.netportal.com.tr/egitimler",
    "slotFile": "screenshots/egitim-lms.png",
    "image": null,
    "sealVerified": false,
    "alt": "NetPortal Eğitimlerim, %90 katı video oynatıcı ve Ön/Son Test sınav ekranı"
  },
  {
    "id": "sertifika-qr",
    "category": "egitim",
    "categoryLabel": "Eğitim & İSG",
    "title": "Public QR Sertifika Doğrulama",
    "description": "Tehlike sınıfı ve ISCO-08 kuralıyla otomatik atanan İSG eğitimlerinin Ek-1 sertifikası oturum açmadan KVKK maskeli QR ile doğrulanır.",
    "url": "app.netportal.com.tr/verify-qr",
    "slotFile": "screenshots/sertifika-qr.png",
    "image": null,
    "sealVerified": true,
    "alt": "NetPortal İSG Ek-1 Public QR sertifika doğrulama ve 30-15-7 gün yenileme ekranı"
  },
  {
    "id": "izin-ozluk",
    "category": "ik",
    "categoryLabel": "İK & Özlük",
    "title": "4857 İzin ve KVKK Özlük Dosyası",
    "description": "4857 Md. 53/56 kıdem ve 18/50 yaş korumalı izin hakedişi, 3 imzalı resmi PDF formu, e-Devlet bağlantıları ve SHA-256 mükerrer evrak engeli.",
    "url": "app.netportal.com.tr/ik-ozluk",
    "slotFile": "screenshots/izin-ozluk.png",
    "image": null,
    "sealVerified": true,
    "alt": "NetPortal 4857 yıllık izin hakedişi ve KVKK özlük dosyası ekranı"
  },
  {
    "id": "kalite-edys",
    "category": "kalite",
    "categoryLabel": "Kalite & Cihaz",
    "title": "ISO 9001 Doküman ve Okudum-Anladım",
    "description": "Dinamik PDF filigranlı kalite dokümanları, OnlyOffice önizleme, son sayfa kilitli Okudum-Anladım onayı ve WhatsApp bildirim akışı.",
    "url": "app.netportal.com.tr/dokuman",
    "slotFile": "screenshots/kalite-edys.png",
    "image": null,
    "sealVerified": true,
    "alt": "NetPortal ISO 9001 ve SKS kontrollü doküman ve Okudum-Anladım ekranı"
  },
  {
    "id": "dof-cihaz",
    "category": "kalite",
    "categoryLabel": "Kalite & Cihaz",
    "title": "DÖF / CAPA, İOBS ve Birim Cihazları",
    "description": "Denetim bulgularından tek tıkla DÖF/PUKÖ dönüşümü, İOBS olay bildirimi, komite kararları ve birim cihazlarının kalibrasyon uyarıları.",
    "url": "app.netportal.com.tr/ekipman",
    "slotFile": "screenshots/dof-cihaz.png",
    "image": null,
    "sealVerified": false,
    "alt": "NetPortal DÖF / CAPA, İOBS ve birim cihazları kalibrasyon ekranı"
  },
  {
    "id": "sealcore-denetim",
    "category": "sealcore",
    "categoryLabel": "SealCore & Denetim",
    "title": "SealCore RFC 3161 ve Dış Denetçi Portalı",
    "description": "Bellek içi bağımsız .tsr zaman damgası doğrulama, 5 klasörlü Denetim Kanıt Paketi (ZIP) ve 24/48/72 saatlik dış denetçi bağlantısı.",
    "url": "app.netportal.com.tr/sealcore",
    "slotFile": "screenshots/sealcore-denetim.png",
    "image": null,
    "sealVerified": true,
    "alt": "NetPortal SealCore RFC 3161 zaman damgası ve süreli dış denetçi portalı ekranı"
  }
];
