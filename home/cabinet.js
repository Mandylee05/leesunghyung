/* 캐비닛 내진시험 실시간 시뮬레이션 (홈페이지 시안 공용 위젯)
   원본: demo3d/index.html — Newmark 평균가속도법, Δt 1 ms, 5개 모드 중첩, FRS 64점(0.5~50 Hz)
   사용: const sim = Cabinet.mount(el, {theme:'dark'|'light'|'clear', camDist, preroll, freeze, onTick})
   AI API 없음. Three.js(로컬 vendor) 만 사용. */
(function () {
  const DT = 0.001, TREC = 20, TEND = 23, N = Math.round(TREC / DT), G = 9.80665, H = 2.2, Y0 = 0.1;
  const LV = { sse: { z: 0.03, pga: 0.40, name: 'SSE · 3% damping' }, obe: { z: 0.02, pga: 0.20, name: 'OBE · 2% damping' } };
  const MODES = [
    { f: 11.8, name: 'X bending', p: 1.42, sh: 'b1', ax: 'x', ex: [1, 0] },
    { f: 14.6, name: 'Y bending', p: 1.38, sh: 'b1', ax: 'y', ex: [0, 1] },
    { f: 23.1, name: 'Torsion', p: 0.9, sh: 't', ax: 't', ex: [0.6, 0.4] },
    { f: 38.5, name: 'X 2nd bending', p: -0.52, sh: 'b2', ax: 'x', ex: [1, 0] },
    { f: 41.2, name: 'Y 2nd bending', p: -0.50, sh: 'b2', ax: 'y', ex: [0, 1] }];
  const NF = 64, FR = Array.from({ length: NF }, (_, i) => 0.5 * Math.pow(100, i / (NF - 1)));
  const BANDS = ['#0000ff', '#00a2ff', '#00ffff', '#00ffa2', '#00ff00', '#a2ff00', '#ffff00', '#ffa200', '#ff0000'];
  const SH = { b1: x => 1 - Math.cos(Math.PI * x / 2), b2: x => -Math.sin(1.5 * Math.PI * x), t: x => x };

  function bank(freqs, z) {
    const n = freqs.length, o = { n, K: new Float64Array(n), C: new Float64Array(n), KE: new Float64Array(n), u: new Float64Array(n), v: new Float64Array(n), a: new Float64Array(n), mx: new Float64Array(n) };
    for (let i = 0; i < n; i++) { const w = 2 * Math.PI * freqs[i]; o.K[i] = w * w; o.C[i] = 2 * z * w; o.KE[i] = o.K[i] + 4 / DT / DT + 2 * o.C[i] / DT }
    return o
  }
  function adv(o, i, p) {
    const u = o.u[i], v = o.v[i], a = o.a[i], c = o.C[i];
    const u1 = (p + 4 * u / DT / DT + 4 * v / DT + a + c * (2 * u / DT + v)) / o.KE[i];
    const v1 = 2 * (u1 - u) / DT - v; o.a[i] = 4 * (u1 - u) / DT / DT - 4 * v / DT - a; o.u[i] = u1; o.v[i] = v1
  }
  function rng(s) { s = s % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647 }
  function makeWave(sd, pga) {
    const r = rng(sd), out = new Float32Array(N + 1), flt = bank([2.5, 7], 0.6), wt = [1, 0.75];
    const gs = () => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()) };
    const tau = 1 / (2 * Math.PI * 0.25), al = tau / (tau + DT); let px = 0, py = 0, mx = 0;
    for (let i = 0; i <= N; i++) {
      const t = i * DT, w = gs() * 30; let s = 0;
      for (let j = 0; j < 2; j++) { adv(flt, j, -w); s += wt[j] * -(flt.C[j] * flt.v[j] + flt.K[j] * flt.u[j]) }
      const e = t < 2 ? (t / 2) ** 2 : t < 9 ? 1 : Math.exp(-0.35 * (t - 9)); const x = s * e; py = al * (py + x - px); px = x; out[i] = py; mx = Math.max(mx, Math.abs(py))
    }
    for (let i = 0; i <= N; i++) out[i] *= pga / mx; return out
  }

  const THEMES = {
    dark: { bg: 0x11161b, slab: 0x3a434b, grid1: 0x5d6a75, grid2: 0x2f3940, hemi: [0xdfe8ff, 0x1b2026, 0.75] },
    light: { bg: 0xeef1f4, slab: 0xd9dee3, grid1: 0xa9b3bc, grid2: 0xc6cdd3, hemi: [0xffffff, 0x9aa3ab, 0.85] },
    clear: { bg: null, slab: 0x2a3138, grid1: 0x56636e, grid2: 0x2b343b, hemi: [0xdfe8ff, 0x1b2026, 0.75] },
    clearLight: { bg: null, slab: 0xdfe3e7, grid1: 0xb2bbc3, grid2: 0xcfd5da, hemi: [0xffffff, 0x9aa3ab, 0.85] }
  };

  function mount(box, opt = {}) {
    const th = THEMES[opt.theme || 'dark'];
    const S = { lvl: opt.level || 'sse', scale: opt.scale || 100, contour: opt.contour !== false, running: true, k: 0, acc: 0, seed: opt.seed || 7, rec: 1,
      gv: [0, 0], gd: [0, 0], aTop: [0, 0], dTop: 0, curG: 0, peakG: 0, peakT: 0, peakD: 0, runMax: 0.2, HN: 600, hI: 0 };
    S.hG = new Float32Array(S.HN); S.hT = new Float32Array(S.HN);
    S.FR = FR; S.MODES = MODES; S.G = G; S.LV = LV; S.TREC = TREC;
    let wx, wy, MB;
    function newRecord() {
      const L = LV[S.lvl]; wx = makeWave(S.seed, L.pga); wy = makeWave(S.seed + 977, L.pga);
      S.SX = bank(FR, L.z); S.SY = bank(FR, L.z); MB = bank(MODES.map(m => m.f), L.z);
      S.k = 0; S.acc = 0; S.peakG = S.peakT = S.peakD = 0; S.runMax = 0.2; S.gv = [0, 0]; S.gd = [0, 0]; S.hG.fill(0); S.hT.fill(0)
    }
    function step() {
      const k = S.k, ax = k <= N ? wx[k] * G : 0, ay = k <= N ? wy[k] * G : 0, SX = S.SX, SY = S.SY;
      for (let j = 0; j < NF; j++) {
        adv(SX, j, -ax); adv(SY, j, -ay);
        const a1 = Math.abs(SX.a[j] + ax), a2 = Math.abs(SY.a[j] + ay); if (a1 > SX.mx[j]) SX.mx[j] = a1; if (a2 > SY.mx[j]) SY.mx[j] = a2
      }
      let tx = ax, ty = ay, ux = 0, uy = 0, tt = 0;
      for (let i = 0; i < 5; i++) {
        const m = MODES[i]; adv(MB, i, -(m.ex[0] * ax + m.ex[1] * ay)); const q = MB.u[i];
        if (m.ax === 'x') { tx += m.p * MB.a[i]; ux += m.p * q } else if (m.ax === 'y') { ty += m.p * MB.a[i]; uy += m.p * q } else tt += m.p * q
      }
      S.aTop = [tx, ty]; const tau = 1.5, gk = [ax, ay];
      for (let d = 0; d < 2; d++) { S.gv[d] = (S.gv[d] + gk[d] * DT) * (1 - DT / tau); S.gd[d] = (S.gd[d] + S.gv[d] * DT) * (1 - DT / tau) }
      S.dTop = Math.hypot(ux + 0.3 * tt, uy + 0.4 * tt) * 1000; S.curG = ax;
      S.peakG = Math.max(S.peakG, Math.abs(ax)); S.peakT = Math.max(S.peakT, Math.abs(tx)); S.peakD = Math.max(S.peakD, S.dTop); S.runMax = Math.max(S.runMax, S.dTop);
      if (k % 10 === 0) { S.hG[S.hI] = ax / G; S.hT[S.hI] = tx / G; S.hI = (S.hI + 1) % S.HN }
      S.k++
    }
    S.t = () => S.k * DT;
    S.phase = () => { const t = S.t(); return t < 2 ? 'Onset' : t < 9 ? 'Strong motion' : t < TREC ? 'Decay' : 'Free vibration' };

    /* 3D */
    let R = null, scene, cam, ctl, ground, parts = [], BCOL = [];
    function addPart(w, h, d, x, y, z, col, o = {}) {
      const g = new THREE.BoxGeometry(w, h, d, o.ws || 1, o.hs || 1, 1); g.translate(x, y, z);
      const n = g.attributes.position.count, cl = new Float32Array(n * 3), c = new THREE.Color(col);
      for (let i = 0; i < n; i++) { cl[i * 3] = c.r; cl[i * 3 + 1] = c.g; cl[i * 3 + 2] = c.b }
      g.setAttribute('color', new THREE.BufferAttribute(cl, 3));
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: o.met ?? 0.35, roughness: o.rough ?? 0.55, transparent: !!o.op, opacity: o.op || 1, emissive: o.em || 0x000000, depthWrite: !o.op });
      const m = new THREE.Mesh(g, mat); m.castShadow = !o.op; m.receiveShadow = true; ground.add(m);
      if (o.rigid) return m;
      parts.push({ g, o: Float32Array.from(g.attributes.position.array), base: c, st: !!o.st }); return m
    }
    function build3D() {
      R = new THREE.WebGLRenderer({ antialias: true, alpha: th.bg === null, preserveDrawingBuffer: true });
      R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true;
      R.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none';
      box.prepend(R.domElement);
      scene = new THREE.Scene(); if (th.bg !== null) scene.background = new THREE.Color(th.bg);
      cam = new THREE.PerspectiveCamera(opt.fov || 34, 1, 0.1, 50);
      const dir = new THREE.Vector3(...(opt.camDir || [3.2, 2.2, 3.8])).normalize();
      ctl = new THREE.OrbitControls(cam, R.domElement); ctl.target.set(...(opt.target || [0, 1.15, 0]));
      ctl.enableDamping = true; ctl.minDistance = 2.2; ctl.maxDistance = 9; ctl.maxPolarAngle = 1.52; ctl.enablePan = false; ctl.enableZoom = !!opt.zoom;
      if (opt.autoRotate) { ctl.autoRotate = true; ctl.autoRotateSpeed = opt.autoRotate }
      scene.add(new THREE.HemisphereLight(...th.hemi));
      const L = new THREE.DirectionalLight(0xffffff, 0.95); L.position.set(3, 6, 4); L.castShadow = true; L.shadow.mapSize.set(1024, 1024);
      Object.assign(L.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); scene.add(L);
      const fill = new THREE.DirectionalLight(0x9fb4ff, 0.25); fill.position.set(-4, 2, -3); scene.add(fill);
      ground = new THREE.Group(); scene.add(ground);
      addPart(opt.slab || 3.2, 0.2, (opt.slab || 3.2) * 0.8, 0, -0.1, 0, th.slab, { rigid: 1, met: 0.1, rough: 0.9 });
      const grid = new THREE.GridHelper(opt.slab || 3.2, 16, th.grid1, th.grid2); grid.position.y = 0.002; grid.scale.z = 0.8; ground.add(grid);
      addPart(0.86, 0.1, 0.66, 0, 0.05, 0, 0x2b3136, { rigid: 1 });
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        addPart(0.05, 0.03, 0.05, sx * 0.38, 0.115, sz * 0.28, 0xb8a060, { rigid: 1, met: 0.8 });
        addPart(0.05, H, 0.05, sx * 0.375, Y0 + H / 2, sz * 0.275, 0xbfc6c2, { hs: 14, st: 1 })
      }
      const panel = 0xc9cfca;
      for (const sx of [-1, 1]) addPart(0.012, H, 0.55, sx * 0.394, Y0 + H / 2, 0, panel, { hs: 14, ws: 1, st: 1, op: 0.5 });
      addPart(0.75, H, 0.012, 0, Y0 + H / 2, -0.294, panel, { hs: 14, ws: 4, st: 1 });
      addPart(0.82, 0.05, 0.62, 0, Y0 + H + 0.025, 0, 0xb7beba, { st: 1, ws: 4 });
      addPart(0.72, 0.02, 0.52, 0, Y0 + 0.02, 0, 0x9aa19d, { st: 1 });
      addPart(0.72, H * 0.96, 0.008, 0, Y0 + H / 2, 0.3, 0xaed4e6, { hs: 14, ws: 4, op: 0.16, met: 0.1, rough: 0.1 });
      addPart(0.025, 0.16, 0.03, 0.31, Y0 + 1.1, 0.315, 0x22272b, {});
      const cols = [0xd7dcdf, 0x2a2e33, 0xd7dcdf, 0x3b5f86];
      [0.45, 0.95, 1.45, 1.9].forEach((y, s) => {
        addPart(0.7, 0.02, 0.5, 0, Y0 + y - 0.2, 0, 0x8d9591, { st: 1 });
        for (let i = 0; i < 4; i++) {
          const x = -0.255 + i * 0.17, h = 0.2 + ((i + s) % 3) * 0.04;
          addPart(0.13, h, 0.32, x, Y0 + y - 0.19 + h / 2, 0, cols[(i + s) % 4], { met: 0.2, rough: 0.6 });
          addPart(0.02, 0.02, 0.01, x + 0.04, Y0 + y - 0.19 + h - 0.04, 0.165, (i + s) % 3 ? 0x29ff6a : 0xff4433, { em: (i + s) % 3 ? 0x1aa847 : 0xc22a20, met: 0 })
        }
      });
      const fit = () => {
        const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h;
        const d = typeof opt.camDist === 'function' ? opt.camDist(w, h) : (opt.camDist || (w < 560 ? 6.4 : 5.6));
        cam.position.copy(ctl.target).addScaledVector(dir, d); cam.updateProjectionMatrix()
      };
      new ResizeObserver(fit).observe(box); fit();
      BCOL = BANDS.map(c => new THREE.Color(c))
    }
    function deform(amp, Sc, cmax) {
      for (const P of parts) {
        const pos = P.g.attributes.position.array, o = P.o, cl = P.g.attributes.color.array, n = o.length / 3;
        for (let v = 0; v < n; v++) {
          const x = o[v * 3], y = o[v * 3 + 1], z = o[v * 3 + 2]; let xi = (y - Y0) / H; if (xi < 0) xi = 0;
          const b1 = SH.b1(xi), b2 = SH.b2(xi);
          const ux = amp[0] * b1 + amp[3] * b2, uz = amp[1] * b1 + amp[4] * b2, tt = amp[2] * xi;
          const dx = ux - tt * z, dz = uz + tt * x;
          pos[v * 3] = x + dx * Sc; pos[v * 3 + 2] = z + dz * Sc;
          if (P.st) {
            let c = P.base; if (S.contour) { const m = Math.hypot(dx, dz) * 1000 / cmax; const b = Math.min(8, Math.max(0, Math.floor(m * 9))); c = BCOL[b] }
            cl[v * 3] = c.r; cl[v * 3 + 1] = c.g; cl[v * 3 + 2] = c.b
          }
        }
        P.g.attributes.position.needsUpdate = true; if (P.st) P.g.attributes.color.needsUpdate = true
      }
    }
    function render() {
      if (!R) return;
      deform(MODES.map((m, i) => m.p * MB.u[i]), S.scale, S.runMax);
      ground.position.set(S.gd[0], 0, S.gd[1]); ctl.update(); R.render(scene, cam)
    }

    newRecord();
    try { if (!window.THREE || !THREE.OrbitControls) throw 0; build3D() } catch (e) { R = null }
    S.bands = BANDS; S.has3D = !!R;
    const q = new URLSearchParams(location.search);
    const pre = q.has('t') ? +q.get('t') : (opt.preroll || 0);
    while (S.t() < pre) step();
    if (q.has('peak')) { let best = 0, c = 0; while (c < 2500) { step(); c++; if (S.dTop > 0.85 * S.peakD && S.dTop > best) { best = S.dTop; if (c > 300) break } } }
    if (q.has('freeze') || opt.freeze) S.running = false;
    S.speed = opt.speed || 0.25;
    let last = performance.now();
    function frame(now) {
      const dr = Math.min(0.05, (now - last) / 1000); last = now;
      if (S.running) {
        S.acc += dr * S.speed; let c = 0; while (S.acc >= DT && c < 400) { step(); S.acc -= DT; c++ } if (c >= 400) S.acc = 0;
        if (S.t() > TEND) { S.seed += 13; S.rec++; newRecord() }
      }
      render(); opt.onTick && opt.onTick(S);
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame);
    return S
  }

  /* ---- 작은 차트 도우미 ---- */
  function prep(c) {
    const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2);
    if (c.width !== Math.round(r.width * d) || c.height !== Math.round(r.height * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d) }
    const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, r.width, r.height); return [x, r.width, r.height]
  }
  const nice = v => { for (const t of [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5]) if (v / t <= 5) return t; return 5 };
  function sAt(arr, f) { const t = Math.log(f / 0.5) / Math.log(100) * (NF - 1), i = Math.min(NF - 2, Math.floor(t)), r = t - i; return arr[i] * (1 - r) + arr[i + 1] * r }
  function frs(c, S, C, o = {}) {
    const [x, W, Hh] = prep(c); if (W < 10) return; const L = o.axes === false ? 4 : 40, Rr = 8, T = 8, B = o.axes === false ? 4 : 20, w = W - L - Rr, h = Hh - T - B;
    let m = 0.5; for (let j = 0; j < NF; j++) m = Math.max(m, S.SX.mx[j] / G, S.SY.mx[j] / G); const st = nice(m * 1.08); m = Math.ceil(m * 1.08 / st) * st;
    const X = f => L + Math.log(f / 0.5) / Math.log(100) * w, Y = v => T + h - v / m * h;
    x.font = (o.font || '11px system-ui'); x.lineWidth = 1;
    if (o.axes !== false) {
      x.strokeStyle = C.grid; x.fillStyle = C.mute; x.textAlign = 'right'; x.textBaseline = 'middle';
      for (let v = 0; v <= m + 1e-9; v += st) { x.beginPath(); x.moveTo(L, Y(v)); x.lineTo(L + w, Y(v)); x.stroke(); x.fillText(+v.toFixed(2) + (v === 0 ? '' : ' g'), L - 5, Y(v)) }
      x.textAlign = 'center'; x.textBaseline = 'top';
      for (const f of [0.5, 1, 2, 5, 10, 20, 50]) { x.beginPath(); x.moveTo(X(f), T); x.lineTo(X(f), T + h); x.stroke(); x.fillText(f + (f === 50 ? ' Hz' : ''), Math.min(X(f), L + w - 14), T + h + 4) }
      const z = LV.sse.pga; x.setLineDash([3, 4]); x.strokeStyle = C.mute; x.beginPath(); x.moveTo(L, Y(z)); x.lineTo(L + w, Y(z)); x.stroke(); x.setLineDash([])
    }
    const cur = (a, col) => {
      x.strokeStyle = col; x.lineWidth = o.lw || 2; x.beginPath();
      for (let j = 0; j < NF; j++) { const px = X(FR[j]), py = Y(a[j] / G); j ? x.lineTo(px, py) : x.moveTo(px, py) } x.stroke();
      if (o.fill) { x.lineTo(X(50), Y(0)); x.lineTo(X(0.5), Y(0)); x.closePath(); x.globalAlpha = o.fill; x.fillStyle = col; x.fill(); x.globalAlpha = 1 }
    };
    cur(S.SY.mx, C.y); cur(S.SX.mx, C.x);
    if (o.modes !== false && o.axes !== false) {
      x.font = '600 10px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle';
      MODES.forEach((md, i) => {
        const arr = md.ax === 'y' ? S.SY.mx : S.SX.mx, px = X(md.f), py = Y(sAt(arr, md.f) / G);
        x.fillStyle = C.ink; x.beginPath(); x.arc(px, py, 7, 0, 7); x.fill(); x.fillStyle = C.bg; x.fillText(i + 1, px, py + 0.5)
      })
    }
  }
  function th(c, S, C, o = {}) {
    const [x, W, Hh] = prep(c); if (W < 10) return; const L = o.axes === false ? 0 : 34, T = 4, B = 4, w = W - L - 2, h = Hh - T - B;
    let m = 0.1; for (let i = 0; i < S.HN; i++) m = Math.max(m, Math.abs(S.hG[i]), Math.abs(S.hT[i])); const st = nice(m); m = Math.ceil(m / st) * st;
    if (o.axes !== false) {
      x.font = o.font || '11px system-ui'; x.strokeStyle = C.grid; x.fillStyle = C.mute; x.lineWidth = 1; x.textAlign = 'right'; x.textBaseline = 'middle';
      for (const v of [-m, 0, m]) { const y = T + h / 2 - v / m * h / 2; x.beginPath(); x.moveTo(L, y); x.lineTo(L + w, y); x.stroke(); x.fillText(v ? (+v.toFixed(2)) + ' g' : '0', L - 4, y) }
    }
    const line = (a, col, lw) => {
      x.strokeStyle = col; x.lineWidth = lw; x.beginPath();
      for (let i = 0; i < S.HN; i++) { const v = a[(S.hI + i) % S.HN], px = L + i / (S.HN - 1) * w, py = T + h / 2 - v / m * h / 2; i ? x.lineTo(px, py) : x.moveTo(px, py) } x.stroke()
    };
    line(S.hG, C.mute, 1); line(S.hT, C.x, 1.4)
  }
  window.Cabinet = { mount, frs, th, sAt, MODES, BANDS, FR, DT, G, LV, bank, adv, makeWave, SH, H, Y0 };
})();
