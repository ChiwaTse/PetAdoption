-- ============================================
-- PawPals 示例数据插入脚本
-- ============================================
-- 
-- 使用方法：
-- 1. 打开 Supabase 控制台
-- 2. 进入 SQL Editor
-- 3. 复制粘贴此脚本
-- 4. 点击 Run 执行
--
-- 注意：此脚本会插入 4 条示例宠物数据
-- ============================================

-- 插入示例宠物数据
INSERT INTO pets (
  name, 
  category, 
  breed, 
  age, 
  location, 
  distance, 
  image_url, 
  gender, 
  description, 
  vaccines, 
  neutered, 
  personality, 
  rescuer_name, 
  rescuer_type, 
  rescuer_avatar
) VALUES 
-- 宠物 1: Bailey (金毛)
(
  'Bailey',
  'dog',
  '金毛寻回犬',
  '3个月大',
  '旧金山, CA',
  '2.5英里',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDTgD2TXwxHGqXn4ODx9CaRA55GbANzk-bqBIzXpApUiVvk4uOxJqgagarsOeVZ6objxRCIFWnMqm5XWOzfz3mTWipoA2a1FyYclPJg_0L1f37RLaBtoCXk9azd9RgQ1tE4vCWWCVtm2piLy3jRnke79d0s-UsUKt0FueRkw6GMfg_IjHd70Uknl2MPONsg6km3cdMww7sgue__hTRxNMt5B9l5cCPDYGcl-m4iBfF8Gv2ugbogpl6LqnkVCRHx4SxGAjQhnVtc85OQ',
  'female',
  'Bailey是一只充满欢乐的小狗，正在寻找她的永远的家！她是从当地一家收容所救出的，从第一天起就展现出了满满的爱。以她的年纪来说，她非常聪明，已经开始进行基础的笼内训练了。她喜欢在公园里玩接球游戏，与其他狗狗和小孩相处得非常好。',
  true,
  true,
  '性格友好',
  '湾区动物救援站',
  '救助站 • 认证成员',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD2r4tosxllyu5F9fHemrSpCZKehCcXUY_otSlRgG4Plx4l-eRUnmHP_b_K7Xil20hfX81p9u6IeEOfJyO6jJEQ7N_SRytbXKP36fq6ojRxv8W87_dg1PD9jqXG4aXY6QnFy5lmCxtG0PppE45NUyt4AzdoaMgGxaHjGU7GiBw5p-j0vRXqxrEMke8iVZWVeGen-XttqQNQcp9bvD2XJIqQWp4V0oQobVIVGLp4TvTIU13bOxjrCO7dRXDmds0UYW5LITI32ofxmrMA'
),

-- 宠物 2: Coco (法斗)
(
  'Coco',
  'dog',
  '法斗',
  '2岁',
  '洛杉矶, CA',
  '1.5 km',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC8guQxwZyz-saiSBlUX7wQfgsxosT5_QBjZYytYd63WzTD6v6gtCFOpWitIOphzxDXyIdGu-XxTp8ZlrH0HpWGp0UOiyKfIVrpbseWybqPTpVSmmdJffPNH8qN98MXwS6ZHRochYKZcvDbarQHN2pU26I0A4sXB_SjlILx_HD5n5DWIgJk_UCgxfIuiNQGWtqtByjpwniJGXTFjcpm-oX0uwqJCRxUeuu_Tlf5SbEJ09IgZ5RsZx25oIzZuxxswYEKKYA_J7rnWfr8',
  'male',
  'Coco是一个温文尔雅的小伙子，他喜欢在阳光下打盹。他非常适合公寓生活，不需要太多运动。他与其他宠物相处融洽，是一个完美的伴侣。',
  true,
  true,
  '文静温和',
  '爱心收容所',
  '救援组织',
  'https://picsum.photos/id/101/200/200'
),

-- 宠物 3: Snowball (兔子)
(
  'Snowball',
  'rabbit',
  '安哥拉兔',
  '1岁',
  '圣何塞, CA',
  '0.8 km',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDqGeii5Q1IrRbZAkvkImj7Q69fb7hjMAL8oGQ53JTCp400RHv_4yyR2qxycTuPjV20ARLOeND3yD-hsbxbJfaMpO-pc-sVbadNXs0fpv-wH9SRntlepVUT-E_LQCk5_2IwpPxqhHPnLb2tPPWS7RqwiUPj3IHSV9VgiXtKU1fl7RZDf1iE9URv2MtWPNUnp-OwovDH47GED-xEK8mFYfYiaCGTEELtADwbys44q0dC4XUd8A3FYSMxd53W2q1pSPpgoKGS36zAqz6I',
  'female',
  '正如她的名字，Snowball像个雪球一样毛茸茸。她喜欢被抱着，也喜欢吃新鲜的蔬菜。她需要定期梳理毛发，但她非常享受这个过程。',
  false,
  true,
  '活泼好动',
  '小宠乐园',
  '独立救助人',
  'https://picsum.photos/id/102/200/200'
),

-- 宠物 4: Mittens (猫)
(
  'Mittens',
  'cat',
  '暹罗猫',
  '6个月',
  '旧金山, CA',
  '3.2 km',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDLSWbxBx0x_0yDPkTwEVnQdRbrq4UZX4d0tJr-kYJuyqzHjbdqwfRtFke2760SQjMvglOjrmXImXM7fxDBhS2blOQF9koLl8gnCgdWmhxR9yBqNJC0EFgePsHMpoTuK2sQppxXiYiNgo_D1aoTS7coarkW1OKySYAJdHrCCoS9ho7h3jMr4y-MhLayIy_WPn2wvFH8q7q9ydJLEAy8X_k3mLFblDlMPnVs6Pw2jBNzIr3R69_4v3sqCHKrSfhQt7baYgzyul1SwWEG',
  'female',
  'Mittens是一个好奇心极重的小家伙。她喜欢探索每一个角落，对一切都充满兴趣。她很聪明，已经学会了一些简单的技巧。她需要一个能给她足够关注和玩耍时间的家庭。',
  true,
  false,
  '好奇心强',
  '城市流浪猫',
  '公益组织',
  'https://picsum.photos/id/103/200/200'
);

-- 验证插入结果
SELECT 
  id,
  name,
  category,
  breed,
  location,
  created_at
FROM pets
ORDER BY created_at DESC;

-- 显示统计信息
SELECT 
  category,
  COUNT(*) as count
FROM pets
GROUP BY category
ORDER BY count DESC;
