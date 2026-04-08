import { ALL_FESTIVALS_2026, FestivalSummary } from './festivals-2026';

export type { FestivalSummary };

export function getAllFestivals(): FestivalSummary[] {
  return ALL_FESTIVALS_2026;
}

export function getFestivalById(id: string): FestivalSummary | undefined {
  return ALL_FESTIVALS_2026.find(f => f.id === id);
}

export function getFestivalsByDate(date: string): FestivalSummary[] {
  return ALL_FESTIVALS_2026.filter(f => {
    if (f.date === date) return true;
    // Check multi-day festivals
    if (f.endDate) {
      return date >= f.date && date <= f.endDate;
    }
    return false;
  });
}

export function getUpcomingFestivals(fromDate: string, days: number = 7): FestivalSummary[] {
  const from = new Date(fromDate + 'T00:00:00');
  const to = new Date(from);
  to.setDate(to.getDate() + days);
  const toStr = to.toISOString().split('T')[0];

  return ALL_FESTIVALS_2026.filter(f => {
    return f.date >= fromDate && f.date <= toStr;
  }).sort((a, b) => a.date.localeCompare(b.date));
}

export function getFestivalsByType(type: string): FestivalSummary[] {
  return ALL_FESTIVALS_2026.filter(f => f.type === type);
}

export function getFestivalsByCommunity(community: string): FestivalSummary[] {
  return ALL_FESTIVALS_2026.filter(f => f.communities.includes(community));
}

export function getFestivalsForMonth(year: number, month: number): FestivalSummary[] {
  const monthStr = String(month).padStart(2, '0');
  const prefix = `${year}-${monthStr}`;
  return ALL_FESTIVALS_2026.filter(f => f.date.startsWith(prefix))
    .sort((a, b) => a.date.localeCompare(b.date));
}
