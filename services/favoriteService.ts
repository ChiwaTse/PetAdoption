import { supabase } from './supabaseClient';
import { Pet, DbPet, DbFavorite, dbPetToPet } from '../types';

/**
 * 自定义错误类，用于处理 Supabase 操作错误
 */
export class SupabaseError extends Error {
  constructor(
    message: string,
    public code: string,
    public originalError?: any
  ) {
    super(message);
    this.name = 'SupabaseError';
  }
}

/**
 * 将 Supabase 错误码转换为用户友好的错误消息
 */
function getUserFriendlyMessage(error: any): string {
  const errorMessages: Record<string, string> = {
    'PGRST116': '未找到数据',
    '23505': '该记录已存在',
    '23503': '关联的数据不存在',
    'PGRST301': '权限不足',
  };
  
  return errorMessages[error.code] || '操作失败，请稍后重试';
}

/**
 * 收藏服务接口
 */
export interface FavoriteService {
  getUserFavorites(userId: string): Promise<string[]>;
  addFavorite(userId: string, petId: string): Promise<void>;
  removeFavorite(userId: string, petId: string): Promise<void>;
  getFavoritePets(userId: string): Promise<Pet[]>;
}

/**
 * 收藏服务实现
 */
class FavoriteServiceImpl implements FavoriteService {
  /**
   * 获取用户收藏的宠物 ID 列表
   * @param userId 用户 ID
   * @returns 宠物 ID 列表
   */
  async getUserFavorites(userId: string): Promise<string[]> {
    try {
      console.log(`Fetching favorites for user: ${userId}`);
      
      const { data, error } = await supabase
        .from('favorites')
        .select('pet_id')
        .eq('user_id', userId);

      if (error) {
        console.error('Failed to fetch user favorites:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        console.log(`No favorites found for user: ${userId}`);
        return [];
      }

      const petIds = data.map((fav: { pet_id: string }) => fav.pet_id);
      console.log(`Successfully fetched ${petIds.length} favorites for user: ${userId}`);
      return petIds;
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching user favorites:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 添加收藏，处理唯一约束
   * @param userId 用户 ID
   * @param petId 宠物 ID
   */
  async addFavorite(userId: string, petId: string): Promise<void> {
    try {
      console.log(`Adding favorite for user ${userId}, pet ${petId}`);
      
      const { error } = await supabase
        .from('favorites')
        .insert({
          user_id: userId,
          pet_id: petId
        });

      if (error) {
        // 如果是唯一约束冲突（重复收藏），静默处理
        if (error.code === '23505') {
          console.log(`Favorite already exists for user ${userId}, pet ${petId}`);
          return;
        }
        
        console.error('Failed to add favorite:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      console.log(`Successfully added favorite for user ${userId}, pet ${petId}`);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error adding favorite:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 删除收藏
   * @param userId 用户 ID
   * @param petId 宠物 ID
   */
  async removeFavorite(userId: string, petId: string): Promise<void> {
    try {
      console.log(`Removing favorite for user ${userId}, pet ${petId}`);
      
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('pet_id', petId);

      if (error) {
        console.error('Failed to remove favorite:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      console.log(`Successfully removed favorite for user ${userId}, pet ${petId}`);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error removing favorite:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 通过 JOIN 查询获取用户收藏的完整宠物信息
   * @param userId 用户 ID
   * @returns 收藏的宠物列表
   */
  async getFavoritePets(userId: string): Promise<Pet[]> {
    try {
      console.log(`Fetching favorite pets for user: ${userId}`);
      
      // 使用 JOIN 查询获取完整的宠物信息
      const { data, error } = await supabase
        .from('favorites')
        .select(`
          pet_id,
          pets (
            id,
            name,
            category,
            breed,
            age,
            location,
            distance,
            image_url,
            gender,
            description,
            vaccines,
            neutered,
            personality,
            rescuer_name,
            rescuer_type,
            rescuer_avatar,
            created_at,
            updated_at
          )
        `)
        .eq('user_id', userId);

      if (error) {
        console.error('Failed to fetch favorite pets:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        console.log(`No favorite pets found for user: ${userId}`);
        return [];
      }

      // 转换数据格式
      const pets = data
        .filter((item: any) => item.pets !== null)
        .map((item: any) => dbPetToPet(item.pets as DbPet));

      console.log(`Successfully fetched ${pets.length} favorite pets for user: ${userId}`);
      return pets;
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching favorite pets:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }
}

// 导出单例实例
export const favoriteService: FavoriteService = new FavoriteServiceImpl();
