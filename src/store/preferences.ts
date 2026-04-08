import { UserPreferences } from '@/types';
import { STORAGE_KEYS, DEFAULT_PREFERENCES } from '@/lib/constants';

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export function getPreferences(): UserPreferences {
  if (!isBrowser()) return DEFAULT_PREFERENCES as UserPreferences;
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.preferences);
    if (stored) return JSON.parse(stored);
    return DEFAULT_PREFERENCES as UserPreferences;
  } catch {
    return DEFAULT_PREFERENCES as UserPreferences;
  }
}

export function setPreferences(partial: Partial<UserPreferences>): void {
  if (!isBrowser()) return;
  try {
    const current = getPreferences();
    const updated = { ...current, ...partial };
    localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save preferences', e);
  }
}

export function clearPreferences(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(STORAGE_KEYS.preferences);
}
