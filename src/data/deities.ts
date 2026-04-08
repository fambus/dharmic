export interface DeityMeta {
  id: string;
  name: string;
  nameEn: string;
  color: string;
  gradient: {
    from: string;
    to: string;
  };
  iconName: string;
}

export const DEITIES: DeityMeta[] = [
  {
    id: 'ganesh',
    name: 'गणेश',
    nameEn: 'Ganesh',
    color: '#FF6B35',
    gradient: { from: '#FF6B35', to: '#F7931E' },
    iconName: 'flower-2',
  },
  {
    id: 'shiva',
    name: 'शिव',
    nameEn: 'Shiva',
    color: '#4A90D9',
    gradient: { from: '#4A90D9', to: '#7B68EE' },
    iconName: 'mountain',
  },
  {
    id: 'vishnu',
    name: 'विष्णु',
    nameEn: 'Vishnu',
    color: '#1E3A8A',
    gradient: { from: '#1E3A8A', to: '#3B82F6' },
    iconName: 'shell',
  },
  {
    id: 'hanuman',
    name: 'हनुमान',
    nameEn: 'Hanuman',
    color: '#DC2626',
    gradient: { from: '#DC2626', to: '#F97316' },
    iconName: 'flame',
  },
  {
    id: 'lakshmi',
    name: 'लक्ष्मी',
    nameEn: 'Lakshmi',
    color: '#D4AF37',
    gradient: { from: '#D4AF37', to: '#FFD700' },
    iconName: 'sparkles',
  },
  {
    id: 'durga',
    name: 'दुर्गा',
    nameEn: 'Durga',
    color: '#DC2626',
    gradient: { from: '#DC2626', to: '#E11D48' },
    iconName: 'shield',
  },
  {
    id: 'saraswati',
    name: 'सरस्वती',
    nameEn: 'Saraswati',
    color: '#F5F5DC',
    gradient: { from: '#E8E4D9', to: '#FFFBEB' },
    iconName: 'book-open',
  },
  {
    id: 'ram',
    name: 'राम',
    nameEn: 'Ram',
    color: '#15803D',
    gradient: { from: '#15803D', to: '#22C55E' },
    iconName: 'crown',
  },
  {
    id: 'krishna',
    name: 'कृष्ण',
    nameEn: 'Krishna',
    color: '#1D4ED8',
    gradient: { from: '#1D4ED8', to: '#6366F1' },
    iconName: 'music',
  },
  {
    id: 'surya',
    name: 'सूर्य',
    nameEn: 'Surya',
    color: '#EA580C',
    gradient: { from: '#EA580C', to: '#FBBF24' },
    iconName: 'sun',
  },
];

export function getDeityById(id: string): DeityMeta | undefined {
  return DEITIES.find((d) => d.id === id);
}

export function getAllDeities(): DeityMeta[] {
  return DEITIES;
}
