export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          device_id: string;
          religion: string;
          community: string;
          city: string;
          state: string;
          language: string;
          is_onboarded: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          device_id: string;
          religion: string;
          community: string;
          city: string;
          state: string;
          language?: string;
          is_onboarded?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          device_id?: string;
          religion?: string;
          community?: string;
          city?: string;
          state?: string;
          language?: string;
          is_onboarded?: boolean;
          updated_at?: string;
        };
      };
      bookmarks: {
        Row: {
          id: string;
          device_id: string;
          item_id: string;
          item_type: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          device_id: string;
          item_id: string;
          item_type: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          device_id?: string;
          item_id?: string;
          item_type?: string;
        };
      };
      streaks: {
        Row: {
          id: string;
          device_id: string;
          current_streak: number;
          longest_streak: number;
          total_days: number;
          last_visit: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          device_id: string;
          current_streak?: number;
          longest_streak?: number;
          total_days?: number;
          last_visit?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          device_id?: string;
          current_streak?: number;
          longest_streak?: number;
          total_days?: number;
          last_visit?: string;
        };
      };
      notification_preferences: {
        Row: {
          id: string;
          device_id: string;
          daily_panchang: boolean;
          festival_reminder: boolean;
          vrat_reminder: boolean;
          morning_mantra: boolean;
          evening_aarti: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          device_id: string;
          daily_panchang?: boolean;
          festival_reminder?: boolean;
          vrat_reminder?: boolean;
          morning_mantra?: boolean;
          evening_aarti?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          device_id?: string;
          daily_panchang?: boolean;
          festival_reminder?: boolean;
          vrat_reminder?: boolean;
          morning_mantra?: boolean;
          evening_aarti?: boolean;
        };
      };
      samagri_checklist: {
        Row: {
          id: string;
          device_id: string;
          festival_id: string;
          item_name: string;
          is_checked: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          device_id: string;
          festival_id: string;
          item_name: string;
          is_checked?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          device_id?: string;
          festival_id?: string;
          item_name?: string;
          is_checked?: boolean;
        };
      };
      share_logs: {
        Row: {
          id: string;
          device_id: string;
          content_type: string;
          content_id: string;
          share_platform: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          device_id?: string;
          content_type: string;
          content_id: string;
          share_platform?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          device_id?: string;
          content_type?: string;
          content_id?: string;
          share_platform?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
