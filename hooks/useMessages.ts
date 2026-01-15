import { useState, useEffect, useCallback } from 'react';
import { Message } from '../types';
import { messageService } from '../services/messageService';

/**
 * useMessages Hook 返回值类型
 */
interface UseMessagesReturn {
  messages: Message[];
  loading: boolean;
  error: string | null;
  unreadCount: number;
  markAsRead: (messageId: string) => Promise<void>;
  refetch: () => Promise<void>;
}

/**
 * useMessages Hook
 * 
 * 用于管理用户消息的 React Hook
 * 
 * @param userId 用户 ID
 * @returns 消息列表、操作函数和状态
 * 
 * @example
 * ```tsx
 * const { messages, unreadCount, markAsRead, loading } = useMessages(userId);
 * 
 * // 标记消息为已读
 * await markAsRead(messageId);
 * 
 * // 显示未读数量
 * console.log(`未读消息: ${unreadCount}`);
 * ```
 */
export function useMessages(userId: string): UseMessagesReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  /**
   * 获取用户消息列表
   */
  const fetchMessages = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await messageService.getUserMessages(userId);
      setMessages(data);
    } catch (err: any) {
      console.error('Failed to fetch messages:', err);
      setError(err.message || '获取消息列表失败');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  /**
   * 获取未读消息数量
   */
  const fetchUnreadCount = useCallback(async () => {
    if (!userId) {
      return;
    }

    try {
      const count = await messageService.getUnreadCount(userId);
      setUnreadCount(count);
    } catch (err: any) {
      console.error('Failed to fetch unread count:', err);
    }
  }, [userId]);

  /**
   * 标记消息为已读
   * 
   * @param messageId 消息 ID
   */
  const markAsRead = useCallback(
    async (messageId: string) => {
      try {
        await messageService.markAsRead(messageId);

        // 更新本地状态
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === messageId ? { ...msg, isRead: true } : msg
          )
        );

        // 更新未读数量
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch (err: any) {
        console.error('Failed to mark message as read:', err);
        setError(err.message || '标记已读失败');
        
        // 3秒后清除错误信息
        setTimeout(() => setError(null), 3000);
      }
    },
    []
  );

  /**
   * 重新获取数据
   */
  const refetch = useCallback(async () => {
    await fetchMessages();
    await fetchUnreadCount();
  }, [fetchMessages, fetchUnreadCount]);

  // 初始加载
  useEffect(() => {
    fetchMessages();
    fetchUnreadCount();
  }, [fetchMessages, fetchUnreadCount]);

  return {
    messages,
    loading,
    error,
    unreadCount,
    markAsRead,
    refetch,
  };
}
