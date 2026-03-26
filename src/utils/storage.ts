import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  PROFILE: '@pmh_profile',
  SAFETY_FLAGS: '@pmh_safety_flags',
  DAILY_LOGS: '@pmh_daily_logs',
  SETTINGS: '@pmh_settings',
  ONBOARDED: '@pmh_onboarded',
} as const;

export async function saveData<T>(key: string, data: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(data));
}

export async function loadData<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function removeData(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

export { KEYS };
