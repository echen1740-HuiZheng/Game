/* =========================================================
   Playful Sound Effects, 4-Theme Looping BGM (Web Audio API)
   & Distinct Per-Character Bilingual Voice Engine
   ========================================================= */
window.AudioEngine = (function () {
  let ctx = null;
  let bgmMasterGain = null;
  let sfxEnabled = true;
  let voiceEnabled = true;
  let bgmEnabled = true;
  let userUnlocked = false;

  // BGM Sequencer state
  let currentTheme = 'princess';
  let bgmTimer = null;
  let bgmStep = 0;
  let isDucking = false;

  // Voice cache
  let cachedVoices = [];
  if ('speechSynthesis' in window) {
    const refreshVoices = () => {
      try { cachedVoices = window.speechSynthesis.getVoices() || []; } catch (e) {}
    };
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  /* ---------------- CHARACTER VOICE PROFILES ----------------
     Distinct pitch, rate, voice preference & musical intro chime
     so every character sounds clearly different! */
  const VOICE_PROFILES = {
    princess: {
      gender: 'female', voiceSlot: 0,
      zh: { pitch: 1.16, rate: 0.90 },
      en: { pitch: 1.18, rate: 0.86 }
    },
    hearty: {
      gender: 'female', voiceSlot: 1,
      zh: { pitch: 1.62, rate: 1.07 },
      en: { pitch: 1.58, rate: 1.00 }
    },
    spidey: {
      gender: 'male', voiceSlot: 0,
      zh: { pitch: 0.92, rate: 1.05 },
      en: { pitch: 0.95, rate: 0.98 }
    },
    ghost: {
      gender: 'female', voiceSlot: 2,
      zh: { pitch: 1.32, rate: 1.02 },
      en: { pitch: 1.30, rate: 0.96 }
    },
    spin: {
      gender: 'male', voiceSlot: 1,
      zh: { pitch: 0.78, rate: 0.98 },
      en: { pitch: 0.82, rate: 0.94 }
    },
    narrator: {
      gender: 'female', voiceSlot: 0,
      zh: { pitch: 1.06, rate: 0.95 },
      en: { pitch: 1.04, rate: 0.90 }
    }
  };

  /* ---------------- 4 SCENE BGM THEMES ----------------
     Gentle, melodic, kid-friendly loops (MIDI note numbers) */
  const BGM_THEMES = {
    // Dreamy Fairytale Music-Box Waltz (Prologue & Princess Castle)
    princess: {
      tempoMs: 320,
      leadType: 'triangle',
      bassType: 'sine',
      melody: [
        72, 76, 79, 84, 79, 76,
        74, 77, 81, 79, 0,  76,
        72, 76, 79, 84, 83, 79,
        81, 79, 76, 74, 72, 0
      ],
      bass: [
        48, 0, 55, 48, 0, 55,
        50, 0, 57, 55, 0, 59,
        48, 0, 55, 52, 0, 59,
        53, 0, 55, 48, 0, 0
      ]
    },
    // Bouncy Kawaii Fairy Bell-Pop (Heartsping Garden)
    teenieping: {
      tempoMs: 250,
      leadType: 'sine',
      bassType: 'triangle',
      melody: [
        77, 81, 84, 86, 84, 81, 79, 0,
        77, 79, 81, 84, 81, 0,  79, 0,
        81, 84, 89, 86, 84, 81, 79, 77,
        79, 81, 84, 81, 77, 0,  0,  0
      ],
      bass: [
        53, 0, 60, 0, 58, 0, 60, 0,
        53, 0, 57, 0, 55, 0, 60, 0,
        53, 0, 62, 0, 58, 0, 57, 0,
        55, 0, 60, 0, 53, 0, 0,  0
      ]
    },
    // Energetic Friendly Superhero Groove (Spidey City)
    spidey: {
      tempoMs: 220,
      leadType: 'triangle',
      bassType: 'triangle',
      melody: [
        67, 0,  71, 74, 79, 0,  76, 74,
        71, 0,  74, 76, 74, 0,  0,  0,
        69, 0,  72, 76, 81, 0,  79, 76,
        74, 76, 79, 74, 79, 0,  0,  0
      ],
      bass: [
        43, 43, 0, 50, 43, 0, 47, 50,
        43, 43, 0, 50, 45, 0, 47, 0,
        45, 45, 0, 52, 48, 0, 50, 52,
        50, 0,  47, 0, 43, 0, 43, 0
      ]
    },
    // Joyful Rainbow Celebration Festival (Bridge & Finale)
    bridge: {
      tempoMs: 240,
      leadType: 'triangle',
      bassType: 'sine',
      melody: [
        72, 76, 79, 84, 83, 84, 79, 0,
        81, 84, 86, 84, 79, 76, 74, 0,
        72, 76, 79, 84, 86, 88, 84, 0,
        86, 84, 83, 79, 84, 0,  0,  0
      ],
      bass: [
        48, 0, 55, 0, 52, 0, 55, 0,
        53, 0, 57, 0, 55, 0, 50, 0,
        48, 0, 55, 0, 53, 0, 57, 0,
        55, 0, 59, 0, 48, 0, 55, 0
      ]
    }
  };

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        ctx = new AC();
        bgmMasterGain = ctx.createGain();
        bgmMasterGain.gain.setValueAtTime(bgmEnabled ? 0.14 : 0.0001, ctx.currentTime);
        bgmMasterGain.connect(ctx.destination);
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function unlockAudio() {
    userUnlocked = true;
    ensureCtx();
    if (bgmEnabled && !bgmTimer) {
      startBgmLoop();
    }
  }

  function setDucking(duck) {
    isDucking = duck;
    if (!ctx || !bgmMasterGain) return;
    const target = !bgmEnabled ? 0.0001 : (duck ? 0.045 : 0.14);
    bgmMasterGain.gain.cancelScheduledValues(ctx.currentTime);
    bgmMasterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.12);
  }

  function playBgmNote(freq, durSec, type, vol) {
    if (!ctx || !bgmMasterGain || !bgmEnabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
    osc.connect(g);
    g.connect(bgmMasterGain);
    osc.start(now);
    osc.stop(now + durSec + 0.03);
  }

  function startBgmLoop() {
    stopBgmLoop();
    if (!bgmEnabled || !userUnlocked) return;
    const theme = BGM_THEMES[currentTheme] || BGM_THEMES.princess;
    bgmStep = 0;

    const tick = () => {
      if (!bgmEnabled) return;
      ensureCtx();
      if (!ctx || ctx.state !== 'running') return;
      const th = BGM_THEMES[currentTheme] || BGM_THEMES.princess;
      const idx = bgmStep % th.melody.length;
      const mNote = th.melody[idx];
      const bNote = th.bass[idx];
      const dur = (th.tempoMs / 1000) * 1.15;

      if (mNote > 0) {
        playBgmNote(midiToFreq(mNote), dur, th.leadType, 0.55);
        // Gentle music-box sparkle overtone for princess/teenieping/bridge
        if (currentTheme !== 'spidey') {
          playBgmNote(midiToFreq(mNote + 12), dur * 0.55, 'sine', 0.14);
        }
      }
      if (bNote > 0) {
        playBgmNote(midiToFreq(bNote), dur * 1.35, th.bassType, 0.36);
      }
      bgmStep++;
    };

    tick();
    bgmTimer = setInterval(tick, theme.tempoMs);
  }

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function setBgmTheme(themeName) {
    const mapped = themeName === 'prologue' ? 'princess' : (BGM_THEMES[themeName] ? themeName : 'princess');
    if (currentTheme === mapped && bgmTimer) return;
    currentTheme = mapped;
    if (bgmEnabled && userUnlocked) {
      startBgmLoop();
    }
  }

  /* ---------------- SFX & CHARACTER CHIMES ---------------- */
  function playTone(freq, duration, type = 'sine', gainVal = 0.14, delay = 0) {
    if (!sfxEnabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playCharacterChime(charId) {
    if (!sfxEnabled) return;
    if (charId === 'princess') {
      // Shimmering fairy-harp glissando
      playTone(1046.5, 0.14, 'sine', 0.11, 0);
      playTone(1318.5, 0.14, 'sine', 0.11, 0.05);
      playTone(1568.0, 0.20, 'sine', 0.12, 0.10);
    } else if (charId === 'hearty') {
      // Cute bouncy "choo-choo" fairy chirp!
      playTone(1568.0, 0.08, 'triangle', 0.13, 0);
      playTone(2093.0, 0.12, 'sine', 0.12, 0.07);
    } else if (charId === 'spidey') {
      // Heroic web-zip triad
      playTone(587.3, 0.08, 'triangle', 0.13, 0);
      playTone(880.0, 0.13, 'triangle', 0.13, 0.06);
    } else if (charId === 'ghost') {
      // Rhythmic cool pop-drum chime
      playTone(784.0, 0.07, 'triangle', 0.12, 0);
      playTone(987.8, 0.07, 'triangle', 0.12, 0.06);
      playTone(1174.7, 0.12, 'sine', 0.12, 0.11);
    } else if (charId === 'spin') {
      // Electric zap bounce
      playTone(440.0, 0.07, 'sawtooth', 0.08, 0);
      playTone(659.3, 0.12, 'triangle', 0.12, 0.06);
    }
  }

  function playPop() {
    playTone(540, 0.09, 'sine', 0.12, 0);
    playTone(760, 0.08, 'triangle', 0.1, 0.04);
  }

  function playSuccess() {
    playTone(523.25, 0.14, 'triangle', 0.16, 0);
    playTone(659.25, 0.14, 'triangle', 0.16, 0.09);
    playTone(783.99, 0.16, 'triangle', 0.16, 0.18);
    playTone(1046.5, 0.28, 'sine', 0.18, 0.27);
  }

  function playTryAgain() {
    playTone(320, 0.16, 'sine', 0.13, 0);
    playTone(260, 0.22, 'sine', 0.12, 0.12);
  }

  function playWebShoot() {
    if (!sfxEnabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.16);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.11, 0.22, 0.34, 0.5, 0.62];
    const durs  = [0.14, 0.14, 0.14, 0.22, 0.14, 0.45];
    notes.forEach((n, i) => playTone(n, durs[i], 'triangle', 0.17, times[i]));
  }

  function playSparkle() {
    [880, 1174.66, 1318.5, 1760].forEach((n, i) => playTone(n, 0.16, 'sine', 0.11, i * 0.06));
  }

  /* ---------------- DISTINCT CHARACTER SPEECH ---------------- */
  function pickVoiceForCharacter(langCode, profile) {
    const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
    if (!voices.length) return null;

    const wantPrefix = langCode === 'en' ? 'en' : 'zh';
    const wantExact = langCode === 'en' ? 'en-us' : 'zh-tw';

    let pool = voices.filter(v => v.lang.toLowerCase().replace('_', '-') === wantExact);
    if (!pool.length) pool = voices.filter(v => v.lang.toLowerCase().startsWith(wantPrefix));
    if (!pool.length) return null;

    // Detect male vs female hints in voice names (Windows Edge/Chrome/macOS/iOS)
    const maleHints = /male|yunjhe|yunxi|yunyang|kangkang|david|mark|daniel|alex|aaron|guy|eric|christopher|ryan|thomas|男/i;
    const femaleHints = /female|hsiaochen|hsiaoyu|xiaoxiao|xiaoyi|yaoyao|huihui|meijia|ting|sinji|zira|samantha|jenny|aria|ava|emma|victoria|女/i;

    const maleVoices = pool.filter(v => maleHints.test(v.name));
    const femaleVoices = pool.filter(v => femaleHints.test(v.name));

    if (profile.gender === 'male' && maleVoices.length) {
      return maleVoices[profile.voiceSlot % maleVoices.length];
    }
    if (profile.gender === 'female' && femaleVoices.length) {
      return femaleVoices[profile.voiceSlot % femaleVoices.length];
    }
    return pool[profile.voiceSlot % pool.length];
  }

  function stopSpeech() {
    setDucking(false);
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function speak(text, langCode = 'zh', opts = {}) {
    // Support legacy boolean 3rd arg (force) OR options object { force, character, onStart, onEnd }
    const options = typeof opts === 'boolean' ? { force: opts } : (opts || {});
    const force = !!options.force;
    const charId = options.character || 'narrator';
    const profile = VOICE_PROFILES[charId] || VOICE_PROFILES.narrator;

    if (options.playChime !== false && charId !== 'narrator') {
      playCharacterChime(charId);
    }

    if (!voiceEnabled && !force) return;
    if (!('speechSynthesis' in window) || !text) return;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const targetLang = langCode === 'en' ? 'en-US' : 'zh-TW';
      utter.lang = targetLang;

      const tuning = langCode === 'en' ? profile.en : profile.zh;
      utter.pitch = tuning.pitch;
      utter.rate = tuning.rate;

      const chosenVoice = pickVoiceForCharacter(langCode, profile);
      if (chosenVoice) {
        utter.voice = chosenVoice;
        // If male character had to fall back to a female voice, lower pitch extra so it still sounds boyish/distinct
        const isFemaleName = /female|hsiao|xiao|yaoyao|huihui|meijia|zira|samantha|jenny|aria|女/i.test(chosenVoice.name);
        if (profile.gender === 'male' && isFemaleName) {
          utter.pitch = Math.max(0.68, tuning.pitch - 0.14);
        }
      }

      utter.onstart = () => {
        setDucking(true);
        if (typeof options.onStart === 'function') options.onStart();
      };
      utter.onend = () => {
        setDucking(false);
        if (typeof options.onEnd === 'function') options.onEnd();
      };
      utter.onerror = () => {
        setDucking(false);
        if (typeof options.onEnd === 'function') options.onEnd();
      };

      window.speechSynthesis.speak(utter);
    } catch (e) {
      setDucking(false);
    }
  }

  return {
    unlockAudio,
    setSfx(v) { sfxEnabled = !!v; },
    setVoice(v) { voiceEnabled = !!v; if (!voiceEnabled) stopSpeech(); },
    setBgm(v) {
      bgmEnabled = !!v;
      if (bgmEnabled) {
        if (userUnlocked) startBgmLoop();
        setDucking(isDucking);
      } else {
        stopBgmLoop();
        if (ctx && bgmMasterGain) bgmMasterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      }
    },
    setBgmTheme,
    isBgmEnabled() { return bgmEnabled; },
    isVoiceEnabled() { return voiceEnabled; },
    isSfxEnabled() { return sfxEnabled; },
    playCharacterChime,
    playPop,
    playSuccess,
    playTryAgain,
    playWebShoot,
    playFanfare,
    playSparkle,
    speak,
    stopSpeech
  };
})();
