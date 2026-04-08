import type { VidhiStep } from '@/types/festival';

export interface FestivalSamagriItem {
  name: string;
  nameEn: string;
  quantity: string;
  isEssential: boolean;
}

export interface FestivalTimingInfo {
  muhurat: string;
  muhuratEn: string;
  duration: string;
  durationEn: string;
}

export interface FestivalDetail {
  vidhiSteps: VidhiStep[];
  samagriList: FestivalSamagriItem[];
  timings: FestivalTimingInfo;
  significance: string;
  significanceEn: string;
}

const FESTIVAL_DETAILS: Record<string, FestivalDetail> = {
  'chaitra-navratri-2026': {
    significance: 'चैत्र नवरात्रि में माँ दुर्गा के नौ स्वरूपों की पूजा की जाती है। यह हिन्दू नव वर्ष का प्रारम्भ भी है।',
    significanceEn: 'Chaitra Navratri involves worship of nine forms of Goddess Durga over nine days. It also marks the beginning of the Hindu New Year.',
    vidhiSteps: [
      { step: 1, title: 'कलश स्थापना', titleEn: 'Kalash Sthapana', description: 'प्रातः स्नान कर शुद्ध स्थान पर मिट्टी में जौ बोकर कलश स्थापित करें।', descriptionEn: 'After morning bath, sow barley in soil and establish the sacred kalash at a clean place.' },
      { step: 2, title: 'माँ शैलपुत्री पूजा (दिन 1)', titleEn: 'Maa Shailputri Puja (Day 1)', description: 'प्रथम दिन माँ शैलपुत्री की पूजा करें। श्वेत पुष्प अर्पित करें।', descriptionEn: 'On the first day, worship Maa Shailputri. Offer white flowers.' },
      { step: 3, title: 'नित्य पूजन', titleEn: 'Daily Worship', description: 'प्रतिदिन सुबह-शाम दुर्गा सप्तशती या दुर्गा चालीसा का पाठ करें। ज्योति जलाएँ।', descriptionEn: 'Recite Durga Saptashati or Durga Chalisa morning and evening daily. Keep the lamp lit.' },
      { step: 4, title: 'व्रत विधान', titleEn: 'Fasting Rules', description: 'नौ दिन उपवास रखें। फलाहार, साबूदाना, कुट्टू का आटा खा सकते हैं।', descriptionEn: 'Observe fasting for nine days. Fruits, sabudana, and kuttu flour are permitted.' },
      { step: 5, title: 'कन्या पूजन (अष्टमी/नवमी)', titleEn: 'Kanya Pujan (Day 8/9)', description: 'अष्टमी या नवमी को 9 कन्याओं को भोजन कराएँ और पूजन करें।', descriptionEn: 'On Ashtami or Navami, feed and worship 9 young girls.' },
      { step: 6, title: 'हवन एवं विसर्जन', titleEn: 'Havan and Visarjan', description: 'नवमी को हवन करें और कलश विसर्जन करें। जौ की जाँच करें — हरे जौ शुभ।', descriptionEn: 'Perform havan on Navami and immerse the kalash. Check barley — green sprouts are auspicious.' },
    ],
    samagriList: [
      { name: 'कलश (मिट्टी/ताँबे का)', nameEn: 'Kalash (clay/copper)', quantity: '1', isEssential: true },
      { name: 'जौ के बीज', nameEn: 'Barley seeds', quantity: '100g', isEssential: true },
      { name: 'लाल चुनरी', nameEn: 'Red chunri', quantity: '1', isEssential: true },
      { name: 'नारियल', nameEn: 'Coconut', quantity: '1', isEssential: true },
      { name: 'आम के पत्ते', nameEn: 'Mango leaves', quantity: '5-7', isEssential: true },
      { name: 'अखण्ड ज्योति (घी)', nameEn: 'Akhand Jyoti (ghee lamp)', quantity: '1', isEssential: true },
      { name: 'दुर्गा चालीसा पुस्तक', nameEn: 'Durga Chalisa book', quantity: '1', isEssential: false },
      { name: 'लाल फूल, श्रृंगार सामग्री', nameEn: 'Red flowers, shringar items', quantity: 'As needed', isEssential: true },
      { name: 'हवन सामग्री', nameEn: 'Havan samagri', quantity: '250g', isEssential: false },
      { name: 'कन्या पूजन प्रसाद (पूरी-हलवा-चना)', nameEn: 'Kanya pujan prasad (puri-halwa-chana)', quantity: '9 sets', isEssential: true },
    ],
    timings: { muhurat: 'प्रातः 6:00 - 8:30 बजे', muhuratEn: '6:00 AM - 8:30 AM', duration: '9 दिन', durationEn: '9 days' },
  },

  'ram-navami-2026': {
    significance: 'राम नवमी भगवान श्री राम के जन्मोत्सव का पर्व है। यह चैत्र शुक्ल नवमी को मनाया जाता है।',
    significanceEn: 'Ram Navami celebrates the birth of Lord Rama. It falls on Chaitra Shukla Navami.',
    vidhiSteps: [
      { step: 1, title: 'प्रातः स्नान एवं व्रत', titleEn: 'Morning Bath & Fasting', description: 'सूर्योदय से पूर्व स्नान कर व्रत का संकल्प लें।', descriptionEn: 'Bathe before sunrise and take the vow of fasting.' },
      { step: 2, title: 'श्री राम मूर्ति स्थापना', titleEn: 'Install Ram Idol', description: 'पालने में श्री राम की मूर्ति रखें और श्रृंगार करें।', descriptionEn: 'Place Lord Ram idol in a cradle and decorate it.' },
      { step: 3, title: 'षोडशोपचार पूजा', titleEn: 'Shodashopchar Puja', description: 'तुलसी, चंदन, पुष्प, धूप, दीप से पूजन करें।', descriptionEn: 'Worship with tulsi, sandalwood, flowers, incense, and lamp.' },
      { step: 4, title: 'रामचरितमानस पाठ', titleEn: 'Ramcharitmanas Path', description: 'सुन्दरकाण्ड या बालकाण्ड का पाठ करें।', descriptionEn: 'Recite Sundarkand or Balkand from Ramcharitmanas.' },
      { step: 5, title: 'मध्याह्न पूजा (जन्म समय)', titleEn: 'Noon Worship (Birth Time)', description: 'दोपहर 12 बजे श्री राम का जन्मोत्सव मनाएँ, शंख बजाएँ, आरती करें।', descriptionEn: 'At noon, celebrate birth with conch, aarti, and distribution of prasad.' },
    ],
    samagriList: [
      { name: 'श्री राम मूर्ति/चित्र', nameEn: 'Ram idol/picture', quantity: '1', isEssential: true },
      { name: 'पालना (झूला)', nameEn: 'Cradle (jhula)', quantity: '1', isEssential: true },
      { name: 'तुलसी पत्र', nameEn: 'Tulsi leaves', quantity: '21', isEssential: true },
      { name: 'चंदन', nameEn: 'Sandalwood paste', quantity: '1 packet', isEssential: true },
      { name: 'पीले पुष्प', nameEn: 'Yellow flowers', quantity: 'As needed', isEssential: true },
      { name: 'पंचामृत (दूध, दही, घी, शहद, शक्कर)', nameEn: 'Panchamrit', quantity: '1 set', isEssential: true },
      { name: 'रामचरितमानस पुस्तक', nameEn: 'Ramcharitmanas book', quantity: '1', isEssential: false },
      { name: 'फल एवं प्रसाद', nameEn: 'Fruits and prasad', quantity: 'As needed', isEssential: true },
    ],
    timings: { muhurat: 'मध्याह्न 11:00 - 1:00 बजे (जन्म काल)', muhuratEn: '11:00 AM - 1:00 PM (birth time)', duration: '1 दिन', durationEn: '1 day' },
  },

  'diwali-2026': {
    significance: 'दीपावली अंधकार पर प्रकाश, अज्ञान पर ज्ञान और बुराई पर अच्छाई की विजय का पर्व है। इस दिन माँ लक्ष्मी और श्री गणेश की पूजा होती है।',
    significanceEn: 'Diwali celebrates the victory of light over darkness, knowledge over ignorance, and good over evil. Goddess Lakshmi and Lord Ganesha are worshipped.',
    vidhiSteps: [
      { step: 1, title: 'घर की सफाई एवं सजावट', titleEn: 'Home Cleaning & Decoration', description: 'घर को अच्छी तरह साफ करें, रंगोली बनाएँ, दीप-मालाएँ सजाएँ।', descriptionEn: 'Clean the house thoroughly, make rangoli, and decorate with lights.' },
      { step: 2, title: 'लक्ष्मी-गणेश स्थापना', titleEn: 'Lakshmi-Ganesh Installation', description: 'लाल कपड़े पर चावल रख कर लक्ष्मी-गणेश की मूर्ति स्थापित करें।', descriptionEn: 'Place Lakshmi-Ganesh idols on red cloth over rice.' },
      { step: 3, title: 'प्रदोष काल में पूजा', titleEn: 'Puja at Pradosh Kaal', description: 'संध्या काल में गणेश पूजन, फिर लक्ष्मी पूजन करें। कुबेर का भी ध्यान करें।', descriptionEn: 'Worship Ganesh first, then Lakshmi at dusk. Also meditate on Kuber.' },
      { step: 4, title: 'दीप प्रज्वलन', titleEn: 'Lighting Diyas', description: 'घर के हर कोने, दरवाजे और तुलसी के पास दीप जलाएँ।', descriptionEn: 'Light diyas in every corner, at the doorstep, and near Tulsi.' },
      { step: 5, title: 'लक्ष्मी आरती', titleEn: 'Lakshmi Aarti', description: 'ॐ जय लक्ष्मी माता की आरती करें। प्रसाद वितरित करें।', descriptionEn: 'Perform Om Jai Lakshmi Mata aarti. Distribute prasad.' },
      { step: 6, title: 'तिजोरी पूजन', titleEn: 'Safe/Locker Worship', description: 'व्यापारी अपनी तिजोरी, बही-खाते का पूजन करें।', descriptionEn: 'Businessmen worship their safes and account books.' },
    ],
    samagriList: [
      { name: 'लक्ष्मी-गणेश मूर्ति', nameEn: 'Lakshmi-Ganesh idols', quantity: '1 set', isEssential: true },
      { name: 'दीपक (मिट्टी के)', nameEn: 'Clay diyas', quantity: '21+', isEssential: true },
      { name: 'कमल के फूल या गुलाब', nameEn: 'Lotus or rose flowers', quantity: 'As needed', isEssential: true },
      { name: 'लाल कपड़ा', nameEn: 'Red cloth', quantity: '1 meter', isEssential: true },
      { name: 'चावल, हल्दी, कुमकुम', nameEn: 'Rice, turmeric, kumkum', quantity: 'Small amounts', isEssential: true },
      { name: 'सुपारी, पान, लौंग, इलायची', nameEn: 'Betel nut, paan, cloves, cardamom', quantity: 'Small amounts', isEssential: true },
      { name: 'मिठाई (प्रसाद)', nameEn: 'Sweets (prasad)', quantity: 'As needed', isEssential: true },
      { name: 'घी', nameEn: 'Ghee', quantity: '250ml', isEssential: true },
      { name: 'धूप, अगरबत्ती', nameEn: 'Incense sticks', quantity: '1 packet', isEssential: true },
      { name: 'रंगोली सामग्री', nameEn: 'Rangoli materials', quantity: 'As needed', isEssential: false },
    ],
    timings: { muhurat: 'प्रदोष काल (संध्या 5:30 - 8:00)', muhuratEn: 'Pradosh Kaal (5:30 PM - 8:00 PM)', duration: '2-3 घंटे', durationEn: '2-3 hours' },
  },

  'ganesh-chaturthi-2026': {
    significance: 'गणेश चतुर्थी भगवान गणेश के जन्मोत्सव का पर्व है। 10 दिन तक गणपति बप्पा की पूजा-अर्चना की जाती है।',
    significanceEn: 'Ganesh Chaturthi celebrates the birth of Lord Ganesha. Worship continues for 10 days.',
    vidhiSteps: [
      { step: 1, title: 'गणेश मूर्ति स्थापना', titleEn: 'Ganesh Idol Installation', description: 'शुभ मुहूर्त में गणेश मूर्ति लाकर मंडप में स्थापित करें।', descriptionEn: 'Bring and install Ganesh idol in the mandap at an auspicious time.' },
      { step: 2, title: 'प्राण प्रतिष्ठा', titleEn: 'Pran Pratishtha', description: 'मूर्ति में प्राण प्रतिष्ठा करें — अक्षत, दूर्वा, सिंदूर चढ़ाएँ।', descriptionEn: 'Invoke life into the idol — offer rice, durva grass, and sindoor.' },
      { step: 3, title: 'षोडशोपचार पूजा', titleEn: 'Sixteen-step Worship', description: 'मोदक, दूर्वा, लाल फूल, सिंदूर से 16 चरणों में पूजा करें।', descriptionEn: 'Perform 16-step worship with modak, durva, red flowers, sindoor.' },
      { step: 4, title: 'गणेश आरती', titleEn: 'Ganesh Aarti', description: 'प्रातः-सायं "जय गणेश जय गणेश" आरती करें।', descriptionEn: 'Perform "Jai Ganesh Jai Ganesh" aarti morning and evening.' },
      { step: 5, title: 'विसर्जन (1.5/5/7/10 दिन)', titleEn: 'Visarjan', description: 'अनंत चतुर्दशी को शोभायात्रा के साथ मूर्ति विसर्जन करें।', descriptionEn: 'Immerse the idol with a procession on Anant Chaturdashi.' },
    ],
    samagriList: [
      { name: 'गणेश मूर्ति (मिट्टी)', nameEn: 'Ganesh idol (clay)', quantity: '1', isEssential: true },
      { name: 'मोदक / लड्डू', nameEn: 'Modak / Laddoo', quantity: '21', isEssential: true },
      { name: 'दूर्वा घास', nameEn: 'Durva grass', quantity: '21 blades', isEssential: true },
      { name: 'सिंदूर', nameEn: 'Sindoor', quantity: '1 packet', isEssential: true },
      { name: 'लाल फूल', nameEn: 'Red flowers', quantity: 'As needed', isEssential: true },
      { name: 'नारियल', nameEn: 'Coconut', quantity: '1', isEssential: true },
      { name: 'पान, सुपारी', nameEn: 'Paan, betel nut', quantity: '5 each', isEssential: true },
      { name: 'अगरबत्ती, धूप', nameEn: 'Incense, dhoop', quantity: '1 pack each', isEssential: true },
      { name: 'फल (केला, सेब)', nameEn: 'Fruits (banana, apple)', quantity: '5 each', isEssential: true },
    ],
    timings: { muhurat: 'मध्याह्न 11:00 - 1:30 बजे', muhuratEn: '11:00 AM - 1:30 PM', duration: '1.5 से 10 दिन', durationEn: '1.5 to 10 days' },
  },

  'maha-shivaratri-2026': {
    significance: 'महाशिवरात्रि भगवान शिव की सबसे प्रिय रात्रि है। इस दिन शिवलिंग पर जलाभिषेक और रात्रि जागरण किया जाता है।',
    significanceEn: 'Maha Shivaratri is the most sacred night of Lord Shiva. Devotees perform jalabhishek and night vigil.',
    vidhiSteps: [
      { step: 1, title: 'व्रत एवं स्नान', titleEn: 'Fasting & Bath', description: 'प्रातः स्नान कर निर्जला या फलाहार व्रत रखें।', descriptionEn: 'Take morning bath and observe nirjala or fruit-only fast.' },
      { step: 2, title: 'शिवलिंग पर जलाभिषेक', titleEn: 'Jalabhishek on Shivling', description: 'दूध, दही, शहद, घी, गंगाजल से शिवलिंग का अभिषेक करें।', descriptionEn: 'Perform abhishek with milk, curd, honey, ghee, and Ganga water.' },
      { step: 3, title: 'बेलपत्र एवं धतूरा अर्पण', titleEn: 'Offer Belpatra & Dhatura', description: 'शिवलिंग पर बेलपत्र, धतूरा, आक के फूल चढ़ाएँ।', descriptionEn: 'Offer belpatra (bilva leaves), dhatura, and aak flowers.' },
      { step: 4, title: 'चार प्रहर पूजा', titleEn: 'Four Prahar Worship', description: 'रात्रि के चार प्रहर में पूजा करें — हर प्रहर में "ॐ नमः शिवाय" का जाप।', descriptionEn: 'Worship in four prahars of the night, chanting "Om Namah Shivaya" each time.' },
      { step: 5, title: 'रात्रि जागरण एवं शिव भजन', titleEn: 'Night Vigil & Shiv Bhajan', description: 'पूरी रात जागकर शिव भजन, शिव चालीसा, रुद्राष्टक का पाठ करें।', descriptionEn: 'Stay awake all night with Shiv bhajans, Shiv Chalisa, and Rudrashtakam.' },
    ],
    samagriList: [
      { name: 'बेलपत्र', nameEn: 'Belpatra (bilva leaves)', quantity: '108', isEssential: true },
      { name: 'दूध', nameEn: 'Milk', quantity: '1 litre', isEssential: true },
      { name: 'धतूरा', nameEn: 'Dhatura', quantity: '5', isEssential: true },
      { name: 'भांग', nameEn: 'Bhang', quantity: 'Small amount', isEssential: false },
      { name: 'गंगाजल', nameEn: 'Ganga water', quantity: '1 bottle', isEssential: true },
      { name: 'शहद', nameEn: 'Honey', quantity: '100ml', isEssential: true },
      { name: 'चंदन', nameEn: 'Sandalwood paste', quantity: '1 packet', isEssential: true },
      { name: 'रुद्राक्ष माला', nameEn: 'Rudraksha mala', quantity: '1', isEssential: false },
      { name: 'श्वेत वस्त्र', nameEn: 'White cloth', quantity: '1', isEssential: false },
    ],
    timings: { muhurat: 'रात्रि पूजा — निशिथ काल (12:00 - 12:45 AM)', muhuratEn: 'Night worship — Nishith Kaal (12:00 - 12:45 AM)', duration: 'पूरी रात', durationEn: 'Full night' },
  },

  'holi-2026': {
    significance: 'होली बुराई पर अच्छाई की विजय का पर्व है। होलिका दहन के बाद अगले दिन रंगों से खेला जाता है।',
    significanceEn: 'Holi celebrates victory of good over evil. After Holika Dahan, colors are played the next day.',
    vidhiSteps: [
      { step: 1, title: 'होलिका दहन (पूर्व रात्रि)', titleEn: 'Holika Dahan (Night Before)', description: 'शुभ मुहूर्त में होलिका प्रज्वलित करें। गोबर के उपले, नारियल अर्पित करें।', descriptionEn: 'Light the Holika at the auspicious time. Offer cow dung cakes and coconut.' },
      { step: 2, title: 'होलिका परिक्रमा', titleEn: 'Holika Parikrama', description: 'होलिका की परिक्रमा करें, गेहूँ की बालें भूनें।', descriptionEn: 'Circumambulate the Holika and roast wheat stalks.' },
      { step: 3, title: 'रंग खेलना (धुलण्डी)', titleEn: 'Playing Colors (Dhulandi)', description: 'अगले दिन सुबह गुलाल, अबीर और रंगों से होली खेलें।', descriptionEn: 'Next morning, play with gulal, abeer, and colors.' },
      { step: 4, title: 'ठण्डाई एवं पकवान', titleEn: 'Thandai & Delicacies', description: 'ठण्डाई, गुझिया, मालपुआ, दही बड़ा बनाएँ।', descriptionEn: 'Prepare thandai, gujhiya, malpua, and dahi bada.' },
    ],
    samagriList: [
      { name: 'गोबर के उपले', nameEn: 'Cow dung cakes', quantity: '5-7', isEssential: true },
      { name: 'नारियल', nameEn: 'Coconut', quantity: '1', isEssential: true },
      { name: 'गुलाल, अबीर', nameEn: 'Gulal, Abeer', quantity: 'As needed', isEssential: true },
      { name: 'रंग (प्राकृतिक)', nameEn: 'Colors (natural)', quantity: 'As needed', isEssential: true },
      { name: 'पिचकारी', nameEn: 'Water guns', quantity: 'As needed', isEssential: false },
      { name: 'गुझिया सामग्री', nameEn: 'Gujhiya ingredients', quantity: 'As needed', isEssential: false },
    ],
    timings: { muhurat: 'होलिका दहन — सायं 6:30 - 8:45 (भद्रा उपरांत)', muhuratEn: 'Holika Dahan — 6:30 PM - 8:45 PM (after Bhadra)', duration: '2 दिन', durationEn: '2 days' },
  },

  'janmashtami-2026': {
    significance: 'जन्माष्टमी भगवान श्री कृष्ण के जन्मोत्सव का पर्व है। भाद्रपद कृष्ण अष्टमी को रात 12 बजे कृष्ण जन्म मनाया जाता है।',
    significanceEn: 'Janmashtami celebrates Lord Krishna\'s birth. His birth is celebrated at midnight on Bhadrapada Krishna Ashtami.',
    vidhiSteps: [
      { step: 1, title: 'व्रत रखें', titleEn: 'Observe Fast', description: 'सूर्योदय से मध्यरात्रि तक निर्जला व्रत रखें।', descriptionEn: 'Observe nirjala fast from sunrise to midnight.' },
      { step: 2, title: 'कृष्ण झाँकी सजाएँ', titleEn: 'Decorate Krishna Jhanki', description: 'कृष्ण जन्म की झाँकी सजाएँ — पालना, मटकी, बाँसुरी रखें।', descriptionEn: 'Set up Krishna birth scene — cradle, pot, flute.' },
      { step: 3, title: 'मध्यरात्रि जन्मोत्सव', titleEn: 'Midnight Celebration', description: 'रात 12 बजे शंख बजाएँ, कृष्ण मूर्ति को स्नान कराएँ, पालने में रखें।', descriptionEn: 'At midnight blow conch, bathe Krishna idol, place in cradle.' },
      { step: 4, title: 'भोग एवं आरती', titleEn: 'Bhog & Aarti', description: '56 भोग (छप्पन भोग) या माखन-मिश्री अर्पित करें, आरती करें।', descriptionEn: 'Offer 56 bhog or butter-mishri, perform aarti.' },
      { step: 5, title: 'दही हाण्डी (अगले दिन)', titleEn: 'Dahi Handi (Next Day)', description: 'अगले दिन गोपालकाला मनाएँ — दही हाण्डी फोड़ें।', descriptionEn: 'Celebrate Gopalkala next day — break the dahi handi.' },
    ],
    samagriList: [
      { name: 'कृष्ण मूर्ति/लड्डू गोपाल', nameEn: 'Krishna idol/Laddu Gopal', quantity: '1', isEssential: true },
      { name: 'पालना (झूला)', nameEn: 'Cradle', quantity: '1', isEssential: true },
      { name: 'माखन, मिश्री', nameEn: 'Butter, mishri', quantity: 'As needed', isEssential: true },
      { name: 'पंचामृत', nameEn: 'Panchamrit', quantity: '1 bowl', isEssential: true },
      { name: 'तुलसी पत्र', nameEn: 'Tulsi leaves', quantity: '21', isEssential: true },
      { name: 'बाँसुरी, मोर पंख', nameEn: 'Flute, peacock feather', quantity: '1 each', isEssential: false },
      { name: 'फल एवं मिठाई', nameEn: 'Fruits and sweets', quantity: 'As needed', isEssential: true },
    ],
    timings: { muhurat: 'मध्यरात्रि 12:00 बजे (रोहिणी नक्षत्र)', muhuratEn: 'Midnight 12:00 AM (Rohini Nakshatra)', duration: '1 दिन (+ दही हाण्डी)', durationEn: '1 day (+ Dahi Handi)' },
  },

  'dussehra-2026': {
    significance: 'विजयादशमी — भगवान राम द्वारा रावण वध और माँ दुर्गा द्वारा महिषासुर वध की विजय का पर्व।',
    significanceEn: 'Vijayadashami celebrates Lord Ram\'s victory over Ravana and Goddess Durga\'s victory over Mahishasura.',
    vidhiSteps: [
      { step: 1, title: 'शस्त्र पूजा', titleEn: 'Shastra Puja', description: 'शस्त्रों, वाहनों, उपकरणों की पूजा करें — यह शमी पूजन का भी दिन है।', descriptionEn: 'Worship weapons, vehicles, and tools. Also worship the Shami tree.' },
      { step: 2, title: 'शमी वृक्ष पूजन', titleEn: 'Shami Tree Worship', description: 'शमी वृक्ष की पूजा करें, पत्ते एक-दूसरे को "सोना" के रूप में दें।', descriptionEn: 'Worship Shami tree, exchange leaves as "gold" with each other.' },
      { step: 3, title: 'रावण दहन', titleEn: 'Ravan Dahan', description: 'सायं काल रावण, कुम्भकरण, मेघनाद के पुतले जलाएँ।', descriptionEn: 'In the evening, burn effigies of Ravana, Kumbhakarna, and Meghnath.' },
      { step: 4, title: 'सीमोल्लंघन', titleEn: 'Simollanghan', description: 'गाँव/शहर की सीमा पार करना शुभ माना जाता है।', descriptionEn: 'Crossing the boundary of your village/city is considered auspicious.' },
    ],
    samagriList: [
      { name: 'शमी के पत्ते', nameEn: 'Shami leaves', quantity: 'As needed', isEssential: true },
      { name: 'अपराजिता के फूल', nameEn: 'Aparajita flowers', quantity: 'As needed', isEssential: false },
      { name: 'आयुध/उपकरण (पूजा हेतु)', nameEn: 'Weapons/tools (for worship)', quantity: 'As needed', isEssential: true },
      { name: 'रोली, चावल, फूल', nameEn: 'Roli, rice, flowers', quantity: 'Small amounts', isEssential: true },
    ],
    timings: { muhurat: 'विजय मुहूर्त — दोपहर 2:00 - 2:45', muhuratEn: 'Vijay Muhurat — 2:00 PM - 2:45 PM', duration: '1 दिन', durationEn: '1 day' },
  },

  'raksha-bandhan-2026': {
    significance: 'रक्षा बंधन भाई-बहन के प्रेम और रक्षा के बंधन का पर्व है। बहन भाई की कलाई पर राखी बाँधती है।',
    significanceEn: 'Raksha Bandhan celebrates the bond of love and protection between brothers and sisters.',
    vidhiSteps: [
      { step: 1, title: 'तैयारी', titleEn: 'Preparation', description: 'थाली में राखी, रोली, चावल, दीपक, मिठाई सजाएँ।', descriptionEn: 'Arrange rakhi, roli, rice, diya, and sweets on a plate.' },
      { step: 2, title: 'तिलक एवं राखी', titleEn: 'Tilak & Rakhi', description: 'भाई के माथे पर रोली-चावल का तिलक लगाएँ, कलाई पर राखी बाँधें।', descriptionEn: 'Apply roli-rice tilak on brother\'s forehead, tie rakhi on his wrist.' },
      { step: 3, title: 'आरती एवं मिठाई', titleEn: 'Aarti & Sweets', description: 'भाई की आरती उतारें, मिठाई खिलाएँ।', descriptionEn: 'Perform aarti of brother, feed sweets.' },
      { step: 4, title: 'उपहार', titleEn: 'Gifts', description: 'भाई बहन को उपहार और रक्षा का वचन देता है।', descriptionEn: 'Brother gives gift and promises protection to sister.' },
    ],
    samagriList: [
      { name: 'राखी', nameEn: 'Rakhi', quantity: '1+', isEssential: true },
      { name: 'रोली', nameEn: 'Roli (kumkum)', quantity: '1 packet', isEssential: true },
      { name: 'चावल (अक्षत)', nameEn: 'Rice (akshat)', quantity: 'Small amount', isEssential: true },
      { name: 'दीपक', nameEn: 'Diya', quantity: '1', isEssential: true },
      { name: 'मिठाई', nameEn: 'Sweets', quantity: 'As needed', isEssential: true },
      { name: 'पूजा की थाली', nameEn: 'Puja thali', quantity: '1', isEssential: true },
    ],
    timings: { muhurat: 'प्रातः अभिजित मुहूर्त — सुबह 11:55 - 12:43', muhuratEn: 'Abhijit Muhurat — 11:55 AM - 12:43 PM', duration: '1 दिन', durationEn: '1 day' },
  },

  'karwa-chauth-2026': {
    significance: 'करवा चौथ सुहागन स्त्रियाँ पति की दीर्घायु के लिए निर्जला व्रत रखती हैं। चंद्रोदय के बाद व्रत खोला जाता है।',
    significanceEn: 'Karwa Chauth — married women observe nirjala fast for their husband\'s long life. Fast is broken after moonrise.',
    vidhiSteps: [
      { step: 1, title: 'सरगी (प्रातः)', titleEn: 'Sargi (Early Morning)', description: 'सूर्योदय से पहले सास द्वारा दी गई सरगी खाएँ।', descriptionEn: 'Eat sargi given by mother-in-law before sunrise.' },
      { step: 2, title: 'निर्जला व्रत', titleEn: 'Nirjala Fast', description: 'पूरे दिन बिना अन्न-जल व्रत रखें।', descriptionEn: 'Observe strict fast without food or water all day.' },
      { step: 3, title: 'करवा चौथ कथा', titleEn: 'Karwa Chauth Katha', description: 'सायं काल महिलाएँ एकत्र होकर करवा चौथ की कथा सुनें।', descriptionEn: 'In the evening, women gather and listen to the Karwa Chauth story.' },
      { step: 4, title: 'चंद्र दर्शन एवं अर्घ्य', titleEn: 'Moon Sighting & Arghya', description: 'चंद्रोदय पर छलनी से चाँद देखें, पति का चेहरा देखें, अर्घ्य दें।', descriptionEn: 'See the moon through a sieve, then look at husband\'s face, offer arghya.' },
      { step: 5, title: 'व्रत तोड़ना', titleEn: 'Breaking the Fast', description: 'पति के हाथ से जल पिएँ और प्रसाद खाएँ।', descriptionEn: 'Drink water from husband\'s hands and eat prasad.' },
    ],
    samagriList: [
      { name: 'करवा (मिट्टी का)', nameEn: 'Karwa (clay pot)', quantity: '1', isEssential: true },
      { name: 'छलनी', nameEn: 'Sieve', quantity: '1', isEssential: true },
      { name: 'करवा चौथ कथा पुस्तक', nameEn: 'Karwa Chauth Katha book', quantity: '1', isEssential: true },
      { name: 'सिंगार सामग्री (मेहंदी, बिंदी, चूड़ी)', nameEn: 'Shringar items (mehendi, bindi, bangles)', quantity: 'As needed', isEssential: true },
      { name: 'दीपक, अगरबत्ती', nameEn: 'Diya, incense', quantity: '1 each', isEssential: true },
      { name: 'पूजा थाली', nameEn: 'Puja thali', quantity: '1', isEssential: true },
    ],
    timings: { muhurat: 'चंद्रोदय — सायं 7:30 - 8:00 (अनुमानित)', muhuratEn: 'Moonrise — approx. 7:30 PM - 8:00 PM', duration: 'सूर्योदय से चंद्रोदय', durationEn: 'Sunrise to moonrise' },
  },

  'hanuman-jayanti-2026': {
    significance: 'हनुमान जयंती बजरंगबली के जन्मोत्सव का पर्व है। चैत्र पूर्णिमा को मनाया जाता है।',
    significanceEn: 'Hanuman Jayanti celebrates the birth of Lord Hanuman. Observed on Chaitra Purnima.',
    vidhiSteps: [
      { step: 1, title: 'प्रातः स्नान एवं व्रत', titleEn: 'Morning Bath & Fast', description: 'ब्रह्म मुहूर्त में स्नान कर व्रत रखें।', descriptionEn: 'Bathe at Brahma Muhurat and observe fast.' },
      { step: 2, title: 'हनुमान जी को सिंदूर चोला', titleEn: 'Sindoor Chola to Hanuman', description: 'हनुमान मूर्ति को सिंदूर और तेल चढ़ाएँ।', descriptionEn: 'Apply sindoor and oil on Hanuman idol.' },
      { step: 3, title: 'हनुमान चालीसा पाठ', titleEn: 'Hanuman Chalisa Recitation', description: 'हनुमान चालीसा का 7 या 11 बार पाठ करें।', descriptionEn: 'Recite Hanuman Chalisa 7 or 11 times.' },
      { step: 4, title: 'सुन्दरकाण्ड पाठ', titleEn: 'Sundarkand Path', description: 'सुन्दरकाण्ड का सामूहिक पाठ करें।', descriptionEn: 'Perform group recitation of Sundarkand.' },
      { step: 5, title: 'प्रसाद वितरण', titleEn: 'Prasad Distribution', description: 'बेसन के लड्डू, केले प्रसाद में चढ़ाएँ और वितरित करें।', descriptionEn: 'Offer besan laddoo and bananas as prasad and distribute.' },
    ],
    samagriList: [
      { name: 'सिंदूर', nameEn: 'Sindoor', quantity: '1 packet', isEssential: true },
      { name: 'चमेली का तेल', nameEn: 'Jasmine oil', quantity: '100ml', isEssential: true },
      { name: 'लाल फूल, माला', nameEn: 'Red flowers, garland', quantity: 'As needed', isEssential: true },
      { name: 'बेसन के लड्डू', nameEn: 'Besan laddoo', quantity: '11', isEssential: true },
      { name: 'केले', nameEn: 'Bananas', quantity: '5-7', isEssential: true },
      { name: 'हनुमान चालीसा पुस्तक', nameEn: 'Hanuman Chalisa book', quantity: '1', isEssential: false },
    ],
    timings: { muhurat: 'सूर्योदय मुहूर्त — प्रातः 5:30 - 7:00', muhuratEn: 'Sunrise Muhurat — 5:30 AM - 7:00 AM', duration: '1 दिन', durationEn: '1 day' },
  },

  'chhath-puja-2026': {
    significance: 'छठ पूजा सूर्य देव और छठी मैया की आराधना का महापर्व है। 4 दिन का कठोर व्रत रखा जाता है।',
    significanceEn: 'Chhath Puja is the great festival of worshipping Surya Dev and Chhathi Maiya. A strict 4-day fast is observed.',
    vidhiSteps: [
      { step: 1, title: 'नहाय खाय (दिन 1)', titleEn: 'Nahay Khay (Day 1)', description: 'स्नान के बाद सात्विक भोजन (कद्दू-दाल-भात) करें।', descriptionEn: 'After bath, eat sattvic food (pumpkin-dal-rice).' },
      { step: 2, title: 'खरना (दिन 2)', titleEn: 'Kharna (Day 2)', description: 'शाम को गुड़ की खीर, पूड़ी बनाकर व्रत करें। इसके बाद 36 घंटे निर्जला।', descriptionEn: 'In the evening, prepare jaggery kheer and puri. Nirjala fast for 36 hours follows.' },
      { step: 3, title: 'सांझ का अर्घ्य (दिन 3)', titleEn: 'Evening Arghya (Day 3)', description: 'डूबते सूर्य को जल में खड़े होकर अर्घ्य दें। ठेकुआ, फल अर्पित करें।', descriptionEn: 'Stand in water and offer arghya to the setting sun. Offer thekua and fruits.' },
      { step: 4, title: 'उगते सूर्य को अर्घ्य (दिन 4)', titleEn: 'Morning Arghya (Day 4)', description: 'प्रातः उगते सूर्य को अर्घ्य दें। व्रत पूर्ण, प्रसाद वितरण करें।', descriptionEn: 'Offer arghya to the rising sun at dawn. Fast concludes with prasad distribution.' },
    ],
    samagriList: [
      { name: 'सूप (बाँस)', nameEn: 'Soop (bamboo tray)', quantity: '2', isEssential: true },
      { name: 'ठेकुआ', nameEn: 'Thekua', quantity: 'As needed', isEssential: true },
      { name: 'गन्ना', nameEn: 'Sugarcane', quantity: '5-7 sticks', isEssential: true },
      { name: 'नारियल', nameEn: 'Coconut', quantity: '2', isEssential: true },
      { name: 'केला, सेब, संतरा (मौसमी फल)', nameEn: 'Seasonal fruits', quantity: 'As needed', isEssential: true },
      { name: 'गुड़', nameEn: 'Jaggery', quantity: '500g', isEssential: true },
      { name: 'चावल का आटा', nameEn: 'Rice flour', quantity: '1kg', isEssential: true },
      { name: 'दीपक, अगरबत्ती', nameEn: 'Diya, incense', quantity: 'As needed', isEssential: true },
    ],
    timings: { muhurat: 'सांझ अर्घ्य — 5:15 PM, उषा अर्घ्य — 6:20 AM', muhuratEn: 'Evening Arghya — 5:15 PM, Morning Arghya — 6:20 AM', duration: '4 दिन', durationEn: '4 days' },
  },

  'akshaya-tritiya-2026': {
    significance: 'अक्षय तृतीया पर किया गया दान-पुण्य अक्षय (कभी न घटने वाला) होता है। सोना खरीदना शुभ माना जाता है।',
    significanceEn: 'Charity and good deeds on Akshaya Tritiya bring everlasting merit. Buying gold is considered auspicious.',
    vidhiSteps: [
      { step: 1, title: 'स्नान एवं पूजा', titleEn: 'Bath & Worship', description: 'प्रातः स्नान कर विष्णु-लक्ष्मी का पूजन करें।', descriptionEn: 'Bathe in the morning and worship Vishnu-Lakshmi.' },
      { step: 2, title: 'दान-पुण्य', titleEn: 'Charity', description: 'जल, अन्न, वस्त्र, छाता का दान करें — सब अक्षय फल देता है।', descriptionEn: 'Donate water, food, clothes, umbrella — all give everlasting merit.' },
      { step: 3, title: 'सोना खरीदें', titleEn: 'Buy Gold', description: 'सोने-चाँदी की खरीदारी, नए व्यापार शुरू करना शुभ।', descriptionEn: 'Buying gold/silver, starting new ventures is auspicious.' },
      { step: 4, title: 'सत्यनारायण कथा', titleEn: 'Satyanarayan Katha', description: 'सत्यनारायण भगवान की कथा करें और प्रसाद बाँटें।', descriptionEn: 'Perform Satyanarayan Katha and distribute prasad.' },
    ],
    samagriList: [
      { name: 'गंगाजल', nameEn: 'Ganga water', quantity: '1 bottle', isEssential: true },
      { name: 'तुलसी पत्र', nameEn: 'Tulsi leaves', quantity: '21', isEssential: true },
      { name: 'पीले पुष्प', nameEn: 'Yellow flowers', quantity: 'As needed', isEssential: true },
      { name: 'चंदन, धूप', nameEn: 'Sandalwood, incense', quantity: 'As needed', isEssential: true },
      { name: 'दान सामग्री (अन्न, वस्त्र)', nameEn: 'Donation items (food, clothes)', quantity: 'As per capacity', isEssential: true },
    ],
    timings: { muhurat: 'पूरा दिन शुभ — विशेषकर प्रातः 7:00 - 12:30', muhuratEn: 'Entire day is auspicious — especially 7:00 AM - 12:30 PM', duration: '1 दिन', durationEn: '1 day' },
  },

  'guru-purnima-2026': {
    significance: 'गुरु पूर्णिमा गुरुओं और शिक्षकों के प्रति कृतज्ञता प्रकट करने का पर्व है। महर्षि व्यास का जन्मदिन भी है।',
    significanceEn: 'Guru Purnima is a day to express gratitude to gurus and teachers. It is also the birthday of Maharishi Vyasa.',
    vidhiSteps: [
      { step: 1, title: 'गुरु वंदना', titleEn: 'Guru Vandana', description: 'गुरु के चरण स्पर्श करें, "गुरुर्ब्रह्मा गुरुर्विष्णु" मंत्र बोलें।', descriptionEn: 'Touch guru\'s feet, chant "Gurur Brahma Gurur Vishnu" mantra.' },
      { step: 2, title: 'गुरु पूजन', titleEn: 'Guru Pujan', description: 'गुरु को आसन देकर पुष्प, फल, वस्त्र अर्पित करें।', descriptionEn: 'Offer seat, flowers, fruits, and clothes to the guru.' },
      { step: 3, title: 'व्यास पूजन', titleEn: 'Vyasa Pujan', description: 'महर्षि व्यास की प्रतिमा/चित्र का पूजन करें।', descriptionEn: 'Worship the image/idol of Maharishi Vyasa.' },
      { step: 4, title: 'आध्यात्मिक अध्ययन', titleEn: 'Spiritual Study', description: 'गुरु से प्राप्त शिक्षा का मनन करें, ग्रंथ पढ़ें।', descriptionEn: 'Reflect on guru\'s teachings, read scriptures.' },
    ],
    samagriList: [
      { name: 'फूल, माला', nameEn: 'Flowers, garland', quantity: 'As needed', isEssential: true },
      { name: 'फल', nameEn: 'Fruits', quantity: '5', isEssential: true },
      { name: 'वस्त्र (दक्षिणा)', nameEn: 'Clothes (dakshina)', quantity: '1', isEssential: false },
      { name: 'मिठाई', nameEn: 'Sweets', quantity: 'As needed', isEssential: true },
      { name: 'चंदन, अक्षत', nameEn: 'Sandalwood, rice', quantity: 'Small amount', isEssential: true },
    ],
    timings: { muhurat: 'प्रातः — पूर्णिमा तिथि काल', muhuratEn: 'Morning — during Purnima tithi', duration: '1 दिन', durationEn: '1 day' },
  },

  'sharad-navratri-2026': {
    significance: 'शारदीय नवरात्रि अश्विन शुक्ल प्रतिपदा से नवमी तक 9 दिन माँ दुर्गा की उपासना का महापर्व है।',
    significanceEn: 'Sharad Navratri is the 9-day grand festival of Goddess Durga worship from Ashwin Shukla Pratipada to Navami.',
    vidhiSteps: [
      { step: 1, title: 'घटस्थापना', titleEn: 'Ghatasthapana', description: 'प्रतिपदा को कलश स्थापना करें, ज्योत जलाएँ, जौ बोएँ।', descriptionEn: 'Install kalash on Pratipada, light the lamp, sow barley.' },
      { step: 2, title: 'नौ दिन नौ रूप पूजा', titleEn: 'Nine Forms Worship', description: 'प्रत्येक दिन दुर्गा के एक स्वरूप की पूजा करें — शैलपुत्री से सिद्धिदात्री तक।', descriptionEn: 'Each day worship one form of Durga — from Shailputri to Siddhidatri.' },
      { step: 3, title: 'दुर्गा पाठ', titleEn: 'Durga Path', description: 'दुर्गा सप्तशती, दुर्गा चालीसा या ललिता सहस्रनाम पाठ करें।', descriptionEn: 'Recite Durga Saptashati, Durga Chalisa, or Lalita Sahasranama.' },
      { step: 4, title: 'गरबा/डांडिया', titleEn: 'Garba/Dandiya', description: 'रात्रि में गरबा-डांडिया खेलें (विशेषकर गुजरात परम्परा)।', descriptionEn: 'Play Garba-Dandiya at night (especially Gujarati tradition).' },
      { step: 5, title: 'कन्या पूजन एवं हवन', titleEn: 'Kanya Pujan & Havan', description: 'अष्टमी/नवमी को कन्या पूजन और हवन करें।', descriptionEn: 'Perform Kanya Pujan and Havan on Ashtami/Navami.' },
    ],
    samagriList: [
      { name: 'कलश, नारियल, आम पत्ते', nameEn: 'Kalash, coconut, mango leaves', quantity: '1 set', isEssential: true },
      { name: 'जौ', nameEn: 'Barley', quantity: '100g', isEssential: true },
      { name: 'लाल चुनरी', nameEn: 'Red chunri', quantity: '1', isEssential: true },
      { name: 'अखण्ड ज्योति (घी/तेल)', nameEn: 'Akhand Jyoti', quantity: '1', isEssential: true },
      { name: 'दुर्गा सप्तशती', nameEn: 'Durga Saptashati', quantity: '1', isEssential: false },
      { name: 'लाल फूल, श्रृंगार', nameEn: 'Red flowers, shringar', quantity: 'As needed', isEssential: true },
      { name: 'हवन सामग्री', nameEn: 'Havan samagri', quantity: '250g', isEssential: false },
      { name: 'कन्या पूजन प्रसाद', nameEn: 'Kanya Pujan prasad', quantity: '9 sets', isEssential: true },
    ],
    timings: { muhurat: 'प्रातः 6:00 - 8:00 (घटस्थापना)', muhuratEn: '6:00 AM - 8:00 AM (Ghatasthapana)', duration: '9 दिन', durationEn: '9 days' },
  },
};

export function getFestivalDetails(festivalId: string): FestivalDetail | null {
  return FESTIVAL_DETAILS[festivalId] || null;
}
