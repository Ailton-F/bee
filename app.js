(() => {
  const PALETTE = {
    blueNeon: '#1494DF',
    blueDeep: '#10288C',
    pinkNeon: '#DD7FCB',
    textMain: '#DDD5FA',
    bgDark: '#18191A',
  };

  const SHAKESPEARE_QUOTE =
    'Duvida que as estrelas sejam fogo,\n' +
    'Duvida que o sol se mova,\n' +
    'Duvida que a verdade seja mentira,\n' +
    'Mas nunca duvides do meu amor.';

  const HEART_WHISPERS = [
    'Fique bem sempre 💙',
    'Amo ver o seu sorriso ✨',
    'Seu sorriso ilumina o meu dia',
    'Eu te amo mais a cada segundo',
    'Você fica linda sorrindo 💙',
    'Quero te ver feliz e leve',
    'Meu lugar favorito é você',
  ];

  const LANGUAGES = [
    {
      lang: 'Inglês',
      phrase: 'I love you',
      pronunciation: 'ái lâv iú',
      note: 'Em qualquer dia, quero que você fique bem e nunca esqueça o quanto o seu sorriso é lindo.',
    },
    {
      lang: 'Espanhol',
      phrase: 'Te amo',
      pronunciation: 'tê á-mo',
      note: 'Se eu pudesse escolher uma cena para guardar pra sempre, seria você sorrindo.',
    },
    {
      lang: 'Francês',
      phrase: "Je t'aime",
      pronunciation: 'jê tém',
      note: 'Mesmo no silêncio, torço para o seu coração estar sempre em paz.',
    },
    {
      lang: 'Italiano',
      phrase: 'Ti amo',
      pronunciation: 'ti á-mo',
      note: 'Seu sorriso tem o poder de transformar qualquer dia cinza em céu azul.',
    },
    {
      lang: 'Alemão',
      phrase: 'Ich liebe dich',
      pronunciation: 'írr lí-bê dírr',
      note: 'Cuide de você, fique bem e saiba que sempre tem alguém admirando o seu jeito.',
    },
    {
      lang: 'Japonês',
      phrase: '愛してる',
      pronunciation: 'a-i-shi-te-ru',
      note: 'Você sorridente é uma das coisas mais preciosas que existem para mim.',
    },
    {
      lang: 'Coreano',
      phrase: '사랑해',
      pronunciation: 'sa-rang-hê',
      note: 'Quero ser sempre um motivo a mais para esse sorriso aparecer no seu rosto.',
    },
    {
      lang: 'Grego',
      phrase: "Σ'αγαπώ",
      pronunciation: 'sa-ga-pô',
      note: 'Que a sua semana seja leve, tranquila e cheia de bons motivos para sorrir.',
    },
    {
      lang: 'Árabe',
      phrase: 'أحبك',
      pronunciation: 'u-hib-buk',
      note: 'Fique bem, meu bem. Seu bem-estar e sua alegria importam muito pra mim.',
    },
    {
      lang: 'Russo',
      phrase: 'Я тебя люблю',
      pronunciation: 'iá ti-biá liú-bliu',
      note: 'Não importa o idioma: o sentimento é sempre azul neon, forte e verdadeiro.',
    },
    {
      lang: 'Romeno',
      phrase: 'Te iubesc',
      pronunciation: 'tê iu-bêsk',
      note: 'Adoro quando você ri sem perceber e ilumina tudo ao redor.',
    },
    {
      lang: 'Turco',
      phrase: 'Seni seviyorum',
      pronunciation: 'sê-ni sê-vi-iô-rum',
      note: 'Desejo calma no seu coração e brilho nos seus olhos todos os dias.',
    },
    {
      lang: 'Sueco',
      phrase: 'Jag älskar dig',
      pronunciation: 'iág él-skar dâi',
      note: 'Mesmo longe ou perto, quero te ver bem e sempre com esse sorriso lindo.',
    },
    {
      lang: 'Filipino',
      phrase: 'Mahal kita',
      pronunciation: 'ma-hál ki-tá',
      note: 'Você é especial demais. Nunca duvide do quanto eu gosto de você sorrindo!',
    },
  ];

  const state = {
    currentScreen: 1,
    visitedScreens: new Set([1]),
    soundEnabled: true,
    heartTapCount: 0,
    whisperIndex: 0,
    discoveredLangs: new Set(),
    typingSessionId: 0,
    typingComplete: false,
    audioCtx: null,
  };

  const el = {
    canvas: document.getElementById('ambient-canvas'),
    burstLayer: document.getElementById('tap-burst-layer'),
    btnBack: document.getElementById('btn-back'),
    btnSound: document.getElementById('btn-sound'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),
    progressDots: Array.from(document.querySelectorAll('.progress-dot')),
    screens: Array.from(document.querySelectorAll('.screen')),
    heartsPlayground: document.getElementById('hearts-playground'),
    heartTapCount: document.getElementById('heart-tap-count'),
    heartTapLabel: document.getElementById('heart-tap-label'),
    btnSpawnLove: document.getElementById('btn-spawn-love'),
    floatingLoveToast: document.getElementById('floating-love-toast'),
    typedQuote: document.getElementById('typed-quote'),
    typingCursor: document.getElementById('typing-cursor'),
    quoteFooter: document.getElementById('quote-footer'),
    btnReplayTyping: document.getElementById('btn-replay-typing'),
    btnSkipTyping: document.getElementById('btn-skip-typing'),
    languageGalaxy: document.getElementById('language-galaxy'),
    langCount: document.getElementById('lang-count'),
    langTotal: document.getElementById('lang-total'),
    languageSpotlight: document.getElementById('language-spotlight'),
    btnCloseSpotlight: document.getElementById('btn-close-spotlight'),
    spotlightLang: document.getElementById('spotlight-lang'),
    spotlightPhrase: document.getElementById('spotlight-phrase'),
    spotlightPronunciation: document.getElementById('spotlight-pronunciation'),
    spotlightNote: document.getElementById('spotlight-note'),
    btnHeartShower: document.getElementById('btn-heart-shower'),
    btnFinalMessage: document.getElementById('btn-final-message'),
    finalModal: document.getElementById('final-modal'),
    finalModalBackdrop: document.getElementById('final-modal-backdrop'),
    btnModalHearts: document.getElementById('btn-modal-hearts'),
    btnRestart: document.getElementById('btn-restart'),
    btnCloseModal: document.getElementById('btn-close-modal'),
  };

  function getAudioContext() {
    if (!state.soundEnabled) return null;
    if (!state.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        state.audioCtx = new AudioCtx();
      }
    }
    if (state.audioCtx && state.audioCtx.state === 'suspended') {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function playChime(freq = 587.33, duration = 0.24, volume = 0.045) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playTypeTick() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(720 + Math.random() * 160, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.012, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function createHeartSVG(color, strokeColor) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 32 32');
    svg.setAttribute('fill', 'none');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute(
      'd',
      'M16 27.2C16 27.2 4.5 19.8 4.5 11.4C4.5 7.5 7.5 4.7 11.1 4.7C13.4 4.7 15.1 5.9 16 7.6C16.9 5.9 18.6 4.7 20.9 4.7C24.5 4.7 27.5 7.5 27.5 11.4C27.5 19.8 16 27.2 16 27.2Z'
    );
    path.setAttribute('fill', color);
    path.setAttribute('stroke', strokeColor);
    path.setAttribute('stroke-width', '1.8');
    svg.appendChild(path);
    return svg;
  }

  function spawnTapBurst(x, y, count = 7) {
    if (!el.burstLayer) return;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'burst-heart';
      const isPink = Math.random() < 0.28;
      const size = 12 + Math.random() * 14;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const dist = 34 + Math.random() * 68;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 22;

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      particle.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      particle.style.setProperty('--drot', `${((Math.random() - 0.5) * 65).toFixed(0)}deg`);
      particle.style.setProperty('--fly-dur', `${(680 + Math.random() * 420).toFixed(0)}ms`);

      const svg = createHeartSVG(
        isPink ? 'rgba(221, 127, 203, 0.72)' : 'rgba(20, 148, 223, 0.78)',
        isPink ? PALETTE.pinkNeon : PALETTE.blueNeon
      );
      svg.style.width = '100%';
      svg.style.height = '100%';
      svg.style.filter = isPink
        ? 'drop-shadow(0 0 8px rgba(221, 127, 203, 0.9))'
        : 'drop-shadow(0 0 8px rgba(20, 148, 223, 0.9))';
      particle.appendChild(svg);

      el.burstLayer.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
    }
  }

  function triggerHeartShower(total = 24) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        const x = 28 + Math.random() * (w - 56);
        const y = h * (0.22 + Math.random() * 0.55);
        spawnTapBurst(x, y, 4);
      }, i * 55);
    }
    const notes = [523.25, 659.25, 783.99, 987.77];
    notes.forEach((n, idx) => {
      setTimeout(() => playChime(n, 0.3, 0.035), idx * 95);
    });
  }

  function initAmbientCanvas() {
    const canvas = el.canvas;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(46, Math.max(24, Math.floor((width * height) / 14000)));
      particles = Array.from({ length: count }, () => createParticle());
    }

    function createParticle() {
      const rand = Math.random();
      let color = PALETTE.blueNeon;
      if (rand > 0.84) color = PALETTE.pinkNeon;
      else if (rand > 0.5) color = PALETTE.blueDeep;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.18 - Math.random() * 0.35,
        alpha: 0.2 + Math.random() * 0.55,
        pulse: Math.random() * Math.PI * 2,
        color,
      };
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      const grad = ctx.createRadialGradient(width * 0.5, height * 0.32, 10, width * 0.5, height * 0.35, Math.max(width, height) * 0.72);
      grad.addColorStop(0, 'rgba(16, 40, 140, 0.22)');
      grad.addColorStop(0.55, 'rgba(20, 148, 223, 0.05)');
      grad.addColorStop(1, 'rgba(24, 25, 26, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.025;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const alpha = p.alpha * (0.65 + 0.35 * Math.sin(p.pulse));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.r * 5.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  function spawnFloatingLoveItem(startRandomY = false) {
    if (!el.heartsPlayground) return;
    const isText = Math.random() < 0.34;
    const item = document.createElement('div');
    item.className = 'floating-love-item';

    const left = isText ? 6 + Math.random() * 62 : 6 + Math.random() * 78;
    const dur = 7.5 + Math.random() * 6.5;
    const delay = startRandomY ? -(Math.random() * dur) : -(Math.random() * 1.4);
    const scale = 0.78 + Math.random() * 0.55;
    const sway = (Math.random() - 0.5) * 44;

    item.style.left = `${left}%`;
    item.style.setProperty('--dur', `${dur.toFixed(2)}s`);
    item.style.setProperty('--delay', `${delay.toFixed(2)}s`);
    item.style.setProperty('--scale', scale.toFixed(2));
    item.style.setProperty('--sway', `${sway.toFixed(1)}px`);
    item.style.setProperty('--max-op', (0.62 + Math.random() * 0.35).toFixed(2));
    item.style.setProperty('--rot-start', `${((Math.random() - 0.5) * 16).toFixed(0)}deg`);
    item.style.setProperty('--rot-mid', `${((Math.random() - 0.5) * 18).toFixed(0)}deg`);
    item.style.setProperty('--rot-end', `${((Math.random() - 0.5) * 14).toFixed(0)}deg`);

    if (isText) {
      item.classList.add('floating-love-text');
      const labels = ['Eu te amo', 'Eu te amo 💙', 'Amo você', 'Fique bem 💙'];
      item.textContent = labels[Math.floor(Math.random() * labels.length)];
      item.style.setProperty('--size', `${(0.84 + Math.random() * 0.32).toFixed(2)}rem`);
    } else {
      const isPinkAccent = Math.random() < 0.16;
      item.classList.add('floating-neon-heart');
      if (isPinkAccent) item.classList.add('is-pink');
      const px = 32 + Math.random() * 24;
      item.style.setProperty('--size', `${px.toFixed(0)}px`);

      const svg = createHeartSVG(
        isPinkAccent ? 'rgba(221, 127, 203, 0.25)' : 'rgba(16, 40, 140, 0.42)',
        isPinkAccent ? PALETTE.pinkNeon : PALETTE.blueNeon
      );
      item.appendChild(svg);
    }

    item.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      if (item.classList.contains('is-popped')) return;
      item.classList.add('is-popped');

      state.heartTapCount += 1;
      el.heartTapCount.textContent = String(state.heartTapCount);
      el.heartTapLabel.textContent =
        state.heartTapCount === 1 ? 'toque de carinho' : 'toques de carinho';

      const whisper = HEART_WHISPERS[state.whisperIndex % HEART_WHISPERS.length];
      state.whisperIndex += 1;
      el.floatingLoveToast.textContent = whisper;

      const scaleNotes = [523.25, 587.33, 659.25, 783.99, 880];
      playChime(scaleNotes[state.heartTapCount % scaleNotes.length], 0.26, 0.05);
      spawnTapBurst(ev.clientX, ev.clientY, 10);

      setTimeout(() => {
        item.remove();
        spawnFloatingLoveItem(false);
      }, 260);
    });

    el.heartsPlayground.appendChild(item);
  }

  function populateHeartsPlayground() {
    if (!el.heartsPlayground || el.heartsPlayground.children.length > 0) return;
    for (let i = 0; i < 24; i++) {
      spawnFloatingLoveItem(true);
    }
  }

  function finishTyping(sessionId) {
    if (sessionId !== state.typingSessionId) return;
    state.typingSessionId += 1;
    state.typingComplete = true;
    el.typedQuote.textContent = SHAKESPEARE_QUOTE;
    el.typingCursor.classList.add('is-done');
    el.quoteFooter.classList.add('is-visible');
    el.btnSkipTyping.classList.add('is-hidden');
  }

  function startSlowTyping() {
    state.typingSessionId += 1;
    const sessionId = state.typingSessionId;
    state.typingComplete = false;

    el.typedQuote.textContent = '';
    el.typingCursor.classList.remove('is-done');
    el.quoteFooter.classList.remove('is-visible');
    el.btnSkipTyping.classList.remove('is-hidden');

    let index = 0;

    function typeNext() {
      if (sessionId !== state.typingSessionId) return;
      if (index >= SHAKESPEARE_QUOTE.length) {
        finishTyping(sessionId);
        playChime(783.99, 0.35, 0.04);
        return;
      }

      const ch = SHAKESPEARE_QUOTE[index];
      el.typedQuote.textContent += ch;
      index += 1;

      if (ch !== ' ' && ch !== '\n' && index % 2 === 0) {
        playTypeTick();
      }

      let delay = 62 + Math.random() * 34;
      if (ch === ',') delay = 260;
      else if (ch === '.') delay = 340;
      else if (ch === '\n') delay = 380;

      setTimeout(typeNext, delay);
    }

    setTimeout(typeNext, 420);
  }

  function buildLanguageGalaxy() {
    if (!el.languageGalaxy) return;
    el.langTotal.textContent = String(LANGUAGES.length);
    el.languageGalaxy.innerHTML = '';

    const scatterOffsets = [
      [-6, -4], [4, 5], [-3, -6], [6, 3],
      [-5, 5], [3, -4], [-4, 6], [5, -5],
      [-6, 2], [4, -6], [-2, 5], [6, -3],
      [-4, -5], [5, 4],
    ];

    LANGUAGES.forEach((entry, idx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'lang-chip';
      chip.setAttribute('role', 'listitem');
      chip.textContent = entry.phrase;
      const [sx, sy] = scatterOffsets[idx % scatterOffsets.length];
      chip.style.setProperty('--shift-x', `${sx}px`);
      chip.style.setProperty('--shift-y', `${sy}px`);
      chip.style.setProperty('--bob-dur', `${(3.8 + (idx % 4) * 0.55).toFixed(2)}s`);
      chip.style.setProperty('--bob-delay', `${((idx % 5) * -0.65).toFixed(2)}s`);

      chip.addEventListener('click', (ev) => {
        ev.stopPropagation();
        document.querySelectorAll('.lang-chip.is-selected').forEach((n) => n.classList.remove('is-selected'));
        chip.classList.add('is-selected', 'is-discovered');

        if (!state.discoveredLangs.has(entry.lang)) {
          state.discoveredLangs.add(entry.lang);
          el.langCount.textContent = String(state.discoveredLangs.size);
        }

        el.spotlightLang.textContent = entry.lang;
        el.spotlightPhrase.textContent = entry.phrase;
        el.spotlightPronunciation.textContent = `Pronúncia: "${entry.pronunciation}"`;
        el.spotlightNote.textContent = entry.note;

        el.languageSpotlight.classList.remove('is-pulsing');
        void el.languageSpotlight.offsetWidth;
        el.languageSpotlight.classList.add('is-pulsing');

        const rect = chip.getBoundingClientRect();
        spawnTapBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 9);
        const freqs = [523.25, 587.33, 659.25, 783.99, 880, 987.77];
        playChime(freqs[idx % freqs.length], 0.28, 0.045);
      });

      el.languageGalaxy.appendChild(chip);
    });
  }

  function goToScreen(targetNumber) {
    const next = Math.max(1, Math.min(4, Number(targetNumber)));
    if (next === state.currentScreen) return;

    state.currentScreen = next;
    state.visitedScreens.add(next);

    el.screens.forEach((sec) => {
      const idNum = Number(sec.id.replace('screen-', ''));
      sec.classList.toggle('is-active', idNum === next);
      if (idNum === next) sec.scrollTop = 0;
    });

    el.progressDots.forEach((dot) => {
      const dotNum = Number(dot.dataset.target);
      dot.classList.toggle('is-active', dotNum === next);
      dot.classList.toggle('is-visited', state.visitedScreens.has(dotNum));
    });

    el.btnBack.classList.toggle('is-hidden', next === 1);

    if (next === 2) {
      populateHeartsPlayground();
      playChime(659.25, 0.25, 0.04);
    } else if (next === 3) {
      startSlowTyping();
    } else if (next === 4) {
      playChime(783.99, 0.28, 0.04);
    } else {
      playChime(523.25, 0.22, 0.035);
    }
  }

  function openFinalModal() {
    el.finalModal.hidden = false;
    triggerHeartShower(22);
  }

  function closeFinalModal() {
    el.finalModal.hidden = true;
  }

  function bindEvents() {
    document.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('.floating-love-item') || ev.target.closest('.lang-chip')) return;
      spawnTapBurst(ev.clientX, ev.clientY, 6);
    });

    document.querySelectorAll('[data-next]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToScreen(Number(btn.dataset.next));
      });
    });

    el.btnBack.addEventListener('click', () => {
      if (state.currentScreen > 1) {
        goToScreen(state.currentScreen - 1);
      }
    });

    el.progressDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToScreen(Number(dot.dataset.target));
      });
    });

    el.btnSound.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      el.btnSound.setAttribute('aria-pressed', String(state.soundEnabled));
      el.iconSoundOn.classList.toggle('is-hidden', !state.soundEnabled);
      el.iconSoundOff.classList.toggle('is-hidden', state.soundEnabled);
      if (state.soundEnabled) playChime(659.25, 0.22, 0.04);
    });

    el.btnSpawnLove.addEventListener('click', () => {
      for (let i = 0; i < 6; i++) {
        spawnFloatingLoveItem(false);
      }
      playChime(880, 0.25, 0.045);
      triggerHeartShower(10);
    });

    el.btnReplayTyping.addEventListener('click', () => {
      playChime(587.33, 0.2, 0.035);
      startSlowTyping();
    });

    el.btnSkipTyping.addEventListener('click', () => {
      finishTyping(state.typingSessionId);
      playChime(783.99, 0.24, 0.04);
    });

    el.btnCloseSpotlight.addEventListener('click', () => {
      el.spotlightLang.textContent = 'Todos os idiomas';
      el.spotlightPhrase.textContent = 'Eu te amo 💙';
      el.spotlightPronunciation.textContent = '';
      el.spotlightNote.textContent =
        'Toque em qualquer idioma acima para descobrir um jeito diferente de dizer que quero você bem e sorrindo.';
      document.querySelectorAll('.lang-chip.is-selected').forEach((n) => n.classList.remove('is-selected'));
    });

    el.btnHeartShower.addEventListener('click', () => {
      triggerHeartShower(28);
    });

    el.btnFinalMessage.addEventListener('click', openFinalModal);
    el.btnCloseModal.addEventListener('click', closeFinalModal);
    el.finalModalBackdrop.addEventListener('click', closeFinalModal);

    el.btnModalHearts.addEventListener('click', () => {
      triggerHeartShower(32);
    });

    el.btnRestart.addEventListener('click', () => {
      closeFinalModal();
      goToScreen(1);
    });
  }

  initAmbientCanvas();
  buildLanguageGalaxy();
  bindEvents();
})();
