
import React from 'react';
import { Pet, PageType } from '../types';
import { useFavorites } from '../hooks/useFavorites';
import { getUserId } from '../utils/userIdManager';
import { Home, Heart, Plus, MessageSquare, User, ArrowLeft, Ghost, MapPin, Loader2 } from 'lucide-react';

interface FavoritesPageProps {
  favorites: string[];
  onPetSelect: (pet: Pet) => void;
  onToggleFavorite: (id: string) => void;
  onNavigate: (page: PageType) => void;
  loading?: boolean;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ 
  favorites, 
  onPetSelect, 
  onToggleFavorite, 
  onNavigate,
  loading: externalLoading
}) => {
  const userId = getUserId();
  const { favoritePets, loading: favoritesLoading } = useFavorites(userId);
  
  const loading = externalLoading !== undefined ? externalLoading : favoritesLoading;
  const favoritedPets = favoritePets;

  return (
    <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-8 pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('home')} className="text-zinc-500"><ArrowLeft size={24} /></button>
          <h1 className="text-2xl font-black">我的收藏</h1>
        </div>
      </header>

      <main className="px-6 py-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={40} className="text-primary animate-spin mb-4" />
            <p className="text-sm font-bold text-zinc-500">加载中...</p>
          </div>
        ) : favoritedPets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <Heart size={64} className="mb-4" />
            <p className="text-lg font-bold">还没有收藏任何小动物</p>
            <button onClick={() => onNavigate('home')} className="text-primary mt-2 font-bold underline">去广场看看</button>
          </div>
        ) : (
          <div className="masonry">
            {favoritedPets.map(pet => (
              <div 
                key={pet.id} 
                className="masonry-item bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700"
                onClick={() => onPetSelect(pet)}
              >
                <div className="relative">
                  <img className="w-full object-cover aspect-[4/5]" src={pet.imageUrl} alt={pet.name} />
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(pet.id);
                    }}
                    className="absolute top-3 right-3 size-9 flex items-center justify-center backdrop-blur-md rounded-full bg-white text-red-500"
                  >
                    <Heart size={18} fill="currentColor" />
                  </button>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg">{pet.name}</h3>
                    <div className={pet.gender === 'male' ? 'text-blue-500' : 'text-pink-500'}>
                      <Ghost size={16} />
                    </div>
                  </div>
                  <p className="text-xs text-[#61896f] dark:text-gray-400 mb-3">{pet.breed}</p>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 dark:text-gray-400">
                    <MapPin size={12} />
                    <span>{pet.distance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 px-8 py-5 flex justify-between items-center z-50 rounded-t-[32px] ios-shadow">
        <button onClick={() => onNavigate('home')} className="flex flex-col items-center text-zinc-400">
          <Home size={24} />
          <span className="text-[10px] font-bold mt-1">探索</span>
        </button>
        <button onClick={() => onNavigate('favorites')} className="flex flex-col items-center text-primary">
          <Heart size={24} fill="currentColor" />
          <span className="text-[10px] font-medium mt-1">收藏</span>
        </button>
        <div className="relative -mt-14 size-16 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/40 border-4 border-background-light dark:border-background-dark active:scale-95 transition-transform">
          <Plus size={32} className="text-zinc-900" />
        </div>
        <button onClick={() => onNavigate('messages')} className="flex flex-col items-center text-zinc-400">
          <MessageSquare size={24} />
          <span className="text-[10px] font-medium mt-1">消息</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center text-zinc-400">
          <User size={24} />
          <span className="text-[10px] font-medium mt-1">我的</span>
        </button>
      </nav>
    </div>
  );
};

export default FavoritesPage;
