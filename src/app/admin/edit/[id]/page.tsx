'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Business } from '@/types/business';

const categories = [
  { id: 'google', name: 'Google Maps', icon: '📍', placeholder: 'https://maps.google.com/...' },
  { id: 'wp', name: 'WhatsApp', icon: '💬', placeholder: '905551234567' },
  { id: 'instagram', name: 'Instagram', icon: '📸', placeholder: 'https://instagram.com/...' },
  { id: 'sahibinden', name: 'Sahibinden', icon: '🏪', placeholder: 'https://sahibinden.com/...' },
  { id: 'menu', name: 'Menü', icon: '📋', placeholder: 'https://...' },
  { id: 'iban', name: 'IBAN', icon: '💳', placeholder: '' },
];

export default function EditBusinessPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    loadBusiness();
  }, [id]);

  const loadBusiness = async () => {
    try {
      const response = await fetch('/api/businesses');
      const data: Business[] = await response.json();
      const found = data.find((b) => b.id === id);
      setBusiness(found || null);
    } catch (error) {
      console.error('İşletme yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Yükleniyor...</div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">İşletme bulunamadı</p>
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
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Başlık */}
        <div className="flex items-center justify-between">
          <Link
            href="/admin"
            className="text-sm text-gray-600 hover:text-gray-400 transition-colors"
          >
            ← Geri
          </Link>
          <h1 className="text-2xl font-semibold text-white">
            {business.name}
          </h1>
          <div className="w-16"></div>
        </div>

        {/* Kategori Kartları */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {categories.map((cat) => {
            const hasLink = cat.id === 'iban' 
              ? business.links.iban !== undefined
              : business.links[cat.id as keyof typeof business.links] !== undefined;

            return (
              <Link
                key={cat.id}
                href={`/admin/edit/${id}/${cat.id}`}
                className={`${
                  hasLink
                    ? 'bg-gray-900 border-gray-700'
                    : 'bg-gray-900/50 border-gray-800'
                } border rounded-lg p-5 hover:border-gray-700 transition-all`}
              >
                <div className="flex flex-col items-center text-center space-y-2">
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="text-white text-sm font-medium">
                    {cat.name}
                  </span>
                  {hasLink && (
                    <span className="text-xs text-green-500">✓</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bilgi */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 text-sm text-gray-500 text-center">
          Bir kategori seçip link ekleyin
        </div>
      </div>
    </div>
  );
}
