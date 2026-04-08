'use client';

import { useRouter } from 'next/navigation';
import { User, MapPin, Globe, Bell, RotateCcw, ChevronRight } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const { preferences, isLoading, updatePreferences, resetPreferences } = useUserPreferences();
  const router = useRouter();

  if (isLoading) {
    return (
      <PageContainer>
        <h1 className="text-lg font-bold text-gray-800 mb-4">Profile</h1>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-orange-100 rounded-xl" />
          ))}
        </div>
      </PageContainer>
    );
  }

  const toggleLanguage = () => {
    updatePreferences({
      language: preferences.language === 'hi' ? 'en' : 'hi',
    });
  };

  const handleReOnboard = () => {
    resetPreferences();
    router.push('/onboarding');
  };

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-4">Profile & Settings</h1>

      {/* User Info */}
      <Card className="p-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
            <User className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-800">
              {preferences.community.charAt(0).toUpperCase() + preferences.community.slice(1)} Family
            </p>
            <p className="text-xs text-gray-500">
              {preferences.religion.charAt(0).toUpperCase() + preferences.religion.slice(1)} &middot; {preferences.city}
            </p>
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <h3 className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">Preferences</h3>
      <Card className="mb-4 divide-y divide-orange-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <User className="w-4 h-4 text-orange-500" />
            <div>
              <p className="text-sm font-medium text-gray-800">Religion</p>
              <p className="text-xs text-gray-400">{preferences.religion}</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </div>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <User className="w-4 h-4 text-orange-500" />
            <div>
              <p className="text-sm font-medium text-gray-800">Community</p>
              <p className="text-xs text-gray-400">{preferences.community}</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </div>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-orange-500" />
            <div>
              <p className="text-sm font-medium text-gray-800">City</p>
              <p className="text-xs text-gray-400">{preferences.city}, {preferences.state}</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </div>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-orange-500" />
            <div>
              <p className="text-sm font-medium text-gray-800">Language</p>
              <p className="text-xs text-gray-400">{preferences.language === 'hi' ? 'Hindi' : 'English'}</p>
            </div>
          </div>
          <button
            onClick={toggleLanguage}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium transition-colors',
              'bg-orange-100 text-orange-600 hover:bg-orange-200'
            )}
          >
            {preferences.language === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
          </button>
        </div>
      </Card>

      {/* Notifications */}
      <h3 className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">Notifications</h3>
      <Card className="mb-4 divide-y divide-orange-50">
        {[
          { key: 'dailyPanchang' as const, label: 'Daily Panchang', desc: 'Morning summary at 6 AM' },
          { key: 'festivalReminder' as const, label: 'Festival Alerts', desc: 'Day before festival' },
          { key: 'vratReminder' as const, label: 'Vrat Reminders', desc: 'Fasting day alerts' },
          { key: 'morningMantra' as const, label: 'Morning Mantra', desc: 'Daily mantra notification' },
          { key: 'eveningAarti' as const, label: 'Evening Aarti', desc: 'Sunset aarti reminder' },
        ].map((item) => (
          <div key={item.key} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-orange-500" />
              <div>
                <p className="text-sm font-medium text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
            </div>
            <button
              onClick={() =>
                updatePreferences({
                  notifications: {
                    ...preferences.notifications,
                    [item.key]: !preferences.notifications[item.key],
                  },
                })
              }
              className={cn(
                'w-10 h-6 rounded-full transition-colors relative',
                preferences.notifications[item.key] ? 'bg-orange-500' : 'bg-gray-200'
              )}
            >
              <div
                className={cn(
                  'w-5 h-5 bg-white rounded-full shadow absolute top-0.5 transition-transform',
                  preferences.notifications[item.key] ? 'translate-x-4' : 'translate-x-0.5'
                )}
              />
            </button>
          </div>
        ))}
      </Card>

      {/* Actions */}
      <Card className="p-4 mb-4">
        <button
          onClick={handleReOnboard}
          className="flex items-center gap-3 w-full text-left"
        >
          <RotateCcw className="w-4 h-4 text-red-400" />
          <div>
            <p className="text-sm font-medium text-red-600">Reset & Re-onboard</p>
            <p className="text-xs text-gray-400">Start fresh with new preferences</p>
          </div>
        </button>
      </Card>

      {/* App Info */}
      <div className="text-center py-6">
        <p className="text-lg font-bold text-orange-600">🙏 Dharmik</p>
        <p className="text-xs text-gray-400 mt-1">Version 1.0.0</p>
        <p className="text-xs text-gray-400">Your Personalized Religious Companion</p>
      </div>
    </PageContainer>
  );
}
