import { BookmarkItem } from '@/types';
import { STORAGE_KEYS } from '@/lib/constants';

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export function getBookmarks(): BookmarkItem[] {
  if (!isBrowser()) return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.bookmarks);
    if (stored) return JSON.parse(stored);
    return [];
  } catch {
    return [];
  }
}

export function addBookmark(item: BookmarkItem): void {
  if (!isBrowser()) return;
  const bookmarks = getBookmarks();
  if (!bookmarks.find(b => b.id === item.id && b.type === item.type)) {
    bookmarks.push(item);
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
  }
}

export function removeBookmark(id: string): void {
  if (!isBrowser()) return;
  const bookmarks = getBookmarks().filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
}

export function isBookmarked(id: string): boolean {
  return getBookmarks().some(b => b.id === id);
}
