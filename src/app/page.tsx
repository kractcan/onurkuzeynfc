'use client';

import { useState } from 'react';
import Link from 'next/link';

const categories = [
  { id: 'google', name: 'Google Maps', icon: '📍', gradient: 'from-red-500 to-yellow-500' },
  { id: 'wp', name: 'WhatsApp', icon: '💬', gradient: 'from-green-500 to-emerald-500' },
  { id: 'instagram', name: 'Instagram', icon: '📸', gradient: 'from-purple-500 to-pink-500' },
  { id: 'sahibinden', name: 'Sahibinden', icon: '🏪', gradient: 'from-blue-500 to-cyan-500' },
  { id: 'menu', name: 'Menü', icon: '📋', gradient: 'from-orange-500 to-amber-500' },
  { id: 'iban', name: 'IBAN', icon: '💳', gradient: 'from-indigo-500 to-purple-500' },
];

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="w-full max-w-lg space-y-8 relative z-10">
        {/* Başlık */}
        <div className="text-center space-y-3">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/50 rotate-3 hover:rotate-0 transition-transform duration-300">
              <span className="text-4xl">⚡</span>
            </div>
          </div>
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 tracking-tight">
            Hızlı Bağlantı
          </h1>
          <p className="text-gray-400 text-lg">
            Kategori seçin veya arama yapın
          </p>
        </div>

        {/* Arama */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Kategori ara..."
              className="w-full px-5 py-4 bg-gray-900/90 backdrop-blur-sm border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 transition-all"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Kategoriler */}
        <div className="grid grid-cols-2 gap-4">
          {filteredCategories.map((category, index) => (
            <Link
              key={category.id}
              href={`/${category.id}`}
              className="group relative overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg"></div>
              <div className={`relative bg-gradient-to-br ${category.gradient} p-[2px] rounded-2xl transition-all duration-300 group-hover:scale-105 group-active:scale-95`}>
                <div className="bg-gray-900/95 backdrop-blur-sm rounded-2xl p-8 h-full flex flex-col items-center justify-center space-y-3 hover:bg-gray-900/80 transition-all">
                  <div className="text-5xl transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <span className="text-white font-semibold text-center text-lg">
                    {category.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center text-gray-500 py-12 bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800">
            <span className="text-4xl mb-3 block">🔍</span>
            Kategori bulunamadı
          </div>
        )}

        {/* Admin Linki */}
        <div className="text-center pt-6">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-300 transition-colors group"
          >
            <span className="group-hover:rotate-12 transition-transform">⚙️</span>
            Yönetim Paneli
          </Link>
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
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
