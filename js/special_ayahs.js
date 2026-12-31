// গুরুত্বপূর্ণ আয়াত: সূরা আল-বাকারা (২৮৫–২৮৬), সূরা আল-হাশর (২২–২৪) ও আয়াতুল কুরসি (২৫৫)
window.setupSpecialAyahsSection = function setupSpecialAyahsSection() {
  const host = document.getElementById('special-ayahs-content');
  if (!host) return;

  let activeTab = localStorage.getItem('hidayah_special_tab') || 'baqarah';
  if (!['baqarah', 'hashr', 'kursi'].includes(activeTab)) activeTab = 'baqarah';
  let qari = localStorage.getItem('hidayah_special_qari') || 'ar.alafasy';

  const QARI_NAMES = {
    'ar.alafasy': 'মিশারী আল-আফাসী',
    'ar.husary': 'মাহমুদ আল-হুসারী',
    'ar.abdulbasitmurattal': 'আব্দুল বাসিত'
  };
  const TAB_QUEUES = {
    baqarah: [292, 293],
    hashr: [5148, 5149, 5150],
    kursi: [262]
  };
  const audio = new Audio();
  audio.preload = 'auto';
  let playingGn = null;
  let isPlaying = false;
  let queueMode = false;

  const getUrl = (gn) => `https://cdn.islamic.network/quran/audio/128/${qari}/${gn}.mp3`;
  const playBtnHTML = (gn, label) => `<button type="button" class="ayah-action-btn sp-play-btn" data-sp-gn="${gn}" style="margin-bottom:0.4rem;">▶ ${label}</button>`;

  const baqarahHTML = `
    <div class="qaza-intro-card">
      <div class="qaza-badge">১. সূরা আল-বাকারা — শেষ দুই আয়াত (২৮৫–২৮৬)</div>
      <h2 class="qaza-hero-title">আমানার রাসূলু ও ক্ষমা প্রার্থনার দোয়া</h2>
      <p>আরবি, মাদ্দসহ বাংলা উচ্চারণ, বাংলা অর্থ ও সহিহ হাদিসে বর্ণিত ফজিলত।</p>
    </div>

    <article class="qaza-card">
      <h3>সূরা পরিচিতি</h3>
      <div class="qaza-table-wrap"><table class="qaza-table">
        <thead><tr><th>বিষয়</th><th>বিবরণ</th></tr></thead>
        <tbody>
          <tr><td>আরবি নাম</td><td>سُورَةُ الْبَقَرَةِ</td></tr>
          <tr><td>বাংলা অর্থ</td><td>গাভী</td></tr>
          <tr><td>সূরা নম্বর</td><td>২</td></tr>
          <tr><td>মোট আয়াত</td><td>২৮৬</td></tr>
          <tr><td>নাজিলের স্থান</td><td>মদিনা</td></tr>
          <tr><td>নাজিলের সময়</td><td>১ম হিজরি (৬২২–৬২৩ খ্রিষ্টাব্দ) থেকে পর্যায়ক্রমে</td></tr>
          <tr><td>সূরার ধরন</td><td>মাদানি</td></tr>
          <tr><td>বিশেষত্ব</td><td>পবিত্র কুরআনের দীর্ঘতম সূরা</td></tr>
        </tbody>
      </table></div>
      <h4 class="qaza-sub">নাজিলের প্রেক্ষাপট</h4>
      <p>রাসুলুল্লাহ ﷺ মক্কা থেকে মদিনায় হিজরত করার পর এই সূরা নাজিল হওয়া শুরু হয়। মুসলমানদের ঈমান, ইবাদত, পারিবারিক জীবন, অর্থনীতি, সামাজিক ব্যবস্থা ও জীবন পরিচালনার বিধিবিধান এই সূরায় বর্ণিত হয়েছে। পুরো সূরাটি কয়েক বছর ধরে পর্যায়ক্রমে নাজিল হয়েছে।</p>
      <p class="qaza-ref">📖 <a href="https://quran.com/al-baqarah/info" target="_blank" rel="noopener noreferrer">Quran.com — Al-Baqarah Info</a></p>
    </article>

    <article class="qaza-card">
      <h3>আরবি (আয়াত ২৮৫–২৮৬)</h3>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <span style="font-size:0.84rem;color:var(--accent-emerald);font-weight:700;">আয়াত ২৮৫</span>
        ${playBtnHTML(292, 'শুনুন (২৮৫)')}
      </div>
      <p class="qaza-arabic">ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِۦ ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ ﴿٢٨٥﴾</p>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
        <span style="font-size:0.84rem;color:var(--accent-emerald);font-weight:700;">আয়াত ২৮৬</span>
        ${playBtnHTML(293, 'শুনুন (২৮৬)')}
      </div>
      <p class="qaza-arabic">لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا ٱكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَآ إِن نَّسِينَآ أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَآ إِصْرًا كَمَا حَمَلْتَهُۥ عَلَى ٱلَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِۦ ۖ وَٱعْفُ عَنَّا وَٱغْفِرْ لَنَا وَٱرْحَمْنَآ ۚ أَنتَ مَوْلَىٰنَا فَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَـٰفِرِينَ ﴿٢٨٦﴾</p>
    </article>

    <article class="qaza-card">
      <h3>আয়াত ২৮৫ — বাংলা উচ্চারণ ও অর্থ</h3>
      <h4 class="qaza-sub">বাংলা উচ্চারণ</h4>
      <p class="qaza-mean" style="line-height:1.9;">
        আ-মানার রাসূলু বিমা----উনযিলা ইলাইহি মির্ রাব্বিহী ওয়াল মু’মিনূন।<br/>
        কুল্লুন আ-মানা বিল্লা-হি ওয়া মালা----ইকাতিহী ওয়া কুতুবিহী ওয়া রুসুলিহী লা-নুফাররিকু বাইনা আহাদিম্ মির্ রুসুলিহ্।<br/>
        ওয়া ক্বা-লূ সামি‘না- ওয়া আত্বা‘না-। গুফরা-নাকা রাব্বানা- ওয়া ইলাইকাল মাসীর।
      </p>
      <h4 class="qaza-sub">বাংলা অর্থ</h4>
      <p>রাসুল তাঁর প্রতিপালকের পক্ষ থেকে তাঁর প্রতি যা নাজিল করা হয়েছে, তাতে বিশ্বাস স্থাপন করেছেন এবং মুমিনরাও বিশ্বাস স্থাপন করেছে।</p>
      <p>তারা প্রত্যেকেই আল্লাহর প্রতি, তাঁর ফেরেশতাদের প্রতি, তাঁর কিতাবসমূহের প্রতি এবং তাঁর রাসুলদের প্রতি বিশ্বাস স্থাপন করেছে। তারা বলে, আমরা তাঁর রাসুলদের মধ্যে কোনো পার্থক্য করি না।</p>
      <p>তারা আরও বলে, আমরা শুনলাম এবং আনুগত্য করলাম। হে আমাদের প্রতিপালক! আমরা আপনার কাছে ক্ষমা প্রার্থনা করছি এবং আপনার কাছেই আমাদের ফিরে যেতে হবে।</p>
    </article>

    <article class="qaza-card">
      <h3>আয়াত ২৮৬ — বাংলা উচ্চারণ ও অর্থ</h3>
      <h4 class="qaza-sub">বাংলা উচ্চারণ</h4>
      <p class="qaza-mean" style="line-height:1.9;">
        লা- ইউকাল্লিফুল্লা-হু নাফসান ইল্লা- উস‘আহা-।<br/>
        লাহা- মা- কাসাবাত ওয়াআলাইহা- মাকতাসাবাত।<br/>
        রাব্বানা- লা- তুআ-খিযনা----ইন্নাসী-না----আও আখত্বা’না-।<br/>
        রাব্বানা- ওয়ালা- তাহমিল ‘আলাইনা----ইসরান কামা- হামালতাহূ ‘আলাল্লাযী-না মিন ক্বাবলিনা-।<br/>
        রাব্বানা- ওয়ালা- তুহাম্মিলনা- মা- লা- ত্বা-ক্বাতা লানা- বিহ্।<br/>
        ওয়া‘ফু ‘আন্না- ওয়াগফির লানা- ওয়ারহামনা-।<br/>
        আনতা মাওলা-না- ফানসুরনা- ‘আলাল ক্বাওমিল কা-ফিরী-ন।
      </p>
      <h4 class="qaza-sub">বাংলা অর্থ</h4>
      <p>আল্লাহ কোনো ব্যক্তির ওপর তার সাধ্যের অতিরিক্ত দায়িত্ব অর্পণ করেন না। সে যে ভালো কাজ করে, তার সুফল সে নিজেই পাবে এবং যে মন্দ কাজ করে, তার পরিণামও তাকেই ভোগ করতে হবে।</p>
      <p>হে আমাদের প্রতিপালক! আমরা যদি ভুলে যাই অথবা ভুল করি, তবে আমাদের অপরাধী হিসেবে ধরবেন না।</p>
      <p>হে আমাদের প্রতিপালক! আমাদের ওপর এমন কঠিন বোঝা চাপিয়ে দেবেন না, যেমন বোঝা আমাদের পূর্ববর্তীদের ওপর চাপিয়ে দিয়েছিলেন।</p>
      <p>হে আমাদের প্রতিপালক! আমাদের ওপর এমন দায়িত্ব অর্পণ করবেন না, যা বহন করার শক্তি আমাদের নেই।</p>
      <p>আমাদের অপরাধ মার্জনা করুন, আমাদের ক্ষমা করুন এবং আমাদের প্রতি দয়া করুন। আপনিই আমাদের অভিভাবক। সুতরাং কাফির সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করুন।</p>
    </article>

    <article class="qaza-card">
      <h3>সূরা বাকারার শেষ দুই আয়াতের ফজিলত</h3>
      <h4 class="qaza-sub">১. রাতে পাঠ করলে যথেষ্ট হয়ে যায়</h4>
      <p>রাসুলুল্লাহ ﷺ বলেছেন, যে ব্যক্তি রাতে সূরা বাকারার শেষ দুই আয়াত পাঠ করবে, তার জন্য এই দুই আয়াতই যথেষ্ট হবে।</p>
      <p class="qaza-ref">📖 রেফারেন্স — <a href="https://sunnah.com/bukhari/66/31" target="_blank" rel="noopener noreferrer">সহিহ বুখারি, হাদিস ৫০০৯</a></p>

      <h4 class="qaza-sub">২. আল্লাহর পক্ষ থেকে বিশেষ দুটি নূরের একটি</h4>
      <p>একজন ফেরেশতা রাসুলুল্লাহ ﷺ-কে দুটি বিশেষ নূরের সুসংবাদ দিয়েছিলেন, যা তাঁর পূর্বে অন্য কোনো নবীকে দেওয়া হয়নি—</p>
      <ul class="qaza-list">
        <li>সূরা আল-ফাতিহা।</li>
        <li>সূরা আল-বাকারার শেষ আয়াতসমূহ।</li>
      </ul>
      <p class="qaza-ref">📖 রেফারেন্স — <a href="https://sunnah.com/muslim:806" target="_blank" rel="noopener noreferrer">সহিহ মুসলিম, হাদিস ৮০৬</a></p>

      <h4 class="qaza-sub">৩. ক্ষমা ও রহমত প্রার্থনার অন্যতম সুন্দর দোয়া</h4>
      <p>শেষ আয়াতে আল্লাহর কাছে বিশেষভাবে প্রার্থনা করা হয়েছে—</p>
      <ul class="qaza-list">
        <li>ভুলত্রুটির জন্য ক্ষমা।</li>
        <li>কঠিন বোঝা থেকে মুক্তি।</li>
        <li>অসহনীয় দায়িত্ব থেকে পরিত্রাণ।</li>
        <li>পাপ মার্জনা।</li>
        <li>আল্লাহর রহমত।</li>
        <li>আল্লাহর সাহায্য।</li>
      </ul>
      <p class="qaza-note">পাঠ করার সময় — প্রতিদিন রাতে, বিশেষ করে ঘুমানোর আগে পড়ার অভ্যাস করতে পারেন।</p>
    </article>
  `;

  const hashrHTML = `
    <div class="qaza-intro-card">
      <div class="qaza-badge">২. সূরা আল-হাশর — শেষ তিন আয়াত (২২–২৪)</div>
      <h2 class="qaza-hero-title">আল্লাহর সুন্দর নাম ও গুণাবলির বর্ণনা</h2>
      <p>আরবি, মাদ্দসহ বাংলা উচ্চারণ, বাংলা অর্থ, আল্লাহর ১৪টি নাম ও হাদিসের নির্ভরযোগ্য তথ্য।</p>
    </div>

    <article class="qaza-card">
      <h3>সূরা পরিচিতি</h3>
      <div class="qaza-table-wrap"><table class="qaza-table">
        <thead><tr><th>বিষয়</th><th>বিবরণ</th></tr></thead>
        <tbody>
          <tr><td>আরবি নাম</td><td>سُورَةُ الْحَشْرِ</td></tr>
          <tr><td>বাংলা অর্থ</td><td>সমাবেশ বা একত্রকরণ</td></tr>
          <tr><td>সূরা নম্বর</td><td>৫৯</td></tr>
          <tr><td>মোট আয়াত</td><td>২৪</td></tr>
          <tr><td>নাজিলের স্থান</td><td>মদিনা</td></tr>
          <tr><td>নাজিলের সময়</td><td>প্রসিদ্ধ মতে ৪র্থ হিজরি (৬২৫ খ্রিষ্টাব্দের দিকে)</td></tr>
          <tr><td>সূরার ধরন</td><td>মাদানি</td></tr>
          <tr><td>বিশেষত্ব</td><td>শেষ তিন আয়াতে আল্লাহর বহু সুন্দর নাম ও গুণাবলির বর্ণনা</td></tr>
        </tbody>
      </table></div>
      <h4 class="qaza-sub">নাজিলের প্রেক্ষাপট</h4>
      <p>মদিনার নিকটবর্তী বনু নাদির গোত্রের নির্বাসনের ঘটনার পর এই সূরা নাজিল হয়। এতে আল্লাহর ক্ষমতা, মুনাফিকদের আচরণ, মুমিনদের দায়িত্ব, আত্মসমালোচনা এবং আল্লাহর মহান গুণাবলি বর্ণিত হয়েছে।</p>
      <p class="qaza-ref">📖 <a href="https://quran.com/al-hashr/info" target="_blank" rel="noopener noreferrer">Quran.com — Al-Hashr Info</a></p>
    </article>

    <article class="qaza-card">
      <h3>আরবি (আয়াত ২২–২৪)</h3>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <span style="font-size:0.84rem;color:var(--accent-emerald);font-weight:700;">আয়াত ২২</span>
        ${playBtnHTML(5148, 'শুনুন (২২)')}
      </div>
      <p class="qaza-arabic">هُوَ ٱللَّهُ ٱلَّذِى لَآ إِلَـٰهَ إِلَّا هُوَ ۖ عَـٰلِمُ ٱلْغَيْبِ وَٱلشَّهَـٰدَةِ ۖ هُوَ ٱلرَّحْمَـٰنُ ٱلرَّحِيمُ ﴿٢٢﴾</p>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
        <span style="font-size:0.84rem;color:var(--accent-emerald);font-weight:700;">আয়াত ২৩</span>
        ${playBtnHTML(5149, 'শুনুন (২৩)')}
      </div>
      <p class="qaza-arabic">هُوَ ٱللَّهُ ٱلَّذِى لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ ۚ سُبْحَـٰنَ ٱللَّهِ عَمَّا يُشْرِكُونَ ﴿٢٣﴾</p>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
        <span style="font-size:0.84rem;color:var(--accent-emerald);font-weight:700;">আয়াত ২৪</span>
        ${playBtnHTML(5150, 'শুনুন (২৪)')}
      </div>
      <p class="qaza-arabic">هُوَ ٱللَّهُ ٱلْخَـٰلِقُ ٱلْبَارِئُ ٱلْمُصَوِّرُ ۖ لَهُ ٱلْأَسْمَآءُ ٱلْحُسْنَىٰ ۚ يُسَبِّحُ لَهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ ۖ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ ﴿٢٤﴾</p>
    </article>

    <article class="qaza-card">
      <h3>আয়াত ২২ — বাংলা উচ্চারণ ও অর্থ</h3>
      <h4 class="qaza-sub">বাংলা উচ্চারণ</h4>
      <p class="qaza-mean" style="line-height:1.9;">
        হুওয়াল্লা-হুল্লাযী- লা----ইলা-হা ইল্লা- হুওয়া ‘আ-লিমুল গাইবি ওয়াশ শাহা-দাহ্।<br/>
        হুওয়ার রাহমা-নুর রাহী-ম।
      </p>
      <h4 class="qaza-sub">বাংলা অর্থ</h4>
      <p>তিনিই আল্লাহ, যিনি ছাড়া কোনো সত্য উপাস্য নেই। তিনি অদৃশ্য ও দৃশ্যমান সবকিছুর জ্ঞান রাখেন। তিনি পরম করুণাময়, অসীম দয়ালু।</p>
    </article>

    <article class="qaza-card">
      <h3>আয়াত ২৩ — বাংলা উচ্চারণ ও অর্থ</h3>
      <h4 class="qaza-sub">বাংলা উচ্চারণ</h4>
      <p class="qaza-mean" style="line-height:1.9;">
        হুওয়াল্লা-হুল্লাযী- লা----ইলা-হা ইল্লা- হুওয়াল মালিকুল ক্বুদ্দূ-সুস সালা-মুল মু’মিনুল মুহাইমিনুল ‘আযী-যুল জাব্বা-রুল মুতাকাব্বির।<br/>
        সুবহা-নাল্লা-হি ‘আম্মা- ইউশরিকূ-ন।
      </p>
      <h4 class="qaza-sub">বাংলা অর্থ</h4>
      <p>তিনিই আল্লাহ, যিনি ছাড়া কোনো সত্য উপাস্য নেই। তিনি সর্বময় অধিপতি, মহাপবিত্র, শান্তির উৎস, নিরাপত্তাদানকারী, রক্ষণাবেক্ষণকারী, পরাক্রমশালী, মহাপ্রতাপশালী ও মহিমান্বিত। তারা যাদের তাঁর শরিক করে, আল্লাহ সেসব থেকে পবিত্র ও মহান।</p>
    </article>

    <article class="qaza-card">
      <h3>আয়াত ২৪ — বাংলা উচ্চারণ ও অর্থ</h3>
      <h4 class="qaza-sub">বাংলা উচ্চারণ</h4>
      <p class="qaza-mean" style="line-height:1.9;">
        হুওয়াল্লা-হুল খা-লিক্বুল বা-রি’উল মুসাওয়ির।<br/>
        লাহুল আসমা----উল হুসনা-।<br/>
        ইউসাব্বিহু লাহূ- মা- ফিস সামা-ওয়া-তি ওয়াল আরদ্ব।<br/>
        ওয়াহুওয়াল ‘আযী-যুল হাকী-ম।
      </p>
      <h4 class="qaza-sub">বাংলা অর্থ</h4>
      <p>তিনিই আল্লাহ, সৃষ্টিকর্তা, উদ্ভাবনকারী ও আকৃতিদানকারী। সমস্ত সুন্দর নাম তাঁরই। আকাশমণ্ডলী ও পৃথিবীতে যা কিছু আছে, সবই তাঁর পবিত্রতা ও মহিমা ঘোষণা করে। তিনি পরাক্রমশালী, প্রজ্ঞাময়।</p>
    </article>

    <article class="qaza-card">
      <h3>সূরা হাশরের শেষ তিন আয়াতের ফজিলত</h3>
      <h4 class="qaza-sub">১. আল্লাহর সুন্দর নাম ও গুণাবলি স্মরণ</h4>
      <p>এই তিন আয়াতে আল্লাহর অনেক সুন্দর নাম একসঙ্গে উল্লেখ করা হয়েছে।</p>
      <div class="qaza-table-wrap"><table class="qaza-table">
        <thead><tr><th>আল্লাহর নাম</th><th>বাংলা অর্থ</th></tr></thead>
        <tbody>
          <tr><td>আর-রাহমান</td><td>পরম করুণাময়</td></tr>
          <tr><td>আর-রাহীম</td><td>অসীম দয়ালু</td></tr>
          <tr><td>আল-মালিক</td><td>সর্বময় অধিপতি</td></tr>
          <tr><td>আল-কুদ্দূস</td><td>মহাপবিত্র</td></tr>
          <tr><td>আস-সালাম</td><td>শান্তি ও নিরাপত্তার উৎস</td></tr>
          <tr><td>আল-মু’মিন</td><td>নিরাপত্তাদানকারী</td></tr>
          <tr><td>আল-মুহাইমিন</td><td>সর্বদা তত্ত্বাবধানকারী</td></tr>
          <tr><td>আল-আযীয</td><td>পরাক্রমশালী</td></tr>
          <tr><td>আল-জাব্বার</td><td>মহাপ্রতাপশালী</td></tr>
          <tr><td>আল-মুতাকাব্বির</td><td>মহিমান্বিত</td></tr>
          <tr><td>আল-খালিক</td><td>সৃষ্টিকর্তা</td></tr>
          <tr><td>আল-বারি’</td><td>অস্তিত্বদানকারী</td></tr>
          <tr><td>আল-মুসাওয়ির</td><td>আকৃতিদানকারী</td></tr>
          <tr><td>আল-হাকীম</td><td>প্রজ্ঞাময়</td></tr>
        </tbody>
      </table></div>

      <h4 class="qaza-sub">২. কুরআন তিলাওয়াতের সওয়াব</h4>
      <p>কুরআনের প্রতিটি হরফ পাঠের জন্য একটি নেকি এবং প্রতিটি নেকির দশ গুণ প্রতিদান পাওয়ার কথা হাদিসে এসেছে।</p>
      <p class="qaza-ref">📖 রেফারেন্স — <a href="https://sunnah.com/tirmidhi/45/36" target="_blank" rel="noopener noreferrer">জামে তিরমিজি, হাদিস ২৯১০</a></p>

      <h4 class="qaza-sub">৩. সত্তর হাজার ফেরেশতার দোয়া সম্পর্কিত বর্ণনা</h4>
      <p>একটি বহুল প্রচলিত বর্ণনায় এসেছে, সকালে ও সন্ধ্যায় তিনবার নিচের দোয়াটি পড়ে সূরা হাশরের শেষ তিন আয়াত পাঠ করতে হয়।</p>
      <p class="qaza-arabic">أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ</p>
      <p class="qaza-mean"><strong>বাংলা উচ্চারণ:</strong> আ‘ঊ-যু বিল্লা-হিস সামী-‘ইল ‘আলী-মি মিনাশ শাইত্বা-নির রাজী-ম।</p>
      <p><strong>বাংলা অর্থ:</strong> আমি বিতাড়িত শয়তান থেকে সর্বশ্রোতা, সর্বজ্ঞ আল্লাহর আশ্রয় প্রার্থনা করছি।</p>
      <ul class="qaza-list">
        <li>সকালে পড়লে সন্ধ্যা পর্যন্ত ৭০ হাজার ফেরেশতা তার জন্য দোয়া করেন।</li>
        <li>সন্ধ্যায় পড়লে সকাল পর্যন্ত একই মর্যাদা পাওয়া যায়।</li>
        <li>ওই সময়ে মৃত্যুবরণ করলে শহীদের মর্যাদা পাওয়া যায়।</li>
      </ul>
      <p class="qaza-ref">📖 রেফারেন্স — <a href="https://sunnah.com/tirmidhi:2922" target="_blank" rel="noopener noreferrer">জামে তিরমিজি, হাদিস ২৯২২</a></p>
      <div class="qaza-warning" style="margin-top:0.65rem;">⚠️ <strong>গুরুত্বপূর্ণ:</strong> দারুসসালামের হাদিস মূল্যায়ন অনুযায়ী এই বর্ণনাটি দুর্বল (যঈফ)। তাই এই নির্দিষ্ট পুরস্কারগুলো নিশ্চিতভাবে পাওয়া যাবে বলে বিশ্বাস করার মতো শক্ত প্রমাণ নেই। তবে সকাল-সন্ধ্যায় কুরআন তিলাওয়াত ও আল্লাহর গুণাবলি স্মরণের উদ্দেশ্যে আয়াতগুলো পড়তে পারেন।</div>
    </article>

    <article class="qaza-card">
      <h3>প্রতিদিনের আমলের সহজ রুটিন</h3>
      <div class="qaza-table-wrap"><table class="qaza-table">
        <thead><tr><th>সময়</th><th>আমল</th></tr></thead>
        <tbody>
          <tr><td>ফজরের পর</td><td>সূরা হাশরের শেষ তিন আয়াত</td></tr>
          <tr><td>মাগরিবের পর</td><td>সূরা হাশরের শেষ তিন আয়াত</td></tr>
          <tr><td>রাতে ঘুমানোর আগে</td><td>সূরা বাকারার শেষ দুই আয়াত</td></tr>
        </tbody>
      </table></div>
    </article>
  `;

  const kursiHTML = `
    <div class="qaza-intro-card">
      <div class="qaza-badge">সূরা আল-বাকারা — আয়াত ২৫৫</div>
      <h2 class="qaza-hero-title">আয়াতুল কুরসি</h2>
      <p>আরবি, মাদ্দসহ বাংলা উচ্চারণ ও বাংলা অর্থ।</p>
    </div>

    <article class="qaza-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
        <h3 style="margin:0;">আরবি</h3>
        ${playBtnHTML(262, 'আয়াতুল কুরসি শুনুন')}
      </div>
      <p class="qaza-arabic">ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ ﴿٢٥٥﴾</p>
    </article>

    <article class="qaza-card">
      <h3>বাংলা উচ্চারণ</h3>
      <p class="qaza-mean" style="line-height:2;">
        আল্লা-হু লা----ইলা-হা ইল্লা- হুওয়াল হাইয়্যুল ক্বাইয়্যূ-ম।<br/>
        লা- তা’খুযুহূ- সিনাতুওঁ ওয়ালা- নাওম।<br/>
        লাহূ- মা- ফিস সামা-ওয়া-তি ওয়ামা- ফিল আরদ্ব।<br/>
        মান যাল্লাযী- ইয়াশফা‘উ ‘ইনদাহূ----ইল্লা- বিইযনিহ্।<br/>
        ইয়া‘লামু মা- বাইনা আইদী-হিম ওয়ামা- খালফাহুম।<br/>
        ওয়ালা- ইউহী-ত্বূ-না বিশাই’ইম্ মিন ‘ইলমিহী----ইল্লা- বিমা- শা----’।<br/>
        ওয়াসি‘আ কুরসিয়্যুহুস সামা-ওয়া-তি ওয়াল আরদ্ব।<br/>
        ওয়ালা- ইয়া’ঊ-দুহূ- হিফযুহুমা-।<br/>
        ওয়াহুওয়াল ‘আলিয়্যুল ‘আযী-ম।
      </p>
    </article>

    <article class="qaza-card">
      <h3>বাংলা অর্থ</h3>
      <p>আল্লাহ, তিনি ছাড়া কোনো সত্য উপাস্য নেই। তিনি চিরঞ্জীব, সমগ্র সৃষ্টির ধারক ও রক্ষণাবেক্ষণকারী।</p>
      <p>তাঁকে তন্দ্রা কিংবা নিদ্রা স্পর্শ করে না।</p>
      <p>আকাশমণ্ডলী ও পৃথিবীতে যা কিছু আছে, সবই তাঁর।</p>
      <p>কে আছে এমন, যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করতে পারে?</p>
      <p>তাদের সামনে ও পেছনে যা কিছু আছে, তিনি সবই জানেন।</p>
      <p>আর তিনি যা ইচ্ছা করেন, তা ছাড়া তাঁর জ্ঞানের কোনো কিছুই তারা আয়ত্ত করতে পারে না।</p>
      <p>তাঁর কুরসি সমগ্র আকাশমণ্ডলী ও পৃথিবী পরিবেষ্টন করে আছে।</p>
      <p>আর এগুলোর রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না।</p>
      <p>তিনি সর্বোচ্চ, সুমহান।</p>
    </article>
  `;

  function updatePlayUI() {
    const playAll = document.getElementById('sp-play-all');
    if (playAll) {
      const q = TAB_QUEUES[activeTab] || [];
      playAll.textContent = isPlaying && q.includes(playingGn) ? '⏸ তিলাওয়াত থামান' : '▶ সব আয়াত একসঙ্গে শুনুন';
    }
    host.querySelectorAll('.sp-play-btn').forEach(btn => {
      const gn = Number(btn.getAttribute('data-sp-gn'));
      const active = isPlaying && playingGn === gn;
      btn.classList.toggle('playing', active);
      if (active) {
        if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
        btn.textContent = '⏸ থামান';
      } else if (btn.dataset.origLabel) {
        btn.textContent = btn.dataset.origLabel;
      }
    });
  }

  function playGn(gn, fromQueue = false) {
    if (!fromQueue && playingGn === gn && isPlaying) {
      audio.pause();
      isPlaying = false;
      updatePlayUI();
      return;
    }
    queueMode = fromQueue;
    playingGn = gn;
    audio.src = getUrl(gn);
    isPlaying = true;
    updatePlayUI();
    audio.play().catch(() => {
      isPlaying = false;
      updatePlayUI();
      if (typeof showToast === 'function') showToast('অডিও শুনতে ইন্টারনেট সংযোগ প্রয়োজন।');
    });
  }

  audio.addEventListener('ended', () => {
    if (queueMode) {
      const q = TAB_QUEUES[activeTab] || [];
      const idx = q.indexOf(playingGn);
      if (idx >= 0 && idx + 1 < q.length) {
        playGn(q[idx + 1], true);
        return;
      }
    }
    isPlaying = false;
    queueMode = false;
    updatePlayUI();
  });

  audio.addEventListener('error', () => {
    isPlaying = false;
    updatePlayUI();
    if (typeof showToast === 'function') showToast('অডিও লোড করা যায়নি — ইন্টারনেট চেক করুন।');
  });

  function render() {
    host.innerHTML = `
      <div class="surah-switcher" role="tablist" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));margin-bottom:0.85rem;">
        <button type="button" class="surah-tab-btn ${activeTab === 'baqarah' ? 'active' : ''}" data-spatab="baqarah">
          <span class="st-ar">البقرة</span>
          <span class="st-bn">সূরা আল-বাকারা</span>
          <small>শেষ ২ আয়াত (২৮৫–২৮৬)</small>
        </button>
        <button type="button" class="surah-tab-btn ${activeTab === 'hashr' ? 'active' : ''}" data-spatab="hashr">
          <span class="st-ar">الحشر</span>
          <span class="st-bn">সূরা আল-হাশর</span>
          <small>শেষ ৩ আয়াত (২২–২৪)</small>
        </button>
        <button type="button" class="surah-tab-btn ${activeTab === 'kursi' ? 'active' : ''}" data-spatab="kursi">
          <span class="st-ar">آية الكرسي</span>
          <span class="st-bn">আয়াতুল কুরসি</span>
          <small>সূরা বাকারা (২৫৫)</small>
        </button>
      </div>
      <div class="surah-toolbar" style="margin-bottom:1rem;">
        <button type="button" class="toolbar-chip active" id="sp-play-all">▶ সব আয়াত একসঙ্গে শুনুন</button>
        <select id="sp-qari-select" class="qari-select" aria-label="ক্বারী নির্বাচন করুন">
          <option value="ar.alafasy" ${qari === 'ar.alafasy' ? 'selected' : ''}>ক্বারী: মিশারী আল-আফাসী</option>
          <option value="ar.husary" ${qari === 'ar.husary' ? 'selected' : ''}>ক্বারী: মাহমুদ আল-হুসারী</option>
          <option value="ar.abdulbasitmurattal" ${qari === 'ar.abdulbasitmurattal' ? 'selected' : ''}>ক্বারী: আব্দুল বাসিত</option>
        </select>
      </div>
      <div id="special-ayahs-body" style="display:flex;flex-direction:column;gap:1rem;">
        ${activeTab === 'baqarah' ? baqarahHTML : activeTab === 'hashr' ? hashrHTML : kursiHTML}
      </div>
    `;

    host.querySelectorAll('[data-spatab]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.pause();
        isPlaying = false;
        queueMode = false;
        playingGn = null;
        activeTab = btn.getAttribute('data-spatab');
        localStorage.setItem('hidayah_special_tab', activeTab);
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const playAll = document.getElementById('sp-play-all');
    if (playAll) playAll.addEventListener('click', () => {
      const q = TAB_QUEUES[activeTab] || [];
      if (!q.length) return;
      if (isPlaying && q.includes(playingGn)) {
        audio.pause();
        isPlaying = false;
        updatePlayUI();
      } else {
        playGn(q[0], true);
      }
    });

    const qSel = document.getElementById('sp-qari-select');
    if (qSel) qSel.addEventListener('change', () => {
      qari = qSel.value;
      localStorage.setItem('hidayah_special_qari', qari);
      if (isPlaying && playingGn) playGn(playingGn, queueMode);
      if (typeof showToast === 'function') showToast(`ক্বারী: ${QARI_NAMES[qari]}`);
    });

    host.querySelectorAll('.sp-play-btn').forEach(btn => {
      btn.addEventListener('click', () => playGn(Number(btn.getAttribute('data-sp-gn')), false));
    });

    updatePlayUI();
  }

  render();
};
