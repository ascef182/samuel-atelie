// Abertura e animação ligada à rolagem. Medidas e tempos: docs/referencia-design.md.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function cubicBezier(x1, y1, x2, y2) {
  const bx = (t) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
  const by = (t) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 30; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; }
    return by(t);
  };
}
const growEase = cubicBezier(0.88, 0.08, 0.48, 0.84);

const INK = [79, 37, 12]; // chocolate da logo (--ink)
const T = { growA: 0.592, growB: 1.488, capB: 0.942, titleA: 0.96, slideA: 1.168, slideB: 1.488, fadeA: 1.232, fadeB: 1.6, done: 1.65, shot: 2.08 };

export function initStage({ reducedMotion, media }) {
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;
  const body = document.body;
  const portraitMQ = matchMedia('(max-aspect-ratio: 1/1)');
  const nav = $('#nav'), track = $('#stage-track'), stage = $('#stage');
  const video = $('.vid video'), glow = $('.glow'), caption = $('.caption');
  const titleBlock = $('.title-block'), slotHero = $('.title-slot-hero'), slotLoader = $('.title-slot-loader');
  const note = $('.hero-note'), award = $('.award'), photoCard = $('.photo-card'), discover = $('.hero-discover'), explore = $('.explore');
  const shots = [...photoCard.querySelectorAll('.shot')];
  const panel = $('.panel'), pTitle = $('.p-title'), copyC = $('.c-center'), copyL = $('.c-left'), pDisc = $('.p-disc');
  const tileL = $('.tile-l'), tileR = $('.tile-r'), card = $('.text-card');
  const slot = (c) => panel.querySelector('.' + c);

  // Sem vídeo, o hero usa só a foto (heroFoto) e a abertura segue igual.
  const hasVideo = Boolean(media.heroVideo);
  if (hasVideo) {
    // O Safari do iPhone só toca sozinho vídeo mudo e em linha; o atributo nem sempre basta quando o src vem por script.
    video.muted = true; video.defaultMuted = true; video.playsInline = true;
    video.src = media.heroVideo;
  } else video.remove();

  let H = innerHeight, W = innerWidth, portrait = portraitMQ.matches;
  let tile = { t: 0, r: 0, b: 0, l: 0 };
  let titleOff = { x: 0, y: 0 };
  let slideX = { award: 0, photo: 0 };
  let fgBase = new Map();
  let S = {};
  let cardSlotLeft = 0;

  let lenis = null;
  if (!reducedMotion && window.Lenis) {
    // Só a roda do mouse é suavizada; no toque o celular rola do jeito nativo (syncTouch trava no iPhone).
    lenis = new window.Lenis({ lerp: 0.06, smoothWheel: true, syncTouch: false });
    lenis.stop();
  }
  const scrollY = () => (lenis ? lenis.scroll : window.scrollY);

  const intro = { started: false, t0: 0, done: reducedMotion, forced: reducedMotion, montageT0: null };
  const state = { tiltL: -12, tiltR: 12, cardK: 0, last: performance.now() };

  function measure() {
    H = innerHeight; W = innerWidth; portrait = portraitMQ.matches;
    root.style.setProperty('--vh', `${H / 100}px`);
    track.style.height = `${H + 0.91 * H}px`;
    const tw = portrait ? 0.5 * W : 0.183 * W, th = portrait ? 0.32 * H : 0.36 * H;
    const cx = 0.5 * W, cy = 0.6 * H;
    tile = { t: cy - th / 2, b: H - (cy + th / 2), l: cx - tw / 2, r: W - (cx + tw / 2) };

    const a = slotLoader.getBoundingClientRect(), b = slotHero.getBoundingClientRect();
    titleOff = { x: a.left - b.left, y: a.top - b.top };

    slideX.award = -(award.offsetLeft + award.offsetWidth + 20);
    slideX.photo = portrait ? W - photoCard.offsetLeft + 20 : -(photoCard.offsetLeft + photoCard.offsetWidth + 20);

    fgBase = new Map([note, award, photoCard, discover, explore, titleBlock].map((el) => [el, el.offsetTop + el.offsetHeight / 2]));

    const pr = panel.getBoundingClientRect();
    const rel = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height }; };
    S = {
      t1: rel(slot('s1-title')), t2: rel(slot('s2-title')),
      c1: rel(slot('s1-copy')), c2: rel(slot('s2-copy')),
      d1: rel(slot('s1-disc')), d2: rel(slot('s2-disc')),
      l1: rel(slot('s1-tl')), l2: rel(slot('s2-tl')),
      r1: rel(slot('s1-tr')), r2: rel(slot('s2-tr')),
    };
    S.discW = pDisc.offsetWidth;
    cardSlotLeft = card.offsetLeft;
  }

  // Valores da abertura no instante t (s); usados também no estado final.
  let introVals = { titleX: 0, titleY: 0, slideK: 1, fadeK: 1 };
  function applyIntro(t) {
    const grow = growEase(clamp((t - T.growA) / (T.growB - T.growA)));
    const k = 1 - grow;
    root.style.setProperty('--ct', `${tile.t * k}px`);
    root.style.setProperty('--cb', `${tile.b * k}px`);
    root.style.setProperty('--cl', `${tile.l * k}px`);
    root.style.setProperty('--cr', `${tile.r * k}px`);
    root.style.setProperty('--cr0', `${4 * k}px`);
    root.style.setProperty('--grow', grow.toFixed(4));
    glow.style.opacity = clamp(1 - grow * 1.6);
    caption.style.opacity = 1 - clamp((t - T.growA) / (T.capB - T.growA));

    const c = clamp(grow * 1.4);
    root.style.setProperty('--navc-intro', `rgb(${INK.map((v) => Math.round(lerp(v, 255, c))).join(',')})`);

    const tk = easeInOutCubic(clamp((t - T.titleA) / (T.growB - T.titleA)));
    introVals = {
      titleX: titleOff.x * (1 - tk), titleY: titleOff.y * (1 - tk),
      slideK: easeOutCubic(clamp((t - T.slideA) / (T.slideB - T.slideA))),
      fadeK: easeOutCubic(clamp((t - T.fadeA) / (T.fadeB - T.fadeA))),
    };
  }

  function updateMontage(now) {
    if (intro.montageT0 === null) return;
    const el = (now - intro.montageT0) / 1000;
    if (el < 0) return;
    const idx = Math.floor(el / T.shot) % shots.length;
    const local = el % T.shot;
    shots.forEach((s, i) => s.classList.toggle('on', i === idx));
    shots[idx].querySelector('.ph').style.setProperty('--k', (1 + (reducedMotion ? 0 : 0.06 * (local / T.shot))).toFixed(4));
  }

  function fg(el, x, y, opIntro, s) {
    // Normalizado para valer 1 sem rolagem (elementos altos, como a nota, começariam borrados).
    const raw = (fgBase.get(el) - s - 0.1 * H) / (0.32 * H);
    const raw0 = (fgBase.get(el) - 0.1 * H) / (0.32 * H);
    const o = raw0 >= 1 ? clamp(raw) : clamp(raw / Math.max(raw0, 0.05));
    el.style.translate = `${x}px ${y - s}px`;
    el.style.opacity = (opIntro * o).toFixed(3);
    el.style.filter = o < 1 ? `blur(${((1 - o) * 9).toFixed(2)}px)` : '';
    el.style.visibility = opIntro * o <= 0.001 ? 'hidden' : '';
  }

  function applyScroll(dt) {
    const raw = scrollY();
    const s = clamp(raw, 0, 0.91 * H);
    const f = reducedMotion ? 1 : 1 - Math.pow(1 - 0.14, dt * 60);

    panel.style.transform = `translateY(${Math.max(H - s, 0.09 * H)}px)`;

    const iv = introVals;
    fg(note, 0, 12 * (1 - iv.fadeK), iv.fadeK, s);
    fg(discover, 0, 12 * (1 - iv.fadeK), iv.fadeK, s);
    fg(award, slideX.award * (1 - iv.slideK), 0, 1, s);
    fg(photoCard, slideX.photo * (1 - iv.slideK), 0, 1, s);
    fg(explore, 0, 0, 1, s);
    fg(titleBlock, iv.titleX, iv.titleY, 1, s);

    const g = clamp((s - 0.375 * H) / (0.535 * H));
    const sc0 = S.t1.h / S.t2.h;
    pTitle.style.transform = `translate(${lerp(S.t1.x, S.t2.x, g)}px, ${lerp(S.t1.y, S.t2.y, g)}px) scale(${lerp(sc0, 1, g)})`;
    const cx = lerp(S.c1.x, S.c2.x, g), cy = lerp(S.c1.y, S.c2.y, g);
    copyC.style.transform = copyL.style.transform = `translate(${cx}px, ${cy}px)`;
    const fade = clamp((g - 0.38) / 0.08);
    copyC.style.opacity = 1 - fade; copyL.style.opacity = fade;
    copyC.setAttribute('aria-hidden', fade > 0.5); copyL.setAttribute('aria-hidden', fade <= 0.5);
    pDisc.style.transform = `translate(${lerp(S.d1.x - S.discW / 2, S.d2.x, g)}px, ${lerp(S.d1.y, S.d2.y, g)}px)`;

    for (const [el, a, b] of [[tileL, S.l1, S.l2], [tileR, S.r1, S.r2]]) {
      el.style.left = `${lerp(a.x, b.x, g)}px`; el.style.top = `${lerp(a.y, b.y, g)}px`;
      el.style.width = `${lerp(a.w, b.w, g)}px`; el.style.height = `${lerp(a.h, b.h, g)}px`;
    }
    state.tiltL += (-12 * (1 - g) - state.tiltL) * f;
    state.tiltR += (12 * (1 - g) - state.tiltR) * f;
    tileL.style.transform = `rotate(${state.tiltL.toFixed(3)}deg)`;
    tileR.style.transform = `rotate(${state.tiltR.toFixed(3)}deg)`;

    state.cardK += (clamp((g - 0.3) / 0.6) - state.cardK) * f;
    card.style.transform = `translateX(${(1 - easeOutCubic(state.cardK)) * (W - cardSlotLeft + 30)}px)`;

    // Depois do palco, o nav ganha fundo creme e texto tinta.
    const solid = raw > 0.91 * H + 2;
    nav.classList.toggle('solid', solid);
    root.style.setProperty('--navc', solid ? 'rgb(79,37,12)' : 'var(--navc-intro)');
  }

  function start() {
    if (intro.started) return;
    intro.started = true;
    intro.t0 = performance.now();
    intro.montageT0 = intro.t0 + T.slideA * 1000;
    body.classList.remove('pre');
    if (hasVideo) playVideo();
  }

  // Se o vídeo não toca (iPhone em economia de bateria bloqueia vídeo automático), ele some e
  // fica a foto da vela acesa que está por baixo, em vez de congelar no primeiro quadro.
  const poster = $('.vid .poster');
  if (hasVideo && media.heroFinal) new Image().src = media.heroFinal; // já carregada se precisar

  function showPoster() {
    if (video.ended || video.dataset.fallback) return;
    video.dataset.fallback = '1';
    video.pause();
    if (media.heroFinal) poster.style.backgroundImage = `url("${media.heroFinal}")`;
    const hide = () => { video.style.transition = 'opacity .4s'; video.style.opacity = '0'; };
    if (!media.heroAnim) return hide();
    // Toca a mesma abertura como imagem animada (uma vez só); se não chegar em 4 s, fica a vela.
    const anim = new Image();
    anim.className = 'hero-anim';
    anim.alt = '';
    const giveUp = setTimeout(hide, 4000);
    anim.onload = () => { clearTimeout(giveUp); video.after(anim); hide(); };
    anim.onerror = () => { clearTimeout(giveUp); hide(); };
    anim.src = media.heroAnim;
  }

  function playVideo() {
    video.play().catch(() => {
      // Rede lenta: o vídeo ainda não carregou; tenta de novo quando chegar.
      if (video.readyState < 3) video.addEventListener('canplay', () => video.play().catch(showPoster), { once: true });
      else showPoster();
    });
    // Rede é lenta demais ou o navegador segurou o play sem avisar: depois de 3 s parado, mostra a foto.
    setTimeout(() => { if (video.currentTime < 0.2) showPoster(); }, 3000);
  }

  function finishIntro() {
    if (intro.done) return;
    if (!intro.started) start();
    intro.forced = true;
    intro.done = true;
    applyIntro(10);
    lenis?.start();
  }

  function frame(now) {
    const dt = Math.min(0.1, (now - state.last) / 1000);
    state.last = now;
    lenis?.raf(now);
    if (intro.started && !intro.forced) {
      const t = (now - intro.t0) / 1000;
      applyIntro(t);
      if (t >= T.done) { intro.done = true; intro.forced = true; lenis?.start(); }
    }
    updateMontage(now);
    applyScroll(dt);
    requestAnimationFrame(frame);
  }

  function targetY(hash) {
    if (hash === '#topo') return 0;
    if (hash === '#historia') return 0.91 * H;
    const el = document.querySelector(hash);
    return el ? el.getBoundingClientRect().top + window.scrollY : 0;
  }

  function scrollTo(hash, { immediate = false } = {}) {
    finishIntro();
    const y = hash === '#explorar' ? 0.375 * H : targetY(hash);
    if (lenis) lenis.scrollTo(y, { immediate: immediate || reducedMotion, force: true });
    else window.scrollTo({ top: y, behavior: immediate || reducedMotion ? 'auto' : 'smooth' });
  }

  // Montagem inicial
  history.scrollRestoration = 'manual';
  measure();
  applyIntro(reducedMotion ? 10 : 0);
  body.classList.add('ready');

  if (reducedMotion) {
    body.classList.remove('pre');
    intro.started = true;
    intro.montageT0 = performance.now();
    if (hasVideo) video.addEventListener('loadedmetadata', () => { video.currentTime = Math.max(0, video.duration - 0.05); }, { once: true });
  } else if (hasVideo) {
    const failsafe = setTimeout(start, 2500);
    video.addEventListener('canplay', () => { clearTimeout(failsafe); start(); }, { once: true });
  } else {
    const img = new Image();
    const failsafe = setTimeout(start, 2500);
    img.onload = img.onerror = () => { clearTimeout(failsafe); start(); };
    img.src = media.heroFoto;
  }

  // No celular, tocar na tela durante a abertura termina a animação e libera a rolagem.
  addEventListener('touchstart', () => { if (!intro.done) finishIntro(); }, { once: true, passive: true });

  const hash = location.hash;
  if (['#modelos', '#contato', '#historia'].includes(hash)) {
    finishIntro();
    requestAnimationFrame(() => scrollTo(hash, { immediate: true }));
    // Link compartilhado abre na seção; limpa o endereço para o reload não voltar a ela.
    history.replaceState(null, '', location.pathname + location.search);
  } else {
    window.scrollTo(0, 0);
  }

  // #stage corta o excesso, mas o navegador ainda o rola ao focar algo fora da tela.
  stage.addEventListener('scroll', () => { stage.scrollTop = 0; stage.scrollLeft = 0; });
  // Teclado: focar algo do painel leva a página até a grade, onde tudo está visível.
  panel.addEventListener('focusin', () => {
    if (scrollY() < 0.91 * H - 1) scrollTo('#historia', { immediate: true });
  });

  // Só remede quando a largura muda ou a altura muda de verdade: no celular, a barra
  // do navegador muda innerHeight em ~100px e remedir faria a página pular.
  let lastW = W, lastH = H;
  let pending = false;
  const onResize = () => {
    if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 160) return;
    lastW = innerWidth; lastH = innerHeight;
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      measure();
      if (intro.forced) applyIntro(10);
      lenis?.resize?.();
    });
  };
  addEventListener('resize', onResize);
  addEventListener('orientationchange', onResize);

  requestAnimationFrame(frame);
  return { lenis, finishIntro, scrollTo };
}
