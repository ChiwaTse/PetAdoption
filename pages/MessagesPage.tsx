
import React from 'react';
import { Message, PageType } from '../types';
import { Home, Heart, Plus, MessageSquare, User, Search, Bell, Loader2 } from 'lucide-react';

interface MessagesPageProps {
  messages: Message[];
  onNavigate: (page: PageType) => void;
  onMarkAsRead?: (messageId: string) => void;
  unreadCount?: number;
  loading?: boolean;
}

const MessagesPage: React.FC<MessagesPageProps> = ({ 
  messages, 
  onNavigate, 
  onMarkAsRead,
  unreadCount = 0,
  loading = false
}) => {
  const handleMessageClick = (msg: Message) => {
    if (!msg.isRead && onMarkAsRead) {
      onMarkAsRead(msg.id);
    }
  };

  return (
    <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-8 pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-black">消息通知</h1>
            {unreadCount > 0 && (
              <p className="text-xs text-zinc-500 mt-1">{unreadCount} 条未读消息</p>
            )}
          </div>
          <button className="text-primary font-bold text-sm">全部已读</button>
        </div>
      </header>

      <main className="p-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={40} className="text-primary animate-spin mb-4" />
            <p className="text-sm font-bold text-zinc-500">加载中...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <MessageSquare size={64} className="mb-4" />
            <p className="text-lg font-bold">没有任何消息</p>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map(msg => (
              <div 
                key={msg.id} 
                onClick={() => handleMessageClick(msg)}
                className="flex items-center gap-4 p-4 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 rounded-[24px] cursor-pointer transition-colors active:scale-95"
              >
                <div className="relative">
                  {msg.avatar ? (
                    <img src={msg.avatar} className="size-14 rounded-full object-cover bg-zinc-100 p-2" />
                  ) : (
                    <div className="size-14 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <Bell size={24} />
                    </div>
                  )}
                  {!msg.isRead && (
                    <div className="absolute top-0 right-0 size-3 bg-red-500 border-2 border-white dark:border-zinc-900 rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <h3 className={`text-base truncate ${!msg.isRead ? 'font-bold' : 'font-medium'}`}>{msg.sender}</h3>
                    <span className="text-[10px] text-zinc-400 font-medium">{msg.time}</span>
                  </div>
                  <p className={`text-sm truncate ${!msg.isRead ? 'text-zinc-700 dark:text-zinc-300' : 'text-zinc-500'}`}>{msg.text}</p>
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
        <button onClick={() => onNavigate('favorites')} className="flex flex-col items-center text-zinc-400">
          <Heart size={24} />
          <span className="text-[10px] font-medium mt-1">收藏</span>
        </button>
        <div className="relative -mt-14 size-16 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/40 border-4 border-background-light dark:border-background-dark active:scale-95 transition-transform">
          <Plus size={32} className="text-zinc-900" />
        </div>
        <button onClick={() => onNavigate('messages')} className="flex flex-col items-center text-primary relative">
          <MessageSquare size={24} fill="currentColor" />
          {unreadCount > 0 && (
            <div className="absolute -top-1 -right-2 size-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </div>
          )}
          <span className="text-[10px] font-bold mt-1">消息</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center text-zinc-400">
          <User size={24} />
          <span className="text-[10px] font-medium mt-1">我的</span>
        </button>
      </nav>
    </div>
  );
};

export default MessagesPage;
