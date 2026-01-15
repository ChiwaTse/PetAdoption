
import React, { useState, useCallback } from 'react';
import { PageType, Pet, AdoptionApplication } from './types';

// Hooks
import { usePets } from './hooks/usePets';
import { useFavorites } from './hooks/useFavorites';
import { useApplications } from './hooks/useApplications';
import { useMessages } from './hooks/useMessages';

// Utils
import { getUserId } from './utils/userIdManager';

// Pages
import WelcomePage from './pages/WelcomePage';
import HomePage from './pages/HomePage';
import PetDetailPage from './pages/PetDetailPage';
import ApplyPage from './pages/ApplyPage';
import ProfilePage from './pages/ProfilePage';
import FavoritesPage from './pages/FavoritesPage';
import ApplicationsPage from './pages/ApplicationsPage';
import MessagesPage from './pages/MessagesPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('welcome');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  
  // 获取用户 ID
  const [userId] = useState(() => getUserId());
  
  // 使用 Hooks 管理数据
  const { pets, loading: petsLoading, error: petsError } = usePets();
  const { 
    favorites, 
    toggleFavorite, 
    loading: favoritesLoading 
  } = useFavorites(userId);
  const { 
    applications, 
    submitApplication, 
    submitting,
    loading: applicationsLoading 
  } = useApplications(userId);
  const { 
    messages, 
    markAsRead,
    unreadCount,
    loading: messagesLoading 
  } = useMessages(userId);

  const navigateTo = useCallback((page: PageType, pet?: Pet) => {
    if (pet) setSelectedPet(pet);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const handleToggleFavorite = useCallback(async (id: string) => {
    await toggleFavorite(id);
  }, [toggleFavorite]);

  const handleAddApplication = useCallback(async (app: AdoptionApplication) => {
    // 提交申请（会自动创建系统通知消息）
    const success = await submitApplication(
      app.petId,
      app.petName,
      app.petImage
    );
    
    if (success) {
      navigateTo('home');
    }
  }, [submitApplication, navigateTo]);

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onStart={() => navigateTo('home')} />;
      case 'home':
        return (
          <HomePage 
            onPetSelect={(pet) => navigateTo('detail', pet)} 
            onNavigate={navigateTo}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            loading={petsLoading}
            error={petsError}
          />
        );
      case 'detail':
        return selectedPet ? (
          <PetDetailPage 
            pet={selectedPet} 
            onBack={() => navigateTo('home')} 
            onApply={() => navigateTo('apply')}
            isFavorite={favorites.includes(selectedPet.id)}
            onToggleFavorite={() => handleToggleFavorite(selectedPet.id)}
          />
        ) : null;
      case 'apply':
        return (
          <ApplyPage 
            pet={selectedPet}
            onBack={() => navigateTo('detail')} 
            onComplete={(app) => {
              if (app) handleAddApplication(app);
            }}
            submitting={submitting}
          />
        );
      case 'profile':
        return <ProfilePage onBack={() => navigateTo('home')} onNavigate={navigateTo} />;
      case 'favorites':
        return (
          <FavoritesPage 
            favorites={favorites} 
            onPetSelect={(pet) => navigateTo('detail', pet)} 
            onToggleFavorite={handleToggleFavorite}
            onNavigate={navigateTo}
            loading={favoritesLoading}
          />
        );
      case 'applications':
        return (
          <ApplicationsPage 
            applications={applications} 
            onBack={() => navigateTo('profile')}
            loading={applicationsLoading}
          />
        );
      case 'messages':
        return (
          <MessagesPage 
            messages={messages} 
            onNavigate={navigateTo}
            onMarkAsRead={markAsRead}
            unreadCount={unreadCount}
            loading={messagesLoading}
          />
        );
      default:
        return (
          <HomePage 
            onPetSelect={(pet) => navigateTo('detail', pet)} 
            onNavigate={navigateTo} 
            favorites={favorites} 
            onToggleFavorite={handleToggleFavorite}
            loading={petsLoading}
            error={petsError}
          />
        );
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-background-light dark:bg-background-dark shadow-xl">
      {renderPage()}
    </div>
  );
};

export default App;
