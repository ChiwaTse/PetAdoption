import { useState, useEffect, useCallback } from 'react';
import { Pet, PetCategory } from '../types';
import { petService } from '../services/petService';

/**
 * usePets Hook 返回值类型
 */
interface UsePetsReturn {
  pets: Pet[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * usePets Hook
 * 
 * 用于获取和管理宠物数据的 React Hook
 * 
 * @param category 可选的宠物类别过滤器
 * @returns 宠物列表、加载状态、错误信息和重新获取函数
 * 
 * @example
 * ```tsx
 * // 获取所有宠物
 * const { pets, loading, error, refetch } = usePets();
 * 
 * // 按类别过滤
 * const { pets, loading, error } = usePets('dog');
 * ```
 */
export function usePets(category?: PetCategory): UsePetsReturn {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * 获取宠物数据
   */
  const fetchPets = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let data: Pet[];
      
      if (category && category !== 'all') {
        data = await petService.getPetsByCategory(category);
      } else {
        data = await petService.getAllPets();
      }

      setPets(data);
    } catch (err: any) {
      console.error('Failed to fetch pets:', err);
      setError(err.message || '获取宠物数据失败');
    } finally {
      setLoading(false);
    }
  }, [category]);

  /**
   * 重新获取数据
   */
  const refetch = useCallback(async () => {
    await fetchPets();
  }, [fetchPets]);

  // 当类别改变时重新获取数据
  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  return {
    pets,
    loading,
    error,
    refetch,
  };
}
