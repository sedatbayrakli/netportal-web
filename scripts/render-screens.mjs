// NetPortal v1.0.200 MUI/Berry tasarım dilinden 12 adet yüksek çözünürlüklü demo ekranı üretir.
// Çıktılar: screenshots/<id>.jpg (1280x800) ve screenshots/thumbs/<id>.jpg (720x450)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ofluhoca/Downloads/entegre-v1/node_modules/playwright-core");

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "screenshots");
const THUMB_DIR = path.join(OUT_DIR, "thumbs");
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(THUMB_DIR, { recursive: true });

// Gerçek NetPortal logosunu tek parça HTML içine gömebilmek için Base64'e çevir
const logoB64 = fs.readFileSync(path.join(ROOT, "images/netportal-logo.png")).toString("base64");
const LOGO_SRC = `data:image/png;base64,${logoB64}`;

// Her ekranın sol menüde hangi öğeyi aktif göstereceği ve ana içeriği
const EKRANLAR = [
  {
    id: "dashboard-ozet",
    active: "Gösterge Paneli",
    crumb: "Yönetim / Gösterge Paneli",
    tenant: "Özel Şifa Hastanesi A.Ş. · Çok Tehlikeli",
    user: "Dr. Selim Arslan · Kalite & İSG Direktörü",
    body: `
      <div class="kpi-grid">
        <div class="kpi"><span class="kpi-l">İSG Eğitim Tamamlanma</span><strong class="kpi-v blue">%94,2</strong><span class="kpi-s good">412 / 437 personel sertifikalı</span></div>
        <div class="kpi"><span class="kpi-l">SKS Doküman Onayı</span><strong class="kpi-v green">%98,4</strong><span class="kpi-s good">Son 30 gün Okudum-Anladım</span></div>
        <div class="kpi"><span class="kpi-l">Açık DÖF / PUKÖ</span><strong class="kpi-v amber">7 Kayıt</strong><span class="kpi-s">3 doğrulanıyor · 4 uygulamada</span></div>
        <div class="kpi"><span class="kpi-l">Yaklaşan Kalibrasyon</span><strong class="kpi-v navy">4 Cihaz</strong><span class="kpi-s warn">14 gün içinde MR-02, VNT-14</span></div>
      </div>
      <div class="two-col">
        <div class="card">
          <div class="card-h"><span>Aylık İSG Sınav &amp; SKS Uyum Eğilimi (2026)</span><span class="badge blue">ISCO-08 Otomatik</span></div>
          <svg viewBox="0 0 640 210" class="chart">
            <line x1="36" y1="20" x2="36" y2="178" stroke="#E2E8F0"/>
            <line x1="36" y1="178" x2="620" y2="178" stroke="#E2E8F0"/>
            <line x1="36" y1="128" x2="620" y2="128" stroke="#F1F5F9" stroke-dasharray="4 4"/>
            <line x1="36" y1="78" x2="620" y2="78" stroke="#F1F5F9" stroke-dasharray="4 4"/>
            <g fill="#2196F3" opacity="0.88">
              <rect x="60" y="95" width="24" height="83" rx="4"/><rect x="112" y="82" width="24" height="96" rx="4"/>
              <rect x="164" y="70" width="24" height="108" rx="4"/><rect x="216" y="64" width="24" height="114" rx="4"/>
              <rect x="268" y="58" width="24" height="120" rx="4"/><rect x="320" y="48" width="24" height="130" rx="4"/>
              <rect x="372" y="42" width="24" height="136" rx="4"/><rect x="424" y="38" width="24" height="140" rx="4"/>
              <rect x="476" y="33" width="24" height="145" rx="4"/><rect x="528" y="29" width="24" height="149" rx="4"/>
              <rect x="580" y="24" width="24" height="154" rx="4"/>
            </g>
            <polyline fill="none" stroke="#2E7D32" stroke-width="3" points="72,115 124,104 176,92 228,85 280,76 332,68 384,60 436,52 488,45 540,39 592,33"/>
            <g fill="#64748B" font-size="11">
              <text x="63" y="196">Oca</text><text x="115" y="196">Şub</text><text x="167" y="196">Mar</text><text x="219" y="196">Nis</text>
              <text x="271" y="196">May</text><text x="323" y="196">Haz</text><text x="375" y="196">Tem</text><text x="427" y="196">Ağu</text>
              <text x="479" y="196">Eyl</text><text x="531" y="196">Eki</text><text x="583" y="196">Kas</text>
            </g>
          </svg>
        </div>
        <div class="card">
          <div class="card-h"><span>Bölüm Bazlı Kritik Aksiyonlar</span><span class="badge green">Canlı SignalR</span></div>
          <div class="list">
            <div class="list-r"><div><b>Ameliyathane · Çok Tehlikeli İSG</b><span>24 personelin 23'ü Son Testi geçti</span></div><span class="pill green">%96</span></div>
            <div class="list-r"><div><b>Enfeksiyon Kontrol · PR-SKS-012</b><span>v4.2 yeni revizyon onay dağıtımı</span></div><span class="pill blue">380/386</span></div>
            <div class="list-r"><div><b>Radyoloji · MR-02 Kalibrasyonu</b><span>Periyodik bakım sertifikasına 14 gün</span></div><span class="pill amber">Yaklaşan</span></div>
            <div class="list-r"><div><b>SealCore RFC 3161 Mühür</b><span>Bugün 48 belge .tsr damgası aldı</span></div><span class="pill green">UTC+3</span></div>
          </div>
        </div>
      </div>`
  },
  {
    id: "egitim-lms",
    active: "Eğitimlerim",
    crumb: "Sayfalarım / Eğitimlerim (ISCO-08)",
    tenant: "Özel Şifa Hastanesi A.Ş. · Çok Tehlikeli",
    user: "Hemşire Zeynep Demir · ISCO-08: 2221",
    body: `
      <div class="tabs"><span class="tab active">Devam Edenler (3)</span><span class="tab">Tamamlananlar (6)</span><span class="tab">Başlamadıklarım (1)</span><span class="tab">Eğitim Takvimi</span></div>
      <div class="kpi-grid cols3">
        <div class="kpi"><span class="kpi-l">Tehlike Sınıfı Kuralı</span><strong class="kpi-v navy">Çok Tehlikeli</strong><span class="kpi-s">Yıllık zorunlu 16 saat · 1 yıl geçerli</span></div>
        <div class="kpi"><span class="kpi-l">ISCO-08 Otomatik Atama</span><strong class="kpi-v blue">2221 · Hemşirelik</strong><span class="kpi-s">Şube + departman eşleşmesiyle otomatik</span></div>
        <div class="kpi"><span class="kpi-l">Yenileme Hatırlatıcıları</span><strong class="kpi-v green">30 - 15 - 7 Gün</strong><span class="kpi-s">WhatsApp + Portal bildirimi aktif</span></div>
      </div>
      <div class="card">
        <div class="card-h"><span>Atanmış Eğitim Modülleri (StrictEducationPlayer %90 Kuralı)</span><span class="badge blue">Baraj: 70 Puan</span></div>
        <table class="tbl">
          <thead><tr><th>Eğitim Adı</th><th>Atama Kaynağı</th><th>Video İzleme</th><th>Ön / Son Test</th><th>Durum</th></tr></thead>
          <tbody>
            <tr><td><b>Çok Tehlikeli Sınıf Temel İSG (16 Saat)</b></td><td>ISCO-08: 2221</td><td><div class="pbar"><i style="width:94%"></i></div><span>%94 (≥%90 OK)</span></td><td>55 → <b class="green-t">90 (+%64)</b></td><td><span class="pill green">Sertifika Hazır</span></td></tr>
            <tr><td><b>Kesici-Delici Alet Yaralanmaları &amp; Biyogüvenlik</b></td><td>SKS / Enfeksiyon</td><td><div class="pbar"><i style="width:82%"></i></div><span>%82 izlendi</span></td><td>60 → Bekliyor</td><td><span class="pill blue">Video Sürüyor</span></td></tr>
            <tr><td><b>KVKK &amp; Sağlık Verisi Mahremiyeti</b></td><td>Kurumsal Zorunlu</td><td><div class="pbar"><i style="width:100%"></i></div><span>%100 tamamlandı</span></td><td>65 → <b class="green-t">85 (+%31)</b></td><td><span class="pill green">Geçti</span></td></tr>
            <tr><td><b>Acil Durum, Yangın ve Tahliye Tatbikatı</b></td><td>Çok Tehlikeli İSG</td><td><div class="pbar"><i style="width:35%"></i></div><span>%35 izlendi</span></td><td>Ön Test: 50</td><td><span class="pill amber">Devam Ediyor</span></td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "video-oynatici",
    active: "Eğitimlerim",
    crumb: "Eğitimlerim / StrictEducationPlayer",
    tenant: "Özel Şifa Hastanesi A.Ş. · Çok Tehlikeli",
    user: "Dr. Murat Kaya · ISCO-08: 2211",
    body: `
      <div class="player-layout">
        <div class="card player-card">
          <div class="card-h"><span>ISG-01 · Çok Tehlikeli İş Sağlığı ve Güvenliği (Bölüm 3/4)</span><span class="badge green">Katı İzleme Kilidi Aktif</span></div>
          <div class="video-box">
            <div class="video-slide">
              <div class="video-tag">StrictEducationPlayer · İleri Sarma Devre Dışı</div>
              <div class="video-title">Biyolojik Risk Etmenleri ve Kişisel Koruyucu Donanım</div>
              <div class="video-sub">Bu oturumda sekme değişimi algılanırsa zamanlayıcı duraklatılır. Sertifika ve Son Test kilidinin açılması için minimum <b>%90 gerçek izleme süresi</b> zorunludur.</div>
            </div>
            <div class="video-controls">
              <div class="v-bar"><i style="width:94%"></i></div>
              <div class="v-meta"><span>Geçen Gerçek Süre: <b>45:12 / 48:00 (%94,1)</b></span><span>İleri Sarma: <b>Kilitli</b> · Doğrulama Barajı: <b>%90 Geçildi</b></span></div>
            </div>
          </div>
          <div class="player-foot"><span class="pill green">%90 Şartı Sağlandı</span><span class="btn-ui primary">Son Teste Geç (20 Soru) →</span></div>
        </div>
        <div class="card">
          <div class="card-h"><span>Ders Oturumları</span></div>
          <div class="list">
            <div class="list-r"><div><b>1. İSG Mevzuatı ve Çalışan Hakları</b><span>12:00 dk · %100 izlendi</span></div><span class="pill green">✓</span></div>
            <div class="list-r"><div><b>2. Tehlike ve Risk Değerlendirmesi</b><span>14:00 dk · %100 izlendi</span></div><span class="pill green">✓</span></div>
            <div class="list-r active-row"><div><b>3. Biyolojik Riskler ve KKD</b><span>48:00 dk · %94 izlendi</span></div><span class="pill blue">Aktif</span></div>
            <div class="list-r"><div><b>4. Acil Durum ve İlkyardım Özeti</b><span>16:00 dk · Kilit açıldı</span></div><span class="pill">Sırada</span></div>
          </div>
        </div>
      </div>`
  },
  {
    id: "sinav-motoru",
    active: "Sınavlarım",
    crumb: "Sayfalarım / Ön & Son Test Sınav Motoru",
    tenant: "Özel Şifa Hastanesi A.Ş. · Çok Tehlikeli",
    user: "Dr. Murat Kaya · İSG-01 Sınavı",
    body: `
      <div class="kpi-grid cols3">
        <div class="kpi"><span class="kpi-l">Ön Test Başlangıç Puanı</span><strong class="kpi-v amber">55 / 100</strong><span class="kpi-s">Eğitim öncesi ölçüm (11/20 doğru)</span></div>
        <div class="kpi"><span class="kpi-l">Son Test Başarı Puanı</span><strong class="kpi-v green">90 / 100</strong><span class="kpi-s good">Baraj 70 geçildi · 18/20 doğru</span></div>
        <div class="kpi"><span class="kpi-l">Öğrenim Gelişim Oranı</span><strong class="kpi-v blue">+%63,6</strong><span class="kpi-s good">Ek-1 sertifikası otomatik üretildi</span></div>
      </div>
      <div class="two-col">
        <div class="card">
          <div class="card-h"><span>Soru 14 / 20 · Kalan Süre: 12:40</span><span class="badge blue">Çok Tehlikeli İSG</span></div>
          <div class="q-box">
            <p class="q-text">6331 sayılı İş Sağlığı ve Güvenliği Kanunu kapsamındaki Çok Tehlikeli sınıf hastane birimlerinde temel İSG eğitimlerinin yasal yenileme periyodu nedir?</p>
            <div class="q-opt"><span>A</span> En az 3 yılda bir (8 saat)</div>
            <div class="q-opt selected"><span>B</span> Yılda en az 1 defa (16 saat) — Seçilen Doğru Yanıt</div>
            <div class="q-opt"><span>C</span> 2 yılda bir (12 saat)</div>
            <div class="q-opt"><span>D</span> Yalnızca işe girişte tek seferlik</div>
          </div>
        </div>
        <div class="card">
          <div class="card-h"><span>Bölüm Sınav Karnesi &amp; Telafi</span><span class="badge green">QR Aktif</span></div>
          <div class="list">
            <div class="list-r"><div><b>Tehlike Sınıfı Süre Uyumu</b><span>%100 doğruluk (4/4 soru)</span></div><span class="pill green">Tam Puan</span></div>
            <div class="list-r"><div><b>Biyolojik &amp; Kimyasal Riskler</b><span>%90 doğruluk (9/10 soru)</span></div><span class="pill green">Başarılı</span></div>
            <div class="list-r"><div><b>Acil Durum &amp; Ramak Kala Bildirimi</b><span>%83 doğruluk (5/6 soru)</span></div><span class="pill green">Başarılı</span></div>
            <div class="list-r"><div><b>İSG Ek-1 Belge Oluşturma</b><span>Otomatik QR &amp; RFC 3161 damgalı</span></div><span class="pill blue">Üretildi</span></div>
          </div>
        </div>
      </div>`
  },
  {
    id: "sertifika-qr",
    active: "Sertifika Doğrulama",
    crumb: "Public Doğrulama / verify/ISG-2026-8412",
    tenant: "Oturum Açmadan Doğrulama (KVKK Zero-TCKN)",
    user: "Herkese Açık Denetim Doğrulama Sayfası",
    body: `
      <div class="cert-wrap">
        <div class="card cert-card">
          <div class="cert-head">
            <div><span class="badge green">ACTIVE · GEÇERLİ İSG EK-1 SERTİFİKASI</span><h3>İş Sağlığı ve Güvenliği Eğitimi Katılım Belgesi</h3></div>
            <span class="cert-code">ISG-2026-8412</span>
          </div>
          <div class="cert-grid">
            <div class="cert-fields">
              <div><label>Katılımcı (Zero-TCKN Maskeli)</label><b>Se*** Ba***</b></div>
              <div><label>Meslek Kodu (ISCO-08)</label><b>2211 · Pratisyen / Uzman Hekim</b></div>
              <div><label>Kurum &amp; Tehlike Sınıfı</label><b>Özel Şifa Hastanesi · Çok Tehlikeli</b></div>
              <div><label>Eğitim Süresi &amp; Video Kanıtı</label><b>16 Saat · %94,1 StrictEducationPlayer</b></div>
              <div><label>Ön / Son Test Başarısı</label><b>55 → 90 Puan (+%64 Gelişim)</b></div>
              <div><label>Düzenleme / Geçerlilik Bitiş</label><b>28.11.2026 → 28.11.2027 (1 Yıl)</b></div>
            </div>
            <div class="qr-box">
              <svg viewBox="0 0 120 120" width="132" height="132" aria-label="QR">
                <rect width="120" height="120" fill="#fff" stroke="#CBD5E1"/>
                <path fill="#111936" d="M12 12h28v28H12zm6 6v16h16V18zm4 4h8v8h-8zM80 12h28v28H80zm6 6v16h16V18zm4 4h8v8h-8zM12 80h28v28H12zm6 6v16h16V86zm4 4h8v8h-8zM48 16h8v8h-8zm16 0h8v16h-8zm-16 16h8v16h-8zm16 16h16v8H64zm-44 4h16v8H20zm28 8h8v24h-8zm16 8h16v8H64zm24-8h20v8H88zm-8 16h8v16h-8zm16 8h12v16H96zm-32 8h16v16H64zm-16 8h8v8h-8z"/>
              </svg>
              <span>/verify/ISG-2026-8412</span>
              <small>SealCore RFC 3161 (.tsr) UTC+3</small>
            </div>
          </div>
          <div class="cert-foot"><span>KVKK Gereği: TCKN ve telefon numarası bu genel doğrulama sayfasında asla paylaşılmaz.</span><span class="pill green">Yenileme Uyarısı: 30-15-7 Gün</span></div>
        </div>
      </div>`
  },
  {
    id: "sks-dokuman",
    active: "Kalite Dokümanları",
    crumb: "Sağlıkta SKS & Kalite / Kontrollü Dokümanlar (EDYS)",
    tenant: "Özel Şifa Hastanesi A.Ş. · SKS-Hastane v6.1",
    user: "Kalite Yönetim Direktörü",
    body: `
      <div class="two-col">
        <div class="card">
          <div class="card-h"><span>SKS Kontrollü Doküman Listesi (OnlyOffice + PDF Filigran)</span><span class="badge blue">Aktif Revizyonlar</span></div>
          <table class="tbl">
            <thead><tr><th>Kod</th><th>Doküman Adı (SKS Standart)</th><th>Rev</th><th>Okudum-Anladım</th></tr></thead>
            <tbody>
              <tr class="active-row"><td><b>PR-SKS-012</b></td><td>Enfeksiyon Kontrol ve İzolasyon Prosedürü</td><td>v4.2</td><td><span class="pill green">%98 (380/386)</span></td></tr>
              <tr><td><b>TL-SKS-044</b></td><td>Yüksek Riskli İlaç Güvenliği Talimatı</td><td>v3.0</td><td><span class="pill green">%100 (142/142)</span></td></tr>
              <tr><td><b>PR-SKS-089</b></td><td>Hasta Düşmelerinin Önlenmesi Prosedürü</td><td>v2.5</td><td><span class="pill blue">%91 Okunuyor</span></td></tr>
              <tr><td><b>PR-SKS-012</b></td><td>Enfeksiyon Prosedürü (Eski Sürüm)</td><td>v4.1</td><td><span class="pill">Obsolete Arşiv</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <div class="card-h"><span>PR-SKS-012 v4.2 Önizleme</span><span class="badge green">Son Sayfa Kilitli Onay</span></div>
          <div class="doc-wm">
            <div class="wm-stamp">KONTROLLÜ KOPYA · Hemşire Zeynep Demir · 28.11.2026 14:22</div>
            <h4>1. Amaç ve SKS Enfeksiyon Kontrol Kapsamı</h4>
            <p>Sağlıkta Kalite Standartları (SKS) Enfeksiyonların Önlenmesi boyutu uyarınca tüm klinik birimlerde el hijyeni, izolasyon önlemleri ve atık yönetimi standartlarını belirler.</p>
            <h4>2. Okudum-Anladım &amp; WhatsApp Tebellüğ</h4>
            <p>Dokümanın tüm sayfaları kaydırılmadan onay butonu aktifleşmez. Onay sonrasında personel kaydı Europe/Istanbul (UTC+3) zaman damgasıyla mühürlenir.</p>
          </div>
          <div class="player-foot"><span class="pill green">Sayfa 6 / 6 Tamamlandı</span><span class="btn-ui primary">Okudum, Anladım ve Onaylıyorum ✓</span></div>
        </div>
      </div>`
  },
  {
    id: "iobs-olay",
    active: "Olay Bildirimi (İOBS)",
    crumb: "Sağlıkta SKS / İstenmeyen Olay & Ramak Kala (İOBS)",
    tenant: "Özel Şifa Hastanesi A.Ş. · Güvenlik Raporlama",
    user: "SKS Kalite Kurulu · Olay Değerlendirme",
    body: `
      <div class="kpi-grid">
        <div class="kpi"><span class="kpi-l">Bu Ay Bildirilen Olay</span><strong class="kpi-v blue">18 Kayıt</strong><span class="kpi-s">12 Ramak Kala · 6 İstenmeyen Olay</span></div>
        <div class="kpi"><span class="kpi-l">İlaç &amp; Cerrahi Güvenliği</span><strong class="kpi-v amber">7 Kayıt</strong><span class="kpi-s">Kök neden analizi tamamlandı</span></div>
        <div class="kpi"><span class="kpi-l">Hasta Düşme Bildirimi</span><strong class="kpi-v green">2 Kayıt</strong><span class="kpi-s good">Geçen aya göre %50 azalış</span></div>
        <div class="kpi"><span class="kpi-l">DÖF'e Dönüşen Bulgu</span><strong class="kpi-v navy">5 DÖF</strong><span class="kpi-s">Tek tıkla PUKÖ ataması</span></div>
      </div>
      <div class="card">
        <div class="card-h"><span>İOBS Bildirim Havuzu (Anonim / Kayıtlı · SKS Güvenlik Raporlama)</span><span class="badge green">Gizli Bildirim Seçeneği</span></div>
        <table class="tbl">
          <thead><tr><th>Bildirim No</th><th>SKS Kategorisi</th><th>Birim / Tarih</th><th>Kök Neden &amp; Komite</th><th>Sonuç</th></tr></thead>
          <tbody>
            <tr><td><b>İOBS-104</b></td><td>Ramak Kala · Benzer Ambalajlı İlaç</td><td>Dahiliye Servisi · Bugün</td><td>Hasta Güvenliği Komitesi</td><td><span class="pill blue">DÖF-418 Açıldı →</span></td></tr>
            <tr><td><b>İOBS-103</b></td><td>Hasta Düşmesi Riski (Islak Zemin)</td><td>Ortopedi Polikliniği</td><td>Tesis Güvenliği Komitesi</td><td><span class="pill green">Önlem Alındı</span></td></tr>
            <tr><td><b>İOBS-102</b></td><td>Cerrahi Güvenlik Kontrol Listesi Eksikliği</td><td>Ameliyathane · Dün</td><td>Cerrahi Güvenlik Birimi</td><td><span class="pill green">Eğitim Atandı</span></td></tr>
            <tr><td><b>İOBS-101</b></td><td>Çalışan Sağlığı · İğne Batması Ramak Kala</td><td>Acil Servis · 25.11</td><td>Enfeksiyon &amp; İSG Kurulu</td><td><span class="pill green">Kapandı</span></td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "dof-puko",
    active: "DÖF / CAPA",
    crumb: "Sağlıkta SKS / DÖF (PUKÖ) & İç Denetim Bulguları",
    tenant: "Özel Şifa Hastanesi A.Ş. · Kalite Yönetimi",
    user: "Kalite Kurulu & Süreç Sahipleri",
    body: `
      <div class="puko-bar">
        <div class="puko-step done"><b>1. PLANLA (P)</b><span>Kök neden &amp; aksiyon tanımlandı</span></div>
        <div class="puko-step done"><b>2. UYGULA (U)</b><span>Sorumlu birim eylemi tamamladı</span></div>
        <div class="puko-step active"><b>3. KONTROL ET (K)</b><span>Etkinlik doğrulaması yapılıyor</span></div>
        <div class="puko-step"><b>4. ÖNLEM AL (Ö)</b><span>Standartlaştırma &amp; SKS arşivi</span></div>
      </div>
      <div class="card">
        <div class="card-h"><span>Düzeltici Önleyici Faaliyetler (DÖF-418)</span><span class="badge blue">İOBS-104 &amp; İç Denetim</span></div>
        <table class="tbl">
          <thead><tr><th>DÖF Kodu</th><th>Kaynak</th><th>Aksiyon Özeti</th><th>Sorumlu / Termin</th><th>Aşama</th></tr></thead>
          <tbody>
            <tr class="active-row"><td><b>DÖF-418</b></td><td>İOBS-104 / İç Denetim</td><td>Yüksek riskli ilaç dolabı kırmızı etiket &amp; çift kontrol eğitimi</td><td>Eczane Sorumlusu · 30.11</td><td><span class="pill blue">K - Doğrulamada</span></td></tr>
            <tr><td><b>DÖF-415</b></td><td>SKS Özdeğerlendirme</td><td>Acil servis triyaj alanı mahremiyet paravan revizyonu</td><td>İdari İşler · 24.11</td><td><span class="pill green">Ö - Kapatıldı</span></td></tr>
            <tr><td><b>DÖF-412</b></td><td>Komite Kararı</td><td>MR-02 ünitesi yıllık kalibrasyon öncesi yedek planı</td><td>Biyomedikal · 05.12</td><td><span class="pill amber">U - Uygulamada</span></td></tr>
            <tr><td><b>DÖF-409</b></td><td>İSG Saha Denetimi</td><td>Laboratuvar atık kutusu doluluk sensör yerleşimi</td><td>Enfeksiyon Hemşiresi</td><td><span class="pill green">Ö - Kapatıldı</span></td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "cihaz-kalibrasyon",
    active: "Birim Cihazları",
    crumb: "Kalite & Biyomedikal / Birim Cihazları & Kalibrasyon",
    tenant: "Özel Şifa Hastanesi A.Ş. · Biyomedikal Envanter",
    user: "Biyomedikal Mühendisliği Birimi",
    body: `
      <div class="kpi-grid cols3">
        <div class="kpi"><span class="kpi-l">Kayıtlı Tıbbi Cihaz</span><strong class="kpi-v navy">128 Cihaz</strong><span class="kpi-s">12 klinik birim · Künye no eksiksiz</span></div>
        <div class="kpi"><span class="kpi-l">Kalibrasyonu Güncel</span><strong class="kpi-v green">124 Cihaz</strong><span class="kpi-s good">PDF kalibrasyon sertifikası ekli</span></div>
        <div class="kpi"><span class="kpi-l">Yaklaşan Bakım Uyarısı</span><strong class="kpi-v amber">4 Cihaz</strong><span class="kpi-s warn">14 ve 30 gün otomatik WhatsApp</span></div>
      </div>
      <div class="card">
        <div class="card-h"><span>Periyodik Bakım, Kalibrasyon &amp; Sertifika Takibi</span><span class="badge blue">SKS Tesis Güvenliği</span></div>
        <table class="tbl">
          <thead><tr><th>Cihaz Kodu</th><th>Cihaz Adı / Birim</th><th>Son Kalibrasyon</th><th>Sonraki Tarih</th><th>Durum</th></tr></thead>
          <tbody>
            <tr><td><b>MR-02</b></td><td>1.5T MR Görüntüleme · Radyoloji</td><td>12.12.2025</td><td>12.12.2026</td><td><span class="pill amber">14 Gün Kaldı</span></td></tr>
            <tr><td><b>VNT-14</b></td><td>Yoğun Bakım Ventilatör · YBÜ-1</td><td>18.06.2026</td><td>18.12.2026</td><td><span class="pill amber">20 Gün Kaldı</span></td></tr>
            <tr><td><b>DEF-07</b></td><td>Bifazik Defibrilatör · Acil Servis</td><td>04.10.2026</td><td>04.04.2027</td><td><span class="pill green">Sertifika Güncel</span></td></tr>
            <tr><td><b>OTK-03</b></td><td>Buharlı Otoklav Sterilizasyon · MSÜ</td><td>22.09.2026</td><td>22.03.2027</td><td><span class="pill green">Sertifika Güncel</span></td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "izin-4857",
    active: "İzin & Özlük",
    crumb: "İnsan Kaynakları / 4857 Yıllık İzin & Onay Akışı",
    tenant: "Özel Şifa Hastanesi A.Ş. · İK Yönetimi",
    user: "İK Direktörlüğü · 4857 Md. 53/56",
    body: `
      <div class="kpi-grid cols3">
        <div class="kpi"><span class="kpi-l">4857 Md. 53 Hakediş Kuralı</span><strong class="kpi-v navy">14 / 20 / 26 Gün</strong><span class="kpi-s">1–5 yıl · 6–14 yıl · 15+ yıl kıdem</span></div>
        <div class="kpi"><span class="kpi-l">18 / 50 Yaş Alt Sınır Koruması</span><strong class="kpi-v green">Otomatik ≥ 20 Gün</strong><span class="kpi-s good">Yasal koruma otomatik uygulanır</span></div>
        <div class="kpi"><span class="kpi-l">Resmi A4 İzin Formu</span><strong class="kpi-v blue">3 İmzalı PDF</strong><span class="kpi-s">Personel · Yönetici · İK Mührü</span></div>
      </div>
      <div class="card">
        <div class="card-h"><span>Personel İzin Talepleri &amp; Yıllık Hakediş Defteri</span><span class="badge green">4857 Uyumlu</span></div>
        <table class="tbl">
          <thead><tr><th>Personel</th><th>Kıdem / Yaş Kuralı</th><th>Yıllık Hak / Kalan</th><th>Talep Aralığı</th><th>Resmi PDF</th></tr></thead>
          <tbody>
            <tr><td><b>Selin Kara · Ebe</b></td><td>8 Yıl Kıdem (6–14y)</td><td>20 Gün / <b>12 Gün</b></td><td>07.12 – 11.12 (5g)</td><td><span class="pill green">3 İmzalı PDF ✓</span></td></tr>
            <tr><td><b>Hüseyin Yıldız · Teknisyen</b></td><td>3 Yıl Kıdem · 52 Yaş</td><td>20 Gün (50+ Koruması)</td><td>14.12 – 16.12 (3g)</td><td><span class="pill blue">Yönetici Onaylı</span></td></tr>
            <tr><td><b>Ayşe Yılmaz · Biyokimya</b></td><td>16 Yıl Kıdem (15+y)</td><td>26 Gün / <b>18 Gün</b></td><td>21.12 – 25.12 (5g)</td><td><span class="pill green">3 İmzalı PDF ✓</span></td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "ozluk-kvkk",
    active: "İzin & Özlük",
    crumb: "İnsan Kaynakları / KVKK Zero-TCKN Özlük Dosyası",
    tenant: "Özel Şifa Hastanesi A.Ş. · Ayrık Kiracı Deposu",
    user: "İK Özlük Uzmanı · Zero-TCKN Modu",
    body: `
      <div class="kpi-grid cols3">
        <div class="kpi"><span class="kpi-l">KVKK Zero-TCKN Koruması</span><strong class="kpi-v green">Aktif (Maskeli)</strong><span class="kpi-s">Ayrık tenant_{companyId} disk alanı</span></div>
        <div class="kpi"><span class="kpi-l">Mükerrer Evrak Kontrolü</span><strong class="kpi-v blue">SHA-256 + Barkod</strong><span class="kpi-s">Aynı evrakın ikinci yüklemesi engellenir</span></div>
        <div class="kpi"><span class="kpi-l">e-Devlet Doğrudan Bağlantılar</span><strong class="kpi-v navy">4A · Adli Sicil · İkametgah</strong><span class="kpi-s">Tek tıkla e-Devlet kapısı eşleşmesi</span></div>
      </div>
      <div class="card">
        <div class="card-h"><span>Özlük Dosyası Kontrol Listesi &amp; Bordro İcmali</span><span class="badge green">SHA-256 Doğrulandı</span></div>
        <table class="tbl">
          <thead><tr><th>Evrak Türü</th><th>Doğrulama / Kaynak</th><th>SHA-256 Özeti</th><th>Durum</th></tr></thead>
          <tbody>
            <tr><td><b>SGK 4A İşe Giriş Bildirgesi</b></td><td>e-Devlet Barkodlu PDF</td><td><code>a83f...19c4</code></td><td><span class="pill green">Tekil Doğrulandı</span></td></tr>
            <tr><td><b>Sağlık Raporu &amp; Portör Muayenesi</b></td><td>OSGB İşyeri Hekimi</td><td><code>4b12...7e20</code></td><td><span class="pill green">Geçerli (12 Ay)</span></td></tr>
            <tr><td><b>Adli Sicil &amp; İkametgah Belgesi</b></td><td>e-Devlet Doğrudan Link</td><td><code>9d04...f318</code></td><td><span class="pill green">Tekil Doğrulandı</span></td></tr>
            <tr><td><b>Kasım 2026 Ücret Bordro İcmali</b></td><td>Public Bordro Onay Linki</td><td><code>c221...80aa</code></td><td><span class="pill blue">WhatsApp İletildi</span></td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "sealcore-denetci",
    active: "SealCore & Denetim",
    crumb: "SealCore RFC 3161 & SKS Dış Denetçi Portalı",
    tenant: "Özel Şifa Hastanesi A.Ş. · Denetim Hazırlığı",
    user: "Bağımsız SKS Değerlendirici Erişimi",
    body: `
      <div class="two-col">
        <div class="card">
          <div class="card-h"><span>SealCore Zero-PII RFC 3161 (.tsr) Doğrulama</span><span class="badge green">UTC+3 Mühürlü</span></div>
          <div class="hash-box">
            <div><label>TSA Zaman Damgası Belirteci (.tsr)</label><code>SHA-256: 9f4c82d1b7a0e319...c418e71b</code></div>
            <div><label>Mühür Zamanı (Europe/Istanbul)</label><b>28.11.2026 15:04:12 +03:00</b></div>
            <div><label>Zero-PII İlkesi</label><b>TSA sunucusuna yalnızca doküman SHA-256 özeti iletilir</b></div>
          </div>
          <div class="list">
            <div class="list-r"><div><b>PR-SKS-012 Onay Kayıtları</b><span>380 personel .tsr mühürlü</span></div><span class="pill green">.tsr OK</span></div>
            <div class="list-r"><div><b>ISG-2026-8412 Katılım Belgesi</b><span>Bellek içi RFC 3161 doğrulandı</span></div><span class="pill green">.tsr OK</span></div>
          </div>
        </div>
        <div class="card">
          <div class="card-h"><span>SKS Denetim Kanıt Paketi &amp; Süreli Link</span><span class="badge blue">24 / 48 / 72 Saat</span></div>
          <div class="list">
            <div class="list-r"><div><b>01_ISG_Egitim_ve_Sinav_Sertifikalari/</b><span>Ek-1 sertifikaları + Ön/Son test raporları</span></div><span class="pill blue">Hazır</span></div>
            <div class="list-r"><div><b>02_SKS_Kontrollu_Dokuman_ve_Onaylar/</b><span>Aktif dokümanlar + Okudum-Anladım listesi</span></div><span class="pill blue">Hazır</span></div>
            <div class="list-r"><div><b>03_IOBS_Olay_ve_DOF_PUKO_Kayitlari/</b><span>Kök neden analizleri + doğrulama kanıtları</span></div><span class="pill blue">Hazır</span></div>
            <div class="list-r"><div><b>04_Biyomedikal_Kalibrasyon_Sertifikalari/</b><span>Cihaz bazlı güncel sertifika PDF arşivi</span></div><span class="pill blue">Hazır</span></div>
            <div class="list-r"><div><b>05_SealCore_TSR_Zaman_Damgasi_Kanitlari/</b><span>Bağımsız doğrulanabilir .tsr ve hash özeti</span></div><span class="pill green">ZIP Hazır</span></div>
          </div>
          <div class="player-foot"><span class="pill green">Dış Denetçi Linki Aktif (48 Saat)</span><span class="btn-ui primary">5 Klasörlü ZIP İndir</span></div>
        </div>
      </div>`
  }
];

function buildHtml(e) {
  const navItems = [
    "Gösterge Paneli",
    "Eğitimlerim",
    "Sınavlarım",
    "Sertifika Doğrulama",
    "Kalite Dokümanları",
    "Olay Bildirimi (İOBS)",
    "DÖF / CAPA",
    "Birim Cihazları",
    "İzin & Özlük",
    "SealCore & Denetim"
  ];
  const sideNav = navItems
    .map((item) => `<div class="nav-i${item === e.active ? " active" : ""}"><i></i><span>${item}</span></div>`)
    .join("");

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1280px; height: 800px; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: #EEF2F6; color: #0F172A; font-size: 13px;
    display: grid; grid-template-columns: 236px 1fr; grid-template-rows: 62px 1fr;
  }
  .topbar {
    grid-column: 1 / -1; background: #FFFFFF; border-bottom: 1px solid #E2E8F0;
    display: flex; align-items: center; padding: 0 22px; gap: 18px;
  }
  .brand { width: 214px; display: flex; align-items: center; gap: 10px; }
  .brand img { height: 30px; width: auto; }
  .search {
    background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px;
    padding: 8px 14px; width: 320px; color: #64748B; font-size: 12.5px;
  }
  .top-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }
  .tenant-pill {
    background: #E3F2FD; color: #1565C0; padding: 6px 12px; border-radius: 999px;
    font-weight: 600; font-size: 12px;
  }
  .user-pill {
    background: #F8FAFC; border: 1px solid #E2E8F0; padding: 6px 12px; border-radius: 999px;
    font-size: 12px; color: #1E293B; font-weight: 500;
  }
  .sidebar {
    background: #FFFFFF; border-right: 1px solid #E2E8F0; padding: 16px 12px;
    display: flex; flex-direction: column; gap: 4px;
  }
  .side-cap { font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #64748B; padding: 6px 12px 4px; font-weight: 600; }
  .nav-i {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px;
    color: #334155; font-weight: 500; font-size: 13px;
  }
  .nav-i i { width: 7px; height: 7px; border-radius: 50%; background: #CBD5E1; flex: none; }
  .nav-i.active { background: #E3F2FD; color: #1565C0; font-weight: 600; }
  .nav-i.active i { background: #1565C0; }
  .side-foot { margin-top: auto; background: #111936; color: #FFFFFF; border-radius: 12px; padding: 12px; font-size: 11.5px; line-height: 1.45; }
  .side-foot b { display: block; font-size: 12px; margin-bottom: 3px; color: #90CAF9; }
  .main { padding: 18px 22px; display: flex; flex-direction: column; gap: 14px; overflow: hidden; }
  .head-row { display: flex; align-items: center; justify-content: space-between; }
  .crumb { font-size: 18px; font-weight: 600; color: #0F172A; }
  .env-tag { font-size: 11.5px; color: #475569; background: #FFFFFF; border: 1px solid #E2E8F0; padding: 5px 10px; border-radius: 8px; }
  .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .kpi-grid.cols3 { grid-template-columns: repeat(3, 1fr); }
  .kpi {
    background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 14px 16px;
    display: grid; gap: 4px; box-shadow: 0 2px 6px rgba(17,25,54,.03);
  }
  .kpi-l { font-size: 12px; color: #64748B; font-weight: 500; }
  .kpi-v { font-size: 23px; font-weight: 700; letter-spacing: -0.02em; }
  .kpi-v.blue { color: #1565C0; }
  .kpi-v.green { color: #2E7D32; }
  .kpi-v.amber { color: #C25E00; }
  .kpi-v.navy { color: #111936; }
  .kpi-s { font-size: 11.5px; color: #64748B; }
  .kpi-s.good { color: #1B5E20; }
  .kpi-s.warn { color: #B45309; }
  .two-col { display: grid; grid-template-columns: 1.25fr 1fr; gap: 14px; flex: 1; min-height: 0; }
  .player-layout { display: grid; grid-template-columns: 1.5fr 1fr; gap: 14px; flex: 1; }
  .card {
    background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px;
    display: flex; flex-direction: column; gap: 12px; box-shadow: 0 2px 6px rgba(17,25,54,.03);
  }
  .card-h { display: flex; align-items: center; justify-content: space-between; font-weight: 600; font-size: 14px; color: #0F172A; }
  .badge { padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 600; }
  .badge.blue { background: #E3F2FD; color: #1565C0; }
  .badge.green { background: #E8F5E9; color: #1B5E20; }
  .chart { width: 100%; height: 220px; }
  .list { display: grid; gap: 8px; }
  .list-r {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 10px 12px; border: 1px solid #E2E8F0; border-radius: 10px; background: #F8FAFC;
  }
  .list-r.active-row { background: #EFF6FF; border-color: #93C5FD; }
  .list-r div { display: grid; gap: 2px; }
  .list-r b { font-size: 12.5px; color: #0F172A; }
  .list-r span { font-size: 11.5px; color: #475569; }
  .pill { padding: 3px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 600; background: #F1F5F9; color: #334155; white-space: nowrap; }
  .pill.green { background: #E8F5E9; color: #1B5E20; }
  .pill.blue { background: #E3F2FD; color: #1565C0; }
  .pill.amber { background: #FFF4E5; color: #B45309; }
  .tabs { display: flex; gap: 8px; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; }
  .tab { padding: 7px 14px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E2E8F0; font-weight: 500; color: #475569; }
  .tab.active { background: #1565C0; color: #FFFFFF; border-color: #1565C0; }
  .tbl { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  .tbl th { text-align: left; padding: 9px 10px; background: #F8FAFC; color: #475569; border-bottom: 1px solid #E2E8F0; font-weight: 600; }
  .tbl td { padding: 11px 10px; border-bottom: 1px solid #F1F5F9; color: #1E293B; }
  .tbl tr.active-row td { background: #F0F7FF; }
  .pbar { width: 110px; height: 7px; background: #E2E8F0; border-radius: 999px; overflow: hidden; display: inline-block; vertical-align: middle; margin-right: 8px; }
  .pbar i { display: block; height: 100%; background: #1565C0; }
  .green-t { color: #1B5E20; }
  code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; background: #F1F5F9; padding: 2px 6px; border-radius: 5px; }
  .video-box { flex: 1; background: #111936; border-radius: 12px; padding: 24px; color: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between; }
  .video-tag { display: inline-block; background: rgba(33,150,243,.22); color: #90CAF9; padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 600; margin-bottom: 14px; }
  .video-title { font-size: 22px; font-weight: 600; line-height: 1.25; margin-bottom: 10px; }
  .video-sub { font-size: 13.5px; color: #CBD5E1; line-height: 1.5; max-width: 52ch; }
  .video-controls { display: grid; gap: 8px; }
  .v-bar { height: 8px; background: rgba(255,255,255,.18); border-radius: 999px; overflow: hidden; }
  .v-bar i { display: block; height: 100%; background: #4CAF50; }
  .v-meta { display: flex; justify-content: space-between; font-size: 12px; color: #E2E8F0; }
  .player-foot { display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 6px; }
  .btn-ui.primary { background: #1565C0; color: #FFFFFF; padding: 9px 16px; border-radius: 9px; font-weight: 600; font-size: 12.5px; }
  .q-box { display: grid; gap: 10px; }
  .q-text { font-size: 14px; font-weight: 600; line-height: 1.45; color: #0F172A; margin-bottom: 4px; }
  .q-opt { display: flex; align-items: center; gap: 10px; padding: 11px 12px; border: 1px solid #E2E8F0; border-radius: 10px; background: #F8FAFC; }
  .q-opt span { width: 24px; height: 24px; border-radius: 50%; background: #E2E8F0; display: grid; place-items: center; font-weight: 600; font-size: 12px; }
  .q-opt.selected { background: #E8F5E9; border-color: #2E7D32; color: #1B5E20; font-weight: 600; }
  .q-opt.selected span { background: #2E7D32; color: #FFFFFF; }
  .cert-wrap { flex: 1; display: grid; }
  .cert-card { justify-content: space-between; padding: 22px; }
  .cert-head { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid #E2E8F0; padding-bottom: 14px; }
  .cert-head h3 { font-size: 20px; margin-top: 8px; }
  .cert-code { font-family: ui-monospace, monospace; font-size: 14px; font-weight: 600; color: #1565C0; background: #E3F2FD; padding: 6px 12px; border-radius: 8px; }
  .cert-grid { display: grid; grid-template-columns: 1fr 210px; gap: 20px; align-items: center; }
  .cert-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .cert-fields div { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 10px 12px; display: grid; gap: 3px; }
  .cert-fields label { font-size: 11px; color: #64748B; }
  .cert-fields b { font-size: 13px; color: #0F172A; }
  .qr-box { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 14px; display: grid; justify-items: center; gap: 6px; text-align: center; }
  .qr-box span { font-family: ui-monospace, monospace; font-size: 11.5px; color: #1565C0; font-weight: 600; }
  .qr-box small { font-size: 11px; color: #1B5E20; }
  .cert-foot { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; padding-top: 12px; font-size: 12px; color: #475569; }
  .doc-wm { background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 10px; padding: 16px; display: grid; gap: 8px; position: relative; overflow: hidden; }
  .wm-stamp { background: #E3F2FD; color: #1565C0; font-size: 11px; font-weight: 600; padding: 5px 10px; border-radius: 6px; border: 1px dashed #2196F3; }
  .doc-wm h4 { font-size: 13.5px; color: #0F172A; }
  .doc-wm p { font-size: 12.5px; line-height: 1.45; color: #334155; }
  .puko-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .puko-step { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 12px; display: grid; gap: 3px; }
  .puko-step.done { background: #E8F5E9; border-color: #81C784; color: #1B5E20; }
  .puko-step.active { background: #E3F2FD; border-color: #2196F3; color: #1565C0; }
  .puko-step b { font-size: 12.5px; }
  .puko-step span { font-size: 11.5px; opacity: .9; }
  .hash-box { background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 10px; padding: 12px; display: grid; gap: 8px; }
  .hash-box div { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; }
  .hash-box label { color: #166534; }
</style>
</head>
<body>
  <header class="topbar">
    <div class="brand"><img src="${LOGO_SRC}" alt="NetPortal"></div>
    <div class="search">Eğitim, SKS dokümanı, DÖF veya cihaz ara... (Ctrl+K)</div>
    <div class="top-right">
      <span class="tenant-pill">${e.tenant}</span>
      <span class="user-pill">${e.user}</span>
    </div>
  </header>
  <aside class="sidebar">
    <div class="side-cap">NetPortal v1.0.200</div>
    ${sideNav}
    <div class="side-foot">
      <b>PostgreSQL 16 + SealCore</b>
      CompanyId izolasyonu ve RFC 3161 (UTC+3) zaman damgası aktif.
    </div>
  </aside>
  <main class="main">
    <div class="head-row">
      <div class="crumb">${e.crumb}</div>
      <div class="env-tag">app.netportal.com.tr · Demo Ekran Görüntüsü</div>
    </div>
    ${e.body}
  </main>
</body>
</html>`;
}

async function main() {
  const browser = await chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1
  });

  for (const ekran of EKRANLAR) {
    await page.setContent(buildHtml(ekran), { waitUntil: "load" });
    const tamYol = path.join(OUT_DIR, `${ekran.id}.jpg`);
    const kucukYol = path.join(THUMB_DIR, `${ekran.id}.jpg`);
    await page.screenshot({ path: tamYol, type: "jpeg", quality: 84 });
    // Kart görünümlerinde perf.mjs görsel oran sınırına tam uymak için 720x450 boyutuna küçült
    execFileSync("sips", ["-z", "450", "720", "-s", "format", "jpeg", "-s", "formatOptions", "80", tamYol, "--out", kucukYol]);
  }

  await browser.close();
  console.log(`Toplam ${EKRANLAR.length} ekran (1280x800) ve kucuk onizleme (720x450) uretildi.`);
}

main().catch((err) => {
  console.error("Ekran üretim hatası:", err);
  process.exit(1);
});
