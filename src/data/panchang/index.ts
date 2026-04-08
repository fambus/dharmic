import { DailyPanchang } from '@/types/panchang';
import { PANCHANG_JANUARY_2026 } from './panchang-2026-01';
import { PANCHANG_FEBRUARY_2026 } from './panchang-2026-02';
import { PANCHANG_MARCH_2026 } from './panchang-2026-03';
import { PANCHANG_APRIL_2026 } from './panchang-2026-04';
import { PANCHANG_MAY_2026 } from './panchang-2026-05';
import { PANCHANG_JUNE_2026 } from './panchang-2026-06';
import { PANCHANG_JULY_2026 } from './panchang-2026-07';
import { PANCHANG_AUGUST_2026 } from './panchang-2026-08';
import { PANCHANG_SEPTEMBER_2026 } from './panchang-2026-09';
import { PANCHANG_OCTOBER_2026 } from './panchang-2026-10';
import { PANCHANG_NOVEMBER_2026 } from './panchang-2026-11';
import { PANCHANG_DECEMBER_2026 } from './panchang-2026-12';

const ALL_PANCHANG: DailyPanchang[] = [
  ...PANCHANG_JANUARY_2026,
  ...PANCHANG_FEBRUARY_2026,
  ...PANCHANG_MARCH_2026,
  ...PANCHANG_APRIL_2026,
  ...PANCHANG_MAY_2026,
  ...PANCHANG_JUNE_2026,
  ...PANCHANG_JULY_2026,
  ...PANCHANG_AUGUST_2026,
  ...PANCHANG_SEPTEMBER_2026,
  ...PANCHANG_OCTOBER_2026,
  ...PANCHANG_NOVEMBER_2026,
  ...PANCHANG_DECEMBER_2026,
];

export function getPanchangForDate(date: string): DailyPanchang | undefined {
  return ALL_PANCHANG.find(p => p.date === date);
}

export function getPanchangForMonth(year: number, month: number): DailyPanchang[] {
  const monthStr = String(month).padStart(2, '0');
  const prefix = `${year}-${monthStr}`;
  return ALL_PANCHANG.filter(p => p.date.startsWith(prefix));
}

export function getTodaysPanchang(): DailyPanchang | undefined {
  const today = new Date().toISOString().split('T')[0];
  return getPanchangForDate(today);
}
