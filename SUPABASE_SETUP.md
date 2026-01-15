# PawPals Supabase 设置指南

本指南将引导你为 PawPals 应用程序设置 Supabase。

## 步骤 1：创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 登录或创建账号
3. 点击 "New Project"（新建项目）
4. 填写项目详情：
   - **Name**（名称）：PawPals（或你喜欢的名字）
   - **Database Password**（数据库密码）：选择一个强密码（请妥善保存）
   - **Region**（区域）：选择离你的用户最近的区域
   - **Pricing Plan**（定价计划）：免费套餐足够用于开发
5. 点击 "Create new project"（创建新项目）
6. 等待项目配置完成（可能需要 1-2 分钟）

## 步骤 2：执行数据库迁移

1. 在 Supabase 项目控制台中，导航到 **SQL Editor**（SQL 编辑器）（左侧边栏）
2. 点击 "New Query"（新查询）
3. 从本仓库打开文件 `migrations/001_initial_schema.sql`
4. 复制 SQL 文件的全部内容
5. 粘贴到 Supabase 的 SQL 编辑器中
6. 点击 "Run"（运行）或按 `Ctrl+Enter`（Windows）/ `Cmd+Enter`（Mac）
7. 验证查询执行成功（你应该看到 "Success. No rows returned"）

## 步骤 3：验证数据库架构

1. 在 Supabase 控制台中，导航到 **Table Editor**（表编辑器）（左侧边栏）
2. 你应该看到四个表：
   - `pets`（宠物）
   - `favorites`（收藏）
   - `applications`（申请）
   - `messages`（消息）
3. 点击每个表以验证列是否与架构匹配：

### pets 表（宠物表）
- id (uuid, 主键)
- name (text, 名称)
- category (text, 类别，带检查约束)
- breed (text, 品种)
- age (text, 年龄)
- location (text, 位置)
- distance (text, 距离)
- image_url (text, 图片链接)
- gender (text, 性别，带检查约束)
- description (text, 描述)
- vaccines (boolean, 是否接种疫苗)
- neutered (boolean, 是否绝育)
- personality (text, 性格)
- rescuer_name (text, 救助者名称)
- rescuer_type (text, 救助者类型)
- rescuer_avatar (text, 救助者头像)
- created_at (timestamptz, 创建时间)
- updated_at (timestamptz, 更新时间)

### favorites 表（收藏表）
- id (uuid, 主键)
- user_id (text, 用户 ID)
- pet_id (uuid, 宠物 ID，外键关联到 pets)
- created_at (timestamptz, 创建时间)
- 唯一约束：(user_id, pet_id)

### applications 表（申请表）
- id (uuid, 主键)
- user_id (text, 用户 ID)
- pet_id (uuid, 宠物 ID，外键关联到 pets)
- pet_name (text, 宠物名称)
- pet_image (text, 宠物图片)
- status (text, 状态，带检查约束)
- created_at (timestamptz, 创建时间)
- updated_at (timestamptz, 更新时间)

### messages 表（消息表）
- id (uuid, 主键)
- user_id (text, 用户 ID)
- sender (text, 发送者)
- text (text, 消息内容)
- is_read (boolean, 是否已读)
- avatar (text, 头像，可为空)
- created_at (timestamptz, 创建时间)

## 步骤 4：验证索引

1. 在 SQL 编辑器中，运行以下查询来检查索引：

```sql
SELECT
    tablename,
    indexname,
    indexdef
FROM
    pg_indexes
WHERE
    schemaname = 'public'
    AND tablename IN ('pets', 'favorites', 'applications', 'messages')
ORDER BY
    tablename, indexname;
```

你应该看到以下索引：
- `idx_pets_category`（宠物类别索引）
- `idx_pets_created_at`（宠物创建时间索引）
- `idx_favorites_user_id`（收藏用户 ID 索引）
- `idx_favorites_pet_id`（收藏宠物 ID 索引）
- `idx_applications_user_id`（申请用户 ID 索引）
- `idx_applications_created_at`（申请创建时间索引）
- `idx_messages_user_id`（消息用户 ID 索引）
- `idx_messages_created_at`（消息创建时间索引）
- `idx_messages_is_read`（消息已读状态索引）

## 步骤 5：验证外键约束

1. 在 SQL 编辑器中，运行以下查询来检查外键：

```sql
SELECT
    tc.table_name,
    kcu.column_name,
    ccu.table_name AS foreign_table_name,
    ccu.column_name AS foreign_column_name,
    rc.delete_rule
FROM
    information_schema.table_constraints AS tc
    JOIN information_schema.key_column_usage AS kcu
      ON tc.constraint_name = kcu.constraint_name
      AND tc.table_schema = kcu.table_schema
    JOIN information_schema.constraint_column_usage AS ccu
      ON ccu.constraint_name = tc.constraint_name
      AND ccu.table_schema = tc.table_schema
    JOIN information_schema.referential_constraints AS rc
      ON rc.constraint_name = tc.constraint_name
WHERE tc.constraint_type = 'FOREIGN KEY'
    AND tc.table_schema = 'public'
    AND tc.table_name IN ('favorites', 'applications');
```

你应该看到：
- `favorites.pet_id` → `pets.id`（级联删除）
- `applications.pet_id` → `pets.id`（级联删除）

## 步骤 6：获取 API 凭证

1. 在 Supabase 控制台中，导航到 **Settings** → **API**（设置 → API）（左侧边栏）
2. 你会找到两个重要的值：
   - **Project URL**（项目 URL）：这是你的 `VITE_SUPABASE_URL`
   - **anon public key**（匿名公钥）：这是你的 `VITE_SUPABASE_ANON_KEY`
3. 复制这些值（下一步会用到）

## 步骤 7：配置环境变量

1. 在项目根目录，创建或更新 `.env.local` 文件：

```env
VITE_SUPABASE_URL=你的项目URL
VITE_SUPABASE_ANON_KEY=你的匿名密钥
```

2. 将 `你的项目URL` 替换为你的 Project URL
3. 将 `你的匿名密钥` 替换为你的 anon public key
4. 保存文件

## 步骤 8：验证 .gitignore

确保你的 `.env.local` 文件已列在 `.gitignore` 中，以防止提交敏感凭证：

```
.env.local
```

## 验证清单

在继续下一个任务之前，请验证：

- [ ] Supabase 项目已创建并处于活动状态
- [ ] 所有四个表（pets、favorites、applications、messages）都存在
- [ ] 所有列都与架构规范匹配
- [ ] 所有索引都已创建
- [ ] 外键约束已就位
- [ ] RLS 策略已启用
- [ ] 已获取项目 URL 和匿名密钥
- [ ] `.env.local` 文件已配置凭证
- [ ] `.env.local` 已在 `.gitignore` 中

## 故障排除

### 迁移失败，提示 "relation already exists"（关系已存在）
- 这是正常的，如果你重新运行迁移。`IF NOT EXISTS` 子句可以防止错误。

### 在表编辑器中看不到表
- 等待几秒钟并刷新页面
- 检查 SQL 编辑器中是否有任何错误消息

### RLS 策略阻止数据访问
- 策略已配置为在开发期间允许公共访问
- 实现身份验证时，相应更新策略

## 下一步

完成此设置后，你就可以继续：
- 任务 2：配置项目环境和依赖
- 任务 3：创建 Supabase 客户端和类型定义

## 安全说明

当前的 RLS 策略允许公共访问所有表。这是 MVP 阶段的有意设计，因为应用程序尚未使用身份验证。将来实现 Supabase Auth 时，请更新策略以根据经过身份验证的用户 ID 限制访问。
