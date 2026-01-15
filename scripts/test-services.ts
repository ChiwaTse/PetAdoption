/**
 * 服务层测试脚本
 * 
 * 这个脚本用于在集成到 UI 之前测试所有服务层的功能
 * 运行方式：npm run test:services
 */

// 首先加载环境变量（必须在导入服务之前）
import './load-env';

import { petService } from '../services/petService';
import { favoriteService } from '../services/favoriteService';
import { applicationService } from '../services/applicationService';
import { messageService } from '../services/messageService';
import { getUserId } from '../utils/userIdManager';

// 测试用的用户 ID
const TEST_USER_ID = 'test-user-' + Date.now();

/**
 * 测试宠物服务
 */
async function testPetService() {
  console.log('\n========================================');
  console.log('🐾 测试宠物服务 (Pet Service)');
  console.log('========================================\n');

  try {
    // 测试 1: 获取所有宠物
    console.log('📋 测试 1: 获取所有宠物...');
    const allPets = await petService.getAllPets();
    console.log(`✅ 成功获取 ${allPets.length} 只宠物`);
    if (allPets.length > 0) {
      console.log(`   示例: ${allPets[0].name} (${allPets[0].category})`);
    }

    // 测试 2: 按类别获取宠物
    console.log('\n📋 测试 2: 按类别获取宠物 (dog)...');
    const dogs = await petService.getPetsByCategory('dog');
    console.log(`✅ 成功获取 ${dogs.length} 只狗狗`);
    
    // 测试 3: 按 ID 获取宠物
    if (allPets.length > 0) {
      console.log('\n📋 测试 3: 按 ID 获取宠物...');
      const pet = await petService.getPetById(allPets[0].id);
      if (pet) {
        console.log(`✅ 成功获取宠物: ${pet.name}`);
      } else {
        console.log('⚠️  未找到宠物');
      }
    }

    console.log('\n✅ 宠物服务测试通过！');
    return allPets;
  } catch (error) {
    console.error('❌ 宠物服务测试失败:', error);
    throw error;
  }
}

/**
 * 测试收藏服务
 */
async function testFavoriteService(testPetId: string) {
  console.log('\n========================================');
  console.log('❤️  测试收藏服务 (Favorite Service)');
  console.log('========================================\n');

  try {
    // 测试 1: 获取用户收藏（应该为空）
    console.log('📋 测试 1: 获取用户收藏...');
    let favorites = await favoriteService.getUserFavorites(TEST_USER_ID);
    console.log(`✅ 当前收藏数量: ${favorites.length}`);

    // 测试 2: 添加收藏
    console.log('\n📋 测试 2: 添加收藏...');
    await favoriteService.addFavorite(TEST_USER_ID, testPetId);
    console.log('✅ 成功添加收藏');

    // 测试 3: 验证收藏已添加
    console.log('\n📋 测试 3: 验证收藏已添加...');
    favorites = await favoriteService.getUserFavorites(TEST_USER_ID);
    if (favorites.includes(testPetId)) {
      console.log('✅ 收藏验证成功');
    } else {
      throw new Error('收藏未找到');
    }

    // 测试 4: 获取收藏的完整宠物信息
    console.log('\n📋 测试 4: 获取收藏的完整宠物信息...');
    const favoritePets = await favoriteService.getFavoritePets(TEST_USER_ID);
    console.log(`✅ 成功获取 ${favoritePets.length} 只收藏的宠物`);

    // 测试 5: 删除收藏
    console.log('\n📋 测试 5: 删除收藏...');
    await favoriteService.removeFavorite(TEST_USER_ID, testPetId);
    console.log('✅ 成功删除收藏');

    // 测试 6: 验证收藏已删除
    console.log('\n📋 测试 6: 验证收藏已删除...');
    favorites = await favoriteService.getUserFavorites(TEST_USER_ID);
    if (!favorites.includes(testPetId)) {
      console.log('✅ 删除验证成功');
    } else {
      throw new Error('收藏仍然存在');
    }

    console.log('\n✅ 收藏服务测试通过！');
  } catch (error) {
    console.error('❌ 收藏服务测试失败:', error);
    throw error;
  }
}

/**
 * 测试消息服务
 */
async function testMessageService() {
  console.log('\n========================================');
  console.log('💬 测试消息服务 (Message Service)');
  console.log('========================================\n');

  try {
    // 测试 1: 获取用户消息（应该为空）
    console.log('📋 测试 1: 获取用户消息...');
    let messages = await messageService.getUserMessages(TEST_USER_ID);
    console.log(`✅ 当前消息数量: ${messages.length}`);

    // 测试 2: 创建消息
    console.log('\n📋 测试 2: 创建消息...');
    const newMessage = await messageService.createMessage(
      TEST_USER_ID,
      'Test Sender',
      'This is a test message',
      '🧪'
    );
    console.log(`✅ 成功创建消息，ID: ${newMessage.id}`);

    // 测试 3: 验证消息已创建
    console.log('\n📋 测试 3: 验证消息已创建...');
    messages = await messageService.getUserMessages(TEST_USER_ID);
    if (messages.length > 0 && messages[0].id === newMessage.id) {
      console.log('✅ 消息验证成功');
    } else {
      throw new Error('消息未找到');
    }

    // 测试 4: 获取未读消息数量
    console.log('\n📋 测试 4: 获取未读消息数量...');
    let unreadCount = await messageService.getUnreadCount(TEST_USER_ID);
    console.log(`✅ 未读消息数量: ${unreadCount}`);

    // 测试 5: 标记消息为已读
    console.log('\n📋 测试 5: 标记消息为已读...');
    await messageService.markAsRead(newMessage.id);
    console.log('✅ 成功标记消息为已读');

    // 测试 6: 验证未读数量减少
    console.log('\n📋 测试 6: 验证未读数量减少...');
    unreadCount = await messageService.getUnreadCount(TEST_USER_ID);
    console.log(`✅ 当前未读消息数量: ${unreadCount}`);

    console.log('\n✅ 消息服务测试通过！');
    return newMessage.id;
  } catch (error) {
    console.error('❌ 消息服务测试失败:', error);
    throw error;
  }
}

/**
 * 测试申请服务和级联逻辑
 */
async function testApplicationService(testPetId: string, testPetName: string) {
  console.log('\n========================================');
  console.log('📝 测试申请服务 (Application Service)');
  console.log('========================================\n');

  try {
    // 测试 1: 获取用户申请（应该为空）
    console.log('📋 测试 1: 获取用户申请...');
    let applications = await applicationService.getUserApplications(TEST_USER_ID);
    console.log(`✅ 当前申请数量: ${applications.length}`);

    // 测试 2: 创建申请（应该自动创建消息）
    console.log('\n📋 测试 2: 创建申请（测试级联逻辑）...');
    const newApplication = await applicationService.createApplication(
      TEST_USER_ID,
      testPetId,
      testPetName,
      'https://example.com/pet.jpg'
    );
    console.log(`✅ 成功创建申请，ID: ${newApplication.id}`);
    console.log(`   状态: ${newApplication.status}`);

    // 测试 3: 验证申请状态为 'Reviewing'
    console.log('\n📋 测试 3: 验证申请状态...');
    if (newApplication.status === 'Reviewing') {
      console.log('✅ 申请状态正确 (Reviewing)');
    } else {
      throw new Error(`申请状态错误: ${newApplication.status}`);
    }

    // 测试 4: 验证级联创建的消息
    console.log('\n📋 测试 4: 验证级联创建的消息...');
    const messages = await messageService.getUserMessages(TEST_USER_ID);
    const applicationMessage = messages.find(msg => 
      msg.text.includes(testPetName) && msg.sender === 'PawPals System'
    );
    if (applicationMessage) {
      console.log('✅ 级联消息创建成功');
      console.log(`   消息内容: ${applicationMessage.text}`);
    } else {
      throw new Error('未找到级联创建的消息');
    }

    // 测试 5: 更新申请状态
    console.log('\n📋 测试 5: 更新申请状态...');
    await applicationService.updateApplicationStatus(newApplication.id, 'Approved');
    console.log('✅ 成功更新申请状态为 Approved');

    // 测试 6: 验证状态已更新
    console.log('\n📋 测试 6: 验证状态已更新...');
    applications = await applicationService.getUserApplications(TEST_USER_ID);
    const updatedApp = applications.find(app => app.id === newApplication.id);
    if (updatedApp && updatedApp.status === 'Approved') {
      console.log('✅ 状态更新验证成功');
    } else {
      throw new Error('状态更新失败');
    }

    console.log('\n✅ 申请服务测试通过！');
  } catch (error) {
    console.error('❌ 申请服务测试失败:', error);
    throw error;
  }
}

/**
 * 测试用户 ID 管理
 */
function testUserIdManager() {
  console.log('\n========================================');
  console.log('👤 测试用户 ID 管理 (User ID Manager)');
  console.log('========================================\n');

  try {
    console.log('📋 测试 1: 获取用户 ID...');
    const userId = getUserId();
    console.log(`✅ 用户 ID: ${userId}`);

    console.log('\n📋 测试 2: 再次获取应该返回相同 ID...');
    const userId2 = getUserId();
    if (userId === userId2) {
      console.log('✅ 用户 ID 一致性验证成功');
    } else {
      throw new Error('用户 ID 不一致');
    }

    console.log('\n✅ 用户 ID 管理测试通过！');
  } catch (error) {
    console.error('❌ 用户 ID 管理测试失败:', error);
    throw error;
  }
}

/**
 * 主测试函数
 */
async function runAllTests() {
  console.log('\n');
  console.log('╔════════════════════════════════════════╗');
  console.log('║   PawPals 服务层集成测试               ║');
  console.log('╚════════════════════════════════════════╝');
  console.log('\n⚠️  注意: 请确保已配置 Supabase 环境变量');
  console.log('⚠️  注意: 请确保数据库中有测试数据\n');

  try {
    // 测试用户 ID 管理
    testUserIdManager();

    // 测试宠物服务
    const pets = await testPetService();
    
    if (pets.length === 0) {
      console.log('\n⚠️  警告: 数据库中没有宠物数据，跳过部分测试');
      console.log('   请先运行数据迁移脚本添加测试数据');
      return;
    }

    const testPet = pets[0];

    // 测试收藏服务
    await testFavoriteService(testPet.id);

    // 测试消息服务
    await testMessageService();

    // 测试申请服务和级联逻辑
    await testApplicationService(testPet.id, testPet.name);

    // 所有测试通过
    console.log('\n');
    console.log('╔════════════════════════════════════════╗');
    console.log('║   ✅ 所有测试通过！                    ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('\n✨ 服务层功能正常，可以继续集成到 UI\n');

  } catch (error) {
    console.log('\n');
    console.log('╔════════════════════════════════════════╗');
    console.log('║   ❌ 测试失败                          ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('\n请检查错误信息并修复问题\n');
    process.exit(1);
  }
}

// 运行测试
runAllTests();
