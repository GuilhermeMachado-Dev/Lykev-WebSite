// Camadas de partículas: brasas da abertura e poeira dourada do fundo de leitura.
window.LYKEV_PARTICLES = (() => {
  'use strict';

  function createHeroEmbers({ stage, config, finePointer, getIsStatic, getPosition, setProp }) {
    const air = stage.querySelector('.particles');
    const ctx = air.getContext('2d');
    let stageVisible = true;
    let airFrame = 0, lastPaint = 0, dx = 0, dy = 0, x = 0, y = 0;
    const motes = Array.from({ length: 146 }, () => [Math.random(), Math.random(), Math.random(), Math.random() * 6.28]);

    function resizeAir() {
      const d = Math.min(1.5, window.devicePixelRatio);
      air.width = Math.round(stage.clientWidth * d);
      air.height = Math.round(stage.clientHeight * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }

    function paint(now) {
      airFrame = requestAnimationFrame(paint);
      if (now - lastPaint < 33) return;
      lastPaint = now;
      x += (dx - x) * 0.075;
      y += (dy - y) * 0.075;
      setProp('--dx', x.toFixed(2) + 'px');
      setProp('--dy', y.toFixed(2) + 'px');
      const position = getPosition();
      const t = now * 0.001 * config.motion.intensity;
      const w = stage.clientWidth, h = stage.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.shadowColor = '#fb7622';
      for (let i = 0; i < (w < 760 ? 48 : motes.length); i++) {
        const [a, b, z, s] = motes[i];
        const v = (b + t * (0.009 + z * 0.018) + position * 0.08) % 1;
        const px = a * w + Math.sin(t * 0.43 + s) * 19 + x * z * 3;
        const py = h * (1.06 - v * 0.86) + y * z;
        const size = 0.5 + z * z * 1.15;
        ctx.globalAlpha = (0.57 + 0.35 * Math.sin(t * 1.25 + s)) * (1 - v * v * v);
        ctx.fillStyle = z > 0.65 ? '#ffb154' : '#f48230';
        ctx.shadowBlur = z > 0.63 ? 5 : 0;
        ctx.beginPath();
        ctx.ellipse(px, py, size * 0.62, size * (z > 0.8 ? 1.58 : 1), 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function run() {
      cancelAnimationFrame(airFrame);
      resizeAir();
      if (stageVisible && !document.hidden && !getIsStatic()) airFrame = requestAnimationFrame(paint);
    }

    window.addEventListener('resize', resizeAir);
    document.addEventListener('visibilitychange', run);
    stage.addEventListener('pointermove', e => {
      if (getIsStatic() || !finePointer.matches) return;
      const amount = config.motion.parallaxPx * config.motion.intensity;
      dx = (e.clientX / innerWidth - 0.5) * amount * 2;
      dy = (e.clientY / innerHeight - 0.5) * amount * 2;
    }, { passive: true });
    stage.addEventListener('pointerleave', () => { dx = dy = 0; });

    return {
      run,
      setVisible(visible) {
        stageVisible = visible;
        run();
      }
    };
  }

  function initReadingDust({ chapterNav, motion, finePointer }) {
    const canvas = document.querySelector('.reading-dust');
    const ink = canvas.getContext('2d');
    if (!ink) return;

    // Movimento e distribuição de luz do canvas #dust do Aether.
    const motes = Array.from({ length: 280 }, () => ({
      x: Math.random(), y: Math.random(), depth: Math.random(), phase: Math.random() * 2 * Math.PI
    }));
    let width = 0, height = 0, count = 0;
    let frameId = 0, lastFrame = 0, seconds = 0;
    let pointerX = 0, pointerY = 0, driftX = 0, driftY = 0;
    let readingVisible = !('IntersectionObserver' in window);

    const wrapPosition = (coordinate, extent) => {
      const period = extent + 12;
      return ((coordinate % period) + period) % period - 6;
    };

    function resizeDust() {
      if (!readingVisible || motion.matches) return;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ink.setTransform(ratio, 0, 0, ratio, 0, 0);
      count = Math.min(motes.length, Math.max(36, Math.round(width * height / 4800)));
    }

    function drawDust(now) {
      frameId = requestAnimationFrame(drawDust);
      if (now - lastFrame < 32 || !width || !height) return;
      if (lastFrame) seconds += Math.min(now - lastFrame, 64) / 1000;
      lastFrame = now;
      driftX += (pointerX - driftX) * 0.085;
      driftY += (pointerY - driftY) * 0.085;

      ink.clearRect(0, 0, width, height);
      ink.fillStyle = '#ecc587';
      ink.shadowColor = ink.fillStyle;
      for (let i = 0; i < count; i++) {
        const { x, y, depth, phase } = motes[i];
        const left = wrapPosition(x * width + seconds * (2 + depth * 3) + driftX * depth * 14, width);
        const top = wrapPosition(y * height - seconds * (1.8 + depth * 5) + Math.sin(seconds * 0.29 + phase) * 10 + driftY * depth * 9, height);
        const distance = Math.hypot(left / width - 0.5, top / height - 0.48);
        ink.globalAlpha = (0.52 + 0.43 * Math.sin(seconds * 0.94 + phase)) * Math.min(1, distance * 2.4);
        ink.shadowBlur = depth > 0.89 ? 6 : 0;
        ink.beginPath();
        ink.arc(left, top, 0.32 + 1.18 * depth ** 4, 0, 2 * Math.PI);
        ink.fill();
      }
    }

    function syncDust() {
      if (readingVisible && !document.hidden && !motion.matches) {
        if (frameId) return;
        resizeDust();
        frameId = requestAnimationFrame(drawDust);
      } else if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = lastFrame = 0;
        ink.clearRect(0, 0, width, height);
      }
    }

    if ('IntersectionObserver' in window) {
      const visibility = new IntersectionObserver(([entry]) => {
        readingVisible = entry.isIntersecting;
        syncDust();
      });
      visibility.observe(chapterNav);
    }

    window.addEventListener('resize', resizeDust);
    window.addEventListener('pointermove', event => {
      if (!frameId || !finePointer.matches || event.pointerType === 'touch') return;
      pointerX = event.clientX / width * 2 - 1;
      pointerY = event.clientY / height * 2 - 1;
    }, { passive: true });
    document.addEventListener('visibilitychange', syncDust);
    motion.addEventListener('change', syncDust);
    syncDust();
  }

  return { createHeroEmbers, initReadingDust };
})();
