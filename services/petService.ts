import { supabase } from './supabaseClient';
import { Pet, PetCategory, DbPet, dbPetToPet, petToDbPet } from '../types';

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
 * 宠物服务接口
 */
export interface PetService {
  getAllPets(): Promise<Pet[]>;
  getPetsByCategory(category: PetCategory): Promise<Pet[]>;
  getPetById(id: string): Promise<Pet | null>;
  seedPets(pets: Pet[]): Promise<void>;
}

/**
 * 宠物服务实现
 */
class PetServiceImpl implements PetService {
  /**
   * 获取所有宠物，按创建时间降序排序
   * @returns 宠物列表
   */
  async getAllPets(): Promise<Pet[]> {
    try {
      console.log('Fetching all pets from database...');
      
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Failed to fetch pets:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        console.log('No pets found in database');
        return [];
      }

      console.log(`Successfully fetched ${data.length} pets`);
      return data.map((dbPet: DbPet) => dbPetToPet(dbPet));
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching pets:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 按类别获取宠物，按创建时间降序排序
   * @param category 宠物类别
   * @returns 指定类别的宠物列表
   */
  async getPetsByCategory(category: PetCategory): Promise<Pet[]> {
    try {
      // 如果类别是 'all'，返回所有宠物
      if (category === 'all') {
        return this.getAllPets();
      }

      console.log(`Fetching pets with category: ${category}`);
      
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('category', category)
        .order('created_at', { ascending: false });

      if (error) {
        console.error(`Failed to fetch pets by category ${category}:`, error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        console.log(`No pets found for category: ${category}`);
        return [];
      }

      console.log(`Successfully fetched ${data.length} pets for category: ${category}`);
      return data.map((dbPet: DbPet) => dbPetToPet(dbPet));
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching pets by category:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 按 ID 获取单个宠物
   * @param id 宠物 ID
   * @returns 宠物对象，如果未找到则返回 null
   */
  async getPetById(id: string): Promise<Pet | null> {
    try {
      console.log(`Fetching pet with id: ${id}`);
      
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        // 如果是未找到记录的错误，返回 null 而不是抛出异常
        if (error.code === 'PGRST116') {
          console.log(`Pet not found with id: ${id}`);
          return null;
        }
        
        console.error(`Failed to fetch pet with id ${id}:`, error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        console.log(`Pet not found with id: ${id}`);
        return null;
      }

      console.log(`Successfully fetched pet: ${data.name}`);
      return dbPetToPet(data as DbPet);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching pet by id:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 批量插入宠物数据（用于数据迁移）
   * @param pets 要插入的宠物列表
   */
  async seedPets(pets: Pet[]): Promise<void> {
    try {
      console.log(`Starting to seed ${pets.length} pets...`);
      
      // 转换为数据库格式
      const dbPets = pets.map(pet => petToDbPet(pet));
      
      const { error } = await supabase
        .from('pets')
        .insert(dbPets);

      if (error) {
        console.error('Failed to seed pets:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      console.log(`Successfully seeded ${pets.length} pets`);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error seeding pets:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }
}

// 导出单例实例
export const petService: PetService = new PetServiceImpl();
