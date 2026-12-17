// Controlador da abertura animada: vídeo guiado por rolagem, recorte no canvas e fallback.
(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const config = LYKEV;
  const wrap = $('.journey'), stage = $('.hero'), book = $('#book');
  $('.cut img').src = config.poster;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const waiting = $('.wait .label'), retry = $('.retry');
  const clamp = n => Math.max(0, Math.min(1, n));
  const ramp = (lo, hi, p) => {
    const t = clamp((p - lo) / (hi - lo));
    return t * t * (3 - 2 * t);
  };
  const prop = (name, value) => stage.style.setProperty(name, value);

  // Mede exclusivamente a faixa inicial. O conteúdo seguinte não altera o vídeo.
  const start = () => wrap.getBoundingClientRect().top + window.scrollY;
  const span = () => Math.max(1, wrap.offsetHeight - stage.offsetHeight);
  const chapterNav = $('.chapter-nav');
  const scrollToY = top => window.scrollTo({ top, behavior: isStatic ? 'auto' : 'smooth' });

  let scene = -1, target = 0, position = 0, duration = 0;
  let raf = 0, previous = 0, observer, nativeScroll = false, lastSeek = -1;
  let source = '', generation = 0, slowTimer, stallTimer, objectURL, fetching = false;
  let isStatic = motion.matches;

  // Inicialização dos módulos de interface e partículas.
  window.LYKEV_UI.initDialogs(config);
  window.LYKEV_UI.initLineReveal();
  const { goToSection } = window.LYKEV_UI.initReadingNav({ wrap, chapterNav, start, clamp, scrollToY });

  const embers = window.LYKEV_PARTICLES.createHeroEmbers({
    stage,
    config,
    finePointer,
    getIsStatic: () => isStatic,
    getPosition: () => position,
    setProp: prop
  });
  window.LYKEV_PARTICLES.initReadingDust({ chapterNav, motion, finePointer });
  window.LYKEV_UI.initCardEffects({ finePointer, motion, getIsStatic: () => isStatic });
  window.LYKEV_UI.initPerceptionTabs();
  window.LYKEV_UI.initReveals({
    stage,
    onStageVisibility: visible => embers.setVisible(visible)
  });

  /* Contornos medidos no MP4 de 24 fps, em coordenadas de 960 × 540.
     O recorte e o quadro são desenhados juntos para evitar um contorno atrasado
     em mudanças rápidas de direção. O vídeo continua sendo a única fonte. */
  const outlines = window.LYKEV_OUTLINES || [];
  const surface = $('.silhouette');
  const ink = surface.getContext('2d');
  const cut = $('.cut');
  let painted = -1;
  let canReadFrame = typeof VideoFrame === 'function';

  function paintBook() {
    if (isStatic || book.readyState < 2 || book.seeking) return;
    let frame;
    if (ink && canReadFrame) {
      try { frame = new VideoFrame(book); }
      catch { canReadFrame = false; } // Ex.: arquivos locais sem origem HTTP.
    }
    try {
      const time = frame ? frame.timestamp / 1e6 : book.currentTime;
      const i = Math.min(outlines.length - 1, Math.max(0, Math.floor(time * config.fps + 0.0001)));
      if (i === painted) return;
      const coords = outlines[i];
      if (ink) {
        ink.clearRect(0, 0, surface.width, surface.height);
        ink.save();
        try {
          ink.scale(surface.width / 960, surface.height / 540);
          ink.beginPath();
          for (let j = 0; j < coords.length; j += 2) ink.lineTo(coords[j], coords[j + 1]);
          ink.closePath();
          ink.clip();
          ink.drawImage(frame || book, 0, 0, 960, 540);
        } finally { ink.restore(); }
      } else {
        const vertices = [];
        for (let j = 0; j < coords.length; j += 2) {
          vertices.push(coords[j] / 9.6 + '% ' + coords[j + 1] / 5.4 + '%');
        }
        book.style.clipPath = 'polygon(' + vertices.join(',') + ')';
        cut.classList.add('direct');
      }
      painted = i;
      surface.dataset.frame = i;
      stage.classList.add('has-frame');
    } finally { frame?.close(); }
  }

  /* Scroll → tempo. A cena lê o quadro solicitado, inclusive no retorno. */
  function render(p) {
    // A capa começa a girar em 2 s. A página dupla ocupa 4 a 12 s.
    const spread = ramp(0.11, 0.255, p) * (1 - ramp(0.785, 0.886, p));
    prop('--spread', spread.toFixed(4));
    prop('--depth', (ramp(0, 0.5, p) * (1 - ramp(0.81, 1, p))).toFixed(4));
    prop('--resolve', ramp(0.82, 1, p).toFixed(4));
    prop('--p', p.toFixed(5));
    prop('--cover-copy', (1 - ramp(0.16, 0.22, p)).toFixed(4));
    prop('--second-copy', (ramp(0.17, 0.23, p) * (1 - ramp(0.44, 0.50, p))).toFixed(4));
    prop('--middle-copy', (ramp(0.47, 0.53, p) * (1 - ramp(0.81, 0.87, p))).toFixed(4));
    prop('--last-copy', ramp(0.84, 0.90, p).toFixed(4));
    $('.scene-last').inert = p < 0.90 || isStatic;
    $('#scene-continue').tabIndex = p >= 0.90 && !isStatic ? 0 : -1;

    const next = p < 0.208 ? 0 : p < 0.5 ? 1 : p < 0.85 ? 2 : 3;
    if (next !== scene) {
      scene = next;
      $('#number').textContent = String(scene + 1).padStart(2, '0');
      $('.chapter').textContent = config.chapters[scene];
      const cards = document.querySelectorAll('.sx-panel');
      cards[0].classList.toggle('lit', scene === 3);
      cards[1].classList.toggle('lit', scene === 2);
      if (!isStatic && p > 0) {
        $('.chapter').animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
          { duration: 440, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
    }

    $('#progress').setAttribute('aria-valuenow', Math.round(100 * p));
    const end = p >= 0.999;
    if (stage.classList.contains('end') !== end) {
      stage.classList.toggle('end', end);
      $('.hint .label').textContent = end ? 'Conheça a história' : 'Role para folhear';
    }
  }

  function requestPosition(p) {
    if (isStatic) return;
    target = clamp(p);
    $('#prev').disabled = target < 0.001;
    $('#next').disabled = target >= 0.999;
    schedule();
  }

  function schedule() {
    if (!raf && !isStatic) raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    raf = 0;
    if (isStatic) return;
    const dt = previous ? Math.min(now - previous, 64) : 16;
    previous = now;
    const k = 1 - Math.exp(-dt / config.motion.smoothingMs);
    position += (target - position) * k;
    if (Math.abs(position - target) < 0.00085) position = target;

    // Não empilha pedidos enquanto o decodificador procura o quadro anterior.
    if (duration && !book.seeking && !fetching) {
      const time = Math.min(position * duration, duration - 0.5 / config.fps);
      const settled = position === target;
      if (Math.abs(time - lastSeek) > (settled ? 0.0001 : 0.6 / config.fps)) {
        lastSeek = time;
        if (Math.abs(book.currentTime - time) > 0.0001) {
          book.currentTime = time;
          if (Math.abs(book.currentTime - time) > 0.09 && book.readyState >= 2) bufferLocally();
        }
      }
    }

    if (!duration || !book.seeking) render(position);
    if (position !== target) schedule();
    else previous = 0;
  }

  book.addEventListener('seeked', () => {
    if (!duration || isStatic) return;
    paintBook();
    render(book.currentTime > duration - 1 / config.fps ? 1 : clamp(book.currentTime / duration));
    schedule();
  });
  book.addEventListener('play', () => book.pause());

  /* Carregamento progressivo, reabertura pelo original e fallback estático.
     Servidores simples que não oferecem Range podem precisar de uma URL de Blob. */
  function clearTimers() {
    clearTimeout(slowTimer);
    clearTimeout(stallTimer);
  }

  function loadVideo(url) {
    clearTimers();
    generation++;
    source = url;
    duration = 0;
    lastSeek = -1;
    painted = -1;
    fetching = false;
    book.muted = true;
    book.playsInline = true;
    book.pause();
    book.src = url;
    book.load();
    slowTimer = setTimeout(() => { waiting.hidden = false; }, 1800);
    stallTimer = setTimeout(onFailure, 22000);
  }

  function onFailure() {
    if (isStatic || !source) return;
    if (source === config.video) { loadVideo(config.original); return; }
    setStatic(true);
    retry.hidden = false;
  }

  async function bufferLocally() {
    if (fetching || source.startsWith('blob:') || location.protocol === 'file:') return;
    const id = generation;
    fetching = true;
    try {
      const response = await fetch(source);
      if (!response.ok) throw new Error('MP4 ' + response.status);
      const data = await response.blob();
      if (id !== generation) return;
      objectURL = URL.createObjectURL(data);
      loadVideo(objectURL);
    } catch {
      if (id === generation) onFailure();
    }
  }

  book.addEventListener('loadedmetadata', () => {
    if (isStatic) return;
    if (!Number.isFinite(book.duration) || book.duration <= 0) { onFailure(); return; }
    duration = book.duration;
    book.pause();
    schedule();
  });

  book.addEventListener('loadeddata', () => {
    if (isStatic) return;
    clearTimers();
    waiting.hidden = true;
    paintBook();
    if (!book.seekable.length || book.seekable.end(book.seekable.length - 1) < duration - 0.1) bufferLocally();
    schedule();
  });

  book.addEventListener('error', onFailure);
  $('.cut img').addEventListener('error', function () {
    if (!this.src.endsWith('capa-fallback.webp')) {
      this.style.clipPath = 'none';
      this.src = config.fallbackPoster;
      this.style.height = '77%';
      this.style.top = '9.5%';
    }
  });

  /* O sticky fixa a única seção. GSAP e a alternativa nativa usam o mesmo eixo. */
  function readScroll() { requestPosition((window.scrollY - start()) / span()); }

  function bindScroll() {
    if (isStatic) return;
    if (window.gsap && window.ScrollTrigger && !observer) {
      gsap.registerPlugin(ScrollTrigger);
      window.removeEventListener('scroll', readScroll);
      nativeScroll = false;
      const driver = { p: 0 };
      observer = gsap.to(driver, {
        p: 1, duration: 1, ease: 'none', onUpdate: () => requestPosition(driver.p),
        scrollTrigger: {
          trigger: wrap, start: 'top top', end: () => '+=' + span(), scrub: true,
          invalidateOnRefresh: true, onRefresh: trigger => requestPosition(trigger.progress)
        }
      });
    } else if (!observer && !nativeScroll) {
      window.addEventListener('scroll', readScroll, { passive: true });
      nativeScroll = true;
    }
    readScroll();
  }

  function setStatic(value) {
    isStatic = value;
    clearTimers();
    waiting.hidden = retry.hidden = true;
    $('.foot').hidden = value;
    stage.classList.toggle('static', value);
    wrap.style.height = value ? '100dvh' : '';
    if (value) {
      generation++;
      observer?.scrollTrigger?.kill();
      observer?.kill();
      observer = null;
      window.removeEventListener('scroll', readScroll);
      nativeScroll = false;
      source = '';
      book.pause();
      book.removeAttribute('src');
      book.load();
      if (objectURL) { URL.revokeObjectURL(objectURL); objectURL = null; }
      stage.classList.remove('has-frame');
      position = target = duration = 0;
      render(0);
    } else {
      loadVideo(config.video);
      bindScroll();
    }
    embers.run();
  }

  retry.onclick = () => setStatic(false);
  motion.addEventListener('change', () => setStatic(motion.matches));
  document.addEventListener('DOMContentLoaded', bindScroll);
  window.addEventListener('resize', () => {
    if (isStatic) return;
    if (observer) observer.scrollTrigger.refresh();
    else readScroll();
  });

  function step(direction) {
    const stops = config.stops;
    const p = direction > 0
      ? stops.find(v => v > target + 0.002) ?? 1
      : [...stops].reverse().find(v => v < target - 0.002) ?? 0;
    scrollToY(start() + p * span());
  }

  $('#next').onclick = () => step(1);
  $('#prev').onclick = () => step(-1);
  $('.hint').onclick = () => {
    const atEnd = window.scrollY >= start() + span() - 2;
    if (atEnd) goToSection($('#historia'));
    else step(1);
  };

  window.addEventListener('load', () => { bindScroll(); readScroll(); });
  setStatic(motion.matches);
})();
