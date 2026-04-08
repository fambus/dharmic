export interface CommunityMeta {
  id: string;
  name: string;
  nameEn: string;
  religion: string;
  region: string;
}

export const COMMUNITIES: CommunityMeta[] = [
  {
    id: 'maheshwari',
    name: 'माहेश्वरी',
    nameEn: 'Maheshwari',
    religion: 'hindu',
    region: 'राजस्थान',
  },
  {
    id: 'agarwal',
    name: 'अग्रवाल',
    nameEn: 'Agarwal',
    religion: 'hindu',
    region: 'उत्तर भारत',
  },
  {
    id: 'brahmin',
    name: 'ब्राह्मण',
    nameEn: 'Brahmin',
    religion: 'hindu',
    region: 'सम्पूर्ण भारत',
  },
  {
    id: 'rajput',
    name: 'राजपूत',
    nameEn: 'Rajput',
    religion: 'hindu',
    region: 'राजस्थान',
  },
  {
    id: 'maratha',
    name: 'मराठा',
    nameEn: 'Maratha',
    religion: 'hindu',
    region: 'महाराष्ट्र',
  },
  {
    id: 'bengali',
    name: 'बंगाली',
    nameEn: 'Bengali',
    religion: 'hindu',
    region: 'पश्चिम बंगाल',
  },
  {
    id: 'south-indian',
    name: 'दक्षिण भारतीय',
    nameEn: 'South Indian',
    religion: 'hindu',
    region: 'दक्षिण भारत',
  },
  {
    id: 'punjabi',
    name: 'पंजाबी',
    nameEn: 'Punjabi',
    religion: 'hindu',
    region: 'पंजाब',
  },
  {
    id: 'gujarati',
    name: 'गुजराती',
    nameEn: 'Gujarati',
    religion: 'hindu',
    region: 'गुजरात',
  },
  {
    id: 'jain',
    name: 'जैन',
    nameEn: 'Jain',
    religion: 'jain',
    region: 'सम्पूर्ण भारत',
  },
];

export function getCommunityById(id: string): CommunityMeta | undefined {
  return COMMUNITIES.find((c) => c.id === id);
}

export function getAllCommunities(): CommunityMeta[] {
  return COMMUNITIES;
}

export function getCommunitiesByReligion(religion: string): CommunityMeta[] {
  return COMMUNITIES.filter((c) => c.religion === religion);
}
