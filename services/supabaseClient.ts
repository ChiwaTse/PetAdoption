import { createClient } from '@supabase/supabase-js';

// 获取环境变量 - 支持浏览器（Vite）和 Node.js 环境
function getEnvVar(key: string): string | undefined {
  // 浏览器环境（Vite）
  if (typeof import.meta !== 'undefined' && (import.meta as any).env) {
    return (import.meta as any).env[key];
  }
  // Node.js 环境
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key];
  }
  return undefined;
}

// 从环境变量获取 Supabase 配置
const supabaseUrl = getEnvVar('VITE_SUPABASE_URL');
const supabaseAnonKey = getEnvVar('VITE_SUPABASE_ANON_KEY');

// 验证环境变量是否存在
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    '缺少 Supabase 环境变量。请确保在 .env.local 文件中设置了 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY'
  );
}

// 创建 Supabase 客户端实例
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
