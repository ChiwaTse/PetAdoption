
export type PetCategory = 'all' | 'dog' | 'cat' | 'rabbit' | 'other';

export interface Pet {
  id: string;
  name: string;
  category: PetCategory;
  breed: string;
  age: string;
  location: string;
  distance: string;
  imageUrl: string;
  gender: 'male' | 'female';
  description: string;
  vaccines: boolean;
  neutered: boolean;
  personality: string;
  rescuer: {
    name: string;
    type: string;
    avatar: string;
  };
}

export interface AdoptionApplication {
  id: string;
  petId: string;
  petName: string;
  petImage: string;
  date: string;
  status: 'Reviewing' | 'Approved' | 'Rejected';
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
  isRead: boolean;
  avatar?: string;
}

export type PageType = 'welcome' | 'home' | 'detail' | 'apply' | 'profile' | 'favorites' | 'applications' | 'messages';

// ============================================================================
// 数据库类型定义（与 Supabase 表结构对应）
// ============================================================================

/**
 * 数据库中的宠物表行类型
 */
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

/**
 * 数据库中的收藏表行类型
 */
export interface DbFavorite {
  id: string;
  user_id: string;
  pet_id: string;
  created_at: string;
}

/**
 * 数据库中的申请表行类型
 */
export interface DbApplication {
  id: string;
  user_id: string;
  pet_id: string;
  pet_name: string;
  pet_image: string;
  status: 'Reviewing' | 'Approved' | 'Rejected';
  created_at: string;
  updated_at: string;
}

/**
 * 数据库中的消息表行类型
 */
export interface DbMessage {
  id: string;
  user_id: string;
  sender: string;
  text: string;
  is_read: boolean;
  avatar: string | null;
  created_at: string;
}

// ============================================================================
// 数据转换函数
// ============================================================================

/**
 * 将数据库宠物对象转换为应用程序宠物对象
 */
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

/**
 * 将应用程序宠物对象转换为数据库宠物对象（用于插入）
 */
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

/**
 * 将数据库申请对象转换为应用程序申请对象
 */
export function dbApplicationToApplication(dbApp: DbApplication): AdoptionApplication {
  return {
    id: dbApp.id,
    petId: dbApp.pet_id,
    petName: dbApp.pet_name,
    petImage: dbApp.pet_image,
    date: dbApp.created_at,
    status: dbApp.status
  };
}

/**
 * 将数据库消息对象转换为应用程序消息对象
 */
export function dbMessageToMessage(dbMsg: DbMessage): Message {
  return {
    id: dbMsg.id,
    sender: dbMsg.sender,
    text: dbMsg.text,
    time: dbMsg.created_at,
    isRead: dbMsg.is_read,
    avatar: dbMsg.avatar || undefined
  };
}
