import { useState, useEffect, useCallback } from 'react';
import { AdoptionApplication } from '../types';
import { applicationService } from '../services/applicationService';

/**
 * useApplications Hook 返回值类型
 */
interface UseApplicationsReturn {
  applications: AdoptionApplication[];
  loading: boolean;
  error: string | null;
  submitting: boolean;
  submitApplication: (
    petId: string,
    petName: string,
    petImage: string
  ) => Promise<boolean>;
  refetch: () => Promise<void>;
}

/**
 * useApplications Hook
 * 
 * 用于管理领养申请的 React Hook
 * 
 * @param userId 用户 ID
 * @returns 申请列表、提交函数和状态
 * 
 * @example
 * ```tsx
 * const { applications, submitApplication, submitting, loading } = useApplications(userId);
 * 
 * // 提交申请
 * const success = await submitApplication(petId, petName, petImage);
 * if (success) {
 *   console.log('申请提交成功');
 * }
 * ```
 */
export function useApplications(userId: string): UseApplicationsReturn {
  const [applications, setApplications] = useState<AdoptionApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  /**
   * 获取用户申请列表
   */
  const fetchApplications = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await applicationService.getUserApplications(userId);
      setApplications(data);
    } catch (err: any) {
      console.error('Failed to fetch applications:', err);
      setError(err.message || '获取申请列表失败');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  /**
   * 提交领养申请
   * 
   * @param petId 宠物 ID
   * @param petName 宠物名称
   * @param petImage 宠物图片 URL
   * @returns 是否提交成功
   */
  const submitApplication = useCallback(
    async (
      petId: string,
      petName: string,
      petImage: string
    ): Promise<boolean> => {
      if (!userId) {
        setError('用户未登录');
        return false;
      }

      setSubmitting(true);
      setError(null);

      try {
        const newApplication = await applicationService.createApplication(
          userId,
          petId,
          petName,
          petImage
        );

        // 将新申请添加到列表开头（因为是按时间降序）
        setApplications((prev) => [newApplication, ...prev]);

        return true;
      } catch (err: any) {
        console.error('Failed to submit application:', err);
        setError(err.message || '提交申请失败，请重试');
        return false;
      } finally {
        setSubmitting(false);
      }
    },
    [userId]
  );

  /**
   * 重新获取数据
   */
  const refetch = useCallback(async () => {
    await fetchApplications();
  }, [fetchApplications]);

  // 初始加载
  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  return {
    applications,
    loading,
    error,
    submitting,
    submitApplication,
    refetch,
  };
}
