'use client';

import { useState } from 'react';
import Link from 'next/link';

const categories = [
  { id: 'google', name: 'Google Maps', icon: '📍', color: 'hover:bg-gray-800' },
  { id: 'wp', name: 'WhatsApp', icon: '💬', color: 'hover:bg-gray-800' },
  { id: 'instagram', name: 'Instagram', icon: '📸', color: 'hover:bg-gray-800' },
  { id: 'sahibinden', name: 'Sahibinden', icon: '🏪', color: 'hover:bg-gray-800' },
  { id: 'menu', name: 'Menü', icon: '📋', color: 'hover:bg-gray-800' },
  { id: 'iban', name: 'IBAN', icon: '💳', color: 'hover:bg-gray-800' },
];

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-8">
        {/* Başlık */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-semibold text-white tracking-tight">
            Hızlı Bağlantı
          </h1>
          <p className="text-gray-500 text-sm">
            Kategori seçin veya arama yapın
          </p>
        </div>

        {/* Arama */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Kategori ara..."
            className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
            >
              ✕
            </button>
          )}
        </div>

        {/* Kategoriler */}
        <div className="grid grid-cols-2 gap-3">
          {filteredCategories.map((category) => (
            <Link
              key={category.id}
              href={`/${category.id}`}
              className={`bg-gray-900 border border-gray-800 ${category.color} rounded-lg p-6 flex flex-col items-center justify-center space-y-3 transition-all active:scale-95`}
            >
              <span className="text-3xl">{category.icon}</span>
              <span className="text-white font-medium text-center text-sm">
                {category.name}
              </span>
            </Link>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center text-gray-600 py-12">
            <span className="text-4xl mb-3 block">🔍</span>
            <p>Kategori bulunamadı</p>
          </div>
        )}

        {/* Admin Linki */}
        <div className="text-center pt-4">
          <Link
            href="/admin"
            className="text-xs text-gray-700 hover:text-gray-500 transition-colors"
          >
            Yönetim Paneli
          </Link>
        </div>
      </div>
    </div>
  );
}
