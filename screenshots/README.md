# NetPortal Ekran Görüntüleri Klasörü

Bu klasör, NetPortal tanıtım sayfasındaki **Ekran Görüntüleri Vitrini** (`#ekranlar`) bölümünde sergilenen gerçek uygulama ekran görüntülerini barındırır.

## Varsayılan Ekran Yuvaları

Yeni ekran görüntülerinizi aşağıdaki dosya adlarıyla bu klasöre (`screenshots/`) bırakmanız yeterlidir:

- `egitim-lms.png` — Eğitim & İSG: Eğitimlerim, Katı Video Oynatıcı (%90) ve Ön/Son Test
- `sertifika-qr.png` — Eğitim & İSG: Public QR Sertifika Doğrulama (İSG Ek-1)
- `izin-ozluk.png` — İK & Özlük: 4857 İzin Yönetimi ve KVKK Özlük Dosyası
- `kalite-edys.png` — Kalite & Cihaz: ISO 9001 / SKS Doküman ve Okudum-Anladım
- `dof-cihaz.png` — Kalite & Cihaz: DÖF / CAPA, İOBS ve Birim Cihazları
- `sealcore-denetim.png` — SealCore & Denetim: SealCore RFC 3161 ve Dış Denetçi Portalı

Desteklenen uzantılar: `.png`, `.jpg`, `.jpeg`, `.webp`.

## Otomatik Eşleştirme ve Güncelleme

Görselleri ekledikten sonra proje kök dizininde aşağıdaki komutu çalıştırın:

```bash
node scripts/sync-screenshots.mjs
```

Betik `screenshots/`, `public/images/`, `public/screenshots/` ve `assets/screenshots/` dizinlerini tarar; dosya adı yukarıdaki yuvalardan biriyle eşleşen görselleri ilgili kartlara bağlar, farklı isimle eklenen yeni görseller için `data/screenshots.js` içine yeni vitrin kayıtları ekler.
