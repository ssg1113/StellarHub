import { createMMKV } from 'react-native-mmkv';
import type { AuthUser } from '@/features/auth/types';

const storage = createMMKV({
  id: 'stellarhub-storage',
});

export const STORAGE_KEYS = {
  USER: 'stellarhub_user',
  FAVOURITES: 'stellarhub_favourites',
  THEME_MODE: 'stellarhub_theme_mode',
} as const;

export function getJSON<T>(key: string): T | null {
  const raw = storage.getString(key);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setJSON<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}

export function remove(key: string): void {
  storage.remove(key);
}

// Only non-sensitive user profile metadata belongs in MMKV; tokens stay in Keychain.
export function saveUser(user: AuthUser): void {
  setJSON<AuthUser>(STORAGE_KEYS.USER, user);
}

export function loadUser(): AuthUser | null {
  return getJSON<AuthUser>(STORAGE_KEYS.USER);
}

export function clearUser(): void {
  remove(STORAGE_KEYS.USER);
}
