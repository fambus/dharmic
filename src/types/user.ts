export interface NotificationPreferences {
  dailyPanchang: boolean;
  festivalReminder: boolean;
  vratReminder: boolean;
  morningMantra: boolean;
  eveningAarti: boolean;
}

export interface UserPreferences {
  isOnboarded: boolean;
  religion: string;
  community: string;
  subCommunity?: string;
  city: string;
  state: string;
  language: 'hi' | 'en';
  notifications: NotificationPreferences;
}

export interface BookmarkItem {
  id: string;
  type: 'aarti' | 'chalisa' | 'mantra' | 'katha' | 'festival';
  savedAt: string; // ISO date string
}

export interface SearchResult {
  id: string;
  type: 'aarti' | 'chalisa' | 'mantra' | 'katha' | 'festival';
  name: string;
  nameEn: string;
  description: string;
}
