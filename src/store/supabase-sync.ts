/**
 * Supabase Sync Layer
 * localStorage = fast primary store (works offline)
 * Supabase = cloud backup (syncs in background)
 *
 * Strategy: Write locally first → sync to Supabase async
 * On first load: if localStorage empty, try pulling from Supabase
 */

import { supabase } from '@/lib/supabase';
import { getDeviceId } from '@/lib/device-id';
import type { UserPreferences, BookmarkItem } from '@/types';
import type { StreakData } from '@/lib/streaks';

// ============================================
// PROFILES (User Preferences)
// ============================================
export async function syncPreferencesToCloud(prefs: UserPreferences): Promise<void> {
  const deviceId = getDeviceId();
  if (!deviceId) return;

  try {
    await supabase.from('profiles').upsert({
      device_id: deviceId,
      religion: prefs.religion,
      community: prefs.community,
      city: prefs.city,
      state: prefs.state,
      language: prefs.language,
      is_onboarded: prefs.isOnboarded,
    }, { onConflict: 'device_id' });
  } catch (e) {
    console.warn('[Supabase] Failed to sync preferences:', e);
  }
}

export async function pullPreferencesFromCloud(): Promise<UserPreferences | null> {
  const deviceId = getDeviceId();
  if (!deviceId) return null;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('device_id', deviceId)
      .single();

    if (error || !data) return null;

    return {
      isOnboarded: data.is_onboarded,
      religion: data.religion,
      community: data.community,
      city: data.city,
      state: data.state,
      language: data.language as 'hi' | 'en',
      notifications: {
        dailyPanchang: true,
        festivalReminder: true,
        vratReminder: true,
        morningMantra: false,
        eveningAarti: false,
      },
    };
  } catch {
    return null;
  }
}

// ============================================
// BOOKMARKS
// ============================================
export async function syncBookmarkToCloud(item: BookmarkItem, action: 'add' | 'remove'): Promise<void> {
  const deviceId = getDeviceId();
  if (!deviceId) return;

  try {
    if (action === 'add') {
      await supabase.from('bookmarks').upsert({
        device_id: deviceId,
        item_id: item.id,
        item_type: item.type,
      }, { onConflict: 'device_id,item_id,item_type' });
    } else {
      await supabase.from('bookmarks')
        .delete()
        .eq('device_id', deviceId)
        .eq('item_id', item.id);
    }
  } catch (e) {
    console.warn('[Supabase] Failed to sync bookmark:', e);
  }
}

export async function pullBookmarksFromCloud(): Promise<BookmarkItem[] | null> {
  const deviceId = getDeviceId();
  if (!deviceId) return null;

  try {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('device_id', deviceId);

    if (error || !data) return null;

    return data.map(row => ({
      id: row.item_id,
      type: row.item_type as BookmarkItem['type'],
      savedAt: row.created_at,
    }));
  } catch {
    return null;
  }
}

// ============================================
// STREAKS
// ============================================
export async function syncStreakToCloud(streak: StreakData): Promise<void> {
  const deviceId = getDeviceId();
  if (!deviceId) return;

  try {
    await supabase.from('streaks').upsert({
      device_id: deviceId,
      current_streak: streak.currentStreak,
      longest_streak: streak.longestStreak,
      total_days: streak.totalDays,
      last_visit: streak.lastVisitDate,
    }, { onConflict: 'device_id' });
  } catch (e) {
    console.warn('[Supabase] Failed to sync streak:', e);
  }
}

export async function pullStreakFromCloud(): Promise<StreakData | null> {
  const deviceId = getDeviceId();
  if (!deviceId) return null;

  try {
    const { data, error } = await supabase
      .from('streaks')
      .select('*')
      .eq('device_id', deviceId)
      .single();

    if (error || !data) return null;

    return {
      currentStreak: data.current_streak,
      longestStreak: data.longest_streak,
      totalDays: data.total_days,
      lastVisitDate: data.last_visit,
      milestones: [],
    };
  } catch {
    return null;
  }
}

// ============================================
// NOTIFICATION PREFERENCES
// ============================================
export async function syncNotificationsToCloud(
  notifications: UserPreferences['notifications']
): Promise<void> {
  const deviceId = getDeviceId();
  if (!deviceId) return;

  try {
    await supabase.from('notification_preferences').upsert({
      device_id: deviceId,
      daily_panchang: notifications.dailyPanchang,
      festival_reminder: notifications.festivalReminder,
      vrat_reminder: notifications.vratReminder,
      morning_mantra: notifications.morningMantra,
      evening_aarti: notifications.eveningAarti,
    }, { onConflict: 'device_id' });
  } catch (e) {
    console.warn('[Supabase] Failed to sync notifications:', e);
  }
}

// ============================================
// SHARE LOGGING (analytics only — fire and forget)
// ============================================
export async function logShare(
  contentType: string,
  contentId: string,
  platform: string
): Promise<void> {
  const deviceId = getDeviceId();

  try {
    await supabase.from('share_logs').insert({
      device_id: deviceId || 'anonymous',
      content_type: contentType,
      content_id: contentId,
      share_platform: platform,
    });
  } catch {
    // silent — analytics only
  }
}
