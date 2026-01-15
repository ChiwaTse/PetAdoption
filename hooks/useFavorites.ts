import { useState, useEffect, useCallback } from 'react';
import { Pet } from '../types';
import { favoriteService } from '../services/favoriteService';

/**
 * useFavorites Hook 返回值类型
 */
interface UseFavoritesReturn {
  favorites: string[];
  favoritePets: Pet[];
  loading: boolean;
  error: string | null;
  toggleFavorite: (petId: string) => Promise<void>;
  isFavorite: (petId: string) => boolean;
  refetch: () => Promise<void>;
}

/**
 * useFavorites Hook
 * 
 * 用于管理用户收藏的 React Hook
 * 
 * @param userId 用户 ID
 * @returns 收藏列表、操作函数和状态
 * 
 * @example
 * ```tsx
 * const { favorites, toggleFavorite, isFavorite, loading } = useFavorites(userId);
 * 
 * // 切换收藏状态
 * await toggleFavorite(petId);
 * 
 * // 检查是否已收藏
 * const isLiked = isFavorite(petId);
 * ```
 */
export function useFavorites(userId: string): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritePets, setFavoritePets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * 获取用户收藏列表
   */
  const fetchFavorites = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const favoriteIds = await favoriteService.getUserFavorites(userId);
      setFavorites(favoriteIds);
    } catch (err: any) {
      console.error('Failed to fetch favorites:', err);
      setError(err.message || '获取收藏列表失败');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  /**
   * 获取收藏的完整宠物信息
   */
  const fetchFavoritePets = useCallback(async () => {
    if (!userId) {
      return;
    }

    try {
      const pets = await favoriteService.getFavoritePets(userId);
      setFavoritePets(pets);
    } catch (err: any) {
      console.error('Failed to fetch favorite pets:', err);
    }
  }, [userId]);

  /**
   * 切换收藏状态（添加或删除）
   * 实现乐观更新和错误回滚
   */
  const toggleFavorite = useCallback(
    async (petId: string) => {
      if (!userId) {
        setError('用户未登录');
        return;
      }

      const wasFavorite = favorites.includes(petId);
      
      // 乐观更新 UI
      if (wasFavorite) {
        setFavorites((prev) => prev.filter((id) => id !== petId));
      } else {
        setFavorites((prev) => [...prev, petId]);
      }

      try {
        // 执行实际操作
        if (wasFavorite) {
          await favoriteService.removeFavorite(userId, petId);
        } else {
          await favoriteService.addFavorite(userId, petId);
        }
        
        // 成功后更新完整宠物列表
        await fetchFavoritePets();
      } catch (err: any) {
        console.error('Failed to toggle favorite:', err);
        
        // 回滚 UI 状态
        if (wasFavorite) {
          setFavorites((prev) => [...prev, petId]);
        } else {
          setFavorites((prev) => prev.filter((id) => id !== petId));
        }
        
        setError(err.message || '操作失败，请重试');
        
        // 3秒后清除错误信息
        setTimeout(() => setError(null), 3000);
      }
    },
    [userId, favorites, fetchFavoritePets]
  );

  /**
   * 检查宠物是否已收藏
   */
  const isFavorite = useCallback(
    (petId: string): boolean => {
      return favorites.includes(petId);
    },
    [favorites]
  );

  /**
   * 重新获取数据
   */
  const refetch = useCallback(async () => {
    await fetchFavorites();
    await fetchFavoritePets();
  }, [fetchFavorites, fetchFavoritePets]);

  // 初始加载
  useEffect(() => {
    fetchFavorites();
    fetchFavoritePets();
  }, [fetchFavorites, fetchFavoritePets]);

  return {
    favorites,
    favoritePets,
    loading,
    error,
    toggleFavorite,
    isFavorite,
    refetch,
  };
}
