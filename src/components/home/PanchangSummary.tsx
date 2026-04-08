'use client';
import { Sunrise, Sunset, Moon, Clock, Star, Sun } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { formatTime } from '@/lib/date-utils';
import type { DailyPanchang } from '@/types/panchang';

interface PanchangSummaryProps {
  panchang: DailyPanchang;
}

export function PanchangSummary({ panchang }: PanchangSummaryProps) {
  const items = [
    { icon: Moon, label: 'Tithi', value: panchang.tithi.nameEn, valueHi: panchang.tithi.name },
    { icon: Star, label: 'Nakshatra', value: panchang.nakshatraEn, valueHi: panchang.nakshatra },
    { icon: Sunrise, label: 'Sunrise', value: formatTime(panchang.sunrise) },
    { icon: Sunset, label: 'Sunset', value: formatTime(panchang.sunset) },
    { icon: Clock, label: 'Rahu Kaal', value: panchang.rahuKaal },
    { icon: Sun, label: 'Yoga', value: panchang.yogaEn, valueHi: panchang.yoga },
  ];

  return (
    <Card className="mx-0">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Today&apos;s Panchang</h3>
        <div className="grid grid-cols-3 gap-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex flex-col items-center text-center gap-1 p-2 rounded-xl bg-orange-50/50">
                <Icon className="w-4 h-4 text-orange-500" />
                <span className="text-[10px] text-gray-400 uppercase tracking-wide">{item.label}</span>
                <span className="text-xs font-medium text-gray-700">{item.value}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
