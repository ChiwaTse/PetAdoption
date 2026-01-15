# 需求文档

## 简介

本功能旨在为 PawPals 宠物领养平台集成 Supabase 作为后端数据库服务，替换当前的本地状态管理。系统需要支持宠物信息的持久化存储、用户收藏管理、领养申请跟踪以及消息通知功能。

## 术语表

- **PawPals系统**：宠物领养平台的前端应用程序
- **Supabase客户端**：用于与 Supabase 后端服务通信的 JavaScript 客户端库
- **数据库模式**：Supabase PostgreSQL 数据库中的表结构定义
- **实时订阅**：Supabase 提供的数据库变更监听功能
- **用户会话**：通过 Supabase Auth 管理的用户认证状态
- **RLS策略**：Row Level Security，Supabase 的行级安全策略

## 需求

### 需求 1

**用户故事：** 作为开发者，我想要建立 Supabase 数据库模式，以便存储所有应用数据

#### 验收标准

1. WHEN 执行数据库迁移脚本 THEN Supabase数据库 SHALL 创建 pets 表并包含所有必需字段（id, name, category, breed, age, location, distance, image_url, gender, description, vaccines, neutered, personality, rescuer_name, rescuer_type, rescuer_avatar, created_at, updated_at）
2. WHEN 执行数据库迁移脚本 THEN Supabase数据库 SHALL 创建 favorites 表并包含字段（id, user_id, pet_id, created_at）且具有唯一约束
3. WHEN 执行数据库迁移脚本 THEN Supabase数据库 SHALL 创建 applications 表并包含字段（id, user_id, pet_id, pet_name, pet_image, status, created_at, updated_at）
4. WHEN 执行数据库迁移脚本 THEN Supabase数据库 SHALL 创建 messages 表并包含字段（id, user_id, sender, text, is_read, avatar, created_at）
5. WHEN 定义外键关系 THEN Supabase数据库 SHALL 在 favorites 表和 applications 表中建立对 pets 表的外键约束

### 需求 2

**用户故事：** 作为开发者，我想要配置 Supabase 客户端，以便前端应用可以与数据库通信

#### 验收标准

1. WHEN 应用启动 THEN PawPals系统 SHALL 使用环境变量中的 API 密钥初始化 Supabase 客户端
2. WHEN Supabase 客户端初始化失败 THEN PawPals系统 SHALL 记录错误信息并显示用户友好的错误提示
3. WHEN 配置文件包含 Supabase URL 和 anon key THEN PawPals系统 SHALL 成功建立与 Supabase 服务的连接

### 需求 3

**用户故事：** 作为用户，我想要浏览所有可领养的宠物，以便找到合适的宠物

#### 验收标准

1. WHEN 用户访问首页 THEN PawPals系统 SHALL 从 Supabase 数据库查询所有宠物记录并按创建时间降序显示
2. WHEN 用户按类别筛选宠物 THEN PawPals系统 SHALL 查询指定类别的宠物记录
3. WHEN 数据库查询失败 THEN PawPals系统 SHALL 显示错误提示并保持界面可用
4. WHEN 宠物数据加载中 THEN PawPals系统 SHALL 显示加载指示器

### 需求 4

**用户故事：** 作为用户，我想要收藏喜欢的宠物，以便稍后查看

#### 验收标准

1. WHEN 用户点击收藏按钮 THEN PawPals系统 SHALL 在 favorites 表中插入新记录（user_id, pet_id）
2. WHEN 用户取消收藏 THEN PawPals系统 SHALL 从 favorites 表中删除对应记录
3. WHEN 用户访问收藏页面 THEN PawPals系统 SHALL 通过 JOIN 查询获取用户收藏的所有宠物详细信息
4. WHEN 用户重复收藏同一宠物 THEN PawPals系统 SHALL 防止插入重复记录并保持当前状态
5. WHEN 收藏操作失败 THEN PawPals系统 SHALL 回滚 UI 状态并显示错误提示

### 需求 5

**用户故事：** 作为用户，我想要提交领养申请，以便开始领养流程

#### 验收标准

1. WHEN 用户提交领养申请表单 THEN PawPals系统 SHALL 在 applications 表中插入新记录并设置状态为 'Reviewing'
2. WHEN 申请成功提交 THEN PawPals系统 SHALL 在 messages 表中插入系统通知消息
3. WHEN 用户访问申请页面 THEN PawPals系统 SHALL 查询该用户的所有申请记录并按时间降序显示
4. WHEN 申请提交失败 THEN PawPals系统 SHALL 显示错误提示并保留用户输入的表单数据

### 需求 6

**用户故事：** 作为用户，我想要查看消息通知，以便了解申请进度

#### 验收标准

1. WHEN 用户访问消息页面 THEN PawPals系统 SHALL 查询该用户的所有消息并按时间降序显示
2. WHEN 用户打开消息 THEN PawPals系统 SHALL 更新消息的 is_read 字段为 true
3. WHEN 有新消息到达 THEN PawPals系统 SHALL 在消息页面显示未读消息计数

### 需求 7

**用户故事：** 作为开发者，我想要实现数据迁移功能，以便将现有示例数据导入 Supabase

#### 验收标准

1. WHEN 执行数据迁移脚本 THEN PawPals系统 SHALL 将 SAMPLE_PETS 数组中的数据插入到 pets 表
2. WHEN 数据已存在 THEN PawPals系统 SHALL 跳过重复插入并保持数据完整性
3. WHEN 迁移完成 THEN PawPals系统 SHALL 记录成功插入的记录数量

### 需求 8

**用户故事：** 作为开发者，我想要实现错误处理机制，以便提供良好的用户体验

#### 验收标准

1. WHEN 数据库操作发生错误 THEN PawPals系统 SHALL 捕获错误并记录到控制台
2. WHEN 网络请求超时 THEN PawPals系统 SHALL 显示友好的错误提示并提供重试选项
3. WHEN 数据格式不匹配 THEN PawPals系统 SHALL 验证数据并拒绝无效操作
