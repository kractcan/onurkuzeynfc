'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NewBusinessPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('İşletme adı gereklidir');
      return;
    }

    setSaving(true);

    try {
      const response = await fetch('/api/businesses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          lat: 0,
          lng: 0,
          links: {},
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Bir hata oluştu');
      }

      const business = await response.json();
      
      // Başarılı, edit sayfasına yönlendir
      router.push(`/admin/edit/${business.id}`);
    } catch (error: any) {
      alert('Hata: ' + error.message);
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Başlık */}
        <div className="flex items-center justify-between">
          <Link
            href="/admin"
            className="text-sm text-gray-600 hover:text-gray-400 transition-colors"
          >
            ← Geri
          </Link>
          <h1 className="text-2xl font-semibold text-white">
            Yeni İşletme
          </h1>
          <div className="w-16"></div>
        </div>

        {/* Form */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                İşletme Adı *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Örn: Merkez Şube"
                className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-colors"
                autoFocus
                disabled={saving}
              />
              <p className="text-xs text-gray-600 mt-2">
                ID otomatik oluşturulacak. Linkler sonraki adımda eklenecek.
              </p>
            </div>

            <button
              type="submit"
              disabled={saving || !name.trim()}
              className="w-full bg-white hover:bg-gray-100 disabled:bg-gray-800 disabled:text-gray-600 text-black font-medium py-3 px-4 rounded-lg transition-colors"
            >
              {saving ? 'Kaydediliyor...' : 'Devam Et →'}
            </button>
          </form>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 text-sm text-gray-500 text-center">
          İşletme oluşturulduktan sonra linklerini ekleyebilirsiniz
        </div>
      </div>
    </div>
  );
}
