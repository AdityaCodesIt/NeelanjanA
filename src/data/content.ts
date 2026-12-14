import { ServiceItem, VicharArticle, Testimonial, FAQItem, GrahaPeriod } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'consultation',
    number: '01',
    title: 'Vedic Astrology Consultation',
    titleHi: 'वैदिक ज्योतिष परामर्श',
    duration: '60 min',
    priceInr: 3500,
    priceUsd: 75,
    shortDesc: 'A comprehensive reading of your Janma Kundli, current Mahadasha-Antardasha, and actionable guidance for major life crossroads.',
    shortDescHi: 'आपकी जन्म कुंडली, वर्तमान महादशा-अंतर्दशा और प्रमुख जीवन निर्णयों के लिए समग्र एवं व्यावहारिक मार्गदर्शन।',
    fullDesc: 'We examine your birth chart as a living map of karmic tendencies. Rather than passive predictions, the session focuses on your current planetary cycles, career direction, relationship dynamics, and psychological patterns. You receive a structured perspective to make informed, sovereign decisions.',
    fullDescHi: 'हम आपकी जन्म कुंडली को केवल भविष्यफल नहीं, अपितु प्रारब्ध और स्वभाव का सजीव मानचित्र मानते हैं। सत्र में आपकी वर्तमान दशा, आजीविका, संबंध और निर्णय-क्षमता पर प्रामाणिक विश्लेषण प्रस्तुत किया जाता है।',
    whoItsFor: [
      'Individuals facing career transitions or business decisions',
      'Those navigating marital or relationship crossroads',
      'Anyone seeking clarity on health or recurring emotional cycles',
      'Seekers wanting an unhurried, grounded reading without superstitious remedies'
    ],
    whoItsForHi: [
      'व्यावसायिक या आजीविका संबंधी महत्वपूर्ण मोड़ पर खड़े व्यक्ति',
      'विवाह अथवा संबंधों में सामंजस्य और स्पष्टता चाहने वाले',
      'पारंपरिक एवं अंधविश्वास-मुक्त ज्योतिषीय विश्लेषण के इच्छुक'
    ],
    whatToPrepare: [
      'Exact date of birth (Day, Month, Year)',
      'Accurate time of birth (from official birth certificate or hospital record)',
      'City, state, and country of birth',
      '2 to 3 specific focus areas or questions you wish to explore'
    ],
    whatToPrepareHi: [
      'जन्म की सटीक तारीख, माह और वर्ष',
      'सटीक जन्म समय (जन्म प्रमाण-पत्र अनुसार)',
      'जन्म का स्थान (शहर, राज्य, देश)',
      'वे 2-3 विशिष्ट विषय जिन पर आप विचार करना चाहते हैं'
    ],
    modes: ['video', 'whatsapp', 'phone']
  },
  {
    id: 'kundli-analysis',
    number: '02',
    title: 'In-Depth Kundli Analysis',
    titleHi: 'विस्तृत कुंडली विश्लेषण',
    duration: '90 min',
    priceInr: 5100,
    priceUsd: 110,
    shortDesc: 'Deep-dive examination encompassing the Rashi chart (D1), Navamsha (D9), Dashamsha (D10), and planetary strengths (Shadbala).',
    shortDescHi: 'लग्न चक्र (D1), नवांश (D9), दशमांश (D10) और षड्बल की सूक्ष्म जांच के साथ विस्तृत एवं दीर्घकालिक जीवन-विश्लेषण।',
    fullDesc: 'For those who wish to understand the foundational architecture of their chart. We cross-examine the natal chart with vital divisional charts (vargas), assessing innate strengths (Shadbala), karmic knots (Rahu-Ketu axis), and the spiritual trajectory encoded in the Navamsha.',
    fullDescHi: 'यह सत्र कुंडली के मूल आधार को समझने हेतु है। इसमें लग्न चक्र के साथ मुख्य वर्ग चक्रों (विशेषतः नवांश एवं दशमांश), षड्बल और राहु-केतु अक्ष का गहन परीक्षण किया जाता है।',
    whoItsFor: [
      'Deep study of life purpose and dharma (spiritual orientation)',
      'Entrepreneurs seeking long-term planetary suitability for enterprise',
      'Parents seeking an ethical, non-fatalistic understanding of a child\'s nature',
      'Students of Jyotish seeking comparative classical analysis'
    ],
    whoItsForHi: [
      'जीवन उद्देश्य, स्वभाव और आत्मिक दिशा को गहराई से समझने हेतु',
      'दीर्घकालिक उद्यम और कार्यक्षेत्र की अनुकूलता जानने के लिए',
      'बच्चों की स्वाभाविक प्रतिभा को समझने हेतु संवेदनशील अभिभावक'
    ],
    whatToPrepare: [
      'Verified birth data (vital for divisional chart accuracy)',
      'Brief chronological milestones (past key dates for rectification verification)',
      'Primary areas of inquiry'
    ],
    whatToPrepareHi: [
      'सत्यापित जन्म विवरण (वर्ग चक्रों की सूक्ष्मता हेतु अनिवार्य)',
      'जीवन की 2-3 पुरानी महत्वपूर्ण तिथियां (समय शुद्धिकरण हेतु)'
    ],
    modes: ['video', 'whatsapp', 'phone']
  },
  {
    id: 'muhurat',
    number: '03',
    title: 'Muhurat & Timing of Undertakings',
    titleHi: 'शुभ मुहूर्त एवं समय चयन',
    duration: '45 min',
    priceInr: 2800,
    priceUsd: 60,
    shortDesc: 'Selection of optimal planetary windows for marriage, business launch, home acquisition, or critical legal filings.',
    shortDescHi: 'विवाह, नवीन व्यापार आरंभ, गृह प्रवेश अथवा महत्वपूर्ण अनुबंधों हेतु ज्योतिषीय काल-शुद्धि एवं सर्वश्रेष्ठ मुहूर्त।',
    fullDesc: 'Classical Vedic electional astrology (Muhurat) does not create miracles; it harmonizes human initiative with cosmic tide. We analyze Tithi, Nakshatra, Yoga, Karana, Vara, and the rising Lagna to identify intervals of strength and minimize combust or malefic impediments.',
    fullDescHi: 'मुहूर्त मनुष्य के प्रयास को समष्टि के अनुकूल काल से जोड़ने की विद्या है। हम पञ्चाङ्ग के पाँचों अंगों और लग्न शुद्धि के आधार पर आपके कार्य हेतु सबसे अनुकूल समय निर्धारित करते हैं।',
    whoItsFor: [
      'Dates for marriage rituals (Vivaha Samskara)',
      'Inauguration of businesses, corporations, and product launches',
      'Property purchase, Bhoomi Pujan, and Griha Pravesh',
      'Commencing medical procedures or significant voyages'
    ],
    whoItsForHi: [
      'विवाह संस्कार हेतु शुभ तिथियों का चयन',
      'व्यवसाय अथवा प्रतिष्ठान का उद्घाटन',
      'गृह प्रवेश एवं भूमि पूजन',
      'महत्वपूर्ण संविदाओं पर हस्ताक्षर'
    ],
    whatToPrepare: [
      'Nature of the venture or ceremony',
      'Desired target window (e.g., between Nov 15 and Dec 20)',
      'Birth details of the principal persons involved',
      'Geographical location where the event will take place'
    ],
    whatToPrepareHi: [
      'कार्य अथवा अनुष्ठान का स्वरूप',
      'संभावित समयावधि (उदा. 15 नवंबर से 20 दिसंबर के मध्य)',
      'संबद्ध मुख्य व्यक्तियों का जन्म विवरण',
      'आयोजन का स्थान (अक्षांश-देशांतर शुद्धि हेतु)'
    ],
    modes: ['video', 'whatsapp', 'phone']
  }
];

export const VICHAR_ARTICLES: VicharArticle[] = [
  {
    id: 'dasha-spiral',
    slug: 'architecture-of-vimshottari-dasha',
    title: 'The Architecture of Vimshottari Dasha: Time as a Spiral, Not a Line',
    titleHi: 'विंशोत्तरी दशा का विधान: काल एक वृत्त है, रेखा नहीं',
    category: 'Vimshottari Dasha',
    categoryHi: 'विंशोत्तरी दशा',
    issueNumber: '01',
    readTime: '6 min read',
    publishedDate: 'Autumn 2026',
    summary: 'Why the 120-year cycle of Parashara is not a rigid timetable of fate, but an evolving curriculum of consciousness through the nine planetary archetypes.',
    summaryHi: 'महर्षि पराशर द्वारा वर्णित 120 वर्षीय विंशोत्तरी चक्र भाग्यवाद का बंधन नहीं, अपितु चेतना के क्रमिक विकास का ब्रह्मांडीय पाठ्यक्रम है।',
    pullQuote: 'Dasha does not happen to you; it awakens what has been slumbering within the soil of your mind.',
    pullQuoteHi: 'दशा आपके ऊपर घटित नहीं होती; वह तो केवल आपके अंतःकरण में सुप्त बीजों को अनुकूल ऋतु देती है।',
    isPublished: true,
    content: [
      'In contemporary discussions, planetary periods are frequently misunderstood as arbitrary sentencing: a "good period" of Jupiter or a "dreaded period" of Saturn. Classical Jyotish according to the Brihat Parashara Hora Shastra takes an entirely different stance.',
      'The 120-year cycle of the Vimshottari Dasha mirrors human potential. It begins with the ruling planet of your Janma Nakshatra (birth moon asterism) and proceeds through a fixed cosmic sequence: Ketu (7), Venus (20), Sun (6), Moon (10), Mars (7), Rahu (18), Jupiter (16), Saturn (19), and Mercury (17).',
      'Notice the sequence. Ketu introduces detachment and karmic memory; immediately following is Venus, immersing the soul in worldly beauty and relationships. The Sun then demands self-illumination and accountability, followed by the Moon softening the consciousness into emotional attunement. Mars spurs purposeful action, only for Rahu to challenge conventional boundaries with burning desire.',
      'When this rhythm is understood, one stops asking: "When will my bad time end?" and begins inquiring: "What faculty of consciousness is this planetary teacher asking me to cultivate right now?"',
      'A Saturn period is not designed to impoverish; it is designed to strip away the superfluous. A Jupiter period is not merely monetary gain; it is the expansion of wisdom and ethical integrity. When the practitioner explains this context, the client moves from anxiety to grounded agency.'
    ],
    contentHi: [
      'आधुनिक समय में दशाओं को प्रायः "अच्छा समय" या "बुरा समय" जैसे सतही सांचों में बांध दिया जाता है। पराशर होरा शास्त्र का दृष्टिकोण इसके सर्वथा विपरीत है।',
      '120 वर्षों का विंशोत्तरी चक्र मनुष्य के आत्मिक विकास का क्रम है। यह जन्म नक्षत्र के स्वामी से आरंभ होकर केतु, शुक्र, सूर्य, चन्द्र, मंगल, राहु, गुरु, शनि और बुध के शाश्वत क्रम में आगे बढ़ता है।',
      'इस क्रम पर ध्यान दें। केतु का वैराग्य और अतीत के संस्कार समाप्त होते ही शुक्र का सांसारिक सौंदर्य और संबंध आते हैं। उसके बाद सूर्य का आत्म-तेज और चन्द्रमा की संवेदना।',
      'जब इस आंतरिक प्रवाह को समझा जाता है, तो व्यक्ति भयभीत होने के बजाय यह प्रश्न करता है: "यह ग्रह मुझसे इस समय किस गुण की परिपक्वता मांग रहा है?"'
    ]
  },
  {
    id: 'muhurat-resonance',
    slug: 'muhurat-planetary-resonance-windows',
    title: 'Why Muhurat is Not Superstition: Cosmic Tides and Windows of Action',
    titleHi: 'मुहूर्त और काल-शुद्धि: अंधविश्वास नहीं, प्राकृतिक लय के साथ समन्वय',
    category: 'Muhurat & Timing',
    categoryHi: 'मुहूर्त विज्ञान',
    issueNumber: '02',
    readTime: '8 min read',
    publishedDate: 'Summer 2026',
    summary: 'A sailor does not command the ocean winds, but hoists the sail when the tide turns. Exploring the rational mechanics of Panchanga and electional astrology.',
    summaryHi: 'नाविक वायु को नियंत्रित नहीं कर सकता, किंतु अनुकूल ज्वार आने पर पाल अवश्य खोल सकता है। पञ्चाङ्ग और मुहूर्त का तार्किक विवेचन।',
    pullQuote: 'Auspicious timing does not eliminate human effort; it eliminates unnecessary friction against the grain of time.',
    pullQuoteHi: 'शुभ मुहूर्त मानवीय परिश्रम का विकल्प नहीं, अपितु समय के प्रवाह के साथ अनुकूलता स्थापित करने का माध्यम है।',
    isPublished: true,
    content: [
      'The modern skeptic often dismisses Muhurat as fatalistic ritualism. Yet, in everyday life, no rational farmer sows seeds in the frozen winter, and no surgeon operates without checking atmospheric and physiological readiness.',
      'Muhurat is the discipline of selecting the optimal intersection between terrestrial space and celestial time. The classical Panchanga analyzes five fundamental elements: Tithi (lunar phase, governing mental receptivity), Nakshatra (lunar asterism, governing physical vitality), Yoga (solar-lunar relationship, governing harmony), Karana (half-tithi, governing concrete execution), and Vara (solar day, governing elemental temperament).',
      'When an important venture is launched during a combust Lagna or an afflicted 8th house from the event lagna, the initiators often report friction, bureaucratic deadlocks, and interpersonal disputes. These are not supernatural curses; they are structural misalignments.',
      'By selecting a strong rising sign (Lagna Shuddhi) with benefics well-placed in the angles (Kendras) and trines (Trikonas), we provide the endeavor with stability and clarity from its inception.'
    ],
    contentHi: [
      'मुहूर्त को केवल कर्मकांड समझना भूल होगी। जिस प्रकार कृषक ऋतु देखकर बीज बोता है, उसी प्रकार मानव प्रयासों के आरंभ हेतु काल की शुद्धि आवश्यक है।',
      'पञ्चाङ्ग के पाँच अंग—तिथि, नक्षत्र, योग, करण और वार—प्रकृति की सूक्ष्म ऊर्जाओं को मापने के साधन हैं। जब लग्न शुद्ध होता है, तो कार्य में अनावश्यक बाधाएं न्यूनतम हो जाती हैं।'
    ]
  },
  {
    id: 'eighth-house-parashara',
    slug: 'the-eighth-house-beyond-fear',
    title: 'The Eighth House in Parashara: Hidden Gold Beyond the Shadows',
    titleHi: 'अष्टम भाव का रहस्य: भय से परे गूढ़ संपदा और रूपांतरण',
    category: 'Classical Principles',
    categoryHi: 'शास्त्रीय सिद्धांत',
    issueNumber: '03',
    readTime: '7 min read',
    publishedDate: 'Spring 2026',
    summary: 'Unpacking the most misunderstood house in the Kundli: Randhra Bhava as the seat of profound transformation, unearned resources, and spiritual resurrection.',
    summaryHi: 'जन्म कुंडली के सबसे भ्रामक भाव का शास्त्रीय विश्लेषण: रन्ध्र भाव भय का नहीं, अपितु जीवन के सबसे गहरे कायाकल्प और आत्म-साक्षात्कार का स्थान है।',
    pullQuote: 'The 8th house dissolves who you thought you were so that your essential self can emerge.',
    pullQuoteHi: 'अष्टम भाव आपके मिथ्या अहंकार को विसर्जित करता है ताकि आपका वास्तविक आत्म-रूप प्रकाशित हो सके।',
    isPublished: true,
    content: [
      'Of all the twelve houses in the Vedic chart, none evokes more apprehension among beginners than the 8th house (Ayur / Randhra Bhava). Pop-astrology textbooks frequently label it with doom: longevity hazards, sudden crises, disgrace, and chronic debility.',
      'Yet in classical texts, the 8th house is also designated as the house of Guhya Vidya (esoteric knowledge), sudden legacy, subterranean wealth, and deep psychological metamorphosis.',
      'It is the 12th house (loss) from the 9th house (dogmatic belief). When one passes through an intense 8th house transit or dasha, inherited dogmas and shallow certainties collapse. What replaces them is direct, lived realization.',
      'Great researchers, psychoanalysts, classical astrologers, and spiritual mystics almost invariably possess a vibrant, well-integrated 8th house. When approached with humility and rigorous discipline, the 8th house does not destroy—it refines.'
    ],
    contentHi: [
      'कुंडली के बारह भावों में अष्टम भाव को लेकर सर्वाधिक भ्रांतियां हैं। इसे केवल संकट और हानि का भाव मान लेना शास्त्र के साथ अन्याय है।',
      'वास्तव में अष्टम भाव गूढ़ विद्या, शोध, आंतरिक कायाकल्प और अप्रत्याशित संपदा का घर है। यह नवम (विश्वास) से व्यय भाव है, अर्थात अंधविश्वास को तोड़कर सत्य की प्रत्यक्ष अनुभूति कराने वाला।'
    ]
  },
  {
    id: 'saturn-grace-shani',
    slug: 'the-quiet-grace-of-shani',
    title: 'The Quiet Grace of Shani: Realism, Craft, and the Blessing of Patience',
    titleHi: 'शनि देव की शांत कृपा: यथार्थ, साधना और धैर्य का वरदान',
    category: 'Graha Archetypes',
    categoryHi: 'ग्रह विचार',
    issueNumber: '04',
    readTime: '5 min read',
    publishedDate: 'Winter 2026',
    summary: 'Reframing Saturn not as a punitive tyrant, but as the master stonecutter who chisels away illusion until only indestructible reality remains.',
    summaryHi: 'शनि दंडाधिकारी नहीं, वरन वह कुशल शिल्पी हैं जो जीवन के व्यर्थ पाखंड को तराशकर केवल शाश्वत सत्य को शेष रखते हैं।',
    pullQuote: 'Saturn delays only what is unready; he never denies what has been forged through genuine tapas.',
    pullQuoteHi: 'शनि केवल उसी में विलंब करते हैं जो अपरिपक्व है; सच्ची तपस्या से अर्जित फल को वे कभी नहीं रोकते।',
    isPublished: true,
    content: [
      'In North Indian folklore, Shani is often depicted with fear, prompting expensive ritual appeasements and superstitious anxiety. Yet the classical dhyāna verse describes him as serene, deliberate, and deeply contemplative: "Nīlāñjana-samābhāsam raviputram yamāgrajam..."',
      'Saturn governs time (Kala), discipline, structural endurance, and the laboring class. Where Jupiter gives optimism and inspiration, Saturn asks the hard question: "Can this vision withstand three years of drought and quiet effort without applause?"',
      'During Sade Sati or a Saturn Mahadasha, superficial relationships fall away, fragile enterprises fail, and one is forced into profound simplicity. Those who resist this pruning suffer anguish; those who embrace the quiet craft discover a bedrock of peace that no worldly storm can shatter.'
    ],
    contentHi: [
      'शनि देव का पारंपरिक ध्यान शांत एवं चिंतनशील है। वे काल, यथार्थ और साधना के प्रतीक हैं।',
      'जहाँ गुरु विचार और आशा देते हैं, वहीं शनि पूछते हैं: "क्या आपके इस स्वप्न में वर्षों का धैर्य और सच्चा श्रम सहने की शक्ति है?" साढ़ेसाती कोई श्राप नहीं, अपितु आत्मा की शुद्धि का काल है।'
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: 'Neelanjan’s consultation was remarkably calm and precise. No fear-mongering, no costly gemstone prescriptions—just a lucid analysis of my career dasha that gave me the courage to make a planned professional transition.',
    quoteHi: 'नीलांजन जी का परामर्श अत्यंत शांत और तर्कसंगत था। किसी प्रकार का भय या अनावश्यक उपाय नहीं—केवल दशा का स्पष्ट विश्लेषण जिससे मुझे करियर में सही निर्णय लेने का संबल मिला।',
    author: 'V. Ramanathan',
    city: 'Bengaluru',
    service: 'Vedic Astrology Consultation'
  },
  {
    id: '2',
    quote: 'The depth with which he explained my 10th house and Navamsha was astonishing. He connected patterns from ten years ago with what I am experiencing today. A true scholar of the Parashara tradition.',
    quoteHi: 'दशम भाव और नवांश का जो सूक्ष्म विश्लेषण उन्होंने किया, वह अद्भुत था। प्राचीन पराशर पद्धति के सच्चे ज्ञाता।',
    author: 'Ananya Deshmukh',
    city: 'Pune',
    service: 'In-Depth Kundli Analysis'
  },
  {
    id: '3',
    quote: 'We consulted him for our venture launch Muhurat. His thoroughness regarding planetary hours and Lagna Shuddhi gave our entire team quiet confidence. He is meticulous, prompt, and completely unhurried.',
    quoteHi: 'हमने अपने नए उद्यम के शुभारंभ हेतु मुहूर्त परामर्श लिया था। समय की शुद्धि और लग्न का सटीक निर्धारण अत्यंत प्रभावी रहा।',
    author: 'Siddharth & Meera K.',
    city: 'Mumbai',
    service: 'Muhurat & Timing'
  },
  {
    id: '4',
    quote: 'Living in London, it is hard to find an authentic Vedic astrologer who speaks with intellectual rigor and cultural reverence without theatrical melodrama. Neelanjan is that rare practitioner.',
    quoteHi: 'बिना किसी आडंबर के शास्त्रीय ज्योतिषी खोजना कठिन है। नीलांजन जी का ज्ञान प्रामाणिक और आधुनिक जीवन के अनुकूल है।',
    author: 'Dr. R. Kapoor',
    city: 'London / New Delhi',
    service: 'Vedic Astrology Consultation'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'consultation',
    categoryLabel: 'Consultation & Approach',
    categoryLabelHi: 'परामर्श एवं पद्धति',
    question: 'How does your classical approach differ from popular commercial astrology?',
    questionHi: 'आपका शास्त्रीय दृष्टिकोण सामान्य व्यावसायिक ज्योतिष से किस प्रकार भिन्न है?',
    answer: 'We do not sell gemstones, yantras, or fear-based ritual remedies. The consultation is grounded in the Brihat Parashara Hora Shastra and Jaimini Upadesha Sutras. We treat your chart as an ethical blueprint of tendencies, empowering your conscious discernment rather than promoting fatalistic surrender.',
    answerHi: 'हम कोई रत्न, ताबीज या भय-प्रेरित अनुष्ठान नहीं बेचते। हमारा विश्लेषण पराशर और जैमिनी परंपरा पर आधारित है, जो मनुष्य के विवेक और स्वतंत्र इच्छा को प्राथमिकता देता है।'
  },
  {
    id: 'faq-2',
    category: 'birth-details',
    categoryLabel: 'Birth Details',
    categoryLabelHi: 'जन्म विवरण',
    question: 'What if I do not know my exact time of birth?',
    questionHi: 'यदि मुझे अपना सटीक जन्म समय ज्ञात न हो तो क्या करें?',
    answer: 'Accurate time is essential in Vedic astrology because the rising sign (Lagna) changes roughly every two hours, and divisional charts (Vargas) shift in minutes. If your time is approximate within 15–20 minutes, we can verify key past milestones. If the time is entirely unknown, we recommend prior birth time rectification before a comprehensive reading.',
    answerHi: 'वैदिक ज्योतिष में जन्म समय की सटीकता अनिवार्य है क्योंकि लग्न लगभग दो घंटे में बदल जाता है। यदि 15-20 मिनट का अंतर हो तो पूर्व जीवन की घटनाओं से समय का मिलान संभव है।'
  },
  {
    id: 'faq-3',
    category: 'booking',
    categoryLabel: 'Booking & Fees',
    categoryLabelHi: 'बुकिंग एवं शुल्क',
    question: 'Are consultation fees visible upfront and how do payments work?',
    questionHi: 'क्या परामर्श शुल्क पहले से स्पष्ट हैं और भुगतान कैसे होता है?',
    answer: 'Yes. All fees are clearly stated in Indian Rupees (₹) and US Dollars ($) on our Services and Booking page. You can confirm your booking via secure UPI, Razorpay, or direct bank transfer. Your slot is held for 10 minutes during the booking process.',
    answerHi: 'हाँ, सभी सेवाओं का शुल्क हमारी वेबसाइट पर पूर्णतः पारदर्शी रूप से दर्शाया गया है। आप यूपीआई अथवा ऑनलाइन माध्यम से भुगतान कर सकते हैं।'
  },
  {
    id: 'faq-4',
    category: 'consultation',
    categoryLabel: 'Consultation & Approach',
    categoryLabelHi: 'परामर्श एवं पद्धति',
    question: 'What platform is used for the consultation and is a recording provided?',
    questionHi: 'परामर्श किस माध्यम से होता है और क्या रिकॉर्डिंग उपलब्ध कराई जाती है?',
    answer: 'Consultations are conducted one-on-one via private Google Meet video link or secure WhatsApp call. You are welcome to record the audio session for your personal study and review.',
    answerHi: 'सत्र गूगल मीट वीडियो कॉल अथवा व्हाट्सएप कॉल के माध्यम से एकांत में आयोजित किया जाता है। आप अपने अध्ययन हेतु ऑडियो रिकॉर्ड कर सकते हैं।'
  },
  {
    id: 'faq-5',
    category: 'ethics',
    categoryLabel: 'Privacy & Ethics',
    categoryLabelHi: 'गोपनीयता एवं मर्यादा',
    question: 'How is my personal birth data protected?',
    questionHi: 'मेरी जन्म जानकारी और गोपनीयता की सुरक्षा कैसे की जाती है?',
    answer: 'Your birth data and personal discussions remain strictly confidential. We never sell, share, or publish client charts. All chart records are kept in secure, encrypted storage in accordance with DPDP data privacy standards.',
    answerHi: 'आपकी जन्म तिथि, समय और व्यक्तिगत चर्चाएं पूर्णतः गोपनीय रखी जाती हैं। किसी भी परिस्थिति में यह जानकारी किसी तीसरे पक्ष के साथ साझा नहीं की जाती।'
  }
];

export const GRAHA_PERIODS: GrahaPeriod[] = [
  {
    name: 'Ketu',
    nameHi: 'केतु',
    sanskrit: 'केतु (Ketu)',
    years: 7,
    symbol: '☋',
    archetype: 'The Detached Ascetic',
    archetypeHi: 'वैराग्य एवं मोक्ष कारक',
    nature: 'Subtle, introspective, dissolution of outer illusions, surfacing of subconscious memory.',
    natureHi: 'आंतरिक वैराग्य, अतीत के संस्कारों का प्रकटीकरण एवं बाह्य मोह से मुक्ति।'
  },
  {
    name: 'Venus',
    nameHi: 'शुक्र',
    sanskrit: 'शुक्र (Śukra)',
    years: 20,
    symbol: '♀',
    archetype: 'The Artist & Harmonizer',
    archetypeHi: 'सौंदर्य, संबंध एवं कला',
    nature: 'Cultivation of devotion, refined relationships, aesthetic refinement, material comfort.',
    natureHi: 'प्रेम, रचनात्मकता, संबंधों में सौहार्द और भौतिक सुख-साधनों की प्राप्ति।'
  },
  {
    name: 'Sun',
    nameHi: 'सूर्य',
    sanskrit: 'सूर्य (Sūrya)',
    years: 6,
    symbol: '☉',
    archetype: 'The King & Soul Witness',
    archetypeHi: 'आत्म-तेज एवं प्रकाश',
    nature: 'Awakening of self-worth, integrity, authority, ancestral legacy, and vital purpose.',
    natureHi: 'आत्मविश्वास, प्रतिष्ठा, नेतृत्व क्षमता और जीवन के ध्येय का साक्षात्कार।'
  },
  {
    name: 'Moon',
    nameHi: 'चन्द्र',
    sanskrit: 'चन्द्र (Candra)',
    years: 10,
    symbol: '☽',
    archetype: 'The Nurturing Ocean',
    archetypeHi: 'मन एवं संवेदना',
    nature: 'Fluctuations of the mind, emotional deepening, motherly care, intuitive intelligence.',
    natureHi: 'भावनात्मक संवेदनशीलता, अंतःप्रज्ञा, सामाजिक संबंध और मानसिक शांति।'
  },
  {
    name: 'Mars',
    nameHi: 'मङ्गल',
    sanskrit: 'मङ्गल (Maṅgala)',
    years: 7,
    symbol: '♂',
    archetype: 'The Valiant Warrior',
    archetypeHi: 'साहस एवं कर्म',
    nature: 'Courage, strategic initiative, technical skill, defense of righteousness, raw vitality.',
    natureHi: 'ऊर्जा, पराक्रम, तकनीकी दक्षता और अन्याय के विरुद्ध खड़े होने का संकल्प।'
  },
  {
    name: 'Rahu',
    nameHi: 'राहु',
    sanskrit: 'राहु (Rāhu)',
    years: 18,
    symbol: '☊',
    archetype: 'The Ambitions Explorer',
    archetypeHi: 'महत्वाकांक्षा एवं विस्तार',
    nature: 'Intense desire, unconventional pursuits, crossing boundaries, worldly acceleration.',
    natureHi: 'तीव्र महत्वाकांक्षा, लीक से हटकर नए क्षितिजों की खोज और सांसारिक उत्थान।'
  },
  {
    name: 'Jupiter',
    nameHi: 'गुरु',
    sanskrit: 'गुरु (Guru)',
    years: 16,
    symbol: '♃',
    archetype: 'The Compassionate Sage',
    archetypeHi: 'ज्ञान, विवेक एवं धर्म',
    nature: 'Spiritual wisdom, ethical prosperity, mentorship, expansion of benevolent understanding.',
    natureHi: 'सद्बुद्धि, आध्यात्मिक ज्ञान, धर्म परायणता और जीवन में शुभता का विस्तार।'
  },
  {
    name: 'Saturn',
    nameHi: 'शनि',
    sanskrit: 'शनि (Śani)',
    years: 19,
    symbol: '♄',
    archetype: 'The Master Stonecutter',
    archetypeHi: 'तपस्या, न्याय एवं धैर्य',
    nature: 'Sober realism, structural longevity, perseverance through trials, grounding in truth.',
    natureHi: 'गंभीर यथार्थवाद, दीर्घकालिक स्थिरता, कर्मठता और शाश्वत शांति की नींव।'
  },
  {
    name: 'Mercury',
    nameHi: 'बुध',
    sanskrit: 'बुध (Budha)',
    years: 17,
    symbol: '☿',
    archetype: 'The Discerning Scholar',
    archetypeHi: 'बुद्धि एवं संप्रेषण',
    nature: 'Intellectual agility, commercial commerce, eloquent expression, analytical synthesis.',
    natureHi: 'तार्किक चिंतन, वाकपटुता, व्यापारिक दक्षता और ज्ञान का व्यावहारिक समन्वय।'
  }
];
