# 🚀 快速开始：插入测试数据

## 📋 3 步完成数据插入

### 步骤 1: 打开 Supabase SQL Editor

1. 访问你的 Supabase 项目：https://supabase.com/dashboard
2. 选择你的项目（kbljomglnuzewndzxcpr）
3. 点击左侧菜单的 **SQL Editor**

### 步骤 2: 复制并运行 SQL 脚本

1. 打开文件：`scripts/insert-sample-data.sql`
2. **全选并复制**所有内容（Ctrl+A, Ctrl+C）
3. 在 SQL Editor 中**粘贴**（Ctrl+V）
4. 点击右下角的 **Run** 按钮（或按 Ctrl+Enter）

### 步骤 3: 验证数据

你应该看到：
- ✅ 4 条宠物记录被插入
- ✅ 查询结果显示所有宠物信息
- ✅ 统计信息显示各类别数量

---

## 🎯 预期结果

### 插入的数据：

1. **Bailey** - 金毛寻回犬 🐕
   - 3个月大，女生
   - 性格友好

2. **Coco** - 法斗 🐶
   - 2岁，男生
   - 文静温和

3. **Snowball** - 安哥拉兔 🐰
   - 1岁，女生
   - 活泼好动

4. **Mittens** - 暹罗猫 🐱
   - 6个月，女生
   - 好奇心强

### 统计信息：
- 狗狗：2 只
- 猫咪：1 只
- 兔子：1 只

---

## ✅ 验证数据已插入

### 方法 1: 在 SQL Editor 中查询

```sql
SELECT * FROM pets ORDER BY created_at DESC;
```

### 方法 2: 在 Table Editor 中查看

1. 点击左侧菜单的 **Table Editor**
2. 选择 **pets** 表
3. 查看所有记录

### 方法 3: 运行测试脚本

```bash
npm run test:services
```

现在应该能看到 4 只宠物了！

---

## 🖼️ 关于图片

### 当前方案：使用外部链接

**图片来源**:
- Google 图片链接（Bailey, Coco, Snowball, Mittens）
- Picsum 占位图（救助者头像）

**优点**:
- ✅ 立即可用
- ✅ 无需上传
- ✅ 适合开发测试

**注意**:
- 图片链接已包含在 SQL 脚本中
- 无需额外操作
- 图片会自动显示在应用中

---

## 🔧 故障排除

### 问题 1: "duplicate key value violates unique constraint"

**原因**: 数据已经存在

**解决方案**: 先清空表再插入

```sql
-- 清空 pets 表
DELETE FROM pets;

-- 然后重新运行插入脚本
```

### 问题 2: "relation 'pets' does not exist"

**原因**: 表还没创建

**解决方案**: 先运行迁移脚本

```sql
-- 运行 migrations/001_initial_schema.sql
```

### 问题 3: 图片不显示

**原因**: 可能是网络问题或链接失效

**解决方案**: 
- 检查网络连接
- 或使用 Picsum 占位图：`https://picsum.photos/400/300`

---

## 📊 下一步

数据插入成功后：

1. ✅ **运行测试脚本**
   ```bash
   npm run test:services
   ```
   应该能看到 4 只宠物

2. ✅ **启动开发服务器**
   ```bash
   npm run dev
   ```
   在浏览器中查看应用

3. ✅ **继续任务 11-12**
   - 迁移 App.tsx
   - 更新页面组件
   - 测试所有功能

---

## 💡 提示

### 如果你想添加更多宠物

复制 SQL 脚本中的一个宠物记录，修改信息后插入：

```sql
INSERT INTO pets (
  name, category, breed, age, location, distance,
  image_url, gender, description, vaccines, neutered,
  personality, rescuer_name, rescuer_type, rescuer_avatar
) VALUES (
  '你的宠物名字',
  'dog',  -- 或 'cat', 'rabbit', 'other'
  '品种',
  '年龄',
  '位置',
  '距离',
  '图片URL',
  'male',  -- 或 'female'
  '描述',
  true,    -- 是否接种疫苗
  true,    -- 是否绝育
  '性格',
  '救助者名称',
  '救助者类型',
  '救助者头像URL'
);
```

---

## 🎉 完成！

数据插入成功后，你就可以：
- ✅ 看到真实的宠物数据
- ✅ 测试所有功能
- ✅ 继续 UI 集成

**准备好了吗？去 Supabase 插入数据吧！** 🚀
