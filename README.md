# İstanbul'da Medfun Sahabeler

Eyüpsultan, Fatih ve Beyoğlu ilçelerinde kabri, makamı veya tarihsel rivayet yoluyla anılan sahabe ve tâbiîn büyüklerini güvenilir kaynaklar ışığında derleyen ücretsiz, sunucusuz (statik) rehber.

## Özellikler

- **27 Kayıt:** Eyüpsultan (`4`), Fatih (`19`) ve Beyoğlu (`4`) ilçelerinde **Sahih Kabir**, **Makam / Hatıra** ve **Tarihsel Rivayet / Tâbiîn** ayrımıyla sunulur.
- **Harita ve Rotalar:** OpenStreetMap + Leaflet tabanlı genel harita, ilçe/durum filtreleri, yürüyüş rotası modu, her şahsiyet için doğum yeri–İstanbul kabri arası mesafe hesabı ve tek tıkla Google Haritalar bağlantıları.
- **Hadis ve Rivayetler:** Seçilmiş **153** temel rivayet (râvi / hakkında ayrımıyla) ve başlıca 8 isim için lazy-loaded, kitap filtreli, aranabilir ve sayfalı Türkçe Kütüb-i Sitte arşivi (`public/hadiths/*.json`).
- **Türbe Tarihçeleri ve Kitabeler:** *İstanbul Ansiklopedisi* başta olmak üzere kaynaklardan derlenen inşa, tamir ve ihya tarihçeleri ile özgün tarih düşürme beyitleri / kitabeler.
- **16 Türbe Fotoğrafı & Ziyaret Takibi:** Wikimedia Commons açık lisanslı doğrulanmış fotoğraflar, açık/koyu tema desteği ve tarayıcı içi (`localStorage`) ziyaret işaretleme.

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Üretim derlemesi almak için:

```bash
npm run build
```

Çıktı `dist/` klasörüne statik dosya olarak üretilir (`base: './'`).

## Ücretsiz Yayınlama Seçenekleri

Proje tamamen statik olduğu için veritabanı veya sunucu maliyeti olmadan yayınlanabilir.

### 1. GitHub Pages (Otomatik Workflow Hazır)

Depoda `.github/workflows/deploy-pages.yml` dosyası hazırdır.

```bash
git remote add origin https://github.com/<kullanici-adin>/istanbul-sahabeleri.git
git push -u origin main
```

Ardından GitHub depo sayfasında **Settings → Pages → Build and deployment → Source: GitHub Actions** seçildiğinde site her `main` güncellemesinde otomatik yayınlanır.

### 2. Cloudflare Pages

- **Git üzerinden:** Cloudflare Dashboard → *Workers & Pages* → *Create* → *Pages* → GitHub deponuzu bağlayın.
  - **Build command:** `npm run build`
  - **Build output directory:** `dist`
- **Sürükle-Bırak (En Hızlı):** `npm run build` sonrası oluşan `dist/` klasörünü doğrudan Cloudflare Pages paneline yükleyin.
