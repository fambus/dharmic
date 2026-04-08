export interface Tithi {
  name: string;
  nameEn: string;
  paksha: 'शुक्ल' | 'कृष्ण';
  pakshaEn: 'Shukla' | 'Krishna';
  startTime: string;
  endTime: string;
}

export interface DailyPanchang {
  date: string; // ISO date string YYYY-MM-DD
  day: string;
  dayEn: string;
  tithi: Tithi;
  nakshatra: string;
  nakshatraEn: string;
  yoga: string;
  yogaEn: string;
  karana: string;
  karanaEn: string;
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  rahuKaal: string;
  abhijitMuhurat: string;
  hinduMonth: string;
  hinduMonthEn: string;
  hinduYear: number; // Vikram Samvat
  season: string;
  seasonEn: string;
  festivals: string[]; // festival IDs
  isAuspicious: boolean;
  specialNote?: string;
  specialNoteEn?: string;
}
