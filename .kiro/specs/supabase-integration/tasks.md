# 实现计划

- [x] 1. 设置 Supabase 项目和数据库模式





  - 在 Supabase 控制台创建新项目或使用现有项目
  - 执行 SQL 迁移脚本创建 pets, favorites, applications, messages 表
  - 验证表结构、索引和外键约束
  - 获取项目 URL 和 anon key
  - _需求：1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 2. 配置项目环境和依赖


  - 安装 @supabase/supabase-js 包
  - 在 .env.local 中添加 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY
  - 更新 .gitignore 确保环境变量不被提交
  - _需求：2.1, 2.3_






- [x] 3. 创建 Supabase 客户端和类型定义


- [x] 3.1 创建 Supabase 客户端初始化模块

  - 创建 services/supabaseClient.ts


  - 实现客户端初始化逻辑，读取环境变量
  - 添加错误处理，当环境变量缺失时抛出清晰的错误
  - _需求：2.1, 2.2_

- [x] 3.2 定义数据库类型和转换函数

  - 扩展 types.ts，添加 DbPet, DbFavorite, DbApplication, DbMessage 接口
  - 实现 dbPetToPet() 和 petToDbPet() 转换函数
  - 实现其他必要的数据转换函数
  - _需求：1.1, 1.2, 1.3, 1.4_

- [ ]* 3.3 编写数据转换函数的单元测试
  - 测试 dbPetToPet() 正确转换所有字段
  - 测试 petToDbPet() 正确转换嵌套的 rescuer 对象
  - 测试边缘情况（空字符串、特殊字符）
  - _需求：1.1_

- [x] 4. 实现宠物服务层




- [x] 4.1 创建 PetService 接口和实现


  - 创建 services/petService.ts
  - 实现 getAllPets() - 查询所有宠物并按时间降序排序
  - 实现 getPetsByCategory() - 按类别过滤宠物
  - 实现 getPetById() - 按 ID 查询单个宠物
  - 实现 seedPets() - 批量插入示例数据
  - 添加错误处理和日志
  - _需求：3.1, 3.2, 7.1_

- [ ]* 4.2 编写属性测试：类别过滤正确性
  - **属性 1：类别过滤正确性**
  - **验证需求：3.2**
  - 使用 fast-check 生成随机类别
  - 验证返回的所有宠物都属于指定类别
  - 配置至少 100 次迭代
  - _需求：3.2_

- [ ]* 4.3 编写属性测试：时间排序一致性
  - **属性 2：时间排序一致性**
  - **验证需求：3.1, 5.3, 6.1**
  - 验证查询结果按创建时间降序排列
  - 检查相邻项的时间关系
  - 配置至少 100 次迭代
  - _需求：3.1_

- [ ]* 4.4 编写属性测试：数据验证拒绝无效输入
  - **属性 11：数据验证拒绝无效输入**
  - **验证需求：8.3**
  - 生成无效的类别、性别值
  - 验证系统拒绝操作并返回错误
  - 配置至少 100 次迭代
  - _需求：8.3_

- [x] 5. 实现收藏服务层




- [x] 5.1 创建 FavoriteService 接口和实现


  - 创建 services/favoriteService.ts
  - 实现 getUserFavorites() - 查询用户收藏的宠物 ID 列表
  - 实现 addFavorite() - 添加收藏，处理唯一约束
  - 实现 removeFavorite() - 删除收藏
  - 实现 getFavoritePets() - JOIN 查询获取完整宠物信息
  - 添加错误处理和乐观更新回滚
  - _需求：4.1, 4.2, 4.3, 4.4, 4.5_

- [ ]* 5.2 编写属性测试：收藏往返一致性
  - **属性 3：收藏往返一致性**
  - **验证需求：4.1, 4.2**
  - 生成随机 userId 和 petId
  - 测试添加后能查询到，删除后查询不到
  - 配置至少 100 次迭代
  - _需求：4.1, 4.2_

- [ ]* 5.3 编写属性测试：收藏 JOIN 查询正确性
  - **属性 4：收藏 JOIN 查询正确性**
  - **验证需求：4.3**
  - 验证 JOIN 返回的宠物 ID 集合与收藏的 pet_id 集合匹配
  - 配置至少 100 次迭代
  - _需求：4.3_

- [ ]* 5.4 编写属性测试：收藏幂等性
  - **属性 5：收藏幂等性**
  - **验证需求：4.4**
  - 多次执行收藏操作
  - 验证只存在一条记录
  - 配置至少 100 次迭代
  - _需求：4.4_

- [x] 6. 实现申请服务层




- [x] 6.1 创建 ApplicationService 接口和实现


  - 创建 services/applicationService.ts
  - 实现 createApplication() - 创建申请并设置状态为 'Reviewing'
  - 实现 getUserApplications() - 查询用户申请并按时间降序排序
  - 实现 updateApplicationStatus() - 更新申请状态
  - 添加错误处理
  - _需求：5.1, 5.3_

- [ ]* 6.2 编写属性测试：申请创建状态正确性
  - **属性 6：申请创建状态正确性**
  - **验证需求：5.1**
  - 生成随机申请数据
  - 验证创建后状态为 'Reviewing'
  - 配置至少 100 次迭代
  - _需求：5.1_

- [x] 7. 实现消息服务层

- [x] 7.1 创建 MessageService 接口和实现


  - 创建 services/messageService.ts
  - 实现 getUserMessages() - 查询用户消息并按时间降序排序
  - 实现 createMessage() - 创建消息
  - 实现 markAsRead() - 标记消息为已读
  - 实现 getUnreadCount() - 获取未读消息数量
  - 添加错误处理
  - _需求：6.1, 6.2, 6.3_

- [ ]* 7.2 编写属性测试：消息已读状态更新
  - **属性 8：消息已读状态更新**
  - **验证需求：6.2**
  - 生成随机未读消息
  - 验证标记后 is_read 变为 true
  - 配置至少 100 次迭代
  - _需求：6.2_

- [ ]* 7.3 编写属性测试：未读消息计数正确性
  - **属性 9：未读消息计数正确性**
  - **验证需求：6.3**
  - 生成随机消息列表
  - 验证未读计数等于 is_read=false 的数量
  - 配置至少 100 次迭代
  - _需求：6.3_

- [x] 8. 实现申请-消息级联逻辑

- [x] 8.1 扩展 ApplicationService 添加消息创建


  - 修改 createApplication() 方法
  - 在创建申请后自动调用 MessageService.createMessage()
  - 确保消息内容包含宠物名称
  - 处理级联操作的事务性（如果一个失败，回滚另一个）
  - _需求：5.2_

- [ ]* 8.2 编写属性测试：申请消息级联创建
  - **属性 7：申请消息级联创建**
  - **验证需求：5.2**
  - 生成随机申请数据
  - 验证创建申请后存在对应的消息
  - 验证消息内容包含宠物名称
  - 配置至少 100 次迭代
  - _需求：5.2_

- [x] 9. 创建用户 ID 管理工具


- [x] 9.1 实现用户 ID 生成和存储


  - 创建 utils/userIdManager.ts
  - 实现 getUserId() - 从 localStorage 获取或生成新的用户 ID
  - 使用 crypto.randomUUID() 生成唯一 ID
  - 添加类型定义和注释说明未来可扩展到 Supabase Auth
  - _需求：4.1, 5.1, 6.1_

- [x] 10. 创建 React Hooks 封装


- [x] 10.1 创建 usePets Hook


  - 创建 hooks/usePets.ts
  - 实现加载状态、错误状态管理
  - 支持按类别过滤
  - 提供 refetch 方法
  - _需求：3.1, 3.2, 3.3, 3.4_



- [x] 10.2 创建 useFavorites Hook


  - 创建 hooks/useFavorites.ts
  - 实现 toggleFavorite() 方法
  - 实现乐观更新和错误回滚
  - 管理加载状态
  - _需求：4.1, 4.2, 4.5_

- [x] 10.3 创建 useApplications Hook


  - 创建 hooks/useApplications.ts
  - 实现 submitApplication() 方法
  - 管理提交状态和错误
  - _需求：5.1, 5.4_

- [x] 10.4 创建 useMessages Hook


  - 创建 hooks/useMessages.ts
  - 实现消息加载和已读标记
  - 提供未读计数
  - _需求：6.1, 6.2, 6.3_

- [x] 11. 迁移 App.tsx 到 Supabase

- [x] 11.1 重构 App.tsx 使用新的 Hooks


  - 移除本地状态管理（useState）
  - 使用 usePets, useFavorites, useApplications, useMessages
  - 使用 getUserId() 获取用户 ID
  - 保持现有的页面导航逻辑
  - 添加加载和错误状态的 UI 反馈
  - _需求：3.1, 3.2, 4.1, 4.2, 5.1, 6.1_

- [x] 12. 更新各个页面组件


- [x] 12.1 更新 HomePage



  - 使用 usePets Hook 获取宠物数据
  - 显示加载指示器
  - 显示错误提示
  - _需求：3.1, 3.2, 3.4_

- [x] 12.2 更新 FavoritesPage


  - 使用 useFavorites Hook 获取收藏数据
  - 实现收藏切换功能
  - 添加错误处理
  - _需求：4.3_

- [x] 12.3 更新 ApplyPage


  - 使用 useApplications Hook 提交申请
  - 显示提交状态
  - 保留表单数据在错误时
  - _需求：5.1, 5.4_

- [x] 12.4 更新 ApplicationsPage


  - 使用 useApplications Hook 获取申请列表
  - 显示申请状态
  - _需求：5.3_

- [x] 12.5 更新 MessagesPage


  - 使用 useMessages Hook 获取消息
  - 实现标记已读功能
  - 显示未读计数
  - _需求：6.1, 6.2, 6.3_

- [ ] 13. 实现数据迁移脚本
- [ ] 13.1 创建数据迁移工具
  - 创建 scripts/seedData.ts
  - 读取 SAMPLE_PETS 常量
  - 调用 petService.seedPets() 插入数据
  - 检查数据是否已存在，避免重复插入
  - 记录成功插入的数量
  - _需求：7.1, 7.2, 7.3_

- [ ]* 13.2 编写属性测试：数据迁移幂等性
  - **属性 10：数据迁移幂等性**
  - **验证需求：7.2**
  - 多次执行迁移操作
  - 验证数据库记录数量等于原始数据集大小
  - 配置至少 100 次迭代
  - _需求：7.2_

- [ ] 14. 添加错误处理和用户反馈
- [ ] 14.1 创建错误处理工具类
  - 创建 utils/errorHandler.ts
  - 实现 SupabaseError 类
  - 实现 getUserFriendlyMessage() 函数
  - 实现 retryOperation() 重试逻辑
  - _需求：8.1, 8.2_

- [ ] 14.2 创建通用错误提示组件
  - 创建 components/ErrorMessage.tsx
  - 显示用户友好的错误消息
  - 提供重试按钮（如果适用）
  - _需求：8.2_

- [ ] 14.3 创建加载指示器组件
  - 创建 components/LoadingSpinner.tsx
  - 统一的加载状态 UI
  - _需求：3.4_

- [ ] 15. 检查点 - 确保所有测试通过
  - 运行所有单元测试
  - 运行所有属性测试
  - 确保所有测试通过，如有问题请询问用户

- [ ] 16. 文档和清理
- [ ] 16.1 更新 README.md
  - 添加 Supabase 设置说明
  - 说明如何获取和配置环境变量
  - 添加数据迁移步骤
  - 更新依赖安装说明
  - _需求：2.1_

- [ ] 16.2 清理未使用的代码
  - 移除 constants.ts 中的 SAMPLE_PETS（迁移后）
  - 清理未使用的导入
  - 确保代码格式一致
  - _需求：7.1_

- [ ]* 16.3 添加代码注释和文档
  - 为所有服务方法添加 JSDoc 注释
  - 为复杂逻辑添加内联注释
  - 文档化数据转换函数
  - _需求：所有_
