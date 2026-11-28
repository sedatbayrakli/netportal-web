// NetPortal ekran görüntülerini otomatik tespit edip data/screenshots.js ile eşitleyen betik.
// Kullanım: node scripts/sync-screenshots.mjs

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const PROJE_KOKU = process.cwd();
const VERI_DOSYASI = path.join(PROJE_KOKU, "data", "screenshots.js");

// Taranacak olası ekran görüntüsü klasörleri
const TARANACAK_DIZINLER = [
  "screenshots",
  "public/images",
  "public/screenshots",
  "assets/screenshots"
];

// Desteklenen görsel uzantıları
const DESTEKLENEN_UZANTILAR = new Set([".png", ".jpg", ".jpeg", ".webp"]);

// Dosya adından okunabilir başlık üretir
function baslikUret(dosyaAdi) {
  return dosyaAdi
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (harf) => harf.toUpperCase());
}

// Dosya adına göre uygun NetPortal kategori kimliğini belirler
function kategoriTahminEt(id) {
  const kucuk = id.toLowerCase();
  if (
    kucuk.includes("egitim") ||
    kucuk.includes("lms") ||
    kucuk.includes("sinav") ||
    kucuk.includes("quiz") ||
    kucuk.includes("sertifika") ||
    kucuk.includes("isg")
  ) {
    return { category: "egitim", categoryLabel: "Eğitim & İSG" };
  }
  if (kucuk.includes("ik") || kucuk.includes("izin") || kucuk.includes("bordro") || kucuk.includes("ozluk")) {
    return { category: "ik", categoryLabel: "İK & Özlük" };
  }
  if (
    kucuk.includes("seal") ||
    kucuk.includes("muhur") ||
    kucuk.includes("denetim") ||
    kucuk.includes("tsr") ||
    kucuk.includes("mimari")
  ) {
    return { category: "sealcore", categoryLabel: "SealCore & Denetim" };
  }
  return { category: "kalite", categoryLabel: "Kalite & Cihaz" };
}

// Belirtilen klasörlerdeki tüm geçerli ekran görüntülerini özyinelemeli olarak toplar
function gorselleriTara() {
  const bulunanlar = [];

  for (const goreliDizin of TARANACAK_DIZINLER) {
    const tamDizin = path.join(PROJE_KOKU, goreliDizin);
    if (!fs.existsSync(tamDizin)) continue;

    const kuyruk = [tamDizin];
    while (kuyruk.length > 0) {
      const mevcut = kuyruk.shift();
      const girdiler = fs.readdirSync(mevcut, { withFileTypes: true });
      for (const girdi of girdiler) {
        if (girdi.name.startsWith(".")) continue;
        const tamYol = path.join(mevcut, girdi.name);
        if (girdi.isDirectory()) {
          kuyruk.push(tamYol);
          continue;
        }
        const uzanti = path.extname(girdi.name).toLowerCase();
        if (!DESTEKLENEN_UZANTILAR.has(uzanti)) continue;
        const goreliYol = path.relative(PROJE_KOKU, tamYol).split(path.sep).join("/");
        const id = path.basename(girdi.name, uzanti);
        bulunanlar.push({ id, goreliYol });
      }
    }
  }

  return bulunanlar;
}

async function calistir() {
  if (!fs.existsSync(VERI_DOSYASI)) {
    console.error("Hata: data/screenshots.js bulunamadı.");
    process.exit(1);
  }

  // Mevcut veri dosyasını içe aktar
  const modul = await import(pathToFileURL(VERI_DOSYASI).href);
  const kategoriler = modul.SCREENSHOT_CATEGORIES;
  const ogeler = modul.SCREENSHOT_ITEMS.map((oge) => ({ ...oge }));

  const bulunanGorseller = gorselleriTara();
  const bulunanHarita = new Map(bulunanGorseller.map((g) => [g.id.toLowerCase(), g.goreliYol]));

  let eslesenSayisi = 0;
  let yeniEklenenSayisi = 0;

  // Mevcut yuvaları gerçek görsellerle güncelle (dosya kaldırıldıysa null'a döner)
  for (const oge of ogeler) {
    const bulunanYol = bulunanHarita.get(oge.id.toLowerCase());
    if (bulunanYol) {
      oge.image = bulunanYol;
      bulunanHarita.delete(oge.id.toLowerCase());
      eslesenSayisi += 1;
    } else if (oge.image && !fs.existsSync(path.join(PROJE_KOKU, oge.image))) {
      oge.image = null;
    } else if (oge.image) {
      bulunanHarita.delete(oge.id.toLowerCase());
      eslesenSayisi += 1;
    }
  }

  // Yuvalar dışında yeni eklenmiş görselleri kart listesine ekle
  for (const [kucukId, goreliYol] of bulunanHarita.entries()) {
    const dosyaAdi = path.basename(goreliYol, path.extname(goreliYol));
    const kat = kategoriTahminEt(kucukId);
    ogeler.push({
      id: dosyaAdi,
      category: kat.category,
      categoryLabel: kat.categoryLabel,
      title: baslikUret(dosyaAdi),
      description: "NetPortal uygulamasından alınan canlı ekran görüntüsü.",
      url: `app.netportal.com.tr/${kat.category}/${dosyaAdi}`,
      slotFile: goreliYol,
      image: goreliYol,
      sealVerified: kat.category === "sealcore",
      alt: `NetPortal ${baslikUret(dosyaAdi)} ekran görüntüsü`
    });
    yeniEklenenSayisi += 1;
  }

  // Güncellenmiş data/screenshots.js dosyasını yaz
  const cikti = `// NetPortal ekran görüntüleri vitrini için merkezi veri ve kategori tanımları.
// Yeni ekran görüntüsü eklemek için dosyayı screenshots/ klasörüne koyup
// \`node scripts/sync-screenshots.mjs\` komutunu çalıştırabilirsiniz.

export const SCREENSHOT_CATEGORIES = ${JSON.stringify(kategoriler, null, 2)};

// Gerçek NetPortal (v1.0.200) ekran yuvaları.
// \`image\` alanı null olduğunda canlı arayüz önizlemesi gösterilir;
// gerçek görsel dosyası eklendiğinde \`image\` yolu ilgili görsele güncellenir.
export const SCREENSHOT_ITEMS = ${JSON.stringify(ogeler, null, 2)};
`;

  fs.writeFileSync(VERI_DOSYASI, cikti, "utf8");
  console.log(
    `Tarama tamamlandı: ${bulunanGorseller.length} görsel bulundu, ${eslesenSayisi} yuva eşleştirildi, ${yeniEklenenSayisi} yeni kayıt eklendi.`
  );
}

calistir().catch((hata) => {
  console.error("Ekran görüntüsü eşitleme hatası:", hata);
  process.exit(1);
});
