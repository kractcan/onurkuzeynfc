# Hızlı Bağlantı - İşletme Yönlendirme Uygulaması

Modern, mobil öncelikli, **premium tasarımlı** ve tamamen beyaz etiket (white-label) işletme yönlendirme web uygulaması. Gradient efektler, animasyonlu arka planlar ve akıcı geçişlerle şık bir kullanıcı deneyimi sunar.

## 🎨 Özellikler

- ✨ **Premium Modern Tasarım** - Gradient efektler, blur efektleri ve smooth animasyonlar
- 🌈 **Rengarenk Kategoriler** - Her kategori için özel gradient renk paletleri
- 📱 **Mobil Öncelikli** - Touch-friendly, responsive tasarım
- 🎭 **Animasyonlu Arka Plan** - Blob animasyonları ile dinamik görünüm
- 📍 **Konum Tabanlı Filtreleme** - Haversine formülü ile mesafe hesaplama
- 💳 **IBAN Özel Sayfası** - Şık kart tasarımı ve tek tıkla kopyalama
- 🔗 **6 Kategori Desteği** - Google Maps, WhatsApp, Instagram, Sahibinden, Menü, IBAN
- 🔐 **Premium Admin Paneli** - Modern form tasarımı ve akıllı data yönetimi
- 💾 **JSON Veri Saklama** - Harici veritabanı gerekmez
- 🏷️ **Tamamen Beyaz Etiket** - Hiçbir marka/şirket adı yok

## Teknolojiler

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- JSON dosya sistemi veri saklama

## Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Ortam Değişkenleri (Opsiyonel)

`.env.local` dosyası oluşturup admin şifresini özelleştirebilirsiniz:

```env
NEXT_PUBLIC_ADMIN_PASSWORD=Olym4450
```

Belirtilmezse varsayılan şifre `Olym4450` olacaktır.

### 3. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

## Kullanım

### Ana Sayfa (/)

- Kategori kartlarından birini seçin veya arama yapın
- Her kategori ilgili linklerle işletmeleri listeler

### Kategori Sayfaları

- `/google` - Google Maps linkleri
- `/wp` - WhatsApp linkleri
- `/instagram` - Instagram profilleri
- `/sahibinden` - Sahibinden ilanları
- `/menu` - Menü linkleri
- `/iban` - IBAN bilgileri (özel davranış)

**Konum Özelliği:**
- "Yakınımdakileri Bul" butonuna tıklayın
- Tarayıcı konum izni verin
- En yakın işletme (500m altı) "Şu an buradasınız" etiketiyle öne çıkar
- İşletmeler mesafeye göre sıralanır

### IBAN Sayfası Özelliği

IBAN kategorisi farklı davranır:
- Dış linke yönlendirmez
- İşletme seçildiğinde IBAN detay sayfası açılır
- Hesap sahibi adı, IBAN numarası ve banka bilgisi gösterilir
- IBAN'ı tek tıkla kopyalama özelliği

### Admin Paneli (/admin)

**Giriş:**
- Varsayılan şifre: `Olym4450`
- Ortam değişkeniyle özelleştirilebilir

**Özellikler:**
- ✏️ İşletme ekleme, düzenleme, silme
- 📍 "Mevcut Konumumu Al" butonu ile koordinat alma
- 💾 JSON dosyasını indirme
- 📋 JSON içeriğini kopyalama
- 🔗 Her kategori için link yönetimi
- 💳 IBAN bilgilerini yönetme

## Veri Yapısı

Tüm işletme verileri `src/data/businesses.json` dosyasında saklanır:

```json
[
  {
    "id": "isletme-1",
    "name": "Merkez İşletme",
    "lat": 41.0082,
    "lng": 28.9784,
    "links": {
      "google": "https://maps.google.com/?q=41.0082,28.9784",
      "wp": "905551234567",
      "instagram": "https://instagram.com/example",
      "sahibinden": "https://sahibinden.com/example",
      "menu": "https://example.com/menu",
      "iban": {
        "holderName": "Ahmet Yılmaz",
        "iban": "TR330006100519786457841326",
        "bank": "Garanti Bankası"
      }
    }
  }
]
```

## Production Build

```bash
npm run build
npm start
```

## Vercel'e Deploy

### 1. GitHub'a Yükleyin

```bash
git init
git add .
git commit -m "İlk commit"
git remote add origin <repo-url>
git push -u origin main
```

### 2. Vercel'de Projeyi Bağlayın

1. [Vercel Dashboard](https://vercel.com)'a gidin
2. "New Project" tıklayın
3. GitHub reposunu seçin
4. Deploy edin

### 3. Ortam Değişkeni Ekleyin (Opsiyonel)

Vercel Dashboard → Settings → Environment Variables:
- `NEXT_PUBLIC_ADMIN_PASSWORD=Olym4450`

### 4. Veri Güncelleme (Önemli!)

Vercel'de dosya sistemi yazma işlemleri kalıcı değildir. Admin panelinden değişiklik yaptıktan sonra:

1. Admin panelinde "JSON İndir" veya "JSON Kopyala" butonunu kullanın
2. İndirilen JSON'u `src/data/businesses.json` dosyasına kaydedin
3. GitHub'a push edin
4. Vercel otomatik yeniden deploy edecektir

## Proje Yapısı

```
├── src/
│   ├── app/
│   │   ├── [category]/          # Dinamik kategori sayfaları
│   │   ├── iban/[id]/           # IBAN detay sayfası
│   │   ├── admin/               # Admin paneli
│   │   ├── api/businesses/      # API endpoint'leri
│   │   ├── layout.tsx
│   │   ├── page.tsx             # Ana sayfa
│   │   └── globals.css
│   ├── components/
│   │   └── BusinessCard.tsx     # İşletme kartı komponenti
│   ├── data/
│   │   └── businesses.json      # Veri dosyası
│   ├── types/
│   │   └── business.ts          # TypeScript tipleri
│   └── utils/
│       └── distance.ts          # Mesafe hesaplama fonksiyonları
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Lisans

Bu proje beyaz etiket bir uygulamadır ve hiçbir marka/şirket adı içermez.
