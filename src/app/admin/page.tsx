'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Business } from '@/types/business';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [businesses, setBusinesses] = useState<Business[]>([]);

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

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`"${name}" işletmesini silmek istediğinizden emin misiniz?`)) {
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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <h1 className="text-2xl font-semibold text-white mb-6 text-center">
              Yönetim Paneli
            </h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Şifre
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-gray-700 transition-colors"
                  placeholder="••••••••"
                  autoFocus
                />
              </div>
              {error && (
                <div className="bg-red-900/20 border border-red-900/50 rounded-lg p-3 text-red-400 text-sm text-center">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-white hover:bg-gray-100 text-black font-medium py-3 px-4 rounded-lg transition-colors"
              >
                Giriş Yap
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Başlık */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-semibold text-white">
            İşletmeler
          </h1>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="text-sm text-gray-600 hover:text-gray-400 transition-colors"
          >
            Çıkış
          </button>
        </div>

        {/* Üst Butonlar */}
        <div className="flex gap-3 flex-wrap">
          <Link
            href="/admin/new"
            className="px-5 py-2.5 bg-white hover:bg-gray-100 text-black font-medium rounded-lg transition-colors"
          >
            + Yeni İşletme
          </Link>
          <button
            onClick={downloadJSON}
            className="px-5 py-2.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 text-white font-medium rounded-lg transition-colors"
          >
            JSON İndir
          </button>
        </div>

        {/* İşletme Listesi */}
        <div className="space-y-3">
          {businesses.map((business) => (
            <div
              key={business.id}
              className="bg-gray-900 border border-gray-800 rounded-lg p-5 hover:border-gray-700 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-white mb-2">
                    {business.name}
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {business.links.google && (
                      <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">
                        📍 Maps
                      </span>
                    )}
                    {business.links.wp && (
                      <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">
                        💬 WhatsApp
                      </span>
                    )}
                    {business.links.instagram && (
                      <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">
                        📸 Instagram
                      </span>
                    )}
                    {business.links.sahibinden && (
                      <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">
                        🏪 Sahibinden
                      </span>
                    )}
                    {business.links.menu && (
                      <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">
                        📋 Menü
                      </span>
                    )}
                    {business.links.iban && (
                      <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">
                        💳 IBAN
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Link
                    href={`/admin/edit/${business.id}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Düzenle
                  </Link>
                  <button
                    onClick={() => handleDelete(business.id, business.name)}
                    className="text-sm text-red-500 hover:text-red-400 transition-colors"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {businesses.length === 0 && (
          <div className="text-center text-gray-600 py-16 bg-gray-900 border border-gray-800 rounded-lg">
            <p className="text-4xl mb-3">📦</p>
            <p>Henüz işletme eklenmemiş</p>
          </div>
        )}
      </div>
    </div>
  );
}
