/**
 * 用户 ID 管理工具
 * 
 * 当前实现使用 localStorage 存储临时用户 ID（浏览器环境）。
 * 在 Node.js 环境中使用内存存储。
 * 未来可以扩展为使用 Supabase Auth 进行真实的用户认证。
 */

const USER_ID_KEY = 'pawpals_user_id';

// Node.js 环境的内存存储
let nodeUserId: string | null = null;

/**
 * 检查是否在浏览器环境
 */
function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

/**
 * 获取存储的用户 ID
 */
function getStoredUserId(): string | null {
  if (isBrowser()) {
    return localStorage.getItem(USER_ID_KEY);
  } else {
    return nodeUserId;
  }
}

/**
 * 设置存储的用户 ID
 */
function setStoredUserId(userId: string): void {
  if (isBrowser()) {
    localStorage.setItem(USER_ID_KEY, userId);
  } else {
    nodeUserId = userId;
  }
}

/**
 * 清除存储的用户 ID
 */
function removeStoredUserId(): void {
  if (isBrowser()) {
    localStorage.removeItem(USER_ID_KEY);
  } else {
    nodeUserId = null;
  }
}

/**
 * 获取当前用户 ID
 * 如果不存在，则生成一个新的唯一 ID 并存储
 * 
 * @returns 用户 ID（UUID 格式）
 * 
 * @example
 * ```typescript
 * const userId = getUserId();
 * console.log(userId); // "550e8400-e29b-41d4-a716-446655440000"
 * ```
 * 
 * @remarks
 * 当前使用 crypto.randomUUID() 生成 UUID v4 格式的 ID。
 * 未来可以替换为 Supabase Auth 的用户 ID：
 * ```typescript
 * const { data: { user } } = await supabase.auth.getUser();
 * return user?.id || generateTemporaryId();
 * ```
 */
export function getUserId(): string {
  // 尝试获取现有的用户 ID
  let userId = getStoredUserId();
  
  // 如果不存在，生成新的 UUID 并存储
  if (!userId) {
    userId = crypto.randomUUID();
    setStoredUserId(userId);
    console.log(`Generated new user ID: ${userId}`);
  } else {
    console.log(`Retrieved existing user ID: ${userId}`);
  }
  
  return userId;
}

/**
 * 清除当前用户 ID（用于测试或登出场景）
 * 
 * @example
 * ```typescript
 * clearUserId();
 * const newUserId = getUserId(); // 将生成新的 ID
 * ```
 */
export function clearUserId(): void {
  removeStoredUserId();
  console.log('User ID cleared');
}

/**
 * 设置用户 ID（用于测试或从外部系统导入用户）
 * 
 * @param userId 要设置的用户 ID
 * 
 * @example
 * ```typescript
 * setUserId('custom-user-id-123');
 * ```
 */
export function setUserId(userId: string): void {
  setStoredUserId(userId);
  console.log(`User ID set to: ${userId}`);
}

/**
 * 检查是否存在用户 ID
 * 
 * @returns 如果存在用户 ID 返回 true，否则返回 false
 * 
 * @example
 * ```typescript
 * if (hasUserId()) {
 *   console.log('User is identified');
 * } else {
 *   console.log('New user');
 * }
 * ```
 */
export function hasUserId(): boolean {
  return getStoredUserId() !== null;
}
