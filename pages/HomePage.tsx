
import React, { useState } from 'react';
import { Pet, PetCategory, PageType } from '../types';
import { usePets } from '../hooks/usePets';
import { Home, Heart, Plus, MapPin, MessageSquare, User, Search, SlidersHorizontal, Bell, PawPrint, Loader2, AlertCircle } from 'lucide-react';

interface HomePageProps {
  onPetSelect: (pet: Pet) => void;
  onNavigate: (page: PageType) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  loading?: boolean;
  error?: string | null;
}

const HomePage: React.FC<HomePageProps> = ({ 
  onPetSelect, 
  onNavigate, 
  favorites, 
  onToggleFavorite,
  loading: externalLoading,
  error: externalError
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PetCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // 使用 usePets Hook 获取宠物数据
  const { pets, loading: petsLoading, error: petsError } = usePets(selectedCategory);
  
  // 使用外部传入的 loading 和 error（如果有）
  const loading = externalLoading !== undefined ? externalLoading : petsLoading;
  const error = externalError !== undefined ? externalError : petsError;

  const filteredPets = pets.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         pet.breed.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const categories = [
    { id: 'all', label: '全部', color: 'text-zinc-700', iconColor: 'text-zinc-900' },
    { id: 'dog', label: '狗狗', color: 'text-orange-500', iconColor: 'text-orange-500' },
    { id: 'cat', label: '猫咪', color: 'text-blue-500', iconColor: 'text-blue-500' },
    { id: 'rabbit', label: '兔子', color: 'text-pink-500', iconColor: 'text-pink-500' },
  ];

  return (
    <div className="min-h-screen pb-32 bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-8 pb-3">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div 
              className="size-12 overflow-hidden rounded-full border-2 border-primary cursor-pointer shadow-sm"
              onClick={() => onNavigate('profile')}
            >
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkPVNvyg56nHM-QiXgC0zQV2xOdLcmd8slmULvE3SoLqoXzsnaApT635niMBEY69c2HAOngl1BgJ9t_G4-_OZb4dJpZX4rmHrSEjwm2JmQoDfLfJT2HWuB5AxnYtpd5Ba-ztA3l7kfCTYHUgC0zE4efnEbVL9mWtiTTdTwCW4o8iVp0ieM8Ie916YGekfUi29Ye86iRoFfTyWtJHoTHlfA7opwteS5n6Fza4i4CX-Y08otdnMIV9PQB5k-ecON8TfAgdUsmx_SlIKF" alt="User" />
            </div>
            <div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">你好, Alex!</p>
              <h1 className="text-xl font-black leading-tight">寻找最好的伙伴</h1>
            </div>
          </div>
          <button className="size-11 flex items-center justify-center bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-50 dark:border-zinc-700">
            <Bell size={20} className="text-[#111813] dark:text-white" />
          </button>
        </div>

        <div className="flex gap-3">
          <div className="flex w-full items-center rounded-2xl h-12 shadow-sm bg-white dark:bg-zinc-800 px-4 border border-zinc-50 dark:border-zinc-700">
            <Search size={18} className="text-zinc-400" />
            <input 
              className="flex-1 border-none bg-transparent focus:ring-0 text-sm font-medium ml-2 placeholder:text-zinc-300" 
              placeholder="搜索品种或地点"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="size-12 flex items-center justify-center bg-primary rounded-2xl shadow-lg shadow-primary/30 shrink-0 active:scale-95 transition-transform">
            <SlidersHorizontal size={20} className="text-zinc-900" />
          </button>
        </div>
      </header>

      {/* Categories Bar */}
      <div className="px-6 py-4 overflow-x-auto hide-scrollbar flex gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id as PetCategory)}
            className={`flex h-12 shrink-0 items-center justify-center gap-x-2 rounded-2xl px-5 transition-all ${
              selectedCategory === cat.id 
              ? 'bg-primary text-zinc-900 shadow-lg shadow-primary/20' 
              : 'bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700'
            }`}
          >
            <PawPrint 
              size={18} 
              className={selectedCategory === cat.id ? 'text-zinc-900' : cat.iconColor} 
              fill={selectedCategory === cat.id ? 'currentColor' : 'none'}
            />
            <p className={`text-sm font-bold ${selectedCategory === cat.id ? 'text-zinc-900' : 'text-zinc-700 dark:text-zinc-300'}`}>
              {cat.label}
            </p>
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 size={40} className="text-primary animate-spin mb-4" />
          <p className="text-sm font-bold text-zinc-500">加载中...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="mx-6 my-8 p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle size={20} className="text-red-500" />
            <h3 className="font-bold text-red-900 dark:text-red-200">加载失败</h3>
          </div>
          <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}

      {/* Content */}
      {!loading && !error && (
        <>
          <div className="px-6 pt-4 pb-2 flex justify-between items-center">
            <h2 className="text-xl font-black tracking-tight">精选宠物</h2>
            <button className="text-xs font-black text-primary uppercase tracking-widest">查看全部</button>
          </div>

          <div className="overflow-x-auto hide-scrollbar px-6 mb-8">
            <div className="flex gap-4 w-max">
              {pets.slice(0, 2).map(pet => (
                <div 
                  key={pet.id} 
                  className="relative w-72 h-44 rounded-[32px] overflow-hidden shadow-lg group cursor-pointer"
                  onClick={() => onPetSelect(pet)}
                >
                  <img className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" src={pet.imageUrl} alt={pet.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-primary mb-1">准备好迎接新家</p>
                    <h3 className="text-lg font-black">{pet.name} 需要一个朋友</h3>
                    <p className="text-[10px] font-bold opacity-70">{pet.breed} • {pet.distance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 pt-2 pb-6">
            <h2 className="text-xl font-black tracking-tight mb-4">附近的宠物</h2>
            {filteredPets.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-zinc-400 font-bold">没有找到匹配的宠物</p>
              </div>
            ) : (
              <div className="masonry">
                {filteredPets.map(pet => (
                  <div 
                    key={pet.id} 
                    className="masonry-item bg-white dark:bg-zinc-800 rounded-[28px] overflow-hidden shadow-sm border border-zinc-50 dark:border-zinc-700 active:scale-[0.98] transition-transform"
                    onClick={() => onPetSelect(pet)}
                  >
                    <div className="relative">
                      <img className="w-full object-cover aspect-[4/5]" src={pet.imageUrl} alt={pet.name} />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(pet.id);
                        }}
                        className={`absolute top-3 right-3 size-8 flex items-center justify-center backdrop-blur-md rounded-full transition-all ${
                          favorites.includes(pet.id) ? 'bg-white text-red-500' : 'bg-black/20 text-white'
                        }`}
                      >
                        <Heart size={16} fill={favorites.includes(pet.id) ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-0.5">
                        <h3 className="font-black text-base">{pet.name}</h3>
                      </div>
                      <p className="text-[10px] font-bold text-zinc-400 mb-2 truncate">{pet.breed}</p>
                      <div className="flex items-center gap-1 text-[9px] font-black text-zinc-300">
                        <MapPin size={10} className="text-primary" />
                        <span className="truncate">{pet.distance}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <nav className="fixed bottom-6 left-6 right-6 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-white/20 dark:border-zinc-800 px-6 py-4 flex justify-between items-center z-50 rounded-full ios-shadow">
        <button onClick={() => onNavigate('home')} className="flex flex-col items-center gap-1 text-primary">
          <Home size={22} fill="currentColor" />
          <span className="text-[9px] font-black uppercase tracking-widest">探索</span>
        </button>
        <button onClick={() => onNavigate('favorites')} className="flex flex-col items-center gap-1 text-zinc-400">
          <Heart size={22} />
          <span className="text-[9px] font-bold uppercase tracking-widest">收藏</span>
        </button>
        <div className="size-14 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/40 border-4 border-white dark:border-zinc-900 active:scale-90 transition-transform -mt-2">
          <Plus size={28} className="text-zinc-900" strokeWidth={3} />
        </div>
        <button onClick={() => onNavigate('messages')} className="flex flex-col items-center gap-1 text-zinc-400">
          <MessageSquare size={22} />
          <span className="text-[9px] font-bold uppercase tracking-widest">消息</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-zinc-400">
          <User size={22} />
          <span className="text-[9px] font-bold uppercase tracking-widest">我的</span>
        </button>
      </nav>
    </div>
  );
};

export default HomePage;
