// Quran 114 Surahs Section — Full List + Live/Offline Reader + Bangla Pronunciation + Ayah Audio
(function () {
  'use strict';

  const toBn = (s) => {
    const m = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    return String(s).replace(/\d/g, (d) => m[d]);
  };

  // Lightweight phonetic English-transliteration -> Bangla script converter (no English text shown)
  const WORD_MAP = {
    'bismillahi':'বিসমিল্লাহি','bismillahir':'বিসমিল্লাহির','ar-rahmani':'আর-রাহমানি','ar-rahmanir':'আর-রাহমানির',
    'ar-rahman':'আর-রাহমান','ar-raheem':'আর-রাহীম','ar-raheemi':'আর-রাহীমি','al-hamdu':'আল-হামদু',
    'alhamdu':'আলহামদু','lillahi':'লিল্লাহি','allah':'আল্লাহ','allahu':'আল্লাহু','allaha':'আল্লাহা',
    'allahi':'আল্লাহি','rabbil':'রাব্বিল','rabbi':'রাব্বি','rabbika':'রাব্বিকা','aalameen':'আলামীন',
    'maaliki':'মালিকি','yawmid':'ইয়াওমিদ','deen':'দীন','iyyaka':'ইয়্যাকা','iyyaaka':'ইয়্যাকা',
    'nabudu':'নাবুদু','nastaeen':'নাস্তাঈন','ihdinas':'ইহদিনাস','siraatal':'সিরাত্বাল','siratal':'সিরাত্বাল',
    'mustaqeem':'মুস্তাক্বীম','qul':'ক্বুল','huwa':'হুওয়া','ahad':'আহাদ','samad':'সামাদ',
    'lam':'লাম','yalid':'ইয়ালিদ','yoolad':'ইঊলাদ','kufuwan':'কুফুওয়ান','wa':'ওয়া','la':'লা','laa':'লা',
    'fee':'ফী','fi':'ফি','min':'মিন','ila':'ইলা','ilaa':'ইলা','ala':'আলা','alaa':'আলা',
    'inna':'ইন্না','innaa':'ইন্না','innaka':'ইন্নাকা','innahu':'ইন্নাহু','hum':'হুম','maa':'মা','ma':'মা','man':'মান'
  };
  const CONS = {
    kh:'খ',gh:'গ',sh:'শ',th:'থ',dh:'য',ch:'চ',ph:'ফ',
    b:'ব',d:'দ',f:'ফ',g:'গ',h:'হ',j:'জ',k:'ক',l:'ল',m:'ম',n:'ন',
    p:'প',q:'ক্ব',r:'র',s:'স',t:'ত',v:'ভ',w:'ও',x:'ক্স',y:'ইয়',z:'য'
  };
  const V_MATRA = { aa:'া',ee:'ী',ii:'ী',oo:'ূ',uu:'ূ',ai:'াই',ay:'াই',au:'াউ',aw:'াও',a:'া',e:'ে',i:'ি',o:'ো',u:'ু' };
  const V_INDEP = { aa:'আ',ee:'ঈ',ii:'ঈ',oo:'ঊ',uu:'ঊ',ai:'আই',ay:'আই',au:'আউ',aw:'আও',a:'আ',e:'এ',i:'ই',o:'ও',u:'উ' };

  function trTokToBn(tok) {
    const m = tok.match(/^([^a-zA-Z'\-]*)([a-zA-Z'\-]+)([^a-zA-Z'\-]*)$/);
    if (!m) return tok;
    const [, pre, raw, post] = m;
    let wl = raw.toLowerCase().replace(/[’`]/g, "'");
    wl = wl.replace(/([aeiou])\1{2,}/g, '$1$1');
    if (WORD_MAP[wl]) return pre + WORD_MAP[wl] + post;
    if (wl.includes('-')) return pre + wl.split('-').map(trTokToBn).join('-') + post;
    wl = wl.replace(/'/g, '').replace(/wal/g, 'waal');
    if (wl.startsWith('wa') && !wl.startsWith('waa')) wl = 'waa' + wl.slice(2);

    let out = '', i = 0, prevC = false;
    while (i < wl.length) {
      const dig = wl.slice(i, i + 2);
      if (dig === 'kh' || dig === 'gh' || dig === 'sh' || dig === 'th' || dig === 'dh' || dig === 'ch' || dig === 'ph') {
        if (prevC) out += '্';
        out += CONS[dig]; prevC = true; i += 2; continue;
      }
      if (dig === 'aa' || dig === 'ee' || dig === 'ii' || dig === 'oo' || dig === 'uu' || dig === 'ai' || dig === 'ay' || dig === 'au' || dig === 'aw') {
        out += prevC ? V_MATRA[dig] : V_INDEP[dig]; prevC = false; i += 2; continue;
      }
      const ch = wl[i];
      if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        if (prevC) { if (ch !== 'a') out += V_MATRA[ch]; }
        else out += V_INDEP[ch];
        prevC = false; i += 1; continue;
      }
      if (CONS[ch]) {
        if (prevC && (ch === wl[i - 1] || (ch !== 'h' && ch !== 'w' && ch !== 'y' && !'mnrlsh'.includes(wl[i - 1])))) {
          out += '্';
        }
        out += CONS[ch]; prevC = true; i += 1; continue;
      }
      out += ch; prevC = false; i += 1;
    }
    return pre + out.replace(/ইয়ইয়/g, 'ইয়্য').replace(/ক্বুর/g, 'কুর').replace(/ইয়ু/g, 'ইউ').replace(/ওা/g, 'ওয়া') + post;
  }

  const enTrToBn = (txt) => String(txt || '').split(/\s+/).map(trTokToBn).join(' ');

  const stripBismillah = (text, ayahNum, surahId) => {
    if (ayahNum !== 1 || surahId === 1 || surahId === 9) return text;
    return text.replace(/^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/u, '').trim() || text;
  };

  window.setupQuran114Section = function setupQuran114Section() {
    const view = document.getElementById('view-quran114');
    const listWrap = document.getElementById('q114-list-wrap');
    const readerWrap = document.getElementById('q114-reader-wrap');
    const index = window.QURAN_114 || [];
    if (!view || !listWrap || !readerWrap || !index.length) return;

    const searchInput = document.getElementById('q114-search');
    const filterChips = view.querySelectorAll('[data-qfilter]');
    const gridEl = document.getElementById('q114-grid');
    const backBtn = document.getElementById('q114-back-btn');
    const rTitle = document.getElementById('q114-r-title');
    const rSub = document.getElementById('q114-r-sub');
    const rBismillah = document.getElementById('q114-bismillah');
    const rAyahs = document.getElementById('q114-ayahs');
    const rPlayAll = document.getElementById('q114-play-all');
    const rAutoNext = document.getElementById('q114-autonext');
    const rBnVoice = document.getElementById('q114-bn-voice');
    const rQari = document.getElementById('q114-qari');
    const rToggleBn = document.getElementById('q114-toggle-bn');
    const rToggleTr = document.getElementById('q114-toggle-tr');
    const rFontDec = document.getElementById('q114-font-dec');
    const rFontInc = document.getElementById('q114-font-inc');

    const QARI_NAMES = {
      'ar.alafasy': 'মিশারী আল-আফাসী',
      'ar.husary': 'মাহমুদ আল-হুসারী',
      'ar.abdulbasitmurattal': 'আব্দুল বাসিত'
    };

    let filter = 'all';
    let currentSurahMeta = null;
    let currentSurahData = null;
    let showBn = localStorage.getItem('hidayah_q114_bn') !== 'false';
    let showTr = localStorage.getItem('hidayah_q114_tr') !== 'false';
    let autoNext = localStorage.getItem('hidayah_q114_auto') !== 'false';
    let speakBnAfter = localStorage.getItem('hidayah_q114_bn_voice') !== 'false';
    let qari = localStorage.getItem('hidayah_q114_qari') || 'ar.alafasy';
    let arSize = parseFloat(localStorage.getItem('hidayah_q114_size')) || 1.65;

    const audio = new Audio();
    audio.preload = 'auto';
    let playingAyah = null;
    let isPlaying = false;

    let cachedVoices = [];
    let bnVoicesWarned = false;
    const refreshVoices = () => {
      try { if ('speechSynthesis' in window) cachedVoices = window.speechSynthesis.getVoices() || []; } catch {}
    };
    refreshVoices();
    if ('speechSynthesis' in window && 'onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }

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
      rAyahs.querySelectorAll('.ayah-bn.bn-speaking').forEach(el => el.classList.remove('bn-speaking'));
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch {}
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

        if (!bnVoice && !bnVoicesWarned && cachedVoices.length > 0 && typeof showToast === 'function') {
          bnVoicesWarned = true;
          showToast('টিপ: ডিভাইসে বাংলা ভয়েস না থাকলে Google Text-to-Speech থেকে Bengali ডাউনলোড করুন।');
        }

        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = bnVoice ? bnVoice.lang : 'bn-BD';
        if (bnVoice) utter.voice = bnVoice;
        utter.rate = 0.9;

        const card = document.getElementById(`q114-ay-${ayahNum}`);
        const bnEl = card ? card.querySelector('.ayah-bn') : null;
        if (bnEl) bnEl.classList.add('bn-speaking');

        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          if (bnEl) bnEl.classList.remove('bn-speaking');
          if (typeof onDone === 'function') onDone();
        };
        utter.onend = finish;
        utter.onerror = finish;
        setTimeout(finish, Math.max(4000, Math.min(25000, text.length * 140)));
        window.speechSynthesis.speak(utter);
      } catch {
        if (typeof onDone === 'function') onDone();
      }
    };

    if (rBnVoice) rBnVoice.classList.toggle('active', speakBnAfter);

    const cacheKey = (id) => `hidayah_surah_v2_cache_${id}`;
    const isCached = (s) => !!(s.offlineKey && window.SURAHS_DATA && window.SURAHS_DATA[s.offlineKey]) || !!localStorage.getItem(cacheKey(s.id));

    const getAudioUrl = (gn) => `https://cdn.islamic.network/quran/audio/128/${qari}/${gn}.mp3`;

    function renderList() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let items = index;
      if (filter === 'offline') items = items.filter(isCached);
      else if (filter === 'meccan') items = items.filter(s => s.rev === 'মাক্কী');
      else if (filter === 'medinan') items = items.filter(s => s.rev === 'মাদানী');

      if (q) {
        items = items.filter(s =>
          String(s.id) === q ||
          s.en.toLowerCase().includes(q) ||
          s.bn.toLowerCase().includes(q) ||
          s.ar.includes(q) ||
          s.enTr.toLowerCase().includes(q)
        );
      }

      if (!items.length) {
        gridEl.innerHTML = `<div class="no-logs" style="grid-column:1/-1;text-align:center;padding:2rem;">কোনো সূরা পাওয়া যায়নি।</div>`;
        return;
      }

      gridEl.innerHTML = items.map(s => {
        const saved = isCached(s);
        return `
          <button type="button" class="q114-card" data-sid="${s.id}">
            <div class="q114-num">${toBn(s.id)}</div>
            <div class="q114-info">
              <div class="q114-name-bn">${s.bn}</div>
              <div class="q114-meta">${s.en} • ${s.rev} • ${toBn(s.ayahs)} আয়াত</div>
            </div>
            <div class="q114-right">
              <div class="q114-ar">${s.ar.replace('سُورَةُ ', '')}</div>
              ${saved ? `<span class="q114-badge-ok">অফলাইন ✓</span>` : ''}
            </div>
          </button>
        `;
      }).join('');

      gridEl.querySelectorAll('[data-sid]').forEach(btn => {
        btn.addEventListener('click', () => openSurah(Number(btn.getAttribute('data-sid'))));
      });
    }

    const convertTr = (surahId, ayahNum, enTr) => {
      if (window.QURAN_MADD_OVERRIDES && window.QURAN_MADD_OVERRIDES[surahId] && window.QURAN_MADD_OVERRIDES[surahId][ayahNum]) {
        return window.QURAN_MADD_OVERRIDES[surahId][ayahNum];
      }
      if (typeof window.toBanglaMadd === 'function') return window.toBanglaMadd(enTr);
      return enTrToBn(enTr);
    };

    async function loadSurahData(meta) {
      // 1. Instant offline for the 4 bundled Surahs
      if (meta.offlineKey && window.SURAHS_DATA && window.SURAHS_DATA[meta.offlineKey]) {
        return window.SURAHS_DATA[meta.offlineKey];
      }
      // 2. Check localStorage cache
      try {
        const raw = localStorage.getItem(cacheKey(meta.id));
        if (raw) return JSON.parse(raw);
      } catch {}
      // 3. Fetch live from api.alquran.cloud
      const url = `https://api.alquran.cloud/v1/surah/${meta.id}/editions/quran-uthmani,bn.bengali,en.transliteration,ar.alafasy`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Network error');
      const json = await res.json();
      const [ar, bn, tr, au] = json.data;
      const built = {
        id: meta.id,
        nameBn: meta.bn,
        nameEn: meta.en,
        ayahCount: ar.numberOfAyahs,
        ayahs: ar.ayahs.map((a, i) => ({
          n: a.numberInSurah,
          gn: au.ayahs[i].number,
          ar: a.text,
          bn: bn.ayahs[i].text,
          tr: convertTr(meta.id, a.numberInSurah, tr.ayahs[i].text)
        }))
      };
      try {
        localStorage.setItem(cacheKey(meta.id), JSON.stringify(built));
      } catch {
        // Storage quota full — still works for this session
      }
      return built;
    }

    function updateAudioUI() {
      if (rPlayAll) rPlayAll.textContent = isPlaying ? '⏸ তিলাওয়াত থামান' : '▶ পুরো সূরা শুনুন';
      rAyahs.querySelectorAll('.ayah-card').forEach(c => {
        const n = Number(c.getAttribute('data-n'));
        const act = n === playingAyah;
        c.classList.toggle('playing', act);
        const pb = c.querySelector('[data-qplay]');
        if (pb) {
          pb.classList.toggle('playing', act && isPlaying);
          pb.textContent = act && isPlaying ? '⏸ থামান' : '▶ শুনুন';
        }
      });
    }

    function playAyah(n) {
      if (!currentSurahData) return;
      const ay = currentSurahData.ayahs.find(x => x.n === n);
      if (!ay || !ay.gn) return;
      if (playingAyah === n && isPlaying) {
        audio.pause();
        cancelBnSpeech();
        isPlaying = false;
        updateAudioUI();
        return;
      }
      cancelBnSpeech();
      if (speakBnAfter) unlockSpeech();
      playingAyah = n;
      audio.src = getAudioUrl(ay.gn);
      isPlaying = true;
      updateAudioUI();
      const el = document.getElementById(`q114-ay-${n}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      audio.play().catch(() => {
        isPlaying = false;
        updateAudioUI();
        if (typeof showToast === 'function') showToast('অডিও শুনতে ইন্টারনেট সংযোগ প্রয়োজন।');
      });
    }

    audio.addEventListener('ended', () => {
      if (!currentSurahData || !playingAyah) return;
      const ay = currentSurahData.ayahs.find(x => x.n === playingAyah);
      const goNext = () => {
        if (!currentSurahData || !playingAyah || !isPlaying) return;
        if (autoNext && playingAyah < currentSurahData.ayahCount) {
          playAyah(playingAyah + 1);
        } else {
          isPlaying = false;
          updateAudioUI();
        }
      };
      if (speakBnAfter && ay && ay.bn) {
        speakBanglaMeaning(ay.bn, playingAyah, () => {
          if (isPlaying) goNext();
        });
      } else {
        goNext();
      }
    });

    function renderAyahs() {
      if (!currentSurahData || !currentSurahMeta) return;
      rToggleBn.classList.toggle('active', showBn);
      rToggleTr.classList.toggle('active', showTr);
      rAutoNext.classList.toggle('active', autoNext);
      rAyahs.style.setProperty('--surah-ar-size', `${arSize.toFixed(2)}rem`);
      if (rBismillah) rBismillah.style.display = currentSurahMeta.id === 9 ? 'none' : 'block';

      rAyahs.innerHTML = currentSurahData.ayahs.map(a => `
        <article class="ayah-card" id="q114-ay-${a.n}" data-n="${a.n}">
          <div class="ayah-head">
            <span class="ayah-badge">${toBn(a.n)}</span>
            <div class="ayah-actions">
              <button type="button" class="ayah-action-btn" data-qplay="${a.n}" title="আরবি তিলাওয়াত ও বাংলা অর্থ শুনুন">▶ শুনুন</button>
              <button type="button" class="ayah-action-btn" data-qbnplay="${a.n}" title="শুধু বাংলা অর্থ শুনুন">🗣️ অর্থ</button>
              <button type="button" class="ayah-action-btn" data-qcopy="${a.n}">📋 কপি</button>
            </div>
          </div>
          <p class="ayah-arabic">${stripBismillah(a.ar, a.n, currentSurahMeta.id)}</p>
          ${showTr ? `<p class="ayah-tr"><strong>উচ্চারণ:</strong> ${a.tr}</p>` : ''}
          ${showBn ? `<p class="ayah-bn"><strong>অর্থ:</strong> ${a.bn}</p>` : ''}
        </article>
      `).join('');

      rAyahs.querySelectorAll('[data-qplay]').forEach(b => {
        b.addEventListener('click', () => playAyah(Number(b.getAttribute('data-qplay'))));
      });
      rAyahs.querySelectorAll('[data-qbnplay]').forEach(b => {
        b.addEventListener('click', () => {
          const n = Number(b.getAttribute('data-qbnplay'));
          const ay = currentSurahData.ayahs.find(x => x.n === n);
          if (!ay || !ay.bn) return;
          audio.pause();
          isPlaying = false;
          updateAudioUI();
          speakBanglaMeaning(ay.bn, n, () => {});
        });
      });
      rAyahs.querySelectorAll('[data-qcopy]').forEach(b => {
        b.addEventListener('click', async () => {
          const n = Number(b.getAttribute('data-qcopy'));
          const ay = currentSurahData.ayahs.find(x => x.n === n);
          if (!ay) return;
          try {
            await navigator.clipboard.writeText(`${stripBismillah(ay.ar, ay.n, currentSurahMeta.id)}\n${ay.bn}\n— সূরা ${currentSurahMeta.bn}, আয়াত ${toBn(n)}`);
            if (typeof showToast === 'function') showToast('আয়াত কপি করা হয়েছে!');
          } catch {}
        });
      });
      updateAudioUI();
    }

    async function openSurah(id) {
      const meta = index.find(s => s.id === id);
      if (!meta) return;
      currentSurahMeta = meta;
      audio.pause();
      playingAyah = null;
      isPlaying = false;

      listWrap.classList.add('hidden');
      readerWrap.classList.remove('hidden');
      rTitle.textContent = `সূরা ${meta.bn} (${toBn(meta.id)})`;
      rSub.textContent = `${meta.en} • ${meta.rev} • ${toBn(meta.ayahs)} আয়াত`;
      rAyahs.innerHTML = `<div class="no-logs" style="text-align:center;padding:2.5rem;">⏳ সূরা লোড হচ্ছে...</div>`;
      window.scrollTo({ top: 0, behavior: 'smooth' });

      try {
        currentSurahData = await loadSurahData(meta);
        renderAyahs();
      } catch {
        rAyahs.innerHTML = `<div class="no-logs" style="text-align:center;padding:2rem;">ইন্টারনেট সংযোগ ছাড়া এই সূরাটি লোড করা যায়নি। একবার অনলাইনে খুললে এটি অফলাইনে সেভ হয়ে যাবে।</div>`;
      }
    }

    if (backBtn) backBtn.addEventListener('click', () => {
      audio.pause();
      cancelBnSpeech();
      playingAyah = null;
      isPlaying = false;
      readerWrap.classList.add('hidden');
      listWrap.classList.remove('hidden');
      renderList();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if (rPlayAll) rPlayAll.addEventListener('click', () => {
      if (isPlaying) {
        audio.pause();
        cancelBnSpeech();
        isPlaying = false;
        updateAudioUI();
      } else {
        playAyah(playingAyah || 1);
      }
    });
    if (rBnVoice) rBnVoice.addEventListener('click', () => {
      speakBnAfter = !speakBnAfter;
      localStorage.setItem('hidayah_q114_bn_voice', String(speakBnAfter));
      rBnVoice.classList.toggle('active', speakBnAfter);
      if (!speakBnAfter) cancelBnSpeech();
      if (typeof showToast === 'function') {
        showToast(speakBnAfter ? 'প্রতিটি আয়াতের পর বাংলা অর্থ শোনানো হবে।' : 'বাংলা অর্থ ভয়েস বন্ধ।');
      }
    });
    if (rAutoNext) rAutoNext.addEventListener('click', () => {
      autoNext = !autoNext;
      localStorage.setItem('hidayah_q114_auto', String(autoNext));
      rAutoNext.classList.toggle('active', autoNext);
    });
    if (rQari) {
      rQari.value = qari;
      rQari.addEventListener('change', () => {
        qari = rQari.value;
        localStorage.setItem('hidayah_q114_qari', qari);
        if (playingAyah && currentSurahData) {
          const ay = currentSurahData.ayahs.find(x => x.n === playingAyah);
          if (ay) {
            audio.src = getAudioUrl(ay.gn);
            if (isPlaying) audio.play().catch(() => {});
          }
        }
        if (typeof showToast === 'function') showToast(`ক্বারী: ${QARI_NAMES[qari]}`);
      });
    }
    if (rToggleBn) rToggleBn.addEventListener('click', () => {
      showBn = !showBn;
      localStorage.setItem('hidayah_q114_bn', String(showBn));
      renderAyahs();
    });
    if (rToggleTr) rToggleTr.addEventListener('click', () => {
      showTr = !showTr;
      localStorage.setItem('hidayah_q114_tr', String(showTr));
      renderAyahs();
    });
    if (rFontDec) rFontDec.addEventListener('click', () => {
      arSize = Math.max(1.2, arSize - 0.15);
      localStorage.setItem('hidayah_q114_size', String(arSize));
      rAyahs.style.setProperty('--surah-ar-size', `${arSize.toFixed(2)}rem`);
    });
    if (rFontInc) rFontInc.addEventListener('click', () => {
      arSize = Math.min(2.6, arSize + 0.15);
      localStorage.setItem('hidayah_q114_size', String(arSize));
      rAyahs.style.setProperty('--surah-ar-size', `${arSize.toFixed(2)}rem`);
    });

    if (searchInput) searchInput.addEventListener('input', renderList);
    filterChips.forEach(ch => {
      ch.addEventListener('click', () => {
        filterChips.forEach(x => x.classList.remove('active'));
        ch.classList.add('active');
        filter = ch.getAttribute('data-qfilter');
        renderList();
      });
    });

    renderList();
  };
})();
