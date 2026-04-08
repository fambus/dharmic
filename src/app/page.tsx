'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin } from 'lucide-react';
import { PanchangSummary } from '@/components/home/PanchangSummary';
import { FestivalHeroCard } from '@/components/home/FestivalHeroCard';
import { QuickActions } from '@/components/home/QuickActions';
import { UpcomingEvents } from '@/components/home/UpcomingEvents';
import { BlessingCard } from '@/components/home/BlessingCard';
import { StreakBadge } from '@/components/home/StreakBadge';
import { DeityOfDay } from '@/components/home/DeityOfDay';
import { LastNextFestival } from '@/components/home/LastNextFestival';
import { Skeleton } from '@/components/ui/Skeleton';
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { getFestivalsByDate, getUpcomingFestivals, getAllFestivals } from '@/data/festivals';
import { getPanchangForDate } from '@/data/panchang';
import { getToday, formatGregorianDate } from '@/lib/date-utils';
import { getTodayDeity, getTimeGreeting } from '@/lib/day-deity';
import { getDailyBlessing } from '@/lib/blessings';
import type { DailyPanchang } from '@/types/panchang';

const DEFAULT_PANCHANG: DailyPanchang = {
  date: '',
  day: 'सोमवार', dayEn: 'Monday',
  tithi: { name: 'प्रतिपदा', nameEn: 'Pratipada', paksha: 'शुक्ल', pakshaEn: 'Shukla', startTime: '06:00', endTime: '08:00' },
  nakshatra: 'अश्विनी', nakshatraEn: 'Ashwini',
  yoga: 'शुभ', yogaEn: 'Shubha',
  karana: 'बव', karanaEn: 'Bava',
  sunrise: '06:10', sunset: '18:42',
  moonrise: '14:20', moonset: '02:45',
  rahuKaal: '07:30-09:00', abhijitMuhurat: '11:55-12:43',
  hinduMonth: 'चैत्र', hinduMonthEn: 'Chaitra',
  hinduYear: 2083,
  season: 'वसन्त', seasonEn: 'Vasant',
  festivals: [], isAuspicious: true,
};

export default function HomePage() {
  const { preferences, isLoading } = useUserPreferences();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!isLoading && !preferences.isOnboarded) {
      router.push('/onboarding');
    }
  }, [isLoading, preferences.isOnboarded, router]);

  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] px-4 pt-6 pb-24">
        <Skeleton className="h-10 w-48 mb-4" variant="text" />
        <Skeleton className="h-32 w-full mb-4" variant="card" />
        <Skeleton className="h-40 w-full mb-4" variant="card" />
        <Skeleton className="h-24 w-full" variant="block" />
      </div>
    );
  }

  if (!preferences.isOnboarded) return null;

  const today = getToday();
  const dayDeity = getTodayDeity();
  const timeGreeting = getTimeGreeting();
  const blessing = getDailyBlessing(timeGreeting.period === 'morning' ? 'morning' : timeGreeting.period === 'evening' ? 'evening' : undefined);
  const panchang = getPanchangForDate(today) || DEFAULT_PANCHANG;
  const todaysFestivals = getFestivalsByDate(today);
  const upcoming = getUpcomingFestivals(today, 30);
  const mainFestival = todaysFestivals.length > 0 ? todaysFestivals[0] : null;

  // Find last festival (most recent past festival)
  const allFestivals = getAllFestivals();
  const pastFestivals = allFestivals.filter(f => f.date < today).sort((a, b) => b.date.localeCompare(a.date));
  const lastFestival = pastFestivals.length > 0 ? pastFestivals[0] : null;
  const nextFestival = upcoming.length > 0 ? upcoming[0] : null;

  const hinduDateStr = `${panchang.hinduMonth} ${panchang.tithi.paksha} ${panchang.tithi.name}, विक्रम संवत् ${panchang.hinduYear}`;

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: dayDeity.colorTheme.bgTint }}>
      {/* Header */}
      <div className="px-4 pt-5 pb-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold" style={{ color: dayDeity.colorTheme.primary }}>
                Dharmik
              </h1>
              <StreakBadge />
            </div>
            <p className="text-sm text-gray-500 font-hindi mt-0.5">{timeGreeting.greeting} 🙏</p>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-white px-2.5 py-1.5 rounded-full border border-gray-100">
            <MapPin className="w-3 h-3" style={{ color: dayDeity.colorTheme.primary }} />
            <span>{preferences.city}</span>
          </div>
        </div>
      </div>

      <div className="px-4">
        {/* Date */}
        <div className="text-center py-2">
          <p className="text-base font-semibold text-gray-800">{formatGregorianDate(new Date())}</p>
          <p className="text-xs font-hindi mt-0.5" style={{ color: dayDeity.colorTheme.primary }}>{hinduDateStr}</p>
        </div>

        {/* Daily Blessing */}
        <div className="mt-3">
          <BlessingCard dayDeity={dayDeity} blessing={blessing} />
        </div>

        {/* Festival or Last/Next */}
        <div className="mt-4">
          {mainFestival ? (
            <FestivalHeroCard festival={mainFestival} nextFestival={null} />
          ) : (
            <LastNextFestival lastFestival={lastFestival} nextFestival={nextFestival} />
          )}
        </div>

        {/* Deity of Day */}
        <DeityOfDay dayDeity={dayDeity} />

        {/* Panchang */}
        <div className="mt-4">
          <PanchangSummary panchang={panchang} />
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Upcoming */}
        <UpcomingEvents festivals={upcoming.filter(f => f.date !== today).slice(0, 10)} />
      </div>
    </div>
  );
}
