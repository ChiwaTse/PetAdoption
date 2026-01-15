
import React from 'react';

interface WelcomePageProps {
  onStart: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onStart }) => {
  return (
    <div className="relative flex min-h-screen flex-col bg-white dark:bg-background-dark overflow-x-hidden">
      <div className="relative flex-shrink-0 w-full pt-6 px-4">
        <div 
          className="w-full h-[450px] bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-3xl relative" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuANmt63uD2TpkIDtLogaMfD5eYRtley7lGljegkB-ACI4p98HqAFnHxcrYmNmM2I7GfcdSwG3k34iqiwF3wcBJ0BSTKIFN-NesmbXtwkVV7TUTC4ZgPPlEyzYyqWwJZO7Pm-088LGvRDTUgthuaNg_UZ0whlnmkoPlynm34xduyAbW-EeOe8DiuSf2EdVepwyKnPhODGu3nbTzjmrib4v09l4vxepzEe7GZ4rCcclCYOG9aEXwI1jWxM1myV7XDPNeq-ocpbtv-otoM")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        </div>
      </div>
      
      <div className="flex flex-col flex-grow px-8 pt-10 pb-12">
        <h1 className="text-[#111813] dark:text-white tracking-tight text-[36px] font-black leading-tight text-center pb-4 font-display">
          寻找你最好的朋友
        </h1>
        <p className="text-[#4b5563] dark:text-gray-300 text-lg font-normal leading-relaxed text-center px-2">
          成千上万的宠物正在寻找新家。今天就开始你的旅程吧。
        </p>
        
        <div className="flex w-full flex-row items-center justify-center gap-2 py-10">
          <div className="h-2 w-8 rounded-full bg-primary"></div>
          <div className="h-2 w-2 rounded-full bg-primary/20 dark:bg-primary/10"></div>
          <div className="h-2 w-2 rounded-full bg-primary/20 dark:bg-primary/10"></div>
        </div>
        
        <div className="mt-auto flex flex-col gap-4 w-full">
          <button 
            onClick={onStart}
            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl h-16 px-5 bg-primary text-[#111813] text-xl font-bold ios-shadow active:scale-[0.98] transition-transform"
          >
            <span>立即开始</span>
          </button>
          
          <div className="flex justify-center items-center py-2">
            <p className="text-[#4b5563] dark:text-gray-400 text-sm font-medium">
              已有账号？
              <button className="text-primary font-bold hover:underline ml-1">登录</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
