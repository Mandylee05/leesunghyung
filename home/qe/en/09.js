/* Episode 9 in English for a Short. Made from ep/09.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "Mr. Kim wanted to/cook his fish-shaped|pastries better,|and win/*more customers*.", say: "Mister Kim wanted to ^cook his fish-shaped pastries better, and win ^more customers." },
  l2: { w: 'n', t: "So he compared/Grandma’s pastries,|from the next stall,|with his own,/*10 of each*.", say: "So he compared ^Grandma's pastries, from the next stall, with ^his own, ^ten of each." },
  l3: { w: 'n', t: "He counted/*the badly burnt ones*.|Each stall/had just *one*.", say: "He counted ^the badly burnt ones. Each stall had just ^one." },
  l4: { w: 'n', t: "But *far more people*/went to Grandma’s.", say: "But ^far more people went to Grandma's." },
  l5: { w: 'n', t: "The number/of badly burnt ones|was the same,/so why?", say: "The number of badly burnt ones was ^the same, so ^why?" },
  l6: { w: 'n', t: "The reason was/that his stall had|many *slightly burnt*/pastries.", say: "The reason was that ^his stall had many ^slightly burnt pastries." },
  l7: { w: 'n', t: "But he counted only/*the badly burnt ones*.", say: "But he ^counted only ^the badly burnt ones." },
  l8: { w: 'n', t: "Slightly burnt ones/seemed fine to him,|so he *skipped* them.", say: "^Slightly burnt ones seemed fine to him, so he ^skipped them." },
  l9: { w: 'n', t: "So *the real*/*difference*|was in something/he never counted.", say: "So ^the real difference was in something he ^never counted." },
  l10: { w: 'n', t: "This time, he counted/*the well-cooked ones*|first, then added/the other groups,|one at a time.", say: "This time, he counted ^the well-cooked ones first, then ^added the other groups, one at a time." },
  l11: { w: 'n', t: "First,/the well-cooked ones.|Grandma had/*8* of them,|and he had *4*.", say: "First, ^the well-cooked ones. Grandma had ^eight of them, and he had ^four." },
  l12: { w: 'n', t: "Next, he added the/slightly burnt ones.|Now both had *9*.", say: "Next, he added ^the slightly burnt ones. Now both had ^nine." },
  l13: { w: 'n', t: "Last, he added/the badly burnt ones,|and both had *10*.", say: "Last, he added ^the badly burnt ones, and both had ^ten." },
  l14: { w: 'n', t: "Step by step,/he saw it.|The difference was in/*the well-cooked ones*.", say: "^Step by step, he saw it. The difference was in ^the well-cooked ones." },
  l15: { w: 'n', t: "Too many of his/were slightly burnt,|so he needed to *bring*/*that number down*.", say: "Too many of his were ^slightly burnt, so he needed to ^bring that number down." },
  l16: { w: 'n', t: "To keep them/from burning,|he took them out/*a little earlier*.", say: "To keep them from ^burning, he ^took them out ^a little earlier." },
  l17: { w: 'n', t: "More pastries/came out just right,|and *more people*/came to his stall.", say: "^More pastries came out just right, and ^more people came to his stall." },
  l18: { w: 'n', t: "Comparing this way,|starting/from the best|and adding step/by step, is called|*accumulation*/*analysis*.", say: "Comparing this way, starting from ^the best and ^adding step by step, is called ^accumulation analysis." },
};
const RED = '#c9553d', GRN = '#6f9c78', CREAM = '#fffaf0', RAWD = -.9, SOSO = -.4;
const mix3 = (a, b, d, k) => k < 0 ? mix(b, a, -k) : mix(b, d, k);
const flame = (c, x, y, s, o = {}) => at(c, x, y, s, o.lean || 0, () => {
  const t = o.t || 0, w = Math.sin(t * 11 + (o.seed || 0)) * .05; c.scale(1 - w, 1 + w); if (o.flip) c.scale(-1, 1);
  path(c, 'M0 0C-32 0 -38 -28 -26 -48C-22 -38 -16 -36 -12 -40C-16 -62 -4 -76 6 -90C6 -72 18 -62 23 -50C27 -54 27 -60 26 -66C44 -42 38 0 0 0Z', '#e8743b', INK, o.lw || 5);
  path(c, 'M1 -5C-19 -5 -21 -24 -11 -35C-8 -28 -4 -30 -1 -43C5 -32 19 -30 18 -17C17 -9 10 -5 1 -5Z', '#ffd260', null, 0); if (o.flip) c.scale(-1, 1);
  if (o.face) alpha(c, o.face, () => { const e = o.mood || 'smile', lk = o.look || [0, 0];
    if (e === 'happy') path(c, 'M-14 -20Q-9 -28 -4 -20M4 -20Q9 -28 14 -20', null, INK, 4); else if (e === 'huff') { path(c, 'M-15 -26L-5 -22M5 -22L15 -26', null, INK, 4.4); circ(c, -9 + lk[0] * 2, -17, 3, INK, null); circ(c, 9 + lk[0] * 2, -17, 3, INK, null); } else for (const k of [-1, 1]) circ(c, k * 9 + lk[0] * 3, -20, 4, INK, null);
    path(c, e === 'happy' ? 'M-6 -13Q0 -5 6 -13Z' : e === 'huff' ? 'M-5 -7Q0 -12 5 -7' : 'M-5 -12Q0 -7 5 -12', e === 'happy' ? '#8f3f30' : null, INK, 3.6); });
});
const FBODY = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z', FTAIL = 'M0 -24C-10 -16 -27 -14 -36 1C-22 8 -8 4 0 -4C8 4 22 8 36 1C27 -14 10 -16 0 -24Z';
const NOTCH = 'M44 -73C29 -78 15 -70 16 -59C3 -57 -2 -41 9 -34C5 -23 16 -13 29 -16', NOTCHC = NOTCH + 'L80 -12L80 -76Z'; let BITE;
const SPOTS = [[-22, -46, 13, 16], [20, -111, 15, 9], [6, -22, 15, 9], [28, -62, 9, 13], [-24, -104, 8, 9], [3, -56, 8, 6]];
function fishy(c, o) {
  const d = clamp(o.done || 0, -1, 1), e = o.face || 'smile', lk = o.look || [0, 0], t = o.t || 0, lw = o.lw || 1, hot = d > .55, sc = mix3('#d2b987', '#a8642c', '#8a7060', d), fe = hot ? '#2c1d15' : INK;
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op); if (o.sq) c.scale(1 + o.sq, 1 - o.sq); if (o.droop) c.transform(1, .06 * o.droop, .16 * o.droop, 1, 0, 0);
    if (o.shadow !== 0) alpha(c, .16, () => circ(c, 0, 2, [32, 6], INK, null));
    c.save(); if (o.bite) { if (!BITE) { BITE = new Path2D(); BITE.rect(-200, -300, 400, 400); BITE.addPath(new Path2D(NOTCHC)); } c.clip(BITE, 'evenodd'); }
    const g = c.createLinearGradient(0, -122, 0, 0); g.addColorStop(0, mix3('#fffaea', '#fbd488', '#6e5748', d)); g.addColorStop(.5, mix3('#f7ecca', '#eeab52', '#4a362b', d)); g.addColorStop(1, mix3('#ead9ad', '#cf8439', '#38281f', d));
    path(c, FTAIL, g, INK, 5 * lw); path(c, 'M-20 -4L-10 -11M20 -4L10 -11', null, sc, 3 * lw);
    const wig = Math.sin(t * 3 + (o.seed || 0)) * .12 * (o.stiff ? 0 : 1), up = o.arms || 0;
    for (const k of o.noArm ? [] : o.bite ? [-1] : [-1, 1]) at(c, k * 29, -58, 1, k * (-.5 + wig - up * 1.5 + (o.droop || 0) * .5), () => path(c, k < 0 ? 'M2 -7C-14 -12 -22 -4 -20 4C-14 10 -4 8 2 5Z' : 'M-2 -7C14 -12 22 -4 20 4C14 10 4 8 -2 5Z', mix3('#efe0b6', '#dd9340', '#443127', d), INK, 4.5 * lw));
    path(c, FBODY, g, INK, 5.5 * lw);
    if (o.patch) { c.save(); c.globalAlpha *= Number(o.patch); c.clip(new Path2D(FBODY)); for (const [x, y, r, q] of [[-24, -48, 12, 15], [18, -108, 13, 9], [6, -26, 13, 8], [27, -58, 9, 12]]) circ(c, x, y, [r, q], '#fbf2d6', '#e3c88f', 2.5); c.restore(); }
    if (o.spot) { c.save(); c.clip(new Path2D(FBODY)); for (const [x, y, r, q] of SPOTS) circ(c, x, y, [r, q], '#6e4327', null); c.restore(); }   // 조금 탄 갈색 얼룩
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
const wisp = (c, x, y, t, a = .6, n = 3, h = 90, w = 24, lw = 9) => A.steam(c, x, y, t, { c: '#7a6b5f', a, n, h, w, lw });
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
const fire = (c, x, y, s, lv, t = 0) => at(c, x, y, s, 0, () => { const m = lerp(.5, 1.02, lv), q = lv * .84; if (lv > .04) for (const k of [-1, 1]) flame(c, k * lerp(18, 54, lv), 0, q, { t, seed: k * 2, lw: Math.min(14, 5 / q) }); flame(c, 0, 0, m, { t, lw: 5 / m }); });
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
function grill(c, x, y, s, lv, t) {
  at(c, x, y, s, 0, () => {
    alpha(c, .16, () => circ(c, 0, 3, [118, 9], INK, null)); glow(c, 0, -40, 80 + lv * 110, '#ff9d4a', .35 + lv * .5);
    for (const q of [-1, 1]) { line(c, [[q * 92, -84], [q * 100, 0]], INK, 15); line(c, [[q * 92, -84], [q * 100, 0]], '#7b6d60', 6.5); }
    rect(c, -80, -10, 160, 12, 5, '#6d5a4b', INK, 5); fire(c, 0, -9, .84, lv, t);
    rect(c, 100, -92, 54, 13, 6, C.woodD, INK, 5); rect(c, -108, -97, 216, 21, 7, '#5d5046', INK, 5.5); if (lv > .3) alpha(c, (lv - .3) * 1.1, () => line(c, [[-92, -82], [92, -82]], '#ff9d4a', 4));
  });
}
const dish = (c, x, y, r) => { alpha(c, .14, () => circ(c, x, y + r * .1, [r * 1.05, r * .24], INK, null)); circ(c, x, y, [r, r * .22], CREAM, INK, 5); circ(c, x, y - 1, [r * .68, r * .12], '#ece2cb', null); };
const desk = (c, y, h = 84) => { rect(c, -20, y, 580, h, 0, C.woodL, INK, 6); rect(c, -20, y + h, 580, 960, 0, C.wood, INK, 6); };
// 화살표. k 만큼 자란다
function arrow(c, x0, y0, x1, y1, k, col, w = 15) {
  if (k <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), X = lerp(x0, x1, k), Y = lerp(y0, y1, k), h = w * 1.9 * Math.min(1, k * 2);
  const sh = (cl, e) => { line(c, [[x0, y0], [X - Math.cos(a) * h, Y - Math.sin(a) * h]], cl, w + e * 2); c.beginPath(); c.moveTo(X, Y); c.lineTo(X - Math.cos(a - .62) * h * 1.5, Y - Math.sin(a - .62) * h * 1.5); c.lineTo(X - Math.cos(a + .62) * h * 1.5, Y - Math.sin(a + .62) * h * 1.5); c.closePath(); paint(c, cl, cl, e * 2 + 3); };
  sh(INK, 5); sh(col, 0);
}
// ---------- 이 편 내내 같은 약속: 한 줄에 열 개. 왼쪽부터 잘 익음(노릇함), 조금 탐(갈색 얼룩), 많이 탐(까맣고 연기) ----------
const NUM = [[8, 1, 1], [4, 5, 1]], GRADE = ["Well cooked", "Slightly burnt", "Badly burnt"], SHOP = ["Grandma", "Mr. Kim"], SC = [C.sageD, C.terra], FS = .72, STEP = 51, X = i => 40.5 + i * STEP, LX = n => 15 + n * STEP;
const gr = (w, i) => i < NUM[w][0] ? 0 : i < NUM[w][0] + NUM[w][1] ? 1 : 2;
const LV = [{ done: 0, face: 'happy' }, { done: .36, spot: 1, face: 'sad' }, { done: 1, face: 'cough' }];
const crumb = (c, lv, o) => { fishy(c, { shadow: 0, noArm: 1, stiff: 1, ...LV[lv], ...o }); if (lv > 1 && o.smoke !== 0) wisp(c, o.x, o.y - 126 * (o.s || 1), (o.t || 0) * .8, .75 * (o.smoke ?? 1), 2, 26 * (o.s || 1) + 8, 12, 6); };
const name = (c, w, x, y, s = 1, fs = 34) => lab(c, x, y, SHOP[w], { s, fs, c: SC[w], tc: '#fff8e8' });
// 붕어빵 한 줄. y 는 쟁반 윗면. pop(i) 나타난 정도, dim(i) 흐린 정도, lift(i) 떠오른 높이, hl 왼쪽부터 밝힌 개수
function row(c, t, w, y, o = {}) {
  alpha(c, .14, () => rect(c, 10, y + 10, 520, 16, 8, INK, null)); rect(c, 8, y - 3, 524, 20, 9, SC[w], INK, 5);
  if (o.hl > 0) rect(c, 11, y - 101, LX(o.hl) - 11, 97, 8, '#ffdf86', null);
  const V = [...Array(10).keys()], one = i => { const k = o.pop ? o.pop(i) : 1; if (k > 0) crumb(c, gr(w, i), { x: X(i), y: y - 4 - (o.lift ? o.lift(i) : 0), s: FS * Math.max(.02, k), t, seed: i * 1.3 + w * 5, lw: 1.1, smoke: k < 1 ? 0 : (o.smoke ?? 1) * (1 - (o.dim ? o.dim(i) : 0)) }); };
  V.filter(i => !(o.lift && o.lift(i) > 0)).forEach(one); V.forEach(i => { const d = o.dim ? o.dim(i) : 0; if (d > 0) alpha(c, d * .74, () => { c.fillStyle = o.vc || '#f7f1e0'; c.fillRect(X(i) - STEP / 2 - (i ? 0 : 5), y - 101, STEP + .5 + (i ? 0 : 5) + (i > 8 ? 5 : 0), 95); }); }); V.filter(i => o.lift && o.lift(i) > 0).forEach(one);
  if (o.name !== 0) name(c, w, w ? 93 : 98, y - 138, o.name ?? 1);
}
const loop = (c, x, y, k, rx = 33, ry = 56) => { if (k <= 0) return; c.beginPath(); c.ellipse(x, y, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, k)); for (const [col, w] of [[INK, 12], [C.goldL, 6]]) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); } };
const two = (c, s, x, y, h, o) => { const i = s.lastIndexOf(' '); text(c, s.slice(0, i), x, y - h / 2, o); text(c, s.slice(i + 1), x, y + h / 2, o); };
const DARK = ['#5b473b', '#fff6e2'], SPOTC = ['#a86c3a', '#fff6e2'];
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Both burned one,", 84, 54, CREAM, 15); F("so who’s better?", 150, 60, C.goldL, 16); };
const shots = [], add = s => shots.push(s), Z = v => Math.max(0, v), CY = 662;

// 맨 앞: 목적. 더 잘 구운 붕어빵 → 늘어난 손님
const goal = (c, t, a, h) => { A.wall(c);
  who(c, 'boss', { x: 270, y: 836, s: 1.72, t, mood: t < a ? 'think' : 'happy', look: [t < h ? -.3 : .4, -.7], handL: [-58, -70], handR: [58, -70] }); A.counter(c, CY + 14);
  const p = pop(t, a - .1); if (p > 0) { for (const [d, r] of [[30, 9], [50, 6]]) circ(c, 270, 402 + d, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 312, p, 0, () => {
    rect(c, -244, -94, 488, 188, 60, CREAM, INK, 6); fishy(c, { x: -152, y: 68, s: 1.16, t, face: 'happy', shadow: 0, arms: .5 }); if (t > a) stars(c, -152, -14, t, a + .15, 62, 40);
    arrow(c, -82, 2, -26, 2, seg(t, h - .35, h), '#7fb088', 15); ['lady', 'man', 'kid'].forEach((n, i) => { const k = pop(t, h + i * .32); if (k > 0) who(c, n, { x: 40 + i * 70, y: 76, s: (n === 'kid' ? .8 : .66) * k, t, seed: i, mood: 'happy', handL: [-30, -70], handR: [30, -70] }); }); }); } };
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1.3, sfx: s => [['pop', s.m('l1', 0) - .05, .7], ...[0, 1, 2].map(i => ['pop', s.m('l1', 1) + i * .32, .5])], draw(c, u) { goal(c, u.t, u.m('l1', 0), u.m('l1', 1)); title(c); } });

// ---------- 두 쟁반을 놓고 보는 탁자. 위가 할머니, 아래가 사장님 ----------
const PS = (b, n) => clamp((n - b - .2) / 9, .045, .11);
const GY = 432, BY = 660, TBL = '#e3c190';
function table(c, t, o) { A.wall(c); who(c, 'boss', { x: 270, y: 352, s: 1.3, t, handL: [-54, -62], handR: [54, -62], ...o.boss }); rect(c, -20, 252, 580, 470, 0, TBL, INK, 6); rect(c, -20, 722, 580, 300, 0, C.wood, INK, 6);
  row(c, t, 0, GY, { vc: TBL, ...o.g }); row(c, t, 1, BY, { vc: TBL, ...o.b }); }
add({ id: 'trays', lines: ['l2', 'l3'], tr: 'push', pre: .5, gap: 1, post: 1.3, sfx: s => { const a = s.m('l2', 0), b = s.m('l2', 1), m = s.m('l3', 0); return [...[0, 3, 6, 9].map(i => ['pop', a + i * .11, .45]), ...[0, 3, 6, 9].map(i => ['pop', b + i * PS(b, s.m('l2', 2)), .45]), ['ding', s.m('l2', 2) + .1, .5], ['pen', m, .6], ['pop', s.m('l3', 1), .7]]; }, draw(c, u) {
  const t = u.t, a = u.m('l2', 0), b = u.m('l2', 1), n = u.m('l2', 2), A3 = u.a('l3'), m = u.m('l3', 0), h = u.m('l3', 1), P = (q, st = .11) => i => { const v = (t - q - i * st) / .28; return v <= 0 ? 0 : back(clamp(v)); }, D = i => i < 9 ? seg(t, m - .1, m + .3) : 0;
  const lk = t < a ? 0 : t < n + .6 ? Math.sin((t - a) * 1.7) * .7 : 0;
  table(c, t, { boss: { mood: t < n ? 'smile' : 'think', look: [t < m ? lk : .8, .8] }, g: { pop: P(a), dim: D }, b: { pop: P(b, PS(b, n)), dim: D } });
  const off = 1 - seg(t, A3 - .3, A3); for (const [y, w] of [[GY, 0], [BY, 1]]) { lab(c, 416, y - 138, "10", { s: pop(t, n + w * .12) * off, fs: 36 }); loop(c, X(9), y - 52, (t - m - w * .1) / .45); lab(c, 332, y - 138, "Badly burnt: 1", { s: pop(t, h + w * .12), fs: 32, w: 250, c: DARK[0], tc: DARK[1] }); } } });

// ---------- 골목의 두 가게 ----------
const PEOPLE = [['man'], ['aunt'], ['student'], ['lady'], ['kid'], ['man', '#8a7258'], ['girl'], ['student', '#a8735e'], ['aunt', '#7c8f6c'], ['lady', '#8f7f58'], ['man', '#6f7f8a'], ['girl', '#b98a4a']];
const folk = (c, i, x, t, o = {}) => who(c, PEOPLE[i][0], { x, y: FY(0), s: { girl: .72, kid: .7 }[PEOPLE[i][0]] || .67, t, look: [-1, 0], mood: i % 2 ? 'smile' : 'happy', seed: i, handL: [-30, -70], handR: [30, -70], ...(PEOPLE[i][1] ? { top: PEOPLE[i][1] } : {}), ...o });
function street(c, t, o = {}) { A.night(c, t, 610);
  A.shop(c, 136, 620, .83, t, { who: 'granny', c: C.sage, act: { mood: 'smile', eyes: 'arc', handL: [-46, -90 + Math.sin(t * 4) * 4], handR: [48, -86 - Math.sin(t * 4) * 4] } }); A.shop(c, 404, 620, .83, t, { who: 'boss', c: C.terra, face: o.face, act: { handL: [-46, -76], handR: [46, -76], ...o.boss } });
  A.steam(c, 100, 518, t, { a: .5 }); A.steam(c, 372, 518, t + 1, { a: .5 }); name(c, 0, 136, 306); name(c, 1, 404, 306); }
const walk = (c, i, x0, x1, t, v, o) => { const x = Math.max(x1, x0 - Z(t) * v), mv = x > x1; if (x < 600) folk(c, i, x, u0(t), { walk: mv ? (x0 - x) / 66 : undefined, ...o }); }, u0 = t => Z(t) + 3;
// 손님은 앞줄과 뒷줄로 나누어 한 사람씩 모두 보이게 세운다. [x, 뒷줄이면 1]
const GQ = [[76, 1], [45, 0], [138, 1], [107, 0], [169, 0], [200, 1], [231, 0]], BQ = [[352, 0], [414, 0], [383, 1], [445, 1], [476, 0]], FY = b => b ? 706 : 772;
add({ id: 'line', lines: ['l4', 'l5'], tr: 'push', pre: .4, gap: .9, post: 1.4, sfx: s => [...[0, 1, 2, 3, 4].map(i => ['step', .5 + i * .38, .5]), ['boing', s.m('l4', 0) + .1, .4], ['pop', s.m('l5', 0) - .05, .6], ['boing', s.m('l5', 1), .5]], draw(c, u) {
  const t = u.t, m = u.m('l4', 0), e = u.m('l5', 0), q = u.m('l5', 1); street(c, t, { face: t > m ? 'sad' : 'smile', boss: { mood: t < m ? 'smile' : t < e ? 'worry' : 'think', look: [t < 1 ? .6 : -.9, t > e ? -.5 : .3] } });
  for (const b of [1, 0]) { GQ.forEach(([x, q], i) => { if (q === b) walk(c, i, 590 + i * 52, x, t - .1, 360, { y: FY(b) }); }); if (!b) for (let i = 0; i < 2; i++) walk(c, 7 + i, 980 + i * 62, BQ[i][0], t - .1, 360); } A.snow(c, t, 34, .7);
  const k = pop(t, e - .1); if (k > 0) at(c, 270, 184, k, 0, () => { rect(c, -236, -114, 472, 198, 22, CREAM, INK, 6); for (const d of [-1, 1]) { crumb(c, 2, { x: d < 0 ? -186 : 80, y: 70, s: .98, t, seed: 3, smoke: 0 }); text(c, "1", d < 0 ? -94 : 174, 14, { s: 52, w: 900 }); } text(c, "Badly burnt", 0, -82, { s: 38, w: 900 }); text(c, '=', -8, 20, { s: 76, w: 900, c: C.goldD }); });
  if (t > q) A.mark(c, 270, 462, 1.95 * pop(t, q), .08, '?'); } });

// ---------- 까닭: 조금 탄 것 ----------
add({ id: 'reason', lines: ['l6'], tr: 'push', pre: .5, post: 1.9, sfx: s => { const m = s.m('l6', 1); return [['rise', Z(m - .1), .3, .5], ['pop', m + .2, .7], ['pop', m + 1.5, .5]]; }, draw(c, u) {
  const t = u.t, s = u.m('l6', 0), m = u.m('l6', 1), g = m + 1.3, k = seg(t, m, m + .5), j = seg(t, g, g + .5);
  table(c, t, { boss: { mood: t < m + .2 ? 'think' : 'worry', look: [t < g ? .3 : .7, .8] }, b: { lift: i => gr(1, i) === 1 ? 20 * k : 0, dim: i => gr(1, i) === 1 ? 0 : k }, g: { lift: i => gr(0, i) === 1 ? 20 * j : 0, dim: i => gr(0, i) === 1 && t > g ? 1 - j : seg(t, s - .1, s + .3) } });
  for (const [y, a, n, w] of [[BY, m + .15, 5, 1], [GY, g + .15, 1, 0]]) lab(c, 376, y - 146, `Slightly burnt: ${n}`, { s: pop(t, a), fs: 32, w: 284, c: SPOTC[0], tc: SPOTC[1] }); } });

// ---------- 사장님의 공책: 많이 탄 것만 ----------
const NG = 218, NB = 404;
add({ id: 'note', lines: ['l7', 'l8', 'l9'], tr: 'push', pre: .5, gap: .8, post: 1.5, sfx: s => { const a = s.m('l7', 0), b = Math.max(s.m('l7', 1), a + .6); return [['pen', a, .5], ['pen', b, .6], ['pen', b + .6, .6], ['pop', s.m('l8', 0), .5], ['whoosh', s.m('l8', 1), .35], ['boing', s.m('l9', 0), .5], ['pop', s.m('l9', 1), .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l7', 0), b = Math.max(u.m('l7', 1), a + .6), d = u.m('l8', 0), e = u.m('l8', 1), f = u.m('l9', 0), g = u.m('l9', 1), un = seg(t, g - .1, g + .3), only = seg(t, a - .1, a + .3), lit = seg(t, d - .1, d + .3) * (1 - seg(t, e, e + .5)), wr = t > a - .25 && t < b + 1.15;
  A.wall(c); const D = w => i => { const v = gr(w, i); return v === 2 ? Math.max(lit * .999, un) : v === 1 ? only * (1 - lit) * (1 - un) : only * (1 - un); };
  who(c, 'boss', { x: 126, y: 838, s: 1.5, t, mood: t < d ? 'determined' : t < e + .3 ? 'smile' : t < f ? 'calm' : t < g ? 'think' : 'worry', look: lit > .3 || un > .3 ? [.5, -.8] : [.8, t < f ? .4 : .2], tilt: .11 * seg(t, f - .2, f + .3), handL: t > e - .3 && t < e + .9 ? [-58, -112 + Math.sin((t - e) * 13) * 10] : [-46, -66], handR: wr ? [60, -84] : [52, -70] }); A.counter(c, 750);
  row(c, t, 0, NG, { dim: D(0), vc: '#ecd09a' }); row(c, t, 1, NB, { dim: D(1), vc: '#ecd09a' });
  for (const y of [NG, NB]) alpha(c, 1 - Math.max(lit, un) * .8, () => loop(c, X(9), y - 52, (t - a) / .45));
  if (lit > 0) for (const y of [NG, NB]) lab(c, 376, y - 138, "Slightly burnt", { s: pop(t, d) * lit, fs: 32, w: 244, c: SPOTC[0], tc: SPOTC[1] });
  // 공책
  at(c, 386, 612, 1, .02, () => { rect(c, -136, -138, 272, 274, 12, CREAM, INK, 6); for (let i = 0; i < 6; i++) circ(c, -110 + i * 44, -138, 7, C.woodD, INK, 3.5); for (const y of [-52, 22, 96]) line(c, [[-116, y], [116, y]], '#d9cfb4', 3);
    
    { const k = clamp((t - a) / .45); if (k > 0) { c.save(); c.beginPath(); c.rect(-130, -116, 260 * k, 64); c.clip(); text(c, "Badly burnt", 0, -84, { s: 41, w: 900 }); c.restore(); } } [[-10, b, 0], [64, b + .6, 1]].forEach(([y, q, i]) => { const k = clamp((t - q) / .35); if (k <= 0) return; c.save(); c.beginPath(); c.rect(-130, y - 32, 260 * k, 64); c.clip(); text(c, SHOP[i], -45, y, { s: 34, w: 900, c: SC[i] }); text(c, "1", 74, y, { s: 46, w: 900 }); c.restore(); }); });
  if (wr) { const W = [[a, .45, 270, 536, 220], [b, .35, 270, 612, 206], [b + .6, .35, 270, 686, 206]], i = t < b - .15 ? 0 : t < b + .45 ? 1 : 2, [q, d1, x0, y0, w] = W[i], k = ease(clamp((t - q) / d1)), px = x0 + w * k, py = y0 + Math.sin(k * 26) * 5; at(c, px, py + 10, 1, 2.6, () => { rect(c, -7, -56, 14, 48, 3, C.goldL, INK, 4); path(c, 'M-7 -12L0 4L7 -12Z', '#f1dcb0', INK, 3.5); }); }
  if (t > f) A.mark(c, 128, 478, 1.12 * pop(t, f), .12, '?'); } });

// ---------- 잘 익은 것부터 차례로 더해 세기 ----------
const HG = 440, HB = 690, UPTO = ["Well cooked", "+ Slightly burnt", "+ Badly burnt"];
const chip = (c, i, k, on, t) => { if (k <= 0) return; at(c, 90 + i * 180, 106, k, 0, () => { rect(c, -76, -40, 152, 80, 14, mix('#efe6cf', '#ffe39a', on), INK, 5); alpha(c, lerp(.45, 1, on), () => { crumb(c, i, { x: -54, y: 29, s: .47, t, seed: i, lw: 1.3, smoke: 0 }); two(c, GRADE[i], 19, 1, 29, { s: 26, w: 900 }); }); }); };
const plus = (c, x, y, k) => { if (k > 0) at(c, x, y, k * .84, 0, () => { circ(c, 0, 0, 17, C.goldL, INK, 4.5); line(c, [[-8, 0], [8, 0]], INK, 5.5); line(c, [[0, -8], [0, 8]], INK, 5.5); }); };
// 한 줄 세기: n 은 왼쪽부터 지나온 개수(소수). 숫자는 붕어빵이 절반 넘게 밝아지면 오른다
function count(c, t, w, y, n, o = {}) {
  row(c, t, w, y, { hl: n, dim: i => (o.dim ?? 1) * clamp(i + 1 - n), smoke: o.smoke }); const x = LX(n);
  if (o.line > 0) alpha(c, o.line, () => { line(c, [[x, y - 101], [x, y + 26]], INK, 13); line(c, [[x, y - 101], [x, y + 26]], C.goldL, 6); circ(c, x, y - 102, 8, C.goldL, INK, 4.5); });
  if (o.big > 0) at(c, 0, 0, 1, 0, () => { const N = Math.floor(n + .4); if (N) at(c, 446, y - 148, (o.bump || 1) * Math.min(1, o.big), 0, () => text(c, N + "", 0, 0, { s: 58, w: 900, c: C.goldL, line: INK, lw: 14 })); });
}
add({ id: 'count', lines: ['l10', 'l11', 'l12', 'l13'], tr: 'push', pre: .6, gap: .95, post: 1.4, sfx: s => { const a = s.m('l10', 0), b = s.m('l10', 1), g = s.m('l11', 1), h = s.m('l11', 2), d = s.m('l12', 1), e = s.m('l13', 1); return [['pop', a, .6], ['pop', b, .6], ['pop', b + .55, .6], ['slide', s.m('l11', 0), .3], ['ding', g + .1, .6], ['ding', h + .1, .6], ['slide', s.m('l12', 0), .3], ['ding', d + .1, .7], ['slide', lerp(s.m('l13', 0), e, .4), .3], ['ding', e + .1, .7]]; }, draw(c, u) {
  const t = u.t, a = u.m('l10', 0), b = u.m('l10', 1), A1 = u.a('l11'), z = u.m('l11', 0), g = u.m('l11', 1), h = u.m('l11', 2), d0 = u.m('l12', 0), d = u.m('l12', 1), e0 = u.m('l13', 0), e = u.m('l13', 1), L = (p, q) => clamp((t - p) / Math.max(.3, q - p));
  const n0 = 8 * L(z + .1, g + .1) + L(lerp(d0, d, .7), d + .05) + L(lerp(e0, e, .4), e + .05), n1 = 4 * L(Math.max(g + .35, h - .9), h + .1) + 5 * L(d0, d + .05) + L(lerp(e0, e, .4), e + .05), on = [1, t < A1 - .1 ? 1 : seg(t, d0 - .1, d0 + .3), t < A1 - .1 ? 1 : seg(t, e0 - .1, e0 + .3)];
  A.paper(c); [a, b, b + .55].forEach((q, i) => chip(c, i, pop(t, q), i ? on[i] : 1, t)); plus(c, 180, 106, pop(t, b + .2) * (t < A1 ? 1 : on[1])); plus(c, 360, 106, pop(t, b + .75) * (t < A1 ? 1 : on[2]));
  const st = t >= e0 ? 2 : t >= d0 ? 1 : 0, q0 = [z, d0, e0][st]; if (t >= z) text2(c, UPTO[st], pop(t, q0, .25));
  const dm = seg(t, A1 - .2, A1 + .3), ln = seg(t, A1 - .1, A1 + .3), mk = v => pop(t, v + .1);
  count(c, t, 0, HG, n0, { dim: dm, smoke: 1 - dm, line: ln, big: seg(t, z, z + .3), bump: bump(t, g + .1) * bump(t, d + .05) * bump(t, e + .05) }); count(c, t, 1, HB, n1, { dim: dm, smoke: 1 - dm, line: ln, big: 1, bump: bump(t, h + .1) * bump(t, d + .05) * bump(t, e + .05) }); } });
const text2 = (c, s, k) => { if (k > 0) at(c, 270, 200, k, 0, () => text(c, s, 0, 0, { s: 50, w: 900, c: '#7a4a24' })); };

// ---------- 세 번 센 결과를 한 표로. 막대 높이는 개수 그대로 ----------
const SUM = [[8, 9, 10], [4, 9, 10]], CW = 170, CX = i => 100 + i * CW, B0 = 640, UH = 42, TH = 576;
add({ id: 'chart', lines: ['l14'], tr: 'push', pre: .6, post: 1.9, sfx: s => { const a = s.m('l14', 0); return [['pop', a, .5], ['pop', a + .5, .5], ['pop', a + 1, .5], ['ding', s.m('l14', 1), .8]]; }, draw(c, u) {
  const t = u.t, a = u.m('l14', 0), m = u.m('l14', 1), k = seg(t, m - .1, m + .3); A.paper(c); rect(c, 14, 92, 512, TH, 18, CREAM, INK, 6); if (k > 0) alpha(c, k, () => rect(c, 17, 95, CW - 3, TH - 6, 16, '#ffe9a8', null));
  for (const i of [1, 2]) line(c, [[15 + i * CW, 92], [15 + i * CW, 92 + TH]], INK, 4.5); line(c, [[14, 172], [526, 172]], INK, 4.5);
  for (let i = 0; i < 3; i++) { two(c, UPTO[i], CX(i), 133, 33, { s: 30, w: 900 }); const q = a - .1 + i * .5, g = seg(t, q, q + .5); for (const w of [0, 1]) { const x = CX(i) + (w ? 40 : -40), n = SUM[w][i], H = n * UH; c.save(); c.beginPath(); c.rect(x - 40, B0 - H * g - 4, 80, H * g + 8); c.clip(); for (let j = 0; j < n; j++) rect(c, x - 31, B0 - (j + 1) * UH, 62, UH, 5, SC[w], INK, 4); c.restore(); const mv = w && !i ? k : 0; if (t > q + .4) at(c, x, B0 - H - 24 + 45 * mv, pop(t, q + .4), 0, () => text(c, n + "", 0, 0, { s: 32, w: 900, c: mix(INK, '#fff8e8', mv) })); } }
  line(c, [[24, B0], [516, B0]], INK, 5);
  name(c, 0, 178, 722); name(c, 1, 362, 722);
  // 모자란 네 칸: 사장님 막대 바로 위부터 할머니 막대 꼭대기까지, 칸 높이도 막대와 같다
  if (k > 0) { alpha(c, .66 * k, () => { c.fillStyle = CREAM; c.fillRect(CW + 18, 175, 335, TH - 86); c.fillRect(CW + 18, 98, 335, 71); }); alpha(c, k, () => { const x = CX(0) + 9; c.save(); c.setLineDash([9, 7]); for (const j of [5, 6, 7]) line(c, [[x + 4, B0 - j * UH], [x + 58, B0 - j * UH]], RED, 4); rect(c, x, B0 - 8 * UH, 62, 4 * UH - 3, 6, null, RED, 5); c.restore(); }); rect(c, 14, 92, 512, TH, 18, null, INK, 6); rect(c, 14, 92, CW + 1, TH, 18, null, C.goldD, 9 * k); } } });

// ---------- 줄일 것을 알아차리고, 더 일찍 꺼내기 ----------
add({ id: 'aha', lines: ['l15'], tr: 'push', pre: .5, post: 1.2, sfx: s => [['pop', s.m('l15', 0), .6], ['ding', s.m('l15', 1), .7]], draw(c, u) {
  const t = u.t, a = u.m('l15', 0), b = u.m('l15', 1), k = seg(t, a, a + .5), y = 694; A.wall(c);
  who(c, 'boss', { x: 270, y: 712, s: 1.7, t, mood: t < a ? 'think' : t < b ? 'worry' : 'determined', look: t < b ? [.5, .8] : [.2, -.7], handL: [-52, -62], handR: [52, -62], back: t > a - .2 ? 'R' : undefined }); rect(c, -20, 540, 580, 196, 0, TBL, INK, 6); rect(c, -20, 736, 580, 300, 0, C.wood, INK, 6);
  row(c, t, 1, y, { name: 0, vc: TBL, lift: i => gr(1, i) === 1 ? 20 * k : 0, dim: i => gr(1, i) === 1 ? 0 : k });
  if (t > a - .2) { const q = seg(t, a - .2, a + .15), hx = lerp(372, 402, q), hy = lerp(530, 552, q) + (t < b ? Math.sin(clamp((t - a - .2) / .8) * TAU) * 5 : 0); A.sleeve(c, 322, 528, 392, 498, hx, hy - 6, 34); line(c, [[hx, hy], [hx - 3, hy + 29]], INK, 19); line(c, [[hx, hy], [hx - 3, hy + 28]], '#f1c39a', 9); A.hand(c, hx, hy); }
  const p = pop(t, b - .1); if (p > 0) { for (const [d, r] of [[24, 8], [40, 5]]) circ(c, 270, 296 + d, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 190, p, 0, () => { rect(c, -190, -112, 380, 224, 60, CREAM, INK, 6); crumb(c, 1, { x: -84, y: 88, s: 1.42, t }); two(c, "Slightly burnt", 70, -58, 42, { s: 40, w: 900, c: SPOTC[0] }); arrow(c, 70, 10, 70, 96, seg(t, b + .1, b + .6), RED, 22); }); } } });
// 굽는 시계. 전에 꺼낸 때와 이번에 꺼낸 때를 나란히 보인다
const OLD = 240 / 360 * TAU, NEW = 120 / 360 * TAU, DX = 270, DY = 206, DR = 90;
function clock(c, v) { rect(c, DX - 15, DY - DR * 1.3, 30, 34, 4, C.woodD, INK, 6); circ(c, DX, DY, DR, CREAM, INK, 8); if (v > .01) { c.beginPath(); c.moveTo(DX, DY); c.arc(DX, DY, DR * .86, -Math.PI / 2, v - Math.PI / 2); c.closePath(); c.fillStyle = '#ffd98a'; c.fill(); }
  for (let i = 0; i < 12; i++) { const b = i / 12 * TAU, q = i % 3 ? .8 : .72; line(c, [[DX + Math.sin(b) * DR * q, DY - Math.cos(b) * DR * q], [DX + Math.sin(b) * DR * .88, DY - Math.cos(b) * DR * .88]], INK, 4.5); }
  c.save(); c.setLineDash([9, 9]); line(c, [[DX, DY], [DX + Math.sin(OLD) * DR * .8, DY - Math.cos(OLD) * DR * .8]], SPOTC[0], 7); c.restore(); line(c, [[DX, DY], [DX + Math.sin(v) * DR * .66, DY - Math.cos(v) * DR * .66]], RED, 9); circ(c, DX, DY, 9, INK, null); }
// 사장님이 집게로 집어 접시에 옮긴다. early 와 more 가 같은 자리, 같은 크기를 쓴다
const PX = 236, PY = CY + 18, GX = 384, FX = 330, FYG = CY + 8 - 97, FZ = .92, BX = 100, BZ = 746, REST = [202, 540];
const HEAP = [[-16, 0, 0], [16, 1, .04], [48, 0, .1], [-48, 0, -.08], [18, -35, .04], [-18, -35, -.04]], grip = (x, y) => [x - 92, y - 42], mid = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k) - Math.sin(k * Math.PI) * 26];
const prong = (c, [x, y], f, o = 0) => { const p = f ? [[x, y], [x + 46, y + 9 + o], [x + 88, y + 4 + o * .6]] : [[x, y], [x + 46, y - 12 - o], [x + 84, y - 10 - o]]; line(c, p, INK, 14); line(c, p, '#b9aa98', 6); };
// 옮기는 길: k 0 불판, 1 접시의 i 번째 자리
const haul = (i, k) => [lerp(FX, PX + HEAP[i][0], k), lerp(FYG, PY + HEAP[i][1], k) - Math.sin(k * Math.PI) * 34];
function cook(c, t, o) { const h = o.hand; A.wall(c); if (o.back) o.back();
  who(c, 'boss', { x: BX, y: BZ, s: 1.6, t, mood: o.mood, look: o.look, handL: [-46, -60], handR: [(h[0] - BX) / 1.6, (h[1] - BZ) / 1.6] }); A.counter(c, CY); grill(c, GX, CY + 8, 1, .5, t); dish(c, PX, PY + 2, 86);
  o.fish(); if (!o.held) { prong(c, h, 0, 5); prong(c, h, 1, 5); } circ(c, h[0], h[1], 17, '#f1c39a', INK, 7); }
const bun = (c, x, y, o) => fishy(c, { x, y, s: FZ, shadow: 0, noArm: 1, stiff: 1, face: 'happy', ...o });
const timer = (c, t, v, p) => { clock(c, v); for (const [x, lv, s, k, tg] of [[96, 1, "Before", 1, SPOTC], [449, 0, "This time", p, [C.goldL, INK]]]) if (k > 0) { crumb(c, lv, { x, y: 318, s: .84 * k, t }); lab(c, x, 184, s, { s: k, fs: 28, w: x > 270 ? 150 : 124, c: tg[0], tc: tg[1] }); }
  line(c, [[134, 268], [168, 260]], SPOTC[0], 7); if (p > 0) line(c, [[410, 268], [374, 260]], C.goldD, 7); };
add({ id: 'early', lines: ['l16'], tr: 'push', pre: 1.1, post: 1.7, sfx: s => { const e = s.m('l16', 1), f = s.m('l16', 2) - .1; return [['pop', Math.max(e, f + .3), .6], ['sizzle', .5, .45, Z(f - .3)], ['tick', .9, .5], ['tick', 1.5, .5], ['tick', 2.1, .5], ['ding', f - .1, .8], ['whoosh', f, .4], ['pop', f + .95, .5]]; }, draw(c, u) {
  const t = u.t, f = u.m('l16', 2) - .1, e = f - .1, E = Math.max(u.m('l16', 1), f + .3), v = clamp((t - .5) / (e - .5)), k = ease(clamp((t - f) / 1)), P = haul(0, k), held = t > f - .08 && t < f + 1.08;
  const h = t < f ? mid(REST, grip(FX, FYG), seg(t, f - .7, f - .1)) : t < f + 1.08 ? grip(...P) : mid(grip(...P), REST, seg(t, f + 1.08, f + 1.55));
  cook(c, t, { hand: h, held, mood: t < e ? 'determined' : 'happy', look: t < e ? [.6, -.6] : [.9, .2], back: () => timer(c, t, NEW * v, pop(t, E)), fish: () => { if (held) prong(c, h, 0); bun(c, P[0], P[1], { t, done: Math.min(0, -1 + 1.02 * v), face: t < e ? 'smile' : 'happy' }); if (held) prong(c, h, 1); if (t > f + 1) stars(c, P[0], PY - 62, t, f + 1, 50, 50); } }); } });

// ---------- 달라진 뒤 ----------
// 앞 장면 그대로 이어서, 집게로 하나씩 옮겨 쌓는다. 몇 개인지 세는 그림이 아니다
const S0 = .35, CYC = .62;
add({ id: 'more', lines: ['l17'], pre: .9, post: 1.7, sfx: s => { const M = s.m('l17', 1) - .35; return [...[1, 2, 3, 4, 5].map(i => S0 + i * CYC).filter(v => v < M).map(v => ['pop', v, .4]), ['whoosh', M, .4], ...[1, 2, 3, 4].map(i => ['step', M + i * .36, .5]), ['ding', M + 2.2, .6]]; }, draw(c, u) {
  const t = u.t, M = u.m('l17', 1) - .35; A.slide(c, clamp((t - M) / .42), () => {
    const n = Math.min(HEAP.length, Math.floor((t - S0) / CYC) + 1), p = (t - S0) - (n - 1) * CYC, k = ease(clamp((p - .24) / (CYC - .24))), on = n >= 1 && n < HEAP.length, held = on && p > .22, from = n > 1 ? grip(...haul(n - 1, 1)) : REST;
    const h = !on ? (n < 1 ? REST : mid(grip(...haul(HEAP.length - 1, 1)), [214, 502], seg(p, 0, .4))) : p < .24 ? mid(from, grip(FX, FYG), ease(p / .24)) : grip(...haul(n, k));
    cook(c, t, { hand: h, held, mood: 'happy', look: [.9, .2], back: () => alpha(c, 1 - seg(t, 0, .5), () => timer(c, t, NEW, 1)), fish: () => { for (let i = HEAP.length - 1; i >= 0; i--) {
      if (i < n || !i) bun(c, ...haul(i, 1), { t, rot: HEAP[i][2] }); else if (i === n && held) { prong(c, h, 0); bun(c, ...haul(i, k), { t, rot: HEAP[i][2] * k }); prong(c, h, 1); }
      else { const a = pop(t, S0 + (i - 1) * CYC - .22, .24); if (a > 0) bun(c, FX, FYG, { t, s: FZ * a }); } } } });
  }, () => { const v = t - M; street(c, t, { face: 'happy', boss: { mood: 'happy', look: [0, .4], handL: [-50, -122 + Math.sin(t * 7) * 7], handR: [50, -122 - Math.sin(t * 7) * 7] } });
    for (const b of [1, 0]) { GQ.forEach(([x, q], i) => { if (q === b) folk(c, i, x, t, { y: FY(b) }); }); BQ.forEach(([x, q], i) => { if (q === b) i < 2 ? folk(c, 7 + i, x, t) : walk(c, 7 + i, 600 + (i - 2) * 60, x, v - .5, 210, { y: FY(b) }); }); } A.snow(c, t, 34, .7); }); } });

// ---------- 이름 붙이기 ----------
add({ id: 'name', lines: ['l18'], tr: 'push', pre: .6, post: 3.8, sfx: s => { const a = s.m('l18', 0), b = s.m('l18', 1), N = s.m('l18', 2); return [['pop', a + .7, .5], ['pop', b + .7, .5], ['pop', N - .5, .5], ['tada', N, .9]]; }, draw(c, u) {
  const t = u.t, a = u.m('l18', 0), b = u.m('l18', 1), N = u.m('l18', 2), P = [a, b, Math.max(b + 1.1, N - 1.3)], L = i => ease(clamp((t - P[i]) / .7)), n = w => SUM[w][0] * L(0) + (SUM[w][1] - SUM[w][0]) * L(1) + L(2), st = t >= P[2] ? 2 : t >= P[1] ? 1 : 0; A.paper(c);
  if (t < N) alpha(c, 1 - seg(t, N - .25, N - .02), () => { if (t >= P[0]) text2(c, UPTO[st], pop(t, P[st], .25)); });
  if (t >= N) at(c, 270, 124, pop(t, N, .35), 0, () => { text(c, 'Accumulation', 0, -38, { s: 72, w: 900, c: C.goldL, line: INK, lw: 18 }); text(c, 'Analysis', 0, 38, { s: 72, w: 900, c: C.goldL, line: INK, lw: 18 }); }); alpha(c, seg(t, N + .4, N + .7), () => text(c, "Adding step by step from the best", 270, 234, { s: 30, w: 900 }));
  // 세는 동안은 세는 장면과 같은 큰 숫자, 다 센 뒤에는 차이가 난 "Well cooked"의 개수만 남긴다
  const gone = seg(t, N + .1, N + .4), hi = pop(t, N + 1.1); for (const [w, y] of [[0, HG], [1, HB]]) { count(c, t, w, y, n(w), { line: 1 - seg(t, N, N + .3), smoke: gone, big: t > P[0] ? 1 - gone : 0 });
    if (hi > 0) { const m = NUM[w][0], x = LX(m), q = seg(t, N + 1, N + 1.5), y1 = y + 28; line(c, [[15, y1], [15, y1 + 11], [lerp(15, x - 4, q), y1 + 11], ...(q >= 1 ? [[x - 4, y1]] : [])], INK, 6); at(c, (11 + x) / 2, y + 69, hi, 0, () => text(c, m + "", 0, 0, { s: 42, w: 900 })); } } } });

(window.QS ??= {})['E09'] = { name: "Both burned one, so who’s better?", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E09, window.QS_TIME.E09), s = pl.shots.find(x => x.id === 'line'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 9', 540, 220); fit("Both burned one,", 366, 124, '#33291f'); fit("so who’s better?", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -274); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.4); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Accumulation analysis", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'line'], ['think', 'line', 'note', { gain: .7 }], ['night', 'note', 'count', { gain: .5 }], ['think', 'count', 'aha'], ['warm', 'aha', 'name'], ['outro', 'name', 'end']],
  poster: c => { goal(c, 6, 1, 2); title(c); } };
})();

(window.QS_TIME??={})["E09"]={"l1":{"d":4.771,"m":[2.29,3.52,4.771],"k":[1.23,3.98],"e":"049716701688787656762230116114310006621247400014642023432155333100000003675799877740256215654311"},"l2":{"d":4.778,"m":[1.99,3.24,4.778],"k":[0.84,3.46,4.22],"e":"004898157537994238666542003863114444311005554444312137775431000001636468876542000000168873664111"},"l3":{"d":3.805,"m":[2.11,3.805],"k":[0.6,3.42],"e":"02617998373641468834552266413444553100000007832220679864453211674112466654310"},"l4":{"d":2.765,"k":[0.8],"e":"02663000000000003568898971158516764555213224466664442100"},"l5":{"d":3.812,"m":[1.87,3.812],"k":[2.13,3.41],"e":"02898897897310276743563245531466787512653232224555332000000000000133335876310"},"l6":{"d":4.287,"m":[2.14,4.287],"k":[1.15,2.65],"e":"02768874998654443214424432221278987655544344578888742211125871376356630004641023221100"},"l7":{"d":3.247,"k":[1.88,1.03],"e":"02897100000000000871788769561467887756632056643565245530333333110","cue":1},"l8":{"d":3.415,"m":[2.52,3.415],"k":[0.07,2.84],"e":"002269935963765235666522278751047877145554431000000034332207300233310"},"l9":{"d":3.072,"m":[1.19,3.072],"k":[0.3,2.23],"e":"01694976778538511444311245324443115615556755444453630466513310"},"l10":{"d":5.656,"m":[2.44,4.82,5.656],"k":[1.47,3.53],"e":"037952037544441000481289827567367860155003566651004432100000000002799844647557543631333101110000023445571165544430"},"l11":{"d":4.773,"m":[2.11,3.56,4.773],"k":[0.55,2.77,4.2],"e":"018873100000018849987114610124333210000000000697786654103765313333210000026624675642000035433210"},"l12":{"d":3.727,"m":[2.56,3.727],"k":[1.15,3.31],"e":"015776401100000598877253211565144245441233221100000026734992056424444322210"},"l13":{"d":3.731,"m":[2.71,3.731],"k":[1.27,3.43],"e":"029987531000000004898684443787457426652244444311000000035535651343211333320"},"l14":{"d":4.637,"m":[2.5,4.637],"k":[0.07,3.52],"e":"012168118963246530000000000065333557775200000000000751595047652125389874355763127501265543311"},"l15":{"d":4.13,"m":[1.95,4.13],"k":[1.13,3.06],"e":"00788889963577631144211156413423544300001455300015778876925424655543144433233443331"},"l16":{"d":3.496,"m":[1.71,3.496],"k":[0.94,2.63,1.97],"e":"0150297059987168877877776652000000005301610688775000475466767655566542","cue":1},"l17":{"d":4.371,"m":[2.55,4.371],"k":[0.07,2.74],"e":"0389960168410344200444442001123566410144332000000000476678960253141045554123311114544320"},"l18":{"d":6.756,"m":[1.29,2.66,5.2,6.756],"k":[2.07,2.97,5.24],"e":"0485899999773123321000000001044455633666533345221000034420257565531110550025541103320000000221026676410030001666666531244443333211110000"}};
