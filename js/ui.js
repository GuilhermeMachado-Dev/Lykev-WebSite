// Diálogos, revelações de texto, reflexo dos cartões e navegação entre capítulos.
window.LYKEV_UI = (() => {
  'use strict';

  const $ = s => document.querySelector(s);

  function initDialogs(config) {
    const dialog = $('#aquisicao');
    document.querySelectorAll('[data-buy]').forEach(buy => {
      if (config.checkout.trim()) {
        buy.href = config.checkout;
        buy.removeAttribute('aria-haspopup');
        $('#purchase-status').textContent = 'Consulte os detalhes de aquisição na loja.';
      } else {
        buy.addEventListener('click', e => { e.preventDefault(); dialog.showModal(); });
      }
    });

    const preview = $('#preview-dialog');
    $('[data-preview]').addEventListener('click', () => preview.showModal());

    for (const modal of [dialog, preview]) {
      modal.addEventListener('keydown', e => {
        if (e.key !== 'Tab') return;
        const controls = [...modal.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')]
          .filter(el => !el.disabled && el.getClientRects().length);
        const first = controls[0], last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });

      modal.addEventListener('click', e => {
        if (e.target !== modal) return;
        const r = modal.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
      });
    }
  }

  function initLineReveal() {
    let index = 0;
    for (const line of document.querySelectorAll('.line')) {
      const text = line.textContent;
      line.replaceChildren();
      line.setAttribute('aria-hidden', 'true');
      const ch = document.createElement('span');
      ch.className = 'ae-ch';
      ch.style.setProperty('--i', index++);
      ch.textContent = text;
      line.append(ch);
    }
  }

  function initCardEffects({ finePointer, motion, getIsStatic }) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', e => {
        if (getIsStatic() || !finePointer.matches) return;
        const r = card.getBoundingClientRect();
        const u = (e.clientX - r.left) / r.width;
        const v = (e.clientY - r.top) / r.height;
        card.style.setProperty('--sx', u * 100 + '%');
        card.style.setProperty('--sy', v * 100 + '%');
        card.style.transform = 'perspective(900px) rotateY(' + ((u - 0.5) * 3) + 'deg) rotateX(' + ((0.5 - v) * 3) + 'deg) translateY(-2px)';
      });
      card.addEventListener('pointerleave', () => card.removeAttribute('style'));
    });

    // O reflexo acompanha o mouse apenas no card em uso.
    for (const card of document.querySelectorAll('.kin-card,.preview-sheet,.perception-panel')) {
      card.addEventListener('pointermove', event => {
        if (!finePointer.matches || motion.matches || event.pointerType === 'touch') return;
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--light-x', ((event.clientX - bounds.left) / bounds.width * 100) + '%');
        card.style.setProperty('--light-y', ((event.clientY - bounds.top) / bounds.height * 100) + '%');
      }, { passive: true });
    }
  }

  function initReveals({ stage, onStageVisibility }) {
    // Revelação progressiva usa o observador nativo. O conteúdo permanece acessível sem JS.
    const reveals = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) return;

    const revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      }
    }, { threshold: 0.10, rootMargin: '0px 0px 30px' });
    for (const el of reveals) revealObserver.observe(el);

    document.documentElement.classList.add('motion-ready');

    const stageObserver = new IntersectionObserver(([entry]) => {
      onStageVisibility(entry.isIntersecting);
    });
    stageObserver.observe(stage);

    const lightObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('is-in-view', entry.isIntersecting);
      }
    });
    for (const section of document.querySelectorAll('.editorial-section,.child-section')) {
      lightObserver.observe(section);
    }
  }

  function initReadingNav({ wrap, chapterNav, start, clamp, scrollToY }) {
    // A barra indica a leitura depois da apresentação animada.
    const readingLinks = [...chapterNav.querySelectorAll('.chapter-links a,.chapter-actions a')];
    const readingSections = readingLinks
      .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
      .sort((a, b) => a.section.offsetTop - b.section.offsetTop);

    let readingFrame = 0;
    let activeReadingLink = null;

    function updateReadingPosition() {
      readingFrame = 0;
      const readingStart = start() + wrap.offsetHeight;
      const readingHeight = Math.max(1, document.documentElement.scrollHeight - innerHeight - readingStart);
      chapterNav.style.setProperty('--reading-progress', clamp((scrollY - readingStart) / readingHeight));

      const readingLine = chapterNav.offsetHeight + 24;
      let current = null;
      for (const { link, section } of readingSections) {
        if (section.getBoundingClientRect().top <= readingLine) current = link;
      }
      if (activeReadingLink !== current) {
        activeReadingLink?.removeAttribute('aria-current');
        current?.setAttribute('aria-current', 'location');
        activeReadingLink = current;
      }
    }

    function scheduleReadingUpdate() {
      if (!readingFrame) readingFrame = requestAnimationFrame(updateReadingPosition);
    }

    for (const event of ['scroll', 'resize', 'load', 'pageshow']) {
      window.addEventListener(event, scheduleReadingUpdate, { passive: true });
    }
    scheduleReadingUpdate();

    function goToSection(destination) {
      const offset = destination === wrap ? 0 : chapterNav.offsetHeight + 20;
      scrollToY(destination.getBoundingClientRect().top + window.scrollY - offset);
      destination.setAttribute('tabindex', '-1');
      destination.focus({ preventScroll: true });
      history.replaceState(null, '', '#' + destination.id);
    }

    // Navegação interna respeita movimento reduzido e a altura da barra de capítulos.
    document.querySelectorAll('a[href^="#"]:not([data-buy])').forEach(link => {
      link.addEventListener('click', e => {
        const destination = document.getElementById(link.hash.slice(1));
        if (!destination) return;
        e.preventDefault();
        goToSection(destination);
      });
    });

    return { goToSection };
  }

  function initPerceptionTabs() {
    for (const root of document.querySelectorAll('[data-perception]')) {
      const tabs = [...root.querySelectorAll('[role="tab"]')];
      const panels = [...root.querySelectorAll('[role="tabpanel"]')];
      if (!tabs.length || !panels.length) continue;

      function activate(nextTab, moveFocus = false) {
        const targetId = nextTab.getAttribute('aria-controls');
        for (const tab of tabs) {
          const active = tab === nextTab;
          tab.setAttribute('aria-selected', String(active));
          tab.tabIndex = active ? 0 : -1;
        }
        for (const panel of panels) {
          panel.hidden = panel.id !== targetId;
        }
        if (moveFocus) nextTab.focus();
      }

      for (const tab of tabs) {
        tab.addEventListener('click', () => activate(tab, false));
        tab.addEventListener('keydown', e => {
          const current = tabs.indexOf(tab);
          let next = -1;
          if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
          else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tabs.length - 1;
          if (next === -1) return;
          e.preventDefault();
          activate(tabs[next], true);
        });
      }
    }
  }

  return { initDialogs, initLineReveal, initCardEffects, initReveals, initReadingNav, initPerceptionTabs };
})();
