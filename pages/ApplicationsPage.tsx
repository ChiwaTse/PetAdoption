
import React from 'react';
import { AdoptionApplication } from '../types';
import { ArrowLeft, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface ApplicationsPageProps {
  applications: AdoptionApplication[];
  onBack: () => void;
  loading?: boolean;
}

const ApplicationsPage: React.FC<ApplicationsPageProps> = ({ applications, onBack, loading = false }) => {
  const getStatusColor = (status: AdoptionApplication['status']) => {
    switch (status) {
      case 'Reviewing': return 'text-orange-500 bg-orange-50 dark:bg-orange-500/10';
      case 'Approved': return 'text-green-500 bg-green-50 dark:bg-green-500/10';
      case 'Rejected': return 'text-red-500 bg-red-50 dark:bg-red-500/10';
    }
  };

  const getStatusIcon = (status: AdoptionApplication['status']) => {
    switch (status) {
      case 'Reviewing': return <Clock size={16} />;
      case 'Approved': return <CheckCircle size={16} />;
      case 'Rejected': return <XCircle size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-8 pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-zinc-500"><ArrowLeft size={24} /></button>
          <h1 className="text-2xl font-black">领养记录</h1>
        </div>
      </header>

      <main className="p-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={40} className="text-primary animate-spin mb-4" />
            <p className="text-sm font-bold text-zinc-500">加载中...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <Clock size={64} className="mb-4" />
            <p className="text-lg font-bold">暂无领养申请记录</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map(app => (
              <div key={app.id} className="bg-white dark:bg-zinc-800 p-4 rounded-[24px] border border-zinc-100 dark:border-zinc-700 shadow-sm flex items-center gap-4">
                <img src={app.petImage} className="size-16 rounded-2xl object-cover" alt={app.petName} />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg">{app.petName}</h3>
                    <div className={`px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 ${getStatusColor(app.status)}`}>
                      {getStatusIcon(app.status)}
                      {app.status === 'Reviewing' ? '审核中' : app.status === 'Approved' ? '已批准' : '已拒绝'}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400">申请时间：{app.date}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ApplicationsPage;
