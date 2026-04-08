'use client';
import { MapPin } from 'lucide-react';

interface HeaderProps {
  city?: string;
}

export function Header({ city = 'Jaipur' }: HeaderProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { hi: '\u0936\u0941\u092D \u092A\u094D\u0930\u092D\u093E\u0924', en: 'Good Morning' };
    if (hour < 17) return { hi: '\u0936\u0941\u092D \u0926\u094B\u092A\u0939\u0930', en: 'Good Afternoon' };
    return { hi: '\u0936\u0941\u092D \u0938\u0902\u0927\u094D\u092F\u093E', en: 'Good Evening' };
  };

  const greeting = getGreeting();

  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div>
        <h1 className="text-xl font-bold text-orange-600">Dharmik</h1>
        <p className="text-sm text-gray-500 font-hindi">{greeting.hi}</p>
      </div>
      <div className="flex items-center gap-1 text-xs text-gray-500 bg-white px-2.5 py-1.5 rounded-full border border-orange-100">
        <MapPin className="w-3 h-3 text-orange-500" />
        <span>{city}</span>
      </div>
    </div>
  );
}
