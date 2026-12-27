/* Episode 6 in English for a Short. Made from ep/06.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "To make *tastier*/fish-shaped pastries,|Mr. Kim was trying/something new.", say: "To make ^tastier fish-shaped pastries, Mister Kim was ^trying something new." },
  l2: { w: 'n', t: "With *higher heat*,/*more time*,|and *more batter*,|he cooked/a new batch.", say: "With ^higher heat, ^more time, and ^more batter, he ^cooked a new batch." },
  l3: { w: 'n', t: "It tasted/*much better*.", say: "It tasted ^much better." },
  l4: { w: 'n', t: "But *which change*/made it taste better?", say: "But ^which change made it taste better?" },
  l5: { w: 'n', t: "He had changed/3 things *at once*,|so even he/couldn’t tell.", say: "He had changed ^three things ^at once, so even he ^couldn't tell." },
  l6: { w: 'n', t: "Low or high heat,|short or long time,/less or more batter.|To find out, he had/to test *combinations*.", say: "^Low or ^high heat, ^short or ^long time, ^less or ^more batter. To find out, he had to test ^combinations." },
  l7: { w: 'n', t: "Trying every/combination|would take *8 tests*.", say: "Trying ^every combination would take ^eight tests." },
  l8: { w: 'n', t: "So he picked *just 4*,|and wrote them/in a table.", say: "So he picked ^just four, and wrote them in ^a table." },
  l9: { w: 'n', t: "Two with *low heat*,|and two/with *high heat*.", say: "Two with ^low heat, and two with ^high heat." },
  l10: { w: 'n', t: "With low heat,|he cooked/one for a short time|and one/for a long time.", say: "With low heat, he cooked one for ^a short time and one for ^a long time." },
  l11: { w: 'n', t: "With high heat, too,|one short/and one long.", say: "With high heat, too, one ^short and one ^long." },
  l12: { w: 'n', t: "He also balanced/*the batter*:|for each heat/and each time,|one with less/and one with more.", say: "He also balanced ^the batter: for ^each heat and ^each time, one with ^less and one with ^more." },
  l13: { w: 'n', t: "So between/the low-heat pair|and the/high-heat pair,|time and batter/balanced out.|*Only the heat*/was different.", say: "So between ^the low-heat pair and ^the high-heat pair, ^time and ^batter ^balanced out. ^Only the heat was different." },
  l14: { w: 'n', t: "If the two pairs|tasted very/different,|it was probably/because of *the heat*.", say: "If the two pairs ^tasted very different, it was probably because of ^the heat." },
  l15: { w: 'n', t: "And the high-heat/pair tasted|*much better*.", say: "And ^the high-heat pair tasted ^much better.", wait: 1.6 },
  l16: { w: 'n', t: "The same 4 tests/showed that time|and batter mattered/*less than the heat*.", say: "The same four tests showed that ^time and ^batter mattered ^less than the heat." },
  l17: { w: 'n', t: "Heat made the biggest/difference,|so Mr. Kim now/uses *high heat*.", say: "^Heat made the biggest difference, so ^Mister Kim now uses ^high heat." },
  l18: { w: 'n', t: "A table/of a few tests,|balanced like this,/is called|an *orthogonal array*.", say: "A table of a few tests, balanced like this, is called an ^orthogonal array." },
};
// ---------- 이 편의 표. [불, 시간, 반죽] 0 = 약하게·짧게·적게, 1 = 세게·길게·많이. 그림의 짝과 숫자는 모두 여기서 셈한다 ----------
const ROWS = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]], SCORE = [60, 74, 84, 90], DONE = [-.45, -.2, -.05, 0];   // DONE 은 네 번 구운 붕어빵이 익은 정도(끝까지 같은 값)
const AVG = (j, v) => { const q = SCORE.filter((_, i) => ROWS[i][j] === v); return q.reduce((a, b) => a + b, 0) / q.length; };   // 불 67·87, 시간 72·82, 반죽 75·79
const GAIN = [0, 1, 2].map(j => AVG(j, 1) - AVG(j, 0));                                                                          // 20, 10, 4
const ALL8 = Array.from({ length: 8 }, (_, i) => [i >> 2 & 1, i >> 1 & 1, i & 1]), PICK = ALL8.map(q => ROWS.findIndex(r => r.join() === q.join()));
const NAME = ["Heat", "Time", "Batter"], WORD = [["Low", "High"], ["Short", "Long"], ["Less", "More"]];
const RED = '#c9553d', GRN = '#6f9c78', GOLD = '#dba23f', CREAM = '#fffaf0';
const FCOL = [RED, GRN, GOLD], TINT = [['#fbeab4', '#f5c4ae'], ['#e0ecdb', '#a9cdab'], ['#f6ecd2', '#e6c57f']];   // 불·시간·반죽의 색, 묶음의 바탕색
const mix3 = (a, b, d, k) => k < 0 ? mix(b, a, -k) : mix(b, d, k);
// 불꽃 하나. 바닥 가운데가 (x, y), 높이 90. mood: 얼굴
const flame = (c, x, y, s, o = {}) => at(c, x, y, s, o.lean || 0, () => {
  const t = o.t || 0, w = Math.sin(t * 11 + (o.seed || 0)) * .05; c.scale(1 - w, 1 + w); if (o.flip) c.scale(-1, 1);
  path(c, 'M0 0C-32 0 -38 -28 -26 -48C-22 -38 -16 -36 -12 -40C-16 -62 -4 -76 6 -90C6 -72 18 -62 23 -50C27 -54 27 -60 26 -66C44 -42 38 0 0 0Z', '#e8743b', INK, o.lw || 5);
  path(c, 'M1 -5C-19 -5 -21 -24 -11 -35C-8 -28 -4 -30 -1 -43C5 -32 19 -30 18 -17C17 -9 10 -5 1 -5Z', '#ffd260', null, 0); if (o.flip) c.scale(-1, 1);
  if (o.face) alpha(c, o.face, () => { const e = o.mood || 'smile', lk = o.look || [0, 0];
    if (e === 'happy') path(c, 'M-14 -20Q-9 -28 -4 -20M4 -20Q9 -28 14 -20', null, INK, 4); else if (e === 'huff') { path(c, 'M-15 -26L-5 -22M5 -22L15 -26', null, INK, 4.4); circ(c, -9 + lk[0] * 2, -17, 3, INK, null); circ(c, 9 + lk[0] * 2, -17, 3, INK, null); } else for (const k of [-1, 1]) circ(c, k * 9 + lk[0] * 3, -20, 4, INK, null);
    path(c, e === 'happy' ? 'M-6 -13Q0 -5 6 -13Z' : e === 'huff' ? 'M-5 -7Q0 -12 5 -7' : 'M-5 -12Q0 -7 5 -12', e === 'happy' ? '#8f3f30' : null, INK, 3.6); });
});
// 붕어빵. 꼬리 끝 가운데가 (x, y), 키 122. done -1~1, bite 한 입, patch 허연 얼룩, droop 축 처짐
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
const wisp = (c, x, y, t, a = .6, n = 3, h = 90, w = 24, lw = 9) => A.steam(c, x, y, t, { c: '#7a6b5f', a, n, h, w, lw });
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
// 불꽃 표시. 바닥 가운데가 (x, y). lv 0 작은 것 하나 ~ 1 큰 것 셋
const fire = (c, x, y, s, lv, t = 0) => at(c, x, y, s, 0, () => { const m = lerp(.5, 1.02, lv), q = lv * .84; if (lv > .04) for (const k of [-1, 1]) flame(c, k * lerp(18, 54, lv), 0, q, { t, seed: k * 2, lw: Math.min(14, 5 / q) }); flame(c, 0, 0, m, { t, lw: 5 / m }); });
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
function dial(c, x, y, r, m) {
  const a = m / 6 * TAU; rect(c, x - r * .16, y - r * 1.3, r * .32, r * .34, 4, C.woodD, INK, Math.max(3, r * .08)); circ(c, x, y, r, CREAM, INK, Math.max(3.5, r * .11));
  if (m > .01) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .84, -Math.PI / 2, a - Math.PI / 2); c.closePath(); c.fillStyle = '#a3c4a5'; c.fill(); }
  for (let i = 0; i < 6; i++) { const b = i / 6 * TAU; line(c, [[x + Math.sin(b) * r * .7, y - Math.cos(b) * r * .7], [x + Math.sin(b) * r * .85, y - Math.cos(b) * r * .85]], INK, Math.max(2.5, r * .07)); }
  line(c, [[x, y], [x + Math.sin(a) * r * .62, y - Math.cos(a) * r * .62]], RED, Math.max(3.5, r * .11)); circ(c, x, y, r * .1, INK, null);
}
// 굽는 틀. 바닥 가운데가 (x, y), 판 윗면은 y - 97 * s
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
// 반죽 컵. 한가운데가 (x, y), 높이 60. v 0 적게 ~ 1 많이. 컵 크기는 늘 같고 담긴 높이만 다르다
function cup(c, x, y, s, v) {
  at(c, x, y, s, 0, () => {
    const lw = 4.2 / Math.max(.8, Math.min(s, 1.5)), body = () => { c.beginPath(); c.moveTo(-28, -29); c.lineTo(28, -29); c.lineTo(22, 29); c.lineTo(-22, 29); c.closePath(); };
    path(c, 'M25 -14C46 -18 46 14 22 12', null, INK, lw * 2.6); path(c, 'M25 -14C46 -18 46 14 22 12', null, CREAM, lw * .9);
    body(); paint(c, '#fffdf6', null, 0); const h = lerp(15, 49, clamp(v)); c.save(); body(); c.clip(); c.fillStyle = '#eec678'; c.fillRect(-32, 29 - h, 64, h + 4); circ(c, 0, 29 - h, [30, 5], '#f8dfa3', INK, lw * .75); c.restore(); body(); paint(c, null, INK, lw);
  });
}
// 불, 시간, 반죽 그림. 한가운데가 (x, y), s 1 이면 높이 60쯤. v 는 0(약하게·짧게·적게) ~ 1(세게·길게·많이)
const icon = (c, j, v, x, y, s, t = 0) => j === 0 ? fire(c, x, y + lerp(19, 25, v) * s, s * lerp(.82, .52, v), v, t) : j === 1 ? dial(c, x, y + 4 * s, 26 * s, lerp(1, 3.3, v)) : cup(c, x - 3 * s, y + 2 * s, s * .86, v);
const INKS = ['#b5452f', '#4d7a58', '#94661c'], word = (c, j, v, x, y, fs) => text(c, WORD[j][v], x, y, { s: fs, w: 900 });
// 조절판. 한가운데가 (x, y), 164 x 212
const panel = (c, j, v, x, y, k, t, o = {}) => { if (k > 0) at(c, x, y, k, 0, () => { rect(c, -80, -106, 160, 212, 16, mix(CREAM, '#ffe9ad', o.hi || 0), INK, 6); text(c, NAME[j], 0, -76, { s: 36, w: 900, c: INKS[j] }); icon(c, j, v, 0, -4, 1.45, t); at(c, 0, 76, o.wk ?? 1, 0, () => word(c, j, v > .5 ? 1 : 0, 0, 0, 38)); }); };
const PX = [94, 270, 446];
const badge = (c, x, y, k, col) => { if (k > 0) at(c, x, y, k, 0, () => { circ(c, 0, 0, 17, col, INK, 4.5); path(c, 'M-8 0L-2 7L9 -7', null, '#fffdf0', 5); }); };

// ---------- 표 하나를 끝까지 쓴다. g 는 자리와 크기, 내용은 늘 ROWS ----------
const G1 = { x: 16, w: 508, y: 70, hh: 54, rh: 114, c0: 67, cw: 147, s: 1.05, fs: 31 }, G2 = { x: 16, w: 508, y: 62, hh: 46, rh: 88, c0: 67, cw: 147, s: .72, fs: 30 }, G3 = { x: 16, w: 508, y: 222, hh: 50, rh: 122, c0: 62, cw: 116, s: 1.05, fs: 31 };
const gx = (g, j) => g.x + g.c0 + g.cw * (j + .5), gy = (g, i) => g.y + g.hh + g.rh * (i + .5);
function sheet(c, g, o = {}) {      // 바탕, 머리글, 줄 이름. tint(i) 줄 전체의 색
  rect(c, g.x, g.y, g.w, g.hh + g.rh * 4, 16, CREAM, INK, 6);
  if (o.tint) for (let i = 0; i < 4; i++) { const q = o.tint(i); if (q) rect(c, g.x + 5, g.y + g.hh + g.rh * i + 4, g.w - 10, g.rh - 8, 8, q, null); }
  for (let j = 0; j < 3; j++) { const h = o.head ? o.head(j) : 0; if (h > 0) alpha(c, h, () => rect(c, gx(g, j) - g.cw / 2 + 5, g.y + 6, g.cw - 10, g.hh - 11, 8, FCOL[j], null)); text(c, NAME[j], gx(g, j), g.y + g.hh / 2 + 4, { s: g.hh < 50 || g.cw < 120 ? 30 : 34, w: 900, c: h > .5 ? '#fffdf0' : INKS[j] }); }
}
function grid(c, g) {
  for (let i = 0; i < 4; i++) line(c, [[g.x + 3, g.y + g.hh + g.rh * i], [g.x + g.w - 3, g.y + g.hh + g.rh * i]], INK, 4.5);
  for (let j = 0; j < (g === G3 ? 4 : 3); j++) line(c, [[g.x + g.c0 + g.cw * j, g.y + 3], [g.x + g.c0 + g.cw * j, g.y + g.hh + g.rh * 4 - 3]], INK, 4);
  for (let i = 0; i < 4; i++) text(c, i + 1 + "", g.x + g.c0 / 2 + 1, gy(g, i) + 1, { s: 29, w: 900 });
}
// 칸 하나. k 켜진 정도(0 이면 흐린 자국), w h 바탕 크기
function cell(c, i, j, x, y, w, h, s, fs, k, t, o = {}) {
  const v = ROWS[i][j], z = o.z ?? 1; if (o.bg !== 0 && k > 0) alpha(c, clamp(k), () => rect(c, x - w / 2, y - h / 2, w, h, 9, TINT[j][v], null));
  alpha(c, lerp(o.ghost ?? .2, 1, clamp(k)), () => at(c, x, y - (o.iy ?? 20 * s), z, 0, () => icon(c, j, v, 0, 0, s, t))); if (k > 0) at(c, x, y + (o.wy ?? 28 * s), Math.min(1.15, k), 0, () => word(c, j, v, 0, 0, fs));
}
const cells = (c, g, t, K, o = {}) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cell(c, i, j, gx(g, j), gy(g, i), g.cw - 8, g.rh - 8, g.s, g.fs, K(i, j), t, { ...o, ...(o.of ? o.of(i, j) : {}) }); };
const gold = (c, x, y, w, h, k, col = '#e8a92c') => { if (k > 0) alpha(c, clamp(k * 2), () => { const e = 10 * (1 - Math.min(1, k)); rect(c, x - w / 2 - e, y - h / 2 - e, w + e * 2, h + e * 2, 12, null, INK, 11); rect(c, x - w / 2 - e, y - h / 2 - e, w + e * 2, h + e * 2, 12, null, col, 6); }); };

// ---------- 굽는 자리 ----------
const CY = 662, GX = 344, PY = CY + 8 - 97 * 1.3;
function kitchen(c, t, o) {
  A.wall(c); who(c, 'boss', { x: 116, y: 744, s: 1.85, t, look: [.8, .1], handL: [-46, -60], handR: [58, -88], ...o.boss }); A.counter(c, CY); grill(c, GX, CY + 8, 1.3, o.lv, t);
  for (const f of o.fish || []) fishy(c, { x: GX, y: PY, s: 1.5, t, shadow: 0, ...f }); o.over?.();
}
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("How did he know", 84, 54, CREAM, 15); F("after 4 tests?", 150, 60, C.goldL, 16); };
const shots = [], add = s => shots.push(s), Z = v => Math.max(0, v);

add({ id: 'goal', lines: ['l1'], pre: .45, post: 1.3, sfx: s => [['pop', s.m('l1', 0), .7], ['boing', s.m('l1', 1), .4]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), b = u.m('l1', 1), p = pop(t, a - .1);
  kitchen(c, t, { lv: 0, fish: [{ face: 'smile', s: 1.35 }], boss: { mood: t < a ? 'think' : t < b ? 'happy' : 'think', look: t < a ? [.8, .1] : [.8, -.6], ...(t > b ? { handR: [30, -108] } : {}) }, over: () => { if (p <= 0) return;
    for (const [x, y, r] of [[206, 346, 7], [226, 322, 10]]) circ(c, x, y, r * Math.min(1, p), CREAM, INK, 4.5);
    at(c, 326, 270, p, 0, () => { circ(c, 0, 0, [106, 82], CREAM, INK, 6); fishy(c, { x: 0, y: 62, s: 1.02, t, face: 'happy', shadow: 0, arms: .6 }); stars(c, 0, -4, t, a + .15, 62, 32); }); if (t > b) A.mark(c, 474, 258, 1.7 * pop(t, b), .1, '?'); } }); title(c); } });

// 세 가지를 한꺼번에 바꾼다. 세 판 모두 큰 쪽에서 끝난다
add({ id: 'turn', lines: ['l2'], tr: 'push', pre: 1, post: 1, sfx: s => [['fizz', s.m('l2', 0), .5], ['tick', s.m('l2', 1), .6], ['tick', s.m('l2', 1) + .35, .6], ['pour', s.m('l2', 2), .5], ['pop', s.m('l2', 2), .5], ['sizzle', s.m('l2', 3), .5, 1.2]].filter(x => x[0] !== 'pour'), draw(c, u) {
  const t = u.t, M = [0, 1, 2, 3].map(i => u.m('l2', i)), v = [0, 1, 2].map(j => seg(t, M[j], M[j] + .7)), k = clamp((t - M[3]) / .9), on = [0, 1, 2].map(j => t > M[j] && t < (M[j + 1] ?? 1e9));
  kitchen(c, t, { lv: v[0], fish: [{ done: lerp(-1, 0, k), face: 'smile' }], boss: { mood: k > 0 ? 'happy' : 'smile', look: t < M[0] ? [.5, -.7] : on[0] ? [-.1, -.9] : on[1] ? [.5, -.9] : on[2] ? [.9, -.8] : [.8, .1] }, over: () => PX.forEach((x, j) => panel(c, j, v[j], x, 196, 1, t, { hi: on[j] ? seg(t, M[j], M[j] + .2) : 0, wk: bump(t, M[j] + .25, .25) })) }); } });

const munch = (c, t, x, y, s, w) => fishy(c, { x, y, s, t, face: w ? 'happy' : 'smile', bite: 1, gut: 24, shadow: 0, stiff: 1, rot: .1 });
add({ id: 'yum', lines: ['l3'], tr: 'push', pre: .5, post: 1.1, sfx: s => [['snap', s.a(0), .4], ['ding', s.m('l3', 0), .8]], draw(c, u) {
  const t = u.t, a = u.m('l3', 0), e = t > a; A.wall(c); who(c, 'boss', { x: 232, y: 822, s: 2, t, mood: e ? 'happy' : 'calm', look: [.5, e ? 0 : .3], ...(e ? {} : { mouth: 'chew' }), handL: e ? [-56, -112] : [-46, -60], handR: [64, -84] }); A.counter(c, CY);
  munch(c, t, 392, 682, 1.75, e); A.hand(c, 366, 644); PX.forEach((x, j) => panel(c, j, 1, x, 196, 1, t)); if (e) { [[72, 480], [56, 580], [150, 372]].forEach(([x, y], i) => star(c, x, y, (t - a - i * .12) / .8, 1.25)); [[452, 424], [506, 500], [508, 600]].forEach(([x, y], i) => star(c, x, y, (t - a - .3 - i * .12) / .8, 1.25)); } } });

// 어느 것 덕분인지 모른다. 점선도 물음표도 셋이 똑같다
add({ id: 'ask', lines: ['l4', 'l5'], tr: 'push', pre: .5, gap: .8, post: 1.3, sfx: s => [['pop', s.m('l4', 0), .5], ['boing', s.m('l4', 0) + .9, .5], ['whoosh', s.m('l5', 1), .6], ['sad', s.m('l5', 2), .4]], draw(c, u) {
  const t = u.t, a = u.m('l4', 0), q = a + .9, h = u.m('l5', 0), b = u.m('l5', 1), n = u.m('l5', 2), FX = 330, FY = 672, k = seg(t, a, a + .7), g = pop(t, b, .4), j2 = 1 + .03 * A.pulse(t, b, .5); A.wall(c);
  who(c, 'boss', { x: 108, y: 820, s: 1.6, t, mood: t > n ? 'worry' : 'think', look: [.7, -.7], handL: [-46, -60], handR: t > n - .3 ? [50 + Math.sin(t * 9) * 3, -176] : [26, -108] }); A.counter(c, CY);
  PX.forEach((x, j) => { const x0 = lerp(FX, x, .12) + [-14, 0, 26][j], y0 = [500, 476, 500][j], x1 = x + [52, 14, -6][j], y1 = 436; c.save(); c.lineCap = 'round'; c.setLineDash([3, 17]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); c.strokeStyle = INK; c.lineWidth = 10; if (k > 0) c.stroke(); c.restore(); });
  dish(c, FX, FY, 88); fishy(c, { x: FX, y: FY, s: 1.55, t, face: 'happy', shadow: 0, stiff: 1 });
  if (g > 0) alpha(c, clamp(g * 2), () => rect(c, 6, 200, 528, 236, 24, '#ffe08a', INK, 5.5));
  PX.forEach((x, j) => { panel(c, j, 1, x, 321, j2, t); if (t > q) A.mark(c, x, 116, 1.4 * pop(t, q) * bump(t, n, .18), 0, '?'); }); lab(c, 270, 190, "All at once", { s: g, fs: 34, c: C.goldL }); } });

// ---------- 두 가지씩 세 줄 → 여덟 장 ----------
const KW = 118, KH = 250, KX = n => 16 + 59 + (n % 4) * 130, KY = n => 206 + (n >> 2) * 268, KI = j => 46 + 79 * j, FXS = [84, 192, 300];
const card8 = (c, n, t, k = 1, a = 1, sel = 0, o = {}) => { if (k > 0) alpha(c, a, () => at(c, KX(n), KY(n) + KH / 2 + (o.dy || 0), k, 0, () => { rect(c, -KW / 2, -KH / 2, KW, KH, 14, mix(CREAM, '#ffd774', o.lit || 0), INK, 5.5); ALL8[n].forEach((v, j) => icon(c, j, v, 0, KI(j) - KH / 2, 1.12, t)); if (sel > 0) gold(c, 0, 0, KW + 4, KH + 4, sel, '#f2b632'); })); };
const formula = (c, a, k8) => alpha(c, a, () => { [0, 1, 2].forEach(j => { text(c, '2', FXS[j], 104, { s: 64, w: 900, c: INKS[j] }); text(c, NAME[j], FXS[j], 158, { s: 32, w: 900, c: INKS[j] }); }); for (const x of [138, 246]) text(c, '×', x, 104, { s: 48, w: 900 }); if (k8 > 0) { text(c, '=', 356, 104, { s: 52, w: 900 }); at(c, 452, 104, k8, 0, () => { text(c, '8', 0, 0, { s: 72, w: 900, c: RED }); text(c, 'tests', 0, 54, { s: 32, w: 900, c: RED }); }); } });
const CS = u => clamp((u.d - u.m('l7', 1) - .66) / 7, .06, .19);
const under = c => rect(c, -20, 776, 580, 26, 4, C.woodL, INK, 6), floor = c => A.counter(c, 776);
const SY = [168, 372, 576];
add({ id: 'mix', lines: ['l6', 'l7'], tr: 'push', pre: .3, gap: .9, post: 1, sfx: s => [...[0, 2, 4].map(i => ['pop', s.m('l6', i), .5]), ['tick', s.m('l6', 6), .5], ['slide', s.a('l7') - .3, .4], ...[0, 4].map(i => ['paper', lerp(s.m('l7', 0), s.m('l7', 1), i / 7.5), .45]), ['ding', s.m('l7', 1), .7], ...[0, 1, 2, 3, 4, 5, 6, 7].map(n => ['tick', s.m('l7', 1) + .32 + n * CS(s), .4])], draw(c, u) {
  const t = u.t, X = u.m('l6', 6), E = u.a('l7') - .35, z = seg(t, E, E + .55), B = [u.m('l7', 0), u.m('l7', 1)], step = Math.floor((t - X) / .5), cur = t > X && t < E ? [[0, 1, 0], [1, 0, 1], [1, 1, 0], [0, 0, 1], [1, 0, 0], [0, 1, 1]][step % 6] : null; A.wall(c); floor(c);
  if (z < 1) SY.forEach((y, j) => at(c, lerp(270, FXS[j], seg(z, .4, 1)), lerp(y, 118, seg(z, .4, 1)), lerp(1, .16, seg(z, 0, .6)) * lerp(.6, 1, seg(t, .3 + j * .2, .55 + j * .2)), 0, () => alpha(c, (1 - seg(z, .75, 1)) * seg(t, .3 + j * .2, .5 + j * .2), () => { rect(c, -254, -94, 508, 188, 18, CREAM, INK, 6); text(c, NAME[j], -185, 2, { s: 36, w: 900, c: INKS[j] });
    for (const v of [0, 1]) { const k = pop(t, u.m('l6', j * 2 + v)), x = v ? 158 : -28, on = cur && cur[j] === v; if (k > 0) at(c, x, 0, k, 0, () => { rect(c, -84, -80, 168, 160, 14, on ? TINT[j][v] : cur ? '#fffdf6' : TINT[j][v ? 1 : 0], INK, 4.5); icon(c, j, v, 0, -20, 1.45, t); word(c, j, v, 0, 54, 38); if (on) gold(c, 0, 0, 172, 164, 1); }); } })));
  if (z > .8) { formula(c, seg(z, .8, 1), pop(t, B[1])); ALL8.forEach((_, n) => card8(c, n, t, pop(t, lerp(B[0], B[1], n / 7.5), .28), 1, 0, { lit: A.pulse(t, B[1] + .25 + n * CS(u), .36) })); } } });

// ---------- 네 장만 골라 표로. l8~l12 를 한 그림으로 이어 간다 ----------
const crew = (c, t, up, o = {}) => { if (up > 0) who(c, 'boss', { x: 140, y: 912 + (1 - up) * 240, s: 1.4, t, mood: 'smile', look: [.4, -.9], handL: [-46, -64], handR: [46, -64], ...o }); floor(c); };
// 네 장은 "Only 4"이라는 말에 맞추어 하나씩 켜지고, 한 장씩 제 줄로 올라가 펼쳐진다. RM 은 펼칠 때 옆 카드를 덮지 않으려고 잠깐 멈추는 오른쪽 끝
const RM = [398, 520, 268, 520], TICK = .34, SEL = .22, SA = -.35, PF = u => Math.max(u.m('l8', 1) - .7, u.m('l8', 0) + 1.45), PQ = u => clamp((u.m('l9', 0) - .15 - PF(u)) / 2.18, .6, 1), LE = (u, l) => Math.max(u.b(l) + .42, u.m(l, 1) + 3.3 * TICK + .1);
add({ id: 'pick', lines: ['l8', 'l9', 'l10', 'l11', 'l12'], pre: .2, gap: .8, post: 1.2, sfx: s => { const F = PF(s), q = PQ(s); return [...[0, 1, 2, 3].map(i => ['pop', s.m('l8', 0) + SA + i * SEL, .55]), ...[0, 1, 2, 3].map(i => ['paper', F + i * .42 * q, .4]), ['pop', s.m('l9', 0), .6], ['pop', s.m('l9', 1), .6], ...['l10', 'l11'].flatMap(l => [['tick', s.m(l, 0), .6], ...[0, 1, 2, 3].map(i => ['tick', s.m(l, 1) + i * TICK, .5])]), ['pop', s.m('l12', 3), .6], ['pop', s.m('l12', 4), .6], ['ding', s.m('l12', 4) + .7, .5]]; }, draw(c, u) {
  const t = u.t, g = G1, P = u.m('l8', 0), F = PF(u), TQ = PQ(u), w0 = u.m('l9', 0), w1 = u.m('l9', 1), T = [u.m('l10', 0), u.m('l10', 1), u.m('l11', 0), u.m('l11', 1)], D = [u.m('l12', 3), u.m('l12', 4)], HE = u.m('l12', 1), TE = u.m('l12', 2), win = (p, q) => clamp((t - p) / .2) * clamp((q - t) / .2), up = seg(t, F + 1.65 * TQ, F + 2.1 * TQ), dim = seg(t, P + SA + SEL * 3 + .15, P + SA + SEL * 3 + .5), E = seg(t, F + 1.88 * TQ, F + 2.18 * TQ), sh = 34 * seg(t, F - .42, F - .04);
  const cookOn = seg(t, u.a('l10') - .5, u.a('l10') - .05) - seg(t, LE(u, 'l11') + .33, LE(u, 'l11') + .73), hot = seg(t, u.a('l11') - .08, u.a('l11') + .35);
  const on = (i, j) => j === 0 ? pop(t, i < 2 ? w0 : w1) : j === 1 ? pop(t, T[i]) : pop(t, ROWS[i][2] ? D[1] : D[0]);
  A.wall(c); crew(c, t, up, { mood: t > D[1] + .6 ? 'happy' : 'smile', look: cookOn > .5 ? [.9, .3] : [.4, -.9] });
  // 굽는 틀과 시계. 짧게는 한 칸, 길게는 세 칸 넘게 차오르고 그동안 익는다. 익은 정도는 DONE
  if (cookOn > 0) { const X = 392 + (1 - cookOn) * 300; let m = 0; grill(c, X, 790, .8, hot, t); T.forEach((a, i) => { const e = i % 2 ? LE(u, i < 2 ? 'l10' : 'l11') : Math.max(a + TICK + .04, T[i + 1] - .45), full = i % 2 ? 3.3 : 1; if (t > a - .12 && t < e + .3) { const q = clamp((t - e) / .3), n = clamp((t - a) / TICK, 0, full); m = n * (1 - q);
    alpha(c, (1 - q) * clamp((t - a + .12) / .14), () => fishy(c, { x: X + ease(q) * 84, y: 712 - (1 - out(clamp((t - a + .12) / .2))) * 15, s: .92, t, done: lerp(-1, DONE[i], n / full), face: 'smile', shadow: 0 })); } }); dial(c, X - 100, 654, 32, m); }
  if (t < F + .1) { const fo = seg(t, F - .35, F + .05); formula(c, 1 - fo, 1); ALL8.forEach((_, n) => { if (PICK[n] < 0) card8(c, n, t, 1, lerp(1, .22, dim) * (1 - fo)); }); }
  if (E > 0) alpha(c, E, () => sheet(c, g, { head: j => j === 0 ? seg(t, w0 - .3, w0) - seg(t, T[0] - .5, T[0] - .2) + win(HE, TE - .05) : j === 1 ? seg(t, T[0] - .5, T[0] - .2) - seg(t, u.m('l12', 0) - .2, u.m('l12', 0) + .1) + win(TE, D[0] - .1) : seg(t, u.m('l12', 0) - .2, u.m('l12', 0) + .1) }));
  [0, 1, 2, 3].forEach(i => { const n = PICK.indexOf(i), k = clamp(((t - F) / TQ - i * .42) / .62); if (k <= 0) return card8(c, n, t, 1, 1, clamp((t - P - SA - i * SEL) / .2), { dy: sh });
    if (E >= 1) return ROWS[i].forEach((v, j) => cell(c, i, j, gx(g, j), gy(g, i), g.cw - 8, g.rh - 8, g.s, g.fs, on(i, j), t));
    const k1 = seg(k, 0, .6), k2 = seg(k, .58, 1), ky = seg(k, 0, .65), y0 = KY(n) + sh, L = lerp(KX(n) - KW / 2, g.x + 4, k1), R = lerp(lerp(KX(n) + KW / 2, RM[i], k1), g.x + g.w - 4, k2), Y = lerp(y0, gy(g, i) - g.rh / 2 + 4, ky), B = lerp(y0 + KH, gy(g, i) + g.rh / 2 - 4, ky), W = R - L, sp = (W - KW) / (g.w - 8 - KW);
    alpha(c, 1 - E, () => { rect(c, L, Y, W, B - Y, 14, CREAM, '#e8a92c', 7); if (k2 > 0) alpha(c, seg(k, .82, 1), () => text(c, i + 1 + "", g.x + g.c0 / 2 + 1, gy(g, i) + 1, { s: 29, w: 900 })); });
    ROWS[i].forEach((v, j) => alpha(c, lerp(1, .2, E), () => icon(c, j, v, L + W * lerp(lerp(.5, .2 + .3 * j, clamp(sp / .3)), (gx(g, j) - g.x - 4) / (g.w - 8), seg(sp, .4, 1)), lerp(y0 + KI(j), gy(g, i) - 20 * g.s, ky), lerp(1.12, g.s, k1), t))); });
  if (E > 0) alpha(c, E, () => grid(c, g));
  T.forEach((a, i) => { const e = i % 2 ? LE(u, i < 2 ? 'l10' : 'l11') + .08 : T[i + 1]; if (t > a - .15 && t < e) gold(c, 270, gy(g, i), g.w - 2, g.rh - 2, clamp((t - a + .15) / .2)); });
  for (const p of [0, 1]) gold(c, gx(g, 0), g.y + g.hh + g.rh * (1 + p * 2), g.cw - 6, g.rh * 2 - 8, win(HE, TE - .05)); for (let i = 0; i < 4; i++) gold(c, gx(g, 1), gy(g, i), g.cw - 10, g.rh - 10, win(TE, D[0] - .1));
  const dk = clamp((t - D[1] - .5) / .25); for (const p of [0, 1]) { gold(c, gx(g, 2), g.y + g.hh + g.rh * (1 + p * 2), g.cw - 6, g.rh * 2 - 8, dk); badge(c, gx(g, 2) + g.cw / 2 - 12, g.y + g.hh + g.rh * (1 + p * 2), pop(t, D[1] + .6 + p * .15), '#4d7a58'); } } });

// ---------- 표를 약한 불 두 번과 센 불 두 번으로 가른다. l13~l15 를 한 그림으로 이어 간다 ----------
// 줄은 줄인 채로 두고 아래 두 줄만 내려온다. 그래서 앞의 표와 같은 표인 것이 끝까지 보인다
const GAP = 120, MID = 412, yy = (i, k = 1) => gy(G1, i) + (i > 1 ? GAP * k : 0);
function half(c, p, k, o) {      // p 0 위의 두 줄(머리글과 함께), 1 아래 두 줄. dim[j] 그 세로줄을 흐리는 정도
  const g = G1, y = p ? g.y + g.hh + g.rh * 2 + GAP * k : g.y, h = g.rh * 2 + (p ? 0 : g.hh), r = 16 * k, bg = mix(CREAM, TINT[0][p], .42 * k), y1 = p ? y : y + g.hh; rect(c, g.x, y, g.w, h, p ? [r, r, 16, 16] : [16, 16, r, r], bg, INK, 6);
  if (!p) for (let j = 0; j < 3; j++) { const q = o.head[j]; if (q > 0) alpha(c, q, () => rect(c, gx(g, j) - g.cw / 2 + 5, g.y + 6, g.cw - 10, g.hh - 11, 8, FCOL[j], null)); text(c, NAME[j], gx(g, j), g.y + g.hh / 2 + 4, { s: 34, w: 900, c: q > .5 ? '#fffdf0' : INKS[j] }); }
  for (const i of [p * 2, p * 2 + 1]) for (let j = o.move ? 1 : 0; j < 3; j++) cell(c, i, j, gx(g, j), yy(i, k), g.cw - 8, g.rh - 8, g.s, g.fs, 1, o.t);
  for (let j = 0; j < 3; j++) if (o.dim[j] > 0) alpha(c, o.dim[j] * .74, () => rect(c, gx(g, j) - g.cw / 2 + 3, y1 + 4, g.cw - 6, g.rh * 2 - 8, 8, bg, null));
  for (const q of p ? [1] : [0, 1]) line(c, [[g.x + 3, y1 + g.rh * q], [g.x + g.w - 3, y1 + g.rh * q]], INK, 4.5); for (let j = 0; j < 3; j++) line(c, [[g.x + g.c0 + g.cw * j, y + 3], [g.x + g.c0 + g.cw * j, y + h - 3]], INK, 4);
  if (!o.move) for (const i of [p * 2, p * 2 + 1]) text(c, i + 1 + "", g.x + g.c0 / 2 + 1, yy(i, k) + 1, { s: 29, w: 900 });
}
const tag2 = (c, x, y, a, b, s, col, tc) => { if (s > 0) at(c, x, y, s, 0, () => { rect(c, -70, -45, 140, 90, 15, col, INK, 5); text(c, a, 0, -18, { s: 26, w: 900, c: tc }); text(c, b, 0, 18, { s: 26, w: 900, c: tc }); }); };
// 맛 점수 막대 둘. 왼쪽은 약한 불 두 번, 오른쪽은 센 불 두 번. 바닥 0점, 한 점에 U
const QX = i => 78 + 122 * (i & 1) + 262 * (i >> 1), QY0 = 180, BASE = 716, U = 4, BX = [139, 401], BW = 128, BCOL = ['#f0c95e', '#ee9f80'], LOW = AVG(0, 0), TOP = AVG(0, 1), SLICE = { x: BX[1] - BW / 2, y: BASE - TOP * U, w: BW, h: GAIN[0] * U };
const FT = u => { const m = [0, 1, 2, 3, 4, 5].map(i => u.m('l13', i)), Y = m[3], W = Math.max(m[4], Y + .5), B1 = Math.max(m[5], Y + .8), V = u.m('l15', 1), R = u.b('l14') + .25, S0 = R + 1.25; return { m, Y, W, B1, B2: B1 + .35, H2: Math.max(m[2], B1 + .7), R, S: [S0, Math.max(S0 + .5, V - .75)], V }; };
function duel(c, t, o) {      // k 두 막대가 자란 정도, n 점수 글자, fish(i) 붕어빵, dash 점선, slice 20점 토막
  for (const p of [0, 1]) rect(c, 16 + 262 * p, 78, 246, 662, 18, mix(CREAM, TINT[0][p], .42), INK, 6);
  for (const q of [0, 50, 100]) alpha(c, o.axis ?? 1, () => { const y = BASE - q * U; text(c, String(q), 44, y, { s: 26, w: 900 }); if (q) alpha(c, .5, () => { for (const [a, b] of [[216, 254], [286, 324], [478, 516]]) line(c, [[a, y], [b, y]], INK, 4); }); else for (const [a, b] of [[67, 254], [286, 516]]) line(c, [[a, y], [b, y]], INK, 5); });
  for (const p of [0, 1]) { const h = AVG(0, p) * U * o.k[p], y = BASE - h; if (h > 1) { rect(c, BX[p] - BW / 2, y, BW, h, 0, BCOL[p], INK, 5.5); at(c, BX[p], BASE - LOW * U + 46, o.n[p], 0, () => text(c, AVG(0, p) + "", 0, 0, { s: 50, w: 900 })); if (p && o.slice > 0) alpha(c, clamp(o.slice * 2), () => { rect(c, SLICE.x, SLICE.y, SLICE.w, SLICE.h, 0, RED, INK, 5.5); at(c, BX[1], SLICE.y + SLICE.h / 2 + 2, o.slice, 0, () => text(c, '+' + GAIN[0] + "", 0, 0, { s: 42, w: 900, c: '#fff6e2' })); }); line(c, [[BX[p] - 74, y], [BX[p] + 74, y]], INK, 9); } }
  if (o.dash > 0) { c.save(); c.setLineDash([12, 9]); line(c, [[BX[0] + 80, BASE - LOW * U], [lerp(BX[0] + 80, BX[1] - BW / 2 - 4, o.dash), BASE - LOW * U]], RED, 6); c.restore(); }
  for (let i = 0; i < 4; i++) { const q = o.fish(i), p = i >> 1; if (q.s > 0) fishy(c, { x: lerp(QX(i), BX[p] + (i & 1 ? 33 : -33), q.go), y: BASE - AVG(0, p) * U * o.k[p] - 5 - (q.up || 0), s: .62 * q.s, lw: 1.35, t, done: DONE[i], face: q.happy ? 'happy' : 'smile', arms: q.happy ? .7 : 0, shadow: 0, seed: i }); }
  if (o.lab > 0) lab(c, 270, 748, "Average taste score of 2 tests", { s: o.lab, fs: 28 });
}
// 불 칸 하나와 번호. k 0 표 안의 자리 → 1 막대 위의 자리. 먼저 옆으로 벌어지고 그다음 올라가서 서로 겹치지 않는다
function fireCell(c, i, k, t) { const g = G1, kx = seg(k, 0, .5), ky = seg(k, .46, 1), a = (i ? seg(k, .3, .7) : seg(k, 0, .3)) * Math.PI / 2, x = lerp(gx(g, 0), QX(i), kx), y = lerp(yy(i), QY0, ky); cell(c, i, 0, x, y, lerp(g.cw - 8, 114, kx), 106, lerp(g.s, 1.02, kx), g.fs, 1, t); text(c, i + 1 + "", x - 106 * Math.cos(a), y + 1 - 76 * Math.sin(a), { s: 29, w: 900 }); }
add({ id: 'fair', lines: ['l13', 'l14', 'l15'], pre: .5, gap: 1.1, post: 2.3, sfx: s => { const { Y, W, B1, B2, H2, R, S, V } = FT(s); return [['slide', s.m('l13', 0) - .35, .5], ['tick', s.m('l13', 1), .5], ['tick', Y, .5], ['tick', W, .5], ['pop', B1, .5], ['pop', B2, .5], ['ding', H2, .5], ['pop', s.m('l14', 0), .5], ['ding', s.m('l14', 1), .6], ['slide', R + .1, .4], ['whoosh', S[0], .4], ['whoosh', S[1], .5], ['tada', V, .7], ['pop', V + 1.25, .6]]; }, draw(c, u) {
  const t = u.t, { m, Y, W, B1, B2, H2, R, S, V } = FT(u), k = seg(t, m[0] - .38, m[0] + .3), Z = u.b('l13') + .25, H = u.m('l14', 0), I = u.m('l14', 1), LT = [.45, .65], gone = 1 - seg(t, R, R + .3), win = (p, q) => clamp((t - p) / .2) * clamp((q - t) / .2), y2 = [238, 586];
  A.wall(c); crew(c, t, 1 - seg(t, 0, .4), { mood: 'happy' });
  if (gone > 0) { const h2 = seg(t, H2 - .1, H2 + .15), dim = [seg(t, Y - .15, Y + .1) - h2, h2, h2], f = seg(t, 0, .35), head = [h2, seg(t, Y - .15, Y + .1) - h2, 1 - f + seg(t, W - .15, W + .1) - h2];
    alpha(c, gone, () => { for (const p of [0, 1]) half(c, p, k, { t, dim, head, move: t > R });
      gold(c, 270, y2[0], 500, 222, win(m[0] + .4, m[1] - .15)); gold(c, 270, y2[1], 500, 222, win(m[1], Y - .05));
      for (const p of [0, 1]) gold(c, gx(G1, 0), y2[p], G1.cw - 8, 220, win(H2, Z + .2) + (t > I ? clamp((t - I) / .25) : 0));
      // 시간 세로줄, 반죽 세로줄을 위와 아래에서 함께 짚는다
      for (const [j, b] of [[1, Y], [2, W]]) for (const p of [0, 1]) gold(c, gx(G1, j), y2[p], G1.cw - 8, 220, win(b, H2 - .05));
      const keep = 1 - seg(t, H - .3, H - .05); tag2(c, gx(G1, 0), MID, "Heat:", "different", pop(t, H2 + .1) * bump(t, I, .07, .5), RED, '#fff6e2'); if (keep > 0) alpha(c, keep, () => { tag2(c, gx(G1, 1), MID, "Time:", "balanced", pop(t, B1), GRN, '#fffdf0'); tag2(c, gx(G1, 2), MID, "Batter:", "balanced", pop(t, B2), GOLD, INK); });
      lab(c, 426, MID, "Taste gap", { s: pop(t, H), fs: 32, w: 186, c: CREAM }); arrow(c, 326, MID, 238, MID, seg(t, I - .1, I + .35), RED, 15); }); }
  if (t > R) { const go = p => seg(t, S[p] - .2, S[p] + .12), w = t > V; alpha(c, seg(t, R + .2, R + .5), () => duel(c, t, { axis: seg(t, R + .95, R + 1.15), k: S.map((q, p) => seg(t, q, q + LT[p])), n: S.map((q, p) => pop(t, q + LT[p])), lab: pop(t, R + 1.1), dash: seg(t, V + .75, V + 1.15), slice: pop(t, V + 1.25), fish: i => ({ s: pop(t, R + .85 + i * .04), go: go(i >> 1), happy: w && i > 1, up: w && i > 1 ? Math.abs(Math.sin(clamp((t - V) / .8) * TAU)) * 12 : 0 }) }));
    for (let i = 0; i < 4; i++) fireCell(c, i, clamp((t - R - .1) / .9), t); if (w) stars(c, BX[1], SLICE.y - 40, t, V, 90, 36); } } });

// ---------- 시간과 반죽도 같은 방법으로. 막대 높이는 20 대 10 대 4 ----------
const EB = 728, EU = 8, EX = [120, 270, 420], EH = GAIN[0] * EU;
function board(c, t, o) {      // K[j] 막대가 자란 정도, w[j] 그 세로줄로 묶어 견주는 정도
  const g = G2, bg = i => o.w.reduce((q, k, j) => mix(q, TINT[j][ROWS[i][j]], k), CREAM); sheet(c, g, { tint: bg, head: j => o.w[j] });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const k = o.w[j], v = ROWS[i][j], x = gx(g, j), y = gy(g, i); alpha(c, lerp(.28, 1, k), () => icon(c, j, v, x, y - 18 * k, lerp(.66, g.s, k), t)); if (k > 0) alpha(c, k, () => word(c, j, v, x, y + 22, g.fs)); }
  grid(c, g); rect(c, 16, 470, 508, 302, 16, CREAM, INK, 6); alpha(c, o.title ?? 1, () => text(c, "Points gained by the change", 270, 494, { s: 32, w: 900 })); line(c, [[56, EB], [500, EB]], INK, 5); text(c, '0', 39, EB, { s: 26, w: 900 });
  [0, 1, 2].forEach(j => { const h = GAIN[j] * EU * o.K[j]; if (h > 1) { rect(c, EX[j] - 46, EB - h, 92, h, 0, FCOL[j], INK, 5.5); at(c, EX[j], EB - h - 25, o.n[j], 0, () => text(c, '+' + GAIN[j] + "", 0, 0, { s: 40, w: 900, c: INKS[j] })); } text(c, NAME[j], EX[j], 752, { s: 32, w: 900, c: INKS[j] }); });
}
add({ id: 'effect', lines: ['l16', 'l17'], pre: 1.5, gap: .8, post: 1.3, sfx: s => { const a = s.m('l16', 0), b = s.m('l16', 1), T2 = Math.max(b, a + .75), M = s.m('l17', 1) - .3; return [['slide', .3, .5], ['pop', a, .5], ['pop', T2, .5], ['ding', Math.max(s.m('l16', 2), T2 + .8), .6], ['pop', s.m('l17', 0), .6], ['whoosh', M, .4], ['fizz', s.m('l17', 2), .5], ['sizzle', s.m('l17', 2) + .2, .5, 1.4], ['ding', s.b('l17') + .3, .7]]; }, draw(c, u) {
  const t = u.t, a = u.m('l16', 0), b = u.m('l16', 1), T2 = Math.max(b, a + .75), Q = Math.max(u.m('l16', 2), T2 + .8), f = u.m('l17', 0), M = u.m('l17', 1) - .3, hot = u.m('l17', 2), x = [seg(t, a - .1, a + .2), seg(t, T2 - .1, T2 + .2), seg(t, Q, Q + .3)], w = [1 - x[0] + x[2], x[0] - x[1], x[1] - x[2]], in0 = seg(t, .38, .7), gone0 = 1 - seg(t, .1, .4), k = seg(t, .35, 1.1);
  A.slide(c, clamp((t - M) / .42), () => { A.wall(c); floor(c);
    // 앞 장면의 20점 토막이 그대로 옮겨 와서 첫 막대가 된다
    if (gone0 > 0) alpha(c, gone0, () => { duel(c, t, { k: [1, 1], n: [1, 1], lab: 1, dash: 1, slice: 0, fish: i => ({ s: 1, go: 1, happy: i > 1 }) }); for (let i = 0; i < 4; i++) fireCell(c, i, 1, t); });
    if (in0 > 0) alpha(c, in0, () => board(c, t, { w, title: seg(k, .8, 1), K: [k < 1 ? 0 : 1, seg(t, a, a + .5), seg(t, T2, T2 + .45)], n: [pop(t, 1.05) * bump(t, Q, .12) * bump(t, f, .12), pop(t, a + .45), pop(t, T2 + .4)] }));
    if (k < 1) { const h = lerp(SLICE.h, EH, k), y = lerp(SLICE.y, EB - EH, k), q = lerp(SLICE.w, 92, k), X = lerp(BX[1], EX[0], k); rect(c, X - q / 2, y, q, h, 0, RED, INK, 5.5); alpha(c, 1 - seg(k, .6, .85), () => text(c, '+' + GAIN[0] + "", X, y + h / 2 + 2, { s: lerp(42, 34, k), w: 900, c: '#fff6e2' })); }
    if (t > Q) alpha(c, x[2], () => { c.save(); c.setLineDash([12, 10]); line(c, [[EX[0] + 52, EB - EH], [494, EB - EH]], RED, 4.5); c.restore(); }); if (t > f) { gold(c, EX[0], EB - EH / 2, 98, EH + 4, clamp((t - f) / .25)); stars(c, EX[0], 640, t, f, 58, 74); } }, () => {
    const v = seg(t, hot, hot + .6), n = clamp((t - hot - .2) / Math.max(1, u.b('l17') - hot)), y = t > u.b('l17') + .2; kitchen(c, t, { lv: v, fish: [{ done: lerp(-1, 0, n), face: y ? 'happy' : 'smile', arms: y ? .7 : 0 }], boss: { mood: v > .5 ? 'happy' : 'smile', look: t < hot + .6 ? [.6, -.7] : [.8, .1], handR: [58, -92] }, over: () => { panel(c, 0, v, 410, 200, 1.15, t, { hi: seg(t, hot, hot + .2), wk: bump(t, hot + .3, .25) }); if (y) [[GX + 74, PY - 150], [GX + 96, PY - 70], [GX - 58, PY - 178]].forEach(([p, q], i) => star(c, p, q, (t - u.b('l17') - .2 - i * .12) / .8, 1.25)); } }); }); } });

// ---------- 이름 붙이기: 어느 두 줄을 골라도 네 가지 짝이 한 번씩 ----------
const PAIRS = [[0, 1], [0, 2], [1, 2]], PN = ["Heat and time", "Heat and batter", "Time and batter"];
add({ id: 'name', lines: ['l18'], tr: 'push', pre: 3, post: 3.8, sfx: s => { const S = i => lerp(.6, s.m('l18', 0) - .15, i / 3); return [...[0, 1, 2].flatMap(p => [0, 1, 2, 3].map(i => ['tick', S(p) + .15 + i * .18, .4])), ['tada', s.m('l18', 0), .9]]; }, draw(c, u) {
  const t = u.t, g = G3, N = u.m('l18', 0), S = i => lerp(.6, N - .15, i / 3), p = t < S(0) || t >= S(3) ? -1 : t < S(1) ? 0 : t < S(2) ? 1 : 2, s0 = p >= 0 ? S(p) : 0, off = p >= 0 ? seg(t, s0, s0 + .15) * (1 - seg(t, S(p + 1) - .15, S(p + 1))) : 0, D = p >= 0 ? PAIRS[p] : []; A.wall(c); floor(c);
  sheet(c, g, { head: j => D.includes(j) ? off : 0 }); cells(c, g, t, () => 1); if (p >= 0) for (let j = 0; j < 3; j++) if (!D.includes(j)) alpha(c, .74 * off, () => rect(c, gx(g, j) - g.cw / 2 + 3, g.y + g.hh + 3, g.cw - 6, g.rh * 4 - 6, 6, CREAM, null)); grid(c, g);
  for (let i = 0; i < 4; i++) { const z = t > N ? Math.abs(Math.sin(clamp((t - N - i * .1) / .7) * TAU)) * 7 : 0; fishy(c, { x: 467, y: gy(g, i) + 52 - z, s: .78, t, done: DONE[i], face: t > N ? 'happy' : 'smile', shadow: 0, seed: i }); }
  // 네 줄이 하나씩 켜지고, 켜질 때마다 줄 오른쪽 끝에 체크가 붙는다
  if (p >= 0) for (let i = 0; i < 4; i++) { const b = s0 + .15 + i * .18, z = clamp((S(p + 1) - t) / .15), k = clamp((t - b) / .16) * z, y = gy(g, i); if (k <= 0) continue; if (D[1] - D[0] === 1) gold(c, (gx(g, D[0]) + gx(g, D[1])) / 2, y, g.cw * 2 - 10, g.rh - 12, k); else { alpha(c, clamp(k * 2), () => { line(c, [[gx(g, 0) + 54, y], [gx(g, 2) - 54, y]], INK, 12); line(c, [[gx(g, 0) + 54, y], [gx(g, 2) - 54, y]], '#e8a92c', 6); }); for (const j of D) gold(c, gx(g, j), y, g.cw - 10, g.rh - 12, k); }
    badge(c, 503, y - 38, pop(t, b + .04, .22) * z, '#4d7a58'); }
  if (p >= 0) alpha(c, off, () => { text(c, PN[p], 270, 104, { s: 54, w: 900, c: CREAM, line: INK, lw: 15 }); }); lab(c, 270, 176, "Each combination once", { s: pop(t, S(0) + .9) * clamp((N - .1 - t) / .15), fs: 34, c: C.goldL });
  if (t > N - .1) at(c, 270, 129, pop(t, N, .35), 0, () => { text(c, 'Orthogonal', 0, -38, { s: 76, w: 900, c: C.goldL, line: INK, lw: 18 }); text(c, 'Array', 0, 38, { s: 76, w: 900, c: C.goldL, line: INK, lw: 18 }); }); if (t > N) stars(c, 270, 180, t, N + .1, 170, 20); } });

(window.QS ??= {})['E06'] = { name: "How did he know after 4 tests?", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E06, window.QS_TIME.E06), s = pl.shots.find(x => x.id === 'name'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 6', 540, 220); fit("How did he know", 366, 124, '#33291f'); fit("after 4 tests?", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -228); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.4); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Orthogonal array", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'turn'], ['warm', 'turn', 'ask'], ['night', 'ask', 'mix', { gain: .5 }], ['think', 'mix', 'fair'], ['warm', 'fair', 'effect'], ['bright', 'effect', 'name', { gain: .7 }], ['outro', 'name', 'end']],
  poster: c => { kitchen(c, 2.6, { lv: 1, fish: [{ face: 'happy', arms: .6 }], boss: { mood: 'happy' }, over: () => stars(c, GX, PY - 80, 2.6, 2.2, 64, 34) }); title(c); } };
})();

(window.QS_TIME??={})["E06"]={"l1":{"d":5.091,"m":[3.01,5.091],"k":[0.49,4.04],"e":"016999310114962114565430006732115740000465201333321000000000063052004765554422100035664226514555554320"},"l2":{"d":4.77,"m":[2.05,3.54,4.77],"k":[0.28,1.14,2.5,3.73],"e":"028611278973157420000005899601366545530000687777557777545543210000000001511681022555774243320010"},"l3":{"d":1.412,"k":[0.67],"e":"03802598328567767722057756430"},"l4":{"d":2.457,"k":[0.87],"e":"01788850000000000474221399885257664117841045343200"},"l5":{"d":4.135,"m":[2.54,4.135],"k":[1.04,1.7,3.48],"e":"02898412258887663100015763048787363136764222000000001743949862048863114645411555321"},"l6":{"d":7.168,"m":[1.34,4.83,7.168],"k":[0.07,0.7,1.38,2.13,3.19,3.76,6.4],"e":"014799999776412554313331000001157740003565355544203333332100000025631002554444313332220000000000003036665766530000035852301441002543333412332100"},"l7":{"d":3.013,"m":[1.56,3.013],"k":[0.57,2.13],"e":"0029887751039466147766555531455463116761000783012553211001100"},"l8":{"d":3.418,"m":[2.03,3.418],"k":[0.74,2.85],"e":"002976117310221277410000399843210000000003544245400445554010345233320"},"l9":{"d":2.776,"m":[1.58,2.776],"k":[0.57,2.28],"e":"00398756911356742443100000000000351145444463111454322210"},"l10":{"d":4.926,"m":[1.08,3.44,4.926],"k":[2.22,4.1],"e":"017940136896457520000007401661135555542004653113894013334443100000000035777887125765555554143333310"},"l11":{"d":3.01,"m":[1.28,3.01],"k":[1.6,2.63],"e":"0178347896488201477642000014667411789500000024434666654443200"},"l12":{"d":6.052,"m":[1.87,3.84,6.052],"k":[1.02,2.09,2.82,4.31,5.74],"e":"02998728943777777310434465421000000000064476121685116751573110456543310000000049887703565421100000676433677554343145554210"},"l13":{"d":6.453,"m":[1.68,3.42,5.29,6.453],"k":[0.81,2.03,5.33,3.46,3.88,4.25],"e":"0048730062269998756765651046777510467765423565343011433210000000000001267779677645533444552134321000000000477775622751232045102200","cue":1},"l14":{"d":4.133,"m":[1.05,2.61,4.133],"k":[1.09,3.82],"e":"04910401693047888741012962044322477752364024330000000443610037474454330432223106752"},"l15":{"d":2.288,"m":[1.49,2.288],"k":[0.3,1.53],"e":"0377777698868611698851475116345555563101332210"},"l16":{"d":3.89,"m":[2.06,3.89],"k":[1.78,2.22,3.06],"e":"027359883089921455320012266542343101245687866654554444444422335531103333201542"},"l17":{"d":3.889,"m":[1.86,3.889],"k":[0.07,2.05,3.31],"e":"039812689665321887620551244422000000001897226116776665666745624511126865335431"},"l18":{"d":5.169,"m":[1.67,3.97,5.169],"k":[4.1],"e":"02325965796351037850156431100011011578864411000443004765221100000000027311149966644431047455443323432210"}};
