import { Mantra } from '@/types/content';

const ALL_MANTRAS: Mantra[] = [
  {
    id: 'gayatri-mantra',
    name: 'गायत्री मंत्र',
    nameEn: 'Gayatri Mantra',
    deity: 'surya',
    text: {
      hindi: 'ॐ भूर्भुवः स्वः\nतत्सवितुर्वरेण्यं\nभर्गो देवस्य धीमहि\nधियो यो नः प्रचोदयात्॥',
      transliteration: 'Om Bhur Bhuvah Svah\nTat Savitur Varenyam\nBhargo Devasya Dhimahi\nDhiyo Yo Nah Prachodayat',
      meaning: 'We meditate on the divine light of the radiant Sun. May it illuminate our intellect and guide our path.',
    },
    jaapCount: 108,
    purpose: 'बुद्धि, ज्ञान और आध्यात्मिक प्रकाश की प्राप्ति',
    purposeEn: 'For wisdom, knowledge and spiritual illumination',
    tags: ['gayatri', 'surya', 'daily', 'morning'],
  },
  {
    id: 'maha-mrityunjaya',
    name: 'महा मृत्युंजय मंत्र',
    nameEn: 'Maha Mrityunjaya Mantra',
    deity: 'shiva',
    text: {
      hindi: 'ॐ त्र्यम्बकं यजामहे\nसुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान्\nमृत्योर्मुक्षीय माऽमृतात्॥',
      transliteration: 'Om Tryambakam Yajamahe\nSugandhim Pushti Vardhanam\nUrvarukamiva Bandhanan\nMrityor Mukshiya Maamritat',
      meaning: 'We worship the three-eyed Lord Shiva who nourishes all beings. May He liberate us from the bondage of death, just as a ripe cucumber separates from its vine.',
    },
    jaapCount: 108,
    purpose: 'स्वास्थ्य, रक्षा और मृत्यु भय से मुक्ति',
    purposeEn: 'For health, protection and liberation from fear of death',
    tags: ['shiva', 'health', 'protection', 'monday'],
  },
  {
    id: 'ganesh-mantra',
    name: 'वक्रतुण्ड महाकाय',
    nameEn: 'Vakratunda Mahakaya',
    deity: 'ganesh',
    text: {
      hindi: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      transliteration: 'Vakratunda Mahakaya Suryakoti Samaprabha\nNirvighnam Kuru Me Deva Sarva Karyeshu Sarvada',
      meaning: 'O Lord with a curved trunk and massive body, whose brilliance equals a billion suns, please make all my endeavors free of obstacles.',
    },
    jaapCount: 21,
    purpose: 'विघ्न निवारण और शुभ आरम्भ',
    purposeEn: 'For removing obstacles and auspicious beginnings',
    tags: ['ganesh', 'obstacles', 'beginning', 'wednesday'],
  },
  {
    id: 'om-namah-shivaya',
    name: 'ॐ नमः शिवाय',
    nameEn: 'Om Namah Shivaya',
    deity: 'shiva',
    text: {
      hindi: 'ॐ नमः शिवाय',
      transliteration: 'Om Namah Shivaya',
      meaning: 'I bow to Lord Shiva, the auspicious one, the supreme consciousness.',
    },
    jaapCount: 108,
    purpose: 'शिव कृपा, शांति और मोक्ष',
    purposeEn: 'For Shiva\'s grace, peace and liberation',
    tags: ['shiva', 'daily', 'monday', 'peace'],
  },
  {
    id: 'hare-krishna-mantra',
    name: 'हरे कृष्ण महामंत्र',
    nameEn: 'Hare Krishna Maha Mantra',
    deity: 'krishna',
    text: {
      hindi: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे।\nहरे राम हरे राम राम राम हरे हरे॥',
      transliteration: 'Hare Krishna Hare Krishna, Krishna Krishna Hare Hare\nHare Rama Hare Rama, Rama Rama Hare Hare',
      meaning: 'O Lord Krishna, O Lord Rama, please engage me in your divine service.',
    },
    jaapCount: 108,
    purpose: 'भक्ति, प्रेम और आनंद की प्राप्ति',
    purposeEn: 'For devotion, divine love and bliss',
    tags: ['krishna', 'ram', 'daily', 'bhakti'],
  },
  {
    id: 'lakshmi-mantra',
    name: 'लक्ष्मी मंत्र',
    nameEn: 'Lakshmi Mantra',
    deity: 'lakshmi',
    text: {
      hindi: 'ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद प्रसीद\nॐ श्रीं ह्रीं श्रीं महालक्ष्म्यै नमः॥',
      transliteration: 'Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed\nOm Shreem Hreem Shreem Mahalakshmyai Namah',
      meaning: 'O Goddess Lakshmi, who resides on the lotus, be pleased with me. Salutations to the great Goddess Lakshmi.',
    },
    jaapCount: 108,
    purpose: 'धन, समृद्धि और ऐश्वर्य',
    purposeEn: 'For wealth, prosperity and abundance',
    tags: ['lakshmi', 'wealth', 'friday', 'diwali'],
  },
  {
    id: 'hanuman-mantra',
    name: 'हनुमान मंत्र',
    nameEn: 'Hanuman Mantra',
    deity: 'hanuman',
    text: {
      hindi: 'ॐ हनुमते नमः',
      transliteration: 'Om Hanumate Namah',
      meaning: 'Salutations to Lord Hanuman. May his strength and devotion bless us.',
    },
    jaapCount: 108,
    purpose: 'शक्ति, साहस और भय निवारण',
    purposeEn: 'For strength, courage and removal of fear',
    tags: ['hanuman', 'strength', 'tuesday', 'saturday'],
  },
  {
    id: 'durga-mantra',
    name: 'दुर्गा मंत्र',
    nameEn: 'Durga Mantra',
    deity: 'durga',
    text: {
      hindi: 'सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके।\nशरण्ये त्र्यम्बके गौरी नारायणि नमोऽस्तुते॥',
      transliteration: 'Sarva Mangala Mangalye Shive Sarvartha Sadhike\nSharanye Tryambake Gauri Narayani Namostute',
      meaning: 'O auspicious Goddess who bestows all blessings, the three-eyed Gauri, O Narayani, I bow to you.',
    },
    jaapCount: 108,
    purpose: 'शक्ति, रक्षा और दुर्गुणों का नाश',
    purposeEn: 'For power, protection and destruction of evil',
    tags: ['durga', 'shakti', 'navratri', 'friday'],
  },
];

export function getAllMantras(): Mantra[] {
  return ALL_MANTRAS;
}

export function getMantraById(id: string): Mantra | undefined {
  return ALL_MANTRAS.find((m) => m.id === id);
}

export function getMantrasByDeity(deity: string): Mantra[] {
  return ALL_MANTRAS.filter((m) => m.deity === deity);
}
