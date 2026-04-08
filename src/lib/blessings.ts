export interface Blessing {
  id: string;
  text: string;
  textEn: string;
  deity: string;
  category: 'morning' | 'evening' | 'festival' | 'general' | 'motivational';
  shareText: string; // Pre-formatted for WhatsApp sharing
}

export const DAILY_BLESSINGS: Blessing[] = [
  // Morning blessings
  {
    id: 'morning-1',
    text: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
    textEn: 'You have the right to perform your duty, but never to its fruits. Let not the fruits of action be your motive.',
    deity: 'krishna',
    category: 'morning',
    shareText: '🙏 शुभ प्रभात 🙏\n\nकर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\n\n— श्रीमद्भगवद्गीता\n\nDharmik App 🙏',
  },
  {
    id: 'morning-2',
    text: 'सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद् दुःख भागभवेत्॥',
    textEn: 'May all be happy, may all be healthy. May all see auspiciousness, may none suffer.',
    deity: 'vishnu',
    category: 'morning',
    shareText: '🙏 शुभ प्रभात 🙏\n\nसर्वे भवन्तु सुखिनः\nसर्वे सन्तु निरामयाः।\n\nDharmik App 🙏',
  },
  {
    id: 'morning-3',
    text: 'गुरुर्ब्रह्मा गुरुर्विष्णुर्गुरुर्देवो महेश्वरः।\nगुरुः साक्षात् परं ब्रह्म तस्मै श्री गुरवे नमः॥',
    textEn: 'Guru is Brahma, Guru is Vishnu, Guru is Maheshwara. Guru is the supreme reality. Salutations to that Guru.',
    deity: 'vishnu',
    category: 'morning',
    shareText: '🙏 शुभ प्रभात 🙏\n\nगुरुर्ब्रह्मा गुरुर्विष्णुर्गुरुर्देवो महेश्वरः।\n\nDharmik App 🙏',
  },
  {
    id: 'morning-4',
    text: 'ॐ असतो मा सद्गमय।\nतमसो मा ज्योतिर्गमय।\nमृत्योर्मा अमृतं गमय॥',
    textEn: 'Lead me from the unreal to the real. From darkness to light. From death to immortality.',
    deity: 'vishnu',
    category: 'morning',
    shareText: '🙏 शुभ प्रभात 🙏\n\nॐ असतो मा सद्गमय।\nतमसो मा ज्योतिर्गमय।\n\nDharmik App 🙏',
  },
  {
    id: 'morning-5',
    text: 'यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः।\nतत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम॥',
    textEn: 'Where there is Krishna and Arjuna, there will always be prosperity, victory, happiness, and morality.',
    deity: 'krishna',
    category: 'morning',
    shareText: '🙏 शुभ प्रभात 🙏\n\nयत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः।\n\n— श्रीमद्भगवद्गीता\n\nDharmik App 🙏',
  },
  // Evening blessings
  {
    id: 'evening-1',
    text: 'शुभं करोति कल्याणम् आरोग्यं धनसम्पदा।\nशत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तुते॥',
    textEn: 'Salutations to the lamp that brings auspiciousness, health, prosperity, and destroys the intellect of enemies.',
    deity: 'lakshmi',
    category: 'evening',
    shareText: '🙏 शुभ संध्या 🙏\n\nशुभं करोति कल्याणम्\nआरोग्यं धनसम्पदा।\n\nDharmik App 🙏',
  },
  {
    id: 'evening-2',
    text: 'त्वमेव माता च पिता त्वमेव।\nत्वमेव बन्धुश्च सखा त्वमेव।\nत्वमेव विद्या द्रविणं त्वमेव।\nत्वमेव सर्वं मम देव देव॥',
    textEn: 'You are my mother and father. You are my relative and friend. You are my knowledge and wealth. You are everything to me, O Lord.',
    deity: 'vishnu',
    category: 'evening',
    shareText: '🙏 शुभ संध्या 🙏\n\nत्वमेव माता च पिता त्वमेव।\nत्वमेव सर्वं मम देव देव॥\n\nDharmik App 🙏',
  },
  // General/motivational
  {
    id: 'general-1',
    text: 'धर्मो रक्षति रक्षितः',
    textEn: 'Dharma protects those who protect Dharma.',
    deity: 'vishnu',
    category: 'motivational',
    shareText: '🙏 धर्मो रक्षति रक्षितः 🙏\n\nDharma protects those who protect Dharma.\n\nDharmik App 🙏',
  },
  {
    id: 'general-2',
    text: 'सत्यमेव जयते',
    textEn: 'Truth alone triumphs.',
    deity: 'vishnu',
    category: 'motivational',
    shareText: '🙏 सत्यमेव जयते 🙏\n\nTruth alone triumphs.\n\nDharmik App 🙏',
  },
  {
    id: 'general-3',
    text: 'योगः कर्मसु कौशलम्',
    textEn: 'Yoga is excellence in action.',
    deity: 'krishna',
    category: 'motivational',
    shareText: '🙏 योगः कर्मसु कौशलम् 🙏\n\nYoga is excellence in action.\n\n— श्रीमद्भगवद्गीता\n\nDharmik App 🙏',
  },
];

// Get a daily blessing (deterministic based on date so it's the same all day)
export function getDailyBlessing(category?: string): Blessing {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const filtered = category
    ? DAILY_BLESSINGS.filter(b => b.category === category)
    : DAILY_BLESSINGS;
  return filtered[dayOfYear % filtered.length];
}

// Get blessing by deity
export function getBlessingsByDeity(deityId: string): Blessing[] {
  return DAILY_BLESSINGS.filter(b => b.deity === deityId);
}
