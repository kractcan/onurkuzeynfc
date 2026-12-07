'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Business, CategoryType } from '@/types/business';
import { calculateDistance } from '@/utils/distance';
import BusinessCard from '@/components/BusinessCard';

const categoryNames: Record<CategoryType, string> = {
  google: 'Google Maps',
  wp: 'WhatsApp',
  instagram: 'Instagram',
  sahibinden: 'Sahibinden',
  menu: 'Menü',
  iban: 'IBAN',
};

interface BusinessWithDistance extends Business {
  distance?: number;
}

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const category = params.category as CategoryType;
  
  const [businesses, setBusinesses] = useState<BusinessWithDistance[]>([]);
  const [filteredBusinesses, setFilteredBusinesses] = useState<BusinessWithDistance[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [nearestBusiness, setNearestBusiness] = useState<string | null>(null);

  // İşletmeleri yükle
  useEffect(() => {
    async function fetchBusinesses() {
      try {
        const response = await fetch('/api/businesses');
        const data: Business[] = await response.json();
        
        // Sadece bu kategoride linki olan işletmeleri filtrele
        const categoryBusinesses = data.filter((b) => {
          if (category === 'iban') {
            return b.links.iban !== undefined;
          }
          return b.links[category] !== undefined;
        });

        setBusinesses(categoryBusinesses);
        setFilteredBusinesses(categoryBusinesses);
      } catch (error) {
        console.error('İşletmeler yüklenirken hata:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchBusinesses();
  }, [category]);

  // Konum izni iste
  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Tarayıcınız konum özelliğini desteklemiyor');
      return;
    }

    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLoc = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserLocation(userLoc);

        // Mesafeleri hesapla ve sırala
        const withDistances = businesses.map((b) => ({
          ...b,
          distance: calculateDistance(userLoc.lat, userLoc.lng, b.lat, b.lng),
        }));

        withDistances.sort((a, b) => (a.distance || 0) - (b.distance || 0));
        
        // En yakın işletmeyi belirle (500m altı)
        if (withDistances.length > 0 && withDistances[0].distance! < 0.5) {
          setNearestBusiness(withDistances[0].id);
        }

        setFilteredBusinesses(withDistances);
      },
      (error) => {
        setLocationError('Konum alınamadı');
        console.error('Geolocation error:', error);
      }
    );
  };

  // Arama filtresi
  useEffect(() => {
    if (searchTerm) {
      const filtered = businesses.filter((b) =>
        b.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBusinesses(filtered);
    } else {
      setFilteredBusinesses(businesses);
    }
  }, [searchTerm, businesses]);

  // İşletme seçildiğinde
  const handleBusinessClick = (business: Business) => {
    if (category === 'iban') {
      // IBAN kategorisi için detay sayfasına yönlendir
      router.push(`/iban/${business.id}`);
      return;
    }

    // Diğer kategoriler için dış linke yönlendir
    let url = business.links[category];
    
    if (!url) return;

    // WhatsApp için özel format
    if (category === 'wp' && !url.startsWith('http')) {
      // Telefon numarasını temizle ve https://wa.me/ formatına çevir
      const phone = url.replace(/\D/g, '');
      url = `https://wa.me/${phone}`;
    }

    window.location.href = url;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500 mb-4"></div>
          <div className="text-white text-xl font-semibold">Yükleniyor...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Başlık ve Geri Butonu */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-gray-300 hover:text-white hover:border-gray-600 transition-all group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Geri
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            {categoryNames[category]}
          </h1>
          <div className="w-20"></div>
        </div>

        {/* Konum Butonu */}
        {!userLocation && (
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-300"></div>
            <button
              onClick={requestLocation}
              className="relative w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-500/30"
            >
              <span className="flex items-center justify-center gap-2">
                <span className="text-xl">📍</span>
                Yakınımdakileri Bul
              </span>
            </button>
          </div>
        )}

        {userLocation && (
          <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 backdrop-blur-sm border border-green-700/50 rounded-xl p-4 shadow-lg shadow-green-900/20">
            <div className="flex items-center justify-center gap-2 text-green-400">
              <span className="text-lg animate-pulse">✓</span>
              <span className="font-medium">Konum alındı, en yakınlar gösteriliyor</span>
            </div>
          </div>
        )}

        {locationError && (
          <div className="bg-gradient-to-r from-red-900/40 to-pink-900/40 backdrop-blur-sm border border-red-700/50 rounded-xl p-4 shadow-lg shadow-red-900/20">
            <div className="flex items-center justify-center gap-2 text-red-400">
              <span className="text-lg">⚠️</span>
              <span className="font-medium">{locationError}</span>
            </div>
          </div>
        )}

        {/* Arama */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="İşletme ara..."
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

        {/* İşletme Listesi */}
        <div className="space-y-3">
          {filteredBusinesses.map((business) => (
            <BusinessCard
              key={business.id}
              business={business}
              distance={business.distance}
              isNearby={business.id === nearestBusiness}
              onClick={() => handleBusinessClick(business)}
            />
          ))}
        </div>

        {filteredBusinesses.length === 0 && (
          <div className="text-center py-16 bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800">
            <span className="text-6xl mb-4 block">🔍</span>
            <p className="text-gray-400 text-lg">İşletme bulunamadı</p>
          </div>
        )}
      </div>
    </div>
  );
}
