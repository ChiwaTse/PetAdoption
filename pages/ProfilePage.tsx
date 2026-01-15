
import React from 'react';
import { PageType } from '../types';
import { ArrowLeft, Settings, MapPin, Edit3, Heart, ClipboardList, RefreshCw, UserCircle, HelpCircle, Home, MessageSquare, User, ChevronRight } from 'lucide-react';

interface ProfilePageProps {
  onBack: () => void;
  onNavigate: (page: PageType) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <div className="flex items-center bg-white dark:bg-zinc-900 p-6 pb-4 justify-between sticky top-0 z-10 border-b border-gray-100 dark:border-gray-800">
        <button 
          onClick={onBack}
          className="text-[#111813] dark:text-white flex size-12 shrink-0 items-center justify-start"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-[#111813] dark:text-white text-xl font-black flex-1 text-center font-display">个人中心</h2>
        <div className="flex w-12 items-center justify-end">
          <Settings size={24} />
        </div>
      </div>

      <main className="flex-1 overflow-y-auto pb-32">
        <div className="flex p-8 flex-col items-center">
          <div className="relative mb-6">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-36 w-36 ring-4 ring-primary/20 shadow-xl" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC3ni8uOLHtcMbtOQTH_K6ATI84WqxzWiG9mebFNKEupINnxpmEC_vqDtnDbLwrzQnokt3Cg4EoG5mLmmkkbyDz_FtIDEXzTzmELjN1PIlShkEKVN8zCc2AmDFG6nGqT8o7XHeNNko2YtoDqfzWQiMgOjo4E1pct5Zb4c-ASzByIAcZWbx8OXknRjOtF4qPcL3fIxasg5DkH77OvW-XdXXfkhXRtMi1sIOG_RIiXhfigWKZ4whpXR-Tps4l66qoidP7IcdcMO4yQsiN")' }}
            ></div>
            <div className="absolute bottom-1 right-1 size-10 bg-primary rounded-full border-4 border-white dark:border-zinc-900 flex items-center justify-center">
              <Edit3 size={18} className="text-white" />
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-2xl font-black mb-1">艾利克斯</p>
            <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 mb-1">
              <MapPin size={14} className="text-primary" />
              <p className="text-sm font-bold tracking-tight">旧金山, 加利福尼亚州</p>
            </div>
            <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest">注册日期：2023年</p>
          </div>
        </div>

        <div className="flex gap-4 px-6 mb-8">
          {[
            { value: 12, label: '收藏', page: 'favorites' as const },
            { value: 2, label: '申请记录', page: 'applications' as const },
            { value: 1, label: '随访', page: 'home' as const }
          ].map((stat, i) => (
            <div 
              key={i} 
              onClick={() => onNavigate(stat.page)}
              className="flex-1 bg-white dark:bg-zinc-800 rounded-3xl p-5 items-center text-center shadow-sm border border-zinc-100 dark:border-zinc-700 cursor-pointer active:scale-95 transition-transform"
            >
              <p className="text-primary text-2xl font-black mb-0.5">{stat.value}</p>
              <p className="text-zinc-500 dark:text-zinc-400 text-[10px] font-black uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="px-6 mb-8">
          <h3 className="text-lg font-black mb-4 px-2">我的动态</h3>
          <div className="space-y-2">
            {[
              { icon: <Heart size={20} />, label: '我的领养', action: () => onNavigate('applications') },
              { icon: <ClipboardList size={20} />, label: '捐赠历史', action: () => {} }
            ].map((item, i) => (
              <div 
                key={i} 
                onClick={item.action}
                className="flex items-center gap-4 bg-white dark:bg-zinc-800 p-4 rounded-2xl cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors shadow-sm"
              >
                <div className="bg-primary/10 text-primary p-3 rounded-xl">
                  {item.icon}
                </div>
                <p className="flex-1 font-bold">{item.label}</p>
                <ChevronRight size={18} className="text-zinc-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="px-6">
          <h3 className="text-lg font-black mb-4 px-2">账号与支持</h3>
          <div className="space-y-2">
            {[
              { icon: <UserCircle size={20} />, label: '账号设置' },
              { icon: <HelpCircle size={20} />, label: '帮助与支持' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white dark:bg-zinc-800 p-4 rounded-2xl cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors shadow-sm">
                <div className="bg-primary/10 text-primary p-3 rounded-xl">
                  {item.icon}
                </div>
                <p className="flex-1 font-bold">{item.label}</p>
                <ChevronRight size={18} className="text-zinc-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 text-center">
          <button className="text-zinc-400 font-bold text-sm hover:text-red-500 transition-colors">退出登录</button>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 px-8 py-5 flex justify-between items-center z-20 rounded-t-[32px] ios-shadow">
        <button onClick={() => onNavigate('home')} className="flex flex-col items-center text-zinc-400">
          <Home size={24} />
          <span className="text-[10px] font-bold mt-1">探索</span>
        </button>
        <button onClick={() => onNavigate('favorites')} className="flex flex-col items-center text-zinc-400">
          <Heart size={24} />
          <span className="text-[10px] font-medium mt-1">收藏</span>
        </button>
        <button onClick={() => onNavigate('messages')} className="flex flex-col items-center text-zinc-400">
          <MessageSquare size={24} />
          <span className="text-[10px] font-medium mt-1">消息</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center text-primary">
          <User size={24} fill="currentColor" />
          <span className="text-[10px] font-bold mt-1">我的</span>
        </button>
      </nav>
    </div>
  );
};

export default ProfilePage;
