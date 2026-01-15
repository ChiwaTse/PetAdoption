# 设计文档

## 概述

本设计文档描述了如何将 Supabase 集成到 PawPals 宠物领养平台中，作为后端数据库和服务提供商。集成将替换当前的本地状态管理，提供持久化存储、实时数据同步和可扩展的后端架构。

核心目标：
- 建立规范化的 PostgreSQL 数据库模式
- 实现类型安全的数据访问层
- 保持现有 UI 组件的接口不变
- 提供优雅的错误处理和加载状态管理

## 架构

### 整体架构

```
┌─────────────────────────────────────────┐
│         React 前端应用                    │
│  ┌─────────────────────────────────┐    │
│  │      UI 组件层                    │    │
│  │  (Pages, Components)            │    │
│  └──────────────┬──────────────────┘    │
│                 │                        │
│  ┌──────────────▼──────────────────┐    │
│  │      服务层 (Services)           │    │
│  │  - supabaseService.ts           │    │
│  │  - petService.ts                │    │
│  │  - favoriteService.ts           │    │
│  │  - applicationService.ts        │    │
│  │  - messageService.ts            │    │
│  └──────────────┬──────────────────┘    │
│                 │                        │
│  ┌──────────────▼──────────────────┐    │
│  │   Supabase 客户端                │    │
│  │   (@supabase/supabase-js)       │    │
│  └──────────────┬──────────────────┘    │
└─────────────────┼───────────────────────┘
                  │
                  │ HTTPS/WebSocket
                  │
┌─────────────────▼───────────────────────┐
│         Supabase 后端                    │
│  ┌─────────────────────────────────┐    │
│  │    PostgreSQL 数据库             │    │
│  │  - pets                         │    │
│  │  - favorites                    │    │
│  │  - applications                 │    │
│  │  - messages                     │    │
│  └─────────────────────────────────┘    │
│  ┌─────────────────────────────────┐    │
│  │    Supabase Auth (可选)          │    │
│  └─────────────────────────────────┘    │
│  ┌─────────────────────────────────┐    │
│  │    Realtime (可选)               │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

### 分层职责

**UI 组件层**
- 负责渲染和用户交互
- 调用服务层 API
- 管理本地 UI 状态（加载、错误）
- 不直接访问 Supabase 客户端

**服务层**
- 封装所有数据库操作
- 提供类型安全的 API
- 处理数据转换（数据库格式 ↔ 应用格式）
- 统一错误处理
- 实现业务逻辑

**Supabase 客户端层**
- 管理与 Supabase 的连接
- 提供底层数据库操作接口
- 处理认证（如需要）

## 组件和接口

### 1. Supabase 客户端初始化

**文件：** `services/supabaseClient.ts`

```typescript
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Database } from '../types/database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase: SupabaseClient<Database> = createClient(
  supabaseUrl,
  supabaseAnonKey
);
```

### 2. 服务接口定义

**文件：** `services/petService.ts`

```typescript
export interface PetService {
  // 获取所有宠物
  getAllPets(): Promise<Pet[]>;
  
  // 按类别获取宠物
  getPetsByCategory(category: PetCategory): Promise<Pet[]>;
  
  // 按 ID 获取单个宠物
  getPetById(id: string): Promise<Pet | null>;
  
  // 插入示例数据（迁移用）
  seedPets(pets: Pet[]): Promise<void>;
}
```

**文件：** `services/favoriteService.ts`

```typescript
export interface FavoriteService {
  // 获取用户收藏的宠物 ID 列表
  getUserFavorites(userId: string): Promise<string[]>;
  
  // 添加收藏
  addFavorite(userId: string, petId: string): Promise<void>;
  
  // 移除收藏
  removeFavorite(userId: string, petId: string): Promise<void>;
  
  // 获取收藏的完整宠物信息
  getFavoritePets(userId: string): Promise<Pet[]>;
}
```

**文件：** `services/applicationService.ts`

```typescript
export interface ApplicationService {
  // 创建申请
  createApplication(
    userId: string,
    petId: string,
    petName: string,
    petImage: string
  ): Promise<AdoptionApplication>;
  
  // 获取用户的所有申请
  getUserApplications(userId: string): Promise<AdoptionApplication[]>;
  
  // 更新申请状态
  updateApplicationStatus(
    applicationId: string,
    status: 'Reviewing' | 'Approved' | 'Rejected'
  ): Promise<void>;
}
```

**文件：** `services/messageService.ts`

```typescript
export interface MessageService {
  // 获取用户消息
  getUserMessages(userId: string): Promise<Message[]>;
  
  // 创建消息
  createMessage(
    userId: string,
    sender: string,
    text: string,
    avatar?: string
  ): Promise<Message>;
  
  // 标记消息为已读
  markAsRead(messageId: string): Promise<void>;
  
  // 获取未读消息数量
  getUnreadCount(userId: string): Promise<number>;
}
```

### 3. React Hooks 封装

**文件：** `hooks/usePets.ts`

```typescript
export function usePets(category?: PetCategory) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 加载宠物数据
  }, [category]);

  return { pets, loading, error, refetch };
}
```

**文件：** `hooks/useFavorites.ts`

```typescript
export function useFavorites(userId: string) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const toggleFavorite = async (petId: string) => {
    // 切换收藏状态
  };

  return { favorites, loading, toggleFavorite };
}
```

## 数据模型

### 数据库模式

#### pets 表

```sql
CREATE TABLE pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('dog', 'cat', 'rabbit', 'other')),
  breed TEXT NOT NULL,
  age TEXT NOT NULL,
  location TEXT NOT NULL,
  distance TEXT NOT NULL,
  image_url TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  description TEXT NOT NULL,
  vaccines BOOLEAN NOT NULL DEFAULT false,
  neutered BOOLEAN NOT NULL DEFAULT false,
  personality TEXT NOT NULL,
  rescuer_name TEXT NOT NULL,
  rescuer_type TEXT NOT NULL,
  rescuer_avatar TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_pets_category ON pets(category);
CREATE INDEX idx_pets_created_at ON pets(created_at DESC);
```

#### favorites 表

```sql
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  pet_id UUID NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, pet_id)
);

CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_pet_id ON favorites(pet_id);
```

#### applications 表

```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  pet_id UUID NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
  pet_name TEXT NOT NULL,
  pet_image TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Reviewing', 'Approved', 'Rejected')) DEFAULT 'Reviewing',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_applications_user_id ON applications(user_id);
CREATE INDEX idx_applications_created_at ON applications(created_at DESC);
```

#### messages 表

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  sender TEXT NOT NULL,
  text TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  avatar TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_messages_user_id ON messages(user_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX idx_messages_is_read ON messages(user_id, is_read);
```

### 数据类型映射

**TypeScript 类型定义（扩展）**

```typescript
// 数据库行类型
export interface DbPet {
  id: string;
  name: string;
  category: string;
  breed: string;
  age: string;
  location: string;
  distance: string;
  image_url: string;
  gender: 'male' | 'female';
  description: string;
  vaccines: boolean;
  neutered: boolean;
  personality: string;
  rescuer_name: string;
  rescuer_type: string;
  rescuer_avatar: string;
  created_at: string;
  updated_at: string;
}

// 转换函数
export function dbPetToPet(dbPet: DbPet): Pet {
  return {
    id: dbPet.id,
    name: dbPet.name,
    category: dbPet.category as PetCategory,
    breed: dbPet.breed,
    age: dbPet.age,
    location: dbPet.location,
    distance: dbPet.distance,
    imageUrl: dbPet.image_url,
    gender: dbPet.gender,
    description: dbPet.description,
    vaccines: dbPet.vaccines,
    neutered: dbPet.neutered,
    personality: dbPet.personality,
    rescuer: {
      name: dbPet.rescuer_name,
      type: dbPet.rescuer_type,
      avatar: dbPet.rescuer_avatar
    }
  };
}

export function petToDbPet(pet: Pet): Omit<DbPet, 'id' | 'created_at' | 'updated_at'> {
  return {
    name: pet.name,
    category: pet.category,
    breed: pet.breed,
    age: pet.age,
    location: pet.location,
    distance: pet.distance,
    image_url: pet.imageUrl,
    gender: pet.gender,
    description: pet.description,
    vaccines: pet.vaccines,
    neutered: pet.neutered,
    personality: pet.personality,
    rescuer_name: pet.rescuer.name,
    rescuer_type: pet.rescuer.type,
    rescuer_avatar: pet.rescuer.avatar
  };
}
```

## 正确性属性

*属性是一个特征或行为，应该在系统的所有有效执行中保持为真——本质上是关于系统应该做什么的正式声明。属性作为人类可读规范和机器可验证正确性保证之间的桥梁。*


### 属性 1：类别过滤正确性
*对于任意*宠物类别和数据库中的宠物集合，按类别查询返回的所有宠物都应该属于该类别
**验证需求：3.2**

### 属性 2：时间排序一致性
*对于任意*需要按时间排序的查询（宠物列表、申请列表、消息列表），返回的结果应该按创建时间降序排列，即对于结果中的任意相邻两项，前一项的时间应该大于或等于后一项的时间
**验证需求：3.1, 5.3, 6.1**

### 属性 3：收藏往返一致性
*对于任意*用户和宠物，添加收藏后立即查询应该能找到该收藏记录，删除收藏后立即查询应该找不到该收藏记录
**验证需求：4.1, 4.2**

### 属性 4：收藏 JOIN 查询正确性
*对于任意*用户的收藏列表，通过 JOIN 查询返回的宠物详细信息的 ID 集合应该与该用户收藏的 pet_id 集合完全匹配
**验证需求：4.3**

### 属性 5：收藏幂等性
*对于任意*用户和宠物，多次执行收藏操作后，favorites 表中应该只存在一条对应的记录
**验证需求：4.4**

### 属性 6：申请创建状态正确性
*对于任意*有效的申请数据，创建申请后查询该申请记录，其状态字段应该为 'Reviewing'
**验证需求：5.1**

### 属性 7：申请消息级联创建
*对于任意*成功创建的申请，messages 表中应该存在一条对应的系统通知消息，且消息内容包含宠物名称
**验证需求：5.2**

### 属性 8：消息已读状态更新
*对于任意*未读消息（is_read=false），执行标记已读操作后，该消息的 is_read 字段应该变为 true
**验证需求：6.2**

### 属性 9：未读消息计数正确性
*对于任意*用户的消息列表，未读消息计数应该等于该列表中 is_read=false 的消息数量
**验证需求：6.3**

### 属性 10：数据迁移幂等性
*对于任意*宠物数据集，多次执行迁移操作后，数据库中的宠物记录数量应该等于原始数据集的大小（不产生重复）
**验证需求：7.2**

### 属性 11：数据验证拒绝无效输入
*对于任意*不符合数据模型约束的输入（如无效的类别、性别、状态值），系统应该拒绝该操作并返回错误
**验证需求：8.3**

## 错误处理

### 错误类型

1. **网络错误**
   - 连接超时
   - 网络不可用
   - DNS 解析失败

2. **数据库错误**
   - 查询失败
   - 插入/更新/删除失败
   - 约束违反（唯一性、外键）
   - 权限错误

3. **数据验证错误**
   - 必填字段缺失
   - 数据类型不匹配
   - 枚举值无效

4. **业务逻辑错误**
   - 资源不存在
   - 重复操作
   - 状态冲突

### 错误处理策略

**服务层错误处理**

```typescript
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

async function handleSupabaseOperation<T>(
  operation: () => Promise<{ data: T | null; error: any }>
): Promise<T> {
  try {
    const { data, error } = await operation();
    
    if (error) {
      console.error('Supabase operation failed:', error);
      throw new SupabaseError(
        getUserFriendlyMessage(error),
        error.code || 'UNKNOWN_ERROR',
        error
      );
    }
    
    if (data === null) {
      throw new SupabaseError(
        '未找到数据',
        'NOT_FOUND'
      );
    }
    
    return data;
  } catch (error) {
    if (error instanceof SupabaseError) {
      throw error;
    }
    
    console.error('Unexpected error:', error);
    throw new SupabaseError(
      '发生未知错误，请稍后重试',
      'UNEXPECTED_ERROR',
      error
    );
  }
}

function getUserFriendlyMessage(error: any): string {
  const errorMessages: Record<string, string> = {
    'PGRST116': '未找到数据',
    '23505': '该记录已存在',
    '23503': '关联的数据不存在',
    'PGRST301': '权限不足',
    // 更多错误码映射
  };
  
  return errorMessages[error.code] || '操作失败，请稍后重试';
}
```

**UI 层错误处理**

```typescript
// 在 React 组件中
const [error, setError] = useState<string | null>(null);
const [loading, setLoading] = useState(false);

const handleOperation = async () => {
  setLoading(true);
  setError(null);
  
  try {
    await someService.operation();
    // 成功处理
  } catch (err) {
    if (err instanceof SupabaseError) {
      setError(err.message);
    } else {
      setError('发生未知错误');
    }
  } finally {
    setLoading(false);
  }
};
```

### 重试策略

对于临时性错误（网络超时、服务暂时不可用），实现指数退避重试：

```typescript
async function retryOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      const isLastAttempt = attempt === maxRetries - 1;
      const isRetryable = isRetryableError(error);
      
      if (isLastAttempt || !isRetryable) {
        throw error;
      }
      
      const delay = baseDelay * Math.pow(2, attempt);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw new Error('Max retries exceeded');
}

function isRetryableError(error: any): boolean {
  // 网络错误、超时等可重试
  return error.code === 'NETWORK_ERROR' || 
         error.code === 'TIMEOUT' ||
         error.message?.includes('fetch');
}
```

## 测试策略

### 单元测试

使用 Vitest 进行单元测试，重点测试：

1. **数据转换函数**
   - `dbPetToPet()` 和 `petToDbPet()` 的正确性
   - 边缘情况：空字符串、特殊字符、null 值

2. **服务层方法**
   - Mock Supabase 客户端
   - 测试成功路径和错误路径
   - 验证正确的 SQL 查询构建

3. **错误处理**
   - 验证错误被正确捕获和转换
   - 测试用户友好的错误消息

**示例单元测试：**

```typescript
import { describe, it, expect, vi } from 'vitest';
import { dbPetToPet, petToDbPet } from './dataTransform';

describe('数据转换', () => {
  it('应该正确转换数据库宠物对象到应用宠物对象', () => {
    const dbPet: DbPet = {
      id: '123',
      name: 'Bailey',
      category: 'dog',
      // ... 其他字段
      rescuer_name: 'Bay Area Rescue',
      rescuer_type: 'Shelter',
      rescuer_avatar: 'https://example.com/avatar.jpg'
    };
    
    const pet = dbPetToPet(dbPet);
    
    expect(pet.id).toBe('123');
    expect(pet.name).toBe('Bailey');
    expect(pet.rescuer.name).toBe('Bay Area Rescue');
  });
});
```

### 属性测试

使用 **fast-check** 库进行属性测试。每个属性测试应该运行至少 **100 次迭代**。

**测试库选择：** fast-check（JavaScript/TypeScript 的属性测试库）

**属性测试标注格式：** 每个属性测试必须使用注释标注对应的设计文档属性
```typescript
// **Feature: supabase-integration, Property 1: 类别过滤正确性**
```

**示例属性测试：**

```typescript
import { describe, it } from 'vitest';
import fc from 'fast-check';

describe('属性测试', () => {
  // **Feature: supabase-integration, Property 1: 类别过滤正确性**
  it('按类别过滤应该只返回该类别的宠物', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.constantFrom('dog', 'cat', 'rabbit', 'other'),
        async (category) => {
          const pets = await petService.getPetsByCategory(category);
          return pets.every(pet => pet.category === category);
        }
      ),
      { numRuns: 100 }
    );
  });
  
  // **Feature: supabase-integration, Property 2: 时间排序一致性**
  it('查询结果应该按时间降序排列', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.constant(null), // 不需要输入，测试固定查询
        async () => {
          const pets = await petService.getAllPets();
          
          for (let i = 0; i < pets.length - 1; i++) {
            const current = new Date(pets[i].created_at);
            const next = new Date(pets[i + 1].created_at);
            if (current < next) return false;
          }
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
  
  // **Feature: supabase-integration, Property 5: 收藏幂等性**
  it('多次收藏同一宠物应该只有一条记录', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.uuid(),
        fc.uuid(),
        async (userId, petId) => {
          // 多次添加收藏
          await favoriteService.addFavorite(userId, petId);
          await favoriteService.addFavorite(userId, petId);
          await favoriteService.addFavorite(userId, petId);
          
          // 查询收藏列表
          const favorites = await favoriteService.getUserFavorites(userId);
          const count = favorites.filter(id => id === petId).length;
          
          // 清理
          await favoriteService.removeFavorite(userId, petId);
          
          return count === 1;
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### 集成测试

使用真实的 Supabase 测试实例进行集成测试：

1. **数据库操作**
   - 测试完整的 CRUD 流程
   - 验证外键约束
   - 测试事务行为

2. **端到端流程**
   - 用户收藏宠物流程
   - 提交申请并接收通知流程
   - 数据迁移流程

**测试环境配置：**

```typescript
// test/setup.ts
import { createClient } from '@supabase/supabase-js';

const testSupabase = createClient(
  process.env.VITE_SUPABASE_TEST_URL!,
  process.env.VITE_SUPABASE_TEST_KEY!
);

export async function setupTestDatabase() {
  // 清空测试数据
  await testSupabase.from('messages').delete().neq('id', '');
  await testSupabase.from('applications').delete().neq('id', '');
  await testSupabase.from('favorites').delete().neq('id', '');
  await testSupabase.from('pets').delete().neq('id', '');
}

export async function teardownTestDatabase() {
  await setupTestDatabase();
}
```

### 测试覆盖率目标

- 服务层代码覆盖率：≥ 80%
- 数据转换函数覆盖率：100%
- 错误处理路径覆盖率：≥ 70%

## 实现注意事项

### 用户 ID 管理

当前应用没有用户认证系统。在实现中，我们将使用以下策略：

1. **临时方案**：使用浏览器 localStorage 生成和存储唯一的用户 ID
   ```typescript
   function getUserId(): string {
     let userId = localStorage.getItem('pawpals_user_id');
     if (!userId) {
       userId = crypto.randomUUID();
       localStorage.setItem('pawpals_user_id', userId);
     }
     return userId;
   }
   ```

2. **未来扩展**：预留 Supabase Auth 集成接口
   - 数据库表已使用 `user_id TEXT` 类型
   - 可以无缝切换到 Supabase Auth 的 UUID

### 性能优化

1. **查询优化**
   - 使用索引加速常见查询
   - 避免 N+1 查询问题
   - 使用 `select()` 指定需要的字段

2. **缓存策略**
   - 宠物列表可以短时间缓存（1-5 分钟）
   - 用户收藏状态本地缓存
   - 使用 React Query 或 SWR 管理缓存

3. **分页**
   - 宠物列表实现分页加载
   - 每页 20-50 条记录
   - 使用 `range()` 方法

### 迁移路径

从当前本地状态到 Supabase 的迁移步骤：

1. **阶段 1**：建立数据库和服务层
   - 创建数据库表
   - 实现服务层 API
   - 编写单元测试

2. **阶段 2**：集成到 UI
   - 创建 React Hooks
   - 逐个页面迁移
   - 保持向后兼容

3. **阶段 3**：数据迁移
   - 导入示例数据
   - 验证数据完整性
   - 移除本地状态管理代码

4. **阶段 4**：优化和监控
   - 性能优化
   - 错误监控
   - 用户反馈收集

### 环境变量配置

需要在 `.env.local` 中添加：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

在 Supabase 项目设置中获取这些值。

## 安全考虑

### Row Level Security (RLS)

虽然当前版本不使用 Supabase Auth，但应该配置基本的 RLS 策略：

```sql
-- 允许所有人读取宠物信息
CREATE POLICY "Anyone can view pets"
  ON pets FOR SELECT
  USING (true);

-- 用户只能管理自己的收藏
CREATE POLICY "Users can manage own favorites"
  ON favorites FOR ALL
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub');

-- 用户只能查看自己的申请
CREATE POLICY "Users can view own applications"
  ON applications FOR SELECT
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub');

-- 用户只能查看自己的消息
CREATE POLICY "Users can view own messages"
  ON messages FOR SELECT
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub');
```

**注意**：在没有认证的情况下，这些策略需要调整为基于 `user_id` 字段的检查。

### 数据验证

在服务层实现数据验证：

```typescript
function validatePetCategory(category: string): category is PetCategory {
  return ['all', 'dog', 'cat', 'rabbit', 'other'].includes(category);
}

function validateApplicationStatus(status: string): boolean {
  return ['Reviewing', 'Approved', 'Rejected'].includes(status);
}
```

### API 密钥保护

- 使用 `anon` 密钥（公开安全）
- 不要在前端代码中暴露 `service_role` 密钥
- 通过 RLS 策略控制数据访问

## 部署和维护

### 数据库迁移管理

使用 Supabase CLI 或 SQL 编辑器管理迁移：

1. 创建迁移文件：`migrations/001_initial_schema.sql`
2. 在 Supabase 项目中执行
3. 版本控制所有迁移脚本

### 监控和日志

1. **错误监控**
   - 记录所有数据库错误
   - 使用 Sentry 或类似工具

2. **性能监控**
   - 监控查询响应时间
   - 识别慢查询

3. **使用统计**
   - 跟踪 API 调用次数
   - 监控数据库连接数

### 备份策略

- Supabase 自动每日备份
- 定期导出重要数据
- 测试恢复流程
