'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Chip } from '@/components/ui/Chip';
import { Badge } from '@/components/ui/Badge';
import { getFestivalsForMonth, type FestivalSummary } from '@/data/festivals';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const FILTER_OPTIONS = ['all', 'festival', 'vrat', 'jayanti', 'ekadashi', 'purnima'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  const festivals = useMemo(
    () => getFestivalsForMonth(year, month + 1),
    [year, month]
  );

  const filteredFestivals = useMemo(
    () =>
      filter === 'all'
        ? festivals
        : festivals.filter((f) => f.type === filter),
    [festivals, filter]
  );

  const festivalsByDate = useMemo(() => {
    const map: Record<string, FestivalSummary[]> = {};
    filteredFestivals.forEach((f) => {
      const day = f.date;
      if (!map[day]) map[day] = [];
      map[day].push(f);
    });
    return map;
  }, [filteredFestivals]);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
    setSelectedDate(null);
  };

  const goToToday = () => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
    setSelectedDate(null);
  };

  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const selectedFestivals = selectedDate ? festivalsByDate[selectedDate] || [] : [];

  const dotColor = (type: string) => {
    switch (type) {
      case 'festival': return 'bg-orange-500';
      case 'vrat': return 'bg-green-500';
      case 'jayanti': return 'bg-blue-500';
      case 'ekadashi': return 'bg-purple-500';
      case 'purnima': return 'bg-amber-500';
      case 'amavasya': return 'bg-gray-500';
      case 'pradosh': return 'bg-indigo-500';
      case 'sankranti': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-4">Calendar</h1>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-4">
        {FILTER_OPTIONS.map((f) => (
          <Chip
            key={f}
            label={f.charAt(0).toUpperCase() + f.slice(1)}
            active={filter === f}
            onClick={() => setFilter(f)}
          />
        ))}
      </div>

      {/* Month Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="w-8 h-8 rounded-full bg-white border border-orange-100 flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-800">
            {MONTHS[month]} {year}
          </h2>
          <button onClick={goToToday} className="text-xs text-orange-500 mt-0.5">
            Today
          </button>
        </div>
        <button onClick={nextMonth} className="w-8 h-8 rounded-full bg-white border border-orange-100 flex items-center justify-center">
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs font-medium text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="h-12" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const dayFestivals = festivalsByDate[dateStr] || [];
          const isToday = dateStr === todayStr;
          const isSelected = dateStr === selectedDate;

          return (
            <button
              key={day}
              onClick={() => setSelectedDate(dateStr === selectedDate ? null : dateStr)}
              className={cn(
                'h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors relative',
                isToday && 'bg-orange-500 text-white',
                isSelected && !isToday && 'bg-orange-100',
                !isToday && !isSelected && 'hover:bg-orange-50'
              )}
            >
              <span className={cn('text-sm font-medium', !isToday && 'text-gray-700')}>
                {day}
              </span>
              {dayFestivals.length > 0 && (
                <div className="flex gap-0.5">
                  {dayFestivals.slice(0, 3).map((f, idx) => (
                    <div
                      key={idx}
                      className={cn('w-1.5 h-1.5 rounded-full', isToday ? 'bg-white' : dotColor(f.type))}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Day Detail */}
      {selectedDate && (
        <div className="bg-white rounded-2xl border border-orange-100 p-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </h3>
          {selectedFestivals.length === 0 ? (
            <p className="text-sm text-gray-400">No observances on this day</p>
          ) : (
            <div className="space-y-2">
              {selectedFestivals.map((f) => (
                <Link key={f.id} href={`/festival/${f.id}`}>
                  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-orange-50 transition-colors">
                    <div
                      className="w-8 h-8 rounded-lg"
                      style={{
                        background: `linear-gradient(135deg, ${f.gradient.from}, ${f.gradient.to})`,
                      }}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{f.nameEn}</p>
                      <p className="text-xs text-gray-400 font-hindi">{f.name}</p>
                    </div>
                    <Badge variant={f.type as any}>{f.type}</Badge>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </PageContainer>
  );
}
