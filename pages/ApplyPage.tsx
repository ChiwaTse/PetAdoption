
import React, { useState } from 'react';
import { Pet, AdoptionApplication } from '../types';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  Camera, 
  Users, 
  Clock, 
  ShieldCheck, 
  PartyPopper,
  Info
} from 'lucide-react';

interface ApplyPageProps {
  pet: Pet | null;
  onBack: () => void;
  onComplete: (app?: AdoptionApplication) => void;
  submitting?: boolean;
}

type ApplicationData = {
  name: string;
  phone: string;
  housing: string;
  experience: string;
  familyMembers: string;
  hasAllergies: boolean;
  hasOtherPets: boolean;
  careTime: string;
  fenceStatus: string;
  reason: string;
};

const ApplyPage: React.FC<ApplyPageProps> = ({ pet, onBack, onComplete, submitting = false }) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<ApplicationData>({
    name: '',
    phone: '',
    housing: '',
    experience: 'new',
    familyMembers: '',
    hasAllergies: false,
    hasOtherPets: false,
    careTime: '',
    fenceStatus: '',
    reason: '',
  });

  const totalSteps = 3;

  const handleInputChange = (field: keyof ApplicationData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
    else setIsSubmitted(true);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
    else onBack();
  };

  const handleFinalFinish = () => {
    if (pet) {
      const newApp: AdoptionApplication = {
        id: `app-${Date.now()}`,
        petId: pet.id,
        petName: pet.name,
        petImage: pet.imageUrl,
        date: new Date().toLocaleDateString(),
        status: 'Reviewing'
      };
      onComplete(newApp);
    } else {
      onComplete();
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-background-dark animate-in fade-in zoom-in duration-500">
        <div className="size-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-8">
          <PartyPopper size={48} />
        </div>
        <h1 className="text-3xl font-black mb-4">申请已提交！</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-10 leading-relaxed px-4">
          我们已收到您的领养申请。救助站的工作人员将在 2-3 个工作日内通过电话或邮件与您联系进行初审。
        </p>
        <div className="w-full space-y-4">
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl flex items-start gap-3 text-left border border-zinc-100 dark:border-zinc-700">
            <Info size={18} className="text-primary mt-0.5 shrink-0" />
            <p className="text-xs text-zinc-600 dark:text-zinc-400">温馨提示：在此期间请保持通讯畅通，您可以提前准备好居住环境的照片以供审核。</p>
          </div>
          <button 
            onClick={handleFinalFinish}
            className="w-full bg-primary text-zinc-900 font-black py-5 rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-transform"
          >
            返回主页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center p-6 justify-between max-w-md mx-auto">
          <button 
            onClick={prevStep}
            className="flex size-11 items-center justify-center rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-lg font-bold flex-1 text-center pr-11">领养申请</h2>
        </div>
      </header>

      <main className="flex-1 p-6 pb-40 overflow-y-auto">
        <div className="mb-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">STEP {step} OF {totalSteps}</p>
              <h1 className="text-3xl font-black mt-1">
                {step === 1 ? '基础资料' : step === 2 ? '家庭背景' : '养宠环境'}
              </h1>
            </div>
            <p className="text-sm font-bold text-zinc-400">{Math.round((step/totalSteps)*100)}%</p>
          </div>
          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out" 
              style={{ width: `${(step/totalSteps)*100}%` }}
            ></div>
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">申请人姓名</label>
              <input 
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 h-16 px-5 text-base focus:ring-2 focus:ring-primary transition-all outline-none" 
                placeholder="怎么称呼您？" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">联系电话</label>
              <input 
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 h-16 px-5 text-base focus:ring-2 focus:ring-primary outline-none" 
                placeholder="以便救助站联系您" 
                type="tel"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">居住类型</label>
              <div className="grid grid-cols-2 gap-3">
                {['公寓', '别墅', '自建房', '其他'].map(type => (
                  <button
                    key={type}
                    onClick={() => handleInputChange('housing', type)}
                    className={`h-14 rounded-2xl border font-bold transition-all ${
                      formData.housing === type 
                      ? 'bg-primary/10 border-primary text-primary' 
                      : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">养宠经验</label>
              <div 
                onClick={() => handleInputChange('experience', 'new')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${
                  formData.experience === 'new' ? 'border-primary bg-primary/5' : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                }`}
              >
                <div className={`size-10 rounded-xl flex items-center justify-center ${formData.experience === 'new' ? 'bg-primary text-zinc-900' : 'bg-zinc-100 dark:bg-zinc-800'}`}>
                  <PartyPopper size={20} />
                </div>
                <div>
                  <p className="font-bold">新手上路</p>
                  <p className="text-xs opacity-50">这是我人生中第一次领养宠物</p>
                </div>
              </div>
              <div 
                onClick={() => handleInputChange('experience', 'pro')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${
                  formData.experience === 'pro' ? 'border-primary bg-primary/5' : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                }`}
              >
                <div className={`size-10 rounded-xl flex items-center justify-center ${formData.experience === 'pro' ? 'bg-primary text-zinc-900' : 'bg-zinc-100 dark:bg-zinc-800'}`}>
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="font-bold">资深铲屎官</p>
                  <p className="text-xs opacity-50">我有过多年养宠和照看经验</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">家庭成员人数</label>
              <div className="flex items-center gap-3">
                <Users className="text-zinc-400" size={20} />
                <input 
                  value={formData.familyMembers}
                  onChange={(e) => handleInputChange('familyMembers', e.target.value)}
                  className="flex-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 h-16 px-5 outline-none focus:ring-2 focus:ring-primary" 
                  placeholder="例如：3人" 
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">家庭过敏史</p>
                  <p className="text-xs opacity-50">是否有成员对宠物体毛过敏？</p>
                </div>
                <button 
                  onClick={() => handleInputChange('hasAllergies', !formData.hasAllergies)}
                  className={`w-14 h-8 rounded-full transition-colors relative ${formData.hasAllergies ? 'bg-primary' : 'bg-zinc-200 dark:bg-zinc-700'}`}
                >
                  <div className={`absolute top-1 size-6 bg-white rounded-full transition-all ${formData.hasAllergies ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>
              <div className="h-px bg-zinc-100 dark:bg-zinc-800"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">现有宠物</p>
                  <p className="text-xs opacity-50">家里是否已经有其他毛孩子？</p>
                </div>
                <button 
                  onClick={() => handleInputChange('hasOtherPets', !formData.hasOtherPets)}
                  className={`w-14 h-8 rounded-full transition-colors relative ${formData.hasOtherPets ? 'bg-primary' : 'bg-zinc-200 dark:bg-zinc-700'}`}
                >
                  <div className={`absolute top-1 size-6 bg-white rounded-full transition-all ${formData.hasOtherPets ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">为什么想领养？</label>
              <textarea 
                value={formData.reason}
                onChange={(e) => handleInputChange('reason', e.target.value)}
                rows={4}
                className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 outline-none focus:ring-2 focus:ring-primary resize-none" 
                placeholder="分享一下您的领养初衷..."
              ></textarea>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">每日陪伴时长</label>
              <div className="flex items-center gap-3">
                <Clock className="text-zinc-400" size={20} />
                <select 
                  value={formData.careTime}
                  onChange={(e) => handleInputChange('careTime', e.target.value)}
                  className="flex-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 h-16 px-5 outline-none appearance-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">请选择预计陪伴时间</option>
                  <option value="1">2小时以下</option>
                  <option value="2">2-5小时</option>
                  <option value="3">5-8小时</option>
                  <option value="4">8小时以上（有人全天在家）</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">居家安全环境</label>
              <div className="grid grid-cols-1 gap-3">
                {['已安装防盗网/封闭阳台', '花园有稳固围栏', '正在计划加装', '暂无特定防护'].map(opt => (
                  <button
                    key={opt}
                    onClick={() => handleInputChange('fenceStatus', opt)}
                    className={`flex items-center justify-between p-4 rounded-2xl border font-bold transition-all ${
                      formData.fenceStatus === opt 
                      ? 'bg-primary/10 border-primary text-primary' 
                      : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500'
                    }`}
                  >
                    <span>{opt}</span>
                    {formData.fenceStatus === opt && <CheckCircle size={20} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold ml-1 text-zinc-600 dark:text-zinc-400">环境照片上传（可选）</label>
              <div className="grid grid-cols-3 gap-3">
                <button className="aspect-square rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-primary hover:border-primary transition-colors">
                  <Camera size={24} />
                  <span className="text-[10px] font-bold">室内</span>
                </button>
                <button className="aspect-square rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-primary hover:border-primary transition-colors">
                  <Camera size={24} />
                  <span className="text-[10px] font-bold">阳台</span>
                </button>
                <div className="aspect-square rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700">
                  <Plus size={24} className="text-zinc-300" />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-t border-zinc-100 dark:border-zinc-800 p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
          <div className="max-w-md mx-auto flex gap-4">
            {step > 1 && (
              <button 
                onClick={prevStep}
                className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center transition-transform active:scale-95"
              >
                <ArrowLeft size={24} />
              </button>
            )}
            <button 
              onClick={nextStep}
              disabled={submitting || (step === 1 && (!formData.name || !formData.phone))}
              className="flex-1 bg-primary disabled:opacity-50 disabled:active:scale-100 text-zinc-900 font-black h-16 rounded-2xl transition-all active:scale-[0.98] shadow-xl shadow-primary/20 flex items-center justify-center gap-2 text-lg"
            >
              <span>{submitting ? '提交中...' : step === totalSteps ? '提交申请' : '继续'}</span>
              {step === totalSteps ? <CheckCircle size={24} /> : <ArrowRight size={24} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Plus = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default ApplyPage;
