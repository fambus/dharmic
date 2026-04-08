export interface Verse {
  hindi: string;
  transliteration: string;
  meaning: string;
}

export interface Aarti {
  id: string;
  name: string;
  nameEn: string;
  deity: string;
  occasion?: string;
  verses: Verse[];
  tags: string[];
}

export interface Chalisa {
  id: string;
  name: string;
  nameEn: string;
  deity: string;
  doha: Verse[];
  chaupai: Verse[];
  closingDoha: Verse[];
  benefits: string[];
  benefitsEn: string[];
  bestTime: string;
  bestTimeEn: string;
  tags: string[];
}

export interface Mantra {
  id: string;
  name: string;
  nameEn: string;
  deity: string;
  text: Verse;
  jaapCount: number;
  purpose: string;
  purposeEn: string;
  tags: string[];
}

export interface KathaSection {
  title: string;
  titleEn: string;
  content: string;
  contentEn: string;
}

export interface Katha {
  id: string;
  name: string;
  nameEn: string;
  associatedVrat?: string;
  sections: KathaSection[];
  tags: string[];
}
