/* ==========================================================================
   AETHER DESIGN SYSTEM — INTERACTION & CHOREOGRAPHY ENGINE
   ========================================================================== */

(function () {
  'use strict';

  var FOLIO_CHAPTERS = [
    {
      realm: 'aether',
      folio: 'FOLIO 01',
      index: 'INDEX 01 / 03',
      expr: 'REALM Nº 01',
      name: 'AETHER',
      plate: 'PLATE 01',
      plateNo: '02',
      sub: 'SOLAR GOLD × CELESTIAL COBALT',
      price: 240,
      copy: 'Obsidian void pierced by molten gold hairlines and cobalt aurora fields — where monumental serif gravitas orbits weightless frosted glass.',
      specs: [
        ['I', 'GOLD CORONA'],
        ['II', 'SOLAR CORAL'],
        ['III', 'ASTRAL COBALT'],
      ],
      dots: ['#f0e8dc', '#e8b25a', '#ff9482', '#85a4ff'],
      artBg: 'radial-gradient(circle at 50% 48%, rgba(232,178,90,0.34) 0%, rgba(133,164,255,0.18) 38%, rgba(5,4,6,0.96) 76%)',
      ringColor: '#e8b25a',
      ringAccent: '#85a4ff',
    },
    {
      realm: 'solstice',
      folio: 'FOLIO 03',
      index: 'INDEX 02 / 03',
      expr: 'REALM Nº 02',
      name: 'SOLSTICE',
      plate: 'PLATE 02',
      plateNo: '04',
      sub: 'BURNT EMBER × CORONA CORAL',
      price: 265,
      copy: 'Incandescent amber light suspended in smoked glass and volcanic obsidian. High-heat luminance meets razor-edged architectural framing.',
      specs: [
        ['I', 'MOLTEN EMBER'],
        ['II', 'CORAL FLARE'],
        ['III', 'CHAMPAGNE ASH'],
      ],
      dots: ['#f0e8dc', '#f09545', '#ff6247', '#ffd085'],
      artBg: 'radial-gradient(circle at 50% 48%, rgba(240,149,69,0.42) 0%, rgba(255,98,71,0.22) 38%, rgba(9,5,4,0.97) 76%)',
      ringColor: '#f09545',
      ringAccent: '#ff6247',
    },
    {
      realm: 'eclipse',
      folio: 'FOLIO 05',
      index: 'INDEX 03 / 03',
      expr: 'REALM Nº 03',
      name: 'ECLIPSE',
      plate: 'PLATE 03',
      plateNo: '06',
      sub: 'TWILIGHT VEIL × ASTRAL BLUE',
      price: 290,
      copy: 'Deep twilight violet diffused through electric blue particle currents — nocturnal precision distilled into calm, atmospheric depth.',
      specs: [
        ['I', 'TWILIGHT VEIL'],
        ['II', 'ELECTRIC BLUE'],
        ['III', 'LUNAR SILVER'],
      ],
      dots: ['#f0e8dc', '#c4aee6', '#6392ff', '#d4a6ff'],
      artBg: 'radial-gradient(circle at 50% 48%, rgba(185,162,216,0.34) 0%, rgba(99,146,255,0.24) 38%, rgba(4,4,9,0.97) 76%)',
      ringColor: '#c4aee6',
      ringAccent: '#6392ff',
    },
  ];

  var ACTS = [
    { at: 0.00, code: 'I',   label: 'ECLIPSE RING' },
    { at: 0.20, code: 'II',  label: 'CELESTIAL HELIX' },
    { at: 0.45, code: 'III', label: 'HARMONIC WAVE' },
    { at: 0.70, code: 'IV',  label: 'SINGULARITY FOLIO' },
    { at: 0.88, code: 'V',   label: 'ASTRAL GALAXY' },
  ];

  var stage = null;
  var wordmarks = [];
  var currentRealm = 'aether';
  var currentMode = 'overview';
  var currentStation = 0;

  // Atelier collection state (inspired by NOIR's Bag Drawer)
  var atelierItems = [
    { idx: 0, qty: 1 },
  ];

  /* ========================================================================
     1. INITIALIZE WEBGL STAGE & WORDMARKS
     ======================================================================== */
  var canvas = document.getElementById('aether-canvas');
  if (canvas && window.AetherStage) {
    stage = window.AetherStage.create(canvas);
  }

  [].slice.call(document.querySelectorAll('[data-aether-wordmark]')).forEach(function (el) {
    if (window.AetherWordmark) {
      var wm = window.AetherWordmark.create(el);
      if (wm) wordmarks.push(wm);
    }
  });

  /* ========================================================================
     2. LETTER CASCADE ENGINE (NEW ERA DNA)
     ======================================================================== */
  function prepareCascade(el) {
    if (el.dataset.cascadeReady) return;
    el.dataset.cascadeReady = '1';
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    text.split(/\s+/).forEach(function (word) {
      var wSpan = document.createElement('span');
      wSpan.className = 'ae-word';
      wSpan.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < word.length; i++) {
        var cSpan = document.createElement('span');
        cSpan.className = 'ae-ch';
        cSpan.textContent = word[i];
        wSpan.appendChild(cSpan);
      }
      el.appendChild(wSpan);
    });
  }

  function playCascade(el) {
    prepareCascade(el);
    var chars = [].slice.call(el.querySelectorAll('.ae-ch'));
    chars.forEach(function (ch) {
      ch.style.transition = 'none';
      ch.style.opacity = '0';
      ch.style.filter = 'blur(14px)';
      ch.style.transform = 'translate3d(0, 36px, 0)';
    });
    void el.offsetWidth;
    var ease = '1.15s cubic-bezier(0.25, 1, 0.5, 1)';
    chars.forEach(function (ch, idx) {
      var d = (idx * 18) + 'ms';
      ch.style.transition = 'opacity ' + ease + ' ' + d + ', filter ' + ease + ' ' + d + ', transform ' + ease + ' ' + d;
      ch.style.opacity = '1';
      ch.style.filter = 'blur(0px)';
      ch.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  [].slice.call(document.querySelectorAll('[data-cascade-title]')).forEach(function (el) {
    prepareCascade(el);
  });

  /* ========================================================================
     3. CHROMATIC REALM SWITCHER (AETHER / SOLSTICE / ECLIPSE)
     ======================================================================== */
  function setRealm(realmName, syncFolio) {
    var idx = FOLIO_CHAPTERS.findIndex(function (c) { return c.realm === realmName; });
    if (idx < 0) idx = 0;
    currentRealm = FOLIO_CHAPTERS[idx].realm;
    document.documentElement.setAttribute('data-realm', currentRealm);
    if (stage) stage.setRealm(currentRealm);
    wordmarks.forEach(function (w) { w.setRealm(currentRealm); });

    [].slice.call(document.querySelectorAll('[data-set-realm]')).forEach(function (btn) {
      var active = btn.getAttribute('data-set-realm') === currentRealm;
      btn.classList.toggle('is-active', active);
      btn.classList.toggle('is-on', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (syncFolio !== false) {
      renderAllFolios(idx);
    }
  }

  [].slice.call(document.querySelectorAll('[data-set-realm]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      setRealm(btn.getAttribute('data-set-realm'), true);
    });
  });

  /* ========================================================================
     4. INTERACTIVE 3D ARCHITECTURAL FOLIO
     ======================================================================== */
  function buildPlateSvg(ch) {
    return [
      '<svg viewBox="0 0 360 440" width="84%" height="84%" fill="none" aria-hidden="true" style="position:relative;z-index:2;filter:drop-shadow(0 0 28px ' + ch.ringColor + '44)">',
      '  <defs>',
      '    <linearGradient id="g-' + ch.realm + '" x1="0" y1="0" x2="1" y2="1">',
      '      <stop offset="0%" stop-color="' + ch.ringColor + '"/>',
      '      <stop offset="100%" stop-color="' + ch.ringAccent + '"/>',
      '    </linearGradient>',
      '  </defs>',
      '  <circle cx="180" cy="210" r="124" stroke="url(#g-' + ch.realm + ')" stroke-width="1" opacity="0.55"/>',
      '  <circle cx="180" cy="210" r="96" stroke="' + ch.ringColor + '" stroke-width="0.8" stroke-dasharray="3 7" opacity="0.72"/>',
      '  <ellipse cx="180" cy="210" rx="146" ry="48" transform="rotate(-24 180 210)" stroke="url(#g-' + ch.realm + ')" stroke-width="1.15" opacity="0.85"/>',
      '  <ellipse cx="180" cy="210" rx="146" ry="48" transform="rotate(24 180 210)" stroke="' + ch.ringAccent + '" stroke-width="0.9" opacity="0.55"/>',
      '  <circle cx="180" cy="210" r="54" fill="#050406" stroke="url(#g-' + ch.realm + ')" stroke-width="1.4"/>',
      '  <circle cx="180" cy="210" r="52" stroke="' + ch.ringColor + '" stroke-width="6" opacity="0.16"/>',
      '  <line x1="180" y1="54" x2="180" y2="366" stroke="rgba(240,232,220,0.22)" stroke-width="0.75"/>',
      '  <line x1="48" y1="210" x2="312" y2="210" stroke="rgba(240,232,220,0.22)" stroke-width="0.75"/>',
      '  <circle cx="294" cy="146" r="4" fill="' + ch.ringColor + '"/>',
      '  <circle cx="78" cy="272" r="3" fill="' + ch.ringAccent + '"/>',
      '</svg>',
    ].join('');
  }

  function renderFolioInstance(root, chIdx) {
    var ch = FOLIO_CHAPTERS[chIdx] || FOLIO_CHAPTERS[0];
    root.dataset.chapter = String(chIdx);
    var q = function (sel) { return root.querySelector(sel); };
    if (q('[data-f-vert]')) q('[data-f-vert]').textContent = ch.folio;
    if (q('[data-f-index]')) q('[data-f-index]').textContent = ch.index;
    if (q('[data-f-expr]')) q('[data-f-expr]').textContent = ch.expr;
    if (q('[data-f-copy]')) q('[data-f-copy]').textContent = ch.copy;
    if (q('[data-f-bleed]')) q('[data-f-bleed]').textContent = ch.name;
    if (q('[data-f-plate]')) q('[data-f-plate]').textContent = ch.plate;
    if (q('[data-f-sub]')) q('[data-f-sub]').textContent = ch.name + ' — ' + ch.expr;
    if (q('[data-f-pno]')) q('[data-f-pno]').textContent = ch.plateNo;
    if (q('[data-f-price]')) q('[data-f-price]').textContent = '$' + ch.price + ' · TOKEN EDITION';

    var specBox = q('[data-f-specs]');
    if (specBox) {
      specBox.innerHTML = '<span class="ae-folio-specs-lbl">SPECTRUM CHORDS</span>' +
        ch.specs.map(function (row) {
          return '<div class="ae-folio-spec-row"><span class="n">' + row[0] + '</span><span class="v">' + row[1] + '</span></div>';
        }).join('');
    }

    var art = q('[data-f-art]');
    if (art) {
      art.style.background = ch.artBg;
      art.innerHTML = buildPlateSvg(ch);
    }

    var dots = q('[data-f-dots]');
    if (dots) {
      dots.innerHTML = ch.dots.map(function (c) {
        return '<span style="background:' + c + '"></span>';
      }).join('');
    }

    // Update sibling pagers
    var group = root.closest('[data-folio-group]');
    if (group) {
      [].slice.call(group.querySelectorAll('[data-folio-ch]')).forEach(function (b) {
        var on = Number(b.getAttribute('data-folio-ch')) === chIdx;
        b.classList.toggle('is-active', on);
        b.classList.toggle('is-on', on);
      });
    }
  }

  function renderAllFolios(chIdx) {
    [].slice.call(document.querySelectorAll('[data-folio-book]')).forEach(function (book) {
      renderFolioInstance(book, chIdx);
    });
  }

  [].slice.call(document.querySelectorAll('[data-folio-book]')).forEach(function (book) {
    book.addEventListener('pointermove', function (e) {
      var r = book.getBoundingClientRect();
      var hx = ((e.clientX - r.left) / r.width) * 100;
      var hy = ((e.clientY - r.top) / r.height) * 100;
      book.style.setProperty('--hx', hx.toFixed(1) + '%');
      book.style.setProperty('--hy', hy.toFixed(1) + '%');
    }, { passive: true });
  });

  [].slice.call(document.querySelectorAll('[data-folio-ch]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = Number(btn.getAttribute('data-folio-ch'));
      setRealm(FOLIO_CHAPTERS[idx].realm, true);
    });
  });

  /* ========================================================================
     5. INTERACTIVE HARMONIC NOTE INDEX (NOIR DNA)
     ======================================================================== */
  [].slice.call(document.querySelectorAll('[data-note-index]')).forEach(function (container) {
    var rows = [].slice.call(container.querySelectorAll('.ae-note-row'));
    var counter = container.parentElement.querySelector('[data-note-counter]');
    function activate(idx) {
      rows.forEach(function (r, i) { r.classList.toggle('is-active', i === idx); });
      if (counter) counter.textContent = '0' + (idx + 1);
    }
    rows.forEach(function (row, idx) {
      row.addEventListener('mouseenter', function () { activate(idx); });
      row.addEventListener('click', function () {
        activate(idx);
        // Optional subtle realm preview when clicking in Overview
        if (container.hasAttribute('data-note-realm-sync')) {
          setRealm(FOLIO_CHAPTERS[idx].realm, true);
        }
      });
    });
  });

  /* ========================================================================
     6. 3D HELIX ORBIT CARDS (NEW ERA DNA)
     ======================================================================== */
  function startOrbit(stageEl) {
    var cards = [].slice.call(stageEl.querySelectorAll('.ov-orbit-item'));
    if (!cards.length) return;
    var ANG = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
    var YO = [-78, 0, 78];
    var t0 = performance.now();
    var active = true;

    function tick(now) {
      if (active) {
        var elapsed = (now - t0) * 0.00055;
        var W = stageEl.clientWidth || 520;
        var H = stageEl.clientHeight || 500;
        var cx = W / 2;
        var cy = H / 2;
        var rx = Math.min(W * 0.34, 210);
        var ry = 46;
        cards.forEach(function (el, i) {
          var a = elapsed + ANG[i];
          var s = Math.sin(a);
          var c = Math.cos(a);
          var x = cx + c * rx;
          var y = cy + s * ry + YO[i] * 0.65;
          var sc = 0.78 + 0.22 * (s * 0.5 + 0.5);
          var rotY = Math.max(-0.55, Math.min(0.55, -c * 0.42));
          el.style.transform = 'translate(-50%, -50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ') rotateY(' + rotY.toFixed(3) + 'rad)';
          el.style.opacity = (0.46 + 0.54 * (s * 0.5 + 0.5)).toFixed(3);
          el.style.zIndex = String(Math.round(sc * 100));
        });
      }
      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        active = entries[0].isIntersecting;
      }, { threshold: 0.05 }).observe(stageEl);
    }
    requestAnimationFrame(tick);
  }

  [].slice.call(document.querySelectorAll('[data-helix-orbit]')).forEach(startOrbit);

  /* ========================================================================
     7. ASTROLABE INSPECTOR DRAWER + ROLLING COUNTERS + SWITCHES
     ======================================================================== */
  var drawerLayer = document.getElementById('ae-drawer');
  var navCount = document.getElementById('ds-atelier-count');
  var drawerItemsEl = document.getElementById('ae-drawer-items');
  var drawerSubEl = document.getElementById('ae-drawer-subtotal');

  function rollValue(el, newText, dir) {
    if (!el || el.textContent === newText) return;
    el.style.transition = 'none';
    el.style.transform = 'translateY(' + (dir >= 0 ? '65%' : '-65%') + ')';
    el.style.opacity = '0';
    el.textContent = newText;
    void el.offsetWidth;
    el.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease';
    el.style.transform = 'translateY(0)';
    el.style.opacity = '1';
  }

  function renderAtelier(dir) {
    var totalQty = atelierItems.reduce(function (s, it) { return s + it.qty; }, 0);
    var subtotal = atelierItems.reduce(function (s, it) { return s + it.qty * FOLIO_CHAPTERS[it.idx].price; }, 0);
    rollValue(navCount, String(totalQty), dir || 1);
    if (drawerSubEl) rollValue(drawerSubEl, '$' + subtotal.toLocaleString('en-US'), dir || 1);

    if (!drawerItemsEl) return;
    if (!atelierItems.length) {
      drawerItemsEl.innerHTML = [
        '<div style="padding:26px 0;display:flex;flex-direction:column;gap:14px;">',
        '  <span style="display:block;width:36px;height:1px;background:var(--accent-gold)"></span>',
        '  <div style="font-family:var(--font-display);font-size:20px;letter-spacing:.14em;">ATELIER TRAY EMPTY</div>',
        '  <p style="margin:0;font-size:13.5px;color:var(--ink-sand);font-weight:300;">Select any Chromatic Realm edition from the Folio to stage it here.</p>',
        '</div>',
      ].join('');
      return;
    }

    drawerItemsEl.innerHTML = atelierItems.map(function (it) {
      var ch = FOLIO_CHAPTERS[it.idx];
      var qStr = (it.qty < 10 ? '0' : '') + it.qty;
      return [
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--border-hair);">',
        '  <div style="min-width:0;">',
        '    <div style="font-family:var(--font-display);font-size:15px;letter-spacing:.18em;color:var(--ink-bone);">' + ch.name + '</div>',
        '    <div style="font-size:10px;letter-spacing:.28em;color:var(--ink-muted);margin-top:4px;">' + ch.sub + '</div>',
        '  </div>',
        '  <div style="display:flex;align-items:center;gap:12px;">',
        '    <div class="ae-stepper">',
        '      <button type="button" data-tray-delta="-1" data-tray-idx="' + it.idx + '" aria-label="Decrease"' + (it.qty <= 1 ? ' disabled' : '') + '>&minus;</button>',
        '      <span class="ae-stepper-val"><span>' + qStr + '</span></span>',
        '      <button type="button" data-tray-delta="1" data-tray-idx="' + it.idx + '" aria-label="Increase">+</button>',
        '    </div>',
        '    <button type="button" data-tray-remove="' + it.idx + '" style="font-size:9px;letter-spacing:.32em;color:var(--ink-muted);border-bottom:1px solid var(--border-hair);padding:4px 0;cursor:pointer;">REMOVE</button>',
        '  </div>',
        '</div>',
      ].join('');
    }).join('');
  }

  function addToAtelier(chIdx) {
    var existing = atelierItems.find(function (it) { return it.idx === chIdx; });
    if (existing) existing.qty = Math.min(99, existing.qty + 1);
    else atelierItems.push({ idx: chIdx, qty: 1 });
    renderAtelier(1);
    openDrawer();
  }

  function openDrawer() {
    if (!drawerLayer) return;
    drawerLayer.classList.add('is-open');
    document.body.classList.add('is-drawer-open');
  }

  function closeDrawer() {
    if (!drawerLayer) return;
    drawerLayer.classList.remove('is-open');
    document.body.classList.remove('is-drawer-open');
  }

  [].slice.call(document.querySelectorAll('[data-open-drawer]')).forEach(function (b) {
    b.addEventListener('click', openDrawer);
  });
  [].slice.call(document.querySelectorAll('[data-close-drawer]')).forEach(function (b) {
    b.addEventListener('click', closeDrawer);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  if (drawerItemsEl) {
    drawerItemsEl.addEventListener('click', function (e) {
      var deltaBtn = e.target.closest('[data-tray-delta]');
      if (deltaBtn) {
        var idx = Number(deltaBtn.getAttribute('data-tray-idx'));
        var d = Number(deltaBtn.getAttribute('data-tray-delta'));
        var item = atelierItems.find(function (it) { return it.idx === idx; });
        if (item) {
          item.qty = Math.max(1, Math.min(99, item.qty + d));
          renderAtelier(d);
        }
        return;
      }
      var remBtn = e.target.closest('[data-tray-remove]');
      if (remBtn) {
        var rIdx = Number(remBtn.getAttribute('data-tray-remove'));
        atelierItems = atelierItems.filter(function (it) { return it.idx !== rIdx; });
        renderAtelier(-1);
      }
    });
  }

  [].slice.call(document.querySelectorAll('[data-add-folio]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var book = btn.closest('[data-folio-book]');
      var chIdx = book ? Number(book.dataset.chapter || 0) : 0;
      addToAtelier(chIdx);
    });
  });

  // Live Switches (Drawer + Components Specimens)
  [].slice.call(document.querySelectorAll('.ae-switch')).forEach(function (sw) {
    sw.addEventListener('click', function () {
      if (sw.disabled) return;
      var next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(next));
      var ctrl = sw.getAttribute('data-stage-ctrl');
      if (ctrl === 'bloom' && stage) stage.setBloom(next);
      if (ctrl === 'motion' && stage) stage.setMotion(next);
    });
  });

  // Standalone Quantity Stepper Specimen in Components
  [].slice.call(document.querySelectorAll('[data-demo-stepper]')).forEach(function (wrap) {
    var val = 1;
    var valEl = wrap.querySelector('[data-demo-val]');
    var totalEl = wrap.querySelector('[data-demo-total]');
    var dec = wrap.querySelector('[data-demo-dec]');
    var inc = wrap.querySelector('[data-demo-inc]');
    function update(dir) {
      dec.disabled = val <= 1;
      rollValue(valEl, (val < 10 ? '0' : '') + val, dir);
      if (totalEl) rollValue(totalEl, '$' + (val * 240).toLocaleString('en-US'), dir);
    }
    dec.addEventListener('click', function () { if (val > 1) { val--; update(-1); } });
    inc.addEventListener('click', function () { if (val < 99) { val++; update(1); } });
  });

  /* ========================================================================
     8. OVERVIEW SCROLL CHOREOGRAPHY
     ======================================================================== */
  var flashEl = document.getElementById('aether-flash');
  var actCodeEl = document.getElementById('ov-act-code');
  var actLabelEl = document.getElementById('ov-act-label');
  var progBarEl = document.getElementById('ov-prog-bar');

  function updateOverviewScroll() {
    if (currentMode !== 'overview') return;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var p = docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0;
    if (stage) stage.setProgress(p, false);
    if (progBarEl) progBarEl.style.transform = 'scaleX(' + p.toFixed(4) + ')';

    var curAct = ACTS[0];
    for (var i = 0; i < ACTS.length; i++) {
      if (p >= ACTS[i].at) curAct = ACTS[i];
    }
    if (actCodeEl) actCodeEl.textContent = 'ACT ' + curAct.code;
    if (actLabelEl) actLabelEl.textContent = curAct.label;

    // Subtle Singularity -> Galaxy Flash (New Era Big-Bang DNA)
    if (flashEl) {
      if (p > 0.80 && p < 0.91) {
        var t = (p - 0.80) / 0.055;
        var scale = Math.min(1, t) * Math.min(1, t) * 28;
        var op = p < 0.855 ? Math.min(0.45, t * 0.45) : Math.max(0, 0.45 * (1 - (p - 0.855) / 0.055));
        flashEl.style.opacity = op.toFixed(3);
        flashEl.style.transform = 'translate(-50%, -50%) scale(' + scale.toFixed(2) + ')';
      } else {
        flashEl.style.opacity = '0';
      }
    }
  }

  window.addEventListener('scroll', updateOverviewScroll, { passive: true });

  // Reveal Observer for Overview
  if ('IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          if (entry.target.hasAttribute('data-cascade-title')) {
            playCascade(entry.target);
          }
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    [].slice.call(document.querySelectorAll('[data-reveal]')).forEach(function (el) {
      revObs.observe(el);
    });
  }

  /* ========================================================================
     9. COMPONENTS VIEW: ROUTER, SIDEBAR SPY & LIVE SCENE WINDOWS
     ======================================================================== */
  var mainEl = document.getElementById('ds-main');
  var groups = [].slice.call(document.querySelectorAll('#ds-main .ds-group'));
  var sideLinks = [].slice.call(document.querySelectorAll('#ds-side a'));
  var bgWindows = [].slice.call(document.querySelectorAll('[data-station]'));
  var viewLinks = [].slice.call(document.querySelectorAll('#ds-nav [data-view]'));

  function spyComponents(force) {
    if (currentMode !== 'components' || !groups.length || !mainEl) return;
    var y = mainEl.scrollTop + mainEl.clientHeight * 0.28;
    var cur = groups[0];
    groups.forEach(function (g) { if (g.offsetTop <= y) cur = g; });

    sideLinks.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + cur.id;
      a.classList.toggle('is-current', on);
      if (on && window.innerWidth < 780) {
        a.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      }
    });

    var isClear = cur.hasAttribute('data-clear');
    document.body.classList.toggle('ds-scene-clear', isClear);

    var nextStation = cur.hasAttribute('data-scene') ? Number(cur.getAttribute('data-scene')) : 0;
    var inBg = cur.id === 'components-backgrounds';
    if (inBg && bgWindows.length) {
      var mid = mainEl.getBoundingClientRect().top + mainEl.clientHeight / 2;
      var best = 1e9;
      bgWindows.forEach(function (w) {
        var r = w.getBoundingClientRect();
        var d = Math.abs(r.top + r.height / 2 - mid);
        if (d < best) { best = d; nextStation = Number(w.getAttribute('data-station')); }
      });
    }
    bgWindows.forEach(function (w) {
      w.classList.toggle('is-live', inBg && Number(w.getAttribute('data-station')) === nextStation);
    });

    if (nextStation !== currentStation || force) {
      currentStation = nextStation;
      if (stage) stage.setProgress(currentStation, false);
    }
  }

  if (mainEl) {
    mainEl.addEventListener('scroll', function () { spyComponents(false); }, { passive: true });
  }

  bgWindows.forEach(function (w) {
    w.addEventListener('click', function () {
      w.scrollIntoView({ block: 'center', behavior: 'smooth' });
      var st = Number(w.getAttribute('data-station'));
      currentStation = st;
      if (stage) stage.setProgress(st, false);
    });
  });

  function route() {
    var h = location.hash || '#overview';
    var isComp = h === '#components' || h.indexOf('#components-') === 0;
    currentMode = isComp ? 'components' : 'overview';
    document.body.classList.toggle('is-components', isComp);
    document.body.classList.toggle('is-overview', !isComp);

    viewLinks.forEach(function (a) {
      var on = a.getAttribute('data-view') === currentMode;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });

    if (isComp) {
      if (h === '#components') {
        if (mainEl) mainEl.scrollTop = 0;
      } else {
        var target = document.getElementById(h.slice(1));
        if (target) target.scrollIntoView({ block: 'start' });
      }
      spyComponents(true);
      setTimeout(function () { wordmarks.forEach(function (w) { w.relayout(); }); }, 80);
    } else {
      document.body.classList.remove('ds-scene-clear');
      updateOverviewScroll();
      setTimeout(function () { wordmarks.forEach(function (w) { w.relayout(); }); }, 80);
    }
  }

  window.addEventListener('hashchange', route);

  /* ========================================================================
     10. MOTION REPLAY SPECIMENS IN COMPONENTS
     ======================================================================== */
  [].slice.call(document.querySelectorAll('[data-replay-cascade]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('.ds-spec').querySelector('[data-cascade-demo]');
      if (box) playCascade(box);
    });
  });

  [].slice.call(document.querySelectorAll('[data-replay-converge]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var spec = btn.closest('.ds-spec');
      var l = spec.querySelector('[data-conv-l]');
      var r = spec.querySelector('[data-conv-r]');
      if (!l || !r) return;
      [l, r].forEach(function (el, i) {
        el.style.transition = 'none';
        el.style.opacity = '0';
        el.style.letterSpacing = '0.32em';
        el.style.transform = 'translateX(' + (i === 0 ? '-6%' : '6%') + ')';
      });
      void l.offsetWidth;
      [l, r].forEach(function (el) {
        el.style.transition = 'opacity 1.5s cubic-bezier(0.16,1,0.3,1), letter-spacing 1.5s cubic-bezier(0.16,1,0.3,1), transform 1.5s cubic-bezier(0.16,1,0.3,1)';
        el.style.opacity = '1';
        el.style.letterSpacing = '0.02em';
        el.style.transform = 'translateX(0)';
      });
    });
  });

  [].slice.call(document.querySelectorAll('[data-replay-intro]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (stage) {
        stage.setProgress(0, true);
        stage.replayIntro();
      }
    });
  });

  // Boot initial state
  setRealm('aether', true);
  renderAtelier(1);
  route();

  // Trigger hero cascade right after load
  var heroTitle = document.getElementById('hero-cascade');
  if (heroTitle) {
    setTimeout(function () { playCascade(heroTitle); }, 180);
  }
})();
