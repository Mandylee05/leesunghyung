
/* E안 v2: 위에서 내려다보는 내진시험장 (Three.js 0.128, 로컬 vendor)
   순서: 화물차 입고 → 지게차가 내진테이블 옆 바닥에 내려놓음 → 천장 호이스트가 내진테이블에 올림
         → Resonance search → OBE → SSE → 판정 → 호이스트·지게차·화물차 역순 반출 (62초 반복)
   입력: frs_record.js (Cabinet FRS X·Y에 맞춘 인공지진파 30 s, 200 Hz + 이중적분 변위)
   응답: Newmark 평균가속도, Δt 1 ms, 5개 모드 (cabinet.js 엔진). 내진테이블와 캐비닛 바닥은 같은 변위로 움직임 */
(function () {
  const CB = window.Cabinet, REC = window.FRSREC, DT = CB.DT, G = CB.G, H = CB.H, Y0 = CB.Y0, MODES = CB.MODES, FR = CB.FR, SH = CB.SH;
  const IA = 16.6, IN = 8, B0 = 23.6, B1 = 13, XD = 24, LOOP = 62 + B1 + XD + IN, T_RS = 24 + B1, T_OBE = 27 + B1, T_SSE = 31 + B1, T_END = 40 + B1,
    T_EV = T_END + 9.8, T_UB = T_END + XD, SPEED = 0.5, REC0 = 4, DEF = 20, TBL = 2, HOOK = 3.2;
  const lerp = (a, b, u) => a + (b - a) * u, ss = u => u * u * (3 - 2 * u), PI = Math.PI;
  function key(K, t) { for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t >= a[0] && t <= b[0]) { const u = ss((t - a[0]) / (b[0] - a[0] || 1)); return a.map((v, j) => j ? lerp(v, b[j], u) : t) } } return K[K.length - 1] }
  /* 지게차: 실제 차처럼 경로(3차 베지어)를 따라 전진·후진, 방향은 경로 접선 */
  const PA = [5.6, 4.2, -PI / 2], PT = [-2, 5.65, 0], PD = [3.2, 1.95, PI], PK = [-3.2, 3.6, PI / 2], PB = [5.0, 4.0, -PI / 2];
  // [t0, t1, 'f'전진 | 'r'후진 | 'h'정지, 시작 자세, 끝 자세, 포크0, 포크1, 핸들 거리]
  const FS = [[0, 5, 'h', PA, PA, .1, .1], [5, 9, 'f', PA, PT, .1, 1.17, 3], [9, 9.6, 'h', PT, PT, 1.17, 1.4], [9.6, 11.4, 'r', PT, PK, 1.4, 1.4, 1.2],
    [11.4, 14, 'f', PK, PD, 1.4, .25, 2.6], [14, 14.6, 'h', PD, PD, .25, 0], [14.6, 16.6, 'r', PD, PA, 0, .1, 1.4], [16.6, 45, 'h', PA, PA, .1, .1],
    [45, 47.5, 'f', PA, PD, .1, 0, 1.5], [47.5, 50, 'h', PD, PD, 0, 0], [50, 50.5, 'h', PD, PD, 0, .3], [50.5, 52.3, 'r', PD, PB, .3, 1.4, 1.3],
    [52.3, 55, 'f', PB, PT, 1.4, 1.4, 3], [55, 55.5, 'h', PT, PT, 1.4, 1.17], [55.5, 59.5, 'r', PT, PA, 1.17, .1, 2.4], [59.5, 62, 'h', PA, PA, .1, .1]];
  const fwd = y => [Math.sin(y), Math.cos(y)];
  function fk(t) {
    const g = FS.find(a => t >= a[0] && t <= a[1]) || FS[FS.length - 1], u = ss(Math.min(1, Math.max(0, (t - g[0]) / (g[1] - g[0])))), lift = lerp(g[5], g[6], g[2] === 'h' ? u : ss(Math.min(1, u * 1.4)));
    if (g[2] === 'h') return [t, g[3][0], g[3][1], g[3][2], lift, 0];
    const [x0, z0, y0] = g[3], [x1, z1, y1] = g[4], d = g[7] || 2, sg = g[2] === 'f' ? 1 : -1, f0 = fwd(y0), f1 = fwd(y1);
    const P = [[x0, z0], [x0 + sg * d * f0[0], z0 + sg * d * f0[1]], [x1 - sg * d * f1[0], z1 - sg * d * f1[1]], [x1, z1]];
    const b = (k, v) => (1 - v) ** 3 * P[0][k] + 3 * (1 - v) ** 2 * v * P[1][k] + 3 * (1 - v) * v * v * P[2][k] + v ** 3 * P[3][k];
    const db = (k, v) => 3 * (1 - v) ** 2 * (P[1][k] - P[0][k]) + 6 * (1 - v) * v * (P[2][k] - P[1][k]) + 3 * v * v * (P[3][k] - P[2][k]);
    let dx = db(0, u), dz = db(1, u); if (Math.hypot(dx, dz) < 1e-6) { dx = db(0, Math.min(.999, u + .01)); dz = db(1, Math.min(.999, u + .01)) }
    let yaw = Math.atan2(dx, dz) + (sg < 0 ? PI : 0);
    return [t, b(0, u), b(1, u), yaw, lift, sg]
  }
  /* 호이스트 [t, 브리지 x, 훅 높이] — 훅 = 캐비닛 바닥 + HOOK */
  const HK = [[0, 3.2, 4.35], [IA, 3.2, 4.35], [17.5, 3.2, 3.26], [18, 3.2, 3.26], [19, 3.2, 4.1], [21, 0, 4.1], [22.5, 0, 3.58], [23.5, 0, 4.35],
    [41.5, 0, 4.35], [42.5, 0, 3.58], [44, 0, 4.1], [46.5, 3.2, 4.1], [48, 3.2, 3.26], [49, 3.2, 4.35], [62, 3.2, 4.35]];
  function truckX(t) { if (t < 5) return lerp(-32, -.5, 1 - (1 - t / 5) ** 2); if (t < 57) return -.5; return lerp(-.5, 34, Math.min(1, ((t - 57) / 4.5) ** 2)) }
  function stage(t) { return t < IA ? 0 : t < T_RS ? 1 : t < T_OBE ? 2 : t < T_SSE ? 3 : t < T_END ? 4 : t < T_EV ? 5 : 6 }
  function where(t) { return t < 9.6 || t >= 55.5 ? 'truck' : t < 14.6 || (t >= 50.5 && t < 55.5) ? 'fork' : t < 18 || (t >= 48 && t < 50.5) ? 'ground' : t < 22.5 || (t >= 42.5 && t < 48) ? 'hook' : 'table' }

  function mount(box, opt = {}) {
    /* ---------- 응답 계산 ---------- */
    const S = { G, HN: 600, hI: 0, k: 0, peakT: 0, peakG: 0, peakD: 0, runMax: .2, aTop: [0, 0], dTop: 0, curG: 0, lvl: '', base: [0, 0] };
    S.hG = new Float32Array(S.HN); S.hT = new Float32Array(S.HN);
    const NREC = REC.x.length, RDT = REC.dt, NS = Math.floor((NREC - 1) * RDT / DT);
    const at = (arr, tt) => { const p = tt / RDT, i = Math.max(0, Math.min(NREC - 2, Math.floor(p))), r = p - i; return arr[i] * (1 - r) + arr[i + 1] * r };
    let MB, fac = 1;
    function newRecord(lv) {
      S.lvl = lv; fac = lv === 'obe' ? .5 : 1; S.fac = fac; const z = lv === 'obe' ? .02 : .03;
      S.SX = CB.bank(FR, z); S.SY = CB.bank(FR, z); MB = CB.bank(MODES.map(m => m.f), z);
      S.k = 0; S.peakT = S.peakG = S.peakD = 0; S.runMax = .2; S.hG.fill(0); S.hT.fill(0)
    }
    function step() {
      const tt = S.k * DT, ax = S.k < NS ? at(REC.x, tt) * fac * G : 0, ay = S.k < NS ? at(REC.y, tt) * fac * G : 0;
      for (let j = 0; j < FR.length; j++) { CB.adv(S.SX, j, -ax); CB.adv(S.SY, j, -ay); const a1 = Math.abs(S.SX.a[j] + ax), a2 = Math.abs(S.SY.a[j] + ay); if (a1 > S.SX.mx[j]) S.SX.mx[j] = a1; if (a2 > S.SY.mx[j]) S.SY.mx[j] = a2 }
      let tx = ax, ty = ay, ux = 0, uy = 0, th = 0;
      for (let i = 0; i < 5; i++) { const m = MODES[i]; CB.adv(MB, i, -(m.ex[0] * ax + m.ex[1] * ay)); const q = MB.u[i]; if (m.ax === 'x') { tx += m.p * MB.a[i]; ux += m.p * q } else if (m.ax === 'y') { ty += m.p * MB.a[i]; uy += m.p * q } else th += m.p * q }
      S.aTop = [tx, ty]; S.curG = ax; S.dTop = Math.hypot(ux + .3 * th, uy + .4 * th) * 1000;
      S.peakG = Math.max(S.peakG, Math.abs(ax)); S.peakT = Math.max(S.peakT, Math.abs(tx)); S.peakD = Math.max(S.peakD, S.dTop); S.runMax = Math.max(S.runMax, S.dTop);
      if (S.k % 10 === 0) { S.hG[S.hI] = ax / G; S.hT[S.hI] = tx / G; S.hI = (S.hI + 1) % S.HN } S.k++
    }
    newRecord('sse'); S.lvl = '';

    /* ---------- 장면 ---------- */
    const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
    R.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; box.prepend(R.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0xe6ebe3);
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 200);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb3baad, .70));
    const sun = new THREE.DirectionalLight(0xfffbf2, .62); sun.position.set(-12, 22, 10); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); sun.shadow.bias = -.0006; scene.add(sun);
    const MC = {}, M = (c, o = {}) => { const k = c + JSON.stringify(o); return MC[k] || (MC[k] = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .8, metalness: .05, flatShading: true }, o))) };
    function bx(w, h, d, x, y, z, c, par = scene, o = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), o.mat || M(c, o.m)); m.position.set(x, y + h / 2, z); m.castShadow = o.cast !== false; m.receiveShadow = true; par.add(m); return m }
    function cy(r, h, x, y, z, c, par = scene, ax = 'y', seg = 14) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), M(c)); m.position.set(x, y, z); if (ax === 'x') m.rotation.z = PI / 2; if (ax === 'z') m.rotation.x = PI / 2; m.castShadow = true; m.receiveShadow = true; par.add(m); return m }
    /* 바퀴: 바깥 그룹이 굴림 회전만 받음 → 휘지 않음 */
    function wheel(par, x, y, z, r, w, axis) {
      const g = new THREE.Group(); g.position.set(x, y, z); par.add(g);
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 18), M(0x23272b)), hub = new THREE.Mesh(new THREE.CylinderGeometry(r * .52, r * .52, w + .02, 10), M(0xc9ced4, { metalness: .5 }));
      for (const m of [tire, hub]) { if (axis === 'z') m.rotation.x = PI / 2; else m.rotation.z = PI / 2; m.castShadow = true; g.add(m) }
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(axis === 'z' ? r * .95 : w + .04, axis === 'z' ? r * .14 : r * .14, axis === 'z' ? w + .04 : r * .95), M(0x7b838b)); g.add(spoke);
      g.userData = { r }; return g
    }

    /* 바닥·건물 */
    bx(90, .1, 90, 0, -.1, 0, 0xaab2a3, scene, { cast: false });
    bx(90, .02, 30, 0, -.04, 25.2, 0x9eaa95, scene, { cast: false });
    bx(19, .06, 13.4, -.5, 0, -.4, 0xb1afa6, scene, { cast: false });
    for (let i = -9; i <= 9.5; i += 1.5) bx(.02, .005, 13.4, i, .06, -.4, 0x9c9a92, scene, { cast: false });
    for (let k = -7; k <= 6; k += 1.5) bx(19, .005, .02, -.5, .06, k, 0x9c9a92, scene, { cast: false });
    bx(.4, 3.4, 13.4, -10.2, 0, -.4, 0xdedcd2); bx(19.4, 3.4, .4, -.5, 0, -7.3, 0xdedcd2);
    bx(.44, .25, 13.44, -10.2, 3.4, -.4, 0x4d5552); bx(19.44, .25, .44, -.5, 3.4, -7.3, 0x4d5552);
    for (const z of [-4.6, -1.2, 2.2]) { bx(.5, 2.8, .18, -10.0, 0, z - 1.15, 0x4d5552); bx(.5, 2.8, .18, -10.0, 0, z + 1.15, 0x4d5552); bx(.5, .22, 2.5, -10.0, 2.8, z, 0x4d5552); for (let s = 0; s < 9; s++) bx(.04, .26, 2.1, -9.97, .05 + s * .29, z, s % 2 ? 0xbfc3bb : 0xcacdc5, scene, { cast: false }) }
    for (const x of [2.8, 6.8]) { bx(.18, 2.8, .5, x - 1.15, 0, -7.1, 0x4d5552); bx(.18, 2.8, .5, x + 1.15, 0, -7.1, 0x4d5552); bx(2.5, .22, .5, x, 2.8, -7.1, 0x4d5552); bx(2.1, 2.6, .05, x, 0, -7.07, 0xc6cac2) }
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 160; const c2 = cv.getContext('2d');
    c2.fillStyle = '#e9e8e0'; c2.fillRect(0, 0, 1024, 160); c2.fillStyle = '#2e3a31'; c2.font = '700 80px Inter Tight, Inter, sans-serif'; c2.textBaseline = 'middle'; c2.fillText('SEISMIC TEST LAB', 36, 80); c2.fillStyle = '#cfa53e'; c2.fillRect(36, 128, 160, 8);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); sign.position.set(-5.4, 2.2, -7.09); scene.add(sign);
    const yel = (x, z, w, d) => { for (const [a, b, ww, dd] of [[0, d / 2, w, .07], [0, -d / 2, w, .07], [w / 2, 0, .07, d], [-w / 2, 0, .07, d]]) bx(ww, .01, dd, x + a, .06, z + b, 0xcfa53e, scene, { cast: false }) };
    yel(3.2, 0, 1.4, 1.2); yel(-7.4, 1.4, 3.4, 3.2);
    for (let i = 0; i < 12; i++) bx(.25, .011, .25, -1 + i * .5 + .12, .06, 5.9, i % 2 ? 0x3a3e3c : 0xcfa53e, scene, { cast: false });
    bx(90, .03, 3.6, 0, 0, 8.1, 0x5d6360, scene, { cast: false });
    for (let x = -34; x < 34; x += 3) bx(1.4, .01, .14, x, .035, 8.1, 0xcfcbbc, scene, { cast: false });
    bx(90, .12, .32, 0, 0, 6.16, 0xb3afa2);
    for (let x = -34; x <= 34; x += 3.4) { cy(.09, .8, x, .4, 10.8, 0x76634f); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.62, 0), M(0x7d9b6c)); c.position.set(x, 1.3, 10.8); c.castShadow = true; scene.add(c) }
    for (let x = -34; x <= 34; x += 1.2) bx(.05, .6, .05, x, 0, 10.2, 0xa2a9a2, scene, { cast: false });
    bx(68, .04, .04, 0, .55, 10.2, 0xa2a9a2, scene, { cast: false }); bx(68, .04, .04, 0, .3, 10.2, 0xa2a9a2, scene, { cast: false });
    bx(7, 3.8, 6, 14.6, 0, -3.5, 0xd4d5cb); bx(7.04, .25, 6.04, 14.6, 3.8, -3.5, 0xa8aca3);
    for (const y of [.9, 2.3]) { bx(7.02, .55, .1, 14.6, y, -.45, 0x8aa09f, scene, { cast: false }); bx(.1, .55, 6.02, 11.05, y, -3.5, 0x8aa09f, scene, { cast: false }) }
    for (let i = 0; i < 4; i++) bx(.8, .35, .6, 12.5 + i * 1.3, 4.05, -4.5, 0xb8bcb3);
    bx(3.4, 2.6, 2.6, -7.4, 0, -4.8, 0xd4d5cb); bx(3.42, .8, 2.62, -7.4, 1.35, -4.8, 0x4d5552, scene, { cast: false }); bx(3.44, .12, 2.64, -7.4, 2.6, -4.8, 0xb8bcb3);
    bx(1.8, .75, .6, -5.6, 0, -1.6, 0xbfc2ba); bx(.55, .38, .05, -5.95, .78, -1.8, 0x16181b); bx(.55, .38, .05, -5.3, .78, -1.8, 0x16181b); bx(.5, .02, .3, -5.6, .76, -1.45, 0x9aa1a8);
    /* 사람: 관절(엉덩이·어깨·팔꿈치) 있는 작업자, 부드러운 음영, 안전모·형광 조끼 */
    const SM = (c) => M(c, { flatShading: false, roughness: .7 });
    function limb(r1, r2, len, c, par, y) { const p = new THREE.Group(); p.position.y = y; par.add(p); const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, len, 10), SM(c)); m.position.y = -len / 2; m.castShadow = true; p.add(m); const j = new THREE.Mesh(new THREE.SphereGeometry(r1, 10, 8), SM(c)); p.add(j); return p }
    function person(x, z, ry, vest, o = {}) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
      const body = new THREE.Group(); g.add(body);
      const pants = o.pants || 0x34393f, shirt = o.shirt || 0x3d4652, skin = o.skin || 0xe2b48c;
      const legs = [-1, 1].map(sd => { const hip = new THREE.Group(); hip.position.set(sd * .095, .9, 0); body.add(hip);
        const th = limb(.078, .066, .44, pants, hip, 0); const kn = limb(.064, .052, .42, pants, th, -.44);
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(.12, .09, .27), SM(0x2a2522)); shoe.position.set(0, -.44, .05); shoe.castShadow = true; kn.add(shoe); return { th, kn } });
      const pel = new THREE.Mesh(new THREE.CylinderGeometry(.16, .15, .16, 12), SM(pants)); pel.scale.z = .7; pel.position.y = .93; pel.castShadow = true; body.add(pel);
      const tor = new THREE.Mesh(new THREE.CylinderGeometry(.2, .155, .54, 12), SM(shirt)); tor.scale.z = .68; tor.position.y = 1.27; tor.castShadow = true; body.add(tor);
      const ve = new THREE.Mesh(new THREE.CylinderGeometry(.208, .165, .4, 12, 1, true), SM(vest)); ve.scale.z = .7; ve.position.y = 1.24; body.add(ve);
      for (const yy of [1.13, 1.3]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(.211, .2, .035, 12, 1, true), SM(0xdfe5ea)); st.scale.z = .71; st.position.y = yy; body.add(st) }
      const nk = new THREE.Mesh(new THREE.CylinderGeometry(.05, .055, .1, 8), SM(skin)); nk.position.y = 1.58; body.add(nk);
      const head = new THREE.Group(); head.position.y = 1.62; body.add(head);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(.11, 14, 12), SM(skin)); hd.scale.set(.92, 1.08, 1); hd.position.y = .1; hd.castShadow = true; head.add(hd);
      const hat = new THREE.Mesh(new THREE.SphereGeometry(.128, 14, 8, 0, 2 * PI, 0, PI / 2), SM(o.hat || 0xd4ad42)); hat.position.y = .15; hat.scale.set(1, .95, 1.08); head.add(hat);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .015, 16), SM(o.hat || 0xd4ad42)); brim.position.set(0, .155, .03); brim.scale.z = 1.12; head.add(brim);
      const arms = [-1, 1].map(sd => { const sh = new THREE.Group(); sh.position.set(sd * .235, 1.49, 0); body.add(sh);
        const up = limb(.056, .048, .3, shirt, sh, 0); up.rotation.z = sd * .1; const fo = limb(.046, .04, .27, shirt, up, -.3);
        const hand = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 8), SM(o.glove || 0x6b6f3a)); hand.position.y = -.29; fo.add(hand);
        if (o.clip && sd > 0) { const cb = new THREE.Mesh(new THREE.BoxGeometry(.2, .015, .26), SM(0x8a6a4a)); cb.position.set(0, -.3, .05); cb.rotation.x = -.5; fo.add(cb); const pp = new THREE.Mesh(new THREE.BoxGeometry(.17, .016, .2), SM(0xffffff)); pp.position.set(0, -.292, .05); pp.rotation.x = -.5; fo.add(pp) }
        return { sd, up, fo } });
      return { g, body, legs, arms, head }
    }
    function pose(P, a) { /* a: {legs:[[th,kn],[th,kn]], arms:[[sx,sz,el],[..]], head, bob} */
      P.legs.forEach((L, i) => { const v = a.legs ? a.legs[i] : [0, 0]; L.th.rotation.x = v[0]; L.kn.rotation.x = v[1] });
      P.arms.forEach((A, i) => { const v = a.arms ? a.arms[i] : [0, 0, 0]; A.up.rotation.x = v[0]; A.up.rotation.z = A.sd * (.1 + v[1]); A.fo.rotation.x = v[2] });
      P.head.rotation.y = a.head || 0; P.head.rotation.x = a.nod || 0; P.body.position.y = a.bob || 0; P.body.rotation.x = a.lean || 0
    }
    const opr = person(-5.6, -.75, PI, 0x9cbf5a, { shirt: 0x34404f });            // 제어실 앞 시험 운전자
    const sig = person(6.4, 1.2, -PI * .62, 0xd9783f, { pants: 0x3a3f46 });         // 호이스트 신호수
    const ins = person(1.6, -3.1, PI / 2, 0xbcd25a, { shirt: 0x4a5058, hat: 0xe6e4da, clip: 1 }); // 점검원(걸어다님)
    /* 작업자 동작: 실제 시험장 순서대로
       운전자 = 제어 데스크에서 키보드·마우스 조작, 가진 중엔 모니터(DAQ)를 보면서 비상정지 버튼에 손, 가끔 내진테이블 확인
       신호수 = 호이스트 동작에 맞춘 크레인 수신호 (권상: 팔 들고 손가락 원 / 권하: 팔 내리고 원 / 주행: 팔 뻗어 방향 / 정지: 팔 수평)
       점검원 = 바닥에 내린 시편 하부 확인 → 안전선 밖에서 대기·기록 → 가진 후 내진테이블에 올라가 앵커 점검 → 다시 기록 */
    /* 앵커 볼트 (캐비닛 바닥 네 모서리, 장면 좌표)와 작업 위치: 토크렌치 길이만큼 떨어져 쪼그려 앉음 */
    const BA = [.3, .4], BB = [-.3, -.4], BC = [.3, -.4], BD = [-.3, .4];
    const pA = [1.25, .4], pB = [-1.15, -.3], pC = [1.2, -.45], pD = [-.3, 1.32], DESK = [-5.6, -.75], LANE = [-4.9, 0], SIGH = [6.4, 1.2];
    const W = (t, p, act, b) => [t, p[0], p[1], act, b];
    const TE = T_END, U = T_EV;   // 판정 시작, 볼트 해체 시작
    const IK = [ // 점검원: 하부 확인 → 볼트 D 체결 → 안전선 밖 관찰 → 판정(기록·육안검사) → 볼트 C 해체 → 기록
      [0, 5.4, -3.3, 'write'], [5.5, 5.4, -3.3, 'write'], [7.5, 2.8, -2.9, 'walk'], [IA, 2.8, -2.9, 'watch'], [IA, 4.6, -1.4, 'watch'],   // 지게차가 빠질 때까지 대기 → (시료 검사 IQ) → 호이스트 작업 동안 떨어져 관찰
      [17.9, 5.3, -1.0, 'walk'], [23.6, 5.3, -1.0, 'watch'],
      [25.4, 2.2, 1.75, 'walk'], W(27.0, pD, 'walk'), W(30.4, pD, 'wrench', BD), W(33.0, pD, 'write'),   // 체결 후 체결 기록
      [34.4, 2.2, 1.75, 'walk'], [36.6, 2.85, -2.9, 'walk'], [TE, 2.85, -2.9, 'watch'],
      [TE + 2, 2.85, -2.9, 'write'],                                   // 판정 ① TRS ≥ FRS 기록
      [TE + 4.4, .95, 1.0, 'walk'], [TE + 5, .95, 1.0, 'watch'],      // 판정 ② 기능 확인 동안 내진테이블로 이동
      [TE + 7, .95, 1.0, 'crouch'], [TE + 8.2, .95, -1.0, 'walk'], [TE + 9.6, .95, -1.0, 'crouch'], [U, .95, -1.0, 'write'], // ③ 육안검사
      W(U + .6, pC, 'walk'), W(U + 3.4, pC, 'wrench', BC),                                          // 해체
      [U + 5.4, 2.85, -2.9, 'walk'], [U + 7, 5.3, -1.0, 'walk'], [50 + B1 + XD, 5.3, -1.0, 'write'], [51.6 + B1 + XD, 5.4, -3.3, 'walk'], [LOOP, 5.4, -3.3, 'write']];
    /* 시료 검사 (원래 시각 IA 에서 장면을 IN 초 멈추고 실제 시각 r 기준): 도면 대조 → 하부 볼트 구멍 수·크기 → 반대편 확인 → 기록 */
    const IQ = [[0, 2.8, -2.9, 'watch'], [1.6, 3.2, -1.15, 'walk'], [3.0, 3.2, -1.15, 'write'], [3.9, 2.25, -.6, 'walk'], [5.3, 2.25, -.6, 'crouch'],
      [6.2, 3.7, -1.15, 'walk'], [7.0, 3.7, -1.15, 'write'], [IN, 4.6, -1.4, 'walk']].map(k => [k[0] + IA, ...k.slice(1)]);
    const SK = [ // 신호수: 호이스트 신호 자리 ↔ 볼트 (체결 A·C, 해체 A·D)
      W(0, SIGH, 'home'), W(B0, SIGH, 'home'), W(26.8, pA, 'walk'), W(29.6, pA, 'wrench', BA), W(30.2, pC, 'walk'), W(32.8, pC, 'wrench', BC), W(36.0, SIGH, 'walk'),
      W(U, SIGH, 'home'), W(U + 3.2, pA, 'walk'), W(U + 5.8, pA, 'wrench', BA), [U + 6.6, 1.3, 1.5, 'walk'], W(U + 7.6, pD, 'walk'), W(U + 10.0, pD, 'wrench', BD),
      [U + 11.4, 2.0, 1.8, 'walk'], W(U + 14.0, SIGH, 'walk'), W(LOOP, SIGH, 'home')];
    const CBL = [31.0, 34.6, 35.6, U + .8, U + 5.4];   // 배선: 끌어오기 시작·데스크 도착·연결 끝 / 해체: 감기 시작·캐비닛 도착
    const OK = [ // 운전자: 볼트 B 체결 → 캐비닛 센서 배선을 데스크로 끌어와 연결 → (시험) → 배선 분리·회수 → 볼트 B 해체 → 데스크
      W(0, DESK, 'home'), W(B0, DESK, 'home'), W(24.4, LANE, 'walk'), W(26.8, pB, 'walk'), W(29.8, pB, 'wrench', BB), W(CBL[0], pB, 'cable'),
      W(33.8, LANE, 'walk'), W(CBL[1], DESK, 'walk'), W(CBL[2], DESK, 'cable'), W(B0 + B1, DESK, 'home'),
      W(U, DESK, 'home'), W(CBL[3], DESK, 'cable'), W(U + 2.0, LANE, 'walk'), W(U + 4.4, pB, 'walk'), W(CBL[4], pB, 'cable'), W(U + 8.4, pB, 'wrench', BB),
      W(U + 10.8, LANE, 'walk'), W(U + 11.6, DESK, 'walk'), W(LOOP, DESK, 'home')];
    const pathAt = (K, t) => { for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t >= a[0] && t <= b[0]) { const u = (t - a[0]) / (b[0] - a[0] || 1), mv = Math.hypot(b[1] - a[1], b[2] - a[2]), e = mv ? ss(u) * .15 + u * .85 : 0; return { x: lerp(a[1], b[1], e), z: lerp(a[2], b[2], e), act: mv ? 'walk' : b[3], bolt: b[4], dx: b[1] - a[1], dz: b[2] - a[2], s: u * mv } } } const z = K[K.length - 1]; return { x: z[1], z: z[2], act: z[3], dx: 0, dz: 0, s: 0 } };
    const insAt = t => pathAt(IK, t);
    const hkV = t => { const a = key(HK, t - .06), b = key(HK, t + .06); return [(b[1] - a[1]) / .12, (b[2] - a[2]) / .12] };
    /* 토크렌치 (팔뚝 길이 0.6 m): 소켓을 볼트에 끼우고 손잡이를 당김 → 래칫처럼 천천히 당기고 빠르게 되돌림 */
    function wrench() {
      const g = new THREE.Group(); scene.add(g); g.visible = false;
      const so = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .09, 10), M(0x9aa1a8, { metalness: .6 })); so.position.y = -.03; g.add(so);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(.09, .05, .07), M(0x9aa1a8, { metalness: .6 })); g.add(hd);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(.5, .028, .028), M(0xb9bec2, { metalness: .6 })); bar.position.x = .3; bar.castShadow = true; g.add(bar);
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .16, 8), M(0x2c3238)); grip.rotation.z = PI / 2; grip.position.x = .6; g.add(grip);
      return g
    }
    /* 의자 (입회자용) */
    function chair(x, z, ry) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
      bx(.46, .05, .44, 0, .43, .02, 0x4d5552, g); bx(.46, .42, .04, 0, .48, -.2, 0x4d5552, g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) bx(.03, .43, .03, sx * .2, 0, .02 + sz * .19, 0x7b838b, g, { cast: false });
    }
    /* 입회자 2명: 구석 의자에 앉아 체크 시트를 들고 관찰 (발주처·공급사, 조끼 색으로만 구분) */
    /* 자리: 제어 데스크 뒤 서쪽 구석 (지게차·호이스트·화물차 경로와 4 m 이상 떨어짐), 바닥에 노란 선으로 참관 구역 표시 */
    yel(-8.1, -1.55, 2.3, 2.1);
    const WT = [[-7.55, -1.05, 0xe6e4da, 0x8aa09f], [-8.5, -1.95, 0xe6e4da, 0xc9ad84]].map(([x, z, hat, vest], i) => {
      const ry = Math.atan2(0 - x, 0 - z) + (i ? .05 : -.05); chair(x, z, ry);
      const P = person(x, z, ry, vest, { hat, shirt: i ? 0x5b636b : 0x46524a, clip: 1 }); P.ph = i * 2.3; return P });
    /* 센서 배선 3가닥: 캐비닛 → 내진테이블 → 바닥 (액추에이터 사이 통로) → 제어 데스크 */
    const CAB_C = [0x2a2e33, 0x5b636b, 0xd9783f], cables = CAB_C.map(c => Array.from({ length: 9 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 5), M(c)); m.visible = false; scene.add(m); return m }));
    const segTo = (m, a, b) => { const d = tmpC.subVectors(b, a), L = d.length(); m.visible = L > 1e-3; if (!m.visible) return; m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(UPV, d.normalize()) };
    const UPV = new THREE.Vector3(0, 1, 0), tmpC = new THREE.Vector3();
    function cableRoute(k) {   // 가닥 k 의 경로 점 (내진테이블·캐비닛을 따라 움직이는 앞쪽 3점 + 바닥 고정점)
      const o = (k - 1) * .045, c = cab.position, tb = table.position;
      return [new THREE.Vector3(c.x - .37, c.y + .75 + o, c.z + o), new THREE.Vector3(c.x - .4, .41, c.z + o), new THREE.Vector3(tb.x - 1.5, .41, tb.z + o),
        new THREE.Vector3(-2.5, .33, o), new THREE.Vector3(-2.65, .07, o), new THREE.Vector3(-4.9, .07, o), new THREE.Vector3(-5.05, .07, -1.15 + o), new THREE.Vector3(-5.05, .77, -1.42 + o)]
    }
    function drawCables(t, hand) {
      // 깔린 길이 비율 q (0 = 캐비닛, 1 = 데스크까지), hand = 끝을 손에 쥐고 있으면 손 위치
      let q = 0, show = true;
      if (t < CBL[0] || t >= CBL[4]) show = false;
      else if (t < CBL[1]) q = (t - CBL[0]) / (CBL[1] - CBL[0]) * .94;
      else if (t < CBL[3]) { q = 1; hand = null }
      else q = (1 - (t - CBL[3]) / (CBL[4] - CBL[3])) * .94;
      if (t >= CBL[1] && t < CBL[2]) { q = .94 + .06 * (t - CBL[1]) / (CBL[2] - CBL[1]); hand = null }
      cables.forEach((segs, k) => {
        if (!show) { segs.forEach(m => m.visible = false); return }
        const R = cableRoute(k), L = []; let tot = 0; for (let i = 1; i < R.length; i++) { L.push(R[i].distanceTo(R[i - 1])); tot += L[L.length - 1] }
        let rem = q * tot, n = 0, last = R[0];
        for (let i = 1; i < R.length; i++) {
          if (rem <= 0) break; const f = Math.min(1, rem / L[i - 1]), e = R[i - 1].clone().lerp(R[i], f);
          segTo(segs[n++], R[i - 1], e); last = e; rem -= L[i - 1]
        }
        if (hand && q < 1) segTo(segs[n++], last, tmpB2.set(hand.x + (k - 1) * .03, hand.y, hand.z + (k - 1) * .03));
        while (n < segs.length) segs[n++].visible = false
      })
    }
    const tmpB2 = new THREE.Vector3();
    const WR = [wrench(), wrench(), wrench()];
    const yawOf = [PI, -PI * .62, PI / 2];
    /* 공통: 경로 위치·방향·자세. 'home' 은 각자 자리 동작(호출한 쪽에서 처리) */
    function drive(P, K, t, i, br) {
      const I = pathAt(K, t), onT = Math.abs(I.x) < 2.42 && Math.abs(I.z) < 2.42, cp = cab.position;
      P.g.position.set(I.x, onT ? .3 : 0, I.z);
      const want = I.act === 'walk' ? Math.atan2(I.dx, I.dz) : I.act === 'home' ? yawOf[i] : I.bolt ? Math.atan2(I.bolt[0] - I.x, I.bolt[1] - I.z) : I.act === 'cable' && P === opr && Math.abs(I.x) > 3 ? PI : Math.atan2(cp.x - I.x, cp.z - I.z);
      let dy = want - P.yaw; while (dy > PI) dy -= 2 * PI; while (dy < -PI) dy += 2 * PI; P.yaw += dy * .18; P.g.rotation.y = P.yaw;
      const w = WR[i]; w.visible = I.act === 'wrench';
      if (I.act === 'walk') { const ph = I.s / .62 * PI, s2 = Math.sin(ph), carry = P === opr && t >= CBL[0] && t < CBL[4];
        pose(P, { legs: [[.45 * s2, Math.max(0, -.7 * Math.cos(ph))], [-.45 * s2, Math.max(0, .7 * Math.cos(ph))]], arms: carry ? [[-.35 * s2, .02, -.2], [-.75, .1, -.6]] : P.clip ? [[-.35 * s2, .02, -.2], [-.35, .02, -1.2]] : [[-.35 * s2, .02, -.2], [.35 * s2, .02, -.2]], bob: .025 * Math.abs(Math.cos(ph)), head: 0 }) }
      else if (I.act === 'wrench') {   // 쪼그려 앉아 양손으로 렌치 손잡이를 당김
        const ph = ((t + i * .53) * .62) % 1, pull = ph < .72 ? ph / .72 : 1 - (ph - .72) / .28, a = (pull - .5) * .6;
        const b = I.bolt, d = Math.atan2(-(I.z - b[1]), I.x - b[0]); w.position.set(b[0] + cp.x, .55, b[1] + cp.z); w.rotation.y = d + a;
        pose(P, { legs: [[-1.35, 1.95], [-.55, 1.45]], arms: [[-.95 - .25 * pull, -.05, -.35], [-.95 - .25 * pull, .05, -.35]], lean: .5 + .12 * pull, nod: .5, head: 0, bob: -.42 }) }
      else if (I.act === 'crouch') {
        pose(P, { legs: [[-1.45, 2.05], [-1.1, 1.75]], arms: [[-1.0 + .15 * Math.sin(t * 1.6), -.05 + .1 * Math.sin(t * 1.1), -.3], [-.45, .05, -1.3]], lean: .55, nod: .55, head: .3 * Math.sin(t * .8), bob: -.47 }) }
      else if (I.act === 'cable') {    // 커넥터 꽂기·빼기
        pose(P, { legs: [[-.6, 1.0], [-.3, .6]], arms: [[-1.1 + .1 * Math.sin(t * 7), .05, -.5], [-1.0, -.05, -.6 + .1 * Math.sin(t * 6)]], lean: .45, nod: .45, bob: -.12 }) }
      else if (I.act === 'write') {
        pose(P, { arms: [[-.62 + .03 * Math.sin(t * 9), -.32 + .05 * Math.sin(t * 7), -1.05], [-.45, .02, -1.3]], nod: .5, head: .1, bob: br }) }
      else if (I.act === 'watch') {
        const note = t >= T_RS && t < T_END && (t % 5) > 3.6;
        pose(P, { arms: note ? [[-.62 + .03 * Math.sin(t * 9), -.32, -1.05], [-.45, .02, -1.3]] : [[.05 + .02 * Math.sin(t), .03, -.1], [-.35, .02, -1.25]], head: note ? .1 : .25 * Math.sin(t * .5), nod: note ? .5 : .15, bob: br }) }
      return I
    }
    opr.yaw = PI; sig.yaw = -PI * .62; ins.yaw = PI / 2; ins.clip = 1;
    function people(t, tp, a, insp) {
      const br = .006 * Math.sin(a * 2.1), shake = t >= T_RS && t < T_END;
      /* 운전자 */
      const O = drive(opr, OK, t, 0, br);
      if (O.act === 'home') {
        if (shake) {
          const glance = Math.sin(a * .9) > .75;                               // 가끔 내진테이블 쪽 확인
          pose(opr, { arms: [[-.72 + .03 * Math.sin(a * 1.3), .05, -.6], [-1.05, -.05, -.25]], head: glance ? -1.0 : -.15, nod: glance ? .05 : .3, lean: .2, bob: br })
        } else if (t >= T_END && t < T_END + 5) {                         // 판정 ②: DAQ 모니터로 기능 신호·채터링 기록 확인
          const sc = .05 * Math.sin(a * 2.3);
          pose(opr, { arms: [[-.78, .06, -.55], [-.8 + sc, .17, -.5]], head: -.05 + .25 * Math.sin(a * .7), nod: .3, lean: .2, bob: br })
        } else {
          const c = a % 9, typing = c < 4.2, mouse = c >= 4.2 && c < 7.4;
          const k1 = typing ? .07 * Math.sin(a * 23) : 0, k2 = typing ? .07 * Math.sin(a * 19 + 2) : 0;
          const mx = mouse ? .05 * Math.sin(a * 2.3) : 0, mz = mouse ? .04 * Math.sin(a * 1.7 + 1) : 0;
          pose(opr, { arms: [[-.78 + k1 * .3, .06 - (typing ? 0 : .06), -.55 + k1], [-.8 + mx + k2 * .3, .05 + mz + (mouse ? .12 : 0), -.5 + k2]],
            head: mouse ? -.08 : c >= 7.4 ? -.85 : -.2, nod: c >= 7.4 ? 0 : .28, lean: .14, bob: br })
        }
      }
      /* 배선: 운전자 손에 끝을 쥐고 끌거나 감음 */
      const hp = opr.g.position, hy = opr.yaw; drawCables(t, new THREE.Vector3(hp.x + .32 * Math.sin(hy), hp.y + .95, hp.z + .32 * Math.cos(hy)));
      /* 신호수 */
      const Sg = drive(sig, SK, t, 1, br);
      if (Sg.act === 'home') {
        const [vx, vy] = hkV(tp), hoistOn = !insp && (tp > IA - .05 && tp < 23.5) || (tp > 41.3 && tp < 49.2), w = a * 6.5;
        if (hoistOn) {
          let R;
          if (vy > .15) R = [-2.75 + .1 * Math.sin(w), .2 + .1 * Math.cos(w), -1.2];          // 권상: 전완 세우고 작은 원
          else if (vy < -.15) R = [-.25 + .08 * Math.sin(w), .3 + .08 * Math.cos(w), -.05];   // 권하: 팔 내리고 작은 원
          else if (Math.abs(vx) > .15) R = [-.35, 1.45, -.25 - .3 * (.5 + .5 * Math.sin(a * 5))]; // 주행: 팔 뻗어 미는 동작
          else R = [-.2 + .25 * Math.sin(a * 4), 1.45, 0];                                   // 정지: 팔 수평으로 좌우
          pose(sig, { arms: [[.05, .05, -.2], R], head: Math.abs(vx) > .15 ? .55 : .35, nod: -.45, bob: br })
        } else pose(sig, { arms: [[.08, .02, -.15], [.08, .02, -.15]], head: shake ? .45 : .25 * Math.sin(a * .3), nod: shake ? .05 : 0, bob: br });
      }
      /* 점검원 */
      if (insp) drive(ins, IQ, a, 2, br); else drive(ins, IK, t, 2, br);
      /* 입회자: 앉아서 관찰, 가끔 체크 시트에 기록, 고개는 내진테이블·작업 쪽 */
      WT.forEach(P => { const c = (a + P.ph) % 7, wr = c > 5.2;
        pose(P, { legs: [[-1.5, 1.5], [-1.45, 1.55]], arms: [[-.55, .05, -.9], wr ? [-.7 + .03 * Math.sin(a * 9), -.3, -1.1] : [-.6, -.25, -1.0]], nod: wr ? .55 : .1, head: wr ? 0 : .18 * Math.sin(a * .4 + P.ph), lean: -.05, bob: -.43 }) });
    }
    function pallet(x, z, c, n) { bx(1, .14, 1, x, .06, z, 0xae8a5f); for (let i = 0; i < n; i++) { bx(.9, .42, .9, x, .2 + i * .44, z, c); bx(.92, .05, .2, x, .2 + i * .44 + .2, z, 0xdcd8ca, scene, { cast: false }) } }
    pallet(-8.1, .8, 0xb7beba, 3); pallet(-6.9, .8, 0xb7beba, 2); pallet(-8.1, 2.1, 0xc9ad84, 2); pallet(6.4, -5.3, 0xb7beba, 3); pallet(5.2, -5.3, 0xc9ad84, 2); pallet(7.6, -5.3, 0xb7beba, 1);
    for (let x = -8; x <= 8; x += 4) { const c = new THREE.Mesh(new THREE.ConeGeometry(.18, .5, 10), M(0xd9783f)); c.position.set(x, .37, 6.15); c.castShadow = true; scene.add(c); bx(.32, .03, .32, x, .12, 6.15, 0x16181b) }

    /* 내진테이블: 반력 블록 + 테이블 + X·Y 액추에이터 */
    bx(4.8, .3, 4.8, 0, 0, 0, 0xb0b4ad); bx(4.4, .02, 4.4, 0, .3, 0, 0x6e757c, scene, { cast: false });
    for (const [x, z, w, d] of [[0, 2.45, 5, .14], [0, -2.45, 5, .14], [2.45, 0, .14, 5], [-2.45, 0, .14, 5]]) bx(w, .02, d, x, .3, z, 0xcfa53e, scene, { cast: false });
    const table = new THREE.Group(); scene.add(table);
    bx(3, .12, 3, 0, .26, 0, 0x9aa1a8, table, { m: { metalness: .45, roughness: .45 } });
    for (let i = -1.25; i <= 1.26; i += .5) for (let j = -1.25; j <= 1.26; j += .5) bx(.05, .005, .05, i, .38, j, 0x5d656d, table, { cast: false });
    for (const s of [-1, 1]) {
      bx(.9, .8, .7, -4.2, .05, s * .8, 0x5b636b); bx(.3, .3, .3, -3.6, .3, s * .8, 0x3b4148); cy(.17, 1.1, -3.0, .45, s * .8, 0xa9b0b7, scene, 'x');
      cy(.07, 1.2, -2.0, .45, s * .8, 0xdfe3e7, table, 'x'); bx(.2, .22, .22, -1.48, .34, s * .8, 0x3b4148, table); cy(.03, 1.2, -3.7, .9, s * .8 + .2, 0x16181b, scene, 'x');
      bx(.7, .8, .9, s * .8, .05, -4.2, 0x5b636b); bx(.3, .3, .3, s * .8, .3, -3.6, 0x3b4148); cy(.17, 1.1, s * .8, .45, -3.0, 0xa9b0b7, scene, 'z');
      cy(.07, 1.2, s * .8, .45, -2.0, 0xdfe3e7, table, 'z'); bx(.22, .22, .2, s * .8, .34, -1.48, 0x3b4148, table)
    }
    bx(1.2, .9, 1.0, -4.6, 0, -3.8, 0x3b4148); bx(1.0, .1, .8, -4.6, .9, -3.8, 0xd9783f);

    /* 천장 호이스트 */
    const RZ = 2.1, HY = 4.9;
    for (const x of [-3.7, 4.7]) for (const z of [-RZ, RZ]) { bx(.25, HY, .25, x, 0, z, 0xd2a83a); bx(.5, .05, .5, x, 0, z, 0x5b636b) }
    for (const z of [-RZ, RZ]) { bx(8.7, .3, .22, .5, HY, z, 0xd2a83a); bx(8.74, .05, .34, .5, HY - .02, z, 0xb89228) }
    const bridge = new THREE.Group(); scene.add(bridge);
    bx(.32, .34, 2 * RZ + .44, 0, HY + .2, 0, 0xb89228, bridge); bx(.52, .23, .52, 0, HY + .18, -RZ, 0x16181b, bridge); bx(.52, .23, .52, 0, HY + .18, RZ, 0x16181b, bridge);
    bx(.6, .45, .55, 0, HY - .25, 0, 0x2c3238, bridge); bx(.3, .2, .6, .4, HY - .2, 0, 0xd9783f, bridge);
    const cable = cy(.022, 1, 0, 0, 0, 0x2c3238, bridge); const hook = new THREE.Group(); bridge.add(hook);
    bx(.32, .3, .2, 0, -.05, 0, 0xd2a83a, hook); const hk = new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 12, PI * 1.4), M(0x5b636b)); hk.position.set(0, -.12, 0); hk.castShadow = true; hook.add(hk);
    /* 호이스트 회전 경고등: 거더 위 빨간 등 + 바닥을 쓸고 도는 붉은 빛 (움직일 때만) */
    const bcn = new THREE.Mesh(new THREE.CylinderGeometry(.09, .1, .16, 14), new THREE.MeshStandardMaterial({ color: 0x8a1f1a, emissive: 0xff2a1a, emissiveIntensity: 0, transparent: true, opacity: .92 }));
    bcn.position.set(0, HY + .45, .32); bridge.add(bcn); bx(.24, .04, .24, 0, HY + .37, .32, 0x16181b, bridge, { cast: false });
    const bPiv = new THREE.Group(); bPiv.position.copy(bcn.position); bridge.add(bPiv);
    const bSpot = new THREE.SpotLight(0xff2a1a, 0, 14, .32, .55, 1); bSpot.castShadow = false; bPiv.add(bSpot); bPiv.add(bSpot.target); bSpot.target.position.set(3.2, -HY, 0);
    const bSpot2 = new THREE.SpotLight(0xff2a1a, 0, 14, .32, .55, 1); bSpot2.castShadow = false; bPiv.add(bSpot2); bPiv.add(bSpot2.target); bSpot2.target.position.set(-3.2, -HY, 0);
    /* 로드셀 표시창: 훅 블록 옆 작은 창, 들어 올릴 때 무게 표시 */
    const lcC = document.createElement('canvas'); lcC.width = 128; lcC.height = 48; const lcX = lcC.getContext('2d'), lcT = new THREE.CanvasTexture(lcC); let lcLast = '';
    const lcd = new THREE.Sprite(new THREE.SpriteMaterial({ map: lcT, depthTest: true })); lcd.scale.set(.42, .16, 1); lcd.position.set(.3, .12, 0); hook.add(lcd); lcd.visible = false;
    function lcShow(v) { const s = v.toLocaleString('en-US') + ' kg'; if (s === lcLast) return; lcLast = s; lcX.fillStyle = '#1d2226'; lcX.fillRect(0, 0, 128, 48); lcX.strokeStyle = '#d2a83a'; lcX.lineWidth = 4; lcX.strokeRect(2, 2, 124, 44); lcX.fillStyle = '#8fe39a'; lcX.font = 'bold 26px monospace'; lcX.textAlign = 'center'; lcX.textBaseline = 'middle'; lcX.fillText(s, 64, 25); lcT.needsUpdate = true }
    const slings = [[-.32, -.24], [.32, -.24], [-.32, .24], [.32, .24]].map(([x, z]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(.06, 1, .012), M(0x7fa05a)); s.castShadow = true; scene.add(s); s.userData = { x, z }; return s });   // 슬링: 납작한 섬유 벨트(2 t급 녹색)

    /* 화물차 (+x 방향) */
    const truck = new THREE.Group(); scene.add(truck); truck.position.z = 8;
    bx(.4, .3, 2.2, 4.85, .35, 0, 0x2c3238, truck);
    bx(2.1, 1.75, 2.2, 3.7, .7, 0, 0xb9633f, truck); bx(1.6, .7, 2.2, 3.45, 2.45, 0, 0xb9633f, truck);
    bx(.05, .62, 1.9, 4.27, 2.48, 0, 0x22303c, truck, { m: { metalness: .4, roughness: .2 } }); bx(.9, .5, .03, 3.4, 2.5, 1.11, 0x22303c, truck); bx(.9, .5, .03, 3.4, 2.5, -1.11, 0x22303c, truck);
    bx(.05, .5, 1.4, 4.77, .75, 0, 0x8d949b, truck); for (const z of [-.8, .8]) bx(.06, .14, .3, 4.78, 1.2, z, 0xfff6c8, truck);
    for (const z of [-1.25, 1.25]) { bx(.06, .35, .06, 4.1, 2.3, z, 0x16181b, truck); bx(.08, .25, .12, 4.1, 2.45, z * 1.02, 0x16181b, truck) }
    bx(.25, .4, .25, 2.75, 2.45, .9, 0xc9ced4, truck); bx(1.2, .03, 2.24, 3.45, 3.14, 0, 0xd6d5cb, truck);
    bx(7, .22, 1.0, -.6, .55, 0, 0x2c3238, truck);
    bx(6.2, .22, 2.3, -.8, .95, 0, 0x9aa1a8, truck, { m: { metalness: .3 } });
    for (let x = -3.8; x <= 2.2; x += .6) bx(.05, .03, 2.3, x, 1.17, 0, 0x7b838b, truck, { cast: false });
    bx(.12, .5, 2.3, 2.35, 1.17, 0, 0x5d656d, truck);
    for (const z of [-1.2, 1.2]) for (const x of [3.6, -2.0, -3.0]) bx(.95, .08, .25, x, 1.08, z, 0x2c3238, truck);
    const wheels = []; for (const x of [3.6, -2.0, -3.0]) for (const z of [-1.05, 1.05]) wheels.push(wheel(truck, x, .5, z, .5, .38, 'z'));
    

    /* 지게차 (+z 방향) */
    const fork = new THREE.Group(); scene.add(fork);
    bx(1.3, .55, 2.0, 0, .3, -.1, 0xd2a83a, fork); bx(1.32, .1, 2.02, 0, .85, -.1, 0x2c3238, fork);
    bx(1.34, .75, .55, 0, .45, -.95, 0x3b4148, fork); bx(1.32, .12, .5, 0, 1.2, -.95, 0xd2a83a, fork);
    bx(.55, .12, .55, 0, .95, -.25, 0x2c3238, fork); bx(.55, .55, .12, 0, 1.05, -.5, 0x2c3238, fork);
    cy(.03, .45, 0, 1.25, .25, 0x2c3238, fork); const sw = new THREE.Mesh(new THREE.TorusGeometry(.16, .025, 6, 16), M(0x16181b)); sw.position.set(0, 1.45, .32); sw.rotation.x = PI / 2.6; fork.add(sw);
    for (const x of [-.58, .58]) for (const z of [-.8, .5]) bx(.07, 1.45, .07, x, .95, z, 0x2c3238, fork);
    bx(1.24, .06, 1.4, 0, 2.4, -.15, 0x2c3238, fork); for (let i = -.4; i <= .41; i += .27) bx(.03, .03, 1.38, i, 2.38, -.15, 0x5b636b, fork);
    const bea = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .1, 10), new THREE.MeshStandardMaterial({ color: 0xff8a00, emissive: 0xff6a00, emissiveIntensity: .8 })); bea.position.set(0, 2.5, -.6); fork.add(bea);
    for (const x of [-.42, .42]) { bx(.09, 2.7, .12, x, .15, 1.05, 0x4a5058, fork); bx(.05, 2.6, .05, x * .6, .2, 1.1, 0x9aa1a8, fork) }
    bx(.9, .08, .1, 0, 2.8, 1.05, 0x4a5058, fork);
    const fw = []; for (const [x, z, r] of [[-.62, .55, .34], [.62, .55, .34], [-.62, -.75, .28], [.62, -.75, .28]]) fw.push(wheel(fork, x, r, z, r, .26, 'x'));
    const carr = new THREE.Group(); fork.add(carr);
    bx(1.0, .55, .08, 0, 0, 1.13, 0x2c3238, carr); for (let i = -.4; i <= .41; i += .2) bx(.03, .5, .03, i, .55, 1.12, 0x2c3238, carr);
    for (const x of [-.25, .25]) { bx(.12, .05, 1.6, x, 0, 1.95, 0x2c3238, carr); bx(.12, .5, .06, x, 0, 1.17, 0x2c3238, carr) }

    /* 캐비닛 */
    const cab = new THREE.Group(); scene.add(cab); const parts = []; const BCOL = CB.BANDS.map(c => new THREE.Color(c));
    function cp(w, h, d, x, y, z, col, o = {}) {
      const g = new THREE.BoxGeometry(w, h, d, o.ws || 1, o.hs || 1, 1); g.translate(x, y, z); const n = g.attributes.position.count, cc = new Float32Array(n * 3), c = new THREE.Color(col);
      for (let i = 0; i < n; i++) { cc[i * 3] = c.r; cc[i * 3 + 1] = c.g; cc[i * 3 + 2] = c.b } g.setAttribute('color', new THREE.BufferAttribute(cc, 3));
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .3, roughness: .55, transparent: !!o.op, opacity: o.op || 1, emissive: o.em || 0, depthWrite: !o.op }));
      m.castShadow = !o.op; m.receiveShadow = true; cab.add(m); parts.push({ g, o: Float32Array.from(g.attributes.position.array), base: c, st: !!o.st });
      if (o.em) LEDS.push({ m, em: new THREE.Color(o.em) })
    }
    /* 캐비닛 안 기기 LED: 센서·전원 배선이 연결된 동안만 켜짐 */
    const LEDS = []; let ledOn = null;
    const BLK = new THREE.Color(0);
    function setLeds(on, a) {
      LEDS.forEach((L, i) => {
        if (L.k === undefined) { L.k = i % 3; L.ph = (i * 1.37) % 1; L.f = [0, .55 + .2 * (i % 4), 6 + 3 * (i % 5)][L.k] }
        const lit = on && (L.k === 0 || (L.k === 1 ? (a * L.f + L.ph) % 1 < .5 : Math.sin(a * L.f + i * 2.1) + Math.sin(a * L.f * .37 + i) > .2));
        if (lit === L.lit) return; L.lit = lit; L.m.material.emissive.copy(lit ? L.em : BLK); L.m.material.color.setScalar(lit ? 1 : .22) })
    }
    cp(.9, .1, .7, 0, .05, 0, 0x2b3136); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cp(.06, .04, .06, sx * .4, .1, sz * .3, 0xb8a060);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) cp(.05, H, .05, sx * .375, Y0 + H / 2, sz * .275, 0xbfc6c2, { hs: 14, st: 1 });
    for (const sx of [-1, 1]) cp(.012, H, .55, sx * .394, Y0 + H / 2, 0, 0xc9cfca, { hs: 14, st: 1, op: .5 });
    cp(.75, H, .012, 0, Y0 + H / 2, -.294, 0xc9cfca, { hs: 14, ws: 4, st: 1 }); cp(.82, .05, .62, 0, Y0 + H + .025, 0, 0xb7beba, { st: 1, ws: 4 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) cp(.05, .08, .02, sx * .32, Y0 + H + .09, sz * .24, 0x8d949b, { hs: 1 });
    cp(.72, H * .96, .008, 0, Y0 + H / 2, .3, 0xaed4e6, { hs: 14, ws: 4, op: .16 }); cp(.025, .16, .03, .31, Y0 + 1.1, .315, 0x22272b);
    cp(.06, H * .9, .04, -.33, Y0 + H / 2, -.25, 0x3b4148, { hs: 12 });
    const cols = [0xd7dcdf, 0x2a2e33, 0xd7dcdf, 0x3b5f86];
    [.45, .95, 1.45, 1.9].forEach((y, s) => { cp(.7, .02, .5, 0, Y0 + y - .2, 0, 0x8d9591, { st: 1 }); for (let i = 0; i < 4; i++) { const x = -.255 + i * .17, h = .2 + ((i + s) % 3) * .04; cp(.13, h, .32, x, Y0 + y - .19 + h / 2, 0, cols[(i + s) % 4]); cp(.02, .02, .01, x + .04, Y0 + y - .19 + h - .04, .165, (i + s) % 3 ? 0x29ff6a : 0xff4433, { em: (i + s) % 3 ? 0x1aa847 : 0xc22a20 }) } });
    for (const y of [.7, 1.4, 1.7]) cp(.05, .05, .05, .39, Y0 + y, .2, 0xff2d55, { em: 0x991133 });
    function deform(amp, Sc, cmax, contour) {
      for (const P of parts) {
        const pos = P.g.attributes.position.array, o = P.o, cc = P.g.attributes.color.array, n = o.length / 3;
        for (let v = 0; v < n; v++) {
          const x = o[v * 3], y = o[v * 3 + 1], z = o[v * 3 + 2]; let xi = (y - Y0) / H; if (xi < 0) xi = 0; if (xi > 1.06) xi = 1.06;
          const b1 = SH.b1(xi), b2 = SH.b2(xi), ux = amp[0] * b1 + amp[3] * b2, uz = amp[1] * b1 + amp[4] * b2, tt = amp[2] * xi, dx = ux - tt * z, dz = uz + tt * x;
          pos[v * 3] = x + dx * Sc; pos[v * 3 + 2] = z + dz * Sc;
          if (P.st) { let c = P.base; if (contour) { const m = Math.hypot(dx, dz) * 1000 / cmax; c = BCOL[Math.min(8, Math.max(0, Math.floor(m * 9)))] } cc[v * 3] = c.r; cc[v * 3 + 1] = c.g; cc[v * 3 + 2] = c.b }
        }
        P.g.attributes.position.needsUpdate = true; if (P.st) P.g.attributes.color.needsUpdate = true
      }
    }

    /* 카메라 */
    let VW = 1, VH = 1; const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; R.setSize(w, h, false); VW = w; VH = h };
    new ResizeObserver(fit).observe(box); fit();
    const CK = [[0, -4, 4.5, 34], [5, -2.5, 4, 26], [9, -.5, 3, 18], [14.5, 1.6, 1.2, 15], [23, .5, .5, 11], [40, .4, .4, 10.5], [42, .8, 1, 14], [50, 1.5, 2.5, 18], [56, -1.5, 4, 24], [62, -4, 4.5, 34]];
    /* 마우스 드래그·스와이프로 좌우만 돌려 보기 (위아래 각도 고정, 앞면 위주 ±0.55 rad) */
    const UA = { v: 0, to: 0, x: null, v0: 0, id: null }, UAMAX = .55, cvs = R.domElement;
    cvs.style.touchAction = 'pan-y'; cvs.style.cursor = 'grab';
    cvs.addEventListener('pointerdown', e => { if (e.button) return; UA.x = e.clientX; UA.v0 = UA.to; UA.id = e.pointerId; cvs.setPointerCapture(e.pointerId); cvs.style.cursor = 'grabbing' });
    cvs.addEventListener('pointermove', e => { if (UA.x === null || e.pointerId !== UA.id) return; UA.to = Math.max(-UAMAX, Math.min(UAMAX, UA.v0 - (e.clientX - UA.x) / Math.max(320, VW) * 2.2)) });
    const upUA = e => { if (e.pointerId !== UA.id) return; UA.x = null; UA.id = null; cvs.style.cursor = 'grab' };
    cvs.addEventListener('pointerup', upUA); cvs.addEventListener('pointercancel', upUA);
    S.resetView = () => { UA.to = 0 };
    function camAt(t) {
      UA.v += (UA.to - UA.v) * .18;
      const ofs = opt.offset || [0, 0], asp0 = VW / VH, [, x, z, vh0] = key(CK, t), vh = vh0 * (opt.zoom || 1) * (opt.uz || 1) * Math.max(1, (opt.minAsp || 0) / asp0), az = PI / 4 + .22 * Math.sin(2 * PI * t / 62) + UA.v, el = .72, asp = VW / VH;
      cam.top = vh / 2 + ofs[1] * vh; cam.bottom = -vh / 2 + ofs[1] * vh; cam.left = -vh * asp / 2 - ofs[0] * vh * asp; cam.right = vh * asp / 2 - ofs[0] * vh * asp; cam.updateProjectionMatrix();
      cam.position.set(x + 40 * Math.cos(el) * Math.sin(az), 40 * Math.sin(el), z + 40 * Math.cos(el) * Math.cos(az)); cam.lookAt(x, 0, z)
    }

    const q = new URLSearchParams(location.search), fixed = q.has('lt') ? +q.get('lt') : null;
    let t0 = performance.now(), lastT = -1, lastF = null, vis = true, hkPrev = null, hkMv = -9;
    if ('IntersectionObserver' in window) new IntersectionObserver(e => { vis = e[0].isIntersecting }).observe(box);
    S.restart = () => { t0 = performance.now() };
    const UP = new THREE.Vector3(0, 1, 0), tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
    S.stage = 0;
    if (/[?&]dbg\b/.test(location.search)) window.__labDbg = { fork, truck, scene, people: [opr, sig, ins, ...WT], skip: [...WR, ...cables.flat()], table, cab, LOOP };   // 충돌 검사용
    function frame(now) {
      if (!vis && window.__LT === undefined) { requestAnimationFrame(frame); return }
      const r = window.__LT !== undefined ? window.__LT : fixed !== null ? fixed : ((now - t0) / 1000) % LOOP, insp = r >= IA && r <= IA + IN, t = r < IA ? r : insp ? IA : r - IN;   // 시료 검사 동안 장면 정지
      const tp = t < B0 ? t : t < B0 + B1 ? B0 : t < T_END ? t - B1 : t < T_UB ? 40 : t - B1 - XD;   // 장면 시각 (볼트 체결·판정·해체 동안 멈춤)
      const shaking = t >= T_OBE && t < T_END, sweep = t >= T_RS && t < T_OBE;
      if (shaking) {
        const want = t < T_SSE ? 'obe' : 'sse', st0 = t < T_SSE ? T_OBE : T_SSE;
        if (S.lvl !== want || t < lastT) { newRecord(want); while (S.k * DT < REC0) { S.k++ } }
        const recT = REC0 + (t - st0) * SPEED; let c = 0; while (S.k * DT < recT && c < 30000) { step(); c++ }
      } else if (t >= T_END) {
        if (!S.final) { newRecord('sse'); while (S.k < NS) step(); for (let i = 0; i < 2000; i++) step(); S.final = true; S.dTop = 0; S.aTop = [0, 0] }
      } else if (S.lvl) { newRecord('sse'); S.lvl = '' }
      if (t < T_END) S.final = false;
      lastT = t;
      const recT = S.k * DT, bxd = shaking ? at(REC.dx, recT) * fac : 0, bzd = shaking ? at(REC.dy, recT) * fac : 0;
      S.base = [bxd, bzd]; S.sweepF = sweep ? Math.pow(50, (t - T_RS) / (T_OBE - T_RS)) : 0; S.shaking = shaking; S.sweep = sweep; S.recT = recT;
      /* 내진테이블: 기록 변위 ×TBL (X → 장면 x, Y → 장면 z), 캐비닛 바닥도 같은 위치 */
      /* 실제 시험처럼: 기록을 0.5배속으로 재생(보기 편하게), 시작·끝 0.4 s 는 서서히 켜고 끔 */
      const w0 = shaking ? (t < T_SSE ? T_OBE : T_SSE) : 0, w1 = shaking ? (t < T_SSE ? T_SSE : T_END) : 1, env = shaking ? ss(Math.min(1, Math.max(0, (t - w0) / .4))) * ss(Math.min(1, Math.max(0, (w1 - t) / .4))) : 0;
      let sx = bxd * TBL * env, sz = bzd * TBL * env, sy = 0, swA = 0, swPh = 0;
      if (sweep) {
        /* Resonance search: 0.2 g 정현파, 1 → 50 Hz 지수 스윕. 변위 = a/(2πf)² 라 낮은 주파수에서만 크게 보임 */
        const f = S.sweepF, D = T_OBE - T_RS, u = (t - T_RS) / D; swPh = SPEED * 2 * PI * D / Math.log(50) * (Math.pow(50, u) - 1);   // 가진과 같은 0.5배속
        swA = Math.min(8, 1 / Math.sqrt((1 - (f / 11.8) ** 2) ** 2 + (.06 * f / 11.8) ** 2));
        const e2 = ss(Math.min(1, u / .08)) * ss(Math.min(1, (1 - u) / .05));
        sx = Math.min(.025, .2 * G / (2 * PI * f) ** 2 * .35) * TBL * Math.sin(swPh) * e2   // 화면 표시용으로 줄임(최대 ±5 cm)
      }
      table.position.set(sx, sy, sz);
      const tx = truckX(tp); truck.position.x = tx; wheels.forEach(w => w.rotation.z = -tx / w.userData.r);
      const st = where(tp);
      const [, fx, fz, fy, lift, fdir] = fk(tp); fork.position.set(fx, 0, fz); fork.rotation.y = fy; carr.position.y = lift;
      if (lastF) { const dd = Math.hypot(fx - lastF[0], fz - lastF[1]); if (dd < 1) fw.forEach(w => w.rotation.x += (fdir || 1) * dd / w.userData.r) } lastF = [fx, fz];
      bea.material.emissiveIntensity = .3 + .7 * Math.abs(Math.sin(r * 6));
      const [, hx, hy] = key(HK, tp); bridge.position.x = hx; const len = HY - .45 - hy; cable.scale.y = Math.max(.01, len); cable.position.set(0, HY - .45 - len / 2, 0); hook.position.set(0, hy, 0);
      { if (hkPrev && Math.hypot(hx - hkPrev[0], hy - hkPrev[1]) > 1e-4) hkMv = r; if (r < hkMv) hkMv = -9; hkPrev = [hx, hy];   // 경고등: 호이스트가 실제로 움직인 뒤 0.6 s 까지만 (미리 보지 않음)
        const mv = !insp && r - hkMv < .6, k = mv ? 1 : 0;
        bPiv.rotation.y = r * 7; bSpot.intensity = bSpot2.intensity = 2.2 * k; bcn.material.emissiveIntensity = k * (.7 + .5 * Math.abs(Math.sin(r * 7))) }
      /* 로드셀: 슬링 걸고 들어 올릴 때 무게 (약 1,000 kg) */
      { const on = tp >= 17.5 && tp < 23.5, ld = tp < 18 ? 0 : tp < 18.5 ? (tp - 18) / .5 : tp < 22.5 ? 1 : 0;
        lcd.visible = on; if (on) lcShow(ld >= 1 ? 1000 + Math.round(2 * Math.sin(r * 3.1) + Math.sin(r * 7.3)) : Math.round(ld * 1000 / 10) * 10) }
      /* 캐비닛 위치 */
      if (st === 'truck') { cab.position.set(tx - 1.5, 1.17, 7.6); cab.rotation.y = -PI / 2 }
      else if (st === 'fork') { const p = new THREE.Vector3(0, lift + .05, 1.95).applyAxisAngle(UP, fy); cab.position.set(fx + p.x, p.y, fz + p.z); cab.rotation.y = fy - PI / 2 }
      else if (st === 'ground') { cab.position.set(3.2, .06, 0); cab.rotation.y = PI / 2 }
      else if (st === 'hook') { cab.position.set(hx, hy - HOOK, 0); cab.rotation.y = PI / 2 }
      else { cab.position.set(sx, .38 + sy, sz); cab.rotation.y = PI / 2 }
      /* 슬링: 훅이 캐비닛 바로 위에 있을 때만 */
      const near = Math.abs(hx - cab.position.x) < .08 && hy - cab.position.y - HOOK < .5 && (st === 'hook' || st === 'ground' || st === 'table') && !shaking && !sweep;
      slings.forEach(s => { s.visible = near; if (!near) return; tmpA.set(hx, hy - .14, 0); tmpB.set(cab.position.x + s.userData.z, cab.position.y + Y0 + H + .12, s.userData.x); const d = tmpB.clone().sub(tmpA); s.position.copy(tmpA).addScaledVector(d, .5); s.scale.y = d.length(); s.quaternion.setFromUnitVectors(UP, d.normalize()) });
      /* 변형 ×DEF (캐비닛이 π/2 돌아 있으므로 국부 x = 장면 -z, 국부 z = 장면 x) */
      if (shaking) { const u = MODES.map((m, i) => m.p * MB.u[i]); deform([-u[1], u[0], u[2], -u[4], u[3]], DEF, S.runMax, true) }
      else if (sweep) { const a = swA * .002 * Math.sin(swPh); deform([0, a, 0, 0, 0], DEF, Math.max(.4, Math.abs(a) * 1000), true) }
      else deform([0, 0, 0, 0, 0], 0, 1, false);
      people(t, tp, r, insp); setLeds(t >= CBL[2] && t < CBL[3], r); S.insp = insp; S.r = r; S.stage = insp ? 0 : stage(t); S.t = t; S.TE = T_END; S.BOLT = [B0, B0 + B1]; S.UNB = [T_EV, T_UB]; S.WIRE = [CBL[2], CBL[3]]; S.where = st;
      camAt(tp); R.render(scene, cam); opt.onTick && opt.onTick(S);
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame);
    S.REC = REC; return S
  }
  window.Lab = { mount, LOOP };
})();
