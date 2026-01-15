# 🚀 快速测试指南

## 一键测试命令

```bash
npm run test:services
```

## 如果测试失败，检查这些：

### 1️⃣ 环境变量 (`.env.local`)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 2️⃣ 数据库表是否创建？
在 Supabase 控制台运行：`migrations/001_initial_schema.sql`

### 3️⃣ 是否有测试数据？
至少需要一些宠物数据。可以：
- 在 Supabase 控制台手动插入
- 或者跳过需要宠物数据的测试（脚本会自动跳过）

## 测试通过后

✅ 所有服务层功能正常
✅ 可以安全地继续任务 10-12（UI 集成）
✅ 底层逻辑已验证，集成时更有信心

## 需要帮助？

查看详细文档：
- `TESTING_CHECKPOINT.md` - 完整的测试说明
- `scripts/README.md` - 测试脚本详细文档
