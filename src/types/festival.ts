export type FestivalType =
  | 'festival'
  | 'vrat'
  | 'jayanti'
  | 'purnima'
  | 'amavasya'
  | 'ekadashi'
  | 'pradosh'
  | 'sankranti';

export interface Deity {
  id: string;
  name: string;
  nameEn: string;
}

export interface Community {
  id: string;
  name: string;
  nameEn: string;
}

export interface FestivalDate {
  gregorian: string; // ISO date string YYYY-MM-DD
  hindu: {
    month: string;
    monthEn: string;
    paksha: 'शुक्ल' | 'कृष्ण';
    pakshaEn: 'Shukla' | 'Krishna';
    tithi: string;
    tithiEn: string;
    year: number; // Vikram Samvat
  };
}

export interface VidhiStep {
  step: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  mantraId?: string;
}

export interface SamagriItem {
  name: string;
  nameEn: string;
  quantity: string;
  quantityEn: string;
  isEssential: boolean;
}

export interface FestivalTiming {
  pujaTime?: string;
  pujaTimeEn?: string;
  muhurat?: string;
  muhuratEn?: string;
  duration?: string;
  durationEn?: string;
}

export interface VratRules {
  fasting: string;
  fastingEn: string;
  restrictions: string[];
  restrictionsEn: string[];
  parana?: string;
  paranaEn?: string;
}

export interface Festival {
  id: string;
  name: string;
  nameEn: string;
  type: FestivalType;
  deity: Deity;
  date: FestivalDate;
  communities: Community[];
  significance: string;
  significanceEn: string;
  description: string;
  descriptionEn: string;
  vidhiSteps: VidhiStep[];
  mantras: string[];
  aartis: string[];
  samagriList: SamagriItem[];
  timings: FestivalTiming;
  vratRules?: VratRules;
  gradient: {
    from: string;
    to: string;
  };
  tags: string[];
}
