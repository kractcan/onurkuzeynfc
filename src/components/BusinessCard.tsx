'use client';

import { Business } from '@/types/business';
import { formatDistance } from '@/utils/distance';

interface BusinessCardProps {
  business: Business;
  distance?: number | null;
  isNearby?: boolean;
  onClick: () => void;
}

export default function BusinessCard({
  business,
  distance,
  isNearby,
  onClick,
}: BusinessCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full group relative overflow-hidden"
    >
      {/* Gradient Border Effect */}
      <div className={`absolute inset-0 bg-gradient-to-r ${
        isNearby 
          ? 'from-green-500 to-emerald-500' 
          : 'from-blue-500 to-purple-500'
        } rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
      
      <div className={`relative bg-gradient-to-br ${
        isNearby 
          ? 'from-green-600 to-emerald-600' 
          : 'from-gray-800 to-gray-900'
        } p-[2px] rounded-2xl transition-all duration-300 group-hover:scale-[1.02] group-active:scale-[0.98]`}>
        <div className="bg-gray-900/95 backdrop-blur-sm rounded-2xl p-5 relative overflow-hidden">
          {/* Badge */}
          {isNearby && (
            <div className="absolute top-0 right-0">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-bl-xl rounded-tr-2xl shadow-lg flex items-center gap-1">
                <span className="animate-pulse">📍</span>
                <span>Şu an buradasınız</span>
              </div>
            </div>
          )}
          
          <div className={isNearby ? 'pr-28' : ''}>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
              {business.name}
            </h3>
            
            {distance !== null && distance !== undefined && (
              <div className="flex items-center text-sm text-gray-400 group-hover:text-gray-300">
                <span className="mr-2 text-base">📏</span>
                <span className="font-medium">{formatDistance(distance)} uzaklıkta</span>
              </div>
            )}
          </div>
          
          {/* Hover Arrow */}
          <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            <span className="text-2xl">→</span>
          </div>
        </div>
      </div>
    </button>
  );
}
