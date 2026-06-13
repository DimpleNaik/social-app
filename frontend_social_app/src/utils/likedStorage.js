import AsyncStorage from '@react-native-async-storage/async-storage';

const key = (userId) => `liked_posts_${userId}`;

export const getLikedPostIds = async (userId) => {
  const data = await AsyncStorage.getItem(key(userId));
  return new Set(data ? JSON.parse(data) : []);
};

export const saveLikedPostIds = async (userId, likedSet) => {
  await AsyncStorage.setItem(key(userId), JSON.stringify([...likedSet]));
};
