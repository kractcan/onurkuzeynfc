'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Business } from '@/types/business';

export default function IbanDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchBusiness() {
      try {
        const response = await fetch('/api/businesses');
        const data: Business[] = await response.json();
        const found = data.find((b) => b.id === id);
        setBusiness(found || null);
      } catch (error) {
        console.error('İşletme yüklenirken hata:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchBusiness();
  }, [id]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Kopyalama hatası:', error);
      alert('Kopyalama başarısız oldu');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
          <div className="text-white text-xl font-semibold">Yükleniyor...</div>
        </div>
      </div>
    );
  }

  if (!business || !business.links.iban) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-6">😕</div>
          <div className="text-white text-2xl font-bold mb-4">İşletme bulunamadı</div>
          <Link
            href="/iban"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            <span>←</span>
            IBAN listesine dön
          </Link>
        </div>
      </div>
    );
  }

  const ibanInfo = business.links.iban;

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-md mx-auto space-y-6">
        {/* Başlık */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/iban"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-gray-300 hover:text-white hover:border-gray-600 transition-all group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Geri
          </Link>
          <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            IBAN Bilgileri
          </h1>
          <div className="w-20"></div>
        </div>

        {/* İşletme Kartı */}
        <div className="relative group">
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-block mb-4">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl">
                  <span className="text-5xl">💳</span>
                </div>
              </div>
              <h2 className="text-3xl font-black text-white mb-2">
                {business.name}
              </h2>
              <div className="h-1 w-20 bg-white/30 rounded-full mx-auto"></div>
            </div>

            <div className="space-y-4">
              {/* Hesap Sahibi */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 shadow-lg transform hover:scale-[1.02] transition-transform">
                <div className="text-blue-200 text-sm font-medium mb-2 flex items-center gap-2">
                  <span>👤</span>
                  Hesap Sahibi
                </div>
                <div className="text-white text-xl font-bold">
                  {ibanInfo.holderName}
                </div>
              </div>

              {/* IBAN */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 shadow-lg">
                <div className="text-blue-200 text-sm font-medium mb-3 flex items-center gap-2">
                  <span>🔢</span>
                  IBAN Numarası
                </div>
                <div className="text-white text-lg font-mono break-all mb-4 bg-black/20 rounded-xl p-3">
                  {ibanInfo.iban}
                </div>
                <button
                  onClick={() => copyToClipboard(ibanInfo.iban)}
                  className="w-full bg-white hover:bg-gray-100 text-blue-800 font-bold py-3 px-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <span className="text-xl">✓</span>
                      Kopyalandı!
                    </>
                  ) : (
                    <>
                      <span className="text-xl">📋</span>
                      Kopyala
                    </>
                  )}
                </button>
              </div>

              {/* Banka */}
              {ibanInfo.bank && (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 shadow-lg transform hover:scale-[1.02] transition-transform">
                  <div className="text-blue-200 text-sm font-medium mb-2 flex items-center gap-2">
                    <span>🏦</span>
                    Banka
                  </div>
                  <div className="text-white text-xl font-bold">
                    {ibanInfo.bank}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bilgilendirme */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5 text-center">
          <div className="text-3xl mb-3">ℹ️</div>
          <p className="text-gray-400 text-sm leading-relaxed">
            IBAN numarasını kopyaladıktan sonra banka uygulamanızdan ödeme yapabilirsiniz.
          </p>
        </div>
      </div>
    </div>
  );
}
