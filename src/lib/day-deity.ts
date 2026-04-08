export interface DayDeity {
  day: string;
  dayHi: string;
  deity: string;
  deityHi: string;
  deityId: string;
  colorTheme: {
    primary: string;
    secondary: string;
    gradient: { from: string; to: string };
    bgTint: string; // very subtle background tint
  };
  blessing: string; // Hindi blessing for the day
  blessingEn: string;
  shlok: string; // Relevant shlok in Hindi
  shlokEn: string; // Transliteration
  suggestedAarti: string; // aarti ID to suggest
  suggestedMantra: string; // mantra ID to suggest
  emoji: string;
}

const DAY_DEITY_MAP: Record<number, DayDeity> = {
  0: { // Sunday
    day: 'Sunday', dayHi: 'रविवार',
    deity: 'Surya Dev', deityHi: 'सूर्य देव', deityId: 'surya',
    colorTheme: {
      primary: '#D97706',
      secondary: '#92400E',
      gradient: { from: '#F59E0B', to: '#D97706' },
      bgTint: '#FFFBEB',
    },
    blessing: 'सूर्य देव आपके जीवन में प्रकाश और ऊर्जा लेकर आएं। शुभ रविवार!',
    blessingEn: 'May Surya Dev bring light and energy to your life. Happy Sunday!',
    shlok: 'ॐ सूर्याय नमः',
    shlokEn: 'Om Suryaya Namah',
    suggestedAarti: 'vishnu-aarti',
    suggestedMantra: 'gayatri-mantra',
    emoji: '☀️',
  },
  1: { // Monday
    day: 'Monday', dayHi: 'सोमवार',
    deity: 'Lord Shiva', deityHi: 'भगवान शिव', deityId: 'shiva',
    colorTheme: {
      primary: '#6366F1',
      secondary: '#4338CA',
      gradient: { from: '#818CF8', to: '#6366F1' },
      bgTint: '#EEF2FF',
    },
    blessing: 'भोलेनाथ की कृपा आप पर सदा बनी रहे। शुभ सोमवार!',
    blessingEn: 'May Lord Shiva\'s blessings always be with you. Happy Monday!',
    shlok: 'ॐ नमः शिवाय',
    shlokEn: 'Om Namah Shivaya',
    suggestedAarti: 'shiv-aarti',
    suggestedMantra: 'om-namah-shivaya',
    emoji: '🔱',
  },
  2: { // Tuesday
    day: 'Tuesday', dayHi: 'मंगलवार',
    deity: 'Lord Hanuman', deityHi: 'बजरंगबली', deityId: 'hanuman',
    colorTheme: {
      primary: '#DC2626',
      secondary: '#991B1B',
      gradient: { from: '#EF4444', to: '#DC2626' },
      bgTint: '#FEF2F2',
    },
    blessing: 'बजरंगबली आपको शक्ति और साहस प्रदान करें। जय हनुमान! शुभ मंगलवार!',
    blessingEn: 'May Bajrangbali grant you strength and courage. Jai Hanuman! Happy Tuesday!',
    shlok: 'मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम्',
    shlokEn: 'Manojavam Marutatulyavegam Jitendriyam Buddhimatam Varishtham',
    suggestedAarti: 'hanuman-aarti',
    suggestedMantra: 'hanuman-mantra',
    emoji: '🙏',
  },
  3: { // Wednesday
    day: 'Wednesday', dayHi: 'बुधवार',
    deity: 'Lord Ganesh', deityHi: 'श्री गणेश', deityId: 'ganesh',
    colorTheme: {
      primary: '#EA580C',
      secondary: '#9A3412',
      gradient: { from: '#FB923C', to: '#EA580C' },
      bgTint: '#FFF7ED',
    },
    blessing: 'विघ्नहर्ता गणेश जी आपके सभी कार्य सिद्ध करें। शुभ बुधवार!',
    blessingEn: 'May Lord Ganesh remove all obstacles from your path. Happy Wednesday!',
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ',
    shlokEn: 'Vakratunda Mahakaya Suryakoti Samaprabha',
    suggestedAarti: 'ganesh-aarti',
    suggestedMantra: 'ganesh-mantra',
    emoji: '🙏',
  },
  4: { // Thursday
    day: 'Thursday', dayHi: 'गुरुवार',
    deity: 'Lord Vishnu', deityHi: 'भगवान विष्णु', deityId: 'vishnu',
    colorTheme: {
      primary: '#2563EB',
      secondary: '#1E40AF',
      gradient: { from: '#3B82F6', to: '#2563EB' },
      bgTint: '#EFF6FF',
    },
    blessing: 'श्री हरि विष्णु आपके जीवन में सुख-समृद्धि लाएं। शुभ गुरुवार!',
    blessingEn: 'May Lord Vishnu bring happiness and prosperity to your life. Happy Thursday!',
    shlok: 'ॐ नमो भगवते वासुदेवाय',
    shlokEn: 'Om Namo Bhagavate Vasudevaya',
    suggestedAarti: 'vishnu-aarti',
    suggestedMantra: 'hare-krishna-mantra',
    emoji: '🙏',
  },
  5: { // Friday
    day: 'Friday', dayHi: 'शुक्रवार',
    deity: 'Maa Lakshmi', deityHi: 'माँ लक्ष्मी', deityId: 'lakshmi',
    colorTheme: {
      primary: '#D97706',
      secondary: '#92400E',
      gradient: { from: '#FBBF24', to: '#D97706' },
      bgTint: '#FFFBEB',
    },
    blessing: 'माँ लक्ष्मी आपके घर में सुख-समृद्धि और शांति बनाए रखें। शुभ शुक्रवार!',
    blessingEn: 'May Goddess Lakshmi maintain happiness and prosperity in your home. Happy Friday!',
    shlok: 'ॐ श्रीं महालक्ष्म्यै नमः',
    shlokEn: 'Om Shreem Mahalakshmyai Namah',
    suggestedAarti: 'lakshmi-aarti',
    suggestedMantra: 'lakshmi-mantra',
    emoji: '🙏',
  },
  6: { // Saturday
    day: 'Saturday', dayHi: 'शनिवार',
    deity: 'Lord Hanuman', deityHi: 'हनुमान जी', deityId: 'hanuman',
    colorTheme: {
      primary: '#7C3AED',
      secondary: '#5B21B6',
      gradient: { from: '#8B5CF6', to: '#7C3AED' },
      bgTint: '#F5F3FF',
    },
    blessing: 'शनिदेव की कृपा और हनुमान जी की शक्ति आपके साथ रहे। शुभ शनिवार!',
    blessingEn: 'May Shani Dev\'s grace and Hanuman Ji\'s power be with you. Happy Saturday!',
    shlok: 'ॐ शं शनैश्चराय नमः',
    shlokEn: 'Om Sham Shanaishcharaya Namah',
    suggestedAarti: 'hanuman-aarti',
    suggestedMantra: 'hanuman-mantra',
    emoji: '🙏',
  },
};

export function getTodayDeity(): DayDeity {
  const dayIndex = new Date().getDay();
  return DAY_DEITY_MAP[dayIndex];
}

export function getDeityForDay(dayIndex: number): DayDeity {
  return DAY_DEITY_MAP[dayIndex] || DAY_DEITY_MAP[0];
}

// Get time-of-day greeting
export interface TimeGreeting {
  greeting: string;
  greetingEn: string;
  period: 'morning' | 'afternoon' | 'evening' | 'night';
  bgMood: string; // CSS gradient for time-based background
}

export function getTimeGreeting(): TimeGreeting {
  const hour = new Date().getHours();
  if (hour < 6) return {
    greeting: 'शुभ रात्रि',
    greetingEn: 'Good Night',
    period: 'night',
    bgMood: 'from-indigo-950 via-blue-950 to-slate-900',
  };
  if (hour < 12) return {
    greeting: 'शुभ प्रभात',
    greetingEn: 'Good Morning',
    period: 'morning',
    bgMood: 'from-amber-100 via-orange-50 to-yellow-50',
  };
  if (hour < 17) return {
    greeting: 'शुभ दोपहर',
    greetingEn: 'Good Afternoon',
    period: 'afternoon',
    bgMood: 'from-orange-50 via-amber-50 to-yellow-50',
  };
  if (hour < 21) return {
    greeting: 'शुभ संध्या',
    greetingEn: 'Good Evening',
    period: 'evening',
    bgMood: 'from-orange-100 via-rose-50 to-amber-50',
  };
  return {
    greeting: 'शुभ रात्रि',
    greetingEn: 'Good Night',
    period: 'night',
    bgMood: 'from-indigo-950 via-blue-950 to-slate-900',
  };
}
