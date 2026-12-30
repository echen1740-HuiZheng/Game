/* =========================================================
   Starwish Magic Adventure — Visual-Novel Storybook Engine
   with Story-Integrated Educational Mini-Games
   ========================================================= */
(function () {
  const STORAGE_KEY = 'starwish_storybook_v2';

  const DEFAULT_STATE = {
    lang: 'zh',
    difficulty: 'standard',
    autoVoice: true,
    bgm: true,
    sfx: true,
    totalStars: 0,
    worldStars: { princess: 0, teenieping: 0, spidey: 0, bridge: 0 },
    crystals: { princess: false, teenieping: false, spidey: false, bridge: false },
    stats: {
      princess: { rounds: 0, correct: 0 },
      teenieping: { rounds: 0, correct: 0 },
      spidey: { rounds: 0, correct: 0 },
      bridge: { rounds: 0, correct: 0 }
    },
    unlockedStickers: ['s1', 's5'],
    placedStickers: [],
    albumBg: 'assets/scene-prologue.jpg'
  };

  const clone = (o) => JSON.parse(JSON.stringify(o));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const p = JSON.parse(raw);
      return {
        ...clone(DEFAULT_STATE),
        ...p,
        worldStars: { ...DEFAULT_STATE.worldStars, ...(p.worldStars || {}) },
        crystals: { ...DEFAULT_STATE.crystals, ...(p.crystals || {}) },
        stats: {
          princess: { ...DEFAULT_STATE.stats.princess, ...(p.stats?.princess || {}) },
          teenieping: { ...DEFAULT_STATE.stats.teenieping, ...(p.stats?.teenieping || {}) },
          spidey: { ...DEFAULT_STATE.stats.spidey, ...(p.stats?.spidey || {}) },
          bridge: { ...DEFAULT_STATE.stats.bridge, ...(p.stats?.bridge || {}) }
        }
      };
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  let state = loadState();
  let currentScreen = 'home';

  // Active Chapter / Visual Novel state
  let activeChapterId = null;
  let activeStepIdx = 0;
  let chapterRoundStars = 0;
  let usedSelIndices = new Set();

  // Active Mini-Game Beat state
  let mgQuestions = [];
  let mgQIndex = 0;
  let mgActiveType = null;
  let mgGuideCharId = 'princess';
  let mgPromptToSpeak = '';
  let questionLocked = false;
  let hadMistakeOnCurrentQ = false;
  let typewriterTimer = null;

  // Memory state
  let memFlipped = [];
  let memMatchedCount = 0;
  let memTotalPairs = 6;
  let memLock = false;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(key) {
    const dict = window.I18N[state.lang] || window.I18N.zh;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function pick(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.zh || '';
  }

  function randInt(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function randomPraise() {
    const list = t('praise_titles');
    return Array.isArray(list) ? list[Math.floor(Math.random() * list.length)] : 'Awesome!';
  }

  // Allow single-file bundler to override asset URLs seamlessly via window.ASSET_MAP
  function assetUrl(relPath) {
    if (window.ASSET_MAP && window.ASSET_MAP[relPath]) return window.ASSET_MAP[relPath];
    return relPath;
  }

  function hydrateStaticImages() {
    if (!window.ASSET_MAP) return;
    $$('img[src^="assets/"]').forEach((img) => {
      const orig = img.getAttribute('src');
      if (window.ASSET_MAP[orig]) img.src = window.ASSET_MAP[orig];
    });
  }

  /* ==================== I18N & UI SYNC ==================== */
  function applyI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-Hant' : 'en';
    $$('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });
    $('#lang-flag').textContent = state.lang === 'zh' ? '🇹🇼' : '🇺🇸';
    $('#lang-text').textContent = state.lang === 'zh' ? '中文 → EN' : 'EN → 中文';
    $('#voice-icon').textContent = state.autoVoice ? '🔊' : '🔇';
    syncBgmButtonUI();
    updateProgressUI();

    if (currentScreen === 'theater' && activeChapterId) {
      const ch = window.STORY_DATA.chapters[activeChapterId];
      $('#theater-ch-title').textContent = pick(ch.title);
      const step = ch.steps[activeStepIdx];
      if (step && step.type === 'dialogue') {
        renderDialogueStep(step, false);
      } else if (step && step.type === 'minigame') {
        $('#mg-tag').textContent = pick(step.tag);
        if (mgActiveType === 'memory') updateMemoryLabels();
        else if (mgQuestions[mgQIndex]) renderMiniGameQuestion(false);
      }
    } else if (currentScreen === 'stickers') {
      renderStickerAlbum();
    }
  }

  function updateProgressUI() {
    $('#total-stars-count').textContent = state.totalStars;
    $('#sticker-badge-count').textContent = `${state.unlockedStickers.length}/${window.STORY_DATA.stickers.length}`;
    ['princess', 'teenieping', 'spidey', 'bridge'].forEach((wid) => {
      const pill = $(`#stars-${wid}`);
      if (pill) pill.textContent = `⭐ ${state.worldStars[wid] || 0}`;
      const slot = $(`.crystal-slot[data-world="${wid}"]`);
      if (slot) slot.classList.toggle('earned', !!state.crystals[wid]);
    });
  }

  function syncBgmButtonUI() {
    const btn = $('#btn-bgm-toggle');
    const ico = $('#bgm-icon');
    if (ico) ico.textContent = state.bgm ? '🎵' : '🔇';
    if (btn) btn.classList.toggle('is-playing', !!state.bgm);
  }

  function renderSceneEffects(sceneKey) {
    const layer = $('#cinema-fx-layer');
    if (!layer) return;
    const configs = {
      prologue:   { icons: ['✨', '⭐', '🌟', '💫'], cls: 'fx-rise',  count: 14 },
      princess:   { icons: ['❄️', '✨', '💎', '⭐'], cls: 'fx-fall',  count: 16 },
      teenieping: { icons: ['💖', '🌸', '✨', '💗'], cls: 'fx-rise',  count: 15 },
      spidey:     { icons: ['🕸️', '⚡', '✨', '⭐'], cls: 'fx-zip',   count: 11 },
      bridge:     { icons: ['🎆', '✨', '🏮', '⭐'], cls: 'fx-burst', count: 14 }
    };
    const cfg = configs[sceneKey] || configs.prologue;
    let html = '';
    for (let i = 0; i < cfg.count; i++) {
      const icon = cfg.icons[i % cfg.icons.length];
      const left = randInt(4, 94);
      const top = cfg.cls === 'fx-rise' ? randInt(55, 95) : (cfg.cls === 'fx-fall' ? randInt(-10, 15) : randInt(8, 65));
      const size = (1.05 + Math.random() * 1.15).toFixed(2);
      const dur = (3.2 + Math.random() * 3.8).toFixed(2);
      const delay = (Math.random() * 3.5).toFixed(2);
      html += `<span class="fx-particle ${cfg.cls}" style="left:${left}%;top:${top}%;font-size:${size}rem;animation-duration:${dur}s;animation-delay:-${delay}s">${icon}</span>`;
    }
    layer.innerHTML = html;
  }

  function setSpeakingVisual(active) {
    const eq = $('#vn-voice-eq');
    if (eq) eq.classList.toggle('hidden', !active);
    $$('.stage-actor.is-speaker').forEach((a) => a.classList.toggle('is-talking', active));
  }

  function runTypewriter(el, fullText) {
    if (typewriterTimer) { clearInterval(typewriterTimer); typewriterTimer = null; }
    el.textContent = '';
    let idx = 0;
    const stepSize = fullText.length > 55 ? 2 : 1;
    typewriterTimer = setInterval(() => {
      idx += stepSize;
      if (idx >= fullText.length) {
        el.textContent = fullText;
        clearInterval(typewriterTimer);
        typewriterTimer = null;
      } else {
        el.textContent = fullText.slice(0, idx);
      }
    }, 28);
  }

  function showScreen(name) {
    window.AudioEngine.stopSpeech();
    setSpeakingVisual(false);
    if (typewriterTimer) { clearInterval(typewriterTimer); typewriterTimer = null; }
    currentScreen = name;
    $$('.screen').forEach((s) => s.classList.remove('active'));
    const target = $(`#screen-${name}`);
    if (target) target.classList.add('active');
    $('#btn-home').classList.toggle('hidden', name === 'home');
    $('#brand-badge').classList.toggle('hidden', name !== 'home');
    if (name === 'home') window.AudioEngine.setBgmTheme('princess');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== STORYBOOK THEATER FLOW ==================== */
  function startChapter(chapterId) {
    window.AudioEngine.playSparkle();
    activeChapterId = chapterId;
    activeStepIdx = 0;
    chapterRoundStars = 0;
    usedSelIndices = new Set();

    const ch = window.STORY_DATA.chapters[chapterId];
    $('#theater-ch-icon').textContent = ch.icon;
    $('#theater-ch-title').textContent = pick(ch.title);
    $('#round-stars').textContent = '0';

    showScreen('theater');
    runCurrentChapterStep();
  }

  function runCurrentChapterStep() {
    const ch = window.STORY_DATA.chapters[activeChapterId];
    const totalSteps = ch.steps.length;

    if (activeStepIdx >= totalSteps) {
      finishChapter();
      return;
    }

    const pct = Math.round(((activeStepIdx + 1) / totalSteps) * 100);
    $('#theater-progress-fill').style.width = `${pct}%`;
    $('#theater-step-label').textContent = `${activeStepIdx + 1} / ${totalSteps}`;

    const step = ch.steps[activeStepIdx];
    const bgPath = window.STORY_DATA.scenes[step.scene] || window.STORY_DATA.scenes.prologue;
    $('#cinema-bg').src = assetUrl(bgPath);
    renderSceneEffects(step.scene);
    window.AudioEngine.setBgmTheme(step.scene);

    if (step.type === 'dialogue') {
      $('#cinema-stage').classList.remove('compact-mode');
      $('#cinema-stage').classList.add('dialogue-focus');
      $('#stage-actors-layer').classList.remove('hidden');
      $('#vn-dialogue-layer').classList.remove('hidden');
      $('#minigame-panel').classList.add('hidden');
      renderDialogueStep(step, true);
    } else if (step.type === 'minigame') {
      $('#cinema-stage').classList.add('compact-mode');
      $('#cinema-stage').classList.remove('dialogue-focus');
      $('#stage-actors-layer').classList.add('hidden');
      $('#vn-dialogue-layer').classList.add('hidden');
      $('#minigame-panel').classList.remove('hidden');
      launchStoryMiniGame(step);
    }
  }

  function triggerStageInteraction(step, cast, speakerIdx) {
    const fxLayer = $('#stage-interaction-fx');
    if (!fxLayer) return;
    fxLayer.innerHTML = '';

    const actors = $$('.stage-actor');
    const action = step.action || 'wave';
    const isLeftSpeaker = speakerIdx === 0;
    const isRightSpeaker = speakerIdx === cast.length - 1;

    if (action === 'wave') {
      const spEl = actors[speakerIdx];
      if (spEl) spEl.classList.add(isRightSpeaker ? 'act-lean-left' : 'act-lean-right');
    } else if (action === 'gasp') {
      actors.forEach((a) => a.classList.add('act-gasp'));
      fxLayer.innerHTML = '<div class="center-burst-fx">❗😱💨</div>';
    } else if (action === 'send_heart' || action === 'send_magic' || action === 'web_pass') {
      const dirCls = isRightSpeaker ? 'fly-r2l' : 'fly-l2r';
      const icon = action === 'send_heart' ? '💖' : (action === 'send_magic' ? '✨🌟' : '🕸️⚡');
      fxLayer.innerHTML = `
        <span class="fly-fx-item ${dirCls}" style="animation-delay:0s">${icon}</span>
        <span class="fly-fx-item ${dirCls}" style="animation-delay:0.14s;top:36%">${icon}</span>
        <span class="fly-fx-item ${dirCls}" style="animation-delay:0.26s;top:52%">✨</span>
      `;
      if (action === 'web_pass') window.AudioEngine.playWebShoot();
      else window.AudioEngine.playSparkle();
      actors.forEach((a, idx) => {
        if (idx === speakerIdx) a.classList.add(isRightSpeaker ? 'act-lean-left' : 'act-lean-right');
        else a.classList.add('act-receive');
      });
    } else if (action === 'highfive') {
      window.AudioEngine.playSuccess();
      if (actors[0]) actors[0].classList.add('act-highfive-l');
      if (actors[actors.length - 1]) actors[actors.length - 1].classList.add('act-highfive-r');
      setTimeout(() => {
        fxLayer.innerHTML = '<div class="center-burst-fx">🙌✨💥</div>';
      }, 280);
    } else if (action === 'team_cheer') {
      window.AudioEngine.playFanfare();
      actors.forEach((a, i) => {
        a.style.animationDelay = `${i * 0.12}s`;
        a.classList.add('act-cheer');
      });
      fxLayer.innerHTML = '<div class="center-burst-fx">🎉🎆🏆</div>';
    }
  }

  function renderDialogueStep(step, autoSpeak) {
    const cast = step.cast && step.cast.length ? step.cast : [step.speaker || 'princess'];
    const speakerId = step.speaker || cast[0];
    const speakerIdx = Math.max(0, cast.indexOf(speakerId));
    const charObj = window.STORY_DATA.characters[speakerId] || window.STORY_DATA.characters.princess;

    // 1. Render all characters on stage facing each other!
    const actorsRow = $('#stage-actors-row');
    actorsRow.classList.toggle('three-cast', cast.length >= 3);
    actorsRow.innerHTML = cast.map((cid, idx) => {
      const c = window.STORY_DATA.characters[cid] || window.STORY_DATA.characters.princess;
      const isSpeaker = cid === speakerId;
      const posCls = idx === 0 ? 'pos-left' : (idx === cast.length - 1 ? 'pos-right' : 'pos-center');
      const faceCls = idx === cast.length - 1 && cast.length >= 2 ? 'face-left' : '';
      const emote = (step.emotes && step.emotes[cid]) || (isSpeaker ? (step.mood || '✨') : '');
      return `
        <div class="stage-actor ${c.anim || ''} ${posCls} ${faceCls} ${isSpeaker ? 'is-speaker' : 'is-listener'}" data-char="${cid}" title="${pick(c.name)}">
          <div class="actor-body-rig">
            <div class="actor-web-rope" aria-hidden="true"></div>
            <div class="actor-fairy-wing wing-left" aria-hidden="true"></div>
            <div class="actor-fairy-wing wing-right" aria-hidden="true"></div>
            <div class="actor-standee-frame">
              <img src="${assetUrl(c.portrait)}" alt="${pick(c.name)}" class="actor-standee-img" />
            </div>
            <span class="actor-emote-bubble ${emote ? '' : 'hidden'}">${emote}</span>
          </div>
          <span class="actor-name-chip">${pick(c.name)}</span>
        </div>
      `;
    }).join('');

    // Allow child to tap any character on stage to make them bounce & chime!
    $$('.stage-actor').forEach((el) => {
      el.addEventListener('click', () => {
        const cid = el.dataset.char;
        window.AudioEngine.playCharacterChime(cid);
        el.classList.remove('act-gasp');
        void el.offsetWidth;
        el.classList.add('act-gasp');
      });
    });

    // 2. Point speech bubble tail directly toward active speaker!
    const tail = $('#vn-bubble-tail');
    if (tail) {
      tail.classList.remove('tail-left', 'tail-center', 'tail-right');
      if (cast.length === 1 || (cast.length === 3 && speakerIdx === 1)) tail.classList.add('tail-center');
      else if (speakerIdx === 0) tail.classList.add('tail-left');
      else tail.classList.add('tail-right');
    }

    // 3. Play choreographed character-to-character interaction FX!
    if (autoSpeak) {
      triggerStageInteraction(step, cast, speakerIdx);
    }

    $('#vn-speaker-name').textContent = pick(charObj.name);
    const line = pick(step.text);
    const lineEl = $('#vn-line-text');
    if (autoSpeak) runTypewriter(lineEl, line);
    else lineEl.textContent = line;

    const choicesRow = $('#vn-choices-row');
    const nextRow = $('#vn-next-row');

    if (step.choices && step.choices.length) {
      choicesRow.classList.remove('hidden');
      nextRow.classList.add('hidden');
      choicesRow.innerHTML = step.choices.map((c, idx) => `
        <button class="vn-reply-btn" data-cidx="${idx}">${pick(c)}</button>
      `).join('');
      $$('.vn-reply-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.AudioEngine.playSuccess();
          activeStepIdx++;
          runCurrentChapterStep();
        });
      });
    } else {
      choicesRow.classList.add('hidden');
      nextRow.classList.remove('hidden');

      const ch = window.STORY_DATA.chapters[activeChapterId];
      const nextStep = ch.steps[activeStepIdx + 1];
      let nextLabel = t('btn_continue');
      if (nextStep && nextStep.type === 'minigame') {
        nextLabel = t('btn_enter_minigame');
      } else if (!nextStep && activeChapterId !== 'prologue') {
        nextLabel = t('btn_finish_chapter');
      }
      $('#btn-vn-next-label').textContent = nextLabel;
    }

    if (autoSpeak) {
      if (state.autoVoice) {
        window.AudioEngine.speak(line, state.lang, {
          character: charObj.id,
          onStart: () => setSpeakingVisual(true),
          onEnd: () => setSpeakingVisual(false)
        });
      } else {
        window.AudioEngine.playCharacterChime(charObj.id);
      }
    }
  }

  /* ==================== INTEGRATED MINI-GAME BEATS ==================== */
  function launchStoryMiniGame(step) {
    mgActiveType = step.game;
    mgGuideCharId = step.guide || 'princess';
    const guideChar = window.STORY_DATA.characters[mgGuideCharId];
    $('#mg-guide-img').src = assetUrl(guideChar.portrait);
    $('#mg-tag').textContent = pick(step.tag);
    hideFeedback();

    if (step.game === 'memory') {
      startMemoryGame();
      return;
    }

    mgQIndex = 0;
    if (step.game === 'math') {
      mgQuestions = generateMathBatch(state.difficulty, step.variant, step.count || 2);
    } else if (step.game === 'sel') {
      mgQuestions = generateSelBatch(step.count || 2);
    } else if (step.game === 'spidey') {
      mgQuestions = generateSpideyBatch(step.variant, step.count || 2);
    } else if (step.game === 'pattern') {
      mgQuestions = generatePatternBatch(state.difficulty, step.count || 3);
    }

    renderMiniGameQuestion(true);
  }

  function hideFeedback() {
    $('#feedback-bar').classList.add('hidden');
    $('#btn-next-q').classList.add('hidden');
  }

  function showFeedback(isSuccess, title, detail, showNext) {
    const guideChar = window.STORY_DATA.characters[mgGuideCharId];
    const bar = $('#feedback-bar');
    bar.classList.remove('hidden', 'is-tryagain');
    if (!isSuccess) bar.classList.add('is-tryagain');
    $('#feedback-avatar-img').src = assetUrl(guideChar.portrait);
    $('#feedback-title').textContent = title;
    $('#feedback-detail').textContent = detail;
    $('#btn-next-q').classList.toggle('hidden', !showNext);
    if (showNext) {
      const isLast = mgQIndex >= mgQuestions.length - 1;
      $('#btn-next-q').textContent = isLast ? t('btn_back_story') : t('btn_next');
    }
  }

  function makeNumericChoices(answer, minVal, maxVal) {
    const set = new Set([answer]);
    const offsets = [-3, -2, -1, 1, 2, 3, 4, -4];
    while (set.size < 4) {
      const c = answer + offsets[Math.floor(Math.random() * offsets.length)];
      set.add(c >= minVal && c <= maxVal + 4 ? c : randInt(minVal, Math.max(maxVal, answer + 5)));
    }
    return shuffle(Array.from(set));
  }

  function generateMathBatch(diff, variant, count) {
    const qs = [];
    for (let i = 0; i < count; i++) {
      if (variant === 'advanced' && i === count - 1 && diff !== 'easy') {
        const a = diff === 'challenge' ? randInt(8, 25) : randInt(4, 19);
        let b = diff === 'challenge' ? randInt(8, 25) : randInt(4, 19);
        if (Math.random() < 0.2) b = a;
        qs.push({ type: 'compare', a, b, answer: a > b ? '>' : a < b ? '<' : '=', options: ['>', '<', '='] });
        continue;
      }
      if (variant === 'advanced' && i === 0 && diff === 'challenge') {
        const a = randInt(4, 12), b = randInt(4, 12);
        qs.push({ type: 'missing', a, b, sum: a + b, answer: a, options: makeNumericChoices(a, 1, 20) });
        continue;
      }
      const isAdd = (variant === 'basic' && i === 0) || Math.random() < 0.5;
      if (isAdd) {
        const a = randInt(2, diff === 'easy' ? 5 : diff === 'standard' ? 10 : 16);
        const b = randInt(1, diff === 'easy' ? 5 : diff === 'standard' ? 9 : 12);
        qs.push({ type: 'add', a, b, answer: a + b, gemA: i % 2 === 0 ? '💎' : '❄️', gemB: i % 2 === 0 ? '🌸' : '⭐', options: makeNumericChoices(a + b, 1, a + b + 6) });
      } else {
        const a = randInt(diff === 'easy' ? 5 : 8, diff === 'easy' ? 10 : diff === 'standard' ? 18 : 24);
        const b = randInt(1, Math.min(a - 1, diff === 'easy' ? 4 : 8));
        qs.push({ type: 'sub', a, b, answer: a - b, gemA: i % 2 === 0 ? '💎' : '💖', options: makeNumericChoices(a - b, 0, Math.max(10, a)) });
      }
    }
    return qs;
  }

  function generateSelBatch(count) {
    const all = window.STORY_DATA.selQuestions.map((item, idx) => ({ item, idx }));
    const available = shuffle(all.filter((x) => !usedSelIndices.has(x.idx)));
    const pool = available.length >= count ? available : shuffle(all);
    return pool.slice(0, count).map((x) => {
      usedSelIndices.add(x.idx);
      return { ...x.item, shuffledOptions: shuffle(x.item.options) };
    });
  }

  function generateSpideyBatch(variant, count) {
    const pool = shuffle(window.STORY_DATA.englishWords);
    return pool.slice(0, count).map((item) => {
      if (variant === 'listen') {
        const distractors = shuffle(pool.filter((w) => w.word !== item.word)).slice(0, 3);
        return { mode: 'listen', target: item, options: shuffle([item, ...distractors]) };
      }
      const letter = item.word[item.missIdx];
      const wrong = shuffle('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter((l) => l !== letter)).slice(0, 3);
      return {
        mode: 'spell',
        target: item,
        missingLetter: letter,
        maskedWord: item.word.slice(0, item.missIdx) + '_' + item.word.slice(item.missIdx + 1),
        options: shuffle([letter, ...wrong])
      };
    });
  }

  function generatePatternBatch(diff, count) {
    const sets = [['👑', '💖', '🕸️', '⭐'], ['❄️', '🌸', '🦄', '🌈'], ['💎', '🧁', '⚡', '🪄']];
    const s0 = shuffle(sets[0]), s1 = shuffle(sets[1]);
    const qs = [
      { seq: [s0[0], s0[1], s0[0], s0[1], s0[0]], answer: s0[1], options: shuffle(s0) },
      { seq: [s1[0], s1[0], s1[1], s1[0], s1[0]], answer: s1[1], options: shuffle(s1) }
    ];
    if (diff === 'easy') {
      const st = randInt(1, 5);
      qs.push({ seq: [st, st + 1, st + 2, st + 3], answer: String(st + 4), options: makeNumericChoices(st + 4, 1, 12).map(String) });
    } else {
      const step = diff === 'standard' ? (Math.random() < 0.5 ? 2 : 5) : (Math.random() < 0.5 ? 3 : 4);
      const st = diff === 'standard' ? step : randInt(1, 4);
      const ans = st + step * 4;
      qs.push({ seq: [st, st + step, st + step * 2, st + step * 3], answer: String(ans), options: makeNumericChoices(ans, 2, ans + 8).map(String) });
    }
    return qs.slice(0, count);
  }

  function renderMiniGameQuestion(autoSpeak) {
    questionLocked = false;
    hadMistakeOnCurrentQ = false;
    hideFeedback();

    const q = mgQuestions[mgQIndex];
    const body = $('#minigame-body');

    if (mgActiveType === 'math') {
      let promptKey = 'math_prompt_add', eqText = '', helperHtml = '';
      if (q.type === 'add') {
        eqText = `${q.a} + ${q.b} = ?`;
        if (q.a + q.b <= 20) {
          helperHtml = `<div class="math-gems-helper"><div class="gem-group">${Array.from({ length: q.a }, () => `<span class="gem-item">${q.gemA}</span>`).join('')}</div><span class="gem-operator">+</span><div class="gem-group">${Array.from({ length: q.b }, () => `<span class="gem-item">${q.gemB}</span>`).join('')}</div></div>`;
        }
      } else if (q.type === 'sub') {
        promptKey = 'math_prompt_sub'; eqText = `${q.a} − ${q.b} = ?`;
        if (q.a <= 20) {
          helperHtml = `<div class="math-gems-helper"><div class="gem-group" style="max-width:460px">${Array.from({ length: q.a }, (_, idx) => `<span class="gem-item ${idx >= q.a - q.b ? 'crossed' : ''}">${q.gemA}</span>`).join('')}</div></div>`;
        }
      } else if (q.type === 'compare') {
        promptKey = 'math_prompt_cmp'; eqText = `${q.a}  ◯  ${q.b}`;
      } else {
        promptKey = 'math_prompt_miss'; eqText = `? + ${q.b} = ${q.sum}`;
      }

      mgPromptToSpeak = t(promptKey);
      $('#mg-prompt').textContent = mgPromptToSpeak;
      body.innerHTML = `
        <div class="math-visual-box">
          <div class="math-equation">${eqText}</div>
          ${helperHtml}
          ${helperHtml ? '<div id="gem-count-readout" class="gem-count-readout hidden"></div>' : ''}
        </div>
        <div class="options-grid ${q.options.length === 3 ? 'three-col' : 'four-col'}">
          ${q.options.map((opt) => `<button class="choice-btn" data-val="${opt}">${opt}</button>`).join('')}
        </div>`;

      $$('.gem-item:not(.crossed)').forEach((g) => {
        g.addEventListener('click', () => {
          g.classList.toggle('counted');
          window.AudioEngine.playPop();
          const n = $$('.gem-item.counted').length;
          const r = $('#gem-count-readout');
          if (r) { r.classList.toggle('hidden', n === 0); if (n > 0) r.textContent = `✨ ${t('math_counted')}${n}`; }
        });
      });

      $$('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (questionLocked) return;
          const val = q.type === 'compare' ? btn.dataset.val : Number(btn.dataset.val);
          if (val === q.answer) {
            onCorrectAnswer(btn, state.lang === 'zh'
              ? `答對了！答案就是 ${q.answer}，魔法水晶燈變得更閃亮囉！`
              : `Correct! The answer is ${q.answer}! The crystal chandelier sparkles!`);
          } else {
            onWrongAnswer(btn, t('try_again_math'));
          }
        });
      });

      if (autoSpeak && state.autoVoice) window.AudioEngine.speak(mgPromptToSpeak, state.lang, { character: mgGuideCharId, playChime: false });

    } else if (mgActiveType === 'sel') {
      const scenario = pick(q.prompt);
      mgPromptToSpeak = scenario;
      $('#mg-prompt').textContent = t('sel_guide_prompt');
      body.innerHTML = `
        <div class="sel-scene-card">
          <div class="teenieping-avatar-stage">
            <span class="teenieping-face" id="sel-sprite-face">${q.face}</span>
            <span class="teenieping-name-tag">${pick(q.spriteName)}</span>
          </div>
          <p class="sel-story-text">${scenario}</p>
        </div>
        <div class="options-grid wide-choices">
          ${q.shuffledOptions.map((o, idx) => `
            <button class="choice-btn sel-choice-btn" data-idx="${idx}">
              <span class="sel-choice-emoji">${o.emoji}</span>
              <span>${pick(o.text)}</span>
            </button>`).join('')}
        </div>`;

      $$('.sel-choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (questionLocked) return;
          const opt = q.shuffledOptions[Number(btn.dataset.idx)];
          if (opt.correct) {
            const face = $('#sel-sprite-face'); if (face) face.textContent = '🥰';
            onCorrectAnswer(btn, pick(q.praise));
          } else {
            onWrongAnswer(btn, t('try_again_sel'));
          }
        });
      });

      if (autoSpeak && state.autoVoice) window.AudioEngine.speak(scenario, state.lang, { character: mgGuideCharId, playChime: false });

    } else if (mgActiveType === 'spidey') {
      mgPromptToSpeak = q.target.word;
      if (q.mode === 'listen') {
        $('#mg-prompt').textContent = t('spidey_prompt_listen');
        body.innerHTML = `
          <div class="spidey-comms-box">
            <button class="spidey-listen-big" id="btn-spidey-comms">${t('spidey_listen_btn')}</button>
            <div class="spidey-hint-line">${state.difficulty === 'easy' ? `💡 ${q.target.zh}` : t('spidey_tap_hint')}</div>
          </div>
          <div class="options-grid four-col">
            ${q.options.map((o) => `
              <button class="choice-btn crate-btn" data-word="${o.word}">
                <span class="crate-emoji">${o.emoji}</span>
                <span class="crate-word">${o.word}</span>
                <span class="crate-sub">${o.zh}</span>
              </button>`).join('')}
          </div>`;
        $('#btn-spidey-comms').addEventListener('click', () => window.AudioEngine.speak(q.target.word, 'en', { force: true, character: mgGuideCharId, playChime: false }));
        $$('.crate-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (questionLocked) return;
            fireWebAnimation(btn);
            if (btn.dataset.word === q.target.word) {
              onCorrectAnswer(btn, state.lang === 'zh'
                ? `蛛絲命中！${q.target.word} 就是「${q.target.zh}」！`
                : `Web-tastic! ${q.target.word} (${q.target.zh}) rescued!`);
            } else {
              onWrongAnswer(btn, t('try_again_spidey'));
            }
          });
        });
      } else {
        $('#mg-prompt').textContent = t('spidey_prompt_spell');
        body.innerHTML = `
          <div class="spidey-comms-box">
            <span class="word-emoji-big">${q.target.emoji}</span>
            <div class="word-puzzle-display" id="word-puzzle-text">${q.maskedWord}</div>
            <div class="spidey-hint-line" style="margin-bottom:8px">${q.target.zh}</div>
            <button class="mini-speak-btn" id="btn-spidey-comms">🔊 ${q.target.word}</button>
          </div>
          <div class="options-grid four-col">
            ${q.options.map((l) => `<button class="choice-btn" data-ltr="${l}">${l}</button>`).join('')}
          </div>`;
        $('#btn-spidey-comms').addEventListener('click', () => window.AudioEngine.speak(q.target.word, 'en', { force: true, character: mgGuideCharId, playChime: false }));
        $$('.choice-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (questionLocked) return;
            fireWebAnimation(btn);
            if (btn.dataset.ltr === q.missingLetter) {
              const p = $('#word-puzzle-text'); if (p) p.textContent = q.target.word;
              onCorrectAnswer(btn, state.lang === 'zh'
                ? `太帥啦！拼出完整的 ${q.target.word}（${q.target.zh}）！`
                : `Awesome spelling! ${q.target.word}!`);
            } else {
              onWrongAnswer(btn, t('try_again_spidey'));
            }
          });
        });
      }
      if (autoSpeak) setTimeout(() => window.AudioEngine.speak(q.target.word, 'en', { force: true, character: mgGuideCharId, playChime: false }), 260);

    } else if (mgActiveType === 'pattern') {
      mgPromptToSpeak = t('pattern_prompt');
      $('#mg-prompt').textContent = mgPromptToSpeak;
      body.innerHTML = `
        <div class="bridge-track">
          ${q.seq.map((tile) => `<div class="bridge-tile">${tile}</div>`).join('')}
          <div class="bridge-tile missing" id="bridge-missing-tile">?</div>
        </div>
        <div class="options-grid four-col">
          ${q.options.map((o) => `<button class="choice-btn" data-val="${o}">${o}</button>`).join('')}
        </div>`;
      $$('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (questionLocked) return;
          if (btn.dataset.val === String(q.answer)) {
            const tile = $('#bridge-missing-tile');
            if (tile) { tile.textContent = q.answer; tile.classList.remove('missing'); tile.classList.add('filled'); }
            onCorrectAnswer(btn, state.lang === 'zh'
              ? '太神準了！彩虹橋又點亮了一段發光磚！'
              : 'Brilliant! Another Rainbow Bridge tile lit up!');
          } else {
            onWrongAnswer(btn, t('try_again_pattern'));
          }
        });
      });
      if (autoSpeak && state.autoVoice) window.AudioEngine.speak(mgPromptToSpeak, state.lang, { character: mgGuideCharId, playChime: false });
    }
  }

  function startMemoryGame() {
    memTotalPairs = state.difficulty === 'challenge' ? 8 : 6;
    memMatchedCount = 0;
    memFlipped = [];
    memLock = false;

    const chosen = shuffle(window.STORY_DATA.memoryDeck).slice(0, memTotalPairs);
    const deck = shuffle([...chosen, ...chosen]);

    mgPromptToSpeak = t('memory_prompt');
    $('#mg-prompt').textContent = mgPromptToSpeak;

    $('#minigame-body').innerHTML = `
      <div style="margin-bottom:10px"><span class="speaker-pill" id="mem-pairs-badge">${t('memory_pairs_left')}${memTotalPairs}</span></div>
      <div class="memory-grid">
        ${deck.map((c) => `
          <button class="mem-card" data-id="${c.id}" data-zh="${c.zh}" data-en="${c.en}">
            <div class="mem-card-inner">
              <div class="mem-face mem-back">✨</div>
              <div class="mem-face mem-front">
                ${c.img ? `<img src="${assetUrl(c.img)}" alt="" class="mem-char-img" />` : `<span class="mem-emoji">${c.emoji}</span>`}
                <span class="mem-label">${state.lang === 'zh' ? c.zh : c.en}</span>
              </div>
            </div>
          </button>`).join('')}
      </div>`;

    if (state.autoVoice) window.AudioEngine.speak(mgPromptToSpeak, state.lang, { character: mgGuideCharId, playChime: false });

    $$('.mem-card').forEach((cardEl) => {
      cardEl.addEventListener('click', () => {
        if (memLock || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;
        window.AudioEngine.playPop();
        cardEl.classList.add('flipped');
        memFlipped.push(cardEl);

        if (memFlipped.length === 2) {
          memLock = true;
          const [c1, c2] = memFlipped;
          if (c1.dataset.id === c2.dataset.id) {
            setTimeout(() => {
              c1.classList.add('matched');
              c2.classList.add('matched');
              memMatchedCount++;
              chapterRoundStars++;
              $('#round-stars').textContent = chapterRoundStars;
              if (state.stats[activeChapterId]) state.stats[activeChapterId].correct++;
              window.AudioEngine.playSuccess();
              window.AudioEngine.speak(state.lang === 'zh' ? c1.dataset.zh : c1.dataset.en, state.lang, { character: c1.dataset.id, playChime: false });

              $('#mem-pairs-badge').textContent = `${t('memory_pairs_left')}${memTotalPairs - memMatchedCount}`;
              memFlipped = [];
              memLock = false;

              if (memMatchedCount >= memTotalPairs) {
                setTimeout(() => {
                  activeStepIdx++;
                  runCurrentChapterStep();
                }, 750);
              }
            }, 300);
          } else {
            setTimeout(() => {
              window.AudioEngine.playTryAgain();
              c1.classList.remove('flipped');
              c2.classList.remove('flipped');
              memFlipped = [];
              memLock = false;
            }, 820);
          }
        }
      });
    });
  }

  function updateMemoryLabels() {
    $('#mg-prompt').textContent = t('memory_prompt');
    const b = $('#mem-pairs-badge');
    if (b) b.textContent = `${t('memory_pairs_left')}${memTotalPairs - memMatchedCount}`;
    $$('.mem-card').forEach((c) => {
      const l = c.querySelector('.mem-label');
      if (l) l.textContent = state.lang === 'zh' ? c.dataset.zh : c.dataset.en;
    });
  }

  function onCorrectAnswer(btnEl, msg) {
    questionLocked = true;
    btnEl.classList.add('correct');
    window.AudioEngine.playSuccess();
    chapterRoundStars += hadMistakeOnCurrentQ ? 1 : 2;
    $('#round-stars').textContent = chapterRoundStars;
    if (state.stats[activeChapterId]) state.stats[activeChapterId].correct++;
    showFeedback(true, randomPraise(), msg, true);

    const gImg = $('#mg-guide-img');
    const fImg = $('#feedback-avatar-img');
    [gImg, fImg].forEach((im) => {
      if (!im) return;
      im.classList.remove('mg-cheer', 'mg-encourage');
      void im.offsetWidth;
      im.classList.add('mg-cheer');
    });

    if (state.autoVoice) window.AudioEngine.speak(msg, state.lang, { character: mgGuideCharId, playChime: false });
  }

  function onWrongAnswer(btnEl, hint) {
    hadMistakeOnCurrentQ = true;
    btnEl.classList.add('wrong');
    btnEl.disabled = true;
    window.AudioEngine.playTryAgain();
    showFeedback(false, t('try_again_title'), hint, false);

    const gImg = $('#mg-guide-img');
    if (gImg) {
      gImg.classList.remove('mg-cheer', 'mg-encourage');
      void gImg.offsetWidth;
      gImg.classList.add('mg-encourage');
    }

    if (state.autoVoice) window.AudioEngine.speak(hint, state.lang, { character: mgGuideCharId, playChime: false });
  }

  function fireWebAnimation(el) {
    window.AudioEngine.playWebShoot();
    const r = el.getBoundingClientRect();
    const tx = r.left + r.width / 2, ty = r.top + r.height / 2;
    const line = $('#web-line-main'), imp = $('#web-impact');
    line.setAttribute('x1', window.innerWidth / 2);
    line.setAttribute('y1', window.innerHeight - 20);
    line.setAttribute('x2', tx); line.setAttribute('y2', ty); line.style.opacity = '1';
    imp.setAttribute('cx', tx); imp.setAttribute('cy', ty); imp.setAttribute('r', '26'); imp.style.opacity = '1';
    setTimeout(() => { line.style.opacity = '0'; imp.style.opacity = '0'; }, 280);
  }

  /* ==================== CHAPTER COMPLETE & CELEBRATION ==================== */
  function finishChapter() {
    const ch = window.STORY_DATA.chapters[activeChapterId];
    // Prologue flows seamlessly into Chapter 1!
    if (activeChapterId === 'prologue') {
      startChapter('princess');
      return;
    }

    const starsAwarded = Math.max(4, chapterRoundStars);
    state.totalStars += starsAwarded;
    state.worldStars[activeChapterId] = (state.worldStars[activeChapterId] || 0) + starsAwarded;
    state.crystals[activeChapterId] = true;
    if (state.stats[activeChapterId]) state.stats[activeChapterId].rounds++;

    const wPool = window.STORY_DATA.stickers.filter((s) => s.world === activeChapterId && !state.unlockedStickers.includes(s.id));
    const aPool = window.STORY_DATA.stickers.filter((s) => !state.unlockedStickers.includes(s.id));
    const unlocked = wPool[0] || aPool[0] || null;
    if (unlocked) state.unlockedStickers.push(unlocked.id);

    saveState();
    updateProgressUI();

    const isFinale = activeChapterId === 'bridge';
    $('#cel-title').textContent = isFinale ? t('cel_finale_title') : t('cel_title');
    $('#cel-subtitle').textContent = isFinale ? t('cel_finale_subtitle') : t('cel_subtitle');
    $('#cel-stars-row').textContent = '⭐'.repeat(Math.min(5, Math.max(3, Math.ceil(starsAwarded / 2))));

    $('#new-sticker-box .new-sticker-tag').textContent = unlocked ? t('new_sticker_unlocked') : t('all_stickers_unlocked');
    const vis = $('#cel-sticker-visual');
    if (unlocked && unlocked.img) {
      vis.innerHTML = `<img src="${assetUrl(unlocked.img)}" alt="" />`;
    } else {
      vis.textContent = unlocked ? unlocked.emoji : '🏆';
    }
    $('#cel-sticker-name').textContent = unlocked ? pick(unlocked) : t('app_title');

    const nextBtn = $('#btn-cel-next-ch');
    nextBtn.textContent = ch.nextChapter ? t('btn_next_chapter') : t('btn_replay_ch');

    $('#modal-celebrate').classList.remove('hidden');
    window.AudioEngine.playFanfare();
    launchConfetti();
    if (state.autoVoice) {
      window.AudioEngine.speak($('#cel-title').textContent + ' ' + $('#cel-subtitle').textContent, state.lang, { character: activeChapterId === 'teenieping' ? 'hearty' : (activeChapterId === 'spidey' ? 'spidey' : 'princess') });
    }
  }

  /* ==================== STICKER ALBUM ==================== */
  function renderStickerAlbum() {
    const total = window.STORY_DATA.stickers.length;
    $('#tray-progress').textContent = `${state.unlockedStickers.length} / ${total}`;
    $('#sticker-grid').innerHTML = window.STORY_DATA.stickers.map((s) => {
      const ok = state.unlockedStickers.includes(s.id);
      const iconHtml = !ok
        ? '<span class="sticker-slot-emoji">🔒</span>'
        : s.img
          ? `<img src="${assetUrl(s.img)}" alt="" class="sticker-slot-img" />`
          : `<span class="sticker-slot-emoji">${s.emoji}</span>`;
      return `<button class="sticker-slot-btn ${ok ? 'unlocked' : 'locked'}" data-sid="${s.id}" ${ok ? '' : 'disabled'}>${iconHtml}<span class="sticker-slot-name">${ok ? pick(s) : '???'}</span></button>`;
    }).join('');

    $$('.sticker-slot-btn.unlocked').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = window.STORY_DATA.stickers.find((x) => x.id === btn.dataset.sid);
        if (!s) return;
        window.AudioEngine.playSparkle();
        state.placedStickers.push({
          uid: Date.now() + Math.random(),
          img: s.img || null,
          emoji: s.emoji || null,
          xPct: randInt(20, 80),
          yPct: randInt(22, 78)
        });
        saveState();
        renderPlacedStickers();
      });
    });

    const bgUrl = assetUrl(state.albumBg || 'assets/scene-prologue.jpg');
    $('#sticker-stage').style.backgroundImage = `url('${bgUrl}')`;
    $$('.scene-chip').forEach((c) => c.classList.toggle('active', c.dataset.bg === state.albumBg));
    renderPlacedStickers();
  }

  function renderPlacedStickers() {
    const stage = $('#sticker-stage');
    stage.querySelectorAll('.placed-sticker').forEach((n) => n.remove());
    $('#stage-empty-hint').classList.toggle('hidden', state.placedStickers.length > 0);

    state.placedStickers.forEach((item) => {
      const el = document.createElement('div');
      el.className = 'placed-sticker' + (item.img ? '' : ' is-emoji');
      if (item.img) {
        el.innerHTML = `<img src="${assetUrl(item.img)}" alt="" class="placed-sticker-img" />`;
      } else {
        el.textContent = item.emoji || '⭐';
      }
      el.style.left = `${item.xPct}%`;
      el.style.top = `${item.yPct}%`;

      let dragging = false, lastTap = 0;
      el.addEventListener('pointerdown', (e) => {
        const now = Date.now();
        if (now - lastTap < 300) {
          state.placedStickers = state.placedStickers.filter((p) => p.uid !== item.uid);
          saveState(); window.AudioEngine.playPop(); renderPlacedStickers();
          return;
        }
        lastTap = now; dragging = true; el.setPointerCapture(e.pointerId); window.AudioEngine.playPop();
      });
      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = stage.getBoundingClientRect();
        item.xPct = Math.round(Math.max(6, Math.min(94, ((e.clientX - r.left) / r.width) * 100)) * 10) / 10;
        item.yPct = Math.round(Math.max(8, Math.min(92, ((e.clientY - r.top) / r.height) * 100)) * 10) / 10;
        el.style.left = `${item.xPct}%`;
        el.style.top = `${item.yPct}%`;
      });
      el.addEventListener('pointerup', () => { if (dragging) { dragging = false; saveState(); } });
      stage.appendChild(el);
    });
  }

  /* ==================== CONFETTI ==================== */
  function launchConfetti() {
    const canvas = $('#confetti-canvas'), ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const colors = ['#ff5fa2', '#ffd43b', '#38bdf8', '#a855f7', '#34d399', '#fb7185'];
    const pcs = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width, y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 8, h: 6 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 5, vy: 3 + Math.random() * 5.5,
      rot: Math.random() * 6.28, vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frames = 0;
    (function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pcs.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.rot += p.vrot;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (++frames < 130) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    })();
  }

  /* ==================== EVENTS & INIT ==================== */
  function bindEvents() {
    // Unlock Web Audio BGM on the very first user pointer interaction
    const firstTapUnlock = () => {
      window.AudioEngine.unlockAudio();
      document.removeEventListener('pointerdown', firstTapUnlock);
    };
    document.addEventListener('pointerdown', firstTapUnlock, { passive: true });

    $('#btn-home').addEventListener('click', () => { window.AudioEngine.playPop(); showScreen('home'); });
    $('#btn-stickers').addEventListener('click', () => { window.AudioEngine.playPop(); renderStickerAlbum(); showScreen('stickers'); });
    $('#btn-lang').addEventListener('click', () => { window.AudioEngine.playPop(); state.lang = state.lang === 'zh' ? 'en' : 'zh'; saveState(); applyI18n(); });
    $('#btn-bgm-toggle').addEventListener('click', () => {
      window.AudioEngine.unlockAudio();
      state.bgm = !state.bgm;
      window.AudioEngine.setBgm(state.bgm);
      saveState();
      syncBgmButtonUI();
      window.AudioEngine.playPop();
    });
    $('#btn-voice-toggle').addEventListener('click', () => {
      state.autoVoice = !state.autoVoice; window.AudioEngine.setVoice(state.autoVoice);
      saveState(); $('#voice-icon').textContent = state.autoVoice ? '🔊' : '🔇'; window.AudioEngine.playPop();
    });
    $('#btn-parent').addEventListener('click', () => {
      window.AudioEngine.playPop();
      const items = [
        { k: 'princess', e: '🔢', l: t('stat_math') }, { k: 'teenieping', e: '💖', l: t('stat_sel') },
        { k: 'spidey', e: '🔤', l: t('stat_eng') }, { k: 'bridge', e: '🧩', l: t('stat_logic') }
      ];
      $('#parent-stats-grid').innerHTML = items.map((it) => `
        <div class="stat-box"><span class="stat-box-emoji">${it.e}</span><div><strong>${it.l}</strong><small>${state.stats[it.k].rounds} ${t('stat_rounds_unit')}・${state.stats[it.k].correct} ${t('stat_correct_unit')}</small></div></div>
      `).join('');
      $$('.diff-btn').forEach((b) => b.classList.toggle('active', b.dataset.diff === state.difficulty));
      $('#chk-bgm').checked = state.bgm;
      $('#chk-auto-voice').checked = state.autoVoice;
      $('#chk-sfx').checked = state.sfx;
      $('#modal-parent').classList.remove('hidden');
    });

    // Home interactive tap-to-greet character portraits!
    $$('.cast-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AudioEngine.unlockAudio();
        const cid = btn.dataset.greet;
        const ch = window.STORY_DATA.characters[cid];
        if (!ch) return;
        btn.classList.remove('cast-jumping');
        void btn.offsetWidth;
        btn.classList.add('cast-jumping');
        const greetText = pick(ch.greet);
        const bubble = $('#home-cast-bubble');
        if (bubble) bubble.textContent = `${pick(ch.name)}：「${greetText}」`;
        window.AudioEngine.speak(greetText, state.lang, { force: true, character: cid });
      });
    });

    // Home
    $('#btn-start-full-story').addEventListener('click', () => { window.AudioEngine.unlockAudio(); startChapter('prologue'); });
    $$('.chapter-card').forEach((card) => {
      const go = () => { window.AudioEngine.unlockAudio(); startChapter(card.dataset.chapter); };
      card.addEventListener('click', go);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    // Theater Dialogue
    $('#btn-vn-speak').addEventListener('click', () => {
      if (!activeChapterId) return;
      const step = window.STORY_DATA.chapters[activeChapterId].steps[activeStepIdx];
      if (step && step.text) {
        window.AudioEngine.speak(pick(step.text), state.lang, {
          force: true,
          character: step.speaker || 'princess',
          onStart: () => setSpeakingVisual(true),
          onEnd: () => setSpeakingVisual(false)
        });
      }
    });
    $('#btn-vn-next').addEventListener('click', () => {
      window.AudioEngine.playPop();
      activeStepIdx++;
      runCurrentChapterStep();
    });

    // Mini-game controls
    $('#btn-mg-speak').addEventListener('click', () => {
      window.AudioEngine.speak(mgPromptToSpeak, mgActiveType === 'spidey' ? 'en' : state.lang, {
        force: true,
        character: mgGuideCharId
      });
    });
    $('#btn-next-q').addEventListener('click', () => {
      window.AudioEngine.playPop();
      mgQIndex++;
      if (mgQIndex >= mgQuestions.length) {
        activeStepIdx++;
        runCurrentChapterStep();
      } else {
        renderMiniGameQuestion(true);
      }
    });

    // Celebration modal
    $('#btn-cel-map').addEventListener('click', () => { $('#modal-celebrate').classList.add('hidden'); showScreen('home'); });
    $('#btn-cel-stickers').addEventListener('click', () => { $('#modal-celebrate').classList.add('hidden'); renderStickerAlbum(); showScreen('stickers'); });
    $('#btn-cel-next-ch').addEventListener('click', () => {
      $('#modal-celebrate').classList.add('hidden');
      const ch = window.STORY_DATA.chapters[activeChapterId];
      startChapter(ch && ch.nextChapter ? ch.nextChapter : activeChapterId);
    });

    // Sticker album
    $$('.scene-chip').forEach((c) => {
      c.addEventListener('click', () => {
        window.AudioEngine.playPop();
        state.albumBg = c.dataset.bg;
        saveState();
        $('#sticker-stage').style.backgroundImage = `url('${assetUrl(c.dataset.bg)}')`;
        $$('.scene-chip').forEach((x) => x.classList.toggle('active', x === c));
      });
    });
    $('#btn-clear-stage').addEventListener('click', () => { window.AudioEngine.playPop(); state.placedStickers = []; saveState(); renderPlacedStickers(); });
    $('#btn-magic-sparkle').addEventListener('click', () => { window.AudioEngine.playFanfare(); launchConfetti(); });

    // Parent modal
    const closeParent = () => $('#modal-parent').classList.add('hidden');
    $('#btn-close-parent').addEventListener('click', closeParent);
    $('#btn-parent-done').addEventListener('click', closeParent);
    $$('.diff-btn').forEach((b) => {
      b.addEventListener('click', () => {
        window.AudioEngine.playPop(); state.difficulty = b.dataset.diff; saveState();
        $$('.diff-btn').forEach((x) => x.classList.toggle('active', x === b));
      });
    });
    $('#chk-bgm').addEventListener('change', (e) => {
      window.AudioEngine.unlockAudio();
      state.bgm = e.target.checked;
      window.AudioEngine.setBgm(state.bgm);
      saveState();
      syncBgmButtonUI();
    });
    $('#chk-auto-voice').addEventListener('change', (e) => {
      state.autoVoice = e.target.checked; window.AudioEngine.setVoice(state.autoVoice);
      saveState(); $('#voice-icon').textContent = state.autoVoice ? '🔊' : '🔇';
    });
    $('#chk-sfx').addEventListener('change', (e) => {
      state.sfx = e.target.checked; window.AudioEngine.setSfx(state.sfx); saveState();
    });
    $('#btn-reset-progress').addEventListener('click', () => {
      if (window.confirm(t('confirm_reset'))) {
        state = clone(DEFAULT_STATE); saveState();
        window.AudioEngine.setBgm(state.bgm); window.AudioEngine.setVoice(state.autoVoice); window.AudioEngine.setSfx(state.sfx);
        applyI18n(); closeParent(); showScreen('home');
      }
    });
  }

  hydrateStaticImages();
  window.AudioEngine.setBgm(state.bgm);
  window.AudioEngine.setVoice(state.autoVoice);
  window.AudioEngine.setSfx(state.sfx);
  bindEvents();
  applyI18n();
})();
