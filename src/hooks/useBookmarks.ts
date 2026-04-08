'use client';

import { useState, useEffect, useCallback } from 'react';
import { BookmarkItem } from '@/types';
import * as bookmarkStore from '@/store/bookmarks';
import { syncBookmarkToCloud, pullBookmarksFromCloud } from '@/store/supabase-sync';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const localBookmarks = bookmarkStore.getBookmarks();
    setBookmarks(localBookmarks);
    setIsLoading(false);

    // If local is empty, try pulling from cloud
    if (localBookmarks.length === 0) {
      pullBookmarksFromCloud().then(cloudBookmarks => {
        if (cloudBookmarks && cloudBookmarks.length > 0) {
          cloudBookmarks.forEach(b => bookmarkStore.addBookmark(b));
          setBookmarks(bookmarkStore.getBookmarks());
        }
      });
    }
  }, []);

  const addBookmark = useCallback((item: Omit<BookmarkItem, 'savedAt'>) => {
    const newItem: BookmarkItem = { ...item, savedAt: new Date().toISOString() };
    bookmarkStore.addBookmark(newItem);
    setBookmarks(bookmarkStore.getBookmarks());
    // Sync to cloud
    syncBookmarkToCloud(newItem, 'add');
  }, []);

  const removeBookmark = useCallback((id: string) => {
    const item = bookmarks.find(b => b.id === id);
    bookmarkStore.removeBookmark(id);
    setBookmarks(bookmarkStore.getBookmarks());
    // Sync to cloud
    if (item) syncBookmarkToCloud(item, 'remove');
  }, [bookmarks]);

  const isBookmarked = useCallback((id: string) => {
    return bookmarks.some(b => b.id === id);
  }, [bookmarks]);

  return { bookmarks, isLoading, addBookmark, removeBookmark, isBookmarked };
}
