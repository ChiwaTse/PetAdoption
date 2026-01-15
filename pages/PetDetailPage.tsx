
import React, { useEffect, useState } from 'react';
import { Pet } from '../types';
import { getPetCareAdvice } from '../services/geminiService';
import { ChevronLeft, Heart, MapPin, ShieldCheck, Scissors, Smile, Bot, MessageCircle, Mail } from 'lucide-react';

interface PetDetailPageProps {
  pet: Pet;
  onBack: () => void;
  onApply: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const PetDetailPage: React.FC<PetDetailPageProps> = ({ pet, onBack, onApply, isFavorite, onToggleFavorite }) => {
  const [advice, setAdvice] = useState<string[]>([]);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoadingAdvice(true);
      const data = await getPetCareAdvice(pet.name, pet.breed, pet.age);
      setAdvice(data);
      setLoadingAdvice(false);
    };
    fetchAdvice();
  }, [pet]);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md">
        <div className="flex items-center p-6 justify-between max-w-md mx-auto">
          <button 
            onClick={onBack}
            className="text-[#111813] dark:text-white flex size-11 items-center justify-center rounded-2xl bg-white dark:bg-zinc-800 shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-[#111813] dark:text-white text-lg font-bold leading-tight flex-1 text-center">宠物详情</h2>
          <button 
            onClick={onToggleFavorite}
            className="flex items-center justify-center rounded-2xl size-11 bg-white dark:bg-zinc-800 shadow-sm"
          >
            <Heart size={20} className={isFavorite ? 'text-red-500' : 'text-zinc-400'} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <div className="pt-24 px-6">
        <div 
          className="relative bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-[32px] h-[450px] shadow-lg mb-8" 
          style={{ backgroundImage: `url("${pet.imageUrl}")` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="flex justify-center gap-2 p-6">
            <div className="h-1.5 w-6 rounded-full bg-primary"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-white opacity-50"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-white opacity-50"></div>
          </div>
        </div>

        <div className="flex justify-between items-end mb-2">
          <h1 className="text-[#111813] dark:text-white text-[36px] font-bold leading-none">{pet.name}</h1>
          <div className="bg-primary/20 text-green-800 dark:text-primary px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase">
            待领养
          </div>
        </div>
        
        <p className="text-[#61896f] dark:text-zinc-400 text-base font-bold flex items-center gap-1.5 mb-2">
          <Bot size={16} className="text-primary" />
          {pet.breed} • {pet.age}
        </p>
        
        <p className="text-zinc-500 dark:text-zinc-500 text-sm font-medium flex items-center gap-1.5 mb-6">
          <MapPin size={16} className="text-primary" />
          {pet.location} (距离{pet.distance})
        </p>

        <div className="flex gap-4 mb-8 overflow-x-auto hide-scrollbar pb-2">
          {pet.vaccines && (
            <div className="flex h-11 shrink-0 items-center justify-center gap-x-2 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 px-5 shadow-sm">
              <ShieldCheck size={18} className="text-primary" />
              <p className="text-sm font-bold">已接种疫苗</p>
            </div>
          )}
          {pet.neutered && (
            <div className="flex h-11 shrink-0 items-center justify-center gap-x-2 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 px-5 shadow-sm">
              <Scissors size={18} className="text-primary" />
              <p className="text-sm font-bold">已绝育</p>
            </div>
          )}
          <div className="flex h-11 shrink-0 items-center justify-center gap-x-2 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 px-5 shadow-sm">
            <Smile size={18} className="text-primary" />
            <p className="text-sm font-bold">{pet.personality}</p>
          </div>
        </div>

        <div className="h-px bg-zinc-200 dark:bg-zinc-800 w-full mb-8"></div>

        <div className="mb-8">
          <h3 className="text-[#111813] dark:text-white text-xl font-bold mb-3">关于 {pet.name}</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed font-medium">
            {pet.description}
          </p>
        </div>

        <div className="mb-8 p-6 rounded-[24px] bg-primary/5 border border-primary/20">
          <div className="flex items-center gap-2 mb-4">
            <Bot size={20} className="text-primary" />
            <h3 className="text-lg font-bold">AI 养护建议</h3>
          </div>
          {loadingAdvice ? (
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-primary/10 rounded w-3/4"></div>
              <div className="h-4 bg-primary/10 rounded w-full"></div>
              <div className="h-4 bg-primary/10 rounded w-2/3"></div>
            </div>
          ) : (
            <ul className="space-y-4">
              {advice.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                  <span className="text-primary font-bold">•</span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-full bg-cover bg-center border-2 border-primary/20" style={{ backgroundImage: `url("${pet.rescuer.avatar}")` }}></div>
            <div>
              <h4 className="text-base font-bold dark:text-white">{pet.rescuer.name}</h4>
              <p className="text-xs text-zinc-500 font-medium">{pet.rescuer.type}</p>
            </div>
          </div>
          <button className="size-11 flex items-center justify-center bg-primary/10 text-primary rounded-2xl">
            <MessageCircle size={20} />
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-background-dark/80 backdrop-blur-lg border-t border-zinc-100 dark:border-zinc-800 z-50">
        <div className="max-w-md mx-auto pt-5 pb-10 px-8">
          <div className="flex gap-5 items-center">
            <button className="size-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex flex-col items-center justify-center text-[#111813] dark:text-white flex-shrink-0 transition-transform active:scale-95">
              <Mail size={20} />
              <span className="text-[10px] font-black uppercase mt-1">咨询</span>
            </button>
            <button 
              onClick={onApply}
              className="flex-1 h-16 bg-primary text-[#102216] font-black text-xl rounded-2xl shadow-xl shadow-primary/25 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            >
              <span>申请领养</span>
              <Heart size={20} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetDetailPage;
