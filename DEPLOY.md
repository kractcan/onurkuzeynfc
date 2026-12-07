# 🚀 Vercel'e Deploy (Yayına Alma)

## Hızlı Başlangıç

### 1️⃣ GitHub'a Yükle

Eğer GitHub repon yoksa oluştur:

1. https://github.com/new adresine git
2. Repository name: `business-links` (ne istersen)
3. **Public** seç
4. "Create repository" tıkla

Sonra terminalde:

```bash
git remote add origin https://github.com/KULLANICI_ADIN/business-links.git
git branch -M main
git push -u origin main
```

### 2️⃣ Vercel'e Deploy

1. https://vercel.com adresine git
2. **"Add New Project"** tıkla
3. GitHub reposunu seç: `business-links`
4. **"Environment Variables"** kısmına ekle:

```
NEXT_PUBLIC_SUPABASE_URL = https://gpsoysmkstlugcstpbca.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdwc295c21rc3RsdWdjc3RwYmNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NTE3MzEsImV4cCI6MjExMjIyNzczMX0.LQk1H1cKpWgT4JOnsTKcGmYgOXEg2zDApoSp5xdV_5M
NEXT_PUBLIC_ADMIN_PASSWORD = Olym4450
```

5. **"Deploy"** tıkla
6. 2-3 dakika bekle
7. ✅ Hazır! Link gelecek (örn: `business-links.vercel.app`)

### 3️⃣ Test Et

Vercel'in verdiği linke git:
- Ana sayfa: `https://business-links.vercel.app`
- Admin: `https://business-links.vercel.app/admin`
- Şifre: `Olym4450`

Telefondan işletme ekle ve gör - kalıcı olarak kaydoluyor! 🎉

---

## 📱 Telefondan Kullanım

1. `https://business-links.vercel.app/admin` aç
2. Şifre gir: `Olym4450`
3. "Yeni İşletme" tıkla
4. İşletme adını yaz
5. 2 saniye bekle → "✓ Kaydedildi"
6. İstediğin bilgileri ekle (telefon, link, IBAN)
7. Her ekleme 2 saniye sonra otomatik kaydoluyor

---

## 🔄 Güncelleme Yaparsan

Kod değişikliği yaptıysan:

```bash
git add .
git commit -m "Güncelleme"
git push
```

Vercel otomatik yeniden deploy eder (1-2 dakika)

---

## ⚙️ Environment Variables

Vercel Dashboard → Settings → Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL = Supabase Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY = Supabase Anon Key
NEXT_PUBLIC_ADMIN_PASSWORD = Admin şifresi (varsayılan: Olym4450)
```

---

## 🎯 Hepsi Bu Kadar!

Artık her yerden (telefon, tablet, bilgisayar) işletme ekleyebilirsin.
Tüm veriler Supabase'de güvenle saklanıyor! 🔒
