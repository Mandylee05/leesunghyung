/* Episode 7 in English for a Short. Made from ep/07.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "Mr. Kim wanted his/fish-shaped pastries|to *weigh about*/*the same* every day.", say: "Mister Kim wanted his fish-shaped pastries to ^weigh about the same every day." },
  l2: { w: 'n', t: "So every day,|he cooked them/*the same way*.", say: "So ^every day, he cooked them ^the same way." },
  l3: { w: 'n', t: "But on cold days/they weighed *110 g*,|and on hot days,/*90 g*.", say: "But on ^cold days they weighed ^one hundred ten grams, and on ^hot days, ^ninety grams." },
  l4: { w: 'n', t: "He cooked them/the same way, so why?", say: "He cooked them ^the same way, so ^why?" },
  l5: { w: 'n', t: "Here’s the reason:|as the batter cooks,/steam escapes,|and the batter/loses *water*.", say: "Here's the reason: as ^the batter cooks, ^steam escapes, and the batter loses ^water." },
  l6: { w: 'n', t: "On hot days,/it loses *more water*,|so the pastry/is *lighter*.", say: "On ^hot days, it loses ^more water, so the pastry is ^lighter." },
  l7: { w: 'n', t: "On cold days,/it loses *less water*,|so the pastry/is *heavier*.", say: "On ^cold days, it loses ^less water, so the pastry is ^heavier." },
  l8: { w: 'n', t: "But the weather/is something|he *can’t change*.", say: "But ^the weather is something he ^can't change." },
  l9: { w: 'n', t: "He always cooked/with *the lid open*,|so the water loss/*changed a lot*|with the weather.", say: "He always cooked with ^the lid open, so ^the water loss ^changed a lot with the weather." },
  l10: { w: 'n', t: "So instead,|he changed/*the way he cooked*.", say: "So ^instead, he changed ^the way he cooked." },
  l11: { w: 'n', t: "On cold days/and hot days,|he *closed the lid*.", say: "On ^cold days and ^hot days, he ^closed the lid." },
  l12: { w: 'n', t: "With the lid closed,/whatever the weather,|only *a little water*/escaped.", say: "With the lid closed, ^whatever the weather, only ^a little water escaped." },
  l13: { w: 'n', t: "That made/the difference|between days/*smaller*, too.", say: "^That made ^the difference between days ^smaller, too." },
  l14: { w: 'n', t: "The weight difference/went from *20 g*|down to *10 g*.", say: "The weight difference went from ^twenty grams down to ^ten grams." },
  l15: { w: 'n', t: "Now, on hot days/and cold days,|the weights are/*much closer*.", say: "Now, on ^hot days and cold days, the weights are ^much closer." },
  l16: { w: 'n', t: "Lid closed/or lid open:|a setting/you *can choose*|is called/*a parameter*.", say: "^Lid closed or ^lid open: a setting you ^can choose is called ^a parameter." },
  l17: { w: 'n', t: "He chose/that parameter well,|so when/the weather changes,|the results/stay similar.|Choosing settings/this way|is called/*parameter design*.", say: "He chose ^that parameter ^well, so when ^the weather changes, ^the results stay similar. Choosing settings this way is called ^parameter design." },
};
// ---------- 이 편 내내 같은 약속: 왼쪽은 추운 날, 오른쪽은 더운 날. 불(센 불)과 시간(2분)과 붕어빵 크기는 끝까지 똑같고, 바뀌는 것은 붉은 뚜껑뿐 ----------
const DAY = [{ x: 135, g: 110, open: 2, shut: 1 }, { x: 405, g: 90, open: 6, shut: 3 }], DIFF = { open: 20, shut: 10 }, LV = 1, MIN = 2;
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
// ---------- 물방울: 붕어빵에서 하나씩 떠올라 한 줄로 선다. 줄이 길수록 물기가 많이 날아간 것 ----------
const GAP = 42, BASE = 470;
const drop = (c, x, y, s = .82) => at(c, x, y, s, 0, () => { path(c, 'M0 -25C12 -9 18 0 18 8C18 18 10 25 0 25C-10 25 -18 18 -18 8C-18 0 -12 -9 0 -25Z', DROP, INK, 5.5); path(c, 'M-9 9C-9 14 -6 17 -2 18', null, '#ffffff', 4.5); });
const climb = (c, t, X, at0) => { const K = at0.map(a => seg(t, a, a + .95)); K.forEach((k, i) => { if (k <= 0) return; const up = K.slice(i + 1).reduce((a, b) => a + b, 0) * GAP; drop(c, X + Math.sin(t * 1.5 + i * 1.1) * 2.5 + 38 * Math.cos(k ** 3 * Math.PI / 2) * (i % 2 ? 1 : -1), lerp(590, BASE - up, k), lerp(.3, .82, k)); }); };
const both = (c, k) => dial(c, 270, 652, 27, MIN * clamp(k));   // 두 날이 함께 쓰는 시계: 굽는 시간이 같다
const topOf = n => BASE - (n - 1) * GAP - 21;
const dash = (c, p, col = INK, w = 5) => { c.save(); c.setLineDash([3, 11]); line(c, p, col, w); c.restore(); };
// 위아래 화살표: 두 줄 끝의 차이
function gapArrow(c, x, y0, y1, k, col, w = 13) { if (k <= 0) return; k = .4 + .6 * k; const m = (y0 + y1) / 2, q = 1; arrow(c, x, m, x, lerp(m, y0, k), q, col, w); arrow(c, x, m, x, lerp(m, y1, k), q, col, w); line(c, [[x, lerp(m, y0, k * .5)], [x, lerp(m, y1, k * .5)]], col, w); }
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
// 숫자창이 있는 저울. 바닥 가운데가 (x, y), 접시 윗면은 y - 98 * s
const LCD = '#dfe9cb';
const lcd = (c, x, y, g, k = 1, s = 1) => { if (k > 0) at(c, x, y, k * s, 0, () => { rect(c, -76, -28, 152, 56, 12, LCD, INK, 5.5); text(c, g + ' g', 0, 2, { s: 44, w: 900 }); }); };
function weigher(c, x, y, s, g, on) { at(c, x, y, s, 0, () => { alpha(c, .15, () => circ(c, 0, 3, [104, 10], INK, null)); rect(c, -22, -90, 44, 22, 4, '#7b6d60', INK, 5); rect(c, -94, -76, 188, 76, 18, '#a88b73', INK, 6); rect(c, -68, -64, 136, 50, 10, on ? LCD : '#b9c2a6', INK, 5); if (g !== null) text(c, g + ' g', 0, -37, { s: 40, w: 900 }); rect(c, -104, -98 + (on ? 2 : 0), 208, 16, 8, CREAM, INK, 5.5); }); }

// ---------- 가게 안: 왼쪽에 사장님, 가운데에 틀, 벽에 시계. 불과 시계는 늘 같다 ----------
const MX = 340, MY = CY + 8, MS = .95;
function room(c, t, o) {
  A.wall(c); o.wall?.(); dial(c, 440, 210, 58, o.min ?? MIN);
  who(c, 'boss', { x: 118, y: 724, s: 2, t, look: [.8, .2], handL: [-46, -60], handR: [54, -78], ...o.boss }); A.counter(c, CY); mold(c, MX, MY, MS, { t, open: 1, hi: o.hi, fish: o.fish }); o.over?.();
}
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Hot day, light.", 84, 54, CREAM, 15); F("Cold day, heavy.", 150, 60, C.goldL, 16); };
// 양쪽 무게가 비슷해서 나란한 저울
function even(c, x, y, s, r, t, f) { at(c, x, y, s, 0, () => { const L = 92, dy = Math.sin(r) * L; line(c, [[0, 0], [0, 100]], INK, 12); line(c, [[0, 0], [0, 100]], C.woodL, 4.5); rect(c, -36, 94, 72, 12, 5, C.woodD, INK, 4.5); line(c, [[-L, -dy], [L, dy]], INK, 13); line(c, [[-L, -dy], [L, dy]], C.woodL, 5); circ(c, 0, 0, 8, C.gold, INK, 4.5);
  for (const k of [-1, 1]) { const X = k * L, Y = k * dy; line(c, [[X, Y], [X - 36, Y + 76]], INK, 3.5); line(c, [[X, Y], [X + 36, Y + 76]], INK, 3.5); f(X, Y + 78, k); path2(c, X, Y + 76); } }); }
const path2 = (c, x, y) => at(c, x, y, 1, 0, () => path(c, 'M-44 0L44 0C38 12 24 16 0 16C-24 16 -38 12 -44 0Z', CREAM, INK, 4.5));

const shots = [], add = s => shots.push(s), Z = v => Math.max(0, v);
add({ id: 'goal', lines: ['l1'], pre: .45, post: .9, sfx: s => [['pop', s.a('l1') + .55, .7], ['ding', s.m('l1', 0) + 1, .5]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), z = u.a('l1') + .55, p = pop(t, z), r = .085 * Math.exp(-Math.max(0, t - a) * 1.8) * Math.cos(Math.max(0, t - a) * 5), e = t > a + 1;
  A.wall(c); who(c, 'boss', { x: 270, y: 840, s: 1.72, t, mood: t < z ? 'smile' : t < a + 1 ? 'think' : 'happy', look: t < z ? [0, 0] : [0, -.8], handL: [-58, -70], handR: [58, -70] }); A.counter(c, CY); for (const [x, i] of [[72, 0], [468, 1]]) { dish(c, x, CY + 14, 58); fishy(c, { x, y: CY + 12, s: 1.05, t, seed: i * 2, shadow: 0 }); }
  if (p > 0) { for (const [d, q] of [[132, 9], [150, 6]]) circ(c, 270 + (d - 132) * .4, 320 + d - 8, q * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 320, p, 0, () => { circ(c, 0, 0, [178, 116], CREAM, INK, 6); even(c, 0, -36, 1, r, t, (X, Y, k) => fishy(c, { x: X, y: Y, s: .66, t, seed: k, shadow: 0, lw: 1.3, face: e ? 'happy' : 'smile' })); }); lab(c, 270, 226, "About the same", { s: pop(t, a + 1), fs: 36, c: C.goldL }); }
  title(c); } });
const WD = ["Mon", "Tue", "Wed"], DL = 1.85;
const flip = s => s.m('l2', 0);   // 첫 장은 '날마다'에 넘어간다
const page = (c, s) => { rect(c, -84, 0, 168, 122, [0, 0, 14, 14], CREAM, INK, 6); text(c, s, 0, 64, { s: 60, w: 900 }); };
add({ id: 'daily', lines: ['l2'], tr: 'push', pre: 1.4, post: .9, min: 5.2, sfx: s => [0, 1, 2].flatMap(i => { const f = flip(s) + (i - 1) * DL; return [['sizzle', Z(f + .1), .3, .9], ...(i ? [['paper', f, .6]] : [])]; }), draw(c, u) {
  const t = u.t, f1 = flip(u), n = clamp(Math.floor((t - f1) / DL) + 1, 0, 2), q = t - f1 - (n - 1) * DL, k = clamp((q - .35) / .95), fl = n ? clamp(q / .32) : 1, F = [];
  room(c, t, { min: MIN * k, boss: { mood: 'smile', look: q < .4 ? [-.3, -.7] : [.8, .2] }, fish: null, wall: () => at(c, 118, 134, 1, 0, () => { page(c, WD[n]); if (fl < 1) at(c, 0, 0, [1, Math.max(.02, 1 - fl)], 0, () => page(c, WD[n - 1])); rect(c, -84, -30, 168, 34, [14, 14, 0, 0], C.sageD, INK, 6); for (const z of [-44, 44]) line(c, [[z, -42], [z, -18]], INK, 9); }), over: () => {
    const y = MY - 75 * MS, e = n < 2 ? clamp((q - 1.5) / .35) : 0, f = clamp(q / .3); fishy(c, { x: MX + ease(e) * 260, y: y - Math.sin(e * Math.PI) * 60, s: .98 * MS * (.4 + .6 * back(f)), t, shadow: 0, done: lerp(-1, 0, k), face: k >= 1 ? 'happy' : 'smile' }); } }); } });
// 붕어빵이 저울 위에서 기다리다가 날 이름을 말할 때 내려앉고 숫자가 나온다
add({ id: 'differ', lines: ['l3', 'l4'], tr: 'push', pre: .5, gap: .7, post: 1, sfx: s => [['thud', s.m('l3', 1) - .08, .5], ['thud', s.m('l3', 3) - .08, .5], ['pop', s.m('l4', 0), .6], ['boing', s.m('l4', 1), .5]], draw(c, u) {
  const t = u.t, L = [u.m('l3', 1), u.m('l3', 3)], W = [u.m('l3', 0), u.m('l3', 2)], q = u.m('l4', 0), w = u.m('l4', 1), S = 1.22, y = CY + 10; sky(c, t); A.counter(c, CY); DAY.forEach((d, i) => { const E = L[i] - .08, on = t >= E, k = seg(t, W[i], E), n = seg(t, .35, 1.15); weigher(c, d.x, y, S, t >= L[i] ? d.g : 0, on); half(c, i, () => fishy(c, { x: d.x + (i ? 1 : -1) * (1 - n) * 230, y: y - 96 * S - 78 * (1 - k), s: 1.55, t, shadow: 0, seed: i, sq: A.squash(t - E, .12) })); }); heads(c, t);
  const p = pop(t, q); if (p > 0) at(c, 270, 294, p, 0, () => { rect(c, -222, -50, 444, 100, 18, CREAM, INK, 6); fire(c, -152, 30, .6, LV, t); dial(c, -60, 5, 32, MIN); text(c, "Same way", 92, 3, { s: 42, w: 900 }); });
  if (t > w) A.mark(c, 270, 490, 2 * pop(t, w), .06, '?'); } });
// 물기가 날아가는 까닭. l5 ~ l7 을 한 그림으로 이어 간다
const veil = (c, i, k) => alpha(c, .62 * k, () => half(c, i, () => { c.fillStyle = i ? '#fdf0cd' : '#c9d6cd'; c.fillRect(0, 0, 540, CY - 3); }));
add({ id: 'drops', lines: ['l5', 'l6', 'l7'], tr: 'push', pre: .5, gap: .8, post: 1.3, sfx: s => { const h = s.m('l6', 1); return [['sizzle', .4, .35, 2], ['pop', s.m('l5', 1), .5], ...[0, 2, 4].map(i => ['pop', h + i * clamp((s.m('l6', 2) - h - .8) / 4, .14, .32), .35]), ['ding', s.m('l6', 2), .6], ['pop', s.m('l7', 1), .4], ['ding', s.m('l7', 2), .6]]; }, draw(c, u) {
  const t = u.t, a = u.m('l5', 1), b = u.m('l5', 2), h = u.m('l6', 1), l = u.m('l7', 1), A6 = u.a('l6'), A7 = u.a('l7'), E = u.b('l7') + .1, T = [[a, l], [a, ...[0, 1, 2, 3, 4].map(i => h + i * clamp((u.m('l6', 2) - h - .8) / 4, .14, .32))]], G = [u.m('l7', 2), u.m('l6', 2)], sw = x => seg(t, x - .3, x + .1);
  sky(c, t); A.counter(c, CY); DAY.forEach((d, i) => { mold(c, d.x, MY, 1, { t, open: 1, fish: { done: lerp(-1, 0, clamp((t - .3) / (A6 + .8))), seed: i } }); climb(c, t, d.x, T[i]); });
  veil(c, 0, sw(A6) - sw(A7)); veil(c, 1, sw(A7) - sw(E)); line(c, [[270, -5], [270, CY - 3]], INK, 6);
  const k = pop(t, b), o = 1 - seg(t, Math.max(A6 - .4, b + 1.1), Math.max(A6 - .1, b + 1.4)); if (o > 0 && k > 0) alpha(c, o, () => { line(c, [[212, BASE], [166, BASE]], INK, 7); line(c, [[328, BASE], [374, BASE]], INK, 7); lab(c, 270, BASE, "Water", { s: k, fs: 42, w: 160, c: DROP }); });
  both(c, (t - .3) / (A6 + .8)); heads(c, t); DAY.forEach((d, i) => lcd(c, d.x, 748, d.g, pop(t, G[i]))); } });
// 날씨는 못 바꾼다 → 늘 열어 둔 뚜껑
function push(c, t, a, b, e, g) {   // 구름 밀기 a, 해 밀기 b, 그만둠 e, 다시 이름표 g
  sky(c, t); half(c, 0, () => { c.fillStyle = '#e6ece2'; c.fillRect(0, 680, 270, 282); line(c, [[-5, 680], [275, 680]], INK, 6); }); half(c, 1, () => { c.fillStyle = '#e3c084'; c.fillRect(270, 680, 270, 282); line(c, [[265, 680], [545, 680]], INK, 6); });
  // 구름과 해는 제자리. 두 손을 대고 몸을 기울여 밀수록 사장님 발만 뒤로 밀린다
  const WY = 544, L = seg(t, a, a + .4) - seg(t, b - .5, b - .15), R = seg(t, b - .3, b + .1) - seg(t, e - .4, e), sl = seg(t, a + .4, b - .5), sr = seg(t, b + .1, e - .4), dn = t >= e - .2, act = L > .5 || R > .5, sd = L > R ? -1 : 1, S = 1.45, GY = 720;
  snowy(c, 88, WY, 1, t, { calm: 1 }); sunny(c, 455, WY, 1.03, t, { calm: 1 }); dayTag(c, 0, 135, 94); dayTag(c, 1, 405, 94);
  const x = 270 + (34 + 26 * sl) * L - (34 + 26 * sr) * R, th = -(.12 + .13 * sl) * L + (.12 + .13 * sr) * R, mv = (L > .02 && L < .98) || (R > .02 && R < .98), wk = mv ? t * 1.5 : undefined, bob = mv ? Math.abs(Math.cos(wk * TAU)) * -5 : 0;
  who(c, 'boss', { x, y: GY, s: S, t, mood: dn ? 'worry' : act ? 'determined' : 'think', look: dn ? [0, .5] : [act ? sd * .9 : 0, act ? .1 : -.4], sweat: act || dn, lean: th, walk: wk, back: 'LR', handL: [-20, -80], handR: [20, -80] });
  const W = (X, Y) => [x + S * (X * Math.cos(th) - Y * Math.sin(th)), GY + S * (bob + X * Math.sin(th) + Y * Math.cos(th))], TL = [[171, WY + 29], [174, WY - 2]], TR = [[402, WY - 2], [405, WY + 29]];
  for (const j of sd < 0 ? [1, 0] : [0, 1]) { const k = j ? 1 : -1, [ax, ay] = W(k * 36, -101), [rx, ry] = W(k * 49, -56), hx = rx + (TL[j][0] - rx) * L + (TR[j][0] - rx) * R, hy = ry + (TL[j][1] - ry) * L + (TR[j][1] - ry) * R, f = Math.max(L, R);
    A.sleeve(c, ax, ay, (ax + hx) / 2 + k * 20 * (1 - f), (ay + hy) / 2 + 12 * f, hx, hy, 25); circ(c, hx, hy, 15, '#f1c39a', INK, 7); }
  lab(c, 270, 306, "Can’t change", { s: pop(t, g), fs: 46, c: CREAM });
}
const lost = s => { const h = s.m('l9', 1) - .5, g = s.m('l9', 2), d = clamp((g - h - .8) / 5, .12, .22); return [h, d, Math.max(g, h + 5 * d + .75)]; };   // 물방울 시작, 사이, 화살표
add({ id: 'cause', lines: ['l8', 'l9'], tr: 'push', pre: .9, gap: 1.3, post: 1.3, sfx: s => { const [h, d, e] = lost(s); return [['sad', s.m('l8', 1), .4], ['ding', s.m('l9', 0), .5], ...[0, 2, 4].map(i => ['pop', h + i * d, .3]), ['rise', Z(e - .9), .25, 1.2]]; }, draw(c, u) {
  const t = u.t, e8 = u.m('l8', 1), M = u.a('l9') - .65; A.slide(c, clamp((t - M) / .42), () => push(c, t, .4, Math.min(Math.max(2.1, (e8 + .5) / 2 + .35), e8 - .8), e8, e8), () => {
    const a = u.m('l9', 0), [h, dd, g] = lost(u), k = seg(t, g, g + .5), hi = seg(t, a, a + .3) * (1 - seg(t, h + .3, h + .8)), T = [[h, h + .5], [0, 1, 2, 3, 4, 5].map(i => h + i * dd)];
    sky(c, t); A.counter(c, CY); DAY.forEach((d, i) => { mold(c, d.x, MY, 1, { t, open: 1, hi, fish: { done: lerp(-1, 0, clamp((t - a) / 2.6)), seed: i } }); climb(c, t, d.x, T[i]); }); both(c, (t - a) / 2.6); heads(c, t); lab(c, 270, 748, "Lid open", { s: pop(t, a), fs: 40, c: C.terra, tc: '#fff6e2' });
    const y0 = topOf(DAY[1].open), y1 = topOf(DAY[0].open); if (k > 0) { alpha(c, k, () => { dash(c, [[160, y1], [300, y1]]); dash(c, [[240, y0], [380, y0]]); }); gapArrow(c, 270, y0, y1, k, RED); lab(c, 270, (y0 + y1) / 2, "Big gap", { s: pop(t, g + .3), fs: 38, c: RED, tc: '#fff6e2' }); } }); } });
add({ id: 'switch', lines: ['l10'], tr: 'push', pre: .5, post: 1.1, sfx: s => [['whoosh', s.m('l10', 0) + .3, .3], ['ding', s.m('l10', 1), .7]], draw(c, u) {
  const t = u.t, a = u.m('l10', 0), b = u.m('l10', 1), off = seg(t, a + .1, a + .6), r = seg(t, b - .35, b + .15), hx = MX - LW * MS + 10, hy = MY - (204 + LH - 22) * MS, S = 2, rx = (hx - 118) / S, ry = (hy - 724) / S;
  room(c, t, { min: 0, hi: r, boss: { mood: t < a + .1 ? 'think' : r > .9 ? 'happy' : 'determined', look: t < a + .1 ? [-.1, -.9] : [.8, lerp(-.2, .1, r)], handR: [lerp(50, rx, r), lerp(-70, ry, r)] }, fish: { done: -1 }, wall: () => { rect(c, 18, 86, 214, 176, 18, '#d8e0d0', INK, 6); snowy(c, 76, 152, .62, t); sunny(c, 178, 154, .68, t); text(c, "Weather", 125, 230, { s: 36, w: 900 }); alpha(c, .66 * off, () => rect(c, 15, 83, 220, 182, 20, '#efd9a8', null)); }, over: () => { if (r > .3) circ(c, hx, hy, 21, '#f1c39a', INK, 5.5); lab(c, MX, 748, "Lid", { s: pop(t, b), fs: 42, c: C.terra, tc: '#fff6e2' }); } }); } });
// 두 날 모두 뚜껑을 덮는다. l11, l12 를 한 그림으로 이어 간다
add({ id: 'cover', lines: ['l11', 'l12'], tr: 'push', pre: .6, gap: .8, post: 1.3, sfx: s => { const h = Math.max(s.m('l12', 0), s.m('l12', 1) - .6); return [['thud', s.m('l11', 0) + .75, .6], ['thud', Math.max(s.m('l11', 1), s.m('l11', 0) + .8) + .75, .6], ['pop', s.m('l11', 2), .5], ['sizzle', s.b('l11'), .3, 1.6], ...[0, 1, 2].map(i => ['pop', h + i * .4, .35])]; }, draw(c, u) {
  const t = u.t, p = u.m('l11', 0), P = [p, Math.max(u.m('l11', 1), p + .8)], h = Math.max(u.m('l12', 0), u.m('l12', 1) - .6), T = [[h], [h, h + .4, h + .8]], K = clamp((t - P[1] - .9) / Math.max(1, h + .6 - P[1] - .9)); sky(c, t); A.counter(c, CY);
  DAY.forEach((d, i) => { const k = 1 - seg(t, P[i], P[i] + .75); if (k < .5) climb(c, t, d.x, T[i]); mold(c, d.x, MY, 1, { t, open: k, fish: { done: lerp(-1, 0, K), seed: i } });
    const v = Math.cos(Math.PI * (1 - k)), g = seg(t, P[i] - .45, P[i] - .05), o = seg(t, P[i] + .95, P[i] + 1.4), q = g - o; if (q > 0) half(c, i, () => { const sx = i ? 575 : -35, hx = lerp(sx, d.x + (i ? 70 : -70), q), hy = MY - 204 - LH * v; A.sleeve(c, sx, 560, (sx + hx) / 2, (560 + hy) / 2 + 16, hx, hy, 30); A.hand(c, hx, hy, 19); }); });
  both(c, K); heads(c, t); lab(c, 270, 748, "Lid closed", { s: pop(t, u.m('l11', 2)), fs: 40, c: C.terra, tc: '#fff6e2' }); } });
// 물방울 줄의 차이가 짧아졌다
const GY = 628, GG = 46;
const less = s => { const h = Math.max(s.m('l13', 0) + .15, s.m('l13', 1) + .55), e = s.m('l13', 2), d = clamp((e - h - .55) / 2, .2, .75); return [h, d, Math.max(e, h + 2 * d + .45)]; };
add({ id: 'gap', lines: ['l13'], tr: 'push', pre: .6, post: 1.3, sfx: s => [...[0, 1, 2].map(i => ['pop', less(s)[0] + .05 + i * less(s)[1], .35]), ['pop', s.m('l13', 1), .6], ['ding', less(s)[2], .7]], draw(c, u) {
  const t = u.t, [h, dd, e] = less(u), b = u.m('l13', 1); A.paper(c); text(c, "Water lost", 270, 104, { s: 48, w: 900 });
  [['open', 14, "Lid open", RED, b], ['shut', 276, "Lid closed", GRN, e]].forEach(([k, x, s, col, m], j) => { alpha(c, 1, () => {
    rect(c, x, 150, 250, 604, 18, CREAM, INK, 6); lab(c, x + 125, 196, s, { fs: 38, w: j ? 218 : 188, c: C.terra, tc: '#fff6e2' }); line(c, [[x + 18, GY + 30], [x + 232, GY + 30]], INK, 6);
    const X = [x + 56, x + 194], Y = n => GY - (n - 1) * GG - 21; DAY.forEach((d, i) => { for (let z = 0; z < d[k]; z++) { const v = j ? seg(t, h + z * dd, h + z * dd + .6) : 1; if (v > 0) alpha(c, Math.min(1, v * 2), () => drop(c, X[i] + Math.sin(t * 1.5 + z * 1.1) * 1.6, GY - z * GG + 22 * (1 - v), .86 * (.4 + .6 * v))); } icon(c, i, X[i], 698, i ? .5 : .56, 0); });
    const g = seg(t, m, m + .5), y0 = Y(DAY[1][k]), y1 = Y(DAY[0][k]), mx = x + 125; if (g > 0) { alpha(c, g, () => { dash(c, [[X[0] + 24, y1], [mx + 30, y1]]); dash(c, [[mx - 30, y0], [X[1] - 24, y0]]); }); gapArrow(c, mx, y0, y1, g, col); } lab(c, mx, y0 - 44, j ? "Small gap" : "Big gap", { s: pop(t, m + .3), fs: 34, c: col, tc: '#fff6e2' }); }); }); } });
add({ id: 'half', lines: ['l14'], tr: 'push', pre: .5, post: 1.4, sfx: s => [['slide', s.m('l14', 0) - .1, .5], ['slide', s.m('l14', 1) - .1, .5], ['tada', s.m('l14', 1) + .6, .6]], draw(c, u) {
  const t = u.t, a = u.m('l14', 0), b = u.m('l14', 1), X0 = 62, PX = 20.5; A.wall(c); who(c, 'boss', { x: 270, y: 912, s: 1.4, t, mood: t < b ? 'think' : 'happy', look: [t < b ? 0 : -.3, -.9], handL: t < b + .5 ? [-46, -64] : [-50, -112], handR: t < b + .5 ? [24, -108] : [50, -112] }); A.counter(c, 776);
  rect(c, 16, 84, 508, 472, 18, CREAM, INK, 6); text(c, "Weight difference", 270, 134, { s: 46, w: 900 });
  [['open', 246, "Lid open", RED, a], ['shut', 424, "Lid closed", GRN, b]].forEach(([k, y, s, col, m], j) => { const g = seg(t, m - .1, m + .5), w = DIFF[k] * PX * g; lab(c, X0 + (j ? 111 : 97), y - 44, s, { s: j ? Math.min(pop(t, m - .35), 1.03) : 1, fs: 34, w: j ? 198 : 170, c: C.terra, tc: '#fff6e2' }); if (j && t > m + .5) alpha(c, seg(t, m + .5, m + .9), () => { c.save(); c.setLineDash([10, 11]); line(c, [[X0 + w + 6, y - 12], [X0 + DIFF.open * PX, y - 12], [X0 + DIFF.open * PX, y + 72], [X0 + w + 6, y + 72]], '#b5a58d', 5); c.restore(); }); if (w > 6) rect(c, X0, y - 12, w, 84, [0, 12, 12, 0], col, INK, 6); if (g > .85) text(c, DIFF[k] + ' g', X0 + w / 2, y + 32, { s: 56, w: 900, c: '#fff6e2' }); });
  line(c, [[X0, 176], [X0, 524]], INK, 7); } });
add({ id: 'guests', lines: ['l15'], tr: 'push', pre: .5, post: 1.2, sfx: s => [['pop', s.m('l15', 0) - .65, .5], ['pop', s.m('l15', 0) - .05, .5], ['ding', s.m('l15', 1), .7], ['cheer', s.m('l15', 1) + .3, .3]], draw(c, u) {
  const t = u.t, a = u.m('l15', 0) - .65, m = u.m('l15', 1), PY = 728, PS = 1.5; sky(c, t);
  const G = DAY.map((d, i) => seg(t, a + (1 - i) * .6 + .55, a + (1 - i) * .6 + .95)), H = (i, k) => [k * lerp(40, 27, G[i]), lerp(-50, -55, G[i])];   // 붕어빵이 오면 두 손으로 양옆을 잡는다
  [['student', {}], ['aunt', { scarf: null, top: '#e8cf9a' }]].forEach(([n, o], i) => half(c, i, () => who(c, n, { x: DAY[i].x, y: PY, s: PS, t, seed: i * 1.7, mood: G[i] > .5 ? 'happy' : 'calm', look: [0, .5], handL: H(i, -1), handR: H(i, 1), ...o })));
  const put = up => DAY.forEach((d, i) => { const T = a + (1 - i) * .6, k = clamp((t - T) / .6); if (k > 0 && (k < .55) === up) half(c, i, () => fishy(c, { x: d.x, y: lerp(CY + 170, CY + 10, out(k)) - Math.sin(k * Math.PI) * 40, s: 1.2, t, shadow: 0, seed: i, face: t > m ? 'happy' : 'smile', sq: A.squash(t - T - .6, .1) })); });
  put(true); A.counter(c, CY); DAY.forEach(d => dish(c, d.x, CY + 12, 50)); put(false); DAY.forEach((d, i) => { if (G[i] > 0) for (const k of [-1, 1]) { const [X, Y] = H(i, k); circ(c, d.x + X * PS, PY + Y * PS, 10.5 * PS, C.skin, INK, 7); } }); heads(c, t); lab(c, 270, 752, 'Much closer', { s: pop(t, m), fs: 40, c: C.goldL }); } });
// ---------- 이름 붙이기 ----------
add({ id: 'param', lines: ['l16'], tr: 'push', pre: .5, post: 1.2, sfx: s => [['thud', s.m('l16', 0) + .5, .5], ['pop', s.m('l16', 2), .6], ['pop', s.m('l16', 2) + .5, .4], ['stamp', s.m('l16', 3) + .1, .8]], draw(c, u) {
  const t = u.t, a = u.m('l16', 0), b = Math.max(u.m('l16', 1), a + .65), d = u.m('l16', 2), P = u.m('l16', 3), k = 1 - seg(t, a - .1, a + .5) + seg(t, b, b + .6) - seg(t, b + 1.1, b + 1.7), g = seg(t, P, P + .3); A.paper(c);
  rect(c, 14, 126, 250, 460, 18, mix(CREAM, C.goldL, g * .75), INK, 6); mold(c, 139, 508, .82, { t, open: k, hi: 1 - g, fish: { done: 0 } }); lab(c, 139, 548, "Lid", { fs: 38, c: C.terra, tc: '#fff6e2' });
  at(c, 0, 0, 1, 0, () => { rect(c, 276, 126, 250, 460, 18, '#e4e6da', INK, 6); snowy(c, 401, 288, .95, t, { calm: 1 }); sunny(c, 401, 430, .95, t, { calm: 1 }); lab(c, 401, 548, "Weather", { fs: 38 }); const q = seg(t, d + .5, d + .8); alpha(c, q, () => text(c, "Can’t choose", 401, 166, { s: 33, w: 900 })); alpha(c, .55 * g, () => rect(c, 273, 123, 256, 466, 20, '#f7f1e0', null)); });
  alpha(c, seg(t, d, d + .3), () => text(c, "Can choose", 139, 166, { s: 33, w: 900 }));
  const p = pop(t, P); if (p > 0) { arrow(c, 139, 642, 139, 588, seg(t, P + .1, P + .35), C.gold, 15); at(c, 139, 712, Math.min(p, 1.03), 0, () => text(c, "Parameter", 0, 0, { s: 48, w: 900, c: C.goldL, line: INK, lw: 14 })); } } });
add({ id: 'name', lines: ['l17'], tr: 'push', pre: .5, post: 3.8, sfx: s => [['thud', s.m('l17', 1) + .4, .5], ['pop', s.m('l17', 2), .5], ['pop', s.m('l17', 2) + .35, .5], ['ding', s.m('l17', 3), .6], ['tada', s.m('l17', 4), .9]], draw(c, u) {
  const t = u.t, a = u.m('l17', 0), g = u.m('l17', 1), w = u.m('l17', 2), r = u.m('l17', 3), N = u.m('l17', 4), B = 604; A.paper(c);
  if (t > N) at(c, 270, 106, pop(t, N, .35), 0, () => { text(c, 'Parameter', 0, -39, { s: 72, w: 900, c: C.goldL, line: INK, lw: 18 }); text(c, 'Design', 0, 39, { s: 72, w: 900, c: C.goldL, line: INK, lw: 18 }); }); alpha(c, seg(t, r, r + .4), () => text(c, "Similar results in any weather", 270, 222, { s: 33, w: 900 }));
  mold(c, 270, B, .8, { t, open: 1 - seg(t, g - .1, g + .5), hi: seg(t, a, a + .3), fish: { done: 0 } }); lab(c, 165, B + 46, "Lid", { fs: 33, w: 82, c: C.terra, tc: '#fff6e2' }); lab(c, 316, B + 46, "Parameter", { fs: 33, w: 200, c: C.goldL });
  DAY.forEach((d, i) => { const x = i ? 446 : 94, W = w + i * .35, R = r + i * .25; at(c, x, 312, pop(t, W), 0, () => icon(c, i, 0, 0, i ? .8 : .84, t)); lab(c, x, 394, i ? "Hot day" : "Cold day", { s: Math.min(pop(t, W), 1.03), fs: 32, w: i ? 150 : 166, c: i ? HOT : COLD, tc: i ? INK : '#fffdf0' }); fishy(c, { x, y: B, s: 1.3 * Math.max(.001, pop(t, R)), t, done: 0, face: 'happy', seed: i, shadow: 0 }); });
  const q = seg(t, r + .7, r + 1.1); alpha(c, q, () => { for (const [x0, x1] of [[94, 150], [446, 390]]) line(c, [[x0, B + 24], [x0, 722], [x1, 722]], INK, 6); lab(c, 270, 722, "10 g difference", { fs: 36, w: 300, c: GRN, tc: '#fffdf0' }); }); } });

(window.QS ??= {})['E07'] = { name: "Hot day, light. Cold day, heavy.", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E07, window.QS_TIME.E07), s = pl.shots.find(x => x.id === 'differ'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 7', 540, 220); fit("Hot day, light.", 366, 124, '#33291f'); fit("Cold day, heavy.", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -236); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.3); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Parameter design", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'differ'], ['think', 'differ', 'drops', { gain: .8 }], ['night', 'drops', 'cause', { gain: .6 }], ['think', 'cause', 'switch'], ['warm', 'switch', 'param'], ['outro', 'param', 'end']],
  poster: c => { sky(c, 2); A.counter(c, CY); DAY.forEach((d, i) => { weigher(c, d.x, CY + 10, 1.22, d.g, 1); fishy(c, { x: d.x, y: CY - 107, s: 1.55, t: 1, shadow: 0, seed: i }); icon(c, i, d.x, 252, .9, 2); dayTag(c, i, d.x, 338); }); A.mark(c, 270, 490, 2, .06, '?'); title(c); } };
})();

(window.QS_TIME??={})["E07"]={"l1":{"d":4.049,"m":[2.29,4.049],"k":[2.46],"e":"059926701898877677487301872226610104531034441024478853650122256666410276466764330"},"l2":{"d":2.93,"m":[1.5,2.93],"k":[0.54,2.27],"e":"01388620005836749887631000000009802670025555432257777644331"},"l3":{"d":4.851,"m":[2.83,4.851],"k":[0.39,1.44,3.2,3.98],"e":"03897822399644865532664476433556644311556624433342100000026654424871054433210001455566424332221100"},"l4":{"d":2.372,"k":[0.75,1.99],"e":"037018510248775422477666665410000000259898776530"},"l5":{"d":4.928,"m":[1.13,3.49,4.928],"k":[1.38,2.43,4.56],"e":"049962563444221110000003873732686950135420111000011288753222886411110027862387878745873332136763210"},"l6":{"d":3.809,"m":[2.4,3.809],"k":[0.22,1.62,3.46],"e":"02775683079899832100004615652544666644554443100000255531213641034431135543210"},"l7":{"d":4.135,"m":[2.79,4.135],"k":[0.28,1.76,3.71],"e":"02675149995166544321000005238843532455211346443200000000001533138620244310354643210"},"l8":{"d":2.12,"m":[1.25,2.12],"k":[0.21,1.4],"e":"0123445458998421112763667840476301665443100"},"l9":{"d":4.689,"m":[2.08,4.04,4.689],"k":[1.06,2.32,3.1],"e":"0279888875202970056157448887762344432000000353544895765654210014444411333234666114316555433320"},"l10":{"d":2.616,"m":[1.21,2.616],"k":[0.4,1.8],"e":"01299844762146431100000007511666732766664430116730000"},"l11":{"d":3.015,"m":[1.99,3.015],"k":[0.42,1.17,2.18],"e":"0389877512985276443243432660034433200000006011677521334553200"},"l12":{"d":3.955,"m":[2.51,3.955],"k":[1.35,2.87],"e":"01509767321059887521000000047775965455456420000000077877764576653354344211244200"},"l13":{"d":2.694,"m":[1.08,2.694],"k":[0.07,0.62,1.86],"e":"024875578743426203552021255554678632215677874113998520"},"l14":{"d":3.493,"m":[2.24,3.493],"k":[1.41,2.8],"e":"0268971196045521156510455531057973686666664104455543231115676232222211"},"l15":{"d":4.695,"m":[3.1,4.695],"k":[0.78,3.75],"e":"0267777620078785116970048777642114566621158984244343311000000004738952145444467641101465212210"},"l16":{"d":5.408,"m":[2.53,4.1,5.408],"k":[0.07,1.28,3.26,4.71],"e":"0146973115999775200005785347743005740332100000000003321566766455015541112664322110032101455310301234455422100"},"l17":{"d":8.37,"m":[1.82,3.4,5.17,6.69,8.37],"k":[0.55,1.25,2.14,3.44,7.24],"e":"037228986359711466666454356654200000003776763676975115798344321000000134432665012127752245554332000000000189558962475655511562046665423201244411003334453572353543333320"}};
