# 🚀 Otomatik Kayıt Sistemi

Admin panelinde **otomatik kayıt** özelliği aktif! Artık "Kaydet" butonuna basmanıza gerek yok.

## ✨ Nasıl Çalışır?

### 📱 Telefondan Kullanım İçin Optimize Edildi

1. **Yeni İşletme** butonuna tıklayın
2. İşletme adını yazın
3. **2 saniye bekleyin** - otomatik kaydedilecek! ✓
4. İstediğiniz diğer alanları doldurun (telefon, link, IBAN vb.)
5. Her değişiklik **2 saniye sonra otomatik kaydedilir**

### 🎯 Özellikler

- ✅ **Otomatik ID Oluşturma**: ID yazmanıza gerek yok, işletme adından otomatik oluşturulur
- ✅ **Gerçek Zamanlı Kayıt**: Yazdıkça 2 saniye sonra kayıt edilir
- ✅ **Bildirimler**: Sağ üstte başarı/hata bildirimleri görünür
- ✅ **Durum Göstergesi**: Form altında kayıt durumu görünür
- ✅ **ID Çakışması Yok**: Aynı isimde işletme varsa otomatik numara eklenir

### 📝 Minimum Gereksinim

Sadece **İşletme Adı** zorunludur. Diğer tüm alanlar opsiyoneldir:
- Konum (enlem/boylam)
- Google Maps linki
- WhatsApp telefonu
- Instagram profili
- Sahibinden ilanı
- Menü linki
- IBAN bilgileri

### 💾 Kayıt Süreci

```
İşletme adını yaz → 2 saniye bekle → Otomatik kaydedilir ✓
Link ekle → 2 saniye bekle → Otomatik güncellenir ✓
IBAN ekle → 2 saniye bekle → Otomatik güncellenir ✓
```

### 🔄 Düzenleme Modu

- Listeden bir işletmeye "Düzenle" dediğinizde
- Form açılır ve mevcut bilgiler yüklenir
- Değişiklik yaptığınızda **2 saniye sonra otomatik güncellenir**
- "Yeni Ekle" butonuyla yeni işletme ekleme moduna geçersiniz

### 📍 Konum Alma

"Mevcut Konumumu Al" butonuna basın:
- Tarayıcı konum izni ister
- Onaylayınca enlem/boylam otomatik dolar
- 2 saniye sonra otomatik kaydedilir

### 🎨 Bildirimler

**Yeşil**: Başarılı kayıt
**Mavi**: Kayıt işlemi devam ediyor
**Kırmızı**: Hata (ör: internet kesildi)
**Gri**: Bekleniyor (henüz minimum gereksinim sağlanmadı)

## 🔥 Pro İpuçları

1. **Hızlı Ekleme**: Sadece adı yazıp bekleyin, sonra detayları doldurun
2. **Toplu İşlem**: Birden fazla işletme eklerken her birini ayrı ayrı ekleyin
3. **Vercel Kullanıyorsanız**: Değişiklikleri "JSON İndir" ile kaydedin ve GitHub'a pushlayın
4. **Mobil Kullanım**: Büyük input alanları ve touch-friendly tasarım

## 🛡️ Güvenlik

- Şifre ile korumalı (varsayılan: `Olym4450`)
- Sadece yetkili kişiler işletme ekleyebilir
- Tüm veriler sunucuda güvenli şekilde saklanır

## 📱 Mobil Deneyim

- Touch-friendly büyük butonlar
- Responsive tasarım
- Kolay form doldurma
- Otomatik klavye optimize edilmesi
- Hızlı bildirimler
