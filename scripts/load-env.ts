/**
 * 环境变量加载器
 * 必须在导入任何服务之前运行
 */

import { config } from 'dotenv';
import { resolve } from 'path';

// 加载 .env.local 文件
const result = config({ path: resolve(process.cwd(), '.env.local') });

if (result.error) {
  console.error('❌ 无法加载 .env.local 文件:', result.error);
  process.exit(1);
}

// 验证必需的环境变量
const requiredVars = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'];
const missingVars = requiredVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.error('❌ 缺少必需的环境变量:', missingVars.join(', '));
  console.error('请确保在 .env.local 文件中设置了这些变量');
  process.exit(1);
}

console.log('✅ 环境变量加载成功');
