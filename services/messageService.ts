import { supabase } from './supabaseClient';
import { Message, DbMessage, dbMessageToMessage } from '../types';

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
 * 消息服务接口
 */
export interface MessageService {
  getUserMessages(userId: string): Promise<Message[]>;
  createMessage(
    userId: string,
    sender: string,
    text: string,
    avatar?: string
  ): Promise<Message>;
  markAsRead(messageId: string): Promise<void>;
  getUnreadCount(userId: string): Promise<number>;
}

/**
 * 消息服务实现
 */
class MessageServiceImpl implements MessageService {
  /**
   * 查询用户消息并按时间降序排序
   * @param userId 用户 ID
   * @returns 消息列表
   */
  async getUserMessages(userId: string): Promise<Message[]> {
    try {
      console.log(`Fetching messages for user: ${userId}`);
      
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Failed to fetch user messages:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        console.log(`No messages found for user: ${userId}`);
        return [];
      }

      console.log(`Successfully fetched ${data.length} messages for user: ${userId}`);
      return data.map((dbMsg: DbMessage) => dbMessageToMessage(dbMsg));
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching user messages:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 创建消息
   * @param userId 用户 ID
   * @param sender 发送者名称
   * @param text 消息内容
   * @param avatar 发送者头像 URL（可选）
   * @returns 创建的消息对象
   */
  async createMessage(
    userId: string,
    sender: string,
    text: string,
    avatar?: string
  ): Promise<Message> {
    try {
      console.log(`Creating message for user ${userId} from ${sender}`);
      
      const { data, error } = await supabase
        .from('messages')
        .insert({
          user_id: userId,
          sender,
          text,
          is_read: false,
          avatar: avatar || null
        })
        .select()
        .single();

      if (error) {
        console.error('Failed to create message:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      if (!data) {
        throw new SupabaseError(
          '创建消息失败',
          'NO_DATA_RETURNED'
        );
      }

      console.log(`Successfully created message with id: ${data.id}`);
      return dbMessageToMessage(data as DbMessage);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error creating message:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 标记消息为已读
   * @param messageId 消息 ID
   */
  async markAsRead(messageId: string): Promise<void> {
    try {
      console.log(`Marking message ${messageId} as read`);
      
      const { error } = await supabase
        .from('messages')
        .update({ is_read: true })
        .eq('id', messageId);

      if (error) {
        console.error('Failed to mark message as read:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      console.log(`Successfully marked message ${messageId} as read`);
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error marking message as read:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }

  /**
   * 获取未读消息数量
   * @param userId 用户 ID
   * @returns 未读消息数量
   */
  async getUnreadCount(userId: string): Promise<number> {
    try {
      console.log(`Fetching unread count for user: ${userId}`);
      
      const { data, error, count } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('is_read', false);

      if (error) {
        console.error('Failed to fetch unread count:', error);
        throw new SupabaseError(
          getUserFriendlyMessage(error),
          error.code || 'UNKNOWN_ERROR',
          error
        );
      }

      const unreadCount = count || 0;
      console.log(`User ${userId} has ${unreadCount} unread messages`);
      return unreadCount;
    } catch (error) {
      if (error instanceof SupabaseError) {
        throw error;
      }
      
      console.error('Unexpected error fetching unread count:', error);
      throw new SupabaseError(
        '发生未知错误，请稍后重试',
        'UNEXPECTED_ERROR',
        error
      );
    }
  }
}

// 导出单例实例
export const messageService: MessageService = new MessageServiceImpl();
