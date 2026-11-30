/* ==========================================================================
   拾光志 · THE BIRTHDAY EDITION
   Interactive Script: Lightbox, Nocturnal Starlight, Candle Wish Ritual, Music Box
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. CURATED PLATE CATALOG
     ------------------------------------------------------------------------ */
  const PLATES = [
    {
      src: './images/plate-01-breeze.jpg',
      code: 'PLATE 01 / 07',
      title: '风起湖畔 · Chasing the Breeze',
      desc: '蔚蓝天幕与群山湖水间，轻纱随风舒展，愿你永远自在如风。'
    },
    {
      src: './images/plate-02-steps.jpg',
      code: 'PLATE 02 / 07',
      title: '拾级而上 · Stillness in Motion',
      desc: '层叠石阶与素雅亚麻，喧闹之外，自带清风与从容分寸。'
    },
    {
      src: './images/plate-03-lake.jpg',
      code: 'PLATE 03 / 07',
      title: '暮色湖光 · Golden Hour by the Water',
      desc: '天色将晚未晚，湖面揉碎微光，把夏末的温柔都收进眼底。'
    },
    {
      src: './images/plate-04-courtyard.jpg',
      code: 'PLATE 04 / 07',
      title: '绿荫慢茶 · Courtyard Afternoon',
      desc: '翠绿芭蕉与木格窗影，把寻常午后过成胶片里的慢时光。'
    },
    {
      src: './images/plate-05-skyline.jpg',
      code: 'PLATE 05 / 07',
      title: '云端掠影 · Above the Skyline',
      desc: '一抹孔雀蓝与银色流光，立于城市云端，利落又明媚。'
    },
    {
      src: './images/plate-06-warmth.jpg',
      code: 'PLATE 06 / 07',
      title: '暖灯与温柔 · Rose Knit & Fairy Glow',
      desc: '窗外夜色微凉，屋里暖灯亮起，愿你每个夜晚都有好梦相伴。'
    },
    {
      src: './images/plate-07-starlight-2025.jpg',
      code: 'PLATE 07 / 07',
      title: '2025 生日夜 · Beneath the Starlight',
      desc: '从 2025 年的满室星光，走到 2026 年更耀眼的新岁序章。'
    }
  ];

  /* ------------------------------------------------------------------------
     2. SUBTLE EDITORIAL REVEAL ON SCROLL
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealNodes.length) {
    document.documentElement.classList.add('js-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealNodes.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. ARCHIVAL LIGHTBOX VIEWER (KEYBOARD + TOUCH SWIPE)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentPlate = 0;
  let lastTrigger = null;
  let touchStartX = 0;

  function renderLightbox(index) {
    currentPlate = (index + PLATES.length) % PLATES.length;
    const item = PLATES[currentPlate];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCounter.textContent = item.code;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
  }

  function openLightbox(index, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-plate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-plate'));
      if (!Number.isNaN(idx)) openLightbox(idx, btn);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => renderLightbox(currentPlate - 1));
  lightboxNext.addEventListener('click', () => renderLightbox(currentPlate + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target && e.target.getAttribute('data-close') === 'true') {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentPlate - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentPlate + 1);
  });

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) {
      renderLightbox(dx > 0 ? currentPlate - 1 : currentPlate + 1);
    }
  }, { passive: true });

  /* ------------------------------------------------------------------------
     4. GENTLE WEB AUDIO MUSIC BOX (HAPPY BIRTHDAY CELESTA MELODY)
     ------------------------------------------------------------------------ */
  const musicToggle = document.getElementById('musicToggle');
  let audioCtx = null;
  let isPlayingMusic = false;
  let melodyTimer = null;
  let noteCursor = 0;

  // Happy Birthday melody in warm F major (frequency in Hz, duration in ms)
  const BIRTHDAY_MELODY = [
    [261.63, 340], [261.63, 210], [293.66, 520], [261.63, 520], [349.23, 520], [329.63, 920],
    [261.63, 340], [261.63, 210], [293.66, 520], [261.63, 520], [392.00, 520], [349.23, 920],
    [261.63, 340], [261.63, 210], [523.25, 520], [440.00, 520], [349.23, 520], [329.63, 520], [293.66, 860],
    [466.16, 340], [466.16, 210], [440.00, 520], [349.23, 520], [392.00, 520], [349.23, 1100]
  ];

  function ensureAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playMusicBoxTone(freq, durationSec = 1.15, gainPeak = 0.055) {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle bell-like octave harmonic
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    overGain.gain.setValueAtTime(0.0001, now);
    overGain.gain.exponentialRampToValueAtTime(gainPeak * 0.16, now + 0.015);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.45);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.05);
    overtone.stop(now + durationSec + 0.05);
  }

  function playWishChime() {
    // Warm ascending champagne chord on blowing out the candle
    const chord = [349.23, 440.0, 523.25, 659.25, 698.46];
    chord.forEach((f, idx) => {
      setTimeout(() => playMusicBoxTone(f, 1.8, 0.048), idx * 95);
    });
  }

  function scheduleNextNote() {
    if (!isPlayingMusic) return;
    const [freq, waitMs] = BIRTHDAY_MELODY[noteCursor];
    playMusicBoxTone(freq, Math.max(0.9, waitMs / 650), 0.05);
    noteCursor = (noteCursor + 1) % BIRTHDAY_MELODY.length;
    melodyTimer = window.setTimeout(scheduleNextNote, waitMs);
  }

  function stopMusic() {
    isPlayingMusic = false;
    window.clearTimeout(melodyTimer);
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.querySelector('.audio-label').textContent = '八音盒';
  }

  musicToggle.addEventListener('click', () => {
    if (isPlayingMusic) {
      stopMusic();
    } else {
      ensureAudioContext();
      isPlayingMusic = true;
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.querySelector('.audio-label').textContent = '轻响中';
      scheduleNextNote();
    }
  });

  /* ------------------------------------------------------------------------
     5. SUBTLE NOCTURNAL STARLIGHT CANVAS (INSIDE CHAPTER 03)
     ------------------------------------------------------------------------ */
  const starCanvas = document.getElementById('starfieldCanvas');
  const nocturneSection = document.getElementById('nocturne');

  if (starCanvas && nocturneSection && !prefersReducedMotion) {
    const sCtx = starCanvas.getContext('2d');
    let stars = [];
    let starRaf = null;
    let isStarVisible = false;

    function initStars() {
      const rect = nocturneSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      starCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
      starCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(72, Math.floor((rect.width * rect.height) / 14000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        r: Math.random() * 1.25 + 0.35,
        baseAlpha: Math.random() * 0.45 + 0.14,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.004
      }));
    }

    function drawStars() {
      if (!isStarVisible) return;
      const w = starCanvas.clientWidth;
      const h = starCanvas.clientHeight;
      sCtx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.phase += s.speed;
        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.22;
        sCtx.beginPath();
        sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(243, 232, 206, ${Math.max(0.05, alpha)})`;
        sCtx.fill();
      }
      starRaf = window.requestAnimationFrame(drawStars);
    }

    initStars();
    window.addEventListener('resize', initStars);

    if ('IntersectionObserver' in window) {
      const starObserver = new IntersectionObserver(
        (entries) => {
          isStarVisible = entries[0].isIntersecting;
          if (isStarVisible) {
            if (!starRaf) drawStars();
          } else if (starRaf) {
            window.cancelAnimationFrame(starRaf);
            starRaf = null;
          }
        },
        { threshold: 0.05 }
      );
      starObserver.observe(nocturneSection);
    } else {
      isStarVisible = true;
      drawStars();
    }
  }

  /* ------------------------------------------------------------------------
     6. CHAMPAGNE GOLD CELEBRATION SHOWER (MINIMALIST FINE CONFETTI)
     ------------------------------------------------------------------------ */
  const celebrationCanvas = document.getElementById('celebrationCanvas');
  const cCtx = celebrationCanvas ? celebrationCanvas.getContext('2d') : null;
  let particles = [];
  let celebrationRaf = null;

  function resizeCelebration() {
    if (!celebrationCanvas || !cCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    celebrationCanvas.width = window.innerWidth * dpr;
    celebrationCanvas.height = window.innerHeight * dpr;
    cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCelebration();
  window.addEventListener('resize', resizeCelebration);

  function launchChampagneShower() {
    if (!cCtx || prefersReducedMotion) return;
    const palette = ['#E5C993', '#F7F4EE', '#C89F5E', '#D8A2AE', '#8AB4D4'];
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.45;

    for (let i = 0; i < 88; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.5 + 1.8;
      particles.push({
        x: cx + (Math.random() - 0.5) * 120,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        w: Math.random() * 5 + 2.5,
        h: Math.random() * 3 + 1.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: Math.random() * 0.007 + 0.006
      });
    }

    if (!celebrationRaf) {
      const step = () => {
        cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        particles = particles.filter((p) => p.life > 0.02);

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.11;
          p.vx *= 0.99;
          p.rot += p.vrot;
          p.life -= p.decay;

          cCtx.save();
          cCtx.translate(p.x, p.y);
          cCtx.rotate(p.rot);
          cCtx.globalAlpha = Math.max(0, p.life);
          cCtx.fillStyle = p.color;
          cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          cCtx.restore();
        }

        if (particles.length > 0) {
          celebrationRaf = window.requestAnimationFrame(step);
        } else {
          cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          celebrationRaf = null;
        }
      };
      celebrationRaf = window.requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE BIRTHDAY CANDLE & LOCAL WISH KEEPSAKE
     ------------------------------------------------------------------------ */
  const candleStage = document.getElementById('candleStage');
  const candleButton = document.getElementById('candleButton');
  const blowBtn = document.getElementById('blowBtn');
  const relightBtn = document.getElementById('relightBtn');
  const ritualPrompt = document.getElementById('ritualPrompt');
  const blessingReveal = document.getElementById('blessingReveal');

  const wishForm = document.getElementById('wishForm');
  const wishInput = document.getElementById('wishInput');
  const wishSavedMsg = document.getElementById('wishSavedMsg');
  const WISH_STORAGE_KEY = 'sister_birthday_wish_2026';

  function loadSavedWish() {
    try {
      const saved = window.localStorage.getItem(WISH_STORAGE_KEY);
      if (saved) {
        wishInput.value = saved;
        wishSavedMsg.textContent = `已封存你的 2026 心愿：「${saved}」`;
      }
    } catch (_) {
      // Ignore storage errors in private mode
    }
  }

  loadSavedWish();

  function blowOutCandle() {
    if (candleStage.getAttribute('data-state') === 'blown') return;

    candleStage.setAttribute('data-state', 'blown');
    ritualPrompt.textContent = '烛火轻散，愿你 2026 年的每一个心愿都能如期抵达。';
    blowBtn.hidden = true;
    relightBtn.hidden = false;
    blessingReveal.hidden = false;

    playWishChime();
    launchChampagneShower();
  }

  function relightCandle() {
    candleStage.setAttribute('data-state', 'lit');
    ritualPrompt.textContent = '烛光已重新点亮，再许一个闪闪发光的愿望吧。';
    blowBtn.hidden = false;
    relightBtn.hidden = true;
  }

  candleButton.addEventListener('click', () => {
    if (candleStage.getAttribute('data-state') === 'lit') {
      blowOutCandle();
    } else {
      relightCandle();
    }
  });

  blowBtn.addEventListener('click', blowOutCandle);
  relightBtn.addEventListener('click', relightCandle);

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = wishInput.value.trim();
    if (!val) {
      wishSavedMsg.textContent = '先写下一句属于今年的小心愿吧。';
      return;
    }
    try {
      window.localStorage.setItem(WISH_STORAGE_KEY, val);
    } catch (_) {
      // Fallback if storage unavailable
    }
    wishSavedMsg.textContent = `心愿已封存于 2026.11.30：「${val}」`;
    launchChampagneShower();
  });
})();
