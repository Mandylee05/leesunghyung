/* 붕어빵 스토리 애니메이션: 그림 도구. 모든 좌표는 540 x 960 무대 기준이고, 같은 값을 넣으면 항상 같은 그림이 나온다. */
(() => {
const INK = '#4a3428', TAU = Math.PI * 2;
const C = {
  ink: INK, cream: '#f8f1df', snow: '#eef1e8', snow2: '#d5ded1', snow3: '#bccabb', sage: '#7fa087', sageD: '#56755f', sageL: '#b9cdb9', deep: '#3f5247',
  terra: '#c9694b', terraD: '#9c4a33', wood: '#b98a5a', woodD: '#8a6240', woodL: '#d9b27f', skin: '#f5cfa8', cheek: '#ee9d80', lamp: '#ffd27a', gold: '#f2b63c', goldD: '#c58524', goldL: '#ffe08a',
  red: '#c4523c', good: '#5f9a6b', hair: '#5b4030', grey: '#cfcfc4',
};
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); }, out = t => 1 - Math.pow(1 - clamp(t), 3), inn = t => Math.pow(clamp(t), 3);
const back = t => { t = clamp(t); const s = 1.7; return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };        // 살짝 지나쳤다가 돌아옴
const spring = (t, f = 2.2, d = 4.2) => t <= 0 ? 0 : 1 - Math.exp(-d * t) * Math.cos(TAU * f * t);                             // t 는 초
const seg = (t, a, b, e = ease) => e(clamp((t - a) / (b - a)));
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), [x, y] = [p(a), p(b)]; return '#' + x.map((v, i) => Math.round(lerp(v, y[i], clamp(t))).toString(16).padStart(2, '0')).join(''); };

// ---------- 기본 도형 ----------
const at = (c, x, y, s, r, f) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (s !== 1) Array.isArray(s) ? c.scale(s[0], s[1]) : c.scale(s, s); f(); c.restore(); };
const alpha = (c, a, f) => { a = clamp(a); if (a <= 0) return; c.save(); c.globalAlpha *= a; f(); c.restore(); };
const paint = (c, fill, line = INK, w = 5) => { if (fill) { c.fillStyle = fill; c.fill(); } if (line && w) { c.strokeStyle = line; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
const circ = (c, x, y, r, fill, line, w) => { c.beginPath(); Array.isArray(r) ? c.ellipse(x, y, r[0], r[1], 0, 0, TAU) : c.arc(x, y, r, 0, TAU); paint(c, fill, line, w); };
const rect = (c, x, y, w, h, r, fill, line, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, fill, line, lw); };
const line = (c, pts, col = INK, w = 5) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); paint(c, null, col, w); };
const path = (c, d, fill, ln, w) => { const p = PATHS[d] ||= new Path2D(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (ln !== null && w !== 0) { c.strokeStyle = ln || INK; c.lineWidth = w || 5; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } };
const PATHS = {};
const glow = (c, x, y, r, col, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col + 'cc'); g.addColorStop(.35, col + '55'); g.addColorStop(1, col + '00'); c.save(); c.globalAlpha *= a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); };
const text = (c, s, x, y, o = {}) => { c.save(); c.font = `${o.w || 800} ${o.s || 34}px ${o.f || '"Gothic A1","Noto Sans KR",sans-serif'}`; c.textAlign = o.a || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (o.line) { c.strokeStyle = o.line; c.lineWidth = o.lw || 9; c.strokeText(s, x, y); } c.fillStyle = o.c || INK; c.fillText(s, x, y); c.restore(); };

// ---------- 붕어빵 ----------
// face: smile proud sad worry shock flat happy sleep. fat: 1 이 보통, .8 홀쭉, 1.2 통통. 왼쪽을 본다.
const FISH = 'M-86 2C-80 -34 -44 -52 -4 -50C28 -48 48 -34 62 -17C74 -30 90 -40 108 -42C116 -42 118 -35 114 -28C107 -16 104 -8 104 2C104 13 108 22 115 34C118 41 114 47 107 46C90 42 74 32 62 20C46 38 26 50 -6 50C-48 50 -80 34 -86 2Z';
function fish(c, o) {
  const f = o.fat || 1, tone = o.tone || 0, blink = o.blink;
  at(c, o.x, o.y, (o.s || 1), o.rot || 0, () => {
    if (o.flip) c.scale(-1, 1);
    c.scale(1 + (f - 1) * .35, f); if (o.sq) c.scale(1 + o.sq, 1 - o.sq);
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op);
    if (o.shadow) { c.save(); c.globalAlpha *= .16; circ(c, 4, 56, [84, 10], INK, null); c.restore(); }
    const g = c.createLinearGradient(0, -52, 0, 52); g.addColorStop(0, mix('#f7c873', '#8a5230', tone)); g.addColorStop(.5, mix('#e9a24a', '#6b3b22', tone)); g.addColorStop(1, mix('#c97a32', '#4c2a1a', tone));
    path(c, FISH, g, INK, 6);
    c.save(); c.clip(PATHS[FISH]);
    c.globalAlpha *= .5; path(c, 'M-70 -14C-52 -38 -20 -44 16 -40', null, '#fff0c4', 7);                                  // 윗면 빛
    c.restore();
    const L = mix('#a8642c', '#3a2114', tone);
    path(c, 'M-40 -40C-26 -16 -26 16 -40 40', null, L, 4.5);
    for (const [x, y] of [[-14, -22], [-14, 2], [-14, 26], [8, -12], [8, 13], [30, -2]]) at(c, x, y, 1, 0, () => path(c, 'M-6 -10C8 -8 8 8 -6 10', null, L, 4));
    path(c, 'M76 -14L96 -24M78 2L96 2M76 17L97 29', null, L, 4);
    path(c, 'M-8 50C-2 40 12 40 20 46', null, L, 4);
    // 얼굴
    const e = o.face || 'smile', ex = -60, ey = -7, lk = o.look || [0, 0];
    circ(c, -50, 13, [9, 6], '#ef8f63', null);
    if (blink || e === 'sleep' || e === 'happy') path(c, e === 'happy' ? 'M-68 -4Q-60 -15 -52 -4' : 'M-68 -7Q-60 0 -52 -7', null, INK, 5);
    else { if (e === 'shock' || e === 'worry') { circ(c, ex, ey, 10.5, '#fff', INK, 4); circ(c, ex + lk[0] * 4, ey + lk[1] * 4, 4, INK, null); } else { circ(c, ex, ey, 6.5, INK, null); circ(c, ex - 2, ey - 2.4, 2, '#fff', null); } }
    if (e === 'proud') path(c, 'M-70 -20L-52 -17', null, INK, 5); if (e === 'sad' || e === 'worry') path(c, 'M-70 -18L-54 -25', null, INK, 5);
    const M = { smile: 'M-80 14Q-72 23 -62 17', happy: 'M-81 12Q-70 27 -59 14', proud: 'M-81 17Q-74 23 -63 13', sad: 'M-78 22Q-70 13 -62 20', worry: 'M-80 19Q-76 13 -72 19Q-68 24 -63 18', flat: 'M-79 17L-64 17', sleep: 'M-78 16Q-71 21 -64 16' };
    if (e === 'shock') circ(c, -71, 20, [5, 7], '#7a3a26', INK, 3.5); else path(c, M[e] || M.smile, null, INK, 4.5);
    if (o.stamp) at(c, 14, 0, lerp(1.9, 1, clamp(o.stamp)), -.2, () => { c.globalAlpha *= clamp(o.stamp * 3); circ(c, 0, 0, 35, '#fff6e2', C.red, 6); text(c, o.stampText || '합격', 0, 2, { s: 31, c: C.red, w: 900 }); });
    if (o.crown) at(c, -46, -48, 1, -.32, () => path(c, 'M-18 0L-22 -24L-9 -12L0 -28L9 -12L22 -24L18 0Z', C.goldL, INK, 5));
  });
}
const steam = (c, x, y, t, o = {}) => { for (let i = 0; i < (o.n || 3); i++) { const p = ((t * .45 + i / (o.n || 3)) % 1), a = Math.sin(p * Math.PI) * (o.a || .5); alpha(c, a, () => { const X = x + (i - 1) * (o.w || 18), Y = y - p * (o.h || 70); c.beginPath(); for (let j = 0; j <= 8; j++) { const yy = Y - j * 5, xx = X + Math.sin(j * .7 + t * 2 + i * 2) * 6; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } paint(c, null, o.c || '#ffffff', o.lw || 7); }); } };

// ---------- 사람 ----------
// 발 가운데가 (x, y). handL/handR: 어깨 기준이 아니라 몸 기준 좌표. mood 로 표정을 고르고 필요하면 brow, mouth, eyes 로 덮어쓴다.
const MOOD = { calm: [0, 'smile', 'dot'], smile: [.2, 'grin', 'arc'], happy: [.5, 'open', 'arc'], sad: [-.8, 'sad', 'dot'], think: [.7, 'flat', 'side'], shock: [1, 'o', 'big'], angry: [-1.4, 'sad', 'dot'], worry: [-.8, 'wavy', 'big'], sulk: [-1.1, 'pout', 'side'], smug: [.4, 'smirk', 'half'], tired: [-.5, 'wavy', 'half'], cry: [-1, 'cry', 'shut'], determined: [-1.1, 'flat', 'dot'], yum: [.4, 'chew', 'arc'] };
function arm(c, sx, sy, hx, hy, col, bend, w = 17) {                                                                          // 두 마디 팔
  const L = 31, dx = hx - sx, dy = hy - sy, d = clamp(Math.hypot(dx, dy), 1, L * 2 - .5), a = Math.atan2(dy, dx), b = Math.acos(d / (2 * L)) * bend, ex = sx + Math.cos(a + b) * L, ey = sy + Math.sin(a + b) * L, X = sx + Math.cos(a) * d, Y = sy + Math.sin(a) * d;
  const go = (cl, ww) => { c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(ex, ey, X, Y); paint(c, null, cl, ww); };
  go(INK, w + 9); go(col, w); return [X, Y];
}
function person(c, o) {
  const t = o.t || 0, M = MOOD[o.mood || 'calm'], tk = o.talk || 0, brow = o.brow ?? M[0], mouth = tk > .1 ? 'talk' : o.mouth ?? M[1], eyes = o.eyes ?? M[2], lk = o.look || [0, 0], skin = o.skin || C.skin, top = o.top || C.sage, pants = o.pants || '#6d5a4b';
  const breathe = Math.sin(t * 2.1 + (o.seed || 0)) * 1.3, w = o.walk || 0, sw = Math.sin(w * TAU), bob = o.walk !== undefined ? Math.abs(Math.cos(w * TAU)) * -5 : 0, blink = eyes === 'dot' && ((t + (o.seed || 0) * 1.7) % 3.4) < .12;
  at(c, o.x, o.y, o.s || 1, 0, () => {
    if (o.flip) c.scale(-1, 1); if (o.op !== undefined) c.globalAlpha *= clamp(o.op);
    if (o.shadow !== 0) { c.save(); c.globalAlpha *= .15; circ(c, 0, 2, [50, 9], INK, null); c.restore(); }
    const belly = o.belly || 1, sq = o.sq || 0;
    c.scale(1 + sq, 1 - sq);
    // 다리
    if (!o.noLegs) for (const k of [-1, 1]) { const st = o.walk !== undefined ? sw * k * 15 : 0, up = o.walk !== undefined ? Math.max(0, Math.cos(w * TAU) * k) * 9 : 0; line(c, [[k * 14, -44], [k * 15 + st, -8 - up]], INK, 27); line(c, [[k * 14, -44], [k * 15 + st, -10 - up]], pants, 18); c.beginPath(); c.roundRect(k * 15 + st - 17, -16 - up, 32, 17, [9, 9, 5, 5]); paint(c, o.shoe || '#7c5a40', INK, 5); }
    c.translate(0, bob); c.rotate(o.lean || 0);
    // 뒤쪽 팔
    const hl = o.handL || [-44, -62], hr = o.handR || [44, -62], sy = -106 - breathe * .5;
    if (o.back?.includes('L')) arm(c, -34 * belly, sy, hl[0], hl[1], o.sleeve || top, 1);
    if (o.back?.includes('R')) arm(c, 34 * belly, sy, hr[0], hr[1], o.sleeve || top, -1);
    if (o.long === 'back' || o.hair === 'long') path(c, 'M-52 -168C-60 -120 -52 -96 -44 -88L44 -88C52 -96 60 -120 52 -168Z', o.hairC || C.hair, INK, 5);
    // 몸
    c.save(); c.scale(belly, 1);
    path(c, 'M-34 -116C-44 -96 -46 -66 -44 -38C-30 -32 30 -32 44 -38C46 -66 44 -96 34 -116C20 -126 -20 -126 -34 -116Z', top, INK, 5.5);
    if (o.coat) { line(c, [[0, -112], [0, -37]], INK, 4); for (const y of [-92, -70, -50]) circ(c, 9, y, 3, C.cream, INK, 2.5); }
    if (o.apron) { path(c, 'M-25 -104C-27 -80 -36 -72 -37 -36C-22 -30 22 -30 37 -36C36 -72 27 -80 25 -104Z', o.apron, INK, 5); line(c, [[-25, -103], [-31, -118]], INK, 5); line(c, [[25, -103], [31, -118]], INK, 5); path(c, 'M-15 -62L15 -62L13 -45C6 -41 -6 -41 -13 -45Z', mix(o.apron, '#ffffff', .18), INK, 4); }
    c.restore();
    if (o.held) o.held(c);
    // 머리
    at(c, (o.headX || 0), -160 - breathe, 1, o.tilt || 0, () => {
      const hs = o.hairC || C.hair, H = o.hair || 'short';
      if (H === 'bun') circ(c, 0, -54, [20, 17], hs, INK, 5);
      if (H === 'bob' || H === 'perm') { path(c, H === 'bob' ? 'M-53 8C-62 -44 -32 -58 0 -58C32 -58 62 -44 53 8C56 26 50 34 44 34L-44 34C-50 34 -56 26 -53 8Z' : 'M-46 26C-64 26 -66 6 -58 -6C-70 -20 -60 -38 -46 -40C-42 -58 -20 -62 -8 -54C6 -66 28 -62 34 -50C52 -50 62 -32 56 -18C68 -4 64 22 46 26Z', hs, INK, 5.5); }
      circ(c, -46, 4, 9, skin, INK, 5); circ(c, 46, 4, 9, skin, INK, 5);
      path(c, 'M-47 -4C-48 -36 -26 -48 0 -48C26 -48 48 -36 47 -4C47 24 28 42 0 42C-28 42 -47 24 -47 -4Z', skin, INK, 5.5);
      circ(c, -29 + lk[0] * 2, 15, [9, 6], C.cheek, null); circ(c, 29 + lk[0] * 2, 15, [9, 6], C.cheek, null);
      // 머리카락
      if (H === 'short') path(c, 'M-48 -6C-54 -44 -24 -58 4 -56C36 -56 54 -36 48 -6C42 -14 38 -22 34 -28C20 -22 -10 -20 -28 -30C-34 -24 -42 -16 -48 -6Z', hs, INK, 5.5);
      if (H === 'bun') { path(c, 'M-48 -4C-54 -42 -26 -54 0 -54C26 -54 54 -42 48 -4C42 -20 22 -32 0 -33C-22 -32 -42 -20 -48 -4Z', hs, INK, 5.5); line(c, [[0, -52], [0, -34]], mix(hs, INK, .35), 3.5); }
      if (H === 'bob' || H === 'long') path(c, 'M-48 0C-54 -42 -24 -55 2 -55C30 -55 54 -40 48 0C44 -14 38 -24 32 -28C14 -18 -22 -18 -34 -28C-40 -22 -46 -12 -48 0Z', hs, INK, 5.5);
      if (H === 'perm') path(c, 'M-48 -8C-50 -20 -44 -26 -36 -26C-34 -36 -18 -38 -12 -30C-4 -38 10 -38 16 -30C24 -36 38 -32 38 -24C46 -22 50 -14 48 -8C52 -40 30 -56 0 -56C-30 -56 -52 -40 -48 -8Z', hs, INK, 5);
      if (H === 'pony') { path(c, 'M40 -36C66 -44 74 -20 62 2C58 10 50 6 52 -4C54 -16 48 -24 38 -26Z', hs, INK, 5); path(c, 'M-48 -6C-54 -44 -24 -56 4 -56C36 -56 54 -36 48 -6C42 -20 34 -28 20 -34C6 -20 -24 -18 -36 -26C-42 -20 -46 -12 -48 -6Z', hs, INK, 5.5); }
      if (H === 'towel') { path(c, 'M-49 -14C-52 -46 -26 -57 0 -57C26 -57 52 -46 49 -14C30 -26 -30 -26 -49 -14Z', C.cream, INK, 5.5); path(c, 'M-44 -30C-20 -40 20 -40 44 -30', null, '#d9cdb0', 4); at(c, 45, -24, 1, .3 + Math.sin(t * 3) * .05, () => { path(c, 'M0 0C16 -16 28 -10 24 2C20 8 8 6 0 0Z', C.cream, INK, 4.5); path(c, 'M0 0C18 2 26 16 16 22C8 22 2 10 0 0Z', C.cream, INK, 4.5); }); }
      if (H === 'beanie') { path(c, 'M-50 -12C-54 -50 -26 -62 0 -62C26 -62 54 -50 50 -12Z', o.hatC || C.terra, INK, 5.5); rect(c, -54, -24, 108, 19, 9, mix(o.hatC || C.terra, '#ffffff', .25), INK, 5); circ(c, 0, -66, 11, C.cream, INK, 5); }
      // 눈썹
      const by = -20 - Math.max(0, brow) * 7, tl = brow < 0 ? -brow * 6 : 0;
      if (!o.shades) for (const k of [-1, 1]) line(c, [[k * 27 + lk[0] * 3, by + (mouth === 'sad' && brow > -1.2 || mouth === 'wavy' || mouth === 'cry' ? tl : -tl * .8) - (eyes === 'side' && k > 0 ? 6 : 0)], [k * 13 + lk[0] * 3, by + (mouth === 'sad' && brow > -1.2 || mouth === 'wavy' || mouth === 'cry' ? -tl : tl * .8) - (eyes === 'side' && k > 0 ? 6 : 0)]], o.browC || mix(hs, INK, .3), o.browW || 5.5);
      // 눈
      for (const k of [-1, 1]) { const x = k * 19 + lk[0] * 5, y = -2 + lk[1] * 4;
        if (blink || eyes === 'shut') path(c, k < 0 ? 'M-27 0Q-19 5 -11 0' : 'M11 0Q19 5 27 0', null, INK, 5);
        else if (eyes === 'arc') at(c, lk[0] * 4, lk[1] * 3, 1, 0, () => path(c, k < 0 ? 'M-28 1Q-19 -10 -10 1' : 'M10 1Q19 -10 28 1', null, INK, 5));
        else if (eyes === 'big') { circ(c, k * 19, -2, 11, '#fffdf5', INK, 4.5); circ(c, x, y, 4.4, INK, null); }
        else if (eyes === 'half') { c.save(); c.beginPath(); c.rect(k * 19 - 14, -3, 28, 16); c.clip(); circ(c, x, 0, 6.5, INK, null); c.restore(); line(c, [[k * 19 - 10, -3], [k * 19 + 10, -3]], INK, 5); }
        else { const X = eyes === 'side' ? x + 5 : x; circ(c, X, y, 5.6, INK, null); circ(c, X - 1.6, y - 2, 1.7, '#fff', null); } }
      if (o.glasses) { circ(c, -19, -1, 14, '#ffffff33', '#8a6240', 4); circ(c, 19, -1, 14, '#ffffff33', '#8a6240', 4); line(c, [[-5, -2], [5, -2]], '#8a6240', 4); }
      if (o.shades) at(c, 0, o.shades === true ? 0 : o.shades, 1, 0, () => { path(c, 'M-36 -12L-3 -12C-2 6 -10 12 -20 12C-31 12 -37 4 -36 -12ZM36 -12L3 -12C2 6 10 12 20 12C31 12 37 4 36 -12Z', '#54463b', INK, 5); line(c, [[-46, -10], [46, -10]], INK, 5); path(c, 'M-30 -5L-20 6M10 -5L20 6', null, '#a08f7e', 4); });
      circ(c, lk[0] * 5, 9 + lk[1] * 2, [4.5, 3.4], mix(skin, '#c9764f', .55), null);
      // 입
      const mx = lk[0] * 4, my = 22; at(c, mx, 0, 1, 0, () => {
        if (o.beard) path(c, 'M-24 21C-18 10 -6 11 0 16C6 11 18 10 24 21C14 25 6 24 0 21C-6 24 -14 25 -24 21Z', o.beard, INK, 4.5);
        const y0 = o.beard ? 7 : 0; c.translate(0, y0);
        if (mouth === 'smile') path(c, 'M-10 21Q0 30 10 21', null, INK, 5); else if (mouth === 'grin') path(c, 'M-13 20Q0 34 13 20', null, INK, 5);
        else if (mouth === 'open') path(c, 'M-14 19Q0 21 14 19Q12 36 0 36Q-12 36 -14 19Z', '#8f3f30', INK, 4.5); else if (mouth === 'sad') path(c, 'M-10 28Q0 19 10 28', null, INK, 5);
        else if (mouth === 'flat') line(c, [[-8, 25], [9, 25]], INK, 5); else if (mouth === 'o') circ(c, 0, 26, [7, 9], '#8f3f30', INK, 4.5);
        else if (mouth === 'wavy') path(c, 'M-13 26Q-8 19 -3 25Q2 31 6 25Q10 20 14 25', null, INK, 5); else if (mouth === 'pout') path(c, 'M-7 27Q0 20 7 27', null, INK, 5.5);
        else if (mouth === 'smirk') path(c, 'M-10 25Q4 29 13 18', null, INK, 5); else if (mouth === 'cry') path(c, 'M-15 32Q0 12 15 32Q0 38 -15 32Z', '#8f3f30', INK, 4.5);
        else if (mouth === 'talk') { const q = clamp(tk * 1.15); path(c, 'M-12 22Q0 18 12 22', null, null, 0); c.beginPath(); c.ellipse(0, 25, 9 + 3 * q, 2.5 + 9 * q, 0, 0, TAU); paint(c, '#8f3f30', INK, 4.5); if (q > .5) { c.save(); c.beginPath(); c.ellipse(0, 25, 8 + 3 * q, 1.5 + 9 * q, 0, 0, TAU); c.clip(); circ(c, 0, 27 + 8 * q, [8, 6], '#d9826c', null); c.restore(); } }
        else if (mouth === 'chew') { const q = Math.sin(t * 13) * 2.5; path(c, 'M-9 24Q0 30 9 24', null, INK, 5); circ(c, 27, 20 + q, 8, mix(skin, C.cheek, .35), INK, 4); } });
      if (o.sweat) for (const [x, y, d] of [[-44, -34, 0], [50, -20, .5]]) { const q = (t * .9 + d) % 1; alpha(c, Math.sin(q * Math.PI), () => at(c, x + (x < 0 ? -8 : 8) * q, y - 14 + q * 26, 1, 0, () => path(c, 'M0 -10C7 0 7 8 0 8C-7 8 -7 0 0 -10Z', '#dfeadf', INK, 3.5))); }
      if (o.tears) for (const k of [-1, 1]) { const q = (t * 1.3 + (k > 0 ? .4 : 0)) % 1; alpha(c, 1 - q * .6, () => circ(c, k * 24, 8 + q * 30, [4, 6], '#dfeadf', INK, 3)); }
      if (o.anger) at(c, 40, -44, 1 + Math.sin(t * 9) * .05, 0, () => path(c, 'M-9 -3L-3 -3L-3 -10M4 -10L4 -3L11 -3M11 4L4 4L4 11M-3 11L-3 4L-9 4', null, C.red, 5));
    });
    // 목도리
    if (o.scarf) { path(c, 'M-34 -124C-20 -112 20 -112 34 -124C40 -114 38 -106 32 -102C14 -94 -14 -94 -32 -102C-38 -106 -40 -114 -34 -124Z', o.scarf, INK, 5); at(c, 18, -104, 1, Math.sin(t * 2 + (o.seed || 0)) * .08, () => path(c, 'M-8 0L10 -2L14 34L-5 36Z', o.scarf, INK, 5)); }
    // 앞쪽 팔과 손
    const hand = (X, Y) => { circ(c, X, Y, 10.5, o.glove || skin, INK, 5); };
    if (!o.back?.includes('L')) { const p = arm(c, -34 * belly, sy, hl[0], hl[1], o.sleeve || top, 1); if (o.itemL) at(c, p[0], p[1], 1, 0, () => o.itemL(c)); hand(...p); }
    if (!o.back?.includes('R')) { const p = arm(c, 34 * belly, sy, hr[0], hr[1], o.sleeve || top, -1); if (o.itemR) at(c, p[0], p[1], 1, 0, () => o.itemR(c)); hand(...p); }
  });
}
const CAST = {
  boss: { hair: 'towel', hairC: '#6b4a35', beard: '#6b4a35', browW: 9, browC: '#6b4a35', belly: 1.14, top: '#e9dcc0', apron: C.terra, skin: '#f1c39a' },
  granny: { hair: 'bun', hairC: '#dedbd0', glasses: 1, top: '#d9b27f', apron: C.sage, eyes: 'arc', browC: '#b9b5a8' },
  kid: { hair: 'short', top: '#dba24a', scarf: C.sage, s: .72, pants: '#7b6a58' },
  girl: { hair: 'pony', hairC: '#6d4631', top: '#c98a78', scarf: C.cream, s: .74, pants: '#7b6a58' },
  lady: { hair: 'long', hairC: '#54382c', top: '#a88b73', coat: 1, scarf: '#c9694b' },
  man: { hair: 'short', hairC: '#4d3a30', top: '#6f8a76', coat: 1, scarf: '#d9b27f' },
  aunt: { hair: 'perm', hairC: '#7a4b36', top: '#b5676a', scarf: '#e9dcc0' },
  student: { hair: 'beanie', hatC: '#6f8a76', top: '#8a7258', scarf: '#e7c26e' },
};
const who = (c, name, o) => person(c, { ...CAST[name], ...o, s: (CAST[name].s || 1) * (o.s || 1) });

// ---------- 고양이 (오른쪽을 본다) ----------
function cat(c, o) {
  const t = o.t || 0, tail = Math.sin(t * 2.4 + (o.seed || 0)) * .25;
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.flip) c.scale(-1, 1);
    const F = '#e3a35a', D = '#b8763a';
    c.save(); c.globalAlpha *= .15; circ(c, 0, 2, [36, 7], INK, null); c.restore();
    at(c, -24, -10, 1, tail, () => { path(c, 'M0 0C-26 2 -34 -22 -24 -38C-22 -44 -12 -42 -13 -35C-18 -22 -10 -14 2 -16Z', F, INK, 5); });
    path(c, 'M-28 0C-34 -34 -18 -52 0 -52C18 -52 28 -30 24 0Z', F, INK, 5.5); path(c, 'M-24 -22L-10 -20M-26 -10L-12 -9', null, D, 5);
    circ(c, 12, -1, [11, 6], C.cream, INK, 4.5); circ(c, -8, -1, [11, 6], C.cream, INK, 4.5);
    at(c, 6, -66 + Math.sin(t * 2) * 1, 1, o.tilt || 0, () => {
      path(c, 'M-31 -10L-30 -42L-9 -27C-3 -29 7 -29 13 -27L33 -41L33 -10C36 14 20 24 1 24C-18 24 -34 14 -31 -10Z', F, INK, 5.5); path(c, 'M-6 -26L-5 -14M2 -27L2 -13M10 -26L9 -14', null, D, 4.5);
      circ(c, 2, 11, [15, 10], C.cream, null); const bl = (t + 1) % 4 < .13;
      if (o.happy || bl) path(c, 'M-19 0Q-13 -7 -7 0M11 0Q17 -7 23 0', null, INK, 4.5); else { circ(c, -13 + (o.lookX || 0) * 3, -1, 4.6, INK, null); circ(c, 17 + (o.lookX || 0) * 3, -1, 4.6, INK, null); }
      path(c, 'M-2 5L6 5L2 9Z', '#c9764f', INK, 2.5); path(c, o.open ? 'M-5 11Q2 24 9 11Z' : 'M-6 11Q-2 16 2 11Q6 16 10 11', o.open ? '#8f3f30' : null, INK, 3.5);
      line(c, [[-22, 8], [-38, 5]], INK, 2.5); line(c, [[-22, 13], [-37, 15]], INK, 2.5); line(c, [[26, 8], [42, 5]], INK, 2.5); line(c, [[26, 13], [41, 15]], INK, 2.5);
    });
    path(c, 'M-19 -47C-8 -39 14 -39 26 -47C30 -41 28 -36 24 -33C10 -28 -8 -28 -18 -34C-22 -38 -22 -43 -19 -47Z', o.scarf || C.sage, INK, 4.5);
  });
}

// ---------- 동전, 저울, 틀 ----------
function coin(c, x, y, r = 16, o = {}) { alpha(c, o.op ?? 1, () => at(c, x, y, [Math.max(.12, Math.abs(Math.cos(o.spin || 0))), 1], o.rot || 0, () => { circ(c, 0, r * .12, r, C.goldD, INK, r * .2); circ(c, 0, 0, r, C.gold, INK, r * .2); circ(c, 0, 0, r * .66, null, C.goldD, r * .14); c.globalAlpha *= .8; c.beginPath(); c.arc(0, 0, r * .8, 3.6, 4.6); paint(c, null, '#fff3c0', r * .16); })); }
// 눕혀 쌓은 동전 더미. n 개, 바닥 가운데 (x, y)
const stack = (c, x, y, n, w = 34, h = 8, o = {}) => { for (let i = 0; i < n; i++) { const X = x + (rnd(i + x) - .5) * (o.j ?? 3), Y = y - i * h; c.beginPath(); c.ellipse(X, Y, w / 2, w * .17, 0, 0, Math.PI); c.lineTo(X - w / 2, Y - h); c.ellipse(X, Y - h, w / 2, w * .17, 0, Math.PI, 0, true); c.closePath(); paint(c, C.goldD, INK, 3); circ(c, X, Y - h, [w / 2, w * .17], C.gold, INK, 3); } };
// 바늘 저울. 눈금판은 90~110 g. zone: 합격선 부채꼴의 진하기, mark: 100 g 표시의 진하기
const DIAL = g => -Math.PI / 2 + (clamp(g, 80, 112) - 100) / 10 * 1.18;
function scale(c, o) {
  at(c, o.x, o.y, o.s || 1, 0, () => {
    c.save(); c.globalAlpha *= .15; circ(c, 0, 4, [112, 13], INK, null); c.restore();
    path(c, 'M-86 0C-88 -70 -66 -150 -40 -160L40 -160C66 -150 88 -70 86 0C86 8 80 10 74 10L-74 10C-80 10 -86 8 -86 0Z', o.c || C.sage, INK, 6); path(c, 'M-72 -30C-68 -84 -54 -130 -36 -146', null, '#ffffff66', 7);
    rect(c, -8, -180 + (o.press || 0), 16, 26, 4, C.woodD, INK, 5); path(c, 'M-104 -196C-104 -186 -92 -180 -80 -180L80 -180C92 -180 104 -186 104 -196Z', C.cream, INK, 6);
    at(c, 0, -76, 1, 0, () => {
      circ(c, 0, 0, 64, '#fffaf0', INK, 6);
      if (o.zone) alpha(c, o.zone, () => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 58, DIAL(95), DIAL(105)); c.closePath(); c.fillStyle = '#a9cfa6'; c.fill(); });
      for (let g = 90; g <= 110; g++) { const a = DIAL(g), b = g % 5 === 0; line(c, [[Math.cos(a) * (b ? 44 : 50), Math.sin(a) * (b ? 44 : 50)], [Math.cos(a) * 57, Math.sin(a) * 57]], INK, b ? 4 : 2.2); }
      if (o.mark) alpha(c, o.mark, () => { line(c, [[0, -58], [0, -30]], C.red, 7); path(c, 'M-8 -72L8 -72L0 -58Z', C.red, INK, 3.5); });
      text(c, '90', -37, 4, { s: 20, w: 800 }); text(c, '110', 35, 4, { s: 20, w: 800 });   // 빈 저울은 g 80: 눈금 밖에서 쉰다
      const a = DIAL(o.g ?? 80); line(c, [[-Math.cos(a) * 12, -Math.sin(a) * 12], [Math.cos(a) * 47, Math.sin(a) * 47]], C.red, 5.5); circ(c, 0, 0, 7, INK, null);
      text(c, 'g', 0, 34, { s: 24, c: '#8a7a68', w: 700 });
    });
  });
}
function pan(c, x, y, s = 1, o = {}) { at(c, x, y, s, 0, () => { rect(c, -78, -16, 156, 26, 8, '#6d5a4b', INK, 5.5); rect(c, -84, -26, 168, 16, 7, '#8b7765', INK, 5.5); if (o.fish) for (const k of [-1, 0, 1]) fish(c, { x: k * 50 + 2, y: -30, s: .22, face: 'happy' }); }); }

// ---------- 가게 ----------
function stall(c, o) {                                                                                                         // 바닥 가운데 (x, y), 폭 약 230
  const t = o.t || 0, A = o.c || C.sage, w = 116;
  at(c, o.x, o.y, o.s || 1, 0, () => {
    c.save(); c.globalAlpha *= .14; circ(c, 0, 4, [136, 15], INK, null); c.restore();
    // 안쪽
    const g = c.createLinearGradient(0, -250, 0, -90); g.addColorStop(0, '#ffdf9a'); g.addColorStop(1, '#f0b765'); c.fillStyle = g; c.fillRect(-w + 8, -250, w * 2 - 16, 170);
    line(c, [[-w + 6, -262], [-w + 6, -6]], INK, 15); line(c, [[-w + 6, -262], [-w + 6, -6]], C.wood, 7); line(c, [[w - 6, -262], [w - 6, -6]], INK, 15); line(c, [[w - 6, -262], [w - 6, -6]], C.wood, 7);
    // 전구 (사람 뒤에서 빛난다)
    for (const k of [-1, 1]) { line(c, [[k * 76, -256], [k * 76, -238]], INK, 4); circ(c, k * 76, -228, 10, '#fff6d4', INK, 4.5); glow(c, k * 76, -226, 90, '#fff0b8', .6 + Math.sin(t * 5 + k) * .02); }
    if (o.inside) { c.save(); c.beginPath(); c.rect(-w + 13, -330, w * 2 - 26, 240); c.clip(); o.inside(c); c.restore(); }
    // 계산대
    path(c, 'M-122 -92L122 -92L114 -4L-114 -4Z', C.wood, INK, 6); path(c, 'M-117 -62L117 -62M-115 -34L115 -34', null, C.woodD, 4); rect(c, -132, -106, 264, 20, 8, C.woodL, INK, 6);
    for (const k of [-1, 1]) { circ(c, k * 78, 0, 19, C.woodD, INK, 5.5); circ(c, k * 78, 0, 5, C.cream, INK, 3); }
    rect(c, -52, -80, 104, 56, 8, C.cream, INK, 5); if (o.sign !== 0) { fish(c, { x: -2, y: -52, s: .36, face: o.signFace || 'smile' }); }
    // 천막
    const n = 7, W = (w * 2 + 44) / n; for (let i = 0; i < n; i++) { const x = -w - 22 + i * W; c.beginPath(); const tx = -w + 2 + i * (w * 2 - 4) / n, tw = (w * 2 - 4) / n; c.moveTo(tx, -304); c.lineTo(tx + tw, -304); c.lineTo(x + W, -262); c.lineTo(x + W, -250); c.arc(x + W / 2, -250, W / 2, 0, Math.PI); c.closePath(); paint(c, i % 2 ? C.cream : A, INK, 5); }
    path(c, 'M-112 -306C-60 -322 60 -322 112 -306L112 -302L-112 -302Z', C.snow, INK, 5);
    if (o.top) o.top(c);
  });
}

// ---------- 골목 배경 ----------
function alley(c, o = {}) {
  const t = o.t || 0, cam = o.cam || 0, gy = o.ground || 690, day = o.day || 0;
  const g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, mix('#52675b', '#a9c0ad', day)); g.addColorStop(.55, mix('#86998a', '#d3dfd1', day)); g.addColorStop(1, mix('#e3cfa4', '#f3ead2', day)); c.fillStyle = g; c.fillRect(0, 0, 540, gy);
  const far = mix('#6f8677', '#b6c8b7', day), near = mix('#5d7365', '#9db4a2', day), win = '#ffd88a';
  const house = (x, y, w, h, col, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - 10, y - h); c.lineTo(x + w / 2, y - h - w * .32); c.lineTo(x + w + 10, y - h); c.lineTo(x + w, y - h); c.lineTo(x + w, y); c.lineTo(x, y); c.lineTo(x, y - h); c.closePath(); c.fill(); c.strokeStyle = C.snow; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 8, y - h - 3); c.lineTo(x + w / 2, y - h - w * .32 - 3); c.lineTo(x + w + 8, y - h - 3); c.stroke(); for (let i = 0; i < 4; i++) if (rnd(seed + i) > .35) { c.fillStyle = win; c.globalAlpha = .85; c.beginPath(); c.roundRect(x + w * (.18 + (i % 2) * .4), y - h + 26 + Math.floor(i / 2) * 58, w * .22, 30, 3); c.fill(); c.globalAlpha = 1; } };
  c.save(); c.translate(-cam * .25, 0); for (let i = -1; i < 7; i++) house(i * 150 - 20, gy - 40, 118, 190 + rnd(i + 3) * 110, far, i * 7 + 1); c.restore();
  c.save(); c.translate(-cam * .5, 0); for (let i = -1; i < 7; i++) house(i * 210 + 40, gy, 150, 130 + rnd(i + 9) * 80, near, i * 5 + 40);
  for (const x of [-30, 470, 960]) { line(c, [[x, gy], [x, gy - 430]], mix('#45584c', '#7f978a', day), 9); line(c, [[x - 34, gy - 408], [x + 34, gy - 408]], mix('#45584c', '#7f978a', day), 7); } c.strokeStyle = mix('#45584c', '#7f978a', day); c.lineWidth = 2.5; for (const d of [0, 14]) { c.beginPath(); c.moveTo(-30, gy - 408 + d); c.quadraticCurveTo(220, gy - 350 + d, 470, gy - 408 + d); c.quadraticCurveTo(720, gy - 350 + d, 960, gy - 408 + d); c.stroke(); } c.restore();
  ground(c, gy);
}
function ground(c, gy) { const s = c.createLinearGradient(0, gy, 0, 960); s.addColorStop(0, '#e9ede2'); s.addColorStop(1, '#c6d2c4'); c.fillStyle = s; c.beginPath(); c.moveTo(0, gy - 5); for (let x = 0; x <= 540; x += 54) c.lineTo(x, gy - 5 + Math.sin(x * .021) * 5); c.lineTo(540, 960); c.lineTo(0, 960); c.closePath(); c.fill(); }
function snow(c, t, n = 46, a = .9) { c.save(); c.fillStyle = '#fbfbf5'; for (let i = 0; i < n; i++) { const z = .4 + rnd(i) * .6, y = ((rnd(i + 50) * 1000 + t * (26 + 46 * z)) % 1000) - 20, x = (rnd(i + 99) * 580 + Math.sin(t * .7 + i) * 16) % 560 - 10; c.globalAlpha = a * z; c.beginPath(); c.arc(x, y, 1.8 + z * 3, 0, TAU); c.fill(); } c.restore(); }
// 단색 장면의 바탕: 가운데가 밝은 종이 느낌
function plain(c, a = '#dfe8dc', b = '#c3d1c2') { const g = c.createRadialGradient(270, 400, 60, 270, 430, 640); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, 540, 960); }
function rays(c, x, y, t, col = '#ffffff', a = .22, n = 14) { c.save(); c.translate(x, y); c.rotate(t * .12); c.globalAlpha *= a; c.fillStyle = col; for (let i = 0; i < n; i++) { c.rotate(TAU / n); c.beginPath(); c.moveTo(0, 0); c.lineTo(-60, -900); c.lineTo(60, -900); c.closePath(); c.fill(); } c.restore(); }
function bubble(c, x, y, w, h, o = {}) { c.beginPath(); const tx = o.tx ?? 0, r = 22, d = o.dir ?? 1; c.roundRect(x - w / 2, y - h / 2, w, h, r); paint(c, '#fffaf0', INK, 5.5); c.beginPath(); c.moveTo(x + tx - 12, y + d * (h / 2 - 2)); c.lineTo(x + tx + (o.tip ?? 0), y + d * (h / 2 + 24)); c.lineTo(x + tx + 12, y + d * (h / 2 - 2)); paint(c, '#fffaf0', INK, 5.5); c.fillStyle = '#fffaf0'; c.fillRect(x + tx - 11, y + d * (h / 2 - 5) - 3, 22, 6); }
const mark = (c, x, y, s, r, k) => at(c, x, y, s, r, () => text(c, k, 0, 0, { s: 70, w: 900, c: C.lamp, line: INK, lw: 14 }));
// 종이봉투를 든 손 물건
const bag = (c, s = 1, f) => at(c, 0, 0, s, 0, () => { if (f) fish(c, { x: 0, y: -40, s: .36, rot: 1.35, face: f }); path(c, 'M-20 -34L20 -34L17 12L-17 12Z', '#e8d3a8', INK, 5); path(c, 'M-20 -34L-13 -28L-7 -34L0 -28L7 -34L13 -28L20 -34', null, INK, 4); });

window.Art = { FISH, arm, C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, fish, steam, person, who, CAST, cat, coin, stack, scale, DIAL, pan, stall, alley, ground, snow, plain, rays, bubble, mark, bag };
})();
/* 1편 이야기에만 쓰는 소품: 눈사람, 서 있는 붕어빵, 붕어빵 옷, 봉투, 눈금자, 수첩, 무게표 */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text } = A;
const GOLDEN = (c, y0, y1) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#f7c873'); g.addColorStop(.5, '#e9a24a'); g.addColorStop(1, '#c97a32'); return g; };
const BEAN = '#8a463c', BEAND = '#64302a';
const drop = (c, x, y, s = 1) => at(c, x, y, s, 0, () => path(c, 'M0 -10C7 0 7 8 0 8C-7 8 -7 0 0 -10Z', '#dfeadf', INK, 3.5));
const carrot = (c, x, y, s = 1, r = 0) => at(c, x, y, s, r, () => { path(c, 'M6 -9C14 -6 14 6 6 9L-34 4C-39 2 -39 -1 -34 -3Z', '#e58a45', INK, 4.5); path(c, 'M-8 -5L-7 1M-20 4L-19 -1', null, '#b9602c', 3); });
const stache = (c, x, y, s = 1, col = '#6b4a35') => at(c, x, y, s, 0, () => path(c, 'M-24 5C-18 -6 -6 -5 0 0C6 -5 18 -6 24 5C14 9 6 8 0 5C-6 8 -14 9 -24 5Z', col, INK, 4.5));

// 발 가운데가 (x, y). kind: boss 또는 granny. lift: 몸이 들린 높이, walk: 걸음, melt: 녹은 정도
function snowman(c, o) {
  const t = o.t || 0, G = o.kind === 'granny', m = o.melt || 0, lift = o.lift || 0, lk = o.look || [-1, 0], sw = Math.sin((o.walk || 0) * TAU);
  at(c, o.x, o.y, o.s || 1, 0, () => {
    c.save(); c.globalAlpha *= .16; circ(c, 0, 3, [86 + m * 40, 12], INK, null); c.restore();
    if (lift > .5) for (const k of [-1, 1]) { const x = k * 24 + sw * k * 15, up = Math.max(0, Math.cos((o.walk || 0) * TAU) * k) * 9; line(c, [[k * 22, -lift - 20], [x, -10 - up]], INK, 28); line(c, [[k * 22, -lift - 20], [x, -12 - up]], G ? '#c98a78' : '#6d5a4b', 19); if (G) for (const d of [.35, .7]) circ(c, lerp(k * 22, x, d) - 3, lerp(-lift - 20, -12 - up, d), 3, C.cream, null); c.beginPath(); if (G) c.ellipse(x - 5, -7 - up, 21, 9, 0, 0, TAU); else c.roundRect(x - 22, -26 - up, 36, 27, [7, 7, 7, 7]); paint(c, G ? '#f3efe0' : '#54463b', INK, 5); }
    c.translate(0, -lift); c.rotate(o.lean || 0); if (m) c.scale(1 + m * .55, Math.max(.05, 1 - m * .95));
    const ball = (y, r) => { circ(c, 0, y, r, '#f4f5ee', INK, 6); c.save(); c.beginPath(); c.arc(0, y, r - 3, 0, TAU); c.clip(); c.globalAlpha *= .9; c.beginPath(); c.arc(-r * .22, y - r * .2, r * 1.02, 0, TAU); c.rect(r * 2, y - r * 2, -r * 4, r * 4); c.fillStyle = '#d3ddd0'; c.fill('evenodd'); c.restore(); };
    for (const k of [-1, 1]) { const w = Math.sin(t * 1.6 + k) * 2; line(c, [[k * 66, -92], [k * 112, -122 + w]], INK, 9); line(c, [[k * 66, -92], [k * 112, -122 + w]], C.woodD, 4); line(c, [[k * 96, -112 + w], [k * 104, -134 + w]], INK, 7); }
    ball(-74, 78); for (const y of [-104, -78, -52]) circ(c, lk[0] * 4, y, 6, INK, null);
    if (G) { circ(c, 0, -252, 22, '#f4f5ee', INK, 6); }
    ball(-186, 58);
    path(c, 'M-50 -146C-28 -130 28 -130 50 -146C58 -134 54 -124 46 -120C22 -110 -22 -110 -46 -120C-54 -124 -58 -134 -50 -146Z', G ? C.sage : C.terra, INK, 5.5); at(c, 28, -122, 1, Math.sin(t * 2) * .06, () => path(c, 'M-10 0L12 -3L18 40L-6 43Z', G ? C.sage : C.terra, INK, 5.5));
    // 얼굴
    const X = lk[0] * 10, Y = -192 + lk[1] * 5, bl = (t % 3.1) < .11;
    circ(c, X - 34, Y + 22, [9, 6], '#f0b7a0', null); circ(c, X + 34, Y + 22, [9, 6], '#f0b7a0', null);
    for (const k of [-1, 1]) { const x = X + k * 20; if (o.eyes === 'big') { circ(c, x, Y - 4, 11, '#fff', INK, 4.5); circ(c, x + (o.gaze || 0) * 5, Y - 4, 4.6, INK, null); } else if (bl) line(c, [[x - 7, Y - 3], [x + 7, Y - 3]], INK, 5); else circ(c, x + (o.gaze || 0) * 5, Y - 4, 6.5, INK, null); }
    if (G) { for (const k of [-1, 1]) circ(c, X + k * 20, Y - 4, 16, '#ffffff33', '#8a6240', 4.5); line(c, [[X - 4, Y - 5], [X + 4, Y - 5]], '#8a6240', 4.5); }
    else for (const k of [-1, 1]) line(c, [[X + k * 31, Y - 24 + (o.brow || 0)], [X + k * 11, Y - 18 - (o.brow || 0)]], '#6b4a35', 9);
    if (!o.noNose) carrot(c, X - 4, Y + 12, 1, o.noseR || 0);
    if (G) path(c, `M${X - 9} ${Y + 30}Q${X} ${Y + 38} ${X + 9} ${Y + 30}`, null, INK, 5); else stache(c, X, Y + 32, 1.15);
    if (o.tongue) path(c, `M${X - 7} ${Y + 40}L${X - 9} ${Y + 40 - 6}C${X - 34} ${Y + 40} ${X - 44} ${Y + 26} ${X - 40} ${Y + 16}C${X - 32} ${Y + 14} ${X - 20} ${Y + 32} ${X + 5} ${Y + 37}Z`, '#e08b7c', INK, 4);
    if (!G) { path(c, 'M-57 -206C-56 -238 -30 -248 0 -248C30 -248 56 -238 57 -206C34 -220 -34 -220 -57 -206Z', C.cream, INK, 5.5); at(c, 52, -216, 1, .3, () => { path(c, 'M0 0C16 -16 28 -10 24 2C20 8 8 6 0 0Z', C.cream, INK, 4.5); path(c, 'M0 0C18 2 26 16 16 22C8 22 2 10 0 0Z', C.cream, INK, 4.5); }); }
    if (o.sweat) { const q = clamp(o.sweat); drop(c, X + 44, Y - 26 + q * 46, 1.25); }
  });
}

// 앞을 보고 선 붕어빵. 꼬리 끝 가운데가 (x, y), 키 약 122
const TAIL = 'M0 -24C-10 -16 -27 -14 -36 1C-22 8 -8 4 0 -4C8 4 22 8 36 1C27 -14 10 -16 0 -24Z', BODY = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z';
function bung(c, o) {
  const f = o.fat || 1, e = o.face || 'smile', lk = o.look || [0, 0], t = o.t || 0;
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op); if (o.sq) c.scale(1 + o.sq, 1 - o.sq);
    if (o.shadow !== 0) { c.save(); c.globalAlpha *= .16; circ(c, 0, 2, [30 * f, 6], INK, null); c.restore(); }
    const G = GOLDEN(c, -122, 0); path(c, TAIL, G, INK, 5); path(c, 'M-20 -4L-10 -11M20 -4L10 -11', null, '#a8642c', 3);
    const wig = Math.sin(t * 3 + (o.seed || 0)) * .12, up = o.arms || 0;
    c.save(); c.scale(f, 1);
    for (const k of [-1, 1]) at(c, k * 29, -58, 1, k * (-.5 + wig - up * 1.5), () => path(c, k < 0 ? 'M2 -7C-14 -12 -22 -4 -20 4C-14 10 -4 8 2 5Z' : 'M-2 -7C14 -12 22 -4 20 4C14 10 4 8 -2 5Z', '#dd9340', INK, 4.5));
    path(c, BODY, G, INK, 5.5); c.save(); c.globalAlpha *= .5; path(c, 'M-20 -92C-18 -106 -10 -112 0 -113', null, '#fff0c4', 6); c.restore();
    if (!o.stamp) for (const [x, y] of [[-10, -48], [10, -48], [0, -34]]) at(c, x, y, 1, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, '#a8642c', 3.6));
    c.restore();
    const ex = 11, ey = -92 + lk[1] * 3, X = lk[0] * 4;
    for (const k of [-1, 1]) circ(c, k * 18 * f + X * .5, -79, [5.5, 4], '#ef8f63', null);
    for (const k of [-1, 1]) { const x = k * ex + X;
      if (e === 'happy' || e === 'proud') path(c, `M${x - 6} ${ey + 2}Q${x} ${ey - 7} ${x + 6} ${ey + 2}`, null, INK, 4); else if (e === 'sleep' || e === 'cry') path(c, `M${x - 6} ${ey}Q${x} ${ey + 5} ${x + 6} ${ey}`, null, INK, 4);
      else if (e === 'shock' || e === 'worry') { circ(c, k * ex, -92, 7.5, '#fff', INK, 3.5); circ(c, k * ex + lk[0] * 3, ey, 3, INK, null); } else if (e === 'side') { circ(c, k * ex, -92, 7, '#fff', INK, 3.5); circ(c, k * ex + lk[0] * 3.6, -92, 3.6, INK, null); c.save(); c.beginPath(); c.rect(k * ex - 9, -102, 18, 8); c.clip(); circ(c, k * ex, -92, 7, '#e9a24a', INK, 3.5); c.restore(); line(c, [[k * ex - 7, -94], [k * ex + 7, -94]], INK, 3.5); }
      else { circ(c, x, ey, 4.6, INK, null); circ(c, x - 1.4, ey - 1.7, 1.4, '#fff', null); } }
    if (e === 'sad' || e === 'worry' || e === 'cry') for (const k of [-1, 1]) line(c, [[k * 17 + X, -103], [k * 7 + X, -107]], INK, 3.6);
    const M = { smile: 'M-6 -79Q0 -73 6 -79', happy: 'M-7 -80Q0 -69 7 -80Z', proud: 'M-6 -79Q0 -74 7 -80', sad: 'M-6 -74Q0 -81 6 -74', worry: 'M-8 -76Q-4 -81 0 -77Q4 -73 8 -78', flat: 'M-5 -77L5 -77', side: 'M-5 -76L6 -78', sleep: 'M-4 -78Q0 -75 4 -78', cry: 'M-8 -72Q0 -84 8 -72Z' };
    at(c, X, 0, 1, 0, () => (o.talk || 0) > .1 ? circ(c, 0, -76, [5 + 1.5 * o.talk, 1.5 + 6 * o.talk], '#8f3f30', INK, 3) : e === 'shock' ? circ(c, 0, -76, [4, 5.5], '#7a3a26', INK, 3) : path(c, M[e], e === 'happy' || e === 'cry' ? '#8f3f30' : null, INK, 3.8));
    if (o.stamp) at(c, 0, -43, lerp(2, 1, clamp(o.stamp)), -.14, () => { c.globalAlpha *= clamp(o.stamp * 3); circ(c, 0, 0, 23, '#fff6e2', C.red, 4.5); text(c, '합격', 0, 1.5, { s: 20, c: C.red, w: 900 }); });
    if (o.tears) for (const k of [-1, 1]) { const q = (t * 1.3 + (k > 0 ? .4 : 0)) % 1; alpha(c, 1 - q * .6, () => circ(c, k * 15, -84 + q * 26, [3, 4.5], '#dfeadf', INK, 2.5)); }
  });
}

// 붕어빵 옷을 입은 사장님. 발 가운데가 (x, y), 키 약 262
function suit(c, o) {
  const t = o.t || 0, w = o.walk, sw = Math.sin((w || 0) * TAU), bob = w !== undefined ? Math.abs(Math.cos(w * TAU)) * -5 : 0;
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op); if (o.sq) c.scale(1 + o.sq, 1 - o.sq);
    if (o.shadow !== 0) { c.save(); c.globalAlpha *= .16; circ(c, 0, 2, [64, 10], INK, null); c.restore(); }
    if (o.legs !== 0) for (const k of [-1, 1]) { const st = o.sit ? k * 30 : w !== undefined ? sw * k * 15 : 0, up = w !== undefined ? Math.max(0, Math.cos(w * TAU) * k) * 9 : 0; line(c, [[k * 20, -44], [k * 21 + st, -10 - up]], INK, 28); line(c, [[k * 20, -44], [k * 21 + st, -12 - up]], '#6d5a4b', 19); c.beginPath(); c.roundRect(k * 21 + st - 19, -20 - up, 36, 21, 8); paint(c, '#54463b', INK, 5); }
    c.translate(0, bob);
    const G = GOLDEN(c, -260, -20);
    path(c, 'M0 -58C-24 -52 -64 -50 -92 -16C-66 0 -26 -8 0 -26C26 -8 66 0 92 -16C64 -50 24 -52 0 -58Z', G, INK, 6); path(c, 'M-66 -20L-42 -32M66 -20L42 -32', null, '#a8642c', 4.5);
    if (o.bean) for (const [x, y, r] of [[-30, -24, 15], [-8, -20, 17], [16, -21, 16], [36, -27, 12]]) circ(c, x, y, r, BEAN, INK, 4);
    path(c, 'M0 -28C-56 -32 -78 -90 -74 -158C-70 -218 -36 -256 0 -260C36 -256 70 -218 74 -158C78 -90 56 -32 0 -28Z', G, INK, 6.5); c.save(); c.globalAlpha *= .5; path(c, 'M-54 -198C-46 -226 -26 -242 -4 -245', null, '#fff0c4', 8); c.restore();
    for (const [x, y] of [[-32, -86], [0, -86], [32, -86], [-16, -62], [16, -62]]) at(c, x, y, 1.6, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, '#a8642c', 3));
    for (const k of [-1, 1]) { circ(c, k * 27, -222, 10, '#fffdf5', INK, 4.5); circ(c, k * 27 + 2, -220, 4.5, INK, null); }
    c.save(); c.beginPath(); c.ellipse(0, -154, 48, 46, 0, 0, TAU); c.clip(); c.fillStyle = '#7a4a2a'; c.fillRect(-60, -210, 120, 110); A.who(c, 'boss', { x: 0, y: 4, t, mood: o.mood || 'calm', look: o.look, shadow: 0, noLegs: 1, sweat: 0, tears: o.tears, brow: o.brow, mouth: o.mouth, eyes: o.eyes, beard: '#6b4a35', tilt: o.tilt }); c.restore();
    circ(c, 0, -154, [48, 46], null, INK, 6);
    const hl = o.handL || [-88, -66], hr = o.handR || [88, -66];
    for (const [sx, h, b, it] of [[-66, hl, 1, o.itemL], [66, hr, -1, o.itemR]]) { const p = A.arm(c, sx, -112, h[0], h[1], '#dd9340', b, 20); if (it) at(c, p[0], p[1], 1, 0, () => it(c)); circ(c, p[0], p[1], 12, '#f1c39a', INK, 5); }
    if (o.sweat) for (const [x, d] of [[-62, 0], [62, .5]]) { const q = (t * .9 + d) % 1; alpha(c, Math.sin(q * Math.PI), () => drop(c, x + (x < 0 ? -8 : 8) * q, -214 + q * 30, 1.2)); }
    if (o.pot) at(c, 0, -262, 1, 0, () => { path(c, 'M-62 0C-62 -44 -40 -56 0 -56C40 -56 62 -44 62 0Z', '#8b9b8e', INK, 6); rect(c, -72, -8, 144, 16, 7, '#a9b8a9', INK, 5.5); line(c, [[62, -10], [104, -16]], INK, 15); line(c, [[62, -10], [104, -16]], '#6d5a4b', 7); });
  });
}

// ---------- 눈금자 (95 g 부터 105 g) ----------
const R = { y: 690, x: g => 50 + 44 * (g - 95), h: 9, top: g => 690 - 9 * (g - 100) ** 2 };
function ruler(c, o = {}) {
  const y = R.y; rect(c, 16, y, 508, 52, 10, C.woodL, INK, 6); path(c, `M30 ${y + 43}L510 ${y + 43}`, null, '#c29a64', 3);
  for (let g = 95; g <= 105; g++) { const hi = g === 100; line(c, [[R.x(g), y + 3], [R.x(g), y + (g % 5 ? 11 : 15)]], hi ? C.red : INK, hi ? 5 : 3.5); text(c, String(g), R.x(g), y + 31, { s: g % 5 ? 19.5 : 25, w: 900, c: hi ? C.red : INK }); }
}
const FAT = g => 1 + (g - 100) * .058;
function flag(c, x, y, k = 1, label = '목표') { at(c, x, y, 1, 0, () => { c.scale(1, clamp(k)); line(c, [[0, 0], [0, -196]], INK, 10); line(c, [[0, 0], [0, -196]], C.woodL, 4); path(c, 'M-2 -196L-104 -196L-88 -170L-104 -144L-2 -144Z', C.red, INK, 5.5); text(c, label, -47, -169, { s: 30, w: 900, c: '#fff6e2' }); }); }
// 동전 네모판. 왼쪽 아래가 (x, y)
const square = (c, x, y, n, r, o = {}) => { for (let i = 0; i < n * n; i++) { const a = i % n, b = Math.floor(i / n), k = o.k === undefined ? 1 : clamp(o.k * (n * n + 3) - i, 0, 1); if (k > 0) A.coin(c, x + r + a * r * 2.08, y - r - b * r * 2.08 - (1 - ease(k)) * 60, r, { op: k * 2 }); } };

// ---------- 화면에 남는 표 ----------
function note(c, d, b) { at(c, 26, 34, 1, 0, () => { c.save(); c.globalAlpha *= .15; rect(c, 6, 8, 206, 158, 10, INK, null); c.restore(); rect(c, 0, 0, 206, 158, 10, '#fffaf0', INK, 5); for (let i = 0; i < 6; i++) { circ(c, 24 + i * 32, 0, 5, C.cream, INK, 3.5); } [['반죽', d], ['팥', b], ['무게', 0]].forEach(([s, k], i) => { const y = 38 + i * 43; text(c, s, 22, y, { s: 29, a: 'left' }); if (k > 0) alpha(c, k * 3, () => at(c, 146, y, lerp(1.5, 1, ease(k)), 0, () => { text(c, '같음', 0, 0, { s: 29, w: 900, c: C.sageD }); })); if (k <= 0) text(c, '?', 146, y, { s: 32, w: 900, c: C.red }); if (i < 2) line(c, [[16, y + 22], [190, y + 22]], '#e2d8c0', 3); }); }); }
function table(c, a, b, o = {}) { // a, b: 보이는 칸 수(소수면 나타나는 중)
  const row = (y, name, arr, k, col) => { if (k <= 0) return; alpha(c, k * 3, () => { rect(c, 14, y - 31, 512, 62, 14, '#fffaf0', INK, 5); rect(c, 14, y - 31, 112, 62, [14, 0, 0, 14], col, INK, 5); text(c, name, 70, y + 1, { s: 28, w: 900, c: '#fff8e8' }); }); arr.forEach((v, i) => { const q = clamp(k - i); if (q > 0) alpha(c, q * 3, () => text(c, String(v), 178 + i * (arr.length === 3 ? 116 : 90), y + 1, { s: 38 * lerp(1.35, 1, ease(q)), w: 900, c: INK })); }); if (k >= arr.length) text(c, 'g', 509, y + 4, { s: 24, w: 800, c: '#8a7a68' }); };
  row(o.y || 82, '할머니', [99, 100, 101], a, C.sageD); row((o.y || 82) + 74, '사장님', [95, 105, 96, 104], b, C.terra);
}
const tag = (c, x, y, s, o = {}) => at(c, x, y, o.s || 1, 0, () => { const w = o.w || 84, h = Math.max(38, (o.fs || 25) * 1.42); rect(c, -w / 2, -h / 2, w, h, 10, o.c || '#fffaf0', INK, 4.5); text(c, s, 0, 1.5, { s: o.fs || 25, w: 900, c: o.tc || INK }); });
const puff = (c, x, y, k, o = {}) => { if (k <= 0 || k >= 1) return; const n = o.n || 9; for (let i = 0; i < n; i++) { const a = -Math.PI * (i + .5) / n, r = A.out(k) * (o.r || 120); alpha(c, (1 - k) * 1.3, () => circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r * .55, (o.d || 20) * (1 - k * .5) * (.7 + rnd(i) * .6), o.c || '#f7f6ee', o.line === 0 ? null : INK, 4)); } };
const mouse = (c, x, y, s, t) => at(c, x, y - Math.abs(Math.sin(t * 22)) * 3, s, 0, () => { path(c, 'M-26 -6C-44 -2 -48 -16 -62 -8', null, INK, 5); path(c, 'M-28 0C-28 -24 -4 -30 14 -20C24 -16 34 -8 34 -2C30 2 20 2 -28 0Z', '#b7ab9b', INK, 5); circ(c, 4, -24, 9, '#d8c4b4', INK, 4.5); circ(c, 20, -11, 3, INK, null); circ(c, 35, -4, 3.5, '#c9764f', INK, 2.5); });
// 자른 붕어빵(옆모습). cut 0~1 만큼 꼬리가 떨어진다. full: 꼬리까지 팥
function cutFish(c, o) {
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    c.save(); c.beginPath(); c.rect(-140, -90, 200, 180); c.clip(); A.fish(c, { x: 0, y: 0, face: o.face || 'smile', fat: o.fat || 1, look: o.look, stamp: o.stamp }); c.restore();
    if (o.cut > 0) { circ(c, 60, 1, [9, 19 * (o.fat || 1)], o.full ? BEAN : '#f6e3b4', INK, 5); if (o.full) for (const [x, y] of [[58, -8], [63, 2], [58, 10]]) circ(c, x, y, 3.4, BEAND, null); else circ(c, 62, 2, [4.5, 11], '#cfa96c', null); }
  });
}
function tailPiece(c, o) { at(c, o.x, o.y, o.s || 1, o.rot || 0, () => { c.save(); c.beginPath(); c.rect(0, -90, 120, 180); c.clip(); A.fish(c, { x: -60, y: 0, fat: o.fat || 1 }); c.restore(); circ(c, 0, 1, [9, 19 * (o.fat || 1)], o.full ? BEAN : '#f6e3b4', INK, 5); if (o.full) for (const [x, y] of [[-2, -8], [3, 2], [-2, 10]]) circ(c, x, y, 3.4, BEAND, null); else circ(c, 1, 2, [5, 12], '#cfa96c', null); }); }
const ladle = (c, full = 1) => { line(c, [[0, 0], [-6, -64]], INK, 13); line(c, [[0, 0], [-6, -64]], C.woodL, 6); path(c, 'M-34 -74L22 -74C22 -52 10 -44 -6 -44C-22 -44 -34 -52 -34 -74Z', '#a9b8a9', INK, 5); if (full) for (const x of [-22, -7, 9]) circ(c, x, -78, 10, BEAN, INK, 4); };
const stampTool = c => { rect(c, -26, 4, 52, 20, 5, C.red, INK, 5); rect(c, -9, -34, 18, 40, 6, C.woodL, INK, 5); circ(c, 0, -38, 13, C.woodL, INK, 5); };
const pot = (c, x, y, s, k = 1, lab = '팥', col = BEAN) => at(c, x, y, s, 0, () => { c.save(); c.globalAlpha *= .15; circ(c, 0, 3, [66, 9], INK, null); c.restore(); circ(c, 0, -86, [58, 15], '#5d5046', INK, 5.5); if (k > .05) { circ(c, 0, -84 + (1 - k) * 8, [52 * (.6 + k * .4), 11], col, null); if (col === BEAN) for (let i = 0; i < 9; i++) circ(c, -40 + i * 10, -88 + (i % 3) * 4 + (1 - k) * 8, 6, i % 2 ? BEAND : BEAN, null); } path(c, 'M-58 -86C-58 -72 58 -72 58 -86L52 -8C48 6 -48 6 -52 -8Z', '#8b9b8e', INK, 6); path(c, 'M-42 -60L-38 -16', null, '#ffffff55', 7); rect(c, -32, -56, 64, 36, 7, '#fffaf0', INK, 4); text(c, lab, 0, -37, { s: 25, w: 900 }); });
const plate = (c, x, y, w, s, fs = 26) => { rect(c, x - w / 2, y - 23, w, 46, 8, '#fffaf0', INK, 5); text(c, s, x, y + 1.5, { s: fs, w: 900 }); };
Object.assign(A, { snowman, bung, suit, R, ruler, FAT, flag, square, note, table, tag, puff, mouse, cutFish, tailPiece, ladle, stampTool, pot, plate, carrot, stache, drop, BEAN, BEAND });
})();
/* 모든 편이 함께 쓰는 무대와 연기 도구. 무대는 540 x 960, 자막 자리는 y 800~915 */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag } = A;

// ---------- 때와 움직임 ----------
const hop = (t, a, d = .36, h = 60) => { const k = clamp((t - a) / d); return [k, Math.sin(k * Math.PI) * h]; };                        // [진행 0~1, 지금 높이]
const nums = (u, i, n, a, b) => Array.from({ length: n }, (_, j) => u.q(i, a + (b - a) * j / n));                                       // 줄 i 안에 고르게 n 번
const squash = (d, a = .2) => d > 0 ? a * Math.exp(-d * 8) * Math.cos(d * 24) : 0;                                                     // 내려앉은 뒤 출렁임. sq 에 넣는다
const pulse = (t, a, d = .5) => { const k = (t - a) / d; return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };                         // 한 번 커졌다 돌아오기 0→1→0
const shake = (t, a, d = .4, s = 9) => { const k = (t - a) / d; return k > 0 && k < 1 ? Math.sin(k * 34) * s * (1 - k) : 0; };            // 쿵 할 때 화면 흔들기(글자는 이 밖에서 그린다)
const cam = (c, s, fx, fy, f, X = 270, Y = 480) => { c.save(); c.translate(X, Y); c.scale(s, s); c.translate(-fx, -fy); f(); c.restore(); }; // (fx, fy) 를 화면 (X, Y) 에 놓고 s 배
const slide = (c, k, a, b) => { if (k <= 0) return a(); if (k >= 1) return b(); const e = ease(k); c.save(); c.translate(-540 * e, 0); a(); c.restore(); c.save(); c.translate(540 * (1 - e), 0); c.beginPath(); c.rect(0, 0, 540, 960); c.clip(); b(); c.restore(); }; // 한 장면 안에서 그림 바꾸기
const fall = (t, a, y0, y1, d = .34) => lerp(y0, y1, inn((t - a) / d));                                                                // 떨어지는 y

// ---------- 무대 ----------
const night = (c, t, gy = 640, day = 0) => A.alley(c, { t, cam: 0, ground: gy, day });
const wall = (c, a = '#f3dfb4', b = '#dcb676') => { A.plain(c, a, b); for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? 'rgba(214,170,100,.28)' : 'rgba(255,240,205,.28)'; c.fillRect(i * 80 - 10, 0, 80, 960); } for (const x of [120, 420]) { line(c, [[x, 0], [x, 24]], INK, 5); circ(c, x, 34, 11, '#fff6d4', INK, 4.5); glow(c, x, 36, 120, '#fff3c4', .8); } };   // 가게 안 벽
const counter = (c, y = 690) => { rect(c, -20, y, 580, 26, 4, C.woodL, INK, 6); rect(c, -20, y + 26, 580, 960 - y, 0, C.wood, INK, 6); line(c, [[0, y + 110], [540, y + 110]], C.woodD, 5); };
const paper = c => { c.fillStyle = '#f7f1e0'; c.fillRect(0, 0, 540, 960); c.strokeStyle = '#dde3d1'; c.lineWidth = 2; for (let x = 6; x < 540; x += 44) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 960); c.stroke(); } for (let y = 30; y < 960; y += 44) { c.beginPath(); c.moveTo(0, y); c.lineTo(540, y); c.stroke(); } };
const mind = (c, t, a = '#cfdccb', b = '#8fa693') => { A.plain(c, a, b); A.rays(c, 270, 480, t, '#ffffff', .16); };                    // 생각하는 장면의 바탕
const title = (c, a, b, y = 82) => { text(c, a, 270, y, { s: 52, w: 900, c: '#fffaf0', line: INK, lw: 15 }); if (b) text(c, b, 270, y + 66, { s: 58, w: 900, c: C.goldL, line: INK, lw: 16 }); };

// ---------- 손과 소품 ----------
const sleeve = (c, x0, y0, mx, my, x1, y1, w = 34, col = '#e9dcc0') => { for (const [cl, ww] of [[INK, w + 12], [col, w]]) { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); paint(c, null, cl, ww); } }; // 크게 잡은 팔
const hand = (c, x, y, r = 21) => circ(c, x, y, r, '#f1c39a', INK, 5.5);
const note = (c, x, y, s, k = 1, o = {}) => { if (k > 0) tag(c, x, y, s, { s: back(k), fs: 32, w: 40 + [...s].reduce((n, q) => n + (/[ -~]/.test(q) ? .56 : .95), 0) * (o.fs || 32), c: C.red, tc: '#fff6e2', ...o }); };   // 글자 폭에 맞는 붉은 이름표
const wings = (c, x, y, r, t) => { for (const k of [-1, 1]) at(c, x + k * r * .8, y - r * .2, [k, 1], Math.sin(t * 16) * .45 * k, () => path(c, 'M0 4C8 -22 30 -26 40 -16C38 -8 34 -6 34 -6C34 2 26 4 26 4C22 12 8 12 0 4Z', '#fffdf5', INK, 4)); A.coin(c, x, y, r); };    // 날아가는 돈
const tears = (c, x, y, t, k = 1, s = 1) => { if (k <= 0) return; for (const q of [-1, 1]) { const X = x + q * 17 * s; for (const [col, w] of [[INK, 17 * s], ['#e4f0ea', 9 * s]]) { c.beginPath(); for (let i = 0; i <= 14; i++) { const p = i / 14 * k; c.lineTo(X + q * p * 58 * s, y + (-84 * p + 128 * p * p) * s + Math.sin(p * 9 - t * 14) * 2); } paint(c, null, col, w); } if (k >= 1) for (let i = 0; i < 3; i++) { const p = (t * 1.6 + i / 3) % 1; alpha(c, 1 - p, () => circ(c, X + q * (58 + p * 26 + i * 4) * s, y + (44 + p * p * 34 - p * 14) * s, 6 * s, '#e4f0ea', INK, 4)); } } };   // 만화 눈물 줄기
const impact = (c, x, y, k, r = 150, n = 14, col = '#fff6e2') => { if (k <= 0 || k >= 1) return; alpha(c, 1 - k, () => { for (let i = 0; i < n; i++) { const a = TAU * i / n + .1, p = r * (.45 + out(k) * .75), q = p + r * .28 * (1 - k); line(c, [[x + Math.cos(a) * p, y + Math.sin(a) * p], [x + Math.cos(a) * q, y + Math.sin(a) * q]], col, 9 * (1 - k) + 2); } }); };                  // 쿵, 번쩍
const dust = A.puff;
const bigNum = (c, s, x, y, k = 1, o = {}) => { if (k > 0) at(c, x, y, back(k), 0, () => text(c, s, 0, 0, { s: 96, w: 900, c: C.goldL, line: INK, lw: 20, ...o })); };   // 크게 튀어나오는 글자
const board = (c, x, y, w, h, o = {}) => { rect(c, x - w / 2, y - h / 2, w, h, 12, o.c || '#4f6b59', INK, 6); rect(c, x - w / 2 + 9, y - h / 2 + 9, w - 18, h - 18, 7, null, 'rgba(255,250,235,.25)', 3); };        // 칠판
const clock = (c, x, y, r, m, o = {}) => { circ(c, x, y, r, '#fffaf0', INK, r * .1); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(c, [[x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78], [x + Math.sin(a) * r * .88, y - Math.cos(a) * r * .88]], INK, i % 3 ? r * .035 : r * .07); } if (o.zone) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .74, o.zone[0] * TAU - Math.PI / 2, o.zone[1] * TAU - Math.PI / 2); c.closePath(); c.fillStyle = 'rgba(127,160,135,.5)'; c.fill(); } const a = m * TAU; line(c, [[x, y], [x + Math.sin(a) * r * .66, y - Math.cos(a) * r * .66]], C.red, r * .08); circ(c, x, y, r * .08, INK, null); };   // 시계. m 은 한 바퀴를 1로 본 바늘 자리
const phone = (c, x, y, s, f) => at(c, x, y, s, 0, () => { rect(c, -70, -124, 140, 248, 22, '#54463b', INK, 6); rect(c, -58, -104, 116, 204, 8, '#fffaf0', INK, 3); c.save(); c.beginPath(); c.rect(-58, -104, 116, 204); c.clip(); f && f(c); c.restore(); });
const till = (c, x, y, s, val, o = {}) => at(c, x, y, s, 0, () => { c.save(); c.globalAlpha *= .15; circ(c, 0, 3, [92, 10], INK, null); c.restore(); rect(c, -84, -62, 168, 62, 9, o.c || C.sage, INK, 6); rect(c, -70, -38 + (o.open || 0) * 6, 140, 30, 5, mix(o.c || C.sage, INK, .18), INK, 4.5); circ(c, 0, -23 + (o.open || 0) * 6, 5, C.gold, INK, 3); path(c, 'M-66 -62L-54 -116L54 -116L66 -62Z', mix(o.c || C.sage, '#ffffff', .15), INK, 6); rect(c, -48, -110, 96, 36, 6, '#33443a', INK, 4); text(c, String(val), 0, -91, { s: o.fs || 27, w: 900, c: C.goldL }); });      // 돈통(숫자판)
const jar = (c, x, y, s, n, o = {}) => at(c, x, y, s, 0, () => { c.save(); c.globalAlpha *= .15; circ(c, 0, 3, [60, 8], INK, null); c.restore(); path(c, 'M-50 -118C-58 -104 -58 -16 -48 -4C-30 4 30 4 48 -4C58 -16 58 -104 50 -118Z', 'rgba(250,250,240,.75)', INK, 5.5); c.save(); c.beginPath(); c.rect(-51, -116, 102, 116); c.clip(); for (let i = 0; i < n; i++) A.coin(c, -34 + (i % 5) * 17 + (Math.floor(i / 5) % 2) * 6, -12 - Math.floor(i / 5) * 12, 12); c.restore(); rect(c, -54, -128, 108, 14, 6, C.woodL, INK, 5); if (o.lab) { rect(c, -36, -78, 72, 34, 6, '#fffaf0', INK, 4); text(c, o.lab, 0, -60, { s: 23, w: 900 }); } });   // 동전 병
const sign = (c, x, y, s, o = {}) => at(c, x, y, o.s || 1, o.rot || 0, () => { const w = o.w || 200, fs = o.fs || 34; line(c, [[0, 0], [0, o.pole ?? 120]], INK, 13); line(c, [[0, 0], [0, o.pole ?? 120]], C.woodL, 6); rect(c, -w / 2, -32, w, 64, 9, o.c || C.woodL, INK, 6); text(c, s, 0, 2, { s: fs, w: 900, c: o.tc || INK }); });    // 팻말
const bars = (c, x, y, vals, o = {}) => { const w = o.w || 44, g = o.gap || 14, h = o.h || 200, m = o.max || Math.max(...vals); vals.forEach((v, i) => { const X = x + i * (w + g), k = clamp((o.k ?? 1) * vals.length - i); rect(c, X, y - v / m * h * ease(k), w, v / m * h * ease(k) + 1, [7, 7, 0, 0], (o.cs || [])[i] || o.c || C.sage, INK, 5); if (o.labs) text(c, String(o.labs[i]), X + w / 2, y + 22, { s: o.fs || 24, w: 900 }); }); line(c, [[x - 12, y], [x + vals.length * (w + g) - g + 12, y]], INK, 6); };
const dots = (c, xs, y, X, r = 11, o = {}) => { const seen = {}; xs.forEach((v, i) => { const q = Math.round(v * (o.per || 1)), n = seen[q] = (seen[q] || 0) + 1, k = o.k === undefined ? 1 : clamp(o.k * xs.length - i); if (k > 0) circ(c, X(v), y - r * 1.05 - (n - 1) * r * 2.05 - (1 - ease(k)) * 90, r, o.c || C.gold, INK, r * .3); }); };   // 점을 쌓아 흩어짐 보여 주기

// ---------- 가게와 손님 ----------
const FOLK = ['man', 'aunt', 'student', 'lady', 'kid'];
const shop = (c, x, y, s, t, o = {}) => A.stall(c, { x, y, s, t, c: o.c || C.terra, signFace: o.face || 'smile', inside: cc => { who(cc, o.who || 'boss', { x: 0, y: -12, t, mood: 'smile', ...o.act }); o.more?.(cc); } });         // 가게 하나. act 는 안에 선 사람의 연기
const stand = (c, n, x, i, t, o = {}) => who(c, n, { x, y: 742 + (i % 2) * 5, s: (n === 'girl' ? 1.05 : n === 'kid' ? 1 : .84), t, look: [-1, 0], mood: i % 2 ? 'smile' : 'calm', seed: i, handL: [-30, -70], handR: [30, -70], ...o });         // 줄 선 손님
const walkTo = (t, a, x0, x1, v = 280) => { const d = Math.abs(x1 - x0) / v, k = clamp((t - a) / d); return { x: lerp(x0, x1, k), walk: k > 0 && k < 1 ? k * d * v / 74 : undefined, k }; };                                  // {x, walk} 를 그대로 who 에 넣는다

// ---------- 붕어빵 만들기 ----------
const RAW = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z';
const raw = (c, x, y, s, f, a = 1) => { bung(c, { x, y, s, shadow: 0, face: 'sleep' }); alpha(c, a, () => at(c, x, y, s, 0, () => { path(c, RAW, '#f3e3b8', INK, 5.5); if (f > 0) { circ(c, 0, -62, [20 * f, 42 * f], A.BEAN, INK, 4); if (f > .6) for (const [p, q] of [[-7, -78], [7, -68], [-6, -54], [6, -42]]) circ(c, p * f, -62 + (q + 62) * f, 4.5, A.BEAND, null); } })); };   // 반죽 붕어빵, f 는 팥의 양
// 굽는 틀. open 0~1, tone 은 익은 정도(-1 날것 ~ 0 알맞음 ~ 1 탐)
const mold = (c, x, y, s, o = {}) => at(c, x, y, s, 0, () => { const t = o.t || 0; c.save(); c.globalAlpha *= .15; circ(c, 0, 8, [150, 14], INK, null); c.restore(); if (o.fire) for (let i = 0; i < 7; i++) { const h = (16 + 10 * Math.sin(t * 13 + i * 2)) * o.fire; path(c, `M${-96 + i * 32 - 11} 8Q${-96 + i * 32} ${-h * 1.6} ${-96 + i * 32 + 11} 8Z`, '#e58a45', INK, 3.5); } rect(c, -140, -44, 280, 40, 10, '#5d5046', INK, 6); rect(c, 136, -34, 66, 16, 8, C.woodD, INK, 5); for (const k of [-1, 0, 1]) { rect(c, k * 86 - 39, -62, 78, 22, 9, '#3f362f', INK, 4); const f = o.fish?.[k + 1]; if (f && (o.open ?? 1) > .3) A.fish(c, { x: k * 86, y: -66, s: .46, face: f.face || 'smile', tone: clamp(f.tone || 0) }); } const a = (o.open ?? 1); at(c, -138, -46, 1, -a * 1.9, () => { rect(c, 0, -30, 278, 30, 10, '#6d5a4b', INK, 6); rect(c, 272, -24, 62, 15, 7, C.woodD, INK, 5); }); });
// 익은 정도를 색으로: -1 날것, 0 알맞음, 1 탐. bung 위에 겹쳐 그린다
const baked = (c, o) => { const k = o.done || 0; bung(c, o); if (!k) return; at(c, o.x, o.y, o.s || 1, o.rot || 0, () => { if (o.sq) c.scale(1 + o.sq, 1 - o.sq); c.save(); c.scale(o.fat || 1, 1); c.globalAlpha *= Math.min(.72, Math.abs(k) * .72); path(c, RAW, k > 0 ? '#3a241a' : '#f8efcf', null, 0); c.restore(); }); if (k > .5) A.steam(c, o.x, o.y - 120 * (o.s || 1), o.t || 0, { c: '#6d6258', a: .6 * k, n: 3 }); };

Object.assign(A, { hop, nums, squash, pulse, shake, cam, slide, fall, night, wall, counter, paper, mind, title, sleeve, hand, note, wings, tears, impact, dust, bigNum, board, clock, phone, till, jar, sign, bars, dots, FOLK, shop, stand, walkTo, RAW, raw, mold, baked });
})();
/* 편마다 가게에 남는 물건(1~12편)과 그것을 늘어놓는 나무 선반. 배경에 놓는 그림이라 색을 조금 가라앉혔다. 글자는 없다.
   A.keepOne(c, 편, x, y, s)              물건 하나. (x, y)는 바닥 가운데, s 1이면 높이 60 안팎, 폭 50 안팎
   A.keep(c, x, y, s, upto, { w })        선반. (x, y)는 왼쪽 위, 폭 w(기본 300)에 높이 170. 1편부터 upto 편까지. 0이면 빈 선반 */
(() => {
const A = window.Art, { C, mix, at, alpha, paint, circ, rect, line, path } = A;
const K = mix(A.INK, '#b98a5a', .16), so = (h, k = .2) => mix(h, '#c9b592', k);                 // 가라앉힌 선과 색
const WOOD = so('#c39a68'), WOODL = so('#dcb983'), WOODD = so('#8f6845'), PAPER = '#f3ead3', RED = so(C.red, .17), GREEN = so('#6f9278', .12), SAGE = so('#8aa08f'), TIN = so('#a3aea4'), GOLD = so(C.gold, .2);
const shade = (c, w) => alpha(c, .15, () => circ(c, 0, 0, [w, 3.5], A.INK, null));               // 바닥 그림자
const rod = (c, p, col, w, q) => { line(c, p, K, w + q * 2); line(c, p, col, w); };               // 테두리 있는 막대

// 물건마다 (c, q). q 는 선 굵기
const KEEP = {
  // 1 굽는 시계: 한가운데에 빨간 금, 바늘이 금에 멈춤
  1: (c, q) => {
    shade(c, 24); for (const k of [-1, 1]) rod(c, [[k * 13, -9], [k * 18, -2.5]], WOODD, 4, q * .8);
    for (const k of [-1, 1]) at(c, k * 17, -53, 1, k * .62, () => path(c, 'M-10 1C-10 -13 10 -13 10 1Z', so('#e2b04e'), K, q));   // 자명종처럼 종 두 개(온도계로 보이지 않게)
    circ(c, 0, -31, 27, SAGE, K, q); circ(c, 0, -31, 21, PAPER, K, q * .7);
    c.beginPath(); c.arc(0, -31, 15.5, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05); c.strokeStyle = so('#9cc79b'); c.lineWidth = 7; c.lineCap = 'butt'; c.stroke();
    rod(c, [[0, -55], [0, -44]], RED, 4.4, q * .7); line(c, [[0, -30], [0, -41]], K, q * 1.2); circ(c, 0, -31, 3.4, GOLD, K, q * .6);
  },
  // 2 모래시계
  2: (c, q) => {
    shade(c, 21); for (const k of [-1, 1]) rod(c, [[k * 16, -52], [k * 16, -8]], WOODL, 2.6, q * .7);
    path(c, 'M-12 -52C-12 -38 -3 -37 -3 -30C-3 -23 -12 -22 -12 -8L12 -8C12 -22 3 -23 3 -30C3 -37 12 -38 12 -52Z', '#eef0e2', K, q * .9);
    path(c, 'M-10 -9C-9 -17 -4 -19 0 -20C4 -19 9 -17 10 -9Z', GOLD, null, 0); path(c, 'M-7 -42L7 -42C5 -38 2 -36 0 -32C-2 -36 -5 -38 -7 -42Z', GOLD, null, 0);
    for (const y of [-60, -8]) rect(c, -21, y, 42, 8, 3, WOOD, K, q);
  },
  // 3 돌다리 모형: 나무 쟁반에 만든 개울, 같은 사이로 놓인 돌 둘
  3: (c, q) => {
    shade(c, 29); rect(c, -29, -13, 58, 12, 4, WOOD, K, q); rect(c, -29, -34, 58, 25, 5, so('#a5c3bf'), K, q);
    for (const [x, y] of [[-14, -30], [0, -13.5], [12, -30], [0, -21]]) line(c, [[x - 2.5, y], [x + 2.5, y]], '#dfe9e0', q * .6);
    for (const k of [-1, 1]) path(c, k < 0 ? 'M-29 -32C-27 -37 -23 -37 -22 -33C-20 -27 -22 -20 -21 -13L-22 -10L-29 -10Z' : 'M29 -32C27 -37 23 -37 22 -33C20 -27 22 -20 21 -13L22 -10L29 -10Z', so('#9db083'), K, q * .8);
    rod(c, [[-24.5, -36], [-24.5, -31]], WOODD, 1.6, q * .5); path(c, 'M-24.5 -58L-17 -44L-20.5 -44L-15.5 -34L-33.5 -34L-28.5 -44L-32 -44Z', GREEN, K, q * .8);
    for (const x of [-8.7, 8.7]) { rect(c, x - 4.6, -24, 9.2, 9, [4, 4, 3, 3], so('#96978e'), K, q * .8); circ(c, x, -23.4, [4.6, 2.8], so('#d4d2c5'), K, q * .7); }
  },
  // 4 큰 달력: 첫 줄만 그림이 있고 나머지는 빈칸
  4: (c, q) => {
    shade(c, 23); path(c, 'M15 -40L25 -1L15 -1Z', WOODD, K, q * .8);
    path(c, 'M-21 -56L21 -56L21 -4C14 0 8 -4 0 -2C-8 0 -14 -4 -21 -2Z', PAPER, K, q); rect(c, -21, -58, 42, 11, [3, 3, 0, 0], RED, K, q);
    for (const x of [-10, 10]) line(c, [[x, -62], [x, -54]], K, q);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { rect(c, -18 + i * 9.3, -43 + j * 9.6, 7.8, 7.6, 1, '#fffaf0', so('#a89272'), q * .45); if (!j) circ(c, -14.1 + i * 9.3, -39.2, 2.5, i % 2 ? GOLD : so('#e08a45'), null); }
  },
  // 5 소리 키우는 구리 나팔: 줄을 빼고 입에 말린 고추를 담았다
  5: (c, q) => at(c, -2.5, 0, .92, 0, () => {
    shade(c, 25); path(c, 'M-9 -1L-4 -13L10 -13L14 -1Z', WOODD, K, q);
    path(c, 'M-25 -13C-13 -11 -5 -19 -5 -46L28 -23C10 -16 -4 -5 -22 -5C-28 -5 -30 -12 -25 -13Z', so('#cf8a55'), K, q); path(c, 'M-21 -9C-9 -10 0 -17 2 -33', null, so('#eebd8c'), q * .9);
    at(c, 11.5, -34.5, 1, .61, () => {
      circ(c, 0, 0, [20.5, 9], so('#e0a56e'), K, q); circ(c, 0, 0, [15, 5.4], so('#8f5a3a'), null);
      for (const [x, r] of [[-9, -.5], [8, .42], [-4, -.18], [3, .12]]) at(c, x, 2, 1, r, () => { path(c, 'M0 0C-3 -5 -5 -11 -4 -16C-3 -19 3 -19 4 -16C5 -11 3 -5 0 0Z', so('#bb4a35'), K, q * .75); path(c, 'M-3.6 -16.5C-2 -20 2 -20 3.6 -16.5C1.5 -15 -1.5 -15 -3.6 -16.5ZM0 -19L1.5 -22', GREEN, K, q * .7); });
    });
    circ(c, -10, -12.5, 4.6, PAPER, K, q * .8); line(c, [[-10, -12.5], [-8, -15]], K, q * .6);
  }),
  // 6 압정으로 붙인 봉투
  6: (c, q) => {
    shade(c, 24); rect(c, -24, -59, 48, 58, 4, WOOD, K, q); line(c, [[-24, -30], [24, -30]], WOODD, q * .5);
    at(c, 0, -29, 1, -.09, () => { rect(c, -13, -20, 26, 14, 2, '#fffaf0', K, q * .8); rect(c, -18, -14, 36, 27, 3, PAPER, K, q); line(c, [[-17, -13], [0, 2], [17, -13]], K, q * .8); });
    circ(c, 0, -49, 4, RED, K, q * .8);
  },
  // 7 장화 한 켤레: 눈이 조금 남아 있다
  7: (c, q) => {
    shade(c, 28);
    for (const x of [-26, 0]) at(c, x, 0, 1, 0, () => { path(c, 'M2 -48L17 -48L17 -21C24 -19 27 -14 26 -3L2 -3Z', so('#8c5d47'), K, q); rect(c, 0, -51, 19, 9, 3, so('#d9b27f'), K, q * .9); line(c, [[2, -5], [26, -5]], so('#5d4336'), q * 1.3); path(c, 'M12 -19C14 -23 21 -20 25 -13C22 -12 20 -15 18 -14C16 -13 14 -16 12 -19Z', '#f1f2e8', null, 0); });
  },
  // 8 헌 주전자: 웃는 입처럼 휜 자국, 눈금 셋, 넓힌 주둥이
  8: (c, q) => {
    shade(c, 24); for (const [col, w] of [[K, q * 2.3], [WOODL, q * .8]]) path(c, 'M-20 -31C-22 -62 14 -62 12 -31', null, col, w);
    path(c, 'M11 -27C19 -26 17 -38 19 -44L32 -41C28 -32 28 -12 11 -9Z', TIN, K, q); at(c, 25.5, -42.5, 1, .22, () => circ(c, 0, 0, [6.6, 2.8], so('#5f6b62'), K, q * .8));
    path(c, 'M-15 -35C-27 -26 -27 -6 -18 -2L10 -2C19 -6 19 -26 7 -35Z', TIN, K, q); path(c, 'M-16 -35C-13 -41 5 -41 8 -35Z', so('#8b9b8e'), K, q); circ(c, -4, -42, 3, WOODD, K, q * .8);
    for (const x of [-13, -4, 5]) circ(c, x, -24, 2.8, GOLD, K, q * .6); path(c, 'M-13 -13Q-4 -6 6 -14', null, so('#5f6b62'), q * .9);
  },
  // 9 눈삽 두 자루: 빨강과 초록
  9: (c, q) => {
    shade(c, 24);
    for (const k of [-1, 1]) at(c, k * 12, 0, 1, k * .05, () => { const col = k < 0 ? RED : GREEN; rod(c, [[0, -50], [0, -18]], col, 3.6, q * .8); rect(c, -7, -62, 14, 10, 4, null, K, q * 2.4); rect(c, -7, -62, 14, 10, 4, null, col, q * .9); path(c, 'M-10 -23L10 -23L9 -4C5 -1 -5 -1 -9 -4Z', TIN, K, q); path(c, 'M-8 -6C-4 -10 4 -10 8 -6C5 -2 -5 -2 -8 -6Z', '#f1f2e8', null, 0); });
  },
  // 10 새 간판 밑그림: 색 없는 연필 붕어빵
  10: (c, q) => {
    shade(c, 27); line(c, [[-17, -44], [0, -58], [17, -44]], K, q * .8); rect(c, -28, -45, 56, 42, 4, WOODL, K, q); rect(c, -24, -41, 48, 34, 2, so('#f0ddb4', .1), null);
    const g = '#8d8577'; at(c, -2, -24, .2, 0, () => { path(c, A.FISH, null, g, 9); path(c, 'M-40 -40C-26 -16 -26 16 -40 40', null, g, 7); circ(c, -60, -8, 7, g, null); path(c, 'M-10 -18C4 -14 4 14 -10 18M20 -14C32 -10 32 10 20 14', null, g, 7); });
    at(c, 10, -3, 1, -.05, () => { rect(c, -13, -4, 22, 4.4, 1, GOLD, K, q * .6); path(c, 'M9 -4L15 -1.8L9 .4Z', PAPER, K, q * .6); });
  },
  // 11 짧게 부러뜨린 꼬치와 세어 본 다섯 날
  11: (c, q) => {
    shade(c, 24); rect(c, -24, -56, 48, 54, 3, PAPER, K, q); line(c, [[-20, -8], [20, -8]], so('#8f7a62'), q * .8);
    const N = [22, 15, 13, 11, 4], X = i => -16 + i * 8;
    N.forEach((n, i) => rect(c, X(i) - 2.4, -8 - n * 1.6, 4.8, n * 1.6, 0, so('#e6cc98'), null)); path(c, 'M-20 -47L-17.4 -45.6L-18.4 -44.4L18.4 -15.4L20 -13.2L16.4 -13.4L-20.4 -42.6L-21.4 -45Z', WOODL, K, q * .7);
    N.forEach((n, i) => circ(c, X(i), -9 - n * 1.6, 3, so('#dd9343'), K, q * .5));
  },
  // 12 장갑 세 켤레: 갈색, 세이지, 빨강
  12: (c, q) => {
    shade(c, 27); for (const x of [-26, 26]) rod(c, [[x, -52], [x, -3]], WOODD, 3, q * .7); rod(c, [[-27, -52], [27, -52]], WOOD, 4, q * .8);
    [so('#96694a'), GREEN, RED].forEach((col, i) => { for (const k of [1, 0]) at(c, -19 + i * 14.8 + (k ? 3.2 : -.5), -46 + k * 2, .92, k ? -.12 : .06, () => { path(c, 'M-5 4L5 4L5 14C10 10 11 17 6 20C6 30 -6 30 -6 20Z', k ? mix(col, A.INK, .18) : col, K, q * .8); rect(c, -6, -1, 12, 7, 2, PAPER, K, q * .8); }); });
  },
};
const thick = s => 2.8 / Math.sqrt(Math.max(1, s));                                                // 작으면 배율대로 가늘게, 크게 그리면 둔해지지 않게

function keepOne(c, no, x, y, s = 1) { const f = KEEP[no]; if (f) at(c, x, y, s, 0, () => f(c, thick(s))); }

function keep(c, x, y, s = 1, upto = 12, { w = 300 } = {}) {
  at(c, x, y, s, 0, () => {
    const q = thick(s), n = 6, g = w / n, k = Math.min(1, g / 58);
    for (const j of [0, 1]) {
      const Y = 68 + j * 82;
      for (const X of [w * .12, w * .88]) at(c, X, Y + 8, 1, 0, () => path(c, 'M-4 0L4 0L4 6C4 11 -4 11 -4 6Z', WOODD, K, q * .9));
      alpha(c, .12, () => rect(c, 6, Y + 9, w - 12, 5, 2, A.INK, null)); rect(c, 0, Y, w, 9, 3, WOOD, K, q); line(c, [[6, Y + 3], [w - 6, Y + 3]], WOODL, 1.6);
      for (let i = 0; i < n; i++) { const no = j * n + i + 1; if (no <= upto) at(c, g * (i + .5), Y, k, 0, () => KEEP[no](c, thick(s * k))); }
    }
  });
}

Object.assign(A, { keepOne, keep });
})();
/* 이야기 애니메이션 재생기. 대본(줄)과 장면, 목소리 길이만 있으면 장면 길이, 자막, 말풍선, 입 모양의 때를 스스로 맞춘다. */
(() => {
const A = window.Art, W = 540, H = 960, { C, INK, clamp, lerp, ease, inn, back, text, paint } = A;
const FONT = '"Gothic A1","Noto Sans KR",sans-serif';
const plain = s => s.replace(/[*|/]/g, ' ').replace(/\s+/g, ' ').trim();
const syl = s => [...plain(s)].reduce((n, ch) => n + (/[가-힣0-9]/.test(ch) ? 1 : /[,.?!…]/.test(ch) ? 1.6 : .15), 0);
const line = v => typeof v === 'string' ? { t: v, w: 'n' } : { w: 'n', ...v };
// 시간표 만들기: 줄마다 길이를 정하고 장면을 이어 붙인다
function plan(story, vo = {}) {
  let T = 0; const shots = [], caps = [], bubs = [], cues = [];
  for (const [n, sh] of story.shots.entries()) {
    const ids = sh.lines || [], L = [], ix = {}; let t = sh.pre ?? .12;
    for (const [i, id] of ids.entries()) { const l = line(story.lines[id]), d = vo[id]?.d ?? syl(l.t) * .15 + .2; t += l.wait ?? (i ? sh.gap ?? .3 : 0); L.push([t, t + d]); ix[id] = i; t += d; }
    const d = Math.max(sh.min || 0, t + (sh.post ?? .35)), I = i => typeof i === 'string' ? ix[i] : i;
    const s = { i: n, id: sh.id, at: T, d, L, sh, a: i => L[I(i)][0], b: i => L[I(i)][1], q: (i, f) => lerp(L[I(i)][0], L[I(i)][1], f),
      // m('l3', 0): 읽을 글에 ^ 로 표시한 첫 낱말이 나오는 때
      m: (id, k = 0) => { const l = line(story.lines[id]), a = L[ix[id]], v = vo[id]?.k?.[k]; if (v !== undefined) return a[0] + v; const p = (l.say || l.t).split('^'); return lerp(a[0], a[1], syl(p.slice(0, k + 1).join('')) / syl(p.join(''))); },
      // talk('boss'): 지금 그 사람이 말하는 크기 0~1
      talk: (who, t) => { for (const id of ids) { const l = line(story.lines[id]), [a, b] = L[ix[id]]; if (l.w === who && t >= a && t < b) { const e = vo[id]?.e, i = (t - a) / .05; if (!e) return .35 + .35 * Math.abs(Math.sin(t * 15)); const f = j => (e.charCodeAt(clamp(j, 0, e.length - 1)) - 48) / 9; return lerp(f(Math.floor(i)), f(Math.floor(i) + 1), i % 1); } } return 0; } };
    ids.forEach((id, i) => {
      const l = line(story.lines[id]), [a, b] = L[i]; cues.push({ id, w: l.w, at: T + a, d: b - a, db: l.db || 0 });
      const parts = l.t.split('|').map(x => x.trim()), w = parts.map(syl), sum = w.reduce((x, y) => x + y, 0), m = vo[id]?.m; let p = a, dots = 0;
      // 말풍선: | 로 나눈 토막은 그 말을 하는 때에 한 토막씩, … 로 끝난 줄의 다음 줄은 쉼 뒤에 나온다 (whole: 1 이면 처음부터 모두)
      if (sh.bub?.[id]) { const o = sh.bub[id], rows = [], on = []; parts.forEach((x, j) => { let z = j && !o.whole ? T + p - .05 : -1; for (const r of x.split('/').map(r => r.trim())) { rows.push(r); on.push(z); if (r.replace(/\*/g, '').endsWith('…') && !o.whole) { dots++; const v = vo[id]?.k?.[((l.say || '').split('…').slice(0, dots).join('…').match(/\^/g) || []).length]; if (v !== undefined) z = T + a + v - .08; } } p = m && m[j] !== undefined ? a + m[j] : p + (b - a) * w[j] / sum; }); bubs.push({ a: T + a - .1, b: T + (o.till === 'end' ? d : o.till ? L[ix[o.till]][1] : b + (o.hold ?? .3)), w: l.w, rows, on, ...o }); return; }
      parts.forEach((x, j) => { const e = j === parts.length - 1 ? b : m && m[j] !== undefined ? a + m[j] : p + (b - a) * w[j] / sum; const rs = x.split('/').map(r => r.trim()); let z = T + p - (j ? .04 : .06);
        // … 로 끝난 줄 뒤의 줄은 쉼이 끝난 뒤에 보인다 (자리는 처음부터 다 보일 때와 같다)
        rs.forEach((r, i) => { if (!r.replace(/\*/g, '').endsWith('…')) return; dots++; const v = vo[id]?.k?.[((l.say || '').split('…').slice(0, dots).join('…').match(/\^/g) || []).length]; if (i < rs.length - 1 && v !== undefined && T + a + v - .08 > z) { caps.push({ a: z, b: T + a + v - .08, s: x, w: l.w, show: i + 1 }); z = T + a + v - .08; } });
        caps.push({ a: z, b: T + e, s: x, w: l.w }); p = e; });
    });
    for (const [name, when, gain = 1, cut] of sh.sfx?.(s) || []) (s.sfx ||= []).push({ name, at: T + when, gain, ...(cut ? { cut } : {}) });
    shots.push(s); T += d;
  }
  // 다음 자막이 바로 이어지면 빈틈 없이 붙인다
  caps.sort((x, y) => x.a - y.a).forEach((c, i) => { const nx = caps[i + 1]; c.b = nx && nx.a - c.b < .3 ? nx.a : c.b + .25; });
  return { shots, caps, bubs, cues, d: T };
}
function drawShot(c, s, t) { c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); s.sh.draw(c, { t, d: s.d, p: clamp(t / s.d), L: s.L, a: s.a, b: s.b, q: s.q, m: s.m, talk: w => s.talk(w, t), A }); c.restore(); }
const TR = {
  push: (c, k, o, n) => { const e = ease(k); c.save(); c.translate(-W * e, 0); o(); c.restore(); c.save(); c.translate(W * (1 - e), 0); n(); c.restore(); },
  back: (c, k, o, n) => { const e = ease(k); c.save(); c.translate(W * e, 0); o(); c.restore(); c.save(); c.translate(-W * (1 - e), 0); n(); c.restore(); },
  up: (c, k, o, n) => { const e = ease(k); c.save(); c.translate(0, -H * e); o(); c.restore(); c.save(); c.translate(0, H * (1 - e)); n(); c.restore(); },
  fade: (c, k, o, n) => { o(); c.save(); c.globalAlpha *= ease(k); n(); c.restore(); },
  iris: (c, k, o, n, s) => { o(); const [x, y] = s.sh.iris || [270, 420], r = 1050 * inn(k) + 6; c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); n(); c.restore(); c.beginPath(); c.arc(x, y, r, 0, 7); paint(c, null, INK, 12); },
  fish: (c, k, o, n) => { const X = lerp(-760, 1300, k); o(); c.save(); c.beginPath(); c.rect(-10, 0, X + 10, H); c.clip(); n(); c.restore(); for (let i = 0; i < 5; i++) A.fish(c, { x: X - 40 + (i % 2) * 110, y: 100 + i * 190, s: 2.5, flip: 1, face: 'happy', rot: Math.sin(k * 9 + i) * .06 }); },
};
const seg = s => s.split('*').map((x, j) => [x, j % 2]);
function caption(c, s, k = 1, show = 9) {
  const rows = s.split('/').map(r => r.trim()), fs = 45, lh = 60, y0 = 858 - (rows.length - 1) * lh / 2;
  c.save(); c.globalAlpha *= k; c.font = `900 ${fs}px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
  rows.slice(0, show).forEach((r, i) => { const g = seg(r), w = g.reduce((a, [x]) => a + c.measureText(x).width, 0), z = Math.min(1, 498 / w), y = y0 + i * lh; c.save(); c.translate(270, y); c.scale(z, z); let x = -w / 2; c.strokeStyle = INK; c.lineWidth = 14; for (const [q] of g) { c.strokeText(q, x, 0); x += c.measureText(q).width; } x = -w / 2; for (const [q, hi] of g) { c.fillStyle = hi ? '#ffd873' : '#fffdf6'; c.fillText(q, x, 0); x += c.measureText(q).width; } c.restore(); });
  c.restore();
}
// 말풍선. x, y 는 가운데, to 는 꼬리가 가리키는 곳(말하는 사람의 입 옆), fs 글자 크기, kind: say | think | shout
const TINT = { n: '#fffaf0', boss: '#fff3df', granny: '#eff5e9', kid: '#fff6d8', cat: '#fdebd9', bung: '#ffeecb' };
// 말풍선은 다 그린 한 장을 통째로 흐리게 한다(몸통, 꼬리, 글자를 따로 흐리게 하면 꼬리가 비친다)
let BSH; function bubble(c, o, k = 1, t = 1, now) {
  const a = clamp(k * 3) * clamp(t * 6); if (a <= 0) return; if (a > .99) return bubble1(c, o, k, now);
  const { width: w, height: h } = c.canvas, q = BSH ||= document.createElement('canvas'); if (q.width !== w || q.height !== h) { q.width = w; q.height = h; } const g = q.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(c.getTransform()); g.lineJoin = c.lineJoin; g.lineCap = c.lineCap; bubble1(g, o, k, now);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha *= a; c.drawImage(q, 0, 0); c.restore();
}
function bubble1(c, o, k, now) {
  if (now !== undefined && o.on?.some(x => x > now)) { const n = o.on.filter(x => x <= now).length, up = o.to && o.to[1] < o.y ? 1 : -1; o = { ...o, y: o.y - up * (o.rows.length - n) * (o.fs || 38) * 1.28 / 2, rows: o.rows.slice(0, n) }; }   // 꼬리 쪽 끝은 그대로 두고 반대쪽으로 커진다
  const fs = o.fs || 38, lh = fs * 1.28; c.save(); c.font = `900 ${fs}px ${FONT}`; const ws = o.rows.map(r => seg(r).reduce((a, [x]) => a + c.measureText(x).width, 0)), w = Math.max(...ws) + fs * 1.15, h = o.rows.length * lh + fs * .72, z = Math.min(1, (o.kind === 'shout' ? 430 : 520) / w); c.restore();
  const hw = w * z / 2 * (o.kind === 'shout' ? 1.2 : 1) + 8, x = clamp(o.x, hw, W - hw), y = o.y, fill = o.c || TINT[o.w] || '#fffaf0', [tx, ty] = o.to || [x, y + h / 2 + 34], pop = k < 1 ? lerp(.55, 1, back(k)) : 1;
  c.save(); c.translate(tx, ty); c.scale(pop, pop); c.translate(-tx, -ty); c.translate(x, y); c.scale(z, z); const X = (tx - x) / z, Y = (ty - y) / z;
  const body = () => { c.beginPath(); if (o.kind === 'shout') { const n = 22; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? 1.02 : 1.2 + (i % 4 ? .05 : 0), e = .62; c.lineTo(Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e * w / 2 * q, Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e * h / 2 * q); } c.closePath(); } else c.roundRect(-w / 2, -h / 2, w, h, Math.min(h / 2, o.kind === 'think' ? 60 : 30)); };
  // 꼬리: 말풍선 가운데에서 입 쪽으로 가는 뿔
  const len = Math.hypot(X, Y) || 1, nx = -Y / len, ny = X / len, bx = clamp(X * .45, -w / 2 + 34, w / 2 - 34), by = clamp(Y * .45, -h / 2 + 12, h / 2 - 12), tail = () => { c.beginPath(); c.moveTo(bx + nx * 17, by + ny * 17); c.quadraticCurveTo(lerp(bx, X, .6) + nx * 5, lerp(by, Y, .6) + ny * 5, X, Y); c.quadraticCurveTo(lerp(bx, X, .6) - nx * 5, lerp(by, Y, .6) - ny * 5, bx - nx * 17, by - ny * 17); c.closePath(); };
  if (o.kind === 'think') for (const [q, r] of [[.72, 11], [.9, 6.5]]) { c.beginPath(); c.arc(X * q, Y * q, r, 0, 7); paint(c, fill, INK, 5); } else if (o.tail !== 0) { tail(); paint(c, fill, INK, 6); }
  body(); paint(c, fill, INK, 6); if (o.kind !== 'think' && o.tail !== 0) { c.save(); body(); c.clip(); tail(); c.fillStyle = fill; c.fill(); c.restore(); }
  c.font = `900 ${fs}px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'left';
  o.rows.forEach((r, i) => { let q = -ws[i] / 2; const yy = (i - (o.rows.length - 1) / 2) * lh + 2; for (const [s, hi] of seg(r)) { c.fillStyle = hi ? C.terraD : INK; c.fillText(s, q, yy); q += c.measureText(s).width; } });
  c.restore();
}
function frame(c, pl, t) {
  t = clamp(t, 0, pl.d - .001); let i = pl.shots.findIndex(s => t < s.at + s.d); if (i < 0) i = pl.shots.length - 1;
  const s = pl.shots[i], u = t - s.at, tr = s.sh.tr, td = s.sh.td ?? (tr === 'fish' ? .8 : tr === 'iris' ? .5 : .42);
  if (i && tr && tr !== 'cut' && u < td) TR[tr](c, u / td, () => drawShot(c, pl.shots[i - 1], pl.shots[i - 1].d + u), () => drawShot(c, s, u), s); else drawShot(c, s, u);
  for (const b of pl.bubs) if (t >= b.a && t < b.b) bubble(c, b, clamp((t - b.a) / .22), b.b - t, t);
  const cp = pl.caps.find(x => t >= x.a && t < x.b); if (cp) caption(c, cp.s, pl.caps.some(x => x !== cp && x.s === cp.s && Math.abs(x.b - cp.a) < .01) ? 1 : clamp((t - cp.a) / .07 + .3), cp.show);
  if (t > pl.d - 1.9) { c.save(); c.globalAlpha = clamp((t - pl.d + 1.9) / .3) * .92; c.font = `800 24px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 7; c.strokeText('목소리는 음성 합성으로 만들었습니다', 270, 937); c.fillStyle = '#fffdf6'; c.fillText('목소리는 음성 합성으로 만들었습니다', 270, 937); c.restore(); }   // 끝에 작게 알린다
}

// audio = { vo: 말하는 때, url: 소리 파일 }, T = 화면 글자 [재생, 멈춤, 소리, 볼 위치, 불러오는 중, 그림 실패, 소리 실패]
function mount(box, story, audio, T) {
  const pl = plan(story, audio?.vo), $ = q => box.querySelector(q);
  box.innerHTML = `<div class="qst" data-w="${T[4]}"><canvas role="img" aria-label="${story.name}"></canvas><button class="big" type="button" aria-label="${T[0]}"><svg viewBox="0 0 100 100"><path d="M36 24L78 50L36 76Z"/></svg></button></div>
  <div class="qbar"><button class="ic pp" type="button" aria-label="${T[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="b1" d="M7 4.5v15l12-7.5z"/><path class="b2" d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg></button><input type="range" min="0" max="${pl.d.toFixed(2)}" step="0.01" value="0" aria-label="${T[3]}"><span class="tm"></span><button class="ic sd" type="button" aria-label="${T[2]}" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5l5 4v-13l-5 4z"/><path class="ln onn" d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/><path class="ln off" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg></button></div>
  <p class="cc er" hidden>${T[6]}</p>`;
  const cv = $('canvas'), c = cv.getContext('2d'), rg = $('input'), big = $('.big'), pp = $('.pp'), tm = $('.tm'); let t = 0, on = false, t0 = 0, raf = 0, ac, nodes = [], buf, G, scrub = false, seen = false, wall = false, fail = false, last = [0, 0], sec = -1; const ab = new AbortController();
  const fmt = v => `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, '0')}`;
  const size = () => { const w = cv.clientWidth, k = Math.min(3, window.devicePixelRatio || 1); const pw = Math.round(w * k); if (pw && cv.width !== pw) { cv.width = pw; cv.height = Math.round(pw * H / W); draw(); } };
  const draw = () => { if (!cv.width) return; c.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0); if (!seen && story.poster) { story.poster(c, A, pl); } else frame(c, pl, t); rg.value = t; rg.style.setProperty('--p', t / pl.d * 100 + '%'); const s = Math.floor(t); if (s !== sec) { sec = s; tm.textContent = `${fmt(t)} / ${fmt(pl.d)}`; rg.setAttribute('aria-valuetext', tm.textContent); } };
  const now = () => ac && !wall ? ac.currentTime : performance.now() / 1000;
  // 소리는 화면이 뜨자마자 미리 풀어 두고, 실패하면 다음 재생 때 다시 받는다
  const fetchA = () => buf ??= fetch(audio.url).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(d => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100).decodeAudioData(d)).then(b => (fail = false, b), () => { buf = null; fail = true; return null; });
  const load = () => { if (!audio) return; if (!G) try { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} ac = Story.ac ??= new (window.AudioContext || window.webkitAudioContext)(); G = ac.createGain(); G.connect(ac.destination); gains(); } catch (e) { ac = null; G = null; return; } fetchA(); };
  const gains = () => { if (G) G.gain.value = $('.sd').getAttribute('aria-pressed') === 'true' ? 1 : 0; };
  const hush = () => { nodes.forEach(n => { try { n.stop(); } catch (e) {} }); nodes = []; };
  const sound = async () => { hush(); if (!ac || !buf) return; const b = await buf; if (!on || wall || !b) return; hush(); const st = ac.currentTime + .03; if (t < b.duration) { const n = ac.createBufferSource(); n.buffer = b; n.connect(G); n.start(st, t); nodes.push(n); } t0 = st - t; };
  // 소리 시계가 멈춰 있으면 화면 시계로 이어 가고, 다시 움직이면 소리를 맞춰 붙인다
  const clock = () => { if (!ac) return; const p = performance.now(), a = ac.currentTime; if (a !== last[0]) { last = [a, p]; if (wall) { wall = false; t0 = a - t; sound(); } } else if (!wall && p - last[1] > 500) { wall = true; t0 = p / 1000 - t; } };
  const tick = () => { if (!on) return; if (!cv.isConnected) { stop(); return; } clock(); if (!scrub) t = Math.max(0, now() - t0); if (t >= pl.d) { t = pl.d; stop(); draw(); return; } draw(); raf = requestAnimationFrame(tick); };
  const ui = () => { box.classList.toggle('on', on); box.classList.toggle('seen', seen); pp.setAttribute('aria-label', T[on ? 1 : 0]); $('.er').hidden = !fail; };
  const play = async () => {
    if (Story.cur && Story.cur !== stop) Story.cur(); Story.cur = stop;   // 한 번에 하나만 소리가 나게 한다
    const st = $('.qst'); if (st.getBoundingClientRect().bottom > innerHeight) st.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    load(); if (document.activeElement === big) pp.focus({ preventScroll: true }); seen = true; scrub = false; if (t >= pl.d - .05) t = 0; on = true; ui(); draw();
    if (ac) { ac.resume(); const w = setTimeout(() => { if (on && !nodes.length) { box.classList.add('wait'); } }, 250), got = await Promise.race([buf, new Promise(r => setTimeout(r, 4000))]); clearTimeout(w); box.classList.remove('wait'); ui(); if (!got) buf?.then(() => { ui(); if (on) sound(); }); last = [ac.currentTime, performance.now()]; wall = false; if (!on) return; t0 = now() - t; if (got) await sound(); } else t0 = now() - t;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
  const stop = () => { if (Story.cur === stop) Story.cur = null; on = scrub = false; hush(); cancelAnimationFrame(raf); ui(); };
  const seek = v => { seen = true; t = clamp(+v, 0, pl.d); t0 = now() - t; if (on) sound(); draw(); ui(); };
  big.onclick = cv.onclick = pp.onclick = () => on ? stop() : play();
  rg.onkeydown = e => { const d = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5 }[e.key]; if (d) { e.preventDefault(); seek(t + d); } }; rg.oninput = () => { scrub = true; hush(); seen = true; t = +rg.value; draw(); ui(); }; const drop = () => { if (scrub) { scrub = false; seek(rg.value); } }; rg.onchange = rg.ontouchend = rg.ontouchcancel = rg.onpointerup = rg.onpointercancel = rg.onblur = drop;
  $('.sd').onclick = e => { const b = e.currentTarget; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); gains(); };
  if (!audio) $('.sd').hidden = true;
  document.addEventListener('visibilitychange', () => document.hidden && on && stop(), { signal: ab.signal }); addEventListener('hashchange', () => { if (on) stop(); setTimeout(() => cv.isConnected || ab.abort(), 1000); }, { signal: ab.signal });
  new ResizeObserver(() => requestAnimationFrame(size)).observe(cv); size(); ui();
  // 그림 안에 나오는 글자를 모두 모아 글꼴을 미리 받는다
  const g = [...new Set((JSON.stringify(story.lines) + story.shots.map(s => s.draw).join('') + (story.words || '') + Object.values(A).filter(f => typeof f === 'function').join('') + story.name).match(/[가-힣]/g) || [])].join('') + 'Aa0123456789 .,?!…×=+-%℃g';
  if (document.fonts) Promise.all([800, 900].map(w => document.fonts.load(`${w} 40px "Gothic A1"`, g))).catch(() => 0).then(draw);
  return Object.assign(box, { plan: pl, seek, play, stop, time: () => t });
}
window.Story = { plan, frame, mount, plain, bubble, line, W, H };
})();
