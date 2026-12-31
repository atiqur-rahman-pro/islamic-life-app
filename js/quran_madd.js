// Hand-crafted exact Madd-সহ বাংলা উচ্চারণ overrides for most-recited Surahs
// + shared Madd-aware converter for all 114 Surahs.
window.QURAN_MADD_OVERRIDES = {
  // সূরা আল-ফাতিহা (১) — exact user-verified version
  1: {
    1: 'বিসমিল্লা-হির রাহমা-নির রাহী-ম।',
    2: 'আলহামদু লিল্লা-হি রাব্বিল ‘আ-লামী-ন।',
    3: 'আর রাহমা-নির রাহী-ম।',
    4: 'মা-লিকি ইয়াওমিদ্দী-ন।',
    5: 'ইয়্যা-কা না‘বুদু ওয়া ইয়্যা-কা নাসতা‘ঈ-ন।',
    6: 'ইহদিনাস সিরা-ত্বাল মুসতাক্বী-ম।',
    7: 'সিরা-ত্বাল্লাযী-না আন‘আমতা ‘আলাইহিম গাইরিল মাগদ্বূ-বি ‘আলাইহিম ওয়ালাদ্ব দ্বা------ল্লী-ন। (আ-মী-ন।)'
  },
  // সূরা আল-আসর (১০৩)
  103: {
    1: 'ওয়াল-‘আসর।',
    2: 'ইন্নাল ইনসা-না লাফী- খুসর।',
    3: 'ইল্লাল্লাযী-না আ-মানূ- ওয়া ‘আমিলুস সা-লিহা-তি ওয়া তাওয়া-সাও বিল-হাক্বক্বি ওয়া তাওয়া-সাও বিস-সাবর।'
  },
  // সূরা আল-কাওসার (১০৮)
  108: {
    1: 'ইন্না---- আ‘ত্বাইনা-কাল কাওসার।',
    2: 'ফাসাল্লি লিরাব্বিকা ওয়ানহার।',
    3: 'ইন্না শা-নিআকা হুওয়াল আবতার।'
  },
  // সূরা আল-কাফিরুন (১০৯)
  109: {
    1: 'ক্বুল ইয়া---- আইয়্যুহাল কা-ফিরূ-ন।',
    2: 'লা---- আ‘বুদু মা- তা‘বুদূ-ন।',
    3: 'ওয়ালা---- আনতুম ‘আ-বিদূ-না মা---- আ‘বুদ।',
    4: 'ওয়ালা---- আনা ‘আ-বিদুম মা- ‘আবাত্তুম।',
    5: 'ওয়ালা---- আনতুম ‘আ-বিদূ-না মা---- আ‘বুদ।',
    6: 'লাকুম দী-নুকুম ওয়ালিয়া দী-ন।'
  },
  // সূরা আন-নাসর (১১০)
  110: {
    1: 'ইযা- জা----আ নাসরুল্লা-হি ওয়াল-ফাতহ।',
    2: 'ওয়া রাআইতান না-সা ইয়াদখুলূ-না ফী- দী-নিল্লা-হি আফওয়া-জা-।',
    3: 'ফাসাব্বিহ বিহামদি রাব্বিকা ওয়াসতাগফিরহ্। ইন্নাহূ- কা-না তাওয়া-বা-।'
  },
  // সূরা আল-ইখলাস (১১২)
  112: {
    1: 'ক্বুল হুওয়াল্লা-হু আহাদ।',
    2: 'আল্লা-হুস সামাদ।',
    3: 'লাম ইয়ালিদ ওয়ালাম ইঊ-লাদ।',
    4: 'ওয়ালাম ইয়াকুল্লাহূ- কুফুওয়ান আহাদ।'
  },
  // সূরা আল-ফালাক (১১৩)
  113: {
    1: 'ক্বুল আ‘ঊ-যু বিরাব্বিল ফালাক্ব।',
    2: 'মিন শাররি মা- খালাক্ব।',
    3: 'ওয়ামিন শাররি গা-সিক্বিন ইযা- ওয়াক্বাব।',
    4: 'ওয়ামিন শাররিন নাফফা-সা-তি ফিল-‘উক্বাদ।',
    5: 'ওয়ামিন শাররি হা-সিদিন ইযা- হাসাদ।'
  },
  // সূরা আন-নাস (১১৪)
  114: {
    1: 'ক্বুল আ‘ঊ-যু বিরাব্বিন না-স।',
    2: 'মালিকিন না-স।',
    3: 'ইলা-হিন না-স।',
    4: 'মিন শাররিল ওয়াসওয়া-সিল খান্না-স।',
    5: 'আল্লাযী- ইউওয়াসউইসু ফী- সুদূ-রিন না-স।',
    6: 'মিনাল জিন্নাতি ওয়ান্না-স।'
  }
};

// Shared Madd-aware English transliteration -> Bangla pronunciation converter
(function () {
  const EXACT = {
    'bismillahi': 'বিসমিল্লা-হি', 'bismillahir': 'বিসমিল্লা-হির',
    'ar-rahmani': 'আর রাহমা-নি', 'ar-rahmanir': 'আর রাহমা-নির',
    'ar-rahman': 'আর রাহমা-ন', 'ar-raheem': 'আর রাহী-ম', 'ar-raheemi': 'আর রাহী-মি',
    'alhamdu': 'আলহামদু', 'al-hamdu': 'আলহামদু', 'lillahi': 'লিল্লা-হি',
    'lillaahil': 'লিল্লা-হিল', 'lillaahi': 'লিল্লা-হি',
    'allah': 'আল্লা-হ', 'allahu': 'আল্লা-হু', 'allaha': 'আল্লা-হা', 'allahi': 'আল্লা-হি',
    'rabbil': 'রাব্বিল', 'rabbi': 'রাব্বি', 'rabbika': 'রাব্বিকা', 'rabbikuma': 'রাব্বিকুমা',
    'aalameen': '‘আ-লামী-ন', 'mustaqeem': 'মুসতাক্বী-ম', 'qul': 'ক্বুল',
    'huwa': 'হুওয়া', 'hiya': 'হিয়া', 'hum': 'হুম', 'wa': 'ওয়া', 'la': 'লা-', 'laa': 'লা-',
    'fee': 'ফী-', 'fi': 'ফি', 'min': 'মিন', 'ila': 'ইলা-', 'ilaa': 'ইলা-',
    'ala': '‘আলা-', 'alaa': '‘আলা-', 'inna': 'ইন্না', 'innaa': 'ইন্না----',
    'innaka': 'ইন্নাকা', 'innahu': 'ইন্নাহূ-', 'maa': 'মা-', 'ma': 'মা', 'man': 'মান',
    'allazee': 'আল্লাযী-', 'lazee': 'লাযী-', 'lazeee': 'লাযী----', 'lazeena': 'লাযী-না',
    'alladhina': 'আল্লাযী-না', 'alladhee': 'আল্লাযী-', 'yaa-seeen': 'ইয়া-সীন',
    'ya-seen': 'ইয়া-সীন', 'yaseen': 'ইয়া-সী-ন', 'qadeer': 'ক্বাদী-র',
    'azeez': '‘আযী-য', 'ghafoor': 'গাফূ-র', 'hakeem': 'হাকী-ম', 'raheem': 'রাহী-ম',
    'rahmaan': 'রাহমা-ন', 'rahman': 'রাহমা-ন', 'quran': 'কুরআ-ন',
    'tabaarakal': 'তাবা-রাকাল', 'biyadihil': 'বিইয়াদিহিল', 'mulku': 'মুলকু'
  };
  const CONS = {
    kh: 'খ', gh: 'গ', sh: 'শ', th: 'থ', dh: 'য', ch: 'চ', ph: 'ফ',
    b: 'ব', d: 'দ', f: 'ফ', g: 'গ', h: 'হ', j: 'জ', k: 'ক', l: 'ল', m: 'ম', n: 'ন',
    p: 'প', q: 'ক্ব', r: 'র', s: 'স', t: 'ত', v: 'ভ', w: 'ও', x: 'ক্স', y: 'ইয়', z: 'য'
  };
  const V_MATRA = { aa: 'া-', ee: 'ী-', ii: 'ী-', oo: 'ূ-', uu: 'ূ-', ai: 'াই', ay: 'াই', au: 'াউ', aw: 'াও', a: 'া', e: 'ে', i: 'ি', o: 'ো', u: 'ু' };
  const V_INDEP = { aa: 'আ-', ee: 'ঈ-', ii: 'ঈ-', oo: 'ঊ-', uu: 'ঊ-', ai: 'আই', ay: 'আই', au: 'আউ', aw: 'আও', a: 'আ', e: 'এ', i: 'ই', o: 'ও', u: 'উ' };

  function tokToBn(tok) {
    const m = tok.match(/^([^a-zA-Z'\-‘’`]*)([a-zA-Z'\-‘’`]+)([^a-zA-Z'\-‘’`]*)$/);
    if (!m) return tok;
    const [, pre, raw, post] = m;
    let wl = raw.toLowerCase().replace(/[’`]/g, "'");
    if (EXACT[wl]) return pre + EXACT[wl] + post;
    if (wl.includes('-')) return pre + wl.split('-').map(tokToBn).join('-') + post;

    // Detect long Madd (3+ repeated vowels -> ----)
    wl = wl.replace(/aaa+/g, 'AAA').replace(/eee+/g, 'EEE').replace(/ooo+/g, 'OOO').replace(/iii+/g, 'EEE').replace(/uuu+/g, 'OOO');
    wl = wl.replace(/'/g, '‘').replace(/wal/g, 'waal');
    if (wl.startsWith('wa') && !wl.startsWith('waa') && !wl.startsWith('wA')) wl = 'waa' + wl.slice(2);

    let out = '', i = 0, prevC = false;
    while (i < wl.length) {
      const ch = wl[i];
      if (ch === '‘') { out += '‘'; prevC = false; i += 1; continue; }
      if (ch === 'A') { out += prevC ? 'া----' : 'আ----'; prevC = false; i += 1; continue; }
      if (ch === 'E') { out += prevC ? 'ী----' : 'ঈ----'; prevC = false; i += 1; continue; }
      if (ch === 'O') { out += prevC ? 'ূ----' : 'ঊ----'; prevC = false; i += 1; continue; }
      const dig = wl.slice(i, i + 2);
      if (dig === 'kh' || dig === 'gh' || dig === 'sh' || dig === 'th' || dig === 'dh' || dig === 'ch' || dig === 'ph') {
        if (prevC) out += '্';
        out += CONS[dig]; prevC = true; i += 2; continue;
      }
      if (dig === 'aa' || dig === 'ee' || dig === 'ii' || dig === 'oo' || dig === 'uu' || dig === 'ai' || dig === 'ay' || dig === 'au' || dig === 'aw') {
        out += prevC ? V_MATRA[dig] : V_INDEP[dig]; prevC = false; i += 2; continue;
      }
      if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        if (prevC) { if (ch !== 'a') out += V_MATRA[ch]; }
        else out += V_INDEP[ch];
        prevC = false; i += 1; continue;
      }
      if (CONS[ch]) {
        if (prevC && ch === wl[i - 1]) out += '্';
        out += CONS[ch]; prevC = true; i += 1; continue;
      }
      out += ch; prevC = false; i += 1;
    }
    return pre + out.replace(/ইয়ইয়/g, 'ইয়্য').replace(/ক্বুর/g, 'কুর').replace(/ইয়ু/g, 'ইউ').replace(/ওা/g, 'ওয়া') + post;
  }

  window.toBanglaMadd = function toBanglaMadd(enTr) {
    return String(enTr || '').split(/\s+/).map(tokToBn).join(' ');
  };
})();
