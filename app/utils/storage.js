// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@users_cache_v1';

export const saveUsersToStorage = async (users) => {
  try {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (e) {
    console.warn('Error saving users to storage', e);
  }
};

export const loadUsersFromStorage = async () => {
  try {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Error loading users from storage', e);
    return null;
  }
};
