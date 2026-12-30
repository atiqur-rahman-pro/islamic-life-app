/**
 * Al-Hidayah Core Application Controller (Mobile & Desktop 100% Responsive + Auto GPS + Qibla + 13 Duas Search)
 */

const DHIKR_DB = {
  subhanallah: {
    arabic: "سُبْحَانَ اللَّهِ",
    trans: "সুবহানাল্লাহ",
    mean: "আল্লাহ অতি পবিত্র ও মহিমান্বিত।"
  },
  alhamdulillah: {
    arabic: "الْحَمْدُ لِلَّهِ",
    trans: "আলহামদুলিল্লাহ",
    mean: "সকল প্রশংসা আল্লাহর জন্য।"
  },
  allahuakbar: {
    arabic: "اللَّهُ أَكْبَرُ",
    trans: "আল্লাহু আকবার",
    mean: "আল্লাহ সর্বশ্রেষ্ঠ।"
  },
  astaghfirullah: {
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    trans: "আস্তাগফিরুল্লাহ",
    mean: "আমি আল্লাহর নিকট ক্ষমা প্রার্থনা করছি।"
  },
  laillahaillallah: {
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    trans: "লা ইলাহা ইল্লাল্লাহ",
    mean: "আল্লাহ ব্যতীত আর কোনো সত্য উপাস্য নেই।"
  }
};

const HADITHS = [
  {
    text: "তোমাদের মধ্যে সেই ব্যক্তি সর্বোত্তম, যে কুরআন শিক্ষা করে এবং অন্যকে শিক্ষা দেয়।",
    source: "সহীহ বুখারী, হাদিস নং ৫০২৭"
  },
  {
    text: "নিশ্চয়ই নিয়তের উপর সমস্ত কাজের ফলাফল নির্ভরশীল।",
    source: "সহীহ বুখারী, হাদিস নং ১"
  },
  {
    text: "যে ব্যক্তি মানুষের প্রতি দয়া প্রদর্শন করে না, আল্লাহও তার প্রতি দয়া করেন না।",
    source: "সহীহ মুসলিম, হাদিস নং ২৩১৯"
  },
  {
    text: "পবিত্রতা ঈমানের অর্ধেক অংশ।",
    source: "সহীহ মুসলিম, হাদিস নং ২২৩"
  },
  {
    text: "সবচেয়ে ভারী নেক আমল যা কিয়ামতের দিন পাল্লায় রাখা হবে তা হলো উত্তম চরিত্র।",
    source: "সুনান আত-তিরমিজী, হাদিস নং ২০০২"
  }
];

// ১৩টি গুরুত্বপূর্ণ কুরআনি দোয়া ও জিকিরের ডাটাবেস
const SEARCH_DATABASE = [
  {
    id: 1,
    title: "১. দুনিয়া ও আখিরাতের কল্যাণের দোয়া",
    badge: "বিশেষ গুরুত্বপূর্ণ",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    trans: "রাব্বানা আতিনা ফিদ্দুনইয়া হাসানাতাঁও ওয়া ফিল আখিরাতি হাসানাতাঁও ওয়া কিনা আযাবান্নার।",
    mean: "হে আমাদের রব! আমাদের দুনিয়াতে কল্যাণ দান করুন, আখিরাতেও কল্যাণ দান করুন এবং আমাদের জাহান্নামের আগুন থেকে রক্ষা করুন।",
    source: "সূরা আল-বাকারা: ২০১",
    when: "দুনিয়া ও আখিরাতের সামগ্রিক কল্যাণের জন্য।",
    tags: ["কল্যাণ", "দুনিয়া", "আখিরাত", "জাহান্নাম", "বাকারা"]
  },
  {
    id: 2,
    title: "২. আল্লাহই আমাদের জন্য যথেষ্ট",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    trans: "হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকিল।",
    mean: "আল্লাহই আমাদের জন্য যথেষ্ট এবং তিনি কতই না উত্তম কর্মবিধায়ক।",
    source: "সূরা আলে ইমরান: ১৭৩",
    when: "বিপদ, ভয়, দুশ্চিন্তা ও কঠিন পরিস্থিতিতে আল্লাহর ওপর ভরসা প্রকাশের জন্য।",
    tags: ["ভরসা", "বিপদ", "ভয়", "দুশ্চিন্তা", "যথেষ্ট"]
  },
  {
    id: 3,
    title: "৩. আল্লাহ উত্তম অভিভাবক ও সাহায্যকারী",
    arabic: "نِعْمَ الْمَوْلَىٰ وَنِعْمَ النَّصِيرُ",
    trans: "নি'মাল মাওলা ওয়া নি'মান নাসির।",
    mean: "তিনি কতই না উত্তম অভিভাবক এবং কতই না উত্তম সাহায্যকারী।",
    source: "সূরা আল-আনফাল: ৪০",
    when: "আল্লাহর সাহায্য ও অভিভাবকত্ব স্মরণ করার জন্য।",
    tags: ["সাহায্য", "অভিভাবক", "ভরসা", "আনফাল"]
  },
  {
    id: 4,
    title: "৪. আল্লাহর ওপর সম্পূর্ণ ভরসা করার দোয়া",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    trans: "হাসবিয়াল্লাহু লা ইলাহা ইল্লা হুয়া, আলাইহি তাওয়াক্কালতু, ওয়া হুয়া রাব্বুল আরশিল আজিম।",
    mean: "আল্লাহই আমার জন্য যথেষ্ট। তিনি ছাড়া কোনো সত্য উপাস্য নেই। আমি তাঁরই ওপর ভরসা করেছি এবং তিনি মহান আরশের রব।",
    source: "সূরা আত-তাওবা: ১২৯",
    when: "নিজের কাজ, ভবিষ্যৎ, জীবিকা ও সমস্যার বিষয়ে আল্লাহর ওপর ভরসা রাখার জন্য।",
    tags: ["ভরসা", "জীবিকা", "ভবিষ্যৎ", "তাওবা"]
  },
  {
    id: 5,
    title: "৫. জ্ঞান বৃদ্ধির দোয়া",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    trans: "রাব্বি যিদনি ইলমা।",
    mean: "হে আমার রব! আমার জ্ঞান বৃদ্ধি করে দিন।",
    source: "সূরা ত্ব-হা: ১১৪",
    when: "পড়াশোনা, নতুন কিছু শেখা ও কাজ শুরু করার আগে।",
    tags: ["জ্ঞান", "পড়াশোনা", "শিক্ষা", "পরীক্ষা"]
  },
  {
    id: 6,
    title: "৬. ভুল ও পাপের জন্য ক্ষমা প্রার্থনা",
    arabic: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    trans: "রাব্বানা যালামনা আনফুসানা, ওয়া ইল্লাম তাগফির লানা ওয়া তারহামনা লানাকুনান্না মিনাল খাসিরিন।",
    mean: "হে আমাদের রব! আমরা নিজেদের ওপর জুলুম করেছি। আপনি যদি আমাদের ক্ষমা না করেন এবং আমাদের প্রতি দয়া না করেন, তবে আমরা অবশ্যই ক্ষতিগ্রস্তদের অন্তর্ভুক্ত হব।",
    source: "সূরা আল-আ'রাফ: ২৩",
    when: "নিজের ভুল, পাপ ও গুনাহের জন্য অনুতপ্ত হয়ে ক্ষমা চাইতে।",
    tags: ["ক্ষমা", "পাপ", "গুনাহ", "তওবা"]
  },
  {
    id: 7,
    title: "৭. কাজ সহজ ও মন প্রশস্ত হওয়ার দোয়া",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي",
    trans: "রাব্বিশরাহলি সদরি, ওয়া ইয়াসসিরলি আমরি।",
    mean: "হে আমার রব! আমার বক্ষ প্রশস্ত করে দিন এবং আমার কাজ সহজ করে দিন।",
    source: "সূরা ত্ব-হা: ২৫–২৬",
    when: "গুরুত্বপূর্ণ মিটিং, ব্যবসা, চাকরি, পরীক্ষা ও কঠিন কাজের আগে।",
    tags: ["কাজ", "সহজ", "পরীক্ষা", "চাকরি", "ব্যবসা"]
  },
  {
    id: 8,
    title: "৮. পরিবার ও সন্তানদের জন্য দোয়া",
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    trans: "রাব্বানা হাবলানা মিন আযওয়াজিনা ওয়া যুররিয়্যাতিনা কুররাতা আ'ইউনিওঁ ওয়াজআলনা লিল মুত্তাকিনা ইমামা।",
    mean: "হে আমাদের রব! আমাদের স্ত্রী ও সন্তানদের পক্ষ থেকে আমাদের চোখের শীতলতা দান করুন এবং আমাদের মুত্তাকিদের নেতা বানান।",
    source: "সূরা আল-ফুরকান: ৭৪",
    when: "স্ত্রী, সন্তান ও পরিবারের নেক হেদায়েতের জন্য।",
    tags: ["পরিবার", "সন্তান", "স্ত্রী", "নেক"]
  },
  {
    id: 9,
    title: "৯. হেদায়েতের ওপর অটল থাকার দোয়া",
    arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ",
    trans: "রাব্বানা লা তুযিগ কুলুবানা বা'দা ইয হাদাইতানা, ওয়া হাবলানা মিল্লাদুনকা রাহমাহ, ইন্নাকা আনতাল ওয়াহহাব।",
    mean: "হে আমাদের রব! আমাদের হেদায়েত দেওয়ার পর আমাদের অন্তরকে বক্র করবেন না। আপনার পক্ষ থেকে আমাদের রহমত দান করুন। নিশ্চয়ই আপনি মহাদাতা।",
    source: "সূরা আলে ইমরান: ৮",
    when: "ঈমান, হেদায়েত ও দ্বীনের ওপর অটল থাকার জন্য।",
    tags: ["হেদায়েত", "ঈমান", "রহমত", "অন্তর"]
  },
  {
    id: 10,
    title: "১০. অভাব ও প্রয়োজনের সময়ের দোয়া",
    arabic: "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    trans: "রাব্বি ইন্নি লিমা আনযালতা ইলাইয়া মিন খাইরিন ফাকির।",
    mean: "হে আমার রব! আপনি আমার প্রতি যে কল্যাণই নাজিল করবেন, আমি তার মুখাপেক্ষী।",
    source: "সূরা আল-কাসাস: ২৪",
    when: "অভাব, প্রয়োজন, জীবিকা ও আল্লাহর কাছে কল্যাণ চাইতে।",
    tags: ["অভাব", "জীবিকা", "রিযিক", "প্রয়োজন", "কল্যাণ"]
  },
  {
    id: 11,
    title: "১১. বিপদ ও দুশ্চিন্তার সময়ের দোয়া",
    badge: "ইউনুস (আ.)-এর দোয়া",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    trans: "লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নি কুনতু মিনায যালিমিন।",
    mean: "আপনি ছাড়া কোনো সত্য উপাস্য নেই। আপনি পবিত্র ও মহান। নিশ্চয়ই আমি জালিমদের অন্তর্ভুক্ত ছিলাম।",
    source: "সূরা আল-আম্বিয়া: ৮৭",
    when: "বিপদ, সংকট ও অনুতাপের সময়ে আল্লাহর কাছে সাহায্য চাইতে।",
    tags: ["বিপদ", "দুশ্চিন্তা", "সংকট", "ইউনুস", "ক্ষমা"]
  },
  {
    id: 12,
    title: "১২. ক্ষমা ও সাহায্যের দোয়া",
    arabic: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    trans: "রাব্বানাগফির লানা যুনুবানা ওয়া ইসরাফানা ফি আমরিনা ওয়া সাব্বিত আকদামানা ওয়ানসুরনা আলাল কাওমিল কাফিরিন।",
    mean: "হে আমাদের রব! আমাদের পাপ এবং আমাদের কাজের সীমালঙ্ঘন ক্ষমা করুন, আমাদের পদক্ষেপ দৃঢ় রাখুন এবং অবিশ্বাসী সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করুন।",
    source: "সূরা আলে ইমরান: ১৪৭",
    when: "পাপের ক্ষমা, ধৈর্য, দৃঢ়তা ও আল্লাহর সাহায্য চাইতে।",
    tags: ["ক্ষমা", "সাহায্য", "ধৈর্য", "দৃঢ়তা"]
  },
  {
    id: 13,
    title: "১৩. ধৈর্য ও দৃঢ়তার দোয়া",
    arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا",
    trans: "রাব্বানা আফরিগ আলাইনা সাবরাঁও ওয়া সাব্বিত আকদামানা।",
    mean: "হে আমাদের রব! আমাদের ওপর ধৈর্য ঢেলে দিন এবং আমাদের পদক্ষেপ দৃঢ় রাখুন।",
    source: "সূরা আল-বাকারা: ২৫০",
    when: "কঠিন পরিস্থিতি, পরীক্ষা, বিপদ ও ধৈর্যের প্রয়োজন হলে।",
    tags: ["ধৈর্য", "দৃঢ়তা", "বিপদ", "পরীক্ষা"]
  }
];

const PRAYER_NAMES_BN = {
  fajr: "ফজর (Fajr)",
  dhuhr: "যোহর (Dhuhr)",
  asr: "আসর (Asr)",
  maghrib: "মাগরিব (Maghrib)",
  isha: "ইশা (Isha)"
};

// App State
let prayerTimings = {
  fajr: "04:55",
  dhuhr: "12:00",
  asr: "15:45",
  maghrib: "17:25",
  isha: "18:45"
};

let prayerAlarms = {
  fajr: true,
  dhuhr: true,
  asr: true,
  maghrib: true,
  isha: true
};

let prayerRingtones = {
  fajr: "chime",
  dhuhr: "chime",
  asr: "chime",
  maghrib: "chime",
  isha: "chime"
};

let tahajjudSettings = {
  enabled: true,
  time: "03:30",
  ringtone: "bell"
};

let fastingSettings = {
  sehriAlarm: true,
  iftarAlarm: true,
  logs: []
};

let tasbihCount = 0;
let tasbihSets = 0;
let totalLifetimeTasbih = 0;
let soundEnabled = true;
let vibrateEnabled = true;
let activeAlarm = null;
let lastTriggeredMinute = "";
let currentHadithIdx = 0;

// Convert English digits to Bengali digits
const toBengaliNumber = (num) => {
  const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (d) => bn[d]);
};

// Format 24h "HH:MM" into Bengali 12h string
const formatTimeBn = (time24) => {
  if (!time24 || !time24.includes(':')) return '';
  let [h, m] = time24.split(':').map(Number);
  const period = h < 6 ? 'ভোর' : h < 12 ? 'সকাল' : h < 16 ? 'দুপুর' : h < 18 ? 'বিকেল' : h < 20 ? 'সন্ধ্যা' : 'রাত';
  const h12 = h % 12 || 12;
  return `${period} ${toBengaliNumber(String(h12).padStart(2, '0'))}:${toBengaliNumber(String(m).padStart(2, '0'))} মিনিট`;
};

// Subtract minutes from "HH:MM"
const subtractMinutes = (time24, minsToSubtract) => {
  const [h, m] = time24.split(':').map(Number);
  let total = (h * 60 + m - minsToSubtract + 1440) % 1440;
  const nh = String(Math.floor(total / 60)).padStart(2, '0');
  const nm = String(total % 60).padStart(2, '0');
  return `${nh}:${nm}`;
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadStoredData();
  setupNavigation();
  setupClockAndCheckers();
  setupSalahSection();
  setupQiblaSection();
  setupTahajjudSection();
  setupFastingSection();
  setupTasbihSection();
  setupDuasSection();
  setupSearchSection();
  setupSurahsSection();
  if (typeof window.setupQuran114Section === 'function') window.setupQuran114Section();
  if (typeof window.setupTodayInIslam === 'function') window.setupTodayInIslam();
  if (typeof window.setupQazaNamazSection === 'function') window.setupQazaNamazSection();
  if (typeof window.setupSpecialAyahsSection === 'function') window.setupSpecialAyahsSection();
  initAutoGPS();
  renderApp();
});

function loadStoredData() {
  try {
    const savedTimings = localStorage.getItem('hidayah_timings');
    if (savedTimings) prayerTimings = { ...prayerTimings, ...JSON.parse(savedTimings) };

    const savedAlarms = localStorage.getItem('hidayah_alarms');
    if (savedAlarms) prayerAlarms = { ...prayerAlarms, ...JSON.parse(savedAlarms) };

    const savedRingtones = localStorage.getItem('hidayah_ringtones');
    if (savedRingtones) prayerRingtones = { ...prayerRingtones, ...JSON.parse(savedRingtones) };

    const savedTahajjud = localStorage.getItem('hidayah_tahajjud');
    if (savedTahajjud) tahajjudSettings = { ...tahajjudSettings, ...JSON.parse(savedTahajjud) };

    const savedFasting = localStorage.getItem('hidayah_fasting');
    if (savedFasting) fastingSettings = { ...fastingSettings, ...JSON.parse(savedFasting) };

    const savedTasbih = localStorage.getItem('hidayah_tasbih_lifetime');
    if (savedTasbih) totalLifetimeTasbih = parseInt(savedTasbih, 10) || 0;
  } catch (e) {
    console.warn("Could not read localStorage:", e);
  }
}

function saveSettings(toastMsg = "সেটিংস সফলভাবে সংরক্ষিত হয়েছে!") {
  localStorage.setItem('hidayah_timings', JSON.stringify(prayerTimings));
  localStorage.setItem('hidayah_alarms', JSON.stringify(prayerAlarms));
  localStorage.setItem('hidayah_ringtones', JSON.stringify(prayerRingtones));
  localStorage.setItem('hidayah_tahajjud', JSON.stringify(tahajjudSettings));
  localStorage.setItem('hidayah_fasting', JSON.stringify(fastingSettings));
  if (toastMsg) showToast(toastMsg);
}

// Auto GPS & Aladhan API Integration
function initAutoGPS() {
  const locationWidget = document.getElementById('location-widget');
  const locationElem = document.getElementById('current-location-name');

  const fetchGPS = () => {
    if (!navigator.geolocation) {
      if (locationElem) locationElem.textContent = "ঢাকা (জিপিএস সমর্থিত নয়)";
      return;
    }

    if (locationElem) locationElem.textContent = "লোকেশন খোঁজা হচ্ছে...";

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=bn`);
          const data = await response.json();
          const city = data.address?.city || data.address?.town || data.address?.county || data.address?.state || "বর্তমান অবস্থান";
          if (locationElem) locationElem.textContent = city;
        } catch (err) {
          if (locationElem) locationElem.textContent = "জিপিএস অবস্থান";
        }

        await calculatePrayerTimesByCoordinates(lat, lon);
      },
      () => {
        if (locationElem) locationElem.textContent = "ঢাকা, বাংলাদেশ";
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  if (locationWidget) {
    locationWidget.addEventListener('click', fetchGPS);
  }
}

async function calculatePrayerTimesByCoordinates(lat, lon) {
  try {
    const dateStr = new Date().toISOString().split('T')[0].split('-').reverse().join('-');
    const res = await fetch(`https://api.aladhan.com/v1/timings/${dateStr}?latitude=${lat}&longitude=${lon}&method=1`);
    const json = await res.json();

    if (json.code === 200 && json.data?.timings) {
      const t = json.data.timings;
      const clean = (val) => val.split(' ')[0];
      prayerTimings.fajr = clean(t.Fajr);
      prayerTimings.dhuhr = clean(t.Dhuhr);
      prayerTimings.asr = clean(t.Asr);
      prayerTimings.maghrib = clean(t.Maghrib);
      prayerTimings.isha = clean(t.Isha);

      saveSettings("জিপিএস অনুযায়ী সালাতের সময় আপডেট হয়েছে!");
      syncSalahInputs();
      updateFastingTimesDisplay();
    }
  } catch (e) {
    console.warn("Failed to fetch GPS prayer times:", e);
  }
}

// Sidebar, Footer & View Navigation
function setupNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn, .footer-nav-btn');
  const views = document.querySelectorAll('.app-view');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const hamburger = document.getElementById('hamburger-menu');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      navButtons.forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-target') === target);
      });
      views.forEach(v => v.classList.remove('active'));

      const targetView = document.getElementById(`view-${target}`);
      if (targetView) targetView.classList.add('active');

      // Auto-start live Qibla compass & GPS whenever user opens the Qibla tab
      if (target === 'qibla' && typeof window.autoStartQibla === 'function') {
        window.autoStartQibla();
      }

      if (window.innerWidth <= 900 && sidebar) {
        sidebar.classList.remove('open');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  if (hamburger && sidebar) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('open');
    });
  }

  if (closeSidebarBtn && sidebar) {
    closeSidebarBtn.addEventListener('click', () => sidebar.classList.remove('open'));
  }

  if (backdrop && sidebar) {
    backdrop.addEventListener('click', () => sidebar.classList.remove('open'));
  }

  const resetBtn = document.getElementById('reset-settings-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm("আপনি কি সমস্ত সেটিংস রিসেট করে ডিফল্ট অবস্থায় নিতে চান?")) {
        localStorage.clear();
        location.reload();
      }
    });
  }

  const stopAlarmBtn = document.getElementById('stop-alarm-btn');
  if (stopAlarmBtn) {
    stopAlarmBtn.addEventListener('click', stopActiveAlarm);
  }
}

// Real-time Clock & Checkers
function setupClockAndCheckers() {
  updateTimeDisplay();
  setInterval(updateTimeDisplay, 1000);
  setInterval(checkAlarms, 1000);
}

function updateTimeDisplay() {
  const now = new Date();
  const timeElem = document.getElementById('bengali-time');
  const gregorianElem = document.getElementById('current-gregorian-date');
  const hijriElem = document.getElementById('hijri-date-str');

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'অপরাহ্ন' : 'পূর্বাহ্ন';
  hours = hours % 12 || 12;

  if (timeElem) {
    timeElem.textContent = `${toBengaliNumber(hours)}:${toBengaliNumber(minutes)}:${toBengaliNumber(seconds)} ${ampm}`;
  }

  const monthsBn = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  if (gregorianElem) {
    gregorianElem.textContent = `${toBengaliNumber(now.getDate())} ${monthsBn[now.getMonth()]}, ${toBengaliNumber(now.getFullYear())}`;
  }

  if (hijriElem) {
    try {
      const hijriMonthsBn = [
        'মুহাররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি',
        'জুমাদাল উলা', 'জুমাদাস সানি', 'রজব', 'শাবান',
        'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'
      ];
      const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
      }).formatToParts(now);
      const hDay = parseInt(parts.find(p => p.type === 'day')?.value || '', 10);
      const hMonth = parseInt(parts.find(p => p.type === 'month')?.value || '', 10);
      const hYear = parseInt(parts.find(p => p.type === 'year')?.value || '', 10);
      if (hDay && hMonth >= 1 && hMonth <= 12 && hYear) {
        hijriElem.textContent = `${toBengaliNumber(hDay)} ${hijriMonthsBn[hMonth - 1]} ${toBengaliNumber(hYear)} হিজরি`;
      } else {
        hijriElem.textContent = 'হিজরি ক্যালেন্ডার';
      }
    } catch (e) {
      hijriElem.textContent = 'হিজরি ক্যালেন্ডার';
    }
  }

  calculateNextPrayer(now);
}

function calculateNextPrayer(now) {
  const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  let nextPrayer = null;
  let diffMinutes = Infinity;

  for (let p of prayers) {
    const [h, m] = prayerTimings[p].split(':').map(Number);
    const pMinutes = h * 60 + m;

    if (pMinutes > currentMinutes) {
      const diff = pMinutes - currentMinutes;
      if (diff < diffMinutes) {
        diffMinutes = diff;
        nextPrayer = p;
      }
    }
  }

  if (!nextPrayer) {
    nextPrayer = 'fajr';
    const [h, m] = prayerTimings.fajr.split(':').map(Number);
    diffMinutes = (24 * 60 - currentMinutes) + (h * 60 + m);
  }

  const nextPrayerNameElem = document.getElementById('next-prayer-name');
  const nextPrayerCountdownElem = document.getElementById('next-prayer-countdown');

  if (nextPrayerNameElem) nextPrayerNameElem.textContent = PRAYER_NAMES_BN[nextPrayer];
  if (nextPrayerCountdownElem) {
    const hoursLeft = Math.floor(diffMinutes / 60);
    const minsLeft = diffMinutes % 60;
    nextPrayerCountdownElem.textContent = `${toBengaliNumber(hoursLeft)} ঘণ্টা ${toBengaliNumber(minsLeft)} মিনিট বাকি`;
  }
}

// Alarm Trigger Logic
function checkAlarms() {
  const now = new Date();
  const currentFormatted = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  if (activeAlarm || lastTriggeredMinute === currentFormatted) return;

  for (let p in prayerTimings) {
    if (prayerAlarms[p] && prayerTimings[p] === currentFormatted) {
      lastTriggeredMinute = currentFormatted;
      triggerAlarm(`সালাতের ওয়াক্ত: ${PRAYER_NAMES_BN[p]}`, prayerRingtones[p]);
      return;
    }
  }

  if (tahajjudSettings.enabled && tahajjudSettings.time === currentFormatted) {
    lastTriggeredMinute = currentFormatted;
    triggerAlarm("তাহাজ্জুদ সালাতের সময় হয়েছে!", tahajjudSettings.ringtone);
    return;
  }

  const isThursday = now.getDay() === 4;
  const sehriTime = subtractMinutes(prayerTimings.fajr, 5);
  if (isThursday && fastingSettings.sehriAlarm && currentFormatted === sehriTime) {
    lastTriggeredMinute = currentFormatted;
    triggerAlarm("বৃহস্পতিবারের রোজা: সেহরির শেষ সময় নিকটবর্তী!", "bell");
    return;
  }
  if (isThursday && fastingSettings.iftarAlarm && currentFormatted === prayerTimings.maghrib) {
    lastTriggeredMinute = currentFormatted;
    triggerAlarm("ইফতারের সময় হয়েছে!", "adhan");
  }
}

function triggerAlarm(message, ringtone = 'chime') {
  activeAlarm = message;
  const statBox = document.getElementById('active-alarm-stat');
  const nameLabel = document.getElementById('ringing-prayer-name');

  if (statBox) statBox.style.display = 'flex';
  if (nameLabel) nameLabel.textContent = message;

  if (window.audioEngine) {
    window.audioEngine.startAlarmTone(ringtone);
  }
  showToast(message);
}

function stopActiveAlarm() {
  activeAlarm = null;
  const statBox = document.getElementById('active-alarm-stat');
  if (statBox) statBox.style.display = 'none';

  if (window.audioEngine) {
    window.audioEngine.stopAlarmTone();
  }
}

function syncSalahInputs() {
  const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  prayers.forEach(p => {
    const card = document.querySelector(`.salah-card[data-prayer="${p}"]`);
    if (!card) return;
    const timePicker = card.querySelector('.prayer-time-picker');
    if (timePicker) timePicker.value = prayerTimings[p];
  });
}

// 1. Salah Section Wiring
function setupSalahSection() {
  const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  prayers.forEach(p => {
    const card = document.querySelector(`.salah-card[data-prayer="${p}"]`);
    if (!card) return;

    const timePicker = card.querySelector('.prayer-time-picker');
    const ringtoneSelect = card.querySelector('.prayer-ringtone-select');
    const alarmToggle = card.querySelector('.prayer-alarm-toggle');
    const toggleStatus = card.querySelector('.toggle-status');
    const testBtn = card.querySelector('.test-tone-btn');

    if (timePicker) {
      timePicker.value = prayerTimings[p];
      timePicker.addEventListener('change', (e) => {
        prayerTimings[p] = e.target.value;
        saveSettings();
        updateFastingTimesDisplay();
      });
    }

    if (ringtoneSelect) {
      ringtoneSelect.value = prayerRingtones[p] || 'chime';
      ringtoneSelect.addEventListener('change', (e) => {
        prayerRingtones[p] = e.target.value;
        saveSettings("রিংটোন পরিবর্তন করা হয়েছে!");
      });
    }

    if (alarmToggle) {
      alarmToggle.checked = prayerAlarms[p];
      if (toggleStatus) toggleStatus.textContent = prayerAlarms[p] ? 'চালু' : 'বন্ধ';

      alarmToggle.addEventListener('change', (e) => {
        prayerAlarms[p] = e.target.checked;
        if (toggleStatus) toggleStatus.textContent = e.target.checked ? 'চালু' : 'বন্ধ';
        saveSettings();
      });
    }

    if (testBtn) {
      testBtn.addEventListener('click', () => {
        const tone = ringtoneSelect ? ringtoneSelect.value : prayerRingtones[p];
        if (window.audioEngine) window.audioEngine.playTestTone(tone);
        showToast(`${PRAYER_NAMES_BN[p]}-এর রিংটোন বাজানো হচ্ছে...`);
      });
    }
  });
}

// 2. Qibla Compass Section (Fixed: Android absolute orientation, iOS heading, zero-deg check, smooth rotation, city fallback & HTTPS notice)
let qiblaListenerAttached = false;
let currentQiblaAngle = 277.6; // Default for Dhaka (West-Northwest)
let lastDialHeading = 0;
let wasAlignedToQibla = false;

function getCompassDirLabel(deg) {
  const dirs = ['উত্তর (N)', 'উত্তর-পূর্ব (NE)', 'পূর্ব (E)', 'দক্ষিণ-পূর্ব (SE)', 'দক্ষিণ (S)', 'দক্ষিণ-পশ্চিম (SW)', 'পশ্চিম (W)', 'উত্তর-পশ্চিম (NW)'];
  return dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
}

function updateQiblaVisuals(heading, dialElem, needleElem, statusElem, degTextElem, headingTextElem, label = '') {
  const normQibla = ((currentQiblaAngle % 360) + 360) % 360;
  if (needleElem) {
    needleElem.style.transform = `rotate(${normQibla}deg)`;
  }

  const normHeading = ((heading % 360) + 360) % 360;
  // Shortest-path angle delta so compass never spins backward
  let delta = normHeading - (((lastDialHeading % 360) + 360) % 360);
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  lastDialHeading += delta;

  if (dialElem) {
    // Rotate dial by -heading so N always points to true North, and Kaaba points to exact Qibla!
    dialElem.style.transform = `rotate(${-lastDialHeading}deg)`;
  }

  // How far the top of the phone (heading) is from Qibla
  let diff = Math.abs(normQibla - normHeading);
  if (diff > 180) diff = 360 - diff;
  const aligned = diff <= 5;

  if (dialElem) {
    dialElem.style.borderColor = aligned ? '#10b981' : 'var(--accent-gold)';
    dialElem.style.boxShadow = aligned
      ? '0 0 32px rgba(16, 185, 129, 0.55)'
      : '0 0 25px rgba(229, 184, 105, 0.25)';
  }

  if (degTextElem) {
    degTextElem.textContent = `উত্তর দিক থেকে কাবার কোণ: ${toBengaliNumber(Math.round(normQibla))}° (${getCompassDirLabel(normQibla)})${label ? ' — ' + label : ''}`;
  }
  if (headingTextElem) {
    headingTextElem.textContent = aligned
      ? `✅ মাশাআল্লাহ! আপনি ঠিক কিবলার দিকে মুখ করে আছেন (${toBengaliNumber(Math.round(normHeading))}°)`
      : `ফোনের বর্তমান দিক: ${toBengaliNumber(Math.round(normHeading))}° (${getCompassDirLabel(normHeading)}) • আরও ${toBengaliNumber(Math.round(diff))}° ঘোরান`;
    headingTextElem.style.color = aligned ? 'var(--accent-emerald)' : 'var(--text-muted)';
  }
  if (aligned && statusElem) {
    statusElem.textContent = '✅ মাশাআল্লাহ! আপনার মোবাইল এখন ঠিক কিবলামুখী (🕋)!';
    statusElem.style.color = 'var(--accent-emerald)';
    if (!wasAlignedToQibla && navigator.vibrate) {
      navigator.vibrate(60);
    }
  }
  wasAlignedToQibla = aligned;
}

function setupQiblaSection() {
  const compassDial = document.getElementById('compass-dial');
  const needleElem = document.getElementById('qibla-needle');
  const statusElem = document.getElementById('qibla-status');
  const degTextElem = document.getElementById('qibla-deg-text');
  const headingTextElem = document.getElementById('qibla-heading-text');
  const btn = document.getElementById('request-compass-btn');
  const citySelect = document.getElementById('qibla-city-select');
  const manualSlider = document.getElementById('qibla-manual-heading');
  const manualVal = document.getElementById('qibla-manual-val');
  const httpsNote = document.getElementById('qibla-https-note');

  const kaabaLat = 21.4225;
  const kaabaLon = 39.8262;
  let selectedLabel = 'ঢাকা';

  // Show helpful notice when opened on insecure HTTP (not localhost)
  const isSecure = window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (!isSecure && httpsNote) {
    httpsNote.style.display = 'block';
  }

  // Initial accurate render for Dhaka
  currentQiblaAngle = calculateQiblaAngle(23.8103, 90.4125, kaabaLat, kaabaLon);
  updateQiblaVisuals(0, compassDial, needleElem, statusElem, degTextElem, headingTextElem, selectedLabel);

  if (citySelect) {
    citySelect.addEventListener('change', () => {
      const [lat, lon, cityName] = citySelect.value.split(',');
      selectedLabel = cityName;
      currentQiblaAngle = calculateQiblaAngle(parseFloat(lat), parseFloat(lon), kaabaLat, kaabaLon);
      const h = manualSlider ? Number(manualSlider.value) : 0;
      updateQiblaVisuals(h, compassDial, needleElem, statusElem, degTextElem, headingTextElem, selectedLabel);
      if (statusElem) {
        statusElem.textContent = `${cityName}-এর সঠিক কিবলা কোণ হিসাব করা হয়েছে।`;
        statusElem.style.color = 'var(--accent-gold)';
      }
    });
  }

  if (manualSlider) {
    manualSlider.addEventListener('input', () => {
      const h = Number(manualSlider.value);
      if (manualVal) manualVal.textContent = `${toBengaliNumber(h)}° (${getCompassDirLabel(h)})`;
      updateQiblaVisuals(h, compassDial, needleElem, statusElem, degTextElem, headingTextElem, selectedLabel);
    });
  }

  // Expose auto-start helper called automatically whenever user opens Qibla tab
  window.autoStartQibla = () => {
    const isIOSPermission =
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function';
    if (isIOSPermission) {
      if (statusElem) {
        statusElem.textContent = 'iPhone-এ লাইভ কম্পাস চালু করতে নিচের বাটনে একবার ট্যাপ করুন।';
        statusElem.style.color = 'var(--accent-gold)';
      }
      return;
    }
    if (!isSecure) {
      if (statusElem) {
        statusElem.textContent = 'HTTP লিংকে অটো সেন্সর বন্ধ থাকে — HTTPS লিংকে খুললে অটো কিবলা ঘুরবে।';
        statusElem.style.color = 'var(--accent-gold)';
      }
      return;
    }
    startCompassListener(compassDial, needleElem, statusElem, degTextElem, headingTextElem, kaabaLat, kaabaLon);
  };

  if (btn) {
    btn.addEventListener('click', () => {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission()
          .then(response => {
            if (response === 'granted') {
              startCompassListener(compassDial, needleElem, statusElem, degTextElem, headingTextElem, kaabaLat, kaabaLon);
            } else if (statusElem) {
              statusElem.textContent = 'কম্পাসের অনুমতি দেওয়া হয়নি। নিচ থেকে শহর নির্বাচন করুন।';
            }
          })
          .catch(() => {
            if (statusElem) statusElem.textContent = 'এই ডিভাইসে কম্পাস সেন্সর চালু করা যায়নি।';
          });
      } else {
        startCompassListener(compassDial, needleElem, statusElem, degTextElem, headingTextElem, kaabaLat, kaabaLon);
      }
    });
  }
}

function startCompassListener(dialElem, needleElem, statusElem, degTextElem, headingTextElem, kLat, kLon) {
  if (statusElem) {
    statusElem.textContent = 'জিপিএস ও কম্পাস ক্যালিব্রেট করা হচ্ছে...';
    statusElem.style.color = 'var(--accent-gold)';
  }

  const handleOrientation = (e) => {
    let heading = null;
    if (typeof e.webkitCompassHeading === 'number' && !isNaN(e.webkitCompassHeading)) {
      // iOS Safari: directly clockwise degrees from magnetic north
      heading = e.webkitCompassHeading;
    } else if (typeof e.alpha === 'number' && !isNaN(e.alpha)) {
      // Android Chrome: alpha goes counter-clockwise from North
      heading = (360 - e.alpha) % 360;
    }
    if (heading !== null) {
      updateQiblaVisuals(heading, dialElem, needleElem, statusElem, degTextElem, headingTextElem);
    }
  };

  if (!qiblaListenerAttached && typeof window.DeviceOrientationEvent !== 'undefined') {
    qiblaListenerAttached = true;
    if ('ondeviceorientationabsolute' in window) {
      window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    } else {
      window.addEventListener('deviceorientation', handleOrientation, true);
    }
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        currentQiblaAngle = calculateQiblaAngle(position.coords.latitude, position.coords.longitude, kLat, kLon);
        updateQiblaVisuals(lastDialHeading, dialElem, needleElem, statusElem, degTextElem, headingTextElem, 'GPS');
        if (statusElem) {
          statusElem.textContent = 'ফোন সমান্তরাল রেখে ঘোরান — উপরে সবুজ চিহ্নে (▼) 🕋 এলেই কিবলা!';
          statusElem.style.color = 'var(--accent-gold)';
        }
      },
      () => {
        if (statusElem) {
          statusElem.textContent = 'জিপিএস পাওয়া যায়নি — নিচ থেকে আপনার শহর নির্বাচন করুন।';
          statusElem.style.color = 'var(--accent-gold)';
        }
        updateQiblaVisuals(lastDialHeading, dialElem, needleElem, statusElem, degTextElem, headingTextElem);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  } else if (statusElem) {
    statusElem.textContent = 'এই ব্রাউজারে জিপিএস নেই — নিচ থেকে শহর নির্বাচন করুন।';
  }
}

function calculateQiblaAngle(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const dLambda = toRad(lon2 - lon1);
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

// 3. Tahajjud Section Wiring
function setupTahajjudSection() {
  const timeInput = document.getElementById('tahajjud-time-input');
  const ringtoneSelect = document.getElementById('tahajjud-ringtone-select');
  const alarmToggle = document.getElementById('tahajjud-alarm-toggle');
  const testBtn = document.getElementById('test-tahajjud-btn');
  const saveBtn = document.getElementById('save-tahajjud-btn');

  if (timeInput) timeInput.value = tahajjudSettings.time;
  if (ringtoneSelect) ringtoneSelect.value = tahajjudSettings.ringtone || 'bell';
  if (alarmToggle) alarmToggle.checked = tahajjudSettings.enabled;

  updateTahajjudStatusCard();

  const applyTahajjudChanges = (msg) => {
    if (timeInput) tahajjudSettings.time = timeInput.value;
    if (ringtoneSelect) tahajjudSettings.ringtone = ringtoneSelect.value;
    if (alarmToggle) tahajjudSettings.enabled = alarmToggle.checked;
    updateTahajjudStatusCard();
    saveSettings(msg);
  };

  if (alarmToggle) {
    alarmToggle.addEventListener('change', () => applyTahajjudChanges("তাহাজ্জুদ অ্যালার্ম আপডেট হয়েছে!"));
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', () => applyTahajjudChanges("তাহাজ্জুদ সেটিংস সংরক্ষিত হয়েছে!"));
  }

  if (testBtn) {
    testBtn.addEventListener('click', () => {
      const tone = ringtoneSelect ? ringtoneSelect.value : tahajjudSettings.ringtone;
      if (window.audioEngine) window.audioEngine.playTestTone(tone);
      showToast("তাহাজ্জুদ রিংটোন পরীক্ষা করা হচ্ছে...");
    });
  }
}

function updateTahajjudStatusCard() {
  const statusHeading = document.getElementById('tahajjud-countdown');
  const timeDisplay = document.getElementById('tahajjud-time-display');

  if (statusHeading) {
    statusHeading.textContent = tahajjudSettings.enabled
      ? "তাহাজ্জুদ অ্যালার্ম সক্রিয় আছে"
      : "তাহাজ্জুদ অ্যালার্ম বন্ধ আছে";
  }

  if (timeDisplay && tahajjudSettings.time) {
    const [h, m] = tahajjudSettings.time.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = String(h % 12 || 12).padStart(2, '0');
    timeDisplay.textContent = `${toBengaliNumber(h12)}:${toBengaliNumber(String(m).padStart(2, '0'))} ${ampm}`;
  }
}

// 4. Thursday Fasting Section Wiring
function setupFastingSection() {
  const sehriToggle = document.getElementById('sehri-alarm-toggle');
  const iftarToggle = document.getElementById('iftar-alarm-toggle');
  const logFastBtn = document.getElementById('log-fast-btn');
  const clearFastLogsBtn = document.getElementById('clear-fast-logs-btn');

  if (sehriToggle) {
    sehriToggle.checked = fastingSettings.sehriAlarm;
    sehriToggle.addEventListener('change', (e) => {
      fastingSettings.sehriAlarm = e.target.checked;
      saveSettings("সেহরি অ্যালার্ম আপডেট হয়েছে!");
    });
  }

  if (iftarToggle) {
    iftarToggle.checked = fastingSettings.iftarAlarm;
    iftarToggle.addEventListener('change', (e) => {
      fastingSettings.iftarAlarm = e.target.checked;
      saveSettings("ইফতার অ্যালার্ম আপডেট হয়েছে!");
    });
  }

  if (logFastBtn) {
    logFastBtn.addEventListener('click', () => {
      const todayStr = document.getElementById('current-gregorian-date')?.textContent || new Date().toLocaleDateString('bn-BD');
      if (fastingSettings.logs.includes(todayStr)) {
        showToast("আজকের রোজা ইতিমধ্যে রেকর্ড করা হয়েছে!");
        return;
      }
      fastingSettings.logs.unshift(todayStr);
      saveSettings("মাশাআল্লাহ! আজকের রোজা লগ বুকে যুক্ত হয়েছে।");
      renderFastingLogs();
    });
  }

  if (clearFastLogsBtn) {
    clearFastLogsBtn.addEventListener('click', () => {
      if (confirm("আপনি কি রোজার সকল রেকর্ড মুছে ফেলতে চান?")) {
        fastingSettings.logs = [];
        saveSettings("রোজার লগ রিসেট করা হয়েছে।");
        renderFastingLogs();
      }
    });
  }

  updateFastingTimesDisplay();
  renderFastingLogs();
}

function updateFastingTimesDisplay() {
  const sehriElem = document.getElementById('fasting-sehri-time');
  const iftarElem = document.getElementById('fasting-iftar-time');
  const alertTitle = document.getElementById('fasting-alert-title');
  const alertDesc = document.getElementById('fasting-alert-description');

  const sehri24 = subtractMinutes(prayerTimings.fajr, 5);
  if (sehriElem) sehriElem.textContent = formatTimeBn(sehri24);
  if (iftarElem) iftarElem.textContent = formatTimeBn(prayerTimings.maghrib);

  const day = new Date().getDay();
  if (alertTitle && alertDesc) {
    if (day === 3) {
      alertTitle.textContent = "আগামীকাল বৃহস্পতিবারের সুন্নাত রোজা";
      alertDesc.textContent = "আজ বুধবার। আগামীকাল বৃহস্পতিবার সুন্নাত রোজা রাখার প্রস্তুতি নিন। সেহরি ও ইফতারের সময় অ্যালার্ম বাজবে।";
    } else if (day === 4) {
      alertTitle.textContent = "আজ বৃহস্পতিবার — সুন্নাত রোজার দিন";
      alertDesc.textContent = "আপনি যদি আজ রোজা রেখে থাকেন, তবে নিচের বাটনে ক্লিক করে লগ বুকে সংরক্ষণ করুন।";
    } else {
      alertTitle.textContent = "পরবর্তী বৃহস্পতিবারের সুন্নাত রোজার প্রস্তুতি";
      alertDesc.textContent = "প্রতি বৃহস্পতিবার রোজা রাখা রাসূলুল্লাহ (সা.)-এর একটি প্রিয় সুন্নাত। সেহরি ও ইফতারের অ্যালার্ম চালু রাখুন।";
    }
  }
}

function renderFastingLogs() {
  const countElem = document.getElementById('total-fasts-count');
  const listElem = document.getElementById('fast-date-list');

  if (countElem) {
    countElem.textContent = `${toBengaliNumber(fastingSettings.logs.length)}টি`;
  }

  if (listElem) {
    if (fastingSettings.logs.length === 0) {
      listElem.innerHTML = '<span class="no-logs">এখনো কোনো রোজা রেকর্ড করা হয়নি।</span>';
    } else {
      listElem.innerHTML = fastingSettings.logs
        .map(dateStr => `<span class="fast-chip">✅ ${dateStr}</span>`)
        .join('');
    }
  }
}

// 5. Digital Tasbih Section Wiring
function setupTasbihSection() {
  const tapArea = document.getElementById('tasbih-tap-area');
  const resetBtn = document.getElementById('tasbih-reset-btn');
  const soundToggle = document.getElementById('tasbih-sound-toggle');
  const vibrateToggle = document.getElementById('tasbih-vibrate-toggle');
  const dhikrSelect = document.getElementById('dhikr-select');

  if (soundToggle) {
    soundToggle.addEventListener('change', (e) => soundEnabled = e.target.checked);
  }
  if (vibrateToggle) {
    vibrateToggle.addEventListener('change', (e) => vibrateEnabled = e.target.checked);
  }

  if (dhikrSelect) {
    dhikrSelect.addEventListener('change', (e) => {
      const selected = DHIKR_DB[e.target.value];
      if (selected) {
        document.getElementById('dhikr-arabic').textContent = selected.arabic;
        document.querySelector('.dhikr-trans').textContent = `উচ্চারণ: ${selected.trans}`;
        document.querySelector('.dhikr-mean').textContent = `অর্থ: ${selected.mean}`;
      }
    });
  }

  if (tapArea) {
    tapArea.addEventListener('click', () => {
      tasbihCount++;
      totalLifetimeTasbih++;
      localStorage.setItem('hidayah_tasbih_lifetime', totalLifetimeTasbih);

      if (soundEnabled && window.audioEngine) {
        window.audioEngine.playTasbihClick();
      }

      if (vibrateEnabled && navigator.vibrate) {
        navigator.vibrate(35);
      }

      if (tasbihCount === 100) {
        tasbihSets++;
        tasbihCount = 0;

        if (window.audioEngine) {
          window.audioEngine.playCycleAlert();
        }
        if (vibrateEnabled && navigator.vibrate) {
          navigator.vibrate([120, 60, 120, 60, 220]);
        }
        showToast("মাশাআল্লাহ! ১০০ বার জিকির পূর্ণ হয়েছে।");
      }

      renderTasbih();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      tasbihCount = 0;
      tasbihSets = 0;
      renderTasbih();
      showToast("কাউন্টার রিসেট করা হয়েছে।");
    });
  }
}

function renderTasbih() {
  const countVal = document.getElementById('tasbih-count-val');
  const setsVal = document.getElementById('tasbih-sets-val');
  const totalVal = document.getElementById('total-tasbih-count');

  if (countVal) countVal.textContent = toBengaliNumber(tasbihCount);
  if (setsVal) setsVal.textContent = `সেট: ${toBengaliNumber(tasbihSets)} (১০০ সাইকেল)`;
  if (totalVal) totalVal.textContent = toBengaliNumber(totalLifetimeTasbih);
}

// 6. Duas & Hadith Section Wiring
function setupDuasSection() {
  const nextHadithBtn = document.getElementById('next-hadith-btn');
  const textElem = document.getElementById('daily-hadith-text');
  const sourceElem = document.getElementById('daily-hadith-source');

  if (nextHadithBtn) {
    nextHadithBtn.addEventListener('click', () => {
      currentHadithIdx = (currentHadithIdx + 1) % HADITHS.length;
      if (textElem) textElem.textContent = `"${HADITHS[currentHadithIdx].text}"`;
      if (sourceElem) sourceElem.textContent = `- ${HADITHS[currentHadithIdx].source}`;
    });
  }
}

// 7. Quran & Dua Search Section (13 Duas Live Search)
function setupSearchSection() {
  const inputElem = document.getElementById('global-search-input');
  const searchBtn = document.getElementById('search-action-btn');
  const resultsContainer = document.getElementById('search-results-container');
  const quickTags = document.querySelectorAll('#quick-tags .fast-chip');

  const executeSearch = (query = "") => {
    if (!resultsContainer) return;
    const term = query.trim().toLowerCase();

    const filtered = !term
      ? SEARCH_DATABASE
      : SEARCH_DATABASE.filter(item =>
          item.title.toLowerCase().includes(term) ||
          item.mean.toLowerCase().includes(term) ||
          item.trans.toLowerCase().includes(term) ||
          item.source.toLowerCase().includes(term) ||
          item.when.toLowerCase().includes(term) ||
          item.tags.some(t => t.toLowerCase().includes(term))
        );

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `<div class="no-logs" style="text-align: center; padding: 2rem;">"${query}" সম্পর্কিত কোনো দোয়া বা আয়াত পাওয়া যায়নি।</div>`;
      return;
    }

    resultsContainer.innerHTML = filtered.map(item => `
      <div class="dua-item">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem; flex-wrap: wrap; gap: 0.4rem;">
          <h5 class="dua-title" style="margin: 0;">${item.title}</h5>
          ${item.badge ? `<span style="background: rgba(229, 184, 105, 0.15); color: var(--accent-gold); font-size: 0.75rem; padding: 2px 8px; border-radius: 4px; border: 1px solid var(--accent-gold);">${item.badge}</span>` : ''}
        </div>
        <p class="dua-arabic">${item.arabic}</p>
        <p class="dua-trans"><strong>উচ্চারণ:</strong> ${item.trans}</p>
        <p class="dua-mean"><strong>অর্থ:</strong> ${item.mean}</p>
        <div style="margin-top: 0.6rem; padding-top: 0.4rem; border-top: 1px dashed var(--border-subtle); display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.85rem;">
          <span style="color: var(--accent-gold);">📖 <strong>সূত্র:</strong> ${item.source}</span>
          <span style="color: var(--text-muted);">🕒 <strong>কখন পড়বেন:</strong> ${item.when}</span>
        </div>
      </div>
    `).join('');
  };

  if (searchBtn && inputElem) {
    searchBtn.addEventListener('click', () => executeSearch(inputElem.value));
    inputElem.addEventListener('input', (e) => executeSearch(e.target.value));
  }

  quickTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const keyword = tag.getAttribute('data-keyword') || "";
      if (inputElem) inputElem.value = keyword;
      executeSearch(keyword);
    });
  });

  // Render all 13 duas by default in search tab
  executeSearch("");
}

function renderApp() {
  renderTasbih();
  updateTahajjudStatusCard();
  updateFastingTimesDisplay();
  renderFastingLogs();
}

// 8. Surah Reader Section (Ya-Sin & Ar-Rahman — Offline)
function setupSurahsSection() {
  const data = window.SURAHS_DATA;
  const container = document.getElementById('surah-ayahs-container');
  if (!data || !container) return;

  const tabs = document.querySelectorAll('.surah-tab-btn');
  const virtueEl = document.getElementById('surah-virtue-text');
  const sourceLink = document.getElementById('surah-source-link');
  const jumpBookmarkBtn = document.getElementById('surah-jump-bookmark');
  const toggleBnBtn = document.getElementById('toggle-surah-bn');
  const toggleTrBtn = document.getElementById('toggle-surah-tr');
  const fontDecBtn = document.getElementById('surah-font-dec');
  const fontIncBtn = document.getElementById('surah-font-inc');
  const jumpInput = document.getElementById('surah-ayah-jump');
  const jumpBtn = document.getElementById('surah-ayah-jump-btn');
  const playAllBtn = document.getElementById('surah-play-all-btn');
  const autoNextBtn = document.getElementById('toggle-surah-autonext');
  const bnVoiceBtn = document.getElementById('toggle-surah-bn-voice');
  const qariSelect = document.getElementById('surah-qari-select');
  const miniPlayer = document.getElementById('surah-mini-player');
  const smpTitle = document.getElementById('smp-title');
  const smpSub = document.getElementById('smp-sub');
  const smpPrev = document.getElementById('smp-prev');
  const smpToggle = document.getElementById('smp-toggle');
  const smpNext = document.getElementById('smp-next');
  const smpClose = document.getElementById('smp-close');

  const QARI_NAMES = {
    'ar.alafasy': 'মিশারী আল-আফাসী',
    'ar.husary': 'মাহমুদ আল-হুসারী',
    'ar.abdulbasitmurattal': 'আব্দুল বাসিত'
  };

  let activeKey = localStorage.getItem('hidayah_active_surah') || 'yasin';
  let showBn = localStorage.getItem('hidayah_surah_bn') !== 'false';
  let showTr = localStorage.getItem('hidayah_surah_tr') !== 'false';
  let autoNext = localStorage.getItem('hidayah_surah_autonext') !== 'false';
  let speakBnAfter = localStorage.getItem('hidayah_surah_bn_voice') !== 'false';
  let qari = localStorage.getItem('hidayah_surah_qari') || 'ar.alafasy';
  let arSize = parseFloat(localStorage.getItem('hidayah_surah_ar_size')) || 1.65;
  let bookmarks = {};
  try { bookmarks = JSON.parse(localStorage.getItem('hidayah_surah_bookmarks') || '{}'); } catch {}

  // Audio playback state
  const audio = new Audio();
  audio.preload = 'auto';
  let playingKey = null;
  let playingAyahNum = null;
  let isPlaying = false;

  if (qariSelect) qariSelect.value = qari;
  if (autoNextBtn) autoNextBtn.classList.toggle('active', autoNext);
  if (bnVoiceBtn) bnVoiceBtn.classList.toggle('active', speakBnAfter);

  let isSpeakingBn = false;
  let bnVoicesWarned = false;
  let cachedVoices = [];
  const refreshVoices = () => {
    try {
      if ('speechSynthesis' in window) cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch {}
  };
  refreshVoices();
  if ('speechSynthesis' in window && 'onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  // Unlock speechSynthesis inside a user gesture so mobile browsers allow speaking after audio ends
  const unlockSpeech = () => {
    if (!('speechSynthesis' in window)) return;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      u.lang = 'bn-BD';
      window.speechSynthesis.speak(u);
      window.speechSynthesis.cancel();
    } catch {}
  };

  const cancelBnSpeech = () => {
    isSpeakingBn = false;
    container.querySelectorAll('.ayah-bn.bn-speaking').forEach(el => el.classList.remove('bn-speaking'));
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch {}
  };

  const speakBanglaMeaning = (text, ayahNum, onDone) => {
    if (!text || !('speechSynthesis' in window)) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      refreshVoices();
      const bnVoice =
        cachedVoices.find(v => /^bn(-|_)(bd|in)/i.test(v.lang)) ||
        cachedVoices.find(v => /^bn/i.test(v.lang)) ||
        cachedVoices.find(v => /bengali|bangla/i.test(v.name));

      if (!bnVoice && !bnVoicesWarned && cachedVoices.length > 0) {
        bnVoicesWarned = true;
        showToast('টিপ: ডিভাইসে বাংলা ভয়েস না থাকলে Google Text-to-Speech থেকে Bengali ডাউনলোড করুন।');
      }

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = bnVoice ? bnVoice.lang : 'bn-BD';
      if (bnVoice) utter.voice = bnVoice;
      utter.rate = 0.9;
      isSpeakingBn = true;

      const card = document.getElementById(`ayah-${playingKey || activeKey}-${ayahNum}`);
      const bnEl = card ? card.querySelector('.ayah-bn') : null;
      if (bnEl) bnEl.classList.add('bn-speaking');
      if (smpSub && playingKey) {
        const s = data[playingKey];
        smpSub.textContent = `আয়াত ${toBengaliNumber(ayahNum)} / ${toBengaliNumber(s.ayahCount)} • বাংলা অর্থ শোনানো হচ্ছে...`;
      }

      let finished = false;
      const doneOnce = () => {
        if (finished) return;
        finished = true;
        isSpeakingBn = false;
        if (bnEl) bnEl.classList.remove('bn-speaking');
        if (typeof onDone === 'function') onDone();
      };
      utter.onend = doneOnce;
      utter.onerror = doneOnce;
      // Safety timeout so auto-next never hangs if a browser drops onend
      setTimeout(doneOnce, Math.max(4000, Math.min(25000, text.length * 140)));
      window.speechSynthesis.speak(utter);
    } catch {
      isSpeakingBn = false;
      if (typeof onDone === 'function') onDone();
    }
  };

  const getAudioUrl = (globalNum) => `https://cdn.islamic.network/quran/audio/128/${qari}/${globalNum}.mp3`;

  const updatePlayerUI = () => {
    // Update mini player bar
    if (miniPlayer) {
      if (playingKey && playingAyahNum) {
        const s = data[playingKey];
        miniPlayer.classList.remove('hidden');
        if (smpTitle) smpTitle.textContent = s.nameBn;
        if (smpSub) smpSub.textContent = `আয়াত ${toBengaliNumber(playingAyahNum)} / ${toBengaliNumber(s.ayahCount)} • ${QARI_NAMES[qari] || ''}`;
        if (smpToggle) smpToggle.textContent = isPlaying ? '⏸' : '▶';
      } else {
        miniPlayer.classList.add('hidden');
      }
    }

    // Highlight active ayah card & button
    container.querySelectorAll('.ayah-card').forEach(card => {
      const id = card.id;
      const activeId = playingKey === activeKey && playingAyahNum ? `ayah-${playingKey}-${playingAyahNum}` : '';
      const isAct = id === activeId;
      card.classList.toggle('playing', isAct);
      const pbtn = card.querySelector('[data-play]');
      if (pbtn) {
        pbtn.classList.toggle('playing', isAct && isPlaying);
        pbtn.textContent = isAct && isPlaying ? '⏸ থামান' : '▶ শুনুন';
      }
    });

    if (playAllBtn) {
      const activeHere = playingKey === activeKey && isPlaying;
      playAllBtn.textContent = activeHere ? '⏸ তিলাওয়াত থামান' : '▶ পুরো সূরা শুনুন';
    }
  };

  const playAyah = (key, ayahNum) => {
    const surah = data[key];
    if (!surah) return;
    const ay = surah.ayahs.find(x => x.n === ayahNum);
    if (!ay || !ay.gn) {
      showToast('এই আয়াতের অডিও পাওয়া যায়নি।');
      return;
    }

    // Toggle pause if clicking same currently playing ayah
    if (playingKey === key && playingAyahNum === ayahNum && isPlaying) {
      audio.pause();
      cancelBnSpeech();
      isPlaying = false;
      updatePlayerUI();
      return;
    }

    cancelBnSpeech();
    if (speakBnAfter) unlockSpeech();

    // Resume if same ayah paused
    if (playingKey === key && playingAyahNum === ayahNum && !isPlaying && audio.src === getAudioUrl(ay.gn)) {
      audio.play().then(() => {
        isPlaying = true;
        updatePlayerUI();
      }).catch(() => showToast('ইন্টারনেট সংযোগ চেক করুন।'));
      return;
    }

    playingKey = key;
    playingAyahNum = ayahNum;
    audio.src = getAudioUrl(ay.gn);
    isPlaying = true;
    updatePlayerUI();

    if (key === activeKey) {
      const card = document.getElementById(`ayah-${key}-${ayahNum}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    audio.play().catch(() => {
      isPlaying = false;
      updatePlayerUI();
      showToast('অডিও লোড করতে ইন্টারনেট সংযোগ প্রয়োজন।');
    });
  };

  audio.addEventListener('ended', () => {
    if (!playingKey || !playingAyahNum) return;
    const surah = data[playingKey];
    const ay = surah.ayahs.find(x => x.n === playingAyahNum);
    const goNext = () => {
      if (!playingKey || !playingAyahNum || !isPlaying) return;
      if (autoNext && playingAyahNum < surah.ayahCount) {
        playAyah(playingKey, playingAyahNum + 1);
      } else {
        isPlaying = false;
        updatePlayerUI();
        if (playingAyahNum >= surah.ayahCount) {
          showToast(`${surah.nameBn} সম্পূর্ণ তিলাওয়াত শেষ হয়েছে। আলহামদুলিল্লাহ!`);
        }
      }
    };

    if (speakBnAfter && ay && ay.bn) {
      speakBanglaMeaning(ay.bn, playingAyahNum, () => {
        if (isPlaying) goNext();
      });
    } else {
      goNext();
    }
  });

  audio.addEventListener('error', () => {
    isPlaying = false;
    updatePlayerUI();
    showToast('অডিও প্লে করা যায়নি — ইন্টারনেট চেক করুন।');
  });

  if (playAllBtn) {
    playAllBtn.addEventListener('click', () => {
      if (playingKey === activeKey && isPlaying) {
        audio.pause();
        cancelBnSpeech();
        isPlaying = false;
        updatePlayerUI();
      } else {
        const startNum = playingKey === activeKey && playingAyahNum ? playingAyahNum : (bookmarks[activeKey] || 1);
        playAyah(activeKey, startNum);
      }
    });
  }

  if (bnVoiceBtn) {
    bnVoiceBtn.addEventListener('click', () => {
      speakBnAfter = !speakBnAfter;
      localStorage.setItem('hidayah_surah_bn_voice', String(speakBnAfter));
      bnVoiceBtn.classList.toggle('active', speakBnAfter);
      if (!speakBnAfter) cancelBnSpeech();
      showToast(speakBnAfter ? 'প্রতিটি আয়াতের পর বাংলা অর্থ শোনানো হবে।' : 'বাংলা অর্থ ভয়েস বন্ধ।');
    });
  }

  if (autoNextBtn) {
    autoNextBtn.addEventListener('click', () => {
      autoNext = !autoNext;
      localStorage.setItem('hidayah_surah_autonext', String(autoNext));
      autoNextBtn.classList.toggle('active', autoNext);
      showToast(autoNext ? 'অটো নেক্সট চালু আছে।' : 'অটো নেক্সট বন্ধ।');
    });
  }

  if (qariSelect) {
    qariSelect.addEventListener('change', () => {
      qari = qariSelect.value;
      localStorage.setItem('hidayah_surah_qari', qari);
      if (playingKey && playingAyahNum) {
        const wasPlaying = isPlaying;
        const ay = data[playingKey].ayahs.find(x => x.n === playingAyahNum);
        if (ay) {
          audio.src = getAudioUrl(ay.gn);
          if (wasPlaying) audio.play().catch(() => {});
        }
        updatePlayerUI();
      }
      showToast(`ক্বারী: ${QARI_NAMES[qari]}`);
    });
  }

  if (smpToggle) smpToggle.addEventListener('click', () => {
    if (!playingKey || !playingAyahNum) return;
    if (isPlaying) {
      audio.pause();
      cancelBnSpeech();
      isPlaying = false;
    } else {
      audio.play().catch(() => showToast('ইন্টারনেট সংযোগ চেক করুন।'));
      isPlaying = true;
    }
    updatePlayerUI();
  });
  if (smpPrev) smpPrev.addEventListener('click', () => {
    cancelBnSpeech();
    if (playingKey && playingAyahNum > 1) playAyah(playingKey, playingAyahNum - 1);
  });
  if (smpNext) smpNext.addEventListener('click', () => {
    cancelBnSpeech();
    if (playingKey && playingAyahNum < data[playingKey].ayahCount) playAyah(playingKey, playingAyahNum + 1);
  });
  if (smpClose) smpClose.addEventListener('click', () => {
    audio.pause();
    cancelBnSpeech();
    audio.src = '';
    playingKey = null;
    playingAyahNum = null;
    isPlaying = false;
    updatePlayerUI();
  });

  const applyFontSize = () => {
    container.style.setProperty('--surah-ar-size', `${arSize.toFixed(2)}rem`);
  };

  const stripBismillah = (text, ayahNum) => {
    if (ayahNum !== 1) return text;
    // Remove leading Bismillah variants from Uthmani Ayah 1
    return text.replace(/^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/u, '').trim() || text;
  };

  const renderSurah = () => {
    const surah = data[activeKey] || data.yasin;
    tabs.forEach(t => {
      const isAct = t.getAttribute('data-surah') === activeKey;
      t.classList.toggle('active', isAct);
      t.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    if (virtueEl) virtueEl.textContent = surah.virtue;
    if (sourceLink) {
      sourceLink.href = surah.sourceUrl;
      sourceLink.textContent = `মূল সূত্র: ${surah.nameEn} ↗`;
    }
    if (jumpInput) jumpInput.max = String(surah.ayahCount);

    toggleBnBtn.classList.toggle('active', showBn);
    toggleTrBtn.classList.toggle('active', showTr);

    const bm = bookmarks[activeKey];
    if (jumpBookmarkBtn) {
      if (bm) {
        jumpBookmarkBtn.classList.remove('hidden');
        jumpBookmarkBtn.textContent = `📌 শেষ পড়া: আয়াত ${toBengaliNumber(bm)}`;
      } else {
        jumpBookmarkBtn.classList.add('hidden');
      }
    }

    container.innerHTML = surah.ayahs.map(a => {
      const isBm = bm === a.n;
      const arClean = stripBismillah(a.ar, a.n);
      return `
        <article class="ayah-card ${isBm ? 'bookmarked' : ''}" id="ayah-${activeKey}-${a.n}">
          <div class="ayah-head">
            <span class="ayah-badge">${toBengaliNumber(a.n)}</span>
            <div class="ayah-actions">
              <button type="button" class="ayah-action-btn ${playingKey === activeKey && playingAyahNum === a.n && isPlaying ? 'playing' : ''}" data-play="${a.n}" title="আরবি তিলাওয়াত ও বাংলা অর্থ শুনুন">
                ${playingKey === activeKey && playingAyahNum === a.n && isPlaying ? '⏸ থামান' : '▶ শুনুন'}
              </button>
              <button type="button" class="ayah-action-btn" data-bnplay="${a.n}" title="শুধু বাংলা অর্থ শুনুন">🗣️ অর্থ</button>
              <button type="button" class="ayah-action-btn ${isBm ? 'active' : ''}" data-bm="${a.n}" title="বুকমার্ক করুন">
                ${isBm ? '📌 সেভড' : '📌 বুকমার্ক'}
              </button>
              <button type="button" class="ayah-action-btn" data-copy="${a.n}" title="আয়াত কপি করুন">📋 কপি</button>
            </div>
          </div>
          <p class="ayah-arabic">${arClean}</p>
          ${showTr ? `<p class="ayah-tr"><strong>উচ্চারণ:</strong> ${a.tr}</p>` : ''}
          ${showBn ? `<p class="ayah-bn"><strong>অর্থ:</strong> ${a.bn}</p>` : ''}
        </article>
      `;
    }).join('');

    applyFontSize();
    updatePlayerUI();

    container.querySelectorAll('[data-play]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.getAttribute('data-play'));
        playAyah(activeKey, n);
      });
    });

    container.querySelectorAll('[data-bnplay]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.getAttribute('data-bnplay'));
        const ay = surah.ayahs.find(x => x.n === n);
        if (!ay || !ay.bn) return;
        audio.pause();
        isPlaying = false;
        updatePlayerUI();
        speakBanglaMeaning(ay.bn, n, () => {});
      });
    });

    container.querySelectorAll('[data-bm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.getAttribute('data-bm'));
        bookmarks[activeKey] = n;
        localStorage.setItem('hidayah_surah_bookmarks', JSON.stringify(bookmarks));
        showToast(`${surah.nameBn} — আয়াত ${toBengaliNumber(n)} বুকমার্ক করা হয়েছে!`);
        renderSurah();
      });
    });

    container.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const n = Number(btn.getAttribute('data-copy'));
        const ay = surah.ayahs.find(x => x.n === n);
        if (!ay) return;
        const txt = `${stripBismillah(ay.ar, ay.n)}\n${ay.bn}\n— ${surah.nameBn}, আয়াত ${toBengaliNumber(n)}`;
        try {
          await navigator.clipboard.writeText(txt);
          showToast('আয়াত কপি করা হয়েছে!');
        } catch {
          showToast('কপি করা সম্ভব হয়নি।');
        }
      });
    });
  };

  const scrollToAyah = (num) => {
    const surah = data[activeKey] || data.yasin;
    const n = Math.max(1, Math.min(surah.ayahCount, Number(num) || 1));
    const el = document.getElementById(`ayah-${activeKey}-${n}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 1600);
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeKey = tab.getAttribute('data-surah');
      localStorage.setItem('hidayah_active_surah', activeKey);
      renderSurah();
    });
  });

  if (toggleBnBtn) toggleBnBtn.addEventListener('click', () => {
    showBn = !showBn;
    localStorage.setItem('hidayah_surah_bn', String(showBn));
    renderSurah();
  });

  if (toggleTrBtn) toggleTrBtn.addEventListener('click', () => {
    showTr = !showTr;
    localStorage.setItem('hidayah_surah_tr', String(showTr));
    renderSurah();
  });

  if (fontDecBtn) fontDecBtn.addEventListener('click', () => {
    arSize = Math.max(1.2, arSize - 0.15);
    localStorage.setItem('hidayah_surah_ar_size', String(arSize));
    applyFontSize();
  });

  if (fontIncBtn) fontIncBtn.addEventListener('click', () => {
    arSize = Math.min(2.6, arSize + 0.15);
    localStorage.setItem('hidayah_surah_ar_size', String(arSize));
    applyFontSize();
  });

  if (jumpBtn && jumpInput) {
    jumpBtn.addEventListener('click', () => scrollToAyah(jumpInput.value));
    jumpInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') scrollToAyah(jumpInput.value);
    });
  }

  if (jumpBookmarkBtn) {
    jumpBookmarkBtn.addEventListener('click', () => {
      if (bookmarks[activeKey]) scrollToAyah(bookmarks[activeKey]);
    });
  }

  renderSurah();
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast-message');
  if (!toast) return;
  toast.textContent = message;
  toast.style.display = 'block';

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.display = 'none';
  }, 3000);
}
