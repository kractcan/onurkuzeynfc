'use client';

import { useState, useEffect } from 'react';
import { Business } from '@/types/business';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState<Partial<Business>>({
    id: '',
    name: '',
    lat: 0,
    lng: 0,
    links: {},
  });
  
  const [gettingLocation, setGettingLocation] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      loadBusinesses();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'Olym4450';
    
    if (password === correctPassword) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Hatalı şifre');
    }
  };

  const loadBusinesses = async () => {
    try {
      const response = await fetch('/api/businesses');
      const data = await response.json();
      setBusinesses(data);
    } catch (error) {
      console.error('İşletmeler yüklenemedi:', error);
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('Tarayıcınız konum özelliğini desteklemiyor');
      return;
    }

    setGettingLocation(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }));
        setGettingLocation(false);
        
        // Başarı bildirimi
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2';
        notification.innerHTML = `<span class="text-xl">✓</span><span class="font-semibold">Konum alındı!</span>`;
        document.body.appendChild(notification);
        
        setTimeout(() => {
          notification.remove();
        }, 2000);
      },
      (error) => {
        setGettingLocation(false);
        
        let errorMessage = 'Konum alınamadı';
        if (error.code === error.PERMISSION_DENIED) {
          errorMessage = 'Konum izni reddedildi. Tarayıcı ayarlarından izin verin.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage = 'Konum bilgisi kullanılamıyor.';
        } else if (error.code === error.TIMEOUT) {
          errorMessage = 'Konum alma zaman aşımına uğradı.';
        }
        
        // Hata bildirimi
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-orange-600 text-white px-6 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2';
        notification.innerHTML = `<span class="text-xl">ℹ️</span><span class="font-semibold">${errorMessage}</span>`;
        document.body.appendChild(notification);
        
        setTimeout(() => {
          notification.remove();
        }, 4000);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // Otomatik kaydetme fonksiyonu
  const autoSave = async () => {
    // Minimum gerekli alan kontrolü - sadece isim yeterli
    if (!formData.name || formData.name.trim().length < 2) {
      return; // İsim yoksa veya çok kısaysa kaydetme
    }

    setLoading(true);

    try {
      const url = '/api/businesses';
      const method = editingBusiness ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Bir hata oluştu');
      }

      const savedBusiness = await response.json();
      
      // Yeni ekleme ise, dönen ID'yi güncelle
      if (!editingBusiness && savedBusiness.id) {
        setFormData(prev => ({ ...prev, id: savedBusiness.id }));
        setEditingBusiness(savedBusiness);
      }

      await loadBusinesses();
      
      // Başarılı mesajı göster
      const message = editingBusiness ? '✓ Güncellendi' : '✓ Kaydedildi';
      
      // Geçici bildirim
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2';
      notification.innerHTML = `<span class="text-xl">✓</span><span class="font-semibold">${message}</span>`;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
      }, 1500);

    } catch (error: any) {
      // Hata bildirimi göster
      console.error('Otomatik kayıt hatası:', error);
      
      const errorNotif = document.createElement('div');
      errorNotif.className = 'fixed top-4 right-4 bg-red-600 text-white px-6 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2';
      errorNotif.innerHTML = `<span class="text-xl">⚠️</span><span class="font-semibold">${error.message}</span>`;
      document.body.appendChild(errorNotif);
      
      setTimeout(() => {
        errorNotif.remove();
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  // Form değiştiğinde debounce ile otomatik kaydet
  useEffect(() => {
    if (!formData.name || formData.name.trim().length < 2) return;

    const timer = setTimeout(() => {
      autoSave();
    }, 2000); // 2 saniye bekle, sonra kaydet

    return () => clearTimeout(timer);
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await autoSave();
  };

  const handleEdit = (business: Business) => {
    setEditingBusiness(business);
    setFormData(business);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bu işletmeyi silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const response = await fetch(`/api/businesses?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Silme başarısız');
      }

      await loadBusinesses();
      alert('İşletme silindi');
    } catch (error: any) {
      alert('Hata: ' + error.message);
    }
  };

  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      lat: 0,
      lng: 0,
      links: {},
    });
    setEditingBusiness(null);
    setShowForm(false);
  };

  const downloadJSON = () => {
    const dataStr = JSON.stringify(businesses, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'businesses.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const copyJSON = () => {
    const dataStr = JSON.stringify(businesses, null, 2);
    navigator.clipboard.writeText(dataStr);
    alert('JSON kopyalandı!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="w-full max-w-md relative z-10">
          <div className="relative group">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
            
            <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl">
              {/* Icon */}
              <div className="text-center mb-6">
                <div className="inline-block mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <span className="text-3xl">🔐</span>
                  </div>
                </div>
                <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2">
                  Yönetim Paneli
                </h1>
                <p className="text-gray-400">Giriş yapmak için şifrenizi girin</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Şifre
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all"
                    placeholder="••••••••"
                    autoFocus
                  />
                </div>
                {error && (
                  <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-3 text-red-400 text-sm text-center flex items-center justify-center gap-2">
                    <span>⚠️</span>
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/30"
                >
                  Giriş Yap
                </button>
              </form>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes blob {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(20px, -50px) scale(1.1); }
            50% { transform: translate(-20px, 20px) scale(0.9); }
            75% { transform: translate(50px, 50px) scale(1.05); }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Başlık */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Yönetim Paneli
          </h1>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2 rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-gray-300 hover:text-white hover:border-red-600/50 hover:bg-red-900/20 transition-all flex items-center gap-2"
          >
            <span>🚪</span>
            Çıkış
          </button>
        </div>

        {/* Üst Butonlar */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-green-500/30 flex items-center gap-2"
          >
            <span className="text-xl">{showForm ? '✕' : '+'}</span>
            {showForm ? 'Formu Kapat' : 'Yeni İşletme'}
          </button>
          <button
            onClick={downloadJSON}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30 flex items-center gap-2"
          >
            <span className="text-xl">💾</span>
            JSON İndir
          </button>
          <button
            onClick={copyJSON}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-purple-500/30 flex items-center gap-2"
          >
            <span className="text-xl">📋</span>
            JSON Kopyala
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-20"></div>
            <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-6">
                {editingBusiness ? '✏️ İşletme Düzenle' : '➕ Yeni İşletme Ekle'}
              </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    ID / Slug {editingBusiness && <span className="text-xs text-gray-500">(değiştirilemez)</span>}
                  </label>
                  <input
                    type="text"
                    value={formData.id || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, id: e.target.value })
                    }
                    disabled={!!editingBusiness}
                    className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    placeholder="Otomatik oluşturulur"
                  />
                  <p className="text-xs text-gray-500 mt-1">Boş bırakırsanız isimden otomatik oluşturulur</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    İşletme Adı *
                  </label>
                  <input
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white focus:ring-2 focus:ring-blue-500"
                    required
                    placeholder="Örn: Merkez Şube"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Enlem (Lat)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formData.lat || 0}
                    onChange={(e) =>
                      setFormData({ ...formData, lat: parseFloat(e.target.value) || 0 })
                    }
                    placeholder="Örn: 41.0082"
                    className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Boylam (Lng)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formData.lng || 0}
                    onChange={(e) =>
                      setFormData({ ...formData, lng: parseFloat(e.target.value) || 0 })
                    }
                    placeholder="Örn: 28.9784"
                    className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={gettingLocation}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-700 text-white py-2 px-3 rounded transition-colors flex items-center justify-center gap-2"
                  >
                    {gettingLocation ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                        Alınıyor...
                      </>
                    ) : (
                      <>
                        <span>📍</span>
                        Konumumu Al
                      </>
                    )}
                  </button>
                </div>
              </div>
              
              <p className="text-xs text-gray-500 -mt-2">
                💡 İpucu: Konum vermek opsiyoneldir. Google Maps'ten koordinat kopyalayabilir veya "Konumumu Al" butonunu kullanabilirsiniz.
              </p>

              <div className="border-t border-gray-700 pt-4">
                <h3 className="text-lg font-semibold text-white mb-3">Linkler</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">Google Maps URL</label>
                    <input
                      type="text"
                      value={formData.links?.google || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: { ...formData.links, google: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">
                      WhatsApp (Telefon veya URL)
                    </label>
                    <input
                      type="text"
                      value={formData.links?.wp || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: { ...formData.links, wp: e.target.value },
                        })
                      }
                      placeholder="905551234567"
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">Instagram URL</label>
                    <input
                      type="text"
                      value={formData.links?.instagram || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: { ...formData.links, instagram: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">Sahibinden URL</label>
                    <input
                      type="text"
                      value={formData.links?.sahibinden || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: { ...formData.links, sahibinden: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">Menü URL</label>
                    <input
                      type="text"
                      value={formData.links?.menu || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: { ...formData.links, menu: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="mt-4 p-4 bg-gray-900 rounded-lg space-y-3">
                  <h4 className="text-sm font-semibold text-white">IBAN Bilgileri</h4>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Ad Soyad</label>
                    <input
                      type="text"
                      value={formData.links?.iban?.holderName || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: {
                            ...formData.links,
                            iban: {
                              ...formData.links?.iban,
                              holderName: e.target.value,
                              iban: formData.links?.iban?.iban || '',
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">IBAN</label>
                    <input
                      type="text"
                      value={formData.links?.iban?.iban || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: {
                            ...formData.links,
                            iban: {
                              ...formData.links?.iban,
                              holderName: formData.links?.iban?.holderName || '',
                              iban: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Banka (Opsiyonel)
                    </label>
                    <input
                      type="text"
                      value={formData.links?.iban?.bank || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          links: {
                            ...formData.links,
                            iban: {
                              ...formData.links?.iban,
                              holderName: formData.links?.iban?.holderName || '',
                              iban: formData.links?.iban?.iban || '',
                              bank: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded text-white text-sm focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <div className="flex-1 text-center">
                  {loading ? (
                    <div className="bg-blue-900/30 border border-blue-700/50 rounded-xl p-3 text-blue-400 font-medium flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-400"></div>
                      Kaydediliyor...
                    </div>
                  ) : formData.name && formData.name.trim().length >= 2 ? (
                    <div className="bg-green-900/30 border border-green-700/50 rounded-xl p-3 text-green-400 font-medium flex items-center justify-center gap-2">
                      <span>✓</span>
                      {editingBusiness ? 'Değişiklikler 2 saniye sonra kaydedilir' : 'Otomatik kayıt aktif - 2 saniye sonra kaydedilir'}
                    </div>
                  ) : (
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-3 text-gray-400 font-medium flex items-center justify-center gap-2">
                      <span>ℹ️</span>
                      İşletme adını girin, otomatik kaydedilecek
                    </div>
                  )}
                </div>
                {editingBusiness && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-xl transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                  >
                    <span>✕</span>
                    Yeni Ekle
                  </button>
                )}
              </div>
            </form>
          </div>
          </div>
        )}

        {/* Liste */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-10"></div>
          <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300">
                      İşletme Adı
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300">
                      ID
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300">
                      Linkler
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-gray-300">
                      İşlemler
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {businesses.map((business) => (
                    <tr key={business.id} className="hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4 text-white font-medium">{business.name}</td>
                      <td className="px-6 py-4 text-gray-400 text-sm font-mono">{business.id}</td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2 flex-wrap">
                          {business.links.google && (
                            <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-xs font-semibold border border-red-500/30">
                              Maps
                            </span>
                          )}
                          {business.links.wp && (
                            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold border border-green-500/30">
                              WA
                            </span>
                          )}
                          {business.links.instagram && (
                            <span className="bg-pink-500/20 text-pink-400 px-3 py-1 rounded-full text-xs font-semibold border border-pink-500/30">
                              IG
                            </span>
                          )}
                          {business.links.sahibinden && (
                            <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold border border-yellow-500/30">
                              Shb
                            </span>
                          )}
                          {business.links.menu && (
                            <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold border border-blue-500/30">
                              Menü
                            </span>
                          )}
                          {business.links.iban && (
                            <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-xs font-semibold border border-purple-500/30">
                              IBAN
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleEdit(business)}
                          className="text-blue-400 hover:text-blue-300 mr-4 font-medium transition-colors"
                        >
                          ✏️ Düzenle
                        </button>
                        <button
                          onClick={() => handleDelete(business.id)}
                          className="text-red-400 hover:text-red-300 font-medium transition-colors"
                        >
                          🗑️ Sil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {businesses.length === 0 && (
              <div className="text-center text-gray-500 py-16">
                <span className="text-6xl mb-4 block">📦</span>
                <p className="text-lg">Henüz işletme eklenmemiş</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
