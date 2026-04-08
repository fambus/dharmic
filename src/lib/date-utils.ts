import type { DailyPanchang } from "@/types";

/**
 * Format a Date object to a readable Gregorian date string.
 * e.g. "Sunday, April 5, 2026"
 */
export function formatGregorianDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Format Hindu date from panchang data.
 * e.g. "Chaitra Shukla Dashami"
 */
export function formatHinduDate(panchang: DailyPanchang): string {
  return `${panchang.hinduMonthEn} ${panchang.tithi.pakshaEn} ${panchang.tithi.nameEn}`;
}

/**
 * Format Hindu date in Hindi from panchang data.
 * e.g. "चैत्र शुक्ल दशमी"
 */
export function formatHinduDateHi(panchang: DailyPanchang): string {
  return `${panchang.hinduMonth} ${panchang.tithi.paksha} ${panchang.tithi.name}`;
}

/**
 * Get today's date as an ISO date string.
 * e.g. "2026-04-05"
 */
export function getToday(): string {
  const now = new Date();
  return now.toISOString().split("T")[0];
}

/**
 * Get an array of ISO date strings starting from today.
 */
export function getDaysFromNow(days: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }
  return dates;
}

/**
 * Check if a date string (YYYY-MM-DD) is today.
 */
export function isToday(dateStr: string): boolean {
  return dateStr === getToday();
}

/**
 * Format a time string to a readable format.
 * e.g. "06:15" -> "06:15 AM", "18:30" -> "06:30 PM"
 */
export function formatTime(time: string): string {
  const parts = time.split(":");
  if (parts.length < 2) return time;

  let hours = parseInt(parts[0], 10);
  const minutes = parts[1];
  const ampm = hours >= 12 ? "PM" : "AM";

  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours -= 12;
  }

  return `${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`;
}

/**
 * Get the day of week name from an ISO date string.
 */
export function getDayName(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

/**
 * Get the month name from an ISO date string.
 */
export function getMonthName(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "long" });
}

/**
 * Get the day number from an ISO date string.
 */
export function getDayNumber(dateStr: string): number {
  const date = new Date(dateStr + "T00:00:00");
  return date.getDate();
}
