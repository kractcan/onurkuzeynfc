'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Business } from '@/types/business';

const categoryInfo: Record<string, { name: string; icon: string; fields: string[] }> = {
  google: { name: 'Google Maps', icon: '📍', fields: ['url'] },
  wp: { name: 'WhatsApp', icon: '💬', fields: ['phone'] },
  instagram: { name: 'Instagram', icon: '📸', fields: ['url'] },
  sahibinden: { name: 'Sahibinden', icon: '🏪', fields: ['url'] },
  menu: { name: 'Menü', icon: '📋', fields: ['url'] },
  iban: { name: 'IBAN', icon: '💳', fields: ['holderName', 'iban', 'bank'] },
};

export default function EditCategoryPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const category = params.category as string;

  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Form data
  const [url, setUrl] = useState('');
  const [phone, setPhone] = useState('');
  const [holderName, setHolderName] = useState('');
  const [iban, setIban] = useState('');
  const [bank, setBank] = useState('');

  const info = categoryInfo[category];

  useEffect(() => {
    loadBusiness();
  }, [id]);

  const loadBusiness = async () => {
    try {
      const response = await fetch('/api/businesses');
      const data: Business[] = await response.json();
      const found = data.find((b) => b.id === id);
      
      if (found) {
        setBusiness(found);
        
        // Mevcut değerleri doldur
        if (category === 'iban' && found.links.iban) {
          setHolderName(found.links.iban.holderName || '');
          setIban(found.links.iban.iban || '');
          setBank(found.links.iban.bank || '');
        } else if (category === 'wp') {
          setPhone(found.links.wp || '');
        } else {
          setUrl((found.links as any)[category] || '');
        }
      }
    } catch (error) {
      console.error('İşletme yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!business) return;

    setSaving(true);

    try {
      let updatedLinks = { ...business.links };

      if (category === 'iban') {
        if (holderName.trim() && iban.trim()) {
          updatedLinks.iban = {
            holderName: holderName.trim(),
            iban: iban.trim(),
            bank: bank.trim() || undefined,
          };
        } else {
          delete updatedLinks.iban;
        }
      } else if (category === 'wp') {
        if (phone.trim()) {
          updatedLinks.wp = phone.trim();
        } else {
          delete updatedLinks.wp;
        }
      } else {
        if (url.trim()) {
          (updatedLinks as any)[category] = url.trim();
        } else {
          delete (updatedLinks as any)[category];
        }
      }

      const response = await fetch('/api/businesses', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...business,
          links: updatedLinks,
        }),
      });

      if (!response.ok) {
        throw new Error('Kaydetme başarısız');
      }

      router.push(`/admin/edit/${id}`);
    } catch (error: any) {
      alert('Hata: ' + error.message);
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Yükleniyor...</div>
      </div>
    );
  }

  if (!business || !info) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Sayfa bulunamadı</p>
          <Link
            href="/admin"
            className="text-sm text-gray-400 hover:text-gray-300"
          >
            ← Geri dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Başlık */}
        <div className="flex items-center justify-between">
          <Link
            href={`/admin/edit/${id}`}
            className="text-sm text-gray-600 hover:text-gray-400 transition-colors"
          >
            ← Geri
          </Link>
          <div className="text-center">
            <div className="text-3xl mb-1">{info.icon}</div>
            <h1 className="text-xl font-semibold text-white">
              {info.name}
            </h1>
          </div>
          <div className="w-16"></div>
        </div>

        {/* Form */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <form onSubmit={handleSave} className="space-y-5">
            {category === 'iban' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Hesap Sahibi *
                  </label>
                  <input
                    type="text"
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    placeholder="Ahmet Yılmaz"
                    className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    IBAN *
                  </label>
                  <input
                    type="text"
                    value={iban}
                    onChange={(e) => setIban(e.target.value)}
                    placeholder="TR330006100519786457841326"
                    className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-colors font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Banka (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    placeholder="Garanti Bankası"
                    className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-colors"
                  />
                </div>
              </>
            ) : category === 'wp' ? (
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Telefon Numarası
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="905551234567"
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-colors"
                />
                <p className="text-xs text-gray-600 mt-2">
                  Ülke kodu ile başlamalı (örn: 90...)
                </p>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Link
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder={`https://...`}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-colors"
                />
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-white hover:bg-gray-100 disabled:bg-gray-800 disabled:text-gray-600 text-black font-medium py-3 px-4 rounded-lg transition-colors"
              >
                {saving ? 'Kaydediliyor...' : 'Kaydet'}
              </button>
              <Link
                href={`/admin/edit/${id}`}
                className="px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-colors flex items-center"
              >
                İptal
              </Link>
            </div>
          </form>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 text-sm text-gray-500 text-center">
          Boş bırakırsanız bu kategori silinecek
        </div>
      </div>
    </div>
  );
}
