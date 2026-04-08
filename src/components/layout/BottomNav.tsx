'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { House, BookOpen, CalendarDays, Send, User } from 'lucide-react';

const tabs = [
  { id: 'home', label: 'Home', icon: House, path: '/' },
  { id: 'library', label: 'Pooja', icon: BookOpen, path: '/library' },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays, path: '/calendar' },
  { id: 'share', label: 'Share', icon: Send, path: '/share' },
  { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  // Hide on onboarding
  if (pathname?.startsWith('/onboarding')) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-orange-100 pb-safe">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = tab.path === '/' ? pathname === '/' : pathname?.startsWith(tab.path);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.id}
              href={tab.path}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 flex-1 py-1 transition-colors',
                isActive ? 'text-orange-600' : 'text-gray-400'
              )}
            >
              <Icon className={cn('w-5 h-5', isActive && 'stroke-[2.5px]')} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
