/* ==========================================================================
   AETHER DESIGN SYSTEM — LIVE WEBGL STAGE ENGINE
   Pass 1: Aurora Nebula + Molten Eclipse Corona fragment shader
   Pass 2: 14,000-point 3D morphing particle field across 5 scroll Acts:
           0.00 Eclipse Ring -> 0.25 Celestial Helix -> 0.52 Harmonic Wave
           -> 0.78 Singularity Vortex -> 1.00 Astral Galaxy
   Zero external dependencies; runs natively via file:// at 60fps.
   ========================================================================== */

(function () {
  'use strict';

  var REALMS = {
    aether: {
      bg: [0.020, 0.016, 0.026],
      c1: [0.95, 0.68, 0.34],   // Molten Gold
      c2: [1.00, 0.44, 0.34],   // Solar Coral
      c3: [0.42, 0.60, 1.00],   // Celestial Cobalt
    },
    solstice: {
      bg: [0.035, 0.016, 0.012],
      c1: [0.98, 0.58, 0.24],   // Burnt Ember
      c2: [1.00, 0.34, 0.22],   // Corona Red-Coral
      c3: [1.00, 0.84, 0.52],   // Champagne Flare
    },
    eclipse: {
      bg: [0.016, 0.016, 0.036],
      c1: [0.76, 0.66, 0.92],   // Twilight Veil
      c2: [0.36, 0.56, 1.00],   // Astral Blue
      c3: [0.92, 0.76, 0.54],   // Pale Gold Rim
    },
  };

  /* ---------------- PASS 1: AURORA + ECLIPSE BACKDROP SHADERS ---------------- */
  var BG_VS = [
    'attribute vec2 aPos;',
    'varying vec2 vUv;',
    'void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }',
  ].join('\n');

  var BG_FS = [
    'precision highp float;',
    'varying vec2 vUv;',
    'uniform vec2 uRes;',
    'uniform float uTime;',
    'uniform float uProgress;',
    'uniform float uBloom;',
    'uniform vec2 uMouse;',
    'uniform vec3 uBg;',
    'uniform vec3 uC1;',
    'uniform vec3 uC2;',
    'uniform vec3 uC3;',

    'float hash(vec2 p){',
    '  p = fract(p * vec2(123.34, 456.21));',
    '  p += dot(p, p + 45.32);',
    '  return fract(p.x * p.y);',
    '}',
    'float noise(vec2 p){',
    '  vec2 i = floor(p), f = fract(p);',
    '  f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),',
    '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);',
    '}',
    'float fbm(vec2 p){',
    '  float v = 0.0, a = 0.5;',
    '  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);',
    '  for(int i = 0; i < 4; i++){',
    '    v += a * noise(p);',
    '    p = rot * p * 2.02;',
    '    a *= 0.5;',
    '  }',
    '  return v;',
    '}',

    'void main(){',
    '  vec2 uv = vUv;',
    '  float aspect = uRes.x / max(uRes.y, 1.0);',
    '  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);',
    '  p -= uMouse * 0.06;',

    '  float t = uTime * 0.14;',
    '  float n1 = fbm(p * 1.45 + vec2(t * 0.6, -t * 0.35 + uProgress * 1.4));',
    '  float n2 = fbm(p * 2.1 - vec2(t * 0.45, t * 0.5 - uProgress * 0.9) + n1 * 0.8);',

    '  // Layered Aurora Ribbons (New Era DNA)',
    '  float ribbonA = smoothstep(0.28, 0.85, n1) * exp(-abs(p.y + 0.12 - sin(p.x * 1.8 + t) * 0.22) * 2.1);',
    '  float ribbonB = smoothstep(0.32, 0.90, n2) * exp(-abs(p.y - 0.16 + cos(p.x * 1.5 - t * 0.8) * 0.24) * 2.4);',

    '  vec3 col = uBg;',
    '  col += mix(uC2, uC1, 0.45) * ribbonA * 0.32 * uBloom;',
    '  col += uC3 * ribbonB * 0.28 * uBloom;',

    '  // Annular Eclipse Corona (NOIR DNA) — strongest in Hero & Singularity',
    '  float eclipseWeight = (1.0 - smoothstep(0.0, 0.36, uProgress)) * 0.95',
    '                      + smoothstep(0.62, 0.82, uProgress) * (1.0 - smoothstep(0.84, 0.96, uProgress)) * 0.85;',
    '  float r = length(p);',
    '  float ring = exp(-pow((r - 0.31) * 14.0, 2.0));',
    '  float halo = exp(-abs(r - 0.31) * 4.8) * (0.65 + 0.35 * sin(atan(p.y, p.x) * 3.0 + uTime * 0.7));',
    '  float coreMask = smoothstep(0.25, 0.31, r);',
    '  col = mix(col * 0.35, col, mix(1.0, coreMask, eclipseWeight * 0.7));',
    '  col += (uC1 * ring * 0.62 + mix(uC1, uC3, 0.35) * halo * 0.22) * eclipseWeight * uBloom;',

    '  // Galaxy core radiance at Act V',
    '  float galWeight = smoothstep(0.86, 1.0, uProgress);',
    '  col += mix(uC1, uC3, clamp(r * 1.6, 0.0, 1.0)) * exp(-r * 3.2) * 0.36 * galWeight * uBloom;',

    '  // Subtle filmic grain',
    '  float g = (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.018;',
    '  col += g;',

    '  gl_FragColor = vec4(max(col, 0.0), 1.0);',
    '}',
  ].join('\n');

  /* ---------------- PASS 2: 3D MORPHING PARTICLE FIELD SHADERS ---------------- */
  var PT_VS = [
    'precision highp float;',
    'attribute vec3 aRing;',
    'attribute vec3 aHelix;',
    'attribute vec3 aWave;',
    'attribute vec3 aVortex;',
    'attribute vec3 aGalaxy;',
    'attribute vec3 aMeta;', // x: colorMix, y: size, z: phase

    'uniform float uTime;',
    'uniform float uProgress;',
    'uniform float uIntro;',
    'uniform float uAspect;',
    'uniform vec2 uMouse;',
    'uniform float uDpr;',

    'varying float vMix;',
    'varying float vAlpha;',

    'mat2 rot2(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }',

    'void main(){',
    '  float p = clamp(uProgress, 0.0, 1.0);',
    '  vec3 pos;',

    '  if (p < 0.25) {',
    '    float k = smoothstep(0.0, 0.25, p);',
    '    pos = mix(aRing, aHelix, k);',
    '  } else if (p < 0.52) {',
    '    float k = smoothstep(0.25, 0.52, p);',
    '    pos = mix(aHelix, aWave, k);',
    '  } else if (p < 0.78) {',
    '    float k = smoothstep(0.52, 0.78, p);',
    '    pos = mix(aWave, aVortex, k);',
    '  } else {',
    '    float k = smoothstep(0.78, 1.0, p);',
    '    pos = mix(aVortex, aGalaxy, k);',
    '  }',

    '  // Organic harmonic motion per act',
    '  float ph = aMeta.z;',
    '  float waveAct = smoothstep(0.32, 0.52, p) * (1.0 - smoothstep(0.58, 0.78, p));',
    '  pos.y += sin(pos.x * 1.45 + uTime * 1.1 + ph) * 0.28 * waveAct;',
    '  pos.z += cos(pos.x * 0.9 - uTime * 0.85) * 0.16 * waveAct;',

    '  // Ambient celestial rotation',
    '  float spin = uTime * 0.14 + p * 2.4;',
    '  pos.xz = rot2(spin * (1.0 - waveAct * 0.75)) * pos.xz;',
    '  pos.yz = rot2(sin(uTime * 0.18) * 0.12 + uMouse.y * 0.22 + (0.28 * smoothstep(0.75, 1.0, p))) * pos.yz;',
    '  pos.xz = rot2(uMouse.x * 0.28) * pos.xz;',

    '  // Intro camera dolly (2.4s easeOutCubic)',
    '  float camZ = mix(3.4, 5.4, uIntro) - smoothstep(0.6, 0.82, p) * 1.4 + smoothstep(0.84, 1.0, p) * 1.6;',
    '  vec3 viewPos = pos;',
    '  viewPos.z -= camZ;',

    '  float depth = max(0.35, -viewPos.z);',
    '  float fov = 1.68;',
    '  vec2 proj = (viewPos.xy * fov) / depth;',
    '  proj.x /= max(uAspect, 0.45);',

    '  gl_Position = vec4(proj, clamp(depth / 22.0, -0.99, 0.99), 1.0);',
    '  float twinkle = 0.72 + 0.28 * sin(uTime * 2.2 + ph * 6.2831);',
    '  gl_PointSize = clamp((aMeta.y * 12.5 * uDpr) / depth, 1.2, 16.0);',
    '  vMix = aMeta.x;',
    '  vAlpha = clamp((1.0 - smoothstep(6.5, 13.5, depth)) * twinkle * 0.86, 0.08, 0.95);',
    '}',
  ].join('\n');

  var PT_FS = [
    'precision highp float;',
    'varying float vMix;',
    'varying float vAlpha;',
    'uniform vec3 uC1;',
    'uniform vec3 uC2;',
    'uniform vec3 uC3;',
    'uniform float uBloom;',

    'void main(){',
    '  vec2 d = gl_PointCoord - 0.5;',
    '  float r2 = dot(d, d);',
    '  if (r2 > 0.25) discard;',
    '  float soft = exp(-r2 * 16.0);',
    '  float core = exp(-r2 * 44.0);',
    '  vec3 base = vMix < 0.5',
    '    ? mix(uC1, uC2, vMix * 2.0)',
    '    : mix(uC2, uC3, (vMix - 0.5) * 2.0);',
    '  vec3 col = mix(base, vec3(1.0, 0.97, 0.92), core * 0.65);',
    '  gl_FragColor = vec4(col * (0.85 + 0.45 * uBloom), soft * vAlpha);',
    '}',
  ].join('\n');

  function compile(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('AETHER shader compile error:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  function link(gl, vsSrc, fsSrc) {
    var vs = compile(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('AETHER program link error:', gl.getProgramInfoLog(prog));
      return null;
    }
    return prog;
  }

  function createAetherStage(canvas) {
    var gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return createFallback2D(canvas);

    var bgProg = link(gl, BG_VS, BG_FS);
    var ptProg = link(gl, PT_VS, PT_FS);
    if (!bgProg || !ptProg) return createFallback2D(canvas);

    // Fullscreen quad buffer
    var quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // Generate 14,000 deterministic particles across 5 sculpted geometries
    var COUNT = 14000;
    var ring = new Float32Array(COUNT * 3);
    var helix = new Float32Array(COUNT * 3);
    var wave = new Float32Array(COUNT * 3);
    var vortex = new Float32Array(COUNT * 3);
    var galaxy = new Float32Array(COUNT * 3);
    var meta = new Float32Array(COUNT * 3);

    // Seeded PRNG so layout is consistent & crisp
    var seed = 4219;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    var gridSide = Math.ceil(Math.sqrt(COUNT));
    for (var i = 0; i < COUNT; i++) {
      var i3 = i * 3;
      var u = rnd();
      var v = rnd();

      // 1. Eclipse Ring (luminous halo torus + outer orbital dust)
      var isDust = rnd() < 0.22;
      var theta = u * Math.PI * 2;
      var phi = v * Math.PI * 2;
      var majR = isDust ? 1.2 + rnd() * 2.4 : 1.75 + (rnd() - 0.5) * 0.28;
      var minR = isDust ? 0.55 : 0.16 + rnd() * 0.22;
      ring[i3]     = (majR + minR * Math.cos(phi)) * Math.cos(theta);
      ring[i3 + 1] = (majR + minR * Math.cos(phi)) * Math.sin(theta) * 0.94;
      ring[i3 + 2] = minR * Math.sin(phi) * 1.45;

      // 2. Celestial Double Helix (2 glowing strands + connecting rungs)
      var strand = i % 2;
      var hT = (i / COUNT) * 6.4 - 3.2;
      var hAng = hT * 2.25 + strand * Math.PI;
      var isRung = i % 9 === 0;
      var hRad = isRung ? (rnd() * 2 - 1) * 1.05 : 1.08 + (rnd() - 0.5) * 0.22;
      helix[i3]     = Math.cos(hAng) * hRad;
      helix[i3 + 1] = hT * 0.85;
      helix[i3 + 2] = Math.sin(hAng) * hRad;

      // 3. Harmonic Wave Field (expansive cosmic plane)
      var gx = (i % gridSide) / gridSide - 0.5;
      var gz = Math.floor(i / gridSide) / gridSide - 0.5;
      wave[i3]     = gx * 7.4 + (rnd() - 0.5) * 0.06;
      wave[i3 + 1] = -0.35 + Math.sin(gx * 9.0) * 0.35 + (rnd() - 0.5) * 0.14;
      wave[i3 + 2] = gz * 6.2 + (rnd() - 0.5) * 0.06;

      // 4. Obsidian Singularity Vortex (deep gravitational funnel)
      var vr = 0.28 + Math.pow(rnd(), 0.72) * 2.85;
      var va = vr * 3.8 + rnd() * Math.PI * 2;
      var vy = -1.6 / (vr + 0.35) + 0.95;
      vortex[i3]     = Math.cos(va) * vr;
      vortex[i3 + 1] = vy * 0.7 + (rnd() - 0.5) * 0.15;
      vortex[i3 + 2] = Math.sin(va) * vr;

      // 5. Astral Spiral Galaxy (3 logarithmic arms + molten core)
      var arm = i % 3;
      var gr = Math.pow(rnd(), 0.78) * 3.35;
      var gAng = (arm / 3) * Math.PI * 2 + gr * 1.65 + (rnd() - 0.5) * (0.45 + gr * 0.12);
      galaxy[i3]     = Math.cos(gAng) * gr;
      galaxy[i3 + 1] = (rnd() - 0.5) * (0.65 * Math.exp(-gr * 0.75) + 0.12);
      galaxy[i3 + 2] = Math.sin(gAng) * gr;

      // Meta: color mix (0=gold, 0.5=coral, 1=cobalt), particle size, twinkle phase
      meta[i3]     = Math.min(1, Math.max(0, gr / 3.35 * 0.72 + rnd() * 0.28));
      meta[i3 + 1] = 0.55 + Math.pow(rnd(), 2.2) * 1.95;
      meta[i3 + 2] = rnd();
    }

    function makeBuf(arr) {
      var b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
      return b;
    }

    var bufs = {
      ring: makeBuf(ring),
      helix: makeBuf(helix),
      wave: makeBuf(wave),
      vortex: makeBuf(vortex),
      galaxy: makeBuf(galaxy),
      meta: makeBuf(meta),
    };

    var bgLoc = {
      aPos: gl.getAttribLocation(bgProg, 'aPos'),
      uRes: gl.getUniformLocation(bgProg, 'uRes'),
      uTime: gl.getUniformLocation(bgProg, 'uTime'),
      uProgress: gl.getUniformLocation(bgProg, 'uProgress'),
      uBloom: gl.getUniformLocation(bgProg, 'uBloom'),
      uMouse: gl.getUniformLocation(bgProg, 'uMouse'),
      uBg: gl.getUniformLocation(bgProg, 'uBg'),
      uC1: gl.getUniformLocation(bgProg, 'uC1'),
      uC2: gl.getUniformLocation(bgProg, 'uC2'),
      uC3: gl.getUniformLocation(bgProg, 'uC3'),
    };

    var ptLoc = {
      aRing: gl.getAttribLocation(ptProg, 'aRing'),
      aHelix: gl.getAttribLocation(ptProg, 'aHelix'),
      aWave: gl.getAttribLocation(ptProg, 'aWave'),
      aVortex: gl.getAttribLocation(ptProg, 'aVortex'),
      aGalaxy: gl.getAttribLocation(ptProg, 'aGalaxy'),
      aMeta: gl.getAttribLocation(ptProg, 'aMeta'),
      uTime: gl.getUniformLocation(ptProg, 'uTime'),
      uProgress: gl.getUniformLocation(ptProg, 'uProgress'),
      uIntro: gl.getUniformLocation(ptProg, 'uIntro'),
      uAspect: gl.getUniformLocation(ptProg, 'uAspect'),
      uMouse: gl.getUniformLocation(ptProg, 'uMouse'),
      uDpr: gl.getUniformLocation(ptProg, 'uDpr'),
      uC1: gl.getUniformLocation(ptProg, 'uC1'),
      uC2: gl.getUniformLocation(ptProg, 'uC2'),
      uC3: gl.getUniformLocation(ptProg, 'uC3'),
      uBloom: gl.getUniformLocation(ptProg, 'uBloom'),
    };

    var state = {
      progress: 0,
      targetProgress: 0,
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
      bloom: 1.0,
      targetBloom: 1.0,
      motionScale: 1.0,
      realm: 'aether',
      curBg: REALMS.aether.bg.slice(),
      curC1: REALMS.aether.c1.slice(),
      curC2: REALMS.aether.c2.slice(),
      curC3: REALMS.aether.c3.slice(),
      t0: performance.now(),
      time: 0,
      dpr: 1,
      w: 1,
      h: 1,
      reducedMotion: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };

    function resize() {
      state.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      state.w = Math.max(1, Math.floor(window.innerWidth * state.dpr));
      state.h = Math.max(1, Math.floor(window.innerHeight * state.dpr));
      canvas.width = state.w;
      canvas.height = state.h;
      gl.viewport(0, 0, state.w, state.h);
    }

    function lerp3(cur, tgt, k) {
      cur[0] += (tgt[0] - cur[0]) * k;
      cur[1] += (tgt[1] - cur[1]) * k;
      cur[2] += (tgt[2] - cur[2]) * k;
    }

    function bindAttr(buf, loc) {
      if (loc < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
    }

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!state.reducedMotion) state.time += dt * state.motionScale;

      var kSmooth = 1 - Math.exp(-dt * 5.2);
      state.progress += (state.targetProgress - state.progress) * kSmooth;
      state.mouseX += (state.targetMouseX - state.mouseX) * (1 - Math.exp(-dt * 4.0));
      state.mouseY += (state.targetMouseY - state.mouseY) * (1 - Math.exp(-dt * 4.0));
      state.bloom += (state.targetBloom - state.bloom) * (1 - Math.exp(-dt * 5.0));

      var R = REALMS[state.realm] || REALMS.aether;
      var kColor = 1 - Math.exp(-dt * 2.4);
      lerp3(state.curBg, R.bg, kColor);
      lerp3(state.curC1, R.c1, kColor);
      lerp3(state.curC2, R.c2, kColor);
      lerp3(state.curC3, R.c3, kColor);

      var introRaw = Math.min(1, (now - state.t0) / 2400);
      var introEase = 1 - Math.pow(1 - introRaw, 3);

      // Pass 1: Aurora + Eclipse Backdrop
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(bgLoc.aPos);
      gl.vertexAttribPointer(bgLoc.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(bgLoc.uRes, state.w, state.h);
      gl.uniform1f(bgLoc.uTime, state.time);
      gl.uniform1f(bgLoc.uProgress, state.progress);
      gl.uniform1f(bgLoc.uBloom, state.bloom);
      gl.uniform2f(bgLoc.uMouse, state.mouseX, state.mouseY);
      gl.uniform3fv(bgLoc.uBg, state.curBg);
      gl.uniform3fv(bgLoc.uC1, state.curC1);
      gl.uniform3fv(bgLoc.uC2, state.curC2);
      gl.uniform3fv(bgLoc.uC3, state.curC3);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Pass 2: 14,000 Additive 3D Particles
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(ptProg);
      bindAttr(bufs.ring, ptLoc.aRing);
      bindAttr(bufs.helix, ptLoc.aHelix);
      bindAttr(bufs.wave, ptLoc.aWave);
      bindAttr(bufs.vortex, ptLoc.aVortex);
      bindAttr(bufs.galaxy, ptLoc.aGalaxy);
      bindAttr(bufs.meta, ptLoc.aMeta);
      gl.uniform1f(ptLoc.uTime, state.time);
      gl.uniform1f(ptLoc.uProgress, state.progress);
      gl.uniform1f(ptLoc.uIntro, introEase);
      gl.uniform1f(ptLoc.uAspect, state.w / Math.max(state.h, 1));
      gl.uniform2f(ptLoc.uMouse, state.mouseX, state.mouseY);
      gl.uniform1f(ptLoc.uDpr, state.dpr);
      gl.uniform3fv(ptLoc.uC1, state.curC1);
      gl.uniform3fv(ptLoc.uC2, state.curC2);
      gl.uniform3fv(ptLoc.uC3, state.curC3);
      gl.uniform1f(ptLoc.uBloom, state.bloom);
      gl.drawArrays(gl.POINTS, 0, COUNT);

      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      state.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      state.targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    }, { passive: true });

    requestAnimationFrame(frame);

    return {
      setProgress: function (p, instant) {
        state.targetProgress = Math.max(0, Math.min(1, p));
        if (instant) state.progress = state.targetProgress;
      },
      setRealm: function (r) {
        if (REALMS[r]) state.realm = r;
      },
      setBloom: function (on) {
        state.targetBloom = on ? 1.0 : 0.42;
      },
      setMotion: function (on) {
        state.motionScale = on ? 1.0 : 0.08;
      },
      replayIntro: function () {
        state.t0 = performance.now();
      },
    };
  }

  /* Graceful 2D fallback if WebGL is unavailable */
  function createFallback2D(canvas) {
    var ctx = canvas.getContext('2d');
    var realm = 'aether';
    function draw() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      var g = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.45, 20, canvas.width * 0.5, canvas.height * 0.5, canvas.width * 0.65);
      g.addColorStop(0, realm === 'eclipse' ? '#1c1836' : realm === 'solstice' ? '#2c140a' : '#241a10');
      g.addColorStop(1, '#050406');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    draw();
    window.addEventListener('resize', draw);
    return {
      setProgress: function () {},
      setRealm: function (r) { realm = r; draw(); },
      setBloom: function () {},
      setMotion: function () {},
      replayIntro: function () {},
    };
  }

  window.AetherStage = { create: createAetherStage };
})();
