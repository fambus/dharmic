const STREAK_KEY = 'dharmik_streaks';

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastVisitDate: string; // ISO date
  totalDays: number;
  milestones: number[]; // achieved milestones
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

export function getStreakData(): StreakData {
  if (typeof window === 'undefined') {
    return { currentStreak: 0, longestStreak: 0, lastVisitDate: '', totalDays: 0, milestones: [] };
  }
  try {
    const stored = localStorage.getItem(STREAK_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { currentStreak: 0, longestStreak: 0, lastVisitDate: '', totalDays: 0, milestones: [] };
}

export function recordVisit(): StreakData {
  if (typeof window === 'undefined') return getStreakData();

  const data = getStreakData();
  const today = getToday();
  const yesterday = getYesterday();

  if (data.lastVisitDate === today) {
    // Already visited today
    return data;
  }

  if (data.lastVisitDate === yesterday) {
    // Streak continues
    data.currentStreak += 1;
  } else if (data.lastVisitDate === '') {
    // First visit ever
    data.currentStreak = 1;
  } else {
    // Streak broken
    data.currentStreak = 1;
  }

  data.lastVisitDate = today;
  data.totalDays += 1;
  if (data.currentStreak > data.longestStreak) {
    data.longestStreak = data.currentStreak;
  }

  // Check milestones
  const MILESTONES = [7, 21, 30, 60, 90, 108, 365];
  MILESTONES.forEach(m => {
    if (data.currentStreak >= m && !data.milestones.includes(m)) {
      data.milestones.push(m);
    }
  });

  localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  return data;
}

export function getStreakEmoji(streak: number): string {
  if (streak >= 108) return '🏆';
  if (streak >= 30) return '🔥';
  if (streak >= 7) return '⭐';
  if (streak >= 3) return '✨';
  return '🙏';
}
