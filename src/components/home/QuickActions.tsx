'use client';
import Link from 'next/link';
import { Music, BookOpen, Sun, Search } from 'lucide-react';

const actions = [
  { label: "Today's Aarti", labelHi: '\u0906\u091C \u0915\u0940 \u0906\u0930\u0924\u0940', icon: Music, href: '/library/aarti', color: 'bg-rose-50 text-rose-600' },
  { label: 'Read Chalisa', labelHi: '\u091A\u093E\u0932\u0940\u0938\u093E \u092A\u0922\u093C\u0947\u0902', icon: BookOpen, href: '/library/chalisa', color: 'bg-blue-50 text-blue-600' },
  { label: 'Panchang', labelHi: '\u092A\u0902\u091A\u093E\u0902\u0917', icon: Sun, href: '/calendar', color: 'bg-amber-50 text-amber-600' },
  { label: 'Search', labelHi: '\u0916\u094B\u091C\u0947\u0902', icon: Search, href: '/library', color: 'bg-green-50 text-green-600' },
];

export function QuickActions() {
  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold text-gray-800 mb-3">Quick Actions</h3>
      <div className="grid grid-cols-4 gap-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.label} href={action.href}>
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white border border-orange-100 hover:border-orange-300 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${action.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium text-gray-600 text-center leading-tight">{action.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
