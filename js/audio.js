/* =========================================================
   Playful Sound Effects (Web Audio API) & Bilingual Speech
   ========================================================= */
window.AudioEngine = (function () {
  let ctx = null;
  let sfxEnabled = true;
  let voiceEnabled = true;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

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

  function playPop() {
    playTone(540, 0.09, 'sine', 0.12, 0);
    playTone(760, 0.08, 'triangle', 0.1, 0.04);
  }

  function playSuccess() {
    playTone(523.25, 0.14, 'triangle', 0.16, 0);     // C5
    playTone(659.25, 0.14, 'triangle', 0.16, 0.09);  // E5
    playTone(783.99, 0.16, 'triangle', 0.16, 0.18);  // G5
    playTone(1046.5, 0.28, 'sine', 0.18, 0.27);      // C6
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
    const notes = [880, 1174.66, 1318.5, 1760];
    notes.forEach((n, i) => playTone(n, 0.16, 'sine', 0.11, i * 0.06));
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speak(text, langCode = 'zh', force = false) {
    if (!voiceEnabled && !force) return;
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const targetLang = langCode === 'en' ? 'en-US' : 'zh-TW';
      utter.lang = targetLang;
      utter.rate = langCode === 'en' ? 0.88 : 0.96;
      utter.pitch = 1.12;

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length) {
        const exact = voices.find(v => v.lang.toLowerCase().replace('_', '-') === targetLang.toLowerCase());
        const prefix = voices.find(v => v.lang.toLowerCase().startsWith(langCode === 'en' ? 'en' : 'zh'));
        if (exact) utter.voice = exact;
        else if (prefix) utter.voice = prefix;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // Speech synthesis gracefully skipped if blocked
    }
  }

  return {
    setSfx(v) { sfxEnabled = !!v; },
    setVoice(v) { voiceEnabled = !!v; if (!voiceEnabled) stopSpeech(); },
    isVoiceEnabled() { return voiceEnabled; },
    isSfxEnabled() { return sfxEnabled; },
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
