/* ==========================================================================
   AETHER DESIGN SYSTEM — WEBGL CAUSTIC-AURORA WORDMARK
   Inspired by NOIR's pointer-driven ember wordmark, fused with New Era's
   iridescent solar-gold -> coral -> celestial-cobalt aurora spectrum.
   ========================================================================== */

(function () {
  'use strict';

  var VS = 'attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }';

  var FS = [
    'precision highp float;',
    'uniform sampler2D uM;',
    'uniform vec2 uRes;',
    'uniform float uT, uH;',
    'uniform vec3 uP[6];',
    'uniform vec3 uC1, uC2;',
    'varying vec2 vUv;',

    'float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }',
    'float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }',
    'float fbm(vec2 p){ float s = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);',
    '  for(int i = 0; i < 4; i++){ s += a * vnoise(p); p = m * p; a *= 0.5; } return s / 0.9375; }',
    'float caus(vec2 uv, float time){ vec2 p = mod(uv * 6.28318, 6.28318) - 250.0; vec2 i = p; float c = 1.0; float inten = 0.005;',
    '  for(int n = 0; n < 4; n++){ float tt = time * (1.0 - (3.5 / float(n + 1)));',
    '    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));',
    '    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten))); }',
    '  c /= 4.0; c = 1.17 - pow(c, 1.4); return clamp(pow(abs(c), 7.5), 0.0, 1.0); }',

    'void main(){',
    '  vec2 st = vec2(vUv.x, 1.0 - vUv.y);',
    '  vec2 px = st * uRes;',
    '  float m = texture2D(uM, st).a;',
    '  vec3 bone = vec3(0.941, 0.910, 0.863);',
    '  if (uH < 0.001 || m < 0.002) { gl_FragColor = vec4(bone * m, m); return; }',
    '  float R = max(24.0, uRes.y * 0.28);',
    '  vec2 disp = vec2(0.0);',
    '  float f = 0.0;',
    '  for(int i = 0; i < 6; i++){',
    '    vec2 d = px - uP[i].xy;',
    '    float g = exp(-dot(d, d) / (R * R)) * uP[i].z;',
    '    f += g;',
    '    float r = length(d) / R;',
    '    disp += (d / max(length(d), 1e-3)) * g * sin(r * 5.2 - uT * 2.2);',
    '  }',
    '  f = min(f, 1.45);',
    '  vec2 off = disp * R * 0.075;',
    '  vec2 q = (px + off) / max(uRes.y, 1.0);',
    '  float n = fbm(q * 2.4 + vec2(0.0, uT * 0.04));',
    '  vec3 spectrum = mix(uC1, uC2, clamp(vUv.x * 0.85 + n * 0.35, 0.0, 1.0));',
    '  vec3 col = mix(bone, spectrum * (0.85 + 0.45 * n), clamp(f * 0.72, 0.0, 0.86));',
    '  float c = caus(q * 1.45 + off / max(uRes.y, 1.0) * 1.4, uT * 0.48);',
    '  col += spectrum * c * 0.68 * f;',
    '  col = mix(bone, col, uH);',
    '  gl_FragColor = vec4(col * m, m);',
    '}',
  ].join('\n');

  var PAL = {
    aether:   { c1: [0.95, 0.70, 0.35], c2: [0.52, 0.65, 1.00] },
    solstice: { c1: [0.98, 0.56, 0.24], c2: [1.00, 0.38, 0.28] },
    eclipse:  { c1: [0.78, 0.68, 0.94], c2: [0.38, 0.58, 1.00] },
  };

  function createWordmark(host) {
    var cv = document.createElement('canvas');
    var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;

    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }

    var vs = sh(gl.VERTEX_SHADER, VS);
    var fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return null;
    var pr = gl.createProgram();
    gl.attachShader(pr, vs);
    gl.attachShader(pr, fs);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(pr, 'uRes');
    var uT = gl.getUniformLocation(pr, 'uT');
    var uH = gl.getUniformLocation(pr, 'uH');
    var uP = gl.getUniformLocation(pr, 'uP');
    var uC1 = gl.getUniformLocation(pr, 'uC1');
    var uC2 = gl.getUniformLocation(pr, 'uC2');

    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

    var mc = document.createElement('canvas');
    var text = host.textContent.trim();
    var cw = 1, ch = 1, padT = 0;
    var realm = document.documentElement.getAttribute('data-realm') || 'aether';

    cv.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;display:block;';
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';

    function layout() {
      var cs = getComputedStyle(host);
      var F = parseFloat(cs.fontSize) || 96;
      var lh = parseFloat(cs.lineHeight) || F * 0.85;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var ctx = mc.getContext('2d');
      var fontStr = '400 ' + F + 'px "Cinzel", Georgia, serif';
      ctx.font = fontStr;
      if ('letterSpacing' in ctx) ctx.letterSpacing = (0.08 * F) + 'px';
      ctx.textBaseline = 'alphabetic';

      var m = ctx.measureText(text);
      var asc = m.fontBoundingBoxAscent || F * 0.86;
      var desc = m.fontBoundingBoxDescent || F * 0.22;
      var bY = (lh - (asc + desc)) / 2 + asc;
      padT = Math.ceil(F * 0.26);
      cw = Math.ceil(Math.max(host.clientWidth, m.width + F * 0.16));
      ch = Math.ceil(lh + padT + F * 0.14);

      mc.width = Math.max(2, Math.round(cw * dpr));
      mc.height = Math.max(2, Math.round(ch * dpr));
      ctx = mc.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = fontStr;
      if ('letterSpacing' in ctx) ctx.letterSpacing = (0.08 * F) + 'px';
      ctx.textBaseline = 'alphabetic';
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = '#fff';
      ctx.fillText(text, 0, padT + bY);

      cv.width = mc.width;
      cv.height = mc.height;
      cv.style.width = cw + 'px';
      cv.style.height = ch + 'px';
      cv.style.top = -padT + 'px';
      gl.viewport(0, 0, cv.width, cv.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mc);
      gl.uniform2f(uRes, cw, ch);
      draw();
    }

    var P = Array.from({ length: 6 }, function () { return { x: 0, y: 0, e: 0 }; });
    var tgt = { x: 0, y: 0, in: false };
    var H = 0, E = 0, t = 0, raf = 0, last = 0, lx = 0, ly = 0, lt = 0;
    var arr = new Float32Array(18);

    function draw() {
      var pal = PAL[realm] || PAL.aether;
      gl.uniform3fv(uC1, pal.c1);
      gl.uniform3fv(uC2, pal.c2);
      for (var i = 0; i < 6; i++) {
        arr[i * 3] = P[i].x;
        arr[i * 3 + 1] = P[i].y;
        arr[i * 3 + 2] = P[i].e * (1 - i * 0.12);
      }
      gl.uniform3fv(uP, arr);
      gl.uniform1f(uT, t);
      gl.uniform1f(uH, H);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      t += dt;
      H += ((tgt.in ? 1 : 0) - H) * (1 - Math.exp(-dt * (tgt.in ? 3.2 : 2.2)));
      E *= Math.exp(-dt * 1.1);
      E = Math.max(E, tgt.in ? 0.34 : 0);
      P[0].x += (tgt.x - P[0].x) * (1 - Math.exp(-dt * 12));
      P[0].y += (tgt.y - P[0].y) * (1 - Math.exp(-dt * 12));
      P[0].e += (E - P[0].e) * (1 - Math.exp(-dt * 8));
      for (var i = 1; i < 6; i++) {
        var k = 1 - Math.exp(-dt * 6.5);
        P[i].x += (P[i - 1].x - P[i].x) * k;
        P[i].y += (P[i - 1].y - P[i].y) * k;
        P[i].e += (P[i - 1].e - P[i].e) * k;
      }
      draw();
      if (!tgt.in && H < 0.002) {
        H = 0; E = 0;
        P.forEach(function (p) { p.e = 0; });
        draw();
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    function wake() {
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }

    host.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = cv.getBoundingClientRect();
      var x = e.clientX - r.left;
      var y = e.clientY - r.top;
      var now = performance.now();
      if (!tgt.in) {
        P.forEach(function (p) { p.x = x; p.y = y; });
        lx = x; ly = y; lt = now;
      }
      var sp = Math.hypot(x - lx, y - ly) / Math.max(0.008, (now - lt) / 1000);
      E = Math.max(E, Math.min(1.0, sp / 750));
      lx = x; ly = y; lt = now;
      tgt.x = x; tgt.y = y; tgt.in = true;
      wake();
    }, { passive: true });

    host.addEventListener('pointerleave', function () { tgt.in = false; wake(); });

    host.appendChild(cv);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { layout(); host.style.color = 'transparent'; });
    } else {
      layout();
      host.style.color = 'transparent';
    }

    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 160); });

    return {
      relayout: layout,
      setRealm: function (r) { realm = r; draw(); },
    };
  }

  window.AetherWordmark = { create: createWordmark };
})();
