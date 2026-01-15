import { supabase } from './supabaseClient';
import { AdoptionApplication, DbApplication, dbApplicationToApplication } from '../types';
import { messageService } from './messageService';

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
 * 申请服务接口
 */
export interface ApplicationService {
  createApplication(
    userId: string,
    petId: string,
    petName: string,
    petImage: string
  ): Promise<AdoptionApplication>;
  getUserApplications(userId: string): Promise<AdoptionApplication[]>;
  updateApplicationStatus(
    applicationId: string,
    status: 'Reviewing' | 'Approved' | 'Rejected'
  ): Promise<void>;
}

/**
 * 申请服务实现
 */
class ApplicationServiceImpl implements ApplicationService {
  /**
   * 创建申请并设置状态为 'Reviewing'，同时创建系统通知消息
   * @param userId 用户 ID
   * @param petId 宠物 ID
   * @param petName 宠物名称
   * @param petImage 宠物图片 URL
   * @returns 创建的申请对象
   */
  async createApplication(
    userId: string,
    petId: string,
    petName: string,
    petImage: string
  ): Promise<AdoptionApplication> {
    let createdApplication: DbApplication | null = null;
    
    try {
      console.log(`Creating application for user ${userId}, pet ${petId}`);
      
      // 第一步：创建申请
      const { data, error } = await supabase
        .from('applications')
        .insert({
          user_id: userId,
          pet_id: petId,
          pet_name: petName,
          pet_image: petImage,
          status: 'Reviewing'
        })
        .select()
        .single();

      if (error) {
        console.error('Failed to create application:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        throw new SupabaseError(
          '创建申请失败',
          'NO_DATA_RETURNED'
        );
      }

      createdApplication = data as DbApplication;
      console.log(`Successfully created application with id: ${createdApplication.id}`);

      // 第二步：创建系统通知消息
      try {
        await messageService.createMessage(
          userId,
          'PawPals System',
          `您对 ${petName} 的领养申请已提交，我们会尽快审核。`,
          '🐾'
        );
        console.log(`Successfully created notification message for application ${createdApplication.id}`);
      } catch (messageError) {
        // 如果消息创建失败，回滚申请
        console.error('Failed to create notification message, rolling back application:', messageError);
        
        await supabase
          .from('applications')
          .delete()
          .eq('id', createdApplication.id);
        
        throw new SupabaseError(
          '创建申请通知失败，申请已回滚',
          'MESSAGE_CREATION_FAILED',
          messageError
        );
      }

      return dbApplicationToApplication(createdApplication);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error creating application:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 查询用户申请并按时间降序排序
   * @param userId 用户 ID
   * @returns 用户的申请列表
   */
  async getUserApplications(userId: string): Promise<AdoptionApplication[]> {
    try {
      console.log(`Fetching applications for user: ${userId}`);
      
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Failed to fetch user applications:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        console.log(`No applications found for user: ${userId}`);
        return [];
      }

      console.log(`Successfully fetched ${data.length} applications for user: ${userId}`);
      return data.map((dbApp: DbApplication) => dbApplicationToApplication(dbApp));
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching user applications:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 更新申请状态
   * @param applicationId 申请 ID
   * @param status 新状态
   */
  async updateApplicationStatus(
    applicationId: string,
    status: 'Reviewing' | 'Approved' | 'Rejected'
  ): Promise<void> {
    try {
      console.log(`Updating application ${applicationId} status to: ${status}`);
      
      const { error } = await supabase
        .from('applications')
        .update({ 
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', applicationId);

      if (error) {
        console.error('Failed to update application status:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      console.log(`Successfully updated application ${applicationId} status to: ${status}`);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error updating application status:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }
}

// 导出单例实例
export const applicationService: ApplicationService = new ApplicationServiceImpl();
