/* Episode 13 in English for a Short. Made from ep/13.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "For years,/Mr. Kim has wanted|every fish-shaped/pastry to *taste good*.", say: "For ^years, Mister Kim has wanted ^every fish-shaped pastry to ^taste good." },
  l2: { w: 'n', t: "Even today, he uses/the same *batter*|and the same *beans*/as before.", say: "Even ^today, he uses the same ^batter and the same ^beans ^as before." },
  l3: { w: 'n', t: "But now,/customers are waiting|in *a long line*.", say: "But now, ^customers are waiting in ^a long line." },
  l4: { w: 'n', t: "Whenever they come,|the pastries/*taste good*.", say: "^Whenever they come, the pastries ^taste good." },
  l5: { w: 'n', t: "The ingredients/are the same, so why?", say: "^The ingredients are the same, so ^why?" },
  l6: { w: 'n', t: "The reason is that|even when/the weather changes,|the pastries still/come out *just right*.", say: "The reason is that even when ^the weather ^changes, the pastries ^still come out ^just right." },
  l7: { w: 'n', t: "Before, on cold days|they were/*undercooked*,|and on hot days/they were *burnt*.", say: "Before, on ^cold days they were ^undercooked, and on ^hot days they were ^burnt." },
  l8: { w: 'n', t: "For customers,/that was *a loss*.|And Mr. Kim/*lost customers*.", say: "For ^customers, that was ^a loss. And ^Mister Kim ^lost customers." },
  l9: { w: 'n', t: "But he *can’t change*/the weather.", say: "But he ^can't change ^the weather." },
  l10: { w: 'n', t: "So instead,|he *changed*/how he cooked.", say: "So ^instead, he ^changed ^how he cooked." },
  l11: { w: 'n', t: "On cold days/and hot days,|he cooked/with the lid *open*,|and then/with it *closed*.", say: "On ^cold days and ^hot days, he cooked with the lid ^open, and then with it ^closed." },
  l12: { w: 'n', t: "With the lid *closed*,|the pastries/came out *just right*|on both cold/and hot days.", say: "With the lid ^closed, the pastries came out ^just right on both ^cold and ^hot days." },
  l13: { w: 'n', t: "A closed lid makes|the weather/matter *less*.", say: "^A closed lid makes ^the weather matter ^less." },
  l14: { w: 'n', t: "He cooked them/that way again,|to make sure/it *really worked*.", say: "He cooked them that way ^again, to make ^sure it ^really worked." },
  l15: { w: 'n', t: "Undercooked/and burnt pastries|became/*much less common*.", say: "^Undercooked and ^burnt pastries became ^much less common." },
  l16: { w: 'n', t: "For customers/and for Mr. Kim,|the loss got *smaller*.", say: "For ^customers and for ^Mister Kim, the loss got ^smaller." },
  l17: { w: 'n', t: "The weather and other/things change.|Making products come/out right anyway,|and cutting the loss,|is called/*quality engineering*.", say: "The weather and other things ^change. Making products ^come out right anyway, and ^cutting the loss, is called ^quality engineering." },
};
// ---------- 이 편 내내 같은 약속: 왼쪽은 추운 날, 오른쪽은 더운 날. 불과 시간은 늘 같고 바뀌는 것은 붉은 뚜껑뿐. 익은 정도는 RAWD 덜 익음, 0 알맞음, 1 탐. 날개 달린 동전은 손해 ----------
const DAY = [{ x: 135 }, { x: 405 }], LV = 1, MIN = 2, RAWD = -.9;
const RED = '#c9553d', GRN = '#6f9c78', CREAM = '#fffaf0';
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
// 불꽃 표시. 바닥 가운데가 (x, y). lv 0 작은 것 하나 ~ 1 큰 것 셋
const fire = (c, x, y, s, lv, t = 0) => at(c, x, y, s, 0, () => { const m = lerp(.5, 1.02, lv), q = lv * .84; if (lv > .04) for (const k of [-1, 1]) flame(c, k * lerp(18, 54, lv), 0, q, { t, seed: k * 2, lw: Math.min(14, 5 / q) }); flame(c, 0, 0, m, { t, lw: 5 / m }); });
const pop = (t, a, d = .3) => back(clamp((t - a) / d));
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
// 굽는 시간 시계. 한 바퀴가 6분이라 2분과 4분의 차이가 한눈에 보인다
function dial(c, x, y, r, m) {
  const a = m / 6 * TAU; rect(c, x - r * .16, y - r * 1.3, r * .32, r * .34, 4, C.woodD, INK, Math.max(3, r * .08)); circ(c, x, y, r, CREAM, INK, Math.max(3.5, r * .11));
  if (m > .01) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .84, -Math.PI / 2, a - Math.PI / 2); c.closePath(); c.fillStyle = '#a3c4a5'; c.fill(); }
  for (let i = 0; i < 6; i++) { const b = i / 6 * TAU; line(c, [[x + Math.sin(b) * r * .7, y - Math.cos(b) * r * .7], [x + Math.sin(b) * r * .85, y - Math.cos(b) * r * .85]], INK, Math.max(2.5, r * .07)); }
  line(c, [[x, y], [x + Math.sin(a) * r * .62, y - Math.cos(a) * r * .62]], RED, Math.max(3.5, r * .11)); circ(c, x, y, r * .1, INK, null);
}
// 화살표. k 만큼 자란다
function arrow(c, x0, y0, x1, y1, k, col, w = 15) {
  if (k <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), X = lerp(x0, x1, k), Y = lerp(y0, y1, k), h = w * 1.9 * Math.min(1, k * 2);
  const sh = (cl, e) => { line(c, [[x0, y0], [X - Math.cos(a) * h, Y - Math.sin(a) * h]], cl, w + e * 2); c.beginPath(); c.moveTo(X, Y); c.lineTo(X - Math.cos(a - .62) * h * 1.5, Y - Math.sin(a - .62) * h * 1.5); c.lineTo(X - Math.cos(a + .62) * h * 1.5, Y - Math.sin(a + .62) * h * 1.5); c.closePath(); paint(c, cl, cl, e * 2 + 3); };
  sh(INK, 5); sh(col, 0);
}
const dish = (c, x, y, r) => { alpha(c, .14, () => circ(c, x, y + r * .1, [r * 1.05, r * .24], INK, null)); circ(c, x, y, [r, r * .22], CREAM, INK, 5); circ(c, x, y - 1, [r * .68, r * .12], '#ece2cb', null); };
// ---------- 날씨 ----------
const COLD = '#5f8279', HOT = '#f0b44a', DROP = '#cfe6e0';
const dayTag = (c, i, x, y, k = 1, fs = 38) => lab(c, x, y, i ? "Hot day" : "Cold day", { s: k, fs, c: i ? HOT : COLD, tc: i ? INK : '#fffdf0' });
const face = (c, s, m) => at(c, 0, 0, s, 0, () => { for (const k of [-1, 1]) { circ(c, k * 13, -3, 4.4, INK, null); circ(c, k * 23, 7, [6, 4], '#ee9d80', null); } path(c, m ? 'M-7 9L7 9' : 'M-7 7Q0 15 7 7', null, INK, 4); });
const sunny = (c, x, y, s, t, o = {}) => at(c, x, y, s, 0, () => { c.save(); c.rotate(t * .15); for (let i = 0; i < 10; i++) { c.rotate(TAU / 10); path(c, 'M-9 -46L0 -64L9 -46Z', '#f0a63c', INK, 4.5); } c.restore(); circ(c, 0, 0, 38, '#ffd566', INK, 5.5); face(c, 1, o.calm); });
const PUFF = [[-46, 8, 24], [-22, -14, 28], [16, -18, 31], [46, 4, 26], [14, 14, 25], [-16, 14, 25]];
const snowy = (c, x, y, s, t, o = {}) => at(c, x, y, s, 0, () => { for (let i = 0; i < 4; i++) { const p = (t * .35 + i * .27) % 1; alpha(c, Math.sin(p * Math.PI), () => circ(c, -42 + i * 28 + Math.sin(p * 6 + i) * 4, 38 + p * 32, 6, '#fffef8', INK, 3)); } for (const [q, r, z] of PUFF) circ(c, q, r, z + 5, INK, null); for (const [q, r, z] of PUFF) circ(c, q, r, z, '#f4f5ec', null); face(c, 1, o.calm); });
const icon = (c, i, x, y, s, t, o) => i ? sunny(c, x, y, s, t, o) : snowy(c, x, y, s, t, o);
const half = (c, i, f) => { c.save(); c.beginPath(); c.rect(i * 270, 0, 270, 960); c.clip(); f(); c.restore(); };
// 반으로 나눈 화면: 왼쪽 추운 날, 오른쪽 더운 날
function sky(c, t) {
  half(c, 0, () => { const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#87a399'); g.addColorStop(1, '#bccdc3'); c.fillStyle = g; c.fillRect(0, 0, 270, 960); A.snow(c, t, 70, .95); });
  half(c, 1, () => { const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#fbd98c'); g.addColorStop(1, '#fdf0cd'); c.fillStyle = g; c.fillRect(270, 0, 270, 960); });
  line(c, [[270, -5], [270, 965]], INK, 6);
}
const CY = 690, heads = (c, t, s = .84) => DAY.forEach((d, i) => { dayTag(c, i, d.x, 94); icon(c, i, d.x, 178, i ? s * .93 : s, t); });
const both = (c, k) => dial(c, 270, 652, 27, MIN * clamp(k));   // 두 날이 함께 쓰는 시계: 굽는 시간이 같다
// ---------- 굽는 틀: 붕어빵을 눕혀 굽는 판과 유리창이 있는 붉은 뚜껑. 바닥 가운데가 (x, y), 판은 y-204 ~ y-66, open 1 활짝 열림 ~ 0 덮임 ----------
const LH = 138, LW = 104;
function poly(c, P, r) { const n = P.length, a = P[n - 1], b = P[0]; c.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (let i = 0; i < n; i++) c.arcTo(...P[i], ...P[(i + 1) % n], r); c.closePath(); }
function lid(c, o) {
  const k = o.open ?? 1, v = Math.cos(Math.PI * (1 - k)), z = Math.sin(Math.PI * k), f = LW * (1 + .1 * z), Y = q => -204 - q * LH * v, X = q => lerp(LW, f, q), r = Math.min(16, Math.abs(LH * v) * .3), e = Y(1), sg = v < 0 ? 1 : -1;
  if (!o.halo) rect(c, -36, e + (sg > 0 ? -3 : -13), 72, 16, 7, C.woodD, INK, 5);
  const O = [[-LW, -204], [LW, -204], [f, e], [-f, e]], I = [[-X(.13) + 19, Y(.13)], [X(.13) - 19, Y(.13)], [X(.87) - 19, Y(.87)], [-X(.87) + 19, Y(.87)]];
  if (o.halo) { c.beginPath(); poly(c, O, r); paint(c, null, '#ea8a34', 37); paint(c, null, '#fffbe2', 27); return; }
  c.beginPath(); poly(c, I, r * .6); c.fillStyle = v < 0 ? 'rgba(250,247,232,.16)' : 'rgba(250,247,232,.55)'; c.fill();
  c.beginPath(); poly(c, O, r); poly(c, I, r * .6); c.fillStyle = C.terra; c.fill('evenodd'); c.beginPath(); poly(c, O, r); paint(c, null, INK, 5.5); c.beginPath(); poly(c, I, r * .6); paint(c, null, INK, 4.5);
  alpha(c, .8 * Math.abs(v), () => { for (const [q, w] of [[-74, 6], [-62, 4]]) line(c, [[q, Y(.56)], [q + 14, Y(.28)]], '#ffffff', w); });
  for (const q of [-58, 58]) rect(c, q - 13, -211, 26, 14, 5, '#8d7b6c', INK, 4.5);
}
function mold(c, x, y, s, o = {}) {
  const t = o.t || 0, k = o.open ?? 1; at(c, x, y, s, 0, () => {
    alpha(c, .16, () => circ(c, 0, 3, [112, 9], INK, null)); glow(c, 0, -36, 130, '#ff9d4a', .55); if (o.hi) alpha(c, o.hi, () => lid(c, { open: k, halo: 1 }));
    for (const q of [-1, 1]) { line(c, [[q * 86, -68], [q * 94, 0]], INK, 15); line(c, [[q * 86, -68], [q * 94, 0]], '#7b6d60', 6.5); }
    rect(c, -78, -10, 156, 12, 5, '#6d5a4b', INK, 5); fire(c, 0, -9, .5, LV, t);
    if (k >= .5) lid(c, o);
    rect(c, -LW, -204, LW * 2, LH, 16, '#6a5b4f', INK, 5.5); rect(c, -LW + 13, -191, LW * 2 - 26, LH - 26, 12, '#4f433a', null);
    if (o.fish) fishy(c, { x: 0, y: -75, s: .98, t, shadow: 0, ...o.fish });
    if (k < .5) lid(c, o); else for (const q of [-58, 58]) rect(c, q - 13, -211, 26, 14, 5, '#8d7b6c', INK, 4.5);
  });
}
const bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
const wisp = (c, x, y, t, a = .6, n = 3, h = 90, w = 24, lw = 9) => A.steam(c, x, y, t, { c: '#7a6b5f', a, n, h, w, lw });
const warm = (c, x, y, t, a = .7, h = 80) => A.steam(c, x, y, t, { c: '#fffdf4', a, n: 3, h, w: 26, lw: 8 });
const Z = v => Math.max(0, v);
// 한 가지 날씨로 채운 하늘
const skyOne = (c, i, t) => { const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, i ? '#fbd98c' : '#87a399'); g.addColorStop(1, i ? '#fdf0cd' : '#bccdc3'); c.fillStyle = g; c.fillRect(-10, -10, 560, 980); if (!i) A.snow(c, t, 70, .95); };
// 날씨 바뀜: 오른쪽에서 새 날씨가 밀려온다. k 0 앞 날씨 ~ 1 뒤 날씨
function wipe(c, k, a, b, x0 = 0, x1 = 540) { if (k <= 0) return a(); if (k >= 1) return b(); const X = lerp(x1, x0, ease(k)); c.save(); c.beginPath(); c.rect(x0 - 10, -10, X - x0 + 10, 980); c.clip(); a(); c.restore(); c.save(); c.beginPath(); c.rect(X, -10, x1 - X + 10, 980); c.clip(); b(); c.restore(); line(c, [[X, -10], [X, 970]], INK, 6); }
// 반죽 통과 팥 통: 어느 장면에서나 같은 모양, 같은 크기, 같은 자리
const PX = [84, 456], PS = 1.35, PB = 706, pots = (c, k0 = 1, k1 = 1, y = PB) => [["Batter", '#f7e9c4', k0], ["Beans", A.BEAN, k1]].forEach(([s, col, k], i) => { if (k > 0) { const Y = y + (1 - k) * 170; A.pot(c, PX[i], Y, PS, 1, '', col); at(c, PX[i], Y, PS, 0, () => { rect(c, -45, -56, 90, 36, 7, '#fffaf0', INK, 4); text(c, s, 0, -37, { s: 25, w: 900 }); }); } });
const ring = (c, x, y, w, h, k) => { if (k > 0) alpha(c, clamp(k), () => { c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 26); paint(c, null, '#ea8a34', 13); paint(c, null, '#fff3b8', 6); }); };
const potRing = (c, i, k) => ring(c, PX[i], PB - 62, 161, 162, k);
// 글자 없는 달력. n 장이 떨어져 나갔다
const calPage = (c, seed) => { rect(c, -58, -40, 116, 100, [0, 0, 12, 12], CREAM, INK, 5.5); for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) rect(c, -45 + q * 24, -20 + r * 24, 17, 15, 4, (r * 4 + q + seed * 5) % 7 === 3 ? RED : '#dccfb0', null); };
const calendar = (c, x, y, F = []) => at(c, x, y, 1, 0, () => { calPage(c, F.length); [...F].reverse().forEach((k, j) => { const i = F.length - 1 - j; if (k >= 1) return; at(c, -k * (150 + i * 26), k * k * 260 - Math.sin(k * Math.PI) * 50, 1, -k * 1.5, () => alpha(c, 1 - clamp((k - .7) / .3), () => calPage(c, i))); }); rect(c, -58, -62, 116, 28, [12, 12, 0, 0], C.sageD, INK, 5.5); for (const z of [-30, 30]) line(c, [[z, -72], [z, -52]], INK, 8); });
// 반으로 가른 붕어빵: 두 쪽의 속이 보인다. raw 면 속이 하얗고 반죽이 늘어지고 흐른다. k 벌어진 만큼
function cutFish(c, o) {
  const k = clamp(o.k ?? 1), t = o.t || 0, Y = -64, raw = o.raw, f = { ...o, x: 0, y: 0, s: 1, shadow: 0, op: undefined }, crust = raw ? '#e2cfa0' : '#c98238', dough = raw ? '#fffef8' : '#ffe9b4';
  const face = y => { circ(c, 0, y, [33.5, 14], crust, INK, 5); circ(c, 0, y, [27.5, 10], dough, null); circ(c, 0, y, [raw ? 9 : 15, raw ? 3.6 : 5.6], A.BEAN, null); };
  const part = (y0, y1) => { c.save(); c.beginPath(); c.rect(-70, y0, 140, y1 - y0); c.clip(); c.save(); const q = new Path2D(FBODY); q.addPath(new Path2D(FTAIL)); c.clip(q); fishy(c, f); c.restore(); path(c, FTAIL, null, INK, 5); path(c, 'M0 -13C-27 -20 -35 -54 -31 -84', null, INK, 5.5); path(c, 'M31 -84C35 -54 27 -20 0 -13', null, INK, 5.5); path(c, 'M-31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84', null, INK, 5.5); c.restore(); };
  at(c, o.x, o.y, o.s || 1, 0, () => {
    alpha(c, .16, () => circ(c, 0, 2, [32, 6], INK, null)); if (k <= 0) return fishy(c, f);
    part(Y, 20); face(Y);
    if (raw) { const g = 1 + .05 * Math.sin(t * 2); path(c, 'M-27 -58C-28 -44 -26 -32 -21 -32C-15 -32 -16 -46 -11 -49C-8 -42 -8 -22 -2 -22C5 -22 3 -42 8 -49C11 -44 12 -36 17 -36C23 -36 25 -48 27 -58C14 -50 -14 -50 -27 -58Z', '#fffef8', '#bba97c', 3); for (const [a, b] of [[-17, -17], [17, 17]]) for (const [cl, w] of [['#bba97c', 11], ['#fffef8', 6.5]]) path(c, `M${a} ${Y - 1}Q${a * .8 + 4 * k} ${(Y - 20 * k * g).toFixed(1)} ${(b + 7 * k).toFixed(1)} ${(Y - 38 * k).toFixed(1)}`, null, cl, w); }
    at(c, 7 * k, Y - 41 * k, 1, .2 * k, () => { c.save(); c.translate(0, -Y); part(-140, Y); c.restore(); face(0); });
  });
}
const veil = (c, i, k) => alpha(c, .74 * k, () => half(c, i, () => { const g = c.createLinearGradient(0, 270, 0, 350), z = i ? '253,240,205' : '188,205,195'; g.addColorStop(0, `rgba(${z},0)`); g.addColorStop(1, `rgb(${z})`); c.fillStyle = g; c.fillRect(0, 270, 540, CY - 273); }));
const tick = (c, x, y, k, r = 34) => { if (k > 0) at(c, x, y, k, 0, () => { circ(c, 0, 0, r, GRN, INK, 5.5); line(c, [[-r * .45, 0], [-r * .1, r * .36], [r * .48, -r * .36]], '#fffdf0', r * .24); }); };
// 손해: 날개 달린 동전. 한 사람 머리 위에 네 개까지. K[i] 는 i 번째 동전이 떠오른 만큼 0~1
const FLY = [[-58, 0], [58, 0], [-58, -78], [58, -78]];
const losses = (c, x, y0, y, t, K, s = 1, mid = 0) => K.forEach((k, i) => { if (k <= 0) return; const e = ease(k), m = i === 2 ? 1 - mid : 1; alpha(c, clamp(k * 4), () => A.wings(c, x + FLY[i][0] * s * e * m, lerp(y0, y + FLY[i][1] * s * m, e) + Math.sin(t * 2.4 + i * 1.7) * 4, lerp(12, 23, e) * s, t * .5 + i)); });
const up = (t, a) => [0, 1, 2, 3].map(i => clamp((t - a - i * .16) / .7));
const lossTag = (c, k, x = 270, y = 154) => lab(c, x, y, "Loss", { s: k, fs: 44, c: RED, tc: '#fff6e2' }), oldTag = (c, x = 270, y = 84, k = 1) => lab(c, x, y, "Before", { s: k, fs: 42 });
// 가게 앞 길. 눈이 쌓인 추운 날
function street(c, t) {
  const g = c.createLinearGradient(0, 0, 0, 610); g.addColorStop(0, '#87a399'); g.addColorStop(1, '#c6d5ca'); c.fillStyle = g; c.fillRect(-10, -10, 560, 640);
  [[-30, 210], [100, 260], [236, 200], [356, 270], [470, 220]].forEach(([x, h]) => { c.fillStyle = '#9bb3a7'; c.fillRect(x, 610 - h, 112, h); path(c, `M${x - 12} ${610 - h}L${x + 56} ${566 - h}L${x + 124} ${610 - h}Z`, '#eef2ea', null); });
  c.fillStyle = '#e6ece0'; c.fillRect(-10, 600, 560, 380); alpha(c, .5, () => line(c, [[-10, 600], [550, 600]], '#b7c6b8', 5));
}
const stallAt = (c, x, y, s, t, act, face = 'smile') => A.shop(c, x, y, s, t, { face, act: { mood: 'smile', ...act } });
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Same batter,", 84, 54, CREAM, 15); F("better pastries?", 150, 60, C.goldL, 16); };
// 계산대 뒤에서 구워진 붕어빵이 솟아 접시에 내려앉는다. a 솟는 때. 앞뒤 순서는 back 으로 나눈다
const rise = (c, t, a, x, s, back2, { top = CY - 70, land = CY + 20, ...o } = {}) => { const k = clamp((t - a) / .62); if (k <= 0 || (k < .5) !== back2) return; const y = k < .5 ? lerp(CY + 150 * s, top, out(k * 2)) : lerp(top, land, inn(k * 2 - 1)); fishy(c, { x, y, s, t, face: 'happy', shadow: 0, done: 0, sq: A.squash(t - a - .62, .12), ...o }); };

const shots = [], add = s => shots.push(s);
// ---------- 목적: 예전부터 바라던 것. 그 모습이 벽의 사진이 되고, 오늘도 같은 통 두 개를 꺼낸다 ----------
function past(c, t, m, ti, live) {
  A.wall(c); if (live !== 0) calendar(c, 462, 492); who(c, 'boss', { x: 270, y: 840, s: 1.72, t, mood: t > m[1] ? 'happy' : t > m[0] ? 'smile' : 'think', look: t > m[0] - .3 ? [0, -.8] : [.7, -.2], handL: [-58, -70], handR: [58, -70] }); A.counter(c, CY); pots(c);
  const p = pop(t, m[0] - .1); if (p > 0) { for (const [d, r] of [[118, 9], [138, 6]]) circ(c, 270, 304 + d, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 304, p, 0, () => { circ(c, 0, 0, [196, 106], CREAM, INK, 6); [-1, 0, 1].forEach(i => { const q = pop(t, i < 0 ? m[0] + .12 : m[1] + i * .3); if (q > 0) fishy(c, { x: i * 100, y: 70, s: 1.08 * q, t, seed: i, face: t > m[2] ? 'happy' : 'smile', arms: t > m[2] ? .6 : 0, shadow: 0 }); }); stars(c, 0, -6, t, m[2] + .1, 150, 60); }); }
  if (ti > 0) alpha(c, ti, () => title(c));
}
add({ id: 'goal', lines: ['l1', 'l2'], pre: .45, gap: 1.35, post: 1.2, sfx: s => { const B = s.b('l1') + .3; return [['pop', s.m('l1', 0), .6], ['ding', s.m('l1', 2) + .1, .5], ['shutter', B - .05, .5], ['paper', B + .35, .5], ['pop', s.m('l2', 1), .6], ['pop', s.m('l2', 2), .6], ['sizzle', s.m('l2', 3) - .2, .3, 1.4]]; }, draw(c, u) {
  const t = u.t, m = [0, 1, 2].map(i => u.m('l1', i)), B = u.b('l1') + .3, k = seg(t, B, B + .85), [, b, p, g] = [0, 1, 2, 3].map(i => u.m('l2', i));
  if (k <= 0) return past(c, t, m, 1 - seg(t, B - .35, B - .05));
  const F = [0, 1, 2, 3, 4].map(i => clamp((t - B - .3 - i * .17) / .8)), G = [g - .1, g + .3, g + .7], X = [208, 270, 332], LOW = { top: CY - 2, land: CY + 34 }, bk = seg(t, g - .6, g - .1);
  A.wall(c); calendar(c, 462, 492, F); who(c, 'boss', { x: 270, y: 840, s: 1.72, t, mood: t > g ? 'happy' : 'smile', look: t < g ? [t < p - .2 ? -.8 : .8, .3] : [0, .5], handL: [-58, -70], handR: [58, -70] });
  if (bk > 0) { glow(c, 270, 704, 132, '#ff8f3a', bk * (.8 + .08 * Math.sin(t * 6))); for (const x of [174, 366]) warm(c, x, 672, t, bk, 76); } G.forEach((a, i) => rise(c, t, a, X[i], .68, true, LOW));   // 계산대 뒤의 불빛과 김: 굽는 중
  pots(c, t < b - .25 ? 0 : back(clamp((t - b + .25) / .4)), t < p - .25 ? 0 : back(clamp((t - p + .25) / .4)), PB); A.counter(c, CY); c.save(); c.beginPath(); c.rect(0, 540, 540, PB - 540 + 8); c.clip(); pots(c, clamp((t - b + .25) / .4) >= 1 ? 1 : 0, clamp((t - p + .25) / .4) >= 1 ? 1 : 0); c.restore();
  if (k > .3) dish(c, 270, 726, 104); G.forEach((a, i) => rise(c, t, a, X[i], .68, false, { seed: i, ...LOW }));
  // 예전 모습 사진
  const z = lerp(1, .74, k), rh = lerp(960, 366, k), dx = lerp(0, 70, k), dy = lerp(0, 92, k), ry = lerp(0, 452, k); if (k >= 1) line(c, [[200, 90], [270, 40], [340, 90]], INK, 4);
  c.save(); c.beginPath(); c.rect(dx, dy, 540 * z, rh * z); c.clip(); c.translate(dx, dy); c.scale(z, z); c.translate(0, -ry); past(c, Math.min(t, B), m, 0); c.restore();
  c.beginPath(); c.rect(dx, dy, 540 * z, rh * z); paint(c, null, INK, 22 * k + .1); paint(c, null, C.woodL, 13 * k + .1); if (k >= 1) at(c, dx, dy, z, 0, () => { c.translate(0, -ry); [b, p].forEach((a, i) => potRing(c, i, seg(t, a, a + .2))); });
  [b, p].forEach((a, i) => potRing(c, i, seg(t, a + .1, a + .3))); } });

// ---------- 지금: 줄이 길고, 추운 날에도 더운 날에도 맛있다 ----------
const Q = ['man', 'aunt', 'kid', 'student', 'lady', 'girl', 'man'], TRIO = [['man', 96, 1.6], ['lady', 270, 1.6], ['kid', 446, 2.1]];
const WW = u => Math.min(Math.max(u.m('l4', 0), u.a('l4') + .7), u.m('l4', 1) - 1);
add({ id: 'queue', lines: ['l3', 'l4'], tr: 'push', pre: .5, gap: .8, post: 1.1, sfx: s => { const a = s.m('l3', 0), M = s.a('l4') - .5; return [...[0, 1, 2, 3, 4].map(i => ['step', a - .5 + i * .35, .45]), ['whoosh', M, .3], ['slide', WW(s) + .1, .4], ['ding', s.m('l4', 1), .6]]; }, draw(c, u) {
  const t = u.t, a = u.m('l3', 0) - .9, M = u.a('l4') - .5, w = WW(u), e = u.m('l4', 1); A.slide(c, clamp((t - M) / .45), () => {
    street(c, t); snowy(c, 400, 190, 1.25, t); stallAt(c, 126, 618, .98, t, { mood: 'happy', look: [.8, .3], handL: [-46, -76], handR: [50, -120 + Math.sin(t * 7) * 8] });
    Q.forEach((n, i) => { const x1 = 248 + i * 86, x0 = 600 + i * 90, x = Math.max(x1, x0 - Z(t - a) * 300), mv = x > x1; who(c, n, { x, y: 762 + (i % 2) * 6, s: n === 'girl' ? 1.12 : n === 'kid' ? 1.08 : .92, t, look: [-1, -.1], mood: 'smile', seed: i, handL: [-30, -70], handR: [30, -70], walk: mv ? (x0 - x) / 74 : undefined }); }); A.snow(c, t, 50, .9);
  }, () => {
    const k = clamp((t - w - .1) / .8); wipe(c, k, () => { skyOne(c, 0, t); snowy(c, 270, 190, 1.5, t); }, () => { skyOne(c, 1, t); sunny(c, 270, 190, 1.45, t); });
    TRIO.forEach(([n, x, s], i) => who(c, n, { x, y: 806, s, t, seed: i * 1.7, mood: 'happy', look: [0, .4], handL: [-34, -72], handR: [34, -72], ...(t > e ? { handL: [-46, -98], handR: [46, -98] } : {}) })); A.counter(c, CY);
    TRIO.forEach(([, x], i) => { dish(c, x, CY + 38, 76); fishy(c, { x, y: CY + 36, s: 1.05, t, done: 0, face: 'happy', bite: 1, shadow: 0, seed: i }); star(c, x + 44, CY - 80, (t - e - i * .15) / .8, 1.4); }); }); } });

// ---------- 궁금증과 까닭: 통 두 개는 그 자리에 그대로, 뒤의 날씨만 바뀐다 ----------
const FX = [217, 323];
add({ id: 'why', lines: ['l5', 'l6'], tr: 'push', pre: .5, gap: .8, post: 1.2, sfx: s => [['pop', s.m('l5', 0), .6], ['boing', s.m('l5', 1), .5], ['pop', s.a('l6') + .5, .5], ['slide', s.m('l6', 1) - .1, .4], ['pop', s.m('l6', 2) + .5, .5], ['ding', s.m('l6', 3), .7]], draw(c, u) {
  const t = u.t, r = u.m('l5', 0), q = u.m('l5', 1), A6 = u.a('l6'), k = clamp((t - A6 + .45) / .5), w = u.m('l6', 1) - .1, n = u.m('l6', 2), g = u.m('l6', 3), T = [A6 + .1, Math.max(n, w + .75)];
  A.slide(c, k, () => { A.wall(c); who(c, 'kid', { x: 270, y: 800, s: 2.3, t, mood: 'think', look: t > q ? [0, -.8] : [Math.sin(t * 1.6) > 0 ? .8 : -.8, .5], tilt: .08 * seg(t, q, q + .4), handL: [-40, -60], handR: [22, -100] }); if (t > q) A.mark(c, 274, 216, 2.5 * pop(t, q), .08, '?'); },
    () => wipe(c, clamp((t - w) / .8), () => { skyOne(c, 0, t); snowy(c, 270, 220, 1.7, t); }, () => { skyOne(c, 1, t); sunny(c, 270, 220, 1.6, t); }));
  T.forEach((a, i) => { rise(c, t, a, FX[i], 1.1, true); }); A.counter(c, CY); pots(c); [0, 1].forEach(i => potRing(c, i, seg(t, r, r + .2) * (1 - seg(t, A6 - .3, A6))));
  if (k >= 1) T.forEach((a, i) => { dish(c, FX[i], 712, 54 * clamp(pop(t, a - .1))); rise(c, t, a, FX[i], 1.1, false, { seed: i, arms: t > g ? .7 : 0 }); lab(c, [180, 350][i], 760, i ? "Hot day" : "Cold day", { s: Math.min(pop(t, a + .3), 1.03), fs: 32, w: i ? 146 : 162, c: i ? HOT : COLD, tc: i ? INK : '#fffdf0' }); }); if (t > g) FX.forEach((x, i) => stars(c, x, 610, t, g + i * .1, 50, 80)); } });

// ---------- 예전: 추운 날은 속이 덜 익고, 더운 날은 겉이 탔다. 뚜껑은 열려 있다 ----------
add({ id: 'before', lines: ['l7'], tr: 'push', pre: 1.1, post: 1.2, sfx: s => [['sizzle', .4, .4, 1.8], ['splash', s.m('l7', 1), .35], ['pop', s.m('l7', 1) + .25, .5], ['crack', s.m('l7', 3), .5], ['pop', s.m('l7', 3) + .2, .5]], draw(c, u) {
  const t = u.t, a = u.m('l7', 1), b = u.m('l7', 3), k = clamp((t - .4) / Z(a - .55)), K = [seg(t, a - .15, a + .25), seg(t, b - .15, b + .25)]; sky(c, t); A.counter(c, CY); both(c, k);
  DAY.forEach((d, i) => mold(c, d.x, CY + 8, 1.05, { t, open: 1, fish: K[i] > 0 ? null : { done: lerp(-1, i ? 1 : RAWD, k), seed: i, face: 'smile' } })); wisp(c, 405, 500, t, .6 * clamp((k - .5) * 2) * (1 - K[1]), 3, 60, 20, 8);
  [0, 1].forEach(i => veil(c, i, K[i])); DAY.forEach((d, i) => { dayTag(c, i, d.x, 150); icon(c, i, d.x, 232, i ? .74 : .8, t); }); oldTag(c);
  if (K[0] > 0) cutFish(c, { x: 135, y: lerp(620, 674, K[0]), s: lerp(1.03, 1.95, K[0]), t, done: RAWD, raw: 1, face: 'sad', stiff: 1, k: seg(t, a + .15, a + .5) });
  if (K[1] > 0) { fishy(c, { x: 405, y: lerp(620, 674, K[1]), s: lerp(1.03, 1.95, K[1]), t, done: 1, face: 'cough', stiff: 1, shadow: 0 }); wisp(c, 405, 424, t, .8, 4, 80, 24, 11); }
  lab(c, 135, 746, "Undercooked", { s: Math.min(pop(t, a + .25), 1.03), fs: 34, w: 250, c: RED, tc: '#fff6e2' }); lab(c, 405, 746, "Burnt", { s: Math.min(pop(t, b + .2), 1.03), fs: 34, c: RED, tc: '#fff6e2' }); } });
const LM = u => { const k = u.m('l8', 2); return Math.max(k - .45, Math.min(u.m('l8', 1) + 1.05, k - .2)); };
add({ id: 'loss', lines: ['l8'], tr: 'push', pre: .5, post: 1.3, sfx: s => { const g = s.m('l8', 1), b = s.m('l8', 3); return [['boing', s.m('l8', 0), .4], ['whoosh', g, .4], ['coin1', g + .1, .4], ['whoosh', LM(s), .3], ['step', b - .3, .4], ['step', b, .4], ['step', b + .3, .4], ['sad', b + .5, .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l8', 0), g = u.m('l8', 1), M = LM(u), b = u.m('l8', 3); A.slide(c, clamp((t - M) / .45), () => {
    A.wall(c); [['lady', 140], ['man', 400]].forEach(([n, x], i) => { losses(c, x, 460, 318, t, up(t, g)); who(c, n, { x, y: 796, s: 1.7, t, seed: i, mood: t > a ? i ? 'sad' : 'worry' : 'calm', ...(t > a ? {} : { mouth: 'chew' }), look: [0, .5], handL: [-34, -72], handR: [34, -72] }); }); A.counter(c, CY);
    [[140, RAWD, 'sad', 30], [400, 1, 'sad', 0]].forEach(([x, d, f, gut], i) => { dish(c, x, CY + 42, 92); fishy(c, { x, y: CY + 40, s: 1.3, t, done: d, face: f, bite: 1, gut, shadow: 0, stiff: 1, seed: i }); }); lossTag(c, pop(t, g));
  }, () => {
    street(c, t); losses(c, 380, 400, 242, t, up(t, b + .1)); const gone = t > b - .3; stallAt(c, 380, 640, 1.16, t, gone ? { mood: 'sad', look: [-.9, .3], handL: [-46, -66], handR: [46, -66] } : { mood: 'worry', look: [-.8, .3] }, gone ? 'sad' : 'smile');
    ['student', 'aunt', 'man', 'lady'].forEach((n, i) => { const s0 = b - .45 + i * .22, x0 = 52 + i * 74, w = A.walkTo(t, s0, x0, -120, 210); who(c, n, { x: w.x, y: 768 + (i % 2) * 6, s: .98, t, seed: i, mood: 'sulk', look: [t > s0 ? -1 : 1, 0], handL: [-30, -66], handR: [30, -66], walk: t > s0 ? w.walk : undefined }); });
    lossTag(c, 1, 130, 236); }); oldTag(c); } });

// ---------- 바꿀 수 없는 날씨, 바꿀 수 있는 뚜껑 ----------
const lidUp = k => Math.cos(Math.PI * (1 - k)), GRIP = .32, grip = k => [382 - 1.05 * LW * (1 + .1 * Math.sin(Math.PI * k) * GRIP), 698 - 1.05 * (204 + GRIP * LH * lidUp(k))];   // 뚜껑 왼쪽 옆면의 잡는 자리. 팔이 닿는 곳
add({ id: 'turn', lines: ['l9', 'l10'], tr: 'push', pre: .5, gap: 1.1, post: 1.3, sfx: s => [['wind', .3, .3, 1.2], ['boing', s.m('l9', 1), .5], ['pop', s.m('l10', 2), .6], ['snap', Math.max(s.m('l10', 1), s.m('l10', 2) + .4) + 1.15, .6]], draw(c, u) {
  const t = u.t, a = u.m('l9', 0), n = u.m('l9', 1), o = u.m('l10', 0), g = u.m('l10', 2), h = Math.max(u.m('l10', 1), g + .4), fade = seg(t, o, o + .4), W = [a - .1, a + 1], wk = W.map(x => clamp((t - x) / .7)), hold = seg(t, g - .35, g), op = 1 - seg(t, h, h + 1.25), no = t > n && t < n + 1.3 ? Math.sin((t - n) * 9.5) : 0;
  A.wall(c); at(c, 0, 0, 1, 0, () => { rect(c, 18, 84, 236, 178, 12, C.woodL, INK, 6); c.save(); c.beginPath(); c.rect(32, 98, 208, 150); c.clip(); const D = [() => { at(c, 0, 0, 1, 0, () => skyOne(c, 0, t)); snowy(c, 136, 164, 1.15, t); }, () => { skyOne(c, 1, t); sunny(c, 136, 174, 1, t); }]; if (wk[1] > 0) wipe(c, wk[1], D[1], D[0], 32, 240); else wipe(c, wk[0], D[0], D[1], 32, 240); c.restore(); rect(c, 32, 98, 208, 150, 4, null, INK, 5); if (fade > 0) alpha(c, .62 * fade, () => rect(c, 14, 80, 244, 186, 15, '#ecd09a', null)); });
  lab(c, 397, 174, "Can’t change", { s: Math.min(pop(t, n), 1.03), fs: 34, w: 244, c: '#8d8276', tc: '#fffdf0' });
  const [gx, gy] = grip(op), hx = lerp(226, gx, hold), hy = lerp(598, gy, hold);
  who(c, 'boss', { x: 118, y: 730, s: 2, t, mood: t < n ? 'think' : t < o ? 'worry' : t < g ? 'think' : 'happy', ...(t < n ? { eyes: 'big' } : {}), look: t < o ? [t > n && t < n + 1.3 ? no : .1, -1.5] : [.9, 0], tilt: no * .1, handL: [-46, -60], handR: [(hx - 118) / 2, (hy - 730) / 2] });
  A.counter(c, CY); mold(c, 380, CY + 8, 1.05, { t, open: op, hi: seg(t, g, g + .3) }); if (hold > 0) circ(c, hx, hy, 21, '#f1c39a', INK, 10);   // 뚜껑 앞으로 나온 같은 손
  lab(c, 396, 698 - 1.05 * (217 + LH * Z(lidUp(op))) - 46, "Can change", { s: Math.min(pop(t, g + .1), 1.03), fs: 34, w: 220, c: GRN, tc: '#fffdf0' }); } });

// ---------- 네 칸 표: 가로는 뚜껑, 세로는 날씨. l11, l12 를 한 그림으로 이어 간다 ----------
const GX2 = [247, 435], GY2 = [150, 384], CELL = [[0, 0, RAWD, "Undercooked", 'sad'], [0, 1, 1, "Burnt", 'cough'], [1, 0, 0, "Just right", 'smile'], [1, 1, 0, "Just right", 'smile']];
add({ id: 'grid', lines: ['l11', 'l12'], tr: 'push', pre: .6, gap: 1.1, post: 1.4, sfx: s => { const o = s.m('l11', 2), d = s.m('l11', 3); return [['pop', s.m('l11', 0), .5], ['pop', s.m('l11', 1), .5], ['sizzle', o, .35, 1.2], ['sizzle', d, .35, 1.6], ['ding', s.m('l12', 1), .5], ['ding', s.m('l12', 2), .5], ['tada', s.m('l12', 3), .6]]; }, draw(c, u) {
  const t = u.t, m = [0, 1, 2, 3].map(i => u.m('l11', i)), g = [0, 1, 2, 3].map(i => u.m('l12', i)), L = 1.35, MS = .4, S = [m[2] - .15, Math.max(m[3] - .1, m[2] + 1.75)], E = S.map(x => x + L), best = seg(t, g[0], g[0] + .4), ph = t < S[1] - .1 ? 0 : 1;
  A.wall(c); who(c, 'boss', { x: 270, y: 912, s: 1.34, t, mood: t < g[0] ? 'determined' : t < g[3] ? 'smile' : 'happy', look: [t < g[0] ? (t > S[0] ? ph ? .7 : -.7 : 0) : .6, -.9], handL: [-46, -64], handR: [46, -64] }); A.counter(c, 776);
  rect(c, 14, 78, 512, 542, 18, CREAM, INK, 6); if (best > 0) { c.save(); c.beginPath(); c.rect(347, 80, 177, 537); c.clip(); c.fillStyle = mix(CREAM, '#ffe08a', best); c.fillRect(347, 80, 177, 537); A.rays(c, 435, 384, t, '#ffffff', .4 * best); c.restore(); }
  dial(c, 82, 119, 20, MIN * clamp((t - S[ph]) / L));
  GX2.forEach((x, i) => lab(c, x, 115, i ? "Lid closed" : "Lid open", { s: bump(t, S[i], .04), fs: 27, w: i ? 150 : 166, c: C.terra, tc: '#fff6e2' }));
  GY2.forEach((y, i) => { const on = seg(t, m[i], m[i] + .2) * (1 - seg(t, S[0] - .1, S[0] + .1)) + (t > g[0] ? seg(t, g[1 + i], g[1 + i] + .2) * (1 - seg(t, g[1 + i] + .8, g[1 + i] + 1)) : 0); if (on > 0) alpha(c, on, () => rect(c, 18, y + 3, 127, 229, 6, i ? '#fbe3a8' : '#cfdfd6', null)); icon(c, i, 82, y + 84, i ? .74 : .8, t); lab(c, 82, y + 180, i ? 'Hot' : 'Cold', { fs: 32, w: 104, c: i ? HOT : COLD, tc: i ? INK : '#fffdf0' }); });
  line(c, [[148, 82], [148, 616]], INK, 5); line(c, [[347, 82], [347, 616]], INK, 5); line(c, [[18, 150], [522, 150]], INK, 5); line(c, [[18, 384], [522, 384]], INK, 5);
  CELL.forEach(([i, j, d, s, f]) => { const x = GX2[i], y = GY2[j], a = S[i], k = clamp((t - a) / L), h = clamp((t - E[i]) / .4), z = j ? g[2] : g[1], q = i && t > z ? Math.abs(Math.sin(clamp((t - z) / .7) * TAU)) * 14 : 0, by = y + 166; alpha(c, i ? 1 : 1 - .55 * best, () => {
    const p = pop(t, i ? a - .35 : m[j]); if (p > 0) at(c, x - (i ? 37 : 41), by, p, 0, () => mold(c, 0, 0, MS, { t, open: i ? 0 : 1, fish: h > 0 ? null : { done: lerp(-1, d, k), seed: i + j } }));
    if (h > 0) { fishy(c, { x: lerp(x - (i ? 37 : 41), x + (i ? 43 : 45), ease(h)), y: lerp(by - 31, by, ease(h)) - Math.sin(h * Math.PI) * 34 - q, s: lerp(.39, .81, h), t, done: d, face: i && t > g[3] ? 'happy' : f, arms: i && t > g[3] ? .7 : 0, shadow: 0, seed: i * 2 + j, stiff: !i }); if (d === 1) wisp(c, x + 45, by - 102, t, .5 * h, 3, 14, 16, 6); }
    lab(c, x, y + 200, s, { s: Math.min(pop(t, i ? g[3] + j * .12 : E[0] + .35 + j * .15), 1.02), fs: i ? 28 : 26, w: i ? 148 : j ? 104 : 182, c: i ? GRN : RED, tc: '#fff6e2' }); }); });
  if (best > 0) rect(c, 349, 80, 175, 538, [0, 15, 15, 0], null, C.goldD, 9 * best); if (t > g[3]) stars(c, 440, 366, t, g[3], 62, 180); } });

// ---------- 까닭: 뚜껑이 바깥 날씨를 막아 안으로는 조금만 들어온다 ----------
const ICE = '#e3f1ec', SUN = '#ee9a3a';
add({ id: 'shield', lines: ['l13'], tr: 'push', pre: 1.7, post: 1.5, sfx: s => { const a = s.m('l13', 0), w = s.m('l13', 1); return [['wind', .4, .4, 1.4], ['snap', a + .3, .7], ['whoosh', w, .4], ['whoosh', w + .55, .4], ['pop', s.m('l13', 2), .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l13', 0) - .1, w = u.m('l13', 1), d = u.m('l13', 2), op = 1 - seg(t, a, a + .45), Y = 520, S = 1.25, ins = seg(t, d - .1, d + .5); sky(c, t); A.counter(c, CY);
  mold(c, 270, CY + 8, S, { t, open: op, fish: { done: -.25 * op, face: t > d + .4 ? 'happy' : t > a + .4 ? 'smile' : t > .9 ? 'sad' : 'smile', look: [0, 0] } });
  [0, 1].forEach(i => { const sg = i ? -1 : 1, X = v => i ? 540 - v : v, st = [.4, 1][i], hit = [w - .1, w + .5][i], col = i ? SUN : ICE, open = seg(t, st, st + .5), end = lerp(214, 126, seg(t, a - .05, a + .3)) - 26 * A.pulse(t, hit - .35, .45);
    arrow(c, X(-60), Y, X(end), Y, open, col, 27); A.impact(c, X(138), Y, (t - hit - .1) / .4, 74); if (ins > 0) { glow(c, X(192), Y, 62, '#ffe9a0', A.pulse(t, d + .55, 1.3)); arrow(c, X(164), Y, X(217), Y, ins, col, 7); } });
  heads(c, t); lab(c, 270, 392, "Only a little", { s: pop(t, d + .1), fs: 40, c: GRN, tc: '#fffdf0' }); } });

// ---------- 다시 구워 확인: 추운 날도 더운 날도 ----------
const KX = [104, 436];
add({ id: 'check', lines: ['l14'], tr: 'push', pre: .6, post: 1.6, sfx: s => { const b = s.m('l14', 1), d = s.m('l14', 2); return [['sizzle', s.m('l14', 0) - .5, .4, 1.8], ['crack', b, .3], ['ding', b + .55, .6], ['crack', d, .3], ['ding', d + .55, .7]]; }, draw(c, u) {
  const t = u.t, a = u.m('l14', 0), T = [u.m('l14', 1), Math.max(u.m('l14', 2), u.m('l14', 1) + .9)], k = clamp((t - .5) / Z(T[0] - .8)), K = T.map(x => seg(t, x - .3, x + .1)), cur = t < T[0] - .3 ? -1 : t < T[1] - .3 ? 0 : 1, all = t > T[1] + .6;
  sky(c, t); icon(c, 0, 135, 200, .98, t); icon(c, 1, 405, 200, .9, t); who(c, 'boss', { x: 270, y: 790, s: 1.42, t, mood: all ? 'happy' : cur < 0 ? 'smile' : 'determined', look: [cur < 0 ? Math.sin(t * 1.5) > 0 ? .8 : -.8 : all ? 0 : cur ? .9 : -.9, .2], handL: [-44, -62], handR: [44, -62] }); A.counter(c, CY); dial(c, 270, 750, 27, MIN * k);
  KX.forEach((x, i) => { if (K[i] < 1) alpha(c, 1 - K[i], () => mold(c, x, CY + 8, .84, { t, open: 0, fish: K[i] > 0 ? null : { done: lerp(-1, 0, k), seed: i } })); if (K[i] > 0) { alpha(c, K[i], () => dish(c, x, CY + 14, 74)); cutFish(c, { x, y: lerp(636, CY + 11, K[i]), s: lerp(.82, 1.66, K[i]), t, done: 0, face: all ? 'happy' : 'smile', k: seg(t, T[i] + .05, T[i] + .4), seed: i }); warm(c, x + 2, 590, t, .5 * K[i], 44); } tick(c, x, 360, pop(t, T[i] + .55), 40); });
  lab(c, 270, 92, "Tested again", { s: pop(t, a), fs: 44, w: 336 }); } });

// ---------- 결과: 잘못 구워진 것이 줄고, 손해도 줄었다 ----------
const BAD = [{ 1: RAWD, 4: 1, 6: RAWD, 9: 1 }, { 7: RAWD }];
add({ id: 'less', lines: ['l15', 'l16'], tr: 'push', pre: .8, gap: .9, post: 1.5, sfx: s => { const M = s.a('l16') - .5, d = s.m('l16', 2); return [['pop', s.m('l15', 0), .5], ['pop', s.m('l15', 1), .5], ['ding', s.m('l15', 2), .7], ['whoosh', M, .3], ['coin1', d + .1, .5], ['coin2', d + .3, .5], ['coin3', d + .5, .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l15', 0), b = u.m('l15', 1), g = u.m('l15', 2), M = u.a('l16') - .5; A.slide(c, clamp((t - M) / .45), () => {
    A.paper(c); const dim = seg(t, g, g + .35);
    [140, 400].forEach((X, q) => { lab(c, X, 104, q ? "Now" : "Before", { fs: 44, c: q ? C.goldL : CREAM, ...(q ? { w: 126 } : {}) }); rect(c, X - 122, 146, 244, 600, 26, C.wood, INK, 6); rect(c, X - 108, 160, 216, 572, 18, '#ecd9b2', INK, 4.5);
      for (let i = 0; i < 10; i++) { const x = X + (i % 2 ? 50 : -50), y = 270 + Math.floor(i / 2) * 111, d = BAD[q][i] ?? 0, bad = d !== 0, r = bad ? q ? seg(t, g + .1, g + .4) : d < 0 ? seg(t, a, a + .3) : seg(t, b, b + .3) : 0; if (r > 0) alpha(c, r, () => { circ(c, x, y - 50, [48, 55], '#fbe0cf', RED, 6); }); alpha(c, bad ? 1 : 1 - .5 * dim, () => fishy(c, { x, y, s: .76, t, done: d, face: d > 0 ? 'cough' : d < 0 ? 'sad' : 'smile', shadow: 0, seed: i + q * 3, stiff: 1, lw: 1.2 })); } });
  }, () => {
    const p = [u.m('l16', 0), u.m('l16', 1)], d = u.m('l16', 2); A.wall(c); if (t < d) oldTag(c); else lab(c, 270, 84, "Now", { s: bump(t, d), fs: 42, w: 122, c: C.goldL }); lossTag(c, 1);
    [['lady', 126], ['boss', 408]].forEach(([n, x], i) => { losses(c, x, 520, 318, t, [0, .2, null, .4].map(j => j === null ? 1 : 1 - clamp((t - d - j) / .8)), 1, seg(t, d + .7, d + 1.9)); who(c, n, { x, y: 796, s: 1.7, t, seed: i, mood: t > d + .3 ? 'happy' : 'worry', look: t > d ? [0, .1] : [0, -.7], handL: [i ? -30 : -44, t > d ? i ? -58 : -94 : -72], handR: [i ? 44 : 30, t > d ? i ? -94 : -58 : -72], sq: .04 * A.pulse(t, p[i], .4) }); }); A.counter(c, CY);
    const q = pop(t, d); if (q > 0) { dish(c, 270, CY + 46, 66 * Math.min(1, q)); fishy(c, { x: 270, y: CY + 44, s: .87 * q, t, done: 0, face: 'happy', shadow: 0 }); } }); } });

// ---------- 이름 붙이기 ----------
add({ id: 'name', lines: ['l17'], tr: 'push', pre: .6, post: 3.8, sfx: s => [['slide', s.m('l17', 0) - .1, .4], ['pop', s.m('l17', 1), .5], ['tada', s.m('l17', 3), .9]], draw(c, u) {
  const t = u.t, [b, g, l, N] = [0, 1, 2, 3].map(i => u.m('l17', i)), P = 1.75, W0 = b - .1, n = Math.min(3, Math.floor((t - W0) / P)), w = t < W0 ? 0 : clamp((t - W0 - n * P) / .7), i0 = t < W0 ? 0 : n % 2, i1 = 1 - i0, k = seg(t, N, N + .35); A.paper(c);
  if (t > N) at(c, 270, 85, Math.min(pop(t, N, .35), 1.03), 0, () => { for (const o of [{ line: INK, lw: 16 }, {}]) { text(c, 'Quality', 0, -35, { s: 64, w: 900, c: C.goldL, ...o }); text(c, 'Engineering', 0, 34, { s: 64, w: 900, c: C.goldL, ...o }); } });
  alpha(c, seg(t, b, b + .3), () => text(c, "Even when things change,", 270, 192, { s: 30, w: 900 })); alpha(c, seg(t, g, g + .3), () => text(c, 'making products come out right', 270, 227, { s: 30, w: 900 })); alpha(c, seg(t, l, l + .3), () => text(c, 'and cutting the loss', 270, 262, { s: 30, w: 900 }));
  if (k > 0) { c.beginPath(); c.roundRect(16, 298, 508, 478, 26); paint(c, null, INK, 28 * k); paint(c, null, C.goldL, 18 * k); }
  c.save(); c.beginPath(); c.roundRect(16, 298, 508, 478, 24); c.clip(); const D = i => () => { skyOne(c, i, t); icon(c, i, 270, 382, i ? 1.05 : 1.15, t); }; wipe(c, w, D(i0), D(i1), 16, 524);
  [['lady', 98], ['boss', 428]].forEach(([q, x], i) => { who(c, q, { x, y: 740, s: 1.2, t, seed: i, mood: 'happy', look: [i ? -.7 : .7, .2], handL: [-40, t > l && t < l + 1.3 || t > N ? -100 : -66], handR: [40, t > l && t < l + 1.3 || t > N ? -100 : -66] }); });
  rect(c, -20, 672, 580, 24, 4, C.woodL, INK, 6); rect(c, -20, 696, 580, 200, 0, C.wood, INK, 6); const OUT = [0, 1, 2, 3, 4].map(q => q ? W0 + (q - 1) * P + .75 : .5), last = OUT.filter(a => a <= t).pop(), age = last === undefined ? 9 : t - last, dn = clamp((age - .35) / (P - .55));
  mold(c, 270, 680, .86, { t, open: 0, fish: age < .3 ? null : { done: age > 8 ? 0 : lerp(-1, 0, dn), face: 'smile' } });
  alpha(c, .16, () => rect(c, 34, 756, 472, 12, 6, INK, null)); rect(c, 36, 744, 468, 17, 8, CREAM, INK, 5);   // 긴 접시
  for (let q = 0; q < 5; q++) { const a = OUT[q], h = clamp((t - a) / .55); if (h > 0) fishy(c, { x: lerp(270, 78 + q * 96, ease(h)), y: lerp(615, 751, h) - Math.sin(h * Math.PI) * 60, s: lerp(.84, .64, h), t, done: 0, face: 'happy', shadow: 0, seed: q, lw: 1.25 }); }
  c.restore(); c.beginPath(); c.roundRect(16, 298, 508, 478, 24); paint(c, null, INK, 6); if (t > N) [[24, 46], [516, 42], [512, 152], [28, 148]].forEach(([x, y], i) => star(c, x, y, (t - N - .1 - i * .12) / .7, 1.15)); } });

(window.QS ??= {})['E13'] = { name: "Same batter, better pastries?", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E13, window.QS_TIME.E13), s = pl.shots.find(x => x.id === 'before'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 13', 540, 220); fit("Same batter,", 366, 124, '#33291f'); fit("better pastries?", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -292); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.4); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Quality engineering", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'why'], ['think', 'why', 'before'], ['night', 'before', 'turn', { gain: .5 }], ['think', 'turn', 'check'], ['warm', 'check', 'name'], ['outro', 'name', 'end']],
  poster: c => { past(c, 6, [0, .5, 1], 1); } };
})();

(window.QS_TIME??={})["E13"]={"l1":{"d":4.027,"m":[1.82,4.027],"k":[0.28,1.86,3.51],"e":"026549989642124412401544421344431000355245400263111452000353102431110144210244310"},"l2":{"d":4.69,"m":[2.71,4.69],"k":[0.37,2.28,3.41,3.86],"e":"0389588828698776530000000585798546641552366678587756523666662236556656665555355542142025544420"},"l3":{"d":2.932,"m":[1.91,2.932],"k":[0.9,2.03],"e":"02757557995000000018721777753654588565555434687655567654420"},"l4":{"d":2.527,"m":[1.03,2.527],"k":[0.07,1.79],"e":"027897678911787665420211377201332100057310013333210"},"l5":{"d":2.697,"k":[0.07,2.3],"e":"013898728967765125423122776443210000000000145434666521"},"l6":{"d":5.251,"m":[1.19,2.75,5.251],"k":[1.69,2.08,3.69,4.6],"e":"0197999445444200063685003656777666466442114554243210000000031147410465311101455510254555311013542013454310"},"l7":{"d":4.371,"m":[1.54,2.89,4.371],"k":[0.96,1.89,3.27,4.08],"e":"0121799850000006751477567897322664543553201552000000000000376665426820543321343311543200"},"l8":{"d":4.853,"m":[2.78,4.853],"k":[0.28,1.73,3.01,3.82],"e":"00510338421787554211000000146989566456985211210000000000268887226101188887755775201014621244333110"},"l9":{"d":1.977,"k":[1.51,0.94],"e":"0188300000000001721598513987325455424210","cue":1},"l10":{"d":2.487,"m":[1.19,2.487],"k":[0.29,1.94,1.42],"e":"00776632179985330000000005401355545311334630155310","cue":1},"l11":{"d":5.247,"m":[2.16,3.83,5.247],"k":[0.33,1.06,3.08,4.73],"e":"059993147874687864765456404777764200000000002601870136079677564144443000000003666667664452162000155443320"},"l12":{"d":4.931,"m":[1.18,2.94,4.931],"k":[0.58,3.45,4.28,2.29],"e":"026949687312179754421000141465215841147655510037520145541003565267400104678720034555324530034443211","cue":1},"l13":{"d":2.365,"m":[1.19,2.365],"k":[0.07,1.23,1.93],"e":"021108986315689884355411243555445443433455322100"},"l14":{"d":3.252,"m":[1.84,3.252],"k":[1.16,2.18,2.57],"e":"025039112776647850243332343443000000005875122789701366684576520000"},"l15":{"d":3.408,"m":[1.76,3.408],"k":[0.07,0.88,2.18],"e":"039978301891046552586400115842025421220265555555667111254310147663210"},"l16":{"d":3.817,"m":[2.44,3.817],"k":[0.27,1.62,3.33],"e":"00950494148888310000038876651245541230157765541001354689853110321110467643310"},"l17":{"d":7.971,"m":[2.37,4.86,6.31,7.971],"k":[1.41,3.24,5.17,6.87],"e":"0379599799876653487711554310136654321100000000005826783148775121176542036775100006885332100000000078641375665435877221000000000830258852012786646554633444333210"}};
