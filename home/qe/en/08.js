/* Episode 8 in English for a Short. Made from ep/08.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "Mr. Kim wanted/his small fish-shaped|pastries *small*,/and his big ones *big*.", say: "Mister Kim wanted his ^small fish-shaped pastries ^small, and his ^big ones ^big." },
  l2: { w: 'n', t: "He used a dispenser/with a handle.|The farther/he pressed it,|the more batter/came out.", say: "He used a dispenser with ^a handle. The farther he ^pressed it, the more ^batter ^came out." },
  l3: { w: 'n', t: "For small ones, he/pressed down *1 notch*.|For big ones,/*2 notches*.", say: "For small ones, he pressed down ^one notch. For ^big ones, ^two notches." },
  l4: { w: 'n', t: "But the small ones/were *too big*,|and the big ones/were *too small*.", say: "But ^the small ones were ^too big, and ^the big ones were ^too small." },
  l5: { w: 'n', t: "He pressed/the right number|of notches,/so why?", say: "He pressed ^the right number of notches, so ^why?" },
  l6: { w: 'n', t: "The reason/was the dispenser.|*How far he pressed*/didn’t match|how much came out.", say: "The reason was the dispenser. ^How far he pressed didn't match ^how much came out." },
  l7: { w: 'n', t: "1 notch was supposed/to give *20 g*,|and 2 notches, *40 g*.", say: "^One notch was supposed to give ^twenty grams, and ^two notches, ^forty grams.", wait: 1.9 },
  l8: { w: 'n', t: "But with/his dispenser,|1 notch gave/*more* than 20 g.", say: "But with his dispenser, ^one notch gave ^more than twenty grams." },
  l9: { w: 'n', t: "And 2 notches gave/*less* than 40 g.", say: "And ^two notches gave ^less than forty grams." },
  l10: { w: 'n', t: "When he bought/the dispenser,|he saw batter/come out,|and that was/all he *checked*.", say: "When he bought ^the dispenser, he saw ^batter come out, and that was all he ^checked." },
  l11: { w: 'n', t: "But *how much*/came out?|He never checked.", say: "But ^how much came out? He ^never checked." },
  l12: { w: 'n', t: "So he tried/another dispenser:|1 notch, 2 notches,/3 notches.", say: "So he tried ^another dispenser: ^one notch, ^two notches, ^three notches." },
  l13: { w: 'n', t: "It gave about/*20*, *40*, and *60 g*.", say: "It gave about ^twenty, ^forty, and ^sixty grams." },
  l14: { w: 'n', t: "So he switched/to *that one*.", say: "So he switched to ^that one." },
  l15: { w: 'n', t: "Now the small ones/are *small*,|and the big ones/are *big*.", say: "Now ^the small ones are ^small, and ^the big ones are ^big." },
  l16: { w: 'n', t: "When he presses/*twice as far*,|*twice as much*/should come out.|A result that should/change like this|is called a *dynamic*/*characteristic*.", say: "When he presses ^twice as far, ^twice as much should come out. A result that should change like this is called a ^dynamic characteristic." },
  l17: { w: 'n', t: "With a good/dispenser,|how much comes out|*matches*/*how far he presses*.", say: "With ^a good dispenser, how much comes out ^matches how far he presses." },
};
// ---------- 이 편 내내 같은 약속 ----------
// 초록 점선: 나와야 하는 양(굽고 싶은 크기). 붉은색: 너무 많은 만큼. 연보라: 모자란 만큼. 초록 동그라미: 맞음.
// 옛 주전자는 세이지색, 새 주전자는 금색. 컵은 늘 1 g 이 5 높이, 붕어빵과 틀은 넓이가 무게에 비례한다.
const RED = '#c9553d', GRN = '#6f9c78', CREAM = '#fffaf0', RAWD = -.9, SOSO = -.4;
const mix3 = (a, b, d, k) => k < 0 ? mix(b, a, -k) : mix(b, d, k);
const FBODY = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z', FTAIL = 'M0 -24C-10 -16 -27 -14 -36 1C-22 8 -8 4 0 -4C8 4 22 8 36 1C27 -14 10 -16 0 -24Z';
const NOTCH = 'M44 -73C29 -78 15 -70 16 -59C3 -57 -2 -41 9 -34C5 -23 16 -13 29 -16', NOTCHC = NOTCH + 'L80 -12L80 -76Z'; let BITE;
function fishy(c, o) {
  const d = clamp(o.done || 0, -1, 1), e = o.face || 'smile', lk = o.look || [0, 0], t = o.t || 0, lw = o.lw || 1, hot = d > .55, sc = mix3('#d2b987', '#a8642c', '#8a7060', d), fe = hot ? '#2c1d15' : INK;
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op); if (o.sq) c.scale(1 + o.sq, 1 - o.sq); if (o.droop) c.transform(1, .06 * o.droop, .16 * o.droop, 1, 0, 0);
    if (o.shadow !== 0) alpha(c, .16, () => circ(c, 0, 2, [32, 6], INK, null));
    c.save(); if (o.bite) { if (!BITE) { BITE = new Path2D(); BITE.rect(-200, -300, 400, 400); BITE.addPath(new Path2D(NOTCHC)); } c.clip(BITE, 'evenodd'); }
    const g = c.createLinearGradient(0, -122, 0, 0); g.addColorStop(0, mix3('#fffaea', '#fbd488', '#6e5748', d)); g.addColorStop(.5, mix3('#f7ecca', '#eeab52', '#4a362b', d)); g.addColorStop(1, mix3('#ead9ad', '#cf8439', '#38281f', d));
    path(c, FTAIL, g, INK, 5 * lw); path(c, 'M-20 -4L-10 -11M20 -4L10 -11', null, sc, 3 * lw);
    const wig = Math.sin(t * 3 + (o.seed || 0)) * .12 * (o.stiff ? 0 : 1), up = o.arms || 0;
    for (const k of o.bite ? [-1] : [-1, 1]) at(c, k * 29, -58, 1, k * (-.5 + wig - up * 1.5 + (o.droop || 0) * .5), () => path(c, k < 0 ? 'M2 -7C-14 -12 -22 -4 -20 4C-14 10 -4 8 2 5Z' : 'M-2 -7C14 -12 22 -4 20 4C14 10 4 8 -2 5Z', mix3('#efe0b6', '#dd9340', '#443127', d), INK, 4.5 * lw));
    path(c, FBODY, g, INK, 5.5 * lw);
    if (o.patch) { c.save(); c.globalAlpha *= Number(o.patch); c.clip(new Path2D(FBODY)); for (const [x, y, r, q] of [[-24, -48, 12, 15], [18, -108, 13, 9], [6, -26, 13, 8], [27, -58, 9, 12]]) circ(c, x, y, [r, q], '#fbf2d6', '#e3c88f', 2.5); c.restore(); }
    alpha(c, hot ? .22 : .6, () => path(c, 'M-20 -92C-18 -106 -10 -112 0 -113', null, '#fff4d2', 6));
    for (const [x, y] of [[-11, -52], [11, -52], [0, -36]]) at(c, x, y, 1, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, sc, 3.8 * lw));
    if (hot) { line(c, [[-22, -66], [-13, -60], [-16, -52]], '#c9694b', 3); line(c, [[20, -40], [12, -30]], '#c9694b', 3); }
    if (o.bite) { c.save(); c.clip(new Path2D(FBODY)); if (o.gut) path(c, NOTCH, null, '#cdb27c', o.gut + 5); path(c, NOTCH, null, hot ? '#79604f' : d < -.4 ? '#fffdf4' : '#fbe6b2', o.gut || 17); if (!hot) for (const [x, y] of [[13, -66], [4, -52], [7, -40], [14, -27]]) circ(c, x, y, 3.4, A.BEAN, null); c.restore(); }
    c.restore();
    if (o.bite) { c.save(); c.clip(new Path2D(FBODY)); path(c, NOTCH, null, INK, 5 * lw); c.restore(); }
    // 얼굴
    const X = lk[0] * 4, ey = -92 + lk[1] * 3, bl = !hot && e !== 'happy' && (t + (o.seed || 0) * .7 + .9) % 3.3 < .12;
    for (const k of [-1, 1]) circ(c, k * 19 + X * .5, -80, [5.5, 4], hot ? '#7a4a38' : '#ef8f63', null);
    for (const k of [-1, 1]) { const x = k * 11 + X;
      if (e === 'happy') path(c, k < 0 ? 'M-17 -90Q-11 -99 -5 -90' : 'M5 -90Q11 -99 17 -90', null, INK, 4.4 * lw);
      else if (bl) line(c, [[x - 6, ey], [x + 6, ey]], INK, 4.2 * lw);
      else if (e === 'stiff') { circ(c, k * 11, -92, 7.6, '#f7f1e0', fe, 3); circ(c, k * 11 + lk[0] * 3, -92 + lk[1] * 3, 2.8, '#2c1d15', null); }
      else { circ(c, x, ey, 4.8, INK, null); circ(c, x - 1.5, ey - 1.8, 1.5, '#fff', null); } }
    if (e === 'sad') for (const k of [-1, 1]) line(c, [[k * 17 + X, -102], [k * 7 + X, -106]], INK, 3.8 * lw);
    at(c, X, 0, 1, 0, () => { if (e === 'happy') path(c, 'M-7 -80Q0 -68 7 -80Z', '#8f3f30', INK, 3.6 * lw); else if (e === 'cough') circ(c, 0, -76, [5, 6], '#2c1d15', '#cbb9a4', 2.6); else path(c, e === 'sad' ? 'M-6 -74Q0 -81 6 -74' : e === 'stiff' ? 'M-7 -76L7 -76' : 'M-6 -80Q0 -74 6 -80', null, hot ? '#e2d3bd' : INK, 3.8 * lw); });
    if (e === 'cough') for (const k of [-1, 1]) { path(c, k < 0 ? 'M-17 -96L-7 -91L-17 -87' : 'M17 -96L7 -91L17 -87', null, '#f0e4cf', 3.6); }
  });
}
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
const dish = (c, x, y, r) => { alpha(c, .14, () => circ(c, x, y + r * .1, [r * 1.05, r * .24], INK, null)); circ(c, x, y, [r, r * .22], CREAM, INK, 5); circ(c, x, y - 1, [r * .68, r * .12], '#ece2cb', null); };
const desk = (c, y, h = 84) => { rect(c, -20, y, 580, h, 0, C.woodL, INK, 6); rect(c, -20, y + h, 580, 960, 0, C.wood, INK, 6); };
const WANT = '#4f8560', OVER = '#e2836a', LESS = '#9a7cb2', LESSD = '#7d6190', DOUGH = '#f6d98f', DOUGHD = '#c99f55', OLD = { 1: 26, 2: 37 }, NEW = { 1: 19, 2: 42, 3: 59 };
const dash = (c, on, f) => { c.save(); c.setLineDash(on); f(); c.restore(); };
const size = (g, s40) => s40 * Math.sqrt(g / 40);                                                    // 무게(g)를 붕어빵 크기로: 넓이가 무게에 비례
// 붕어빵 모양 테두리(굽고 싶은 크기). 몸과 꼬리를 한 줄로 잇는다
const FLINE = 'M12 -17.5C-0 -13 0 -13 12 -17.5C30 -28 34 -58 31 -84C28 -109 14 -121 0 -122C-14 -121 -28 -109 -31 -84C-34 -58 -30 -28 -12 -17.5C-20 -14 -29 -10 -36 1C-22 8 -8 4 0 -4C8 4 22 8 36 1C29 -10 20 -14 12 -17.5Z';
const want = (c, x, y, s, k = 1, w = 5, bare = 0) => { if (k <= 0) return; at(c, x, y, s, 0, () => { c.globalAlpha *= clamp(k); if (!bare) path(c, FLINE, null, '#fffaf0', (w + 5) / s); else { c.save(); const p = new Path2D(); p.rect(-400, -400, 800, 800); p.addPath(new Path2D(FLINE)); c.clip(p, 'evenodd'); path(c, FLINE, null, '#fffaf0', (w + 8) / s); c.restore(); } dash(c, [11 / s, 9 / s], () => path(c, FLINE, null, WANT, w / s)); }); };

// ---------- 반죽 주전자. 몸 가운데가 (x, y), s 1 이면 폭 210. n: 눌린 칸(0~3). 칸 하나는 늘 32 ----------
const TX = 120, TY = 84, KN = n => -174 + 32 * n;                                                    // 주둥이 끝, 손잡이 높이
function kettle(c, o) {
  const n = clamp(o.n || 0, 0, 3), col = o.neo ? '#f1bd4b' : '#9fb5a3', lo = o.neo ? '#d3912c' : '#7b9582', hi = o.neo ? '#ffe9a6' : '#d3dfd2', ky = KN(n);
  at(c, o.x, o.y, o.s || 1, 0, () => {
    if (o.shadow !== 0) alpha(c, .15, () => circ(c, 0, 63, [74, 7], INK, null));
    path(c, 'M-58 -24C-92 -34 -98 36 -58 34', null, INK, 23); path(c, 'M-58 -24C-92 -34 -98 36 -58 34', null, C.woodD, 12);
    const SP = 'M56 30C98 32 86 -22 106 -22C122 -22 120 20 120 74'; path(c, SP, null, INK, 32); path(c, SP, null, lo, 21); rect(c, 103, 68, 34, 15, 5, col, INK, 5);
    line(c, [[0, -50], [0, ky + 8]], INK, 17); line(c, [[0, -50], [0, ky + 8]], '#e8dcc2', 8);
    line(c, [[64, -40], [64, -80]], INK, 14); line(c, [[64, -40], [64, -80]], lo, 5);
    path(c, 'M-56 -44C-82 -14 -78 46 -58 62L58 62C78 46 82 -14 56 -44C38 -60 -38 -60 -56 -44Z', col, INK, 6); path(c, 'M-60 44C-30 52 30 52 60 44', null, lo, 7); path(c, 'M-58 -18C-62 -4 -62 12 -58 26', null, hi, 8);
    path(c, 'M-42 -48C-38 -64 38 -64 42 -48Z', lo, INK, 5.5);
    // 칸 눈금: 똑같은 칸 셋. 누른 만큼 위에서부터 노랗게 찬다
    rect(c, 32, -174, 66, 96, 7, CREAM, null); if (n > .01) { c.save(); c.beginPath(); c.roundRect(32, -174, 66, 96, 7); c.clip(); c.fillStyle = '#ffcf57'; c.fillRect(32, -174, 66, 32 * n); c.restore(); }
    for (const i of [1, 2]) line(c, [[32, -174 + 32 * i], [98, -174 + 32 * i]], INK, 3.5); rect(c, 32, -174, 66, 96, 7, null, INK, 5);
    if (o.words !== 0) for (const i of [0, 1, 2]) text(c, i + 1 + "", 65, -156 + 32 * i, { s: o.fs || 28, w: 900, c: n > i + .5 ? INK : '#8b7765' });
    at(c, 22, ky, 1, 0, () => path(c, 'M-4 -11L13 0L-4 11Z', C.red, INK, 4));
    rect(c, -30, ky - 11, 54, 22, 9, C.woodL, INK, 5.5);
  });
}
// 주둥이에서 떨어지는 반죽. a 초에 나오기 시작해 b 초에 그친다
const flow = (c, x, y0, y1, t, a, b, w = 15) => {
  if (t <= a || t >= b + .13 || y1 - y0 < w) return; const r = w / 2, land = t >= a + .16, h = lerp(y0, y1, clamp((t - a) / .16)), low = land ? h : Math.max(y0 + 1, h - r), end = t > b, l = lerp(y0, y1, clamp((t - b) / .13)), neck = end ? Math.min(90, h - l) : 0;
    if (!end) { const e = land ? low - 7 : low; c.beginPath(); c.moveTo(x - r, l); c.lineTo(x - r, e); if (land) c.moveTo(x + r, e); else c.arc(x, e, r, Math.PI, 0, true); c.lineTo(x + r, l); paint(c, null, INK, 8); }                                                       // 테두리는 나오는 동안만. 그친 뒤에는 위가 가늘어지며 떨어진다
  c.beginPath(); c.moveTo(x - (end ? 1 : r), l); if (end) c.quadraticCurveTo(x - r, l + neck * .5, x - r, l + neck); c.lineTo(x - r, low); if (!land) c.arc(x, low, r, Math.PI, 0, true); else c.lineTo(x + r, low); if (end) { c.lineTo(x + r, l + neck); c.quadraticCurveTo(x + r, l + neck * .5, x + 1, l); } else c.lineTo(x + r, l); c.closePath(); paint(c, DOUGH, null);
};
// 손잡이를 누르는 팔: 어깨 (x0, y0) 에서 손잡이 위까지
const presser = (c, x0, y0, bx, by, kx, ky, w = 30) => { A.sleeve(c, x0, y0, bx, by, kx - 6, ky - 4, w); A.hand(c, kx, ky, w * .62); };
// 한 번 누르기: a 초부터 n 칸까지 한 번에 내려가 d 초 머물고 올라온다
const push = (t, a, n, dn = .4, d = .8) => n * (seg(t, a, a + dn) - seg(t, a + dn + d, a + dn + d + .45));

// ---------- 컵: 안바닥이 BY, 1 g 이 5 ----------
const BY = 700, G = 5, CW = 44, POS = i => 72 + 133 * i;
function cup(c, x, o) {
  const g = o.g || 0, w = o.want || 0, top = BY - g * G, wy = BY - w * G, dx = o.dy || 0; if ((o.op ?? 1) <= 0) return; c.save(); c.globalAlpha *= clamp(o.op ?? 1); c.translate(0, dx);
  c.beginPath(); c.roundRect(x - CW, 378, CW * 2, BY - 378, [3, 3, 9, 9]); c.fillStyle = 'rgba(255,253,246,.62)'; c.fill(); c.save(); c.clip();
  if (g > 0) { c.fillStyle = DOUGH; c.fillRect(x - CW, top, CW * 2, g * G); if (o.tint > 0) { c.globalAlpha *= o.tint; if (g > w) { c.fillStyle = OVER; c.fillRect(x - CW, top, CW * 2, wy - top); } else { c.fillStyle = LESS; c.fillRect(x - CW, wy, CW * 2, top - wy); } c.globalAlpha /= o.tint; } c.fillStyle = '#b08a4c'; c.fillRect(x - CW, top, CW * 2, Math.min(5, g * G)); }
  c.restore();
  c.beginPath(); c.moveTo(x - CW - 3, 378); c.lineTo(x - CW - 3, BY - 8); c.quadraticCurveTo(x - CW - 3, BY + 3, x - CW + 8, BY + 3); c.lineTo(x + CW - 8, BY + 3); c.quadraticCurveTo(x + CW + 3, BY + 3, x + CW + 3, BY - 8); c.lineTo(x + CW + 3, 378); paint(c, null, INK, 5.5);
  if (o.wk > 0) { const X0 = x - CW - 10, X1 = X0 + (CW * 2 + 20) * clamp(o.wk); dash(c, [10, 8], () => { c.beginPath(); c.moveTo(X0, wy); c.lineTo(X1, wy); paint(c, null, WANT, 4.5); }); }
  if (o.num) at(c, x, BY - 35, o.num, 0, () => text(c, g + ' g', 0, 0, { s: 34, w: 900 }));
  c.restore();
}
const gram = (c, g, k = 1) => { if (k > 0) at(c, 36, BY - g * G, k, 0, () => text(c, g + ' g', 0, 1, { s: 29, w: 900, c: WANT, line: '#fffaf0', lw: 7 })); };   // 왼쪽 눈금 글자
const guide = (c, g, x, k = 1) => { if (k > 0) alpha(c, .55 * k, () => dash(c, [4, 8], () => { c.beginPath(); c.moveTo(64, BY - g * G); c.lineTo(x - CW - 14, BY - g * G); paint(c, null, WANT, 3); })); };
const kan = (c, i, s = 1, on = 0, y = 748, fs = 32) => lab(c, POS(i), y, i + "", { s, fs, c: on ? '#ffcf57' : CREAM });
const SY = 286, KS = .9, KTY = SY + 64 * (1 - KS), KF = 28, SPY = KTY + TY * KS;                                                                                       // 선반 위 주전자의 몸 가운데
const shelf = (c, a = 1) => alpha(c, a, () => { rect(c, -20, SY + 64, 580, 16, 4, C.woodL, INK, 5.5); });
const bench = c => { rect(c, -20, BY + 6, 580, 18, 0, C.woodL, INK, 5.5); rect(c, -20, BY + 24, 580, 960, 0, C.wood, INK, 5.5); };
const above = i => POS(i) - TX * KS;                                                                       // 주둥이가 컵 i 위에 오는 주전자 자리
const topArm = (c, kx, n, k = 1) => { const y = KTY + KN(n) * KS - 14 - (1 - k) * 190; presser(c, kx - 96, -40 - (1 - k) * 190, kx - 30, y - 90, kx - 2, y, 32); };
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Why is the small", 84, 54, CREAM, 15); F("one too big?", 150, 60, C.goldL, 16); };
const shots = [], add = s => shots.push(s);

// ---------- 1. 하고 싶은 것 ----------
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1, sfx: s => [['pop', s.m('l1', 0), .7], ['pop', s.m('l1', 2), .7]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), b = u.m('l1', 2), p = pop(t, a - .25, .35), by = 298, S = 1.3;
  A.wall(c); who(c, 'boss', { x: 270, y: 850, s: 1.72, t, mood: t < a ? 'think' : t < b ? 'smile' : 'happy', look: t < a ? [.2, -.6] : [t < b ? -.6 : .6, -.8], handL: [-58, -70], handR: [58, -70] }); A.counter(c, 676);
  if (p > 0) { for (const [y, r] of [[454, 8], [427, 11]]) circ(c, 270, y, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, by, p, 0, () => circ(c, 0, 0, [240, 104], CREAM, INK, 6));
    for (const [x, g, T, k] of [[158, 20, a, 1], [372, 40, b, 2]]) { const s = size(g, S), q = pop(t, T, .35); fishy(c, { x, y: by + 74, s: s * q, t, face: 'happy', shadow: 0, seed: k, arms: .4 }); } }
  title(c); } });

// ---------- 2. 주전자 쓰는 법: 작은 틀에는 1칸, 큰 틀에는 2칸 ----------
const KX = 288, KY = 386, DY = 452, M40 = 1.5, MX = KX + TX, MY = 598, MB = MY + 113;
function shop(c, t, o) {                                                                              // 왼쪽에 사장님, 계산대 위에 주전자
  A.wall(c); const n = o.n || 0, bx = 108, by = 586, s = 1.8; who(c, 'boss', { x: bx, y: by, s, t, mood: 'smile', look: [.8, .1], handL: [-44, -62], handR: [16, -72], back: 'R', ...o.boss }); desk(c, DY, 340);
  o.table?.(); if (o.old !== 0) kettle(c, { x: KX + (o.kx || 0), y: KY + (o.ky || 0), n: o.neo ? 0 : n }); if (o.neo) kettle(c, { x: KX + (o.nx || 0), y: KY, n, neo: 1 });
  const hx = o.hand ? o.hand[0] : KX - 4, hy = o.hand ? o.hand[1] : KY + KN(n) - 15; presser(c, bx + 34 * 1.14 * s - 4, by - 102 * s, lerp(bx + 80, hx, .85), lerp(by - 150, hy, .3), hx, hy, 29); o.over?.();
}
// 붕어빵 틀. 가운데가 (x, y). 패인 곳의 넓이는 구우려는 무게(20 g, 40 g)에 비례하고, 부은 반죽 넓이도 나온 무게에 비례한다
function mould(c, x, g, dough) {                                                                     // 두 틀의 아랫줄을 MB 에 맞춘다
  const s = size(g, M40), w = 74 * s + 48, h = 124 * s + 40, y = MB - h / 2; rect(c, x - 17, y + h / 2 - 6, 34, 26, 7, C.woodD, INK, 5); rect(c, x - w / 2, y - h / 2, w, h, 18, '#75675a', INK, 6);
  at(c, x, y + 59 * s, s, 0, () => { path(c, FLINE, '#43372e', INK, 5 / s); if (dough > 0) { c.save(); c.clip(new Path2D(FLINE)); at(c, 0, -62, Math.sqrt(dough / g * .62), 0, () => { path(c, 'M0 -60C22 -60 32 -34 30 -4C30 28 18 58 0 58C-18 58 -30 28 -30 -4C-32 -34 -22 -60 0 -60Z', DOUGH, DOUGHD, 3); }); c.restore(); }
    alpha(c, .5, () => { for (const [a, b] of [[-11, -52], [11, -52], [0, -36]]) at(c, a, b, 1, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, dough > 0 ? DOUGHD : '#7b6b5e', 3.5)); }); });
}
const bowl = (c, x, y, k = 0) => { alpha(c, .15, () => circ(c, x, y + 4, [70, 9], INK, null)); circ(c, x, y - 70, [84, 17], '#ece2cb', INK, 5.5); if (k > 0) circ(c, x, y - 68, [74 * (.4 + .6 * k), 12 * (.4 + .6 * k)], DOUGH, DOUGHD, 3); c.beginPath(); c.moveTo(x - 84, y - 70); c.bezierCurveTo(x - 80, y - 20, x - 50, y, x - 34, y); c.lineTo(x + 34, y); c.bezierCurveTo(x + 50, y, x + 80, y - 20, x + 84, y - 70); c.bezierCurveTo(x + 70, y - 48, x - 70, y - 48, x - 84, y - 70); c.closePath(); paint(c, C.sageL, INK, 5.5); };
// 작은 틀에 다 부은 뒤에 큰 틀이 오고, 큰 틀이 멈춘 뒤에 2칸을 누른다
const deep = (R, D) => Math.max(D, R + 1.05);
const turns = (a, b, d) => { const B = Math.max(b, a + 1.35), D = Math.max(d, B + .6); return [a, B, D]; };
add({ id: 'use', lines: ['l2', 'l3'], tr: 'push', pre: .5, gap: 1.5, post: 1.9, sfx: s => { const h = s.m('l2', 0), r = s.m('l2', 1), r2 = deep(r, s.m('l2', 2)), [a, b, d] = turns(s.m('l3', 0), s.m('l3', 1), s.m('l3', 2)); return [['pop', h, .6], ['step', r, .5], ['step', r2, .5], ['slide', s.a('l3') - .5, .4], ['step', a, .6], ['pop', a + .4, .5], ['slide', b - .15, .4], ['step', d, .6], ['step', d + .35, .6], ['pop', d + .7, .5]]; }, draw(c, u) {
  const t = u.t, H = u.m('l2', 0), R = u.m('l2', 1), D = u.m('l2', 2), R2 = deep(R, D), A3 = u.a('l3'), [a, b, d] = turns(u.m('l3', 0), u.m('l3', 1), u.m('l3', 2)), in1 = seg(t, A3 - .55, A3 + .05), sw = seg(t, b - .2, b + .5);
  const n = seg(t, R, R + .4) + seg(t, R2, R2 + .4) - 2 * seg(t, R2 + 1.15, R2 + 1.6) + push(t, a, 1, .4, .7) + push(t, d, 2, .75, .9), f = [[R + .25, R2 + 1.1], [a + .2, a + .95], [d + .2, d + 1.4]], x1 = lerp(lerp(640, MX, in1), 132, sw), x2 = lerp(690, MX, sw);
  shop(c, t, { n, boss: { mood: t > D && t < A3 ? 'happy' : 'smile', look: [.8, t > f[0][0] && n > .3 ? .5 : 0] }, table: () => {
    const bx = MX - 640 * in1; if (in1 < 1) { bowl(c, bx, 640, .42 * clamp((t - f[0][0] - .2) / .6) + .58 * clamp((t - R2 - .25) / .8)); if (t > D) lab(c, bx, 700, "Batter", { s: pop(t, D), fs: 34 }); }
    if (in1 > 0) { mould(c, x1, 20, 26 * clamp((t - f[1][0] - .16) / .75)); lab(c, x1, 747, "Small", { fs: 32 }); lab(c, x1 - 92 * (1 - sw), 518, '1 notch', { s: pop(t, a + .4), fs: 30, w: 140, c: '#ffcf57' }); }
    if (sw > 0) { mould(c, x2, 40, 37 * clamp((t - f[2][0] - .16) / 1.2)); lab(c, x2, 747, "Big", { fs: 32 }); lab(c, x2 - 102, 490, '2 notches', { s: pop(t, d + .7), fs: 30, w: 168, c: '#ffcf57' }); }
    flow(c, MX, KY + TY, in1 > .5 ? MY : 572, t, f[0][0], f[0][1]); flow(c, MX, KY + TY, MB - 78, t, ...f[1]); flow(c, MX, KY + TY, MY - 10, t, ...f[2]);
  }, over: () => { const q = pop(t, H) * (1 - seg(t, A3 - .5, A3 - .2)); if (q > 0) { lab(c, KX, 106, "Handle", { s: q, fs: 36, c: C.goldL }); } const g = seg(t, R - .15, R + .15) * (1 - seg(t, R2 + 1.1, R2 + 1.4)); if (g > 0) alpha(c, g, () => rect(c, KX + 22, KY - 184, 86, 116, 13, null, C.goldD, 8)); } }); } });

// ---------- 3. 나온 붕어빵: 초록 점선이 굽고 싶은 크기 ----------
const F40 = 2.5, FX = [134, 392], FY = 716;
function pair(c, t, G2, T, o) {
  A.wall(c); who(c, 'boss', { x: 256, y: 700, s: 1.8, t, handL: [-44, -72], handR: [44, -72], ...o.boss }); desk(c, 596, 400);
  FX.forEach((x, i) => { const w = i ? 40 : 20, g = G2[i], sw = size(w, F40), sg = size(g, F40), q = T.k[i]; dish(c, x, FY + 6, i ? 118 : 96); const wk = clamp((t - T.w[i]) / .35), tn = o.tint ? seg(t, T.n[i], T.n[i] + .3) : 0;
    if (tn > 0 && g < w) alpha(c, tn, () => { at(c, x, FY, sw, 0, () => path(c, FLINE, LESS, null, 0)); });
    if (q > 0) fishy(c, { x, y: FY - (1 - q) * 300, s: sg, t, face: o.face(i), shadow: 0, seed: i * 2, lw: .9 / sg, arms: o.arms || 0 });
    if (tn > 0 && g > w) alpha(c, .62 * tn, () => { c.save(); const p = new Path2D(); p.rect(-400, -400, 800, 800); p.addPath(new Path2D(FLINE)); c.translate(x, FY); c.scale(sw, sw); c.clip(p, 'evenodd'); c.scale(sg / sw, sg / sw); path(c, FLINE, '#d8492f', null, 0); c.restore(); });
    want(c, x, FY, sw, wk, i && g < w ? 4 : 5, i && g < w); });
  if (o.key !== 0) alpha(c, clamp((t - T.w[0]) / .35), () => { rect(c, 98, 76, 344, 58, 12, CREAM, INK, 5); dash(c, [11, 9], () => line(c, [[116, 105], [170, 105]], WANT, 6)); text(c, "Target size", 304, 107, { s: 34, w: 900, c: WANT }); });
}
add({ id: 'bad', lines: ['l4'], tr: 'push', pre: .9, post: 1.5, sfx: s => [['pop', .45, .5], ['pop', .7, .5], ['boing', s.m('l4', 1), .5], ['boing', s.m('l4', 3), .5]], draw(c, u) {
  const t = u.t, a = u.m('l4', 1), b = u.m('l4', 3); pair(c, t, [OLD[1], OLD[2]], { k: [out((t - .35) / .4), out((t - .55) / .4)], w: [u.a('l4') + .1, u.a('l4') + .3], n: [a, b] }, { tint: 1, face: i => t > (i ? b : a) ? 'sad' : 'smile', boss: { mood: t < a ? 'smile' : 'worry', look: [t < a ? 0 : t < u.m('l4', 2) ? -.8 : .8, .6] } });
  lab(c, 82, 428, "Too big", { s: pop(t, a), fs: 32, w: 144, c: RED, tc: '#fff6e2' }); const q = seg(t, b + .15, b + .4); if (q > 0) { const y = lerp(300, 398, q); for (const [k, w] of [[INK, 17], [LESSD, 8]]) { line(c, [[412, 300], [412, y]], k, w); line(c, [[400, y - 13], [412, y], [424, y - 13]], k, w); } } lab(c, 420, 286, "Too small", { s: pop(t, b), fs: 34, w: 190, c: LESSD, tc: '#fffdf0' }); } });

// ---------- 4. 칸은 맞게 눌렀는데 왜? ----------
const cells = (c, x, y, n, s = 1, w = 86) => at(c, x, y, s, 0, () => { rect(c, -w / 2, -57, w, 114, 8, '#fffdf4', null); c.save(); c.beginPath(); c.roundRect(-w / 2, -57, w, 114, 8); c.clip(); c.fillStyle = '#ffcf57'; c.fillRect(-w / 2, -57, w, 38 * n); c.restore(); for (const i of [1, 2]) line(c, [[-w / 2, -57 + 38 * i], [w / 2, -57 + 38 * i]], INK, 4); rect(c, -w / 2, -57, w, 114, 8, null, INK, 5); [1, 2, 3].forEach(i => text(c, i + "", 0, -76 + 38 * i + 1, { s: 30, w: 900, c: n >= i ? INK : '#8b7765' })); });
const check = (c, x, y, k, s = 1) => { if (k > 0) at(c, x, y, k * s, 0, () => { circ(c, 0, 0, 27, GRN, INK, 5); path(c, 'M-12 0L-3 10L13 -10', null, '#fffdf0', 8); }); };
add({ id: 'why', lines: ['l5'], tr: 'push', pre: .5, post: 1.2, sfx: s => [['pop', s.m('l5', 0), .6], ['pop', s.m('l5', 0) + .25, .6], ['boing', s.m('l5', 1), .5]], draw(c, u) {
  const t = u.t, m = u.m('l5', 0), w = u.m('l5', 1); A.plain(c, '#cfdccb', '#8fa693'); who(c, 'boss', { x: 270, y: 958, s: 2.5, t, mood: 'think', look: [t < m ? 0 : t < m + .4 ? -.7 : t < w ? .7 : 0, -.7], tilt: .07 * seg(t, w, w + .5), handL: [-46, -50], handR: [22, -106] }); desk(c, 756, 40);
  [[112, "Small", 1], [428, "Big", 2]].forEach(([x, s, n], i) => { rect(c, x - 96, 92, 192, 218, 18, CREAM, INK, 6); text(c, s, x, 126, { s: 37, w: 900 }); cells(c, x - 18, 226, n, 1.06); check(c, x + 62, 226, pop(t, m + i * .25)); });
  if (t > w) A.mark(c, 270, 206, 2.1 * pop(t, w), 0, '?'); } });

// ---------- 5. 이유: 나와야 하는 양과 실제로 나온 양 ----------
const equal = (c, k, bad) => { if (k <= 0) return; at(c, 270, 548, k, 0, () => { for (const y of [-15, 15]) { line(c, [[-28, y], [28, y]], INK, 21); line(c, [[-28, y], [28, y]], '#fffdf4', 10); } if (bad > 0) { const X = lerp(30, -30, bad), Y = lerp(-46, 46, bad); line(c, [[30, -46], [X, Y]], INK, 23); line(c, [[30, -46], [X, Y]], RED, 13); } }); };
const side = (c, x, k, s, draw) => { if (k > 0) at(c, x, 548, k, 0, () => { rect(c, -98, -138, 196, 276, 18, CREAM, INK, 6); at(c, 0, -18, 1, 0, draw); s.forEach((q, i) => text(c, q, 0, 60 + i * 38, { s: 30, w: 900 })); }); };
const drip = c => { path(c, 'M0 -92C26 -54 40 -34 40 -10C40 14 22 28 0 28C-22 28 -40 14 -40 -10C-40 -34 -26 -54 0 -92Z', DOUGH, INK, 6); path(c, 'M-22 -10C-22 4 -14 12 -4 14', null, '#ffffff', 7); };
add({ id: 'cups', lines: ['l6', 'l7', 'l8', 'l9'], tr: 'push', pre: .6, gap: 1.1, post: 1.7, sfx: s => { const a = s.m('l6', 0), b = Math.max(s.m('l6', 1), a + .6), T1 = s.m('l8', 0), T2 = s.m('l9', 0); return [['pop', a, .6], ['pop', b, .6], ['crack', b + .55, .5], ['pop', s.m('l7', 1), .6], ['pop', s.m('l7', 3), .6], ['step', T1, .6], ['boing', Math.max(s.m('l8', 1), T1 + 1.15), .5], ['step', T2, .6], ['boing', Math.max(s.m('l9', 1), T2 + 1.4), .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l6', 0), b = Math.max(u.m('l6', 1), a + .6), A7 = u.a('l7'), off = seg(t, A7 - .55, A7 - .2), up = seg(t, A7 - .35, A7 + .15), T = [0, u.m('l8', 0), u.m('l9', 0)], A8 = u.a('l8'), A9 = u.a('l9');
  const kx = lerp(lerp(above(2), above(1), seg(t, A8 - .5, A8 + .2)), above(2), seg(t, A9 - .75, A9 - .15)), n = push(t, T[1], 1, .4, .7) + push(t, T[2], 2, .7, .8), wk = [0, u.m('l7', 1), u.m('l7', 3)], tn = [0, Math.max(u.m('l8', 1), T[1] + 1.15), Math.max(u.m('l9', 1), T[2] + 1.4)], arm = seg(t, A8 - .1, T[1]);
  A.wall(c); bench(c);
  if (off < 1) alpha(c, 1 - off, () => { side(c, 118, pop(t, a), ['How far', 'he pressed'], () => { for (const i of [0, 1, 2]) rect(c, -34, -92 + 38 * i, 68, 38, 4, i < 2 ? '#ffcf57' : '#fffdf4', INK, 5); }); side(c, 422, pop(t, b), ['How much', 'came out'], () => drip(c)); equal(c, pop(t, b + .2), seg(t, b + .55, b + .85)); });
  if (up > 0) { alpha(c, up, () => text(c, "Notches", 84, 749, { s: 30, w: 900, c: CREAM, line: INK, lw: 10 })); for (const i of [1, 2]) guide(c, 20 * i, POS(i), seg(t, wk[i] - .2, wk[i] + .1));
    for (const i of [1, 2]) { const P = i === 2 ? [T[i] + .15, T[i] + 1.15] : [T[i] + .15, T[i] + .9], g = OLD[i] * clamp((t - P[0] - .16) / (P[1] - P[0])); cup(c, POS(i), { op: up, g, want: 20 * i, wk: seg(t, wk[i], wk[i] + .4), tint: seg(t, tn[i], tn[i] + .3), num: g >= OLD[i] ? pop(t, P[1] + .3) : 0 }); flow(c, POS(i), SPY, BY - g * G + 5, t, ...P); kan(c, i, up * bump(t, u.m('l7', i * 2 - 2)), t > T[i]); gram(c, 20 * i, pop(t, wk[i])); }
    const L = pop(t, wk[1]); if (L > 0) at(c, 463, 452, L, 0, () => { rect(c, -66, -64, 132, 126, 12, CREAM, INK, 5); dash(c, [10, 8], () => line(c, [[-40, -41], [40, -41]], WANT, 5)); text(c, "Target", 0, -9, { s: 28, w: 900, c: WANT }); text(c, "amount", 0, 27, { s: 28, w: 900, c: WANT }); });
    lab(c, POS(1), 534, "More", { s: pop(t, tn[1]), fs: 28, w: 86, c: RED, tc: '#fff6e2' }); lab(c, POS(2), 464, "Less", { s: pop(t, tn[2]), fs: 28, w: 86, c: LESSD, tc: '#fffdf0' }); }
  shelf(c); kettle(c, { x: kx, y: KTY, s: KS, fs: KF, n }); if (arm > 0) topArm(c, kx, n, arm); } });

// ---------- 6. 살 때를 떠올린다: 나오는지만 보았다 ----------
add({ id: 'bought', lines: ['l10', 'l11'], tr: 'push', pre: .6, gap: 1, post: 1.6, sfx: s => [['pop', s.a('l10'), .6], ['step', s.m('l10', 1), .5], ['pen', s.m('l10', 2), .7], ['pop', s.m('l11', 0), .5]], draw(c, u) {
  const t = u.t, k = u.a('l10') - .1, a = u.m('l10', 1) - .2, b = u.m('l10', 2), d = u.m('l11', 0), e = u.m('l11', 1), p = out((t - k) / .4), n = push(t, a, 1, .4, 1.3), nod = t > b ? Math.abs(Math.sin(clamp((t - b) / .9) * TAU)) : 0, f = [a + .15, a + 1.6];
  A.mind(c, t, '#d6e1d1', '#9db3a0'); who(c, 'boss', { x: 86, y: 859, s: 1.26, t, mood: t < d ? 'think' : 'worry', look: [t < d ? .3 : .8, t < d ? -.8 : -.1], handL: [-40, -60], handR: [40, -60] });
  if (p > 0) { circ(c, 112, 543, 11 * Math.min(1, p), CREAM, INK, 5); circ(c, 98, 565, 7 * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 295, p, 0, () => { c.translate(-270, -295);
    const cloud = [[270, 295, 226, 208], [92, 230, 76, 94], [92, 380, 78, 96], [448, 230, 76, 94], [448, 380, 78, 96], [180, 126, 112, 62], [354, 122, 122, 64], [180, 470, 112, 54], [360, 470, 116, 54]]; for (const [x, y, w, h] of cloud) circ(c, x, y, [w, h], null, INK, 12); for (const [x, y, w, h] of cloud) circ(c, x, y, [w, h], CREAM, null);
    lab(c, 270, 98, "The day he bought it", { fs: 34, c: C.goldL });
    const bs = 1.5, bx = 118, by = 540, S = .86, kx = 272, ky = 312, hx = kx - 4, hy = ky + KN(n) * S - 13, tx = kx + TX * S; c.save(); c.beginPath(); c.rect(0, 0, 540, 470); c.clip(); who(c, 'boss', { x: bx, y: by + nod * 7, s: bs, t, mood: t > a + .3 ? 'happy' : 'smile', look: [.8, .3], handR: [16, -72], handL: [-40, -60], back: 'R' }); c.restore();
    for (const x of [222, 322]) line(c, [[x, 374], [x, 468]], INK, 15), line(c, [[x, 374], [x, 468]], C.woodL, 6); rect(c, 208, 366, 128, 14, 5, C.woodL, INK, 5); rect(c, 40, 468, 460, 15, 6, C.woodL, INK, 5.5);
    at(c, tx + 6, 466, .62, 0, () => { bowl(c, 0, 0, clamp((t - f[0] - .2) / 1.3)); }); flow(c, tx, ky + TY * S, 428, t, ...f, 12); kettle(c, { x: kx, y: ky, s: S, n, fs: 29, shadow: 0 }); presser(c, bx + 38.8 * bs - 4, by - 100 * bs + nod * 7, 250, 330, hx, hy, 24); }); }
  desk(c, 782, 40); rect(c, 192, 566, 336, 200, 16, CREAM, INK, 6);
  [[['Does batter', 'come out?'], 616], [['How much', 'comes out?'], 714]].forEach(([s, y], i) => { if (i && t > d) { c.save(); c.beginPath(); c.roundRect(195, 569, 330, 194, 13); c.clip(); rect(c, 195, 667, 330, 100, 0, '#ffeeb8', null); c.restore(); } rect(c, 205, y - 22, 44, 44, 8, '#fffdf8', INK, 5.5); s.forEach((q, j) => text(c, q, 272, y - 17 + j * 36, { s: 32, w: 900, a: 'left' })); });
  line(c, [[198, 665], [522, 665]], '#d9cdb0', 4); const q = clamp((t - b) / .3); if (q > 0) { const m = Math.min(1, q * 2.4), v = clamp(q * 2.4 - 1); line(c, [[213, 616], [lerp(213, 225, m), lerp(616, 630, m)], ...(v > 0 ? [[lerp(225, 249, v), lerp(630, 596, v)]] : [])], '#4d8a5c', 11); }
  if (t > e) dash(c, [9, 8], () => rect(c, 199, 686, 56, 56, 12, null, RED, 5 * Math.min(1, pop(t, e)))); } });

// ---------- 7. 다른 주전자를 1칸, 2칸, 3칸 눌러 본다 ----------
const order = m => { const a = m[0], b = Math.max(m[1], a + 1.5), d = Math.max(m[2], b + 1.65); return [0, a, b, d]; };
const reads = (T, m) => { const a = Math.max(m[0], T[3] + 1.5), b = Math.max(m[1], a + .35), d = Math.max(m[2], b + .35); return [a, b, d]; };
function trio(c, t, T, o) {                                                                           // 칸마다 새 컵 하나씩. T: 누르는 때
  const n = push(t, T[1], 1, .35, .45) + push(t, T[2], 2, .5, .5) + push(t, T[3], 3, .65, .55), P = i => [T[i] + .15, T[i] + [0, .7, .95, 1.2][i]];
  for (const i of [1, 2, 3]) guide(c, 20 * i, POS(i), o.wk);
  for (const i of [1, 2, 3]) { const p = P(i), k = clamp((t - p[0] - .16) / (p[1] - p[0])), g = k >= 1 ? NEW[i] : NEW[i] * k; cup(c, POS(i), { g, want: 20 * i, wk: o.wk, dy: o.dy || 0, num: o.num?.[i] || 0 }); flow(c, POS(i), SPY, BY - g * G + 5, t, ...p); kan(c, i, o.kb?.[i] ?? 1, t > T[i], o.ky, o.kf); gram(c, 20 * i, o.gk ? o.gk[i] : o.wk); }
  return { n, kx: lerp(lerp(o.from ?? above(1), above(1), o.go ?? 1), above(3), (seg(t, T[2] - .42, T[2] - .02) + seg(t, T[3] - .42, T[3] - .02)) / 2) };
}
add({ id: 'test', lines: ['l12', 'l13'], tr: 'push', pre: .6, gap: 1.9, post: 1.3, sfx: s => { const T = order([1, 2, 3].map(i => s.m('l12', i))); return [['slide', s.a('l12') + .3, .5], ['ding', s.m('l12', 0) + .2, .5], ...[1, 2, 3].map(i => ['step', T[i], .6]), ...reads(T, [0, 1, 2].map(i => s.m('l13', i))).map(x => ['pop', x, .6])]; }, draw(c, u) {
  const t = u.t, A2 = u.a('l12'), D = u.m('l12', 0), T = order([1, 2, 3].map(i => u.m('l12', i))), L = reads(T, [0, 1, 2].map(i => u.m('l13', i))), go = seg(t, A2 + .2, A2 + .8), come = seg(t, D - .3, D + .35);
  A.wall(c); bench(c); const r = trio(c, t, T, { wk: 1, num: [0, ...L.map(x => pop(t, x))], gk: [0, ...L.map(x => bump(t, x, .12))] });
  text(c, "Batter", 12, 450, { s: 32, w: 900, a: 'left' }); text(c, "Notches", 84, 749, { s: 30, w: 900, c: CREAM, line: INK, lw: 10 });
  shelf(c); if (go < 1) kettle(c, { x: above(2) + go * -460, y: KTY, s: KS, fs: KF, n: 0 }); if (come > 0) { const x = lerp(700, r.kx, come); kettle(c, { x, y: KTY, s: KS, fs: KF, n: r.n, neo: 1 }); if (t < T[1] - .1) stars(c, x + 26, SY - 10, t, D + .35, 84, 74); const arm = seg(t, D + .2, T[1]) * (1 - seg(t, T[3] + 1.8, T[3] + 2.2)); if (arm > 0) topArm(c, x, r.n, arm); }
  } });

// ---------- 8. 주전자를 바꾼다, 그리고 다시 구운 붕어빵 ----------
add({ id: 'swap', lines: ['l14'], tr: 'push', pre: .5, post: 1.1, sfx: s => [['slide', s.a('l14') - .1, .4], ['ding', s.m('l14', 0) + .35, .7]], draw(c, u) {
  const t = u.t, a = u.a('l14') - .1, m = u.m('l14', 0), go = seg(t, a, a + .7), come = seg(t, m - .25, m + .35), h = seg(t, m + .35, m + .75);
  shop(c, t, { old: go < 1 ? 1 : 0, kx: 420 * go, neo: come > 0 ? 1 : 0, nx: 420 * (1 - come), n: 0, boss: { mood: h > 0 ? 'happy' : 'smile', look: [.9, .1] }, hand: [lerp(206, KX - 4, h), lerp(432, KY + KN(0) - 15, h)], table: () => { mould(c, 132, 20, 0); mould(c, MX, 40, 0); lab(c, 132, 747, "Small", { fs: 32 }); lab(c, MX, 747, "Big", { fs: 32 }); }, over: () => { if (h > 0) stars(c, KX + 40, KY - 10, t, m + .4, 118, 90); } }); } });
add({ id: 'good', lines: ['l15'], tr: 'push', pre: .9, post: 1.4, sfx: s => [['pop', .45, .5], ['pop', .7, .5], ['ding', s.m('l15', 1), .6], ['ding', s.m('l15', 3), .7]], draw(c, u) {
  const t = u.t, a = u.m('l15', 1), b = u.m('l15', 3); pair(c, t, [NEW[1], NEW[2]], { k: [out((t - .35) / .4), out((t - .55) / .4)], w: [u.a('l15') + .1, u.a('l15') + .3], n: [a, b] }, { face: i => t > (i ? b : a) ? 'happy' : 'smile', boss: { mood: t < a ? 'smile' : 'happy', look: [t < a ? 0 : t < u.m('l15', 2) ? -.8 : .8, .6] } });
  check(c, 112, 464, pop(t, a), 1.1); check(c, 456, 360, pop(t, b), 1.1); } });

// ---------- 9. 이름 붙이기 ----------
const thrice = u => { const a = u.a('l16') - .75, N = u.m('l16', 2), b = Math.max(u.m('l16', 0), a + 1.5); return [0, a, b, Math.max(b + 1.5, Math.min(Math.max(b + 1.65, u.m('l16', 1) + 1.6), N - 1.9))]; };   // 이름이 나오기 전에 세 번을 다 누른다
add({ id: 'name', lines: ['l16', 'l17'], tr: 'push', pre: 1.35, gap: .9, post: 3.8, sfx: s => { const N = s.m('l16', 2), T = thrice(s); return [...[1, 2, 3].map(i => ['step', T[i], .5]), ['whoosh', N - .1, .3], ['tada', N, .9], ...[0, 1, 2].map(i => ['pop', s.m('l17', 1) + i * .4, .5])]; }, draw(c, u) {
  const t = u.t, N = u.m('l16', 2), T = thrice(u), W = u.m('l17', 1), k = seg(t, N - .45, N), F = [0, 1, 2].map(i => W + i * .4), dg = seg(t, N + .5, N + 1.3);
  A.paper(c);
  line(c, [[64, BY + 3], [520, BY + 3]], INK, 5.5); text(c, '0', 40, BY - 13, { s: 29, w: 900, c: WANT }); lab(c, POS(0), 731, "0", { fs: 29 }); text(c, "Notches", 271, 774, { s: 28, w: 900 }); text(c, "Batter", 12, 450, { s: 32, w: 900, a: 'left' });
  const r = trio(c, t, T, { wk: 1, ky: 731, kf: 29, kb: [1, ...F.map(f => bump(t, f, .2, .5))], num: [0, 1, 2, 3].map(i => t > T[i] + 1.4 ? i ? bump(t, F[i - 1], .12, .5) : 1 : 0) });
  if (dg > 0) { const X = lerp(POS(0), POS(3), dg), Y = lerp(BY, BY - 60 * G, dg); line(c, [[POS(0), BY], [X, Y]], '#fffaf0', 12); dash(c, [15, 11], () => line(c, [[POS(0), BY], [X, Y]], WANT, 7)); circ(c, POS(0), BY, 8, WANT, INK, 4); }
  if (k < 1) { shelf(c, 1 - k); alpha(c, 1 - k, () => kettle(c, { x: r.kx, y: KTY, s: KS, fs: KF, n: r.n, neo: 1, shadow: 0 })); topArm(c, r.kx, r.n, 1 - k); }
  if (t > N) at(c, 270, 122, pop(t, N, .35), 0, () => { text(c, 'Dynamic', 0, -36, { s: 68, w: 900, c: C.goldL, line: INK, lw: 17 }); text(c, 'Characteristic', 0, 36, { s: 68, w: 900, c: C.goldL, line: INK, lw: 17 }); });
  alpha(c, seg(t, N + 1.2, N + 1.6), () => ["When he presses twice as far,", "twice as much should come out"].forEach((s, i) => text(c, s, 270, 250 + i * 45, { s: 31, w: 900 }))); } });

(window.QS ??= {})['E08'] = { name: "Why is the small one too big?", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E08, window.QS_TIME.E08), s = pl.shots.find(x => x.id === 'bad'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 8', 540, 220); fit("Why is the small", 366, 124, '#33291f'); fit("one too big?", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -230); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 2.9); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Dynamic characteristic", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'bad'], ['night', 'bad', 'cups', { gain: .6 }], ['think', 'cups', 'bought'], ['night', 'bought', 'test', { gain: .5 }], ['warm', 'test', 'name'], ['outro', 'name', 'end']],
  poster: c => { pair(c, 6, [OLD[1], OLD[2]], { k: [1, 1], w: [0, 0], n: [0, 0] }, { key: 0, tint: 1, face: () => 'sad', boss: { mood: 'worry' } }); title(c); } };
})();

(window.QS_TIME??={})["E08"]={"l1":{"d":5.958,"m":[2.65,5.958],"k":[1.45,3.25,4.32,5.31],"e":"039931971048776667514355322221456654200039521114430000254210333211444443100000002767323863764332100000000001346543332100"},"l2":{"d":5.1,"m":[2.21,3.87,5.1],"k":[1.22,2.97,4.29,4.66],"e":"0377984283342036541254442333555332100000000000220069754542210266212330000000000047799337774630043333320"},"l3":{"d":5.5,"m":[3.31,5.5],"k":[2.27,3.5,4.6],"e":"013894224799986777655521114541013662105556555335455444301100000000004424783876655210000000000116766654311232110"},"l4":{"d":4.218,"m":[2.21,4.218],"k":[0.23,1.2,2.43,3.5],"e":"0244933498777768886567111684366665320000000002786202893366655421004401146321365555442"},"l5":{"d":2.53,"m":[1.13,2.53],"k":[0.56,2.15],"e":"038116852035456414554542354621332110000148557997420"},"l6":{"d":4.289,"m":[2,3.52,4.289],"k":[2.04,3.56],"e":"01557735877779962153321365412210000000000781069865720266531023353345411455421035555530"},"l7":{"d":4.452,"m":[2.64,4.452],"k":[0.07,1.44,2.89,3.8],"e":"025999767621242120364033363110234423433233210000000000576016776543023320000004868354221100"},"l8":{"d":3.563,"m":[1.51,3.563],"k":[1.55,2.43],"e":"028810471672043105552685000000059997667310477525555434411366533454444210"},"l9":{"d":3.011,"k":[0.4,1.5],"e":"0288510118989875215653205553233444211234200058784465443332110"},"l10":{"d":4.123,"m":[1.43,2.65,4.123],"k":[0.62,1.81,3.84],"e":"02799947873364420465325640000064367732555540177656400145444113422024444313411143200"},"l11":{"d":2.947,"m":[2.08,2.947],"k":[0.88,2.3],"e":"01565300000000000247983117777751000000000006877775921167640"},"l12":{"d":5.417,"m":[2.36,5.417],"k":[0.99,2.4,3.4,4.63],"e":"0018998642631147866777493331054422332000000000004878788411100000000019877731785110000000000004676655412443100"},"l13":{"d":3.088,"k":[0.83,1.4,2.28],"e":"04708864539974001157777640000047756430004553126521432333344210"},"l14":{"d":1.643,"k":[1.21],"e":"012988777655464216210445542333320"},"l15":{"d":4.124,"m":[2.29,4.124],"k":[0.42,1.51,2.59,3.79],"e":"02676673421148997566544220342111156654332000000444432105733443333311000035326988410"},"l16":{"d":8.787,"m":[2.24,4.07,6.52,8.787],"k":[0.95,2.28,7.39],"e":"02899850287249952101277423210576532100000000001677246356651114200444444310000000003597279610765111552211355443233200333211110000000451015766511044135544445441002442013333111210"},"l17":{"d":4.61,"m":[1.8,2.9,4.61],"k":[0.3,2.94],"e":"026958753221699722621035441244431000013656510145433445420023320332123420003443231013311221100"}};
