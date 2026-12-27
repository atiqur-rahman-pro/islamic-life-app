// Authentic Bilingual ("আজকের তাৎপর্য" / "Today in Islam") Data & Renderer
// Every claim carries a Sahih Hadith or Quran reference. Where no specific
// worship is established for a date, it is explicitly stated.
window.TODAY_ISLAM_DATA = {
  weekdays: {
    // 0 = Sunday ... 6 = Saturday
    0: {
      bnName: 'রবিবার', enName: 'Sunday',
      virtue: {
        bn: 'রবিবার সপ্তাহের একটি স্বাভাবিক দিন। এই দিনের জন্য এককভাবে নির্ধারিত কোনো বিশেষ ফজিলত সহিহ হাদিসে প্রমাণিত নয়।',
        en: 'Sunday is a regular day of the week. No specific standalone virtue is established for Sunday in Sahih Hadith.'
      },
      quranHadith: {
        bn: 'নবী ﷺ বলেছেন: “দৈনন্দিন পাঁচ ওয়াক্ত নামাজ এবং এক জুমা থেকে আরেক জুমা মধ্যবর্তী গুনাহসমূহের কাফফারা, যতক্ষণ না কবিরা গুনাহ করা হয়।” (সহিহ মুসলিম, ২৩৩)',
        en: 'The Prophet ﷺ said: “The five daily prayers and from one Jumu’ah to the next are an expiation for sins between them, as long as major sins are avoided.” (Sahih Muslim 233)'
      },
      amal: {
        bn: 'পাঁচ ওয়াক্ত ফরজ সালাত, সকাল-সন্ধ্যার মাসনুন জিকির ও কুরআন তিলাওয়াত। এই দিনে আলাদা কোনো বিশেষ নামাজ বা রোজার প্রমাণ নেই।',
        en: 'Five daily obligatory prayers, morning & evening adhkar, and Quran recitation. No special prayer or fast is uniquely prescribed for Sunday.'
      },
      noSpecialProof: {
        bn: 'রবিবারের জন্য বিশেষ কোনো নফল নামাজ বা রোজার নির্ভরযোগ্য প্রমাণ নেই।',
        en: 'There is no authentic evidence for any special voluntary prayer or fast exclusively on Sunday.'
      }
    },
    1: {
      bnName: 'সোমবার', enName: 'Monday',
      virtue: {
        bn: 'সোমবার অত্যন্ত বরকতময় দিন। এই দিনে মানুষের আমল আল্লাহর দরবারে পেশ করা হয় এবং নবী ﷺ এই দিনে জন্মগ্রহণ করেন ও প্রথম ওহি লাভ করেন।',
        en: 'Monday is a blessed day on which deeds are presented to Allah, and it is the day the Prophet ﷺ was born and first received revelation.'
      },
      quranHadith: {
        bn: '“সোমবার ও বৃহস্পতিবার বান্দার আমল পেশ করা হয়; তাই আমি পছন্দ করি যে আমার আমল রোজা রাখা অবস্থায় পেশ করা হোক।” (তিরমিজি ৭৪৭ — হাসান সহিহ; আরও দেখুন: সহিহ মুসলিম ১১৬২)',
        en: '“Deeds are presented on Mondays and Thursdays, so I love for my deeds to be presented while I am fasting.” (Jami‘ at-Tirmidhi 747; see also Sahih Muslim 1162)'
      },
      amal: {
        bn: 'সুন্নাত রোজা রাখা (সম্ভব হলে), সকাল-সন্ধ্যার জিকির এবং নবী ﷺ-এর ওপর দরূদ পাঠ।',
        en: 'Observe the voluntary Sunnah fast (if able), morning/evening adhkar, and send Salawat upon the Prophet ﷺ.'
      },
      noSpecialProof: null
    },
    2: {
      bnName: 'মঙ্গলবার', enName: 'Tuesday',
      virtue: {
        bn: 'মঙ্গলবার সপ্তাহের একটি স্বাভাবিক দিন। এই দিনে আলাদা কোনো বিশেষ ফজিলতের সহিহ প্রমাণ নেই।',
        en: 'Tuesday is a regular day of the week with no specific standalone virtue proven in Sahih Hadith.'
      },
      quranHadith: {
        bn: 'আল্লাহ বলেন: “নিশ্চয়ই সালাত মুমিনদের ওপর নির্দিষ্ট সময়ে ফরজ করা হয়েছে।” (সূরা আন-নিসা, ৪:১০৩)',
        en: 'Allah says: “Indeed, prayer has been decreed upon the believers a decree of specified times.” (Quran 4:103)'
      },
      amal: {
        bn: 'নিয়মিত পাঁচ ওয়াক্ত সালাত, তাহাজ্জুদ ও দৈনন্দিন জিকির-আযকার। বিশেষ কোনো নফল ইবাদতের প্রমাণ নেই।',
        en: 'Maintain the five daily prayers, optional Tahajjud, and daily adhkar. No unique worship is proven for Tuesday.'
      },
      noSpecialProof: {
        bn: 'মঙ্গলবারের জন্য বিশেষ কোনো নির্ধারিত রোজা বা নামাজের প্রমাণ সহিহ হাদিসে নেই।',
        en: 'No specific fast or prayer is established exclusively for Tuesday in Sahih Hadith.'
      }
    },
    3: {
      bnName: 'বুধবার', enName: 'Wednesday',
      virtue: {
        bn: 'বুধবার সপ্তাহের স্বাভাবিক দিন। আলাদা কোনো বিশেষ ইবাদতের সহিহ প্রমাণ নেই।',
        en: 'Wednesday is a regular day of the week with no special worship established exclusively for it.'
      },
      quranHadith: {
        bn: 'রাসূল ﷺ বলেন: “আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো যা নিয়মিত করা হয়, তা পরিমাণে অল্প হলেও।” (সহিহ বুখারি ৬৪৬৪; সহিহ মুসলিম ৭৮৩)',
        en: 'The Prophet ﷺ said: “The most beloved deeds to Allah are those done consistently, even if they are small.” (Sahih al-Bukhari 6464; Sahih Muslim 783)'
      },
      amal: {
        bn: 'পাঁচ ওয়াক্ত সালাত, অল্প হলেও নিয়মিত কুরআন তিলাওয়াত, সকাল-সন্ধ্যার জিকির এবং আগামীকালের (বৃহস্পতিবার) সুন্নাত রোজার প্রস্তুতি।',
        en: 'Keep up daily prayers, consistent Quran reading, adhkar, and prepare for tomorrow’s (Thursday) Sunnah fast.'
      },
      noSpecialProof: {
        bn: 'বুধবারে বিশেষ কোনো নফল নামাজ বা রোজার সহিহ প্রমাণ নেই।',
        en: 'No special voluntary prayer or fast is proven exclusively for Wednesday in Sahih Hadith.'
      }
    },
    4: {
      bnName: 'বৃহস্পতিবার', enName: 'Thursday',
      virtue: {
        bn: 'বৃহস্পতিবার সপ্তাহের অন্যতম ফজিলতপূর্ণ দিন। এই দিনে বান্দার আমল আল্লাহর কাছে পেশ করা হয়।',
        en: 'Thursday is a virtuous day on which the deeds of believers are presented to Allah.'
      },
      quranHadith: {
        bn: 'নবী ﷺ বলেন: “সোমবার ও বৃহস্পতিবার বান্দার আমল পেশ করা হয়; তাই আমি রোজা রাখা অবস্থায় আমার আমল পেশ হওয়াকে পছন্দ করি।” (তিরমিজি ৭৪৭ — হাসান সহিহ)',
        en: 'The Prophet ﷺ said: “Deeds are presented on Mondays and Thursdays, and I love that my deeds be presented while I am fasting.” (Jami‘ at-Tirmidhi 747)'
      },
      amal: {
        bn: 'বৃহস্পতিবারের সুন্নাত রোজা (সম্ভব হলে), বেশি বেশি ইস্তিগফার ও জিকির এবং জুমার রাতের (বৃহস্পতিবার সূর্যাস্তের পর) প্রস্তুতি।',
        en: 'Thursday Sunnah fast (if able), abundant istighfar and dhikr, and preparing for Friday night after Maghrib.'
      },
      noSpecialProof: null
    },
    5: {
      bnName: 'শুক্রবার (জুমার দিন)', enName: 'Friday (Jumu’ah)',
      virtue: {
        bn: 'শুক্রবার সপ্তাহের সর্বশ্রেষ্ঠ দিন (সায়্যিদুল আইয়াম)। এই দিনে আদম (আ.)-কে সৃষ্টি করা হয়, জান্নাতে প্রবেশ করানো হয় এবং এই দিনেই কিয়ামত সংঘটিত হবে।',
        en: 'Friday is the best day of the week on which Adam (AS) was created, entered Paradise, and on which the Hour will be established.'
      },
      quranHadith: {
        bn: 'আল্লাহ বলেন: “হে মুমিনগণ! জুমার দিন যখন সালাতের জন্য ডাকা হয়, তখন তোমরা আল্লাহর স্মরণের দিকে দ্রুত ধাবিত হও এবং বেচাকেনা ছেড়ে দাও।” (সূরা আল-জুমুআ, ৬২:৯) — আরও: “সূর্য উদিত হওয়ার সর্বোত্তম দিন হলো শুক্রবার।” (সহিহ মুসলিম ৮৫৪)',
        en: '“O you who believe, when the call is made for prayer on Friday, hasten to the remembrance of Allah and leave off trade.” (Quran 62:9) — Also: “The best day on which the sun rises is Friday.” (Sahih Muslim 854)'
      },
      amal: {
        bn: '১) গোসল, পরিষ্কার পোশাক ও সুগন্ধি ব্যবহার (বুখারি ৮৮০)। ২) জুমার সালাত ও খুতবা মনোযোগ দিয়ে শোনা। ৩) সূরা আল-কাহফ তিলাওয়াত (হাকিম ২/৩৯৯; সহিহ)। ৪) বেশি বেশি দরূদ পাঠ (আবু দাউদ ১০৪৭)। ৫) আসর থেকে মাগরিবের মধ্যবর্তী কবুল হওয়ার সময়ে দোয়া (আবু দাউদ ১০৪৮; সহিহ)।',
        en: '1) Ghusl, clean clothes & perfume (Bukhari 880). 2) Jumu’ah prayer & listening attentively to the khutbah. 3) Recite Surah Al-Kahf (Hakim 2/399). 4) Abundant Salawat upon the Prophet ﷺ (Abu Dawud 1047). 5) Make du‘a in the late afternoon hour before Maghrib (Abu Dawud 1048).'
      },
      quickSurah: 'kahf',
      quickSurahBn: 'সূরা আল-কাহফ পড়ুন',
      quickSurahEn: 'Read Surah Al-Kahf',
      noSpecialProof: null
    },
    6: {
      bnName: 'শনিবার', enName: 'Saturday',
      virtue: {
        bn: 'শনিবার সপ্তাহের একটি স্বাভাবিক দিন। এই দিনে আলাদা কোনো বিশেষ ফজিলতের সহিহ প্রমাণ নেই।',
        en: 'Saturday is a regular day of the week with no unique standalone virtue proven in Sahih Hadith.'
      },
      quranHadith: {
        bn: 'আল্লাহ বলেন: “অতএব আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব এবং আমার কৃতজ্ঞতা প্রকাশ করো।” (সূরা আল-বাকারা, ২:১৫২)',
        en: 'Allah says: “So remember Me; I will remember you. And be grateful to Me.” (Quran 2:152)'
      },
      amal: {
        bn: 'পাঁচ ওয়াক্ত সালাত, সকাল-সন্ধ্যার জিকির এবং হালাল উপার্জন ও পরিবারের খোঁজখবর নেওয়া।',
        en: 'Five daily prayers, morning & evening adhkar, lawful livelihood, and caring for family.'
      },
      noSpecialProof: {
        bn: 'শনিবারে বিশেষ কোনো নফল নামাজ বা শুধু শনিবারকে কেন্দ্র করে আলাদা রোজা রাখার সহিহ প্রমাণ নেই।',
        en: 'There is no authentic proof for any special voluntary prayer or singling out Saturday alone for fasting.'
      }
    }
  },

  months: {
    1: { bn: 'মুহাররম', en: 'Muharram', sacred: true, noteBn: 'চারটি হারাম (সম্মানিত) মাসের একটি। রমজানের পর সবচেয়ে উত্তম রোজা হলো মুহাররমের রোজা (সহিহ মুসলিম ১১৬৩)।', noteEn: 'One of the four Sacred Months. The best fast after Ramadan is in Muharram (Sahih Muslim 1163).' },
    2: { bn: 'সফর', en: 'Safar', sacred: false, noteBn: 'স্বাভাবিক হিজরি মাস। সফর মাসে কোনো অশুভ লক্ষণ বা আলাদা ইবাদত নেই (সহিহ বুখারি ৫৭০৭)।', noteEn: 'A regular Hijri month. There is no bad omen or special worship assigned to Safar (Bukhari 5707).' },
    3: { bn: 'রবিউল আউয়াল', en: 'Rabi‘ al-Awwal', sacred: false, noteBn: 'এই মাসে রাসূলুল্লাহ ﷺ-এর জন্ম ও ইন্তেকাল হয়। তবে কোনো নির্দিষ্ট তারিখে বিশেষ ইবাদত সহিহ হাদিসে নির্ধারিত হয়নি।', noteEn: 'The month in which the Prophet ﷺ was born and passed away. No specific ritual worship is prescribed by Sahih Hadith.' },
    4: { bn: 'রবিউস সানি', en: 'Rabi‘ al-Thani', sacred: false, noteBn: 'স্বাভাবিক হিজরি মাস। আলাদা কোনো বিশেষ ইবাদতের সহিহ প্রমাণ নেই।', noteEn: 'A regular Hijri month with no special worship established in Sahih Hadith.' },
    5: { bn: 'জুমাদাল উলা', en: 'Jumada al-Ula', sacred: false, noteBn: 'স্বাভাবিক হিজরি মাস। আলাদা কোনো বিশেষ ইবাদতের সহিহ প্রমাণ নেই।', noteEn: 'A regular Hijri month with no special worship established in Sahih Hadith.' },
    6: { bn: 'জুমাদাস সানি', en: 'Jumada al-Akhirah', sacred: false, noteBn: 'স্বাভাবিক হিজরি মাস। আলাদা কোনো বিশেষ ইবাদতের সহিহ প্রমাণ নেই।', noteEn: 'A regular Hijri month with no special worship established in Sahih Hadith.' },
    7: { bn: 'রজব', en: 'Rajab', sacred: true, noteBn: 'চারটি সম্মানিত (হারাম) মাসের একটি (সূরা আত-তাওবা ৯:৩৬)। এই মাসে পাপ থেকে বিরত থাকা ও সাধারণ নেক আমল বাড়ানো উত্তম; তবে রজবের জন্য আলাদা বিশেষ কোনো নামাজ, রোজা বা উদযাপন সহিহ হাদিসে প্রমাণিত নয়।', noteEn: 'One of the four Sacred Months (Quran 9:36). Avoiding sins and doing general good deeds is encouraged, but no specific prayer, fast, or celebration is proven in Sahih Hadith exclusively for Rajab.' },
    8: { bn: 'শাবান', en: 'Sha‘ban', sacred: false, noteBn: 'নবী ﷺ রমজানের প্রস্তুতি হিসেবে শাবান মাসে বেশি বেশি নফল রোজা রাখতেন (সহিহ বুখারি ১৯৬৯; সহিহ মুসলিম ১১৫৬)।', noteEn: 'The Prophet ﷺ used to fast frequently in Sha‘ban in preparation for Ramadan (Bukhari 1969; Muslim 1156).' },
    9: { bn: 'রমজান', en: 'Ramadan', sacred: false, noteBn: 'কুরআন নাজিলের মাস ও ফরজ রোজার মাস (সূরা আল-বাকারা ২:১৮৫)। শেষ দশকে লাইলাতুল কদর অন্বেষণ সুন্নাহ।', noteEn: 'The month of the Quran and obligatory fasting (Quran 2:185). Seek Laylatul Qadr in the last ten nights.' },
    10: { bn: 'শাওয়াল', en: 'Shawwal', sacred: false, noteBn: '১ শাওয়াল ঈদুল ফিতর। রমজানের পর শাওয়ালের ৬টি রোজা রাখলে পূর্ণ বছর রোজার সওয়াব হয় (সহিহ মুসলিম ১১৬৪)।', noteEn: '1 Shawwal is Eid al-Fitr. Fasting six days in Shawwal after Ramadan carries the reward of fasting the whole year (Muslim 1164).' },
    11: { bn: 'জিলকদ', en: 'Dhul Qa‘dah', sacred: true, noteBn: 'চারটি সম্মানিত (হারাম) মাসের একটি (সূরা আত-তাওবা ৯:৩৬) এবং হজের মাসগুলোর প্রথম মাস।', noteEn: 'One of the four Sacred Months (Quran 9:36) and the first month of the Hajj season.' },
    12: { bn: 'জিলহজ', en: 'Dhul Hijjah', sacred: true, noteBn: 'চারটি সম্মানিত মাসের একটি। প্রথম ১০ দিন বছরের সর্বশ্রেষ্ঠ দিন (সহিহ বুখারি ৯৬৯)।', noteEn: 'One of the four Sacred Months. Its first 10 days are the best days of the year (Bukhari 969).' }
  },

  // Specific Hijri date notes (month-day)
  specialDates: {
    '1-9': { bn: '৯ মুহাররম (তাসুআ): আশুরার সাথে মিলিয়ে রোজা রাখা সুন্নাহ (সহিহ মুসলিম ১১৩৪)।', en: '9 Muharram (Tasu‘a): Recommended to fast along with Ashura (Sahih Muslim 1134).' },
    '1-10': { bn: '১০ মুহাররম (আশুরা): আল্লাহ এই দিনে মুসা (আ.)-কে নাজাত দেন। আশুরার রোজা গত এক বছরের গুনাহ মাফের কারণ (সহিহ মুসলিম ১১৬২)।', en: '10 Muharram (Ashura): Allah saved Musa (AS) on this day. Fasting expiates sins of the past year (Sahih Muslim 1162).' },
    '10-1': { bn: '১ শাওয়াল (ঈদুল ফিতর): আজকের দিনে রোজা রাখা হারাম; ঈদের সালাত ও আনন্দ উদযাপন সুন্নাহ (সহিহ বুখারি ১৯৯১)।', en: '1 Shawwal (Eid al-Fitr): Fasting is prohibited today; perform Eid prayer and celebrate gratefully (Bukhari 1991).' },
    '12-9': { bn: '৯ জিলহজ (আরাফার দিন): হজযাত্রী ছাড়া অন্যদের জন্য রোজা রাখা দুই বছরের গুনাহ মাফের কারণ (সহিহ মুসলিম ১১৬২)।', en: '9 Dhul Hijjah (Day of Arafah): Fasting for non-pilgrims expiates sins of the past and coming year (Muslim 1162).' },
    '12-10': { bn: '১০ জিলহজ (ঈদুল আজহা): ঈদের সালাত ও সামর্থ্যবানদের জন্য কুরবানি সুন্নাহ/ওয়াজিব। আজ রোজা রাখা হারাম।', en: '10 Dhul Hijjah (Eid al-Adha): Eid prayer and Qurbani (for those able). Fasting today is prohibited.' },
    '12-11': { bn: 'আইয়ামে তাশরীক (১১ জিলহজ): পানাহার ও আল্লাহর জিকিরের দিন; রোজা রাখা নিষিদ্ধ (সহিহ মুসলিম ১১৪১)।', en: 'Days of Tashreeq (11 Dhul Hijjah): Days of eating, drinking, and remembering Allah; fasting is prohibited (Muslim 1141).' },
    '12-12': { bn: 'আইয়ামে তাশরীক (১২ জিলহজ): পানাহার ও আল্লাহর জিকিরের দিন; রোজা রাখা নিষিদ্ধ (সহিহ মুসলিম ১১৪১)।', en: 'Days of Tashreeq (12 Dhul Hijjah): Days of eating, drinking, and remembering Allah; fasting is prohibited (Muslim 1141).' },
    '12-13': { bn: 'আইয়ামে তাশরীক (১৩ জিলহজ): পানাহার ও আল্লাহর জিকিরের দিন; রোজা রাখা নিষিদ্ধ (সহিহ মুসলিম ১১৪১)।', en: 'Days of Tashreeq (13 Dhul Hijjah): Days of eating, drinking, and remembering Allah; fasting is prohibited (Muslim 1141).' }
  }
};

window.setupTodayInIslam = function setupTodayInIslam() {
  const host = document.getElementById('today-islam-card');
  if (!host || !window.TODAY_ISLAM_DATA) return;

  const D = window.TODAY_ISLAM_DATA;
  let lang = localStorage.getItem('hidayah_today_lang') || 'bn';

  const toBnDigits = (s) => {
    const map = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    return String(s).replace(/\d/g, (d) => map[d]);
  };

  function getHijriParts(date) {
    try {
      const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
      });
      const parts = fmt.formatToParts(date);
      const day = parseInt(parts.find(p => p.type === 'day')?.value || '1', 10);
      const month = parseInt(parts.find(p => p.type === 'month')?.value || '1', 10);
      const year = parseInt(parts.find(p => p.type === 'year')?.value || '1448', 10);
      return { day, month, year };
    } catch {
      return { day: 16, month: 7, year: 1448 };
    }
  }

  function render() {
    const now = new Date();
    const wd = now.getDay();
    const wInfo = D.weekdays[wd];
    const h = getHijriParts(now);
    const mInfo = D.months[h.month] || D.months[1];
    const spKey = `${h.month}-${h.day}`;
    const spDate = D.specialDates[spKey];
    const isAyyamBeed = h.day >= 13 && h.day <= 15 && h.month !== 9 && !(h.month === 12 && h.day === 13);

    const gregBn = now.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
    const gregEn = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    const hijriStr = lang === 'bn'
      ? `${toBnDigits(h.day)} ${mInfo.bn} ${toBnDigits(h.year)} হিজরি`
      : `${h.day} ${mInfo.en} ${h.year} AH`;

    const fullDateStr = lang === 'bn'
      ? `${wInfo.bnName}, ${gregBn}`
      : `${wInfo.enName}, ${gregEn}`;

    let dateNoteHtml = '';
    if (spDate) {
      dateNoteHtml = `<div class="ti-highlight">🌟 ${lang === 'bn' ? spDate.bn : spDate.en}</div>`;
    } else if (isAyyamBeed) {
      dateNoteHtml = `<div class="ti-highlight">🌕 ${lang === 'bn'
        ? `আইয়ামে বীজ (১৩–১৫ ${mInfo.bn}): আজ সুন্নাত রোজা রাখা অত্যন্ত ফজিলতপূর্ণ (সহিহ বুখারি ১৯৭৯)।`
        : `Ayyam al-Beed (13–15 ${mInfo.en}): Voluntary fasting on the White Days is highly recommended (Bukhari 1979).`
      }</div>`;
    } else {
      dateNoteHtml = `<div class="ti-neutral">ℹ️ ${lang === 'bn'
        ? `${toBnDigits(h.day)} ${mInfo.bn} তারিখের জন্য আলাদা কোনো বিশেষ নামাজ, রোজা বা ঐতিহাসিক উদযাপন সহিহ হাদিসে নির্ধারিত নয়।`
        : `No specific standalone prayer, fast, or celebration is proven in Sahih Hadith exclusively for ${h.day} ${mInfo.en}.`
      }</div>`;
    }

    const proofNote = wInfo.noSpecialProof && !spDate && !isAyyamBeed
      ? `<div class="ti-warning">⚠️ ${lang === 'bn' ? wInfo.noSpecialProof.bn : wInfo.noSpecialProof.en}</div>`
      : '';

    const quickBtn = wInfo.quickSurah
      ? `<button type="button" class="ti-action-btn" id="ti-open-kahf">📜 ${lang === 'bn' ? wInfo.quickSurahBn : wInfo.quickSurahEn} →</button>`
      : '';

    host.innerHTML = `
      <div class="ti-top">
        <div>
          <span class="ti-badge">${lang === 'bn' ? '🌙 আজকের দিনের তাৎপর্য' : '🌙 Today in Islam'}</span>
          <h3 class="ti-date">${fullDateStr}</h3>
          <p class="ti-hijri">${hijriStr}${mInfo.sacred ? (lang === 'bn' ? ' • সম্মানিত মাস' : ' • Sacred Month') : ''}</p>
        </div>
        <div class="ti-lang-toggle" role="group" aria-label="Language">
          <button type="button" class="ti-lang-btn ${lang === 'bn' ? 'active' : ''}" data-tilang="bn">বাংলা</button>
          <button type="button" class="ti-lang-btn ${lang === 'en' ? 'active' : ''}" data-tilang="en">EN</button>
        </div>
      </div>

      <div class="ti-grid">
        <div class="ti-box">
          <h4>${lang === 'bn' ? '✨ আজকের দিনের গুরুত্ব ও ফজিলত' : '✨ Virtue of Today'}</h4>
          <p>${lang === 'bn' ? wInfo.virtue.bn : wInfo.virtue.en}</p>
        </div>
        <div class="ti-box">
          <h4>${lang === 'bn' ? '📖 কুরআন ও সহিহ হাদিসের আলোকে' : '📖 From Quran & Sahih Hadith'}</h4>
          <p>${lang === 'bn' ? wInfo.quranHadith.bn : wInfo.quranHadith.en}</p>
        </div>
        <div class="ti-box">
          <h4>${lang === 'bn' ? `🗓️ হিজরি মাস ও তারিখের তাৎপর্য (${mInfo.bn})` : `🗓️ Hijri Month & Date (${mInfo.en})`}</h4>
          <p>${lang === 'bn' ? mInfo.noteBn : mInfo.noteEn}</p>
          ${dateNoteHtml}
        </div>
        <div class="ti-box">
          <h4>${lang === 'bn' ? '🤲 আজকের সুন্নাহসম্মত আমল' : '🤲 Recommended Sunnah Deeds'}</h4>
          <p>${lang === 'bn' ? wInfo.amal.bn : wInfo.amal.en}</p>
          ${quickBtn}
          ${proofNote}
        </div>
      </div>
    `;

    host.querySelectorAll('[data-tilang]').forEach(btn => {
      btn.addEventListener('click', () => {
        lang = btn.getAttribute('data-tilang');
        localStorage.setItem('hidayah_today_lang', lang);
        render();
      });
    });

    const kahfBtn = document.getElementById('ti-open-kahf');
    if (kahfBtn) {
      kahfBtn.addEventListener('click', () => {
        localStorage.setItem('hidayah_active_surah', 'kahf');
        const surahNav = document.querySelector('.footer-nav-btn[data-target="surahs"]') || document.querySelector('.nav-btn[data-target="surahs"]');
        if (surahNav) surahNav.click();
        const kahfTab = document.querySelector('.surah-tab-btn[data-surah="kahf"]');
        if (kahfTab) kahfTab.click();
      });
    }
  }

  render();
};
