/* Episode 2 in English for a Short. Made from ep/02.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  g1: { w: 'n', t: "At his stall,/Mr. Kim wanted|to make *tastier*/fish-shaped pastries.", say: "At his stall, Mister Kim wanted to make ^tastier fish-shaped pastries." },
  g2: { w: 'n', t: "He changed *the heat*/and *the cooking time*,|and compared/the results.", say: "He changed ^the heat and ^the cooking time, and ^compared the results." },
  l1: { w: 'n', t: "First, he used/*low heat*|for *2 minutes*.", say: "First, he used ^low heat for ^two minutes." },
  l2: { w: 'n', t: "The middle/was *undercooked*,|so people didn’t/finish the pastry.", say: "The middle was ^undercooked, so people ^didn't finish the pastry." },
  l3: { w: 'n', t: "He kept the time/the same|and *raised the heat*.|That tasted *better*.", say: "He kept the time the same and ^raised the heat. That tasted ^better." },
  l4: { w: 'n', t: "Then he went back/to low heat,|and cooked/for *4 minutes*.", say: "Then he went back to ^low heat, and cooked for ^four minutes." },
  l5: { w: 'n', t: "That tasted *better*|than the first/one, too.", say: "That tasted ^better than the first one, too." },
  l6: { w: 'n', t: "So he put/the two together:|*high heat*/for *4 minutes*.", say: "So he ^put the two together: ^high heat for ^four minutes." },
  l7: { w: 'n', t: "And the pastry/*burned black*.", say: "And the pastry ^burned black." },
  l8: { w: 'n', t: "He put two good/ideas together.|Why did it get *worse*?", say: "He put two good ideas together. ^Why did it get worse?" },
  l9: { w: 'n', t: "The reason was/that it stayed|on high heat/for *too long*.", say: "The reason was that it stayed on high heat for ^too long." },
  l10: { w: 'n', t: "On low heat,|4 minutes cooks/the middle *better*.", say: "On low heat, ^four minutes cooks the middle ^better." },
  l11: { w: 'n', t: "But on high heat,|2 minutes/is already enough.|After that, it *burns*.", say: "But on high heat, ^two minutes is already enough. After that, it ^burns." },
  l12: { w: 'n', t: "So extra time *helps*/on low heat,|but *hurts*/on high heat.", say: "So extra time ^helps on low heat, but ^hurts on high heat." },
  l13: { w: 'n', t: "Before the burnt one,|he had changed only/*one thing at a time*,|so he didn’t know|what changing both/would do.", say: "Before the burnt one, he had changed only ^one thing at a time, so he ^didn't know what changing both would do." },
  l14: { w: 'n', t: "This time, he cooked/*all 4 combinations*|of heat and time,/side by side.", say: "This time, he cooked ^all four combinations of heat and time, side by side." },
  l15: { w: 'n', t: "*High heat*/*for 2 minutes*|tasted *the best*.", say: "^High heat for two minutes tasted ^the best." },
  l16: { w: 'n', t: "He sold those,|and people finished/every bite.", say: "He sold those, and people ^finished every bite." },
  l17: { w: 'n', t: "When the effect/of one thing,|like time,/depends on another,|like heat,/it’s called|an *interaction*.", say: "When the effect of one thing, like time, ^depends on another, like heat, it's called an ^interaction." },
};
// ---------- 이 편 내내 같은 약속: 약한 불은 작은 불꽃 하나, 센 불은 큰 불꽃 셋. 익은 정도는 -1 허연 것, 0 노릇한 것, 1 탄 것 ----------
const RED = '#c9553d', GRN = '#6f9c78', CREAM = '#fffaf0', RAWD = -.9, SOSO = -.4;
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
const fireTag = (c, x, y, hot, s = 1, fs = 40) => lab(c, x, y, hot ? "High heat" : "Low heat", { s, fs, c: hot ? RED : CREAM, tc: hot ? '#fff6e2' : INK });
const minTag = (c, x, y, m, s = 1, fs = 40) => lab(c, x, y, m + " min", { s, fs, c: m > 2 ? GRN : CREAM, tc: m > 2 ? '#fffdf0' : INK });
// 굽는 시간 시계. 한 바퀴가 6분이라 2분과 4분의 차이가 한눈에 보인다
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
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Two good ideas,", 84, 54, CREAM, 15); F("one burnt pastry", 150, 60, C.goldL, 16); };

// ---------- 굽는 자리: 왼쪽에 사장님, 가운데에 틀, 벽에 시계 ----------
const CY = 662, GX = 344, PY = CY + 8 - 97 * 1.3;
function kitchen(c, t, o) {
  A.wall(c); dial(c, 456, 262, 58, o.min); minTag(c, 456, 358, o.ml, o.ms ?? 1);
  who(c, 'boss', { x: 116, y: 744, s: 1.85, t, look: [.8, .1], handL: [-46, -60], handR: [58, -88], ...o.boss }); A.counter(c, CY); grill(c, GX, CY + 8, 1.3, o.lv, t);
  for (const f of o.fish) fishy(c, { x: GX, y: PY, s: 1.5, t, shadow: 0, ...f }); o.over?.(); fireTag(c, GX, CY + 66, o.hot, o.hs ?? 1);
}
const TRIO = [['man', 96, 1.6, 0], ['lady', 270, 1.6, 0], ['kid', 446, 2.1, 0]];
const recipe = (c, t, hot, m) => { rect(c, 74, 150, 392, 156, 18, CREAM, INK, 6); fire(c, 178, 242, hot ? .72 : 1, hot, t); text(c, hot ? "High heat" : "Low heat", 178, 276, { s: 37, w: 900, c: hot ? RED : INK }); dial(c, 376, 212, 36, m); text(c, m + " min", 376, 276, { s: 37, w: 900 }); };   // 벽에 붙인 굽는 방법
function diners(c, t, act, food, hot) { A.wall(c); recipe(c, t, hot, 2); TRIO.forEach(([n, x, s], i) => who(c, n, { x, y: 738, s, t, seed: i * 1.7, handL: [-34, -72], handR: [34, -72], ...act(i) })); desk(c, 622); TRIO.forEach(([, x], i) => { dish(c, x, 680, 76); food(i, x); }); }

// 맨 앞: 무엇을 하려는 이야기인지. 맛있는 붕어빵을 떠올리고, 불과 시간을 바꿔 가며 실험한다
const knob = (c, x, y, k, draw, name, on) => at(c, x, y, k, 0, () => { rect(c, -98, -104, 196, 208, 18, on ? '#ffeeb8' : CREAM, INK, 6); draw(); text(c, name, 0, 78, { s: 36, w: 900 }); });
const shots = [], add = s => shots.push(s), Z = v => Math.max(0, v);
add({ id: 'goal', lines: ['g1', 'g2'], pre: .45, gap: .5, post: 1.7, sfx: s => [['pop', s.m('g1', 0), .7], ['pop', s.m('g2', 0), .6], ['pop', s.m('g2', 1), .6], ['fizz', s.m('g2', 2), .4], ['tick', s.m('g2', 2) + 1.6, .6], ['tick', s.m('g2', 2) + 2, .6]], draw(c, u) {
  const t = u.t, a = u.m('g1', 0), f = u.m('g2', 0), h = u.m('g2', 1), x = u.m('g2', 2), k = seg(t, u.a('g2') - .25, u.a('g2') + .25), W = a0 => t > a0 ? .5 - .5 * Math.cos(Math.min((t - a0) / 1.25, 1) * TAU) : 0, w = W(x), w2 = W(x + 1.35), B = lerp(1, .46, k), by = lerp(304, 318, k);
  A.wall(c); who(c, 'boss', { x: 270, y: 822, s: 1.72, t, mood: t < a ? 'think' : t < u.a('g2') ? 'happy' : 'smile', look: t < a ? [.2, -.6] : k < 1 ? [0, -.8] : [t < h ? -.8 : t < x ? .8 : 0, -.7], handL: [-58, -70], handR: [58, -70] }); A.counter(c, CY);
  const p = pop(t, a - .1); if (p > 0) { for (const [d, r] of [[36, 6], [17, 9]]) circ(c, 270 + d * .5, by + 98 * B + d, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, by, p * B, 0, () => { circ(c, 0, 0, [128, 98], CREAM, INK, 6 / B); fishy(c, { x: 0, y: 80, s: 1.28, t, face: 'happy', shadow: 0, arms: .5, lw: lerp(1, 1.35, k) }); if (k < .5) stars(c, 0, -20, t, a + .15, 78, 46); }); }
  knob(c, 104, 330, pop(t, f), () => fire(c, 0, 22, .92, w, t), "Heat", w > 0 && w2 <= 0 && t < x + 1.25); knob(c, 436, 330, pop(t, h), () => dial(c, 0, -24, 50, 2 + 2 * w2), "Time", t > x + 1.35 && t < x + 2.6); title(c); } });
add({ id: 'cook', lines: ['l1'], tr: 'push', pre: .5, post: 1, sfx: s => [['pop', s.m('l1', 0), .7], ['sizzle', s.m('l1', 0) + .1, .4, 1.6], ['tick', s.m('l1', 1), .7], ['tick', s.m('l1', 1) + .3, .7], ['ding', s.m('l1', 1) + .65, .5]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), b = u.m('l1', 1), k = seg(t, b, b + .65);
  kitchen(c, t, { lv: 0, hot: 0, hs: pop(t, a), min: 2 * k, ml: 2, ms: pop(t, b), boss: { mood: 'smile', look: t > b ? [.8, -.5] : [.8, .1] }, fish: [{ done: lerp(-1, RAWD, k), face: 'smile' }] }); } });
add({ id: 'left', lines: ['l2'], tr: 'push', pre: .45, post: 1, sfx: s => [['boing', s.m('l2', 0), .5], ['whoosh', s.m('l2', 1) - .5, .4], ['sad', s.m('l2', 1) + .1, .5]], draw(c, u) {
  const t = u.t, a = u.m('l2', 0), M = u.m('l2', 1) - .5; A.slide(c, clamp((t - M) / .42), () => {
    const e = t > a; A.wall(c); recipe(c, t, 0, 2); who(c, 'lady', { x: 116, y: 812, s: 2, t, mood: e ? 'worry' : 'calm', look: [.9, .3], handL: [-34, -70], handR: [36, -72], ...(e ? {} : { mouth: 'chew' }) }); desk(c, 650); dish(c, 344, 706, 128);
    fishy(c, { x: 344, y: 700, s: 2.7, t, done: RAWD, face: 'sad', bite: 1, gut: 30, shadow: 0, stiff: 1 }); if (e) { const k = seg(t, a, a + .25); line(c, [[440, 600], [lerp(440, 344, k), lerp(600, 572, k)]], RED, 7); circ(c, lerp(440, 344, k), lerp(600, 572, k), 8, RED, INK, 3.5); } lab(c, 402, 612, "Undercooked", { s: pop(t, a), c: RED, tc: '#fff6e2', fs: 36 });
  }, () => diners(c, t, i => ({ mood: ['sad', 'worry', 'sulk'][i], look: [[-.7, 0], [.8, -.2], [.7, 0]][i] }), (i, x) => { fishy(c, { x, y: 678, s: 1.02, t, done: RAWD, face: 'sad', bite: 1, gut: 26, shadow: 0, seed: i }); }, 0)); } });
// 불만 세게 → 다시 약하게 하고 시간만 길게. 한 자리에서 이어 간다
add({ id: 'try', lines: ['l3', 'l4'], tr: 'push', pre: .5, gap: 1, post: .9, sfx: s => { const a = s.m('l3', 0), b = s.m('l3', 1), d = s.m('l4', 0), e = s.m('l4', 1); return [['whoosh', a, .6], ['sizzle', a + .2, .5, 1.8], ['ding', b, .7], ['fizz', d, .4], ['pop', d + .75, .5], ['tick', e, .7], ['tick', e + .4, .7], ['tick', e + .8, .7], ['tick', e + 1.2, .7]]; }, draw(c, u) {
  const t = u.t, a = u.m('l3', 0), b = u.m('l3', 1), A4 = u.a('l4'), d = u.m('l4', 0), e = u.m('l4', 1), hot = t >= a + .1 && t < d + .1, lv = seg(t, a, a + .5) - seg(t, d, d + .5), g = seg(t, A4 - .2, A4 + .3), n = clamp((t - d - .35) / .4), k = seg(t, e, e + .8), hop1 = Math.abs(Math.sin(clamp((t - b) / .7) * TAU)) * 16;
  const p1 = clamp((t - a - .35) / Math.max(.4, b - a - .35)), p2 = clamp((t - e) / Math.max(.8, u.b('l4') + .3 - e)); const fish = []; if (g < 1) fish.push({ done: lerp(-1, 0, p1), face: t > b ? 'happy' : 'smile', y: PY - hop1 - Math.sin(g * Math.PI) * 24 + g * 130, x: GX + g * 300, rot: g * .5, arms: t > b ? .7 : 0 });
  if (n > 0) fish.push({ done: p2 < .5 ? lerp(-1, RAWD, p2 * 2) : lerp(RAWD, SOSO, p2 * 2 - 1), face: 'smile', y: lerp(-20, PY, inn(n)), sq: A.squash(t - d - .75, .14) });
  kitchen(c, t, { lv, hot, hs: bump(t, a + .1) * bump(t, d + .1), min: t < A4 + .3 ? 2 * p1 : 4 * p2, ml: t < e ? 2 : 4, ms: bump(t, e), fish, boss: { mood: t < b ? 'think' : t < d ? 'happy' : t < e ? 'think' : 'smile', look: t > e ? [.8, -.5] : [.8, .1] }, over: () => { if (t > b && t < A4) stars(c, GX, PY - 80, t, b, 64, 34); } }); } });
add({ id: 'both', lines: ['l5'], tr: 'push', pre: .5, post: 1, sfx: s => [['pop', s.a(0), .5], ['ding', s.m('l5', 0), .8]], draw(c, u) {
  const t = u.t, m = u.m('l5', 0), e = t > m, j = Math.abs(Math.sin(clamp((t - m) / .7) * TAU)) * 18; A.wall(c);
  who(c, 'boss', { x: 260, y: 700, s: 1.9, t, mood: e ? 'happy' : 'think', look: [clamp((t - u.a(0)) * 1.6 - 1, -1, .9), .5], handL: [-52, -64], handR: e ? [58, -96] : [52, -64] }); A.counter(c, CY);
  for (const [x, f, m2, tg] of [[136, { done: RAWD, face: e ? 'sad' : 'smile' }, 2], [404, { done: SOSO, face: e ? 'happy' : 'smile', arms: e ? .7 : 0 }, 4]]) { dish(c, x, CY + 10, 96); fishy(c, { x, y: CY + 8 - (m2 > 2 ? j : 0), s: 1.95, t, shadow: 0, seed: m2, ...f }); fire(c, x - 56, CY + 86, .74, 0, t); minTag(c, x + 26, CY + 64, m2); }
  lab(c, 104, 384, "First", { s: pop(t, u.a(0)), fs: 36 }); lab(c, 452, 396, "Better", { s: pop(t, m), fs: 30, c: C.goldL }); if (e) [[500, 346], [518, 474], [430, 338], [516, 584]].forEach(([x, y], i) => star(c, x, y, (t - m - i * .12) / .7, 1.25)); } });
const card = (c, x, y, hot, hi, t) => at(c, x, y, 1 + hi * .06, 0, () => { rect(c, -107, -122, 214, 244, 18, mix(CREAM, C.goldL, hi), INK, 6); if (hot) { fire(c, 0, 32, 1.05, 1, t); text(c, 'High heat', 0, 84, { s: 40, w: 900, c: RED }); } else { dial(c, 0, -26, 60, 4); text(c, "4 min", 0, 82, { s: 48, w: 900, c: '#4d7a58' }); } });
add({ id: 'sum', lines: ['l6'], tr: 'push', pre: .5, post: .8, sfx: s => [['whoosh', s.m('l6', 0) - .1, .4], ['stamp', s.m('l6', 0) + .28, .8], ['pop', s.m('l6', 1), .6], ['pop', s.m('l6', 2), .6]], draw(c, u) {
  const t = u.t, m = u.m('l6', 0), k = seg(t, m - .1, m + .28, inn), h = u.m('l6', 1), f = u.m('l6', 2), w = clamp((t - m) / .3); A.wall(c);
  who(c, 'boss', { x: 270, y: 790, s: 1.8, t, mood: k >= 1 ? 'happy' : 'smile', look: [0, -.7], handL: [lerp(-84, -68, k), -146], handR: [lerp(84, 68, k), -146] }); A.counter(c, CY);
  const x = lerp(118, 153, k); card(c, x, 240, 1, seg(t, h, h + .2), t); card(c, 540 - x, 240, 0, seg(t, f, f + .2), t); A.impact(c, 270, 240, (t - m - .28) / .4, 170);
  if (k >= 1) at(c, 270, 148, pop(t, m + .28, .25), 0, () => { circ(c, 0, 0, 29, C.goldL, INK, 5.5); line(c, [[-13, 0], [13, 0]], INK, 8); line(c, [[0, -13], [0, 13]], INK, 8); }); } });
const burnt = (c, t, M, d, m = 4) => { const e = t > M + .08; kitchen(c, t, { lv: 1, hot: 1, min: m, ml: 4, fish: [{ done: d, face: t > M ? 'cough' : 'smile', stiff: 1, droop: seg(t, M, M + .3) * .5 }], boss: e ? { mood: 'shock', look: [.7, .1], handL: [-58, -138], handR: [56, -140] } : { mood: d > .3 ? 'worry' : 'smile', look: [.8, d > -.9 && d < .3 ? -.4 : .1] }, over: () => { if (d > .05) wisp(c, GX - 14, PY - 178, t, m >= 4 ? .9 : .7 * clamp(d), 4, 150, 26, 14); } }); };
add({ id: 'burn', lines: ['l7'], tr: 'push', pre: 1.6, post: 1.2, sfx: s => { const M = s.m('l7', 0); return [['sizzle', .5, .6, Z(M - .6)], ['tick', 1.1, .5], ['tick', 1.8, .5], ['tick', 2.5, .5], ['crack', M, .6], ['gasp', M + .05, .7], ['sad', M + .6, .5]]; }, draw(c, u) { const M = u.m('l7', 0); const p = clamp((u.t - .5) / (M + .15 - .5)); burnt(c, u.t, M, -1 + 2 * p, 4 * p); } });
add({ id: 'why', lines: ['l8'], tr: 'iris', iris: [170, 380], pre: .5, post: 1.1, sfx: s => [['boing', s.m('l8', 0), .4]], draw(c, u) {
  const t = u.t, k = u.m('l8', 0); A.plain(c, '#cfdccb', '#8fa693'); who(c, 'boss', { x: 204, y: 1010, s: 3.7, t, mood: 'think', look: [.8, .3], tilt: .1 * seg(t, u.a(0), u.a(0) + .8), handL: [-46, -50], handR: [22, -108] }); desk(c, 742, 50); dish(c, 446, 776, 84);
  fishy(c, { x: 446, y: 774, s: 1.6, t, done: 1, face: 'sad', stiff: 1 }); if (t > k) A.mark(c, 454, 196, 2.6 * pop(t, k), .1, '?'); } });

// ---------- 시간이 가는 길: 위는 약한 불, 아래는 센 불. l9~l12 를 한 그림으로 이어 간다 ----------
const RX = m => 88 + m * 95;
function lane(c, t, o) {
  const { y, hot, m } = o, s = 1.15, x = RX(m), top = y - 122 * s - 30; fire(c, x, y + 46 + (hot ? 70 : 46), .78, hot, t);
  rect(c, 22, y, 500, 48, 14, '#efe0b8', INK, 5.5); c.save(); c.beginPath(); c.roundRect(25, y + 3, 494, 42, 11); c.clip(); if (m > 0) { c.fillStyle = '#f3c766'; c.fillRect(20, y, (hot ? Math.min(x, RX(2)) : x) - 20 + (m >= 4 && !hot ? 80 : 0), 48); if (hot && m > 2) { c.fillStyle = '#df8a70'; c.fillRect(RX(2), y, x - RX(2) + (m >= 4 ? 80 : 0), 48); } } c.restore();
  for (const i of [0, 2, 4]) text(c, i + " min", RX(i), y + 26, { s: 31, w: 900 });
  rect(c, 10, top - 68, hot ? 206 : 184, 46, 12, CREAM, INK, 5); fire(c, hot ? 46 : 34, top - 30, hot ? .32 : .6, hot, 0); text(c, hot ? 'High heat' : 'Low heat', hot ? 142 : 114, top - 44, { s: 26, w: 900, c: hot ? RED : INK });
  const D = v => hot ? -1 + v / 2 : v < 2 ? lerp(-1, RAWD, v / 2) : lerp(RAWD, SOSO, (v - 2) / 2);
  if (m > 2.02) fishy(c, { x: RX(2), y: y - 3, s, t, done: D(2), face: hot ? 'happy' : 'sad', shadow: 0, seed: 1 });
  alpha(c, o.op ?? 1, () => fishy(c, { x, y: y - 3 - (m % 2 > .02 && m < 3.98 ? Math.abs(Math.sin(m * 7)) * 6 : 0) - (o.hop || 0), s, t, done: D(m), face: hot && m >= 3.98 ? 'cough' : 'smile', shadow: 0, seed: 2, droop: (o.droop || 0) * .5 }));
  if (hot && m > 3) wisp(c, x, y - 140, t, .7 * (m - 3) * (o.op ?? 1) * clamp(1 - o.veil * 1.3), 3, 60, 20, 8);
  for (const [i, v] of [[2, o.t2], [4, o.t4]]) if (v) lab(c, v[0] === "More cooked" ? 436 : i > 2 ? 456 : v[0] === "Undercooked" ? 222 : RX(i), top, v[0], { s: v[1], fs: v[0].length > 3 || v[0] === "Undercooked" || v[0] === "More cooked" ? 25 : 33, c: v[2] || CREAM, tc: v[3] || INK });
  arrow(c, 326, y - (hot ? 118 : 34), 420, y - (hot ? 30 : 122), o.arrow || 0, hot ? RED : '#7fb088', 17);
  if (o.veil > 0) alpha(c, o.veil, () => { c.fillStyle = '#f7f1e0'; c.fillRect(0, top - 74, 540, hot ? 390 : 358); });
}
const G4 = [GRN, '#fffdf0'], R4 = [RED, '#fff6e2'], GO = [C.goldL];
add({ id: 'road', lines: ['l9', 'l10', 'l11', 'l12'], tr: 'push', pre: .6, gap: .9, post: 1.4, sfx: s => { const a = s.m('l9', 0), b = s.m('l10', 0), d = s.m('l10', 1), e = s.m('l11', 0), f = s.m('l11', 1), g = s.m('l12', 0), h = s.m('l12', 1); return [['sizzle', s.a('l9'), .4, 1.4], ['ding', a - .1, .6], ['crack', s.b('l9') + .1, .6], ['pop', b - .1, .5], ['ding', d, .7], ['ding', e + .1, .6], ['crack', f, .6], ['rise', Z(g - .1), .3, .5], ['ding', g + .3, .7], ['sad', h + .1, .5]]; }, draw(c, u) {
  const t = u.t, a9 = u.a('l9'), o9 = u.m('l9', 0), e9 = u.b('l9') + .1, a10 = u.a('l10'), p = u.m('l10', 0), q = u.m('l10', 1), a11 = u.a('l11'), r = u.m('l11', 0), z = u.m('l11', 1), a12 = u.a('l12'), g = u.m('l12', 0), h = u.m('l12', 1), sw = x => seg(t, x - .35, x), again = t >= a11 - .1;
  A.paper(c);
  const mS = again ? 2 * seg(t, a11, r + .1) + 2 * seg(t, lerp(r, z, .4), z) : 2 * seg(t, a9, o9 - .1) + 2 * seg(t, o9 + .25, e9), endS = again ? z : e9, inS = again ? r + .1 : o9 - .1, op = again ? seg(t, a11 - .1, a11 + .15) : 1 - seg(t, a11 - .4, a11 - .1), offs = again ? 1 : op;
  const mW = 2 * seg(t, a10, p - .15) + 2 * seg(t, p + .15, q);
  lane(c, t, { y: 270, hot: 0, m: mW, veil: .78 * (1 - sw(a10) + sw(a11) - sw(a12)), t2: ["Undercooked", pop(t, p - .15)], t4: t < g ? ["More cooked", pop(t, q)] : ["Better", bump(t, g), ...G4], arrow: seg(t, g, g + .4), hop: Math.abs(Math.sin(clamp((t - g - .3) / .7) * TAU)) * 12 });
  const S = { y: 632, hot: 1, veil: .78 * (sw(a10) - sw(a11)), t2: ["Done", pop(t, inS) * offs, ...GO], t4: t < h ? ["Burnt", pop(t, endS) * offs, '#5b473b', '#fff6e2'] : ["Worse", bump(t, h), ...R4], arrow: seg(t, h, h + .4), droop: seg(t, h, h + .4) };
  lane(c, t, { ...S, m: mS, op }); } });

// ---------- 네 칸 표: 가로는 시간, 세로는 불. l13~l15 를 한 그림으로 이어 간다 ----------
const CX = [228, 418], RY = [160, 362], CELL = [[0, 0, RAWD, 'sad'], [1, 0, SOSO, 'smile'], [0, 1, 0, 'happy'], [1, 1, 1, 'cough']];
add({ id: 'grid', lines: ['l13', 'l14', 'l15'], tr: 'push', pre: .6, gap: .9, post: 1.3, sfx: s => { const m = s.m('l13', 0), g = s.m('l14', 0), b = s.b('l14'); return [['pop', s.a('l13'), .6], ['pop', m, .6], ['pop', m + .7, .6], ['boing', s.m('l13', 1), .6], ['slide', lerp(s.a('l14'), g, .7), .4], ...[0, 1, 2, 3].map(i => ['pop', lerp(g, b, i / 3.4), .7]), ['crack', lerp(g, b, 3 / 3.4) + .1, .4], ['ding', s.m('l15', 0), .7], ['tada', s.m('l15', 1), .7]]; }, draw(c, u) {
  const t = u.t, a = u.a('l13'), m = u.m('l13', 0), n = u.m('l13', 1), A4 = u.a('l14'), g = u.m('l14', 0), F = [0, 1, 2, 3].map(i => lerp(g, u.b('l14'), i / 3.4)), CL = lerp(A4, g, .7), B1 = u.m('l15', 0), B2 = u.m('l15', 1), off = 1 - seg(t, A4 + .2, A4 + .55), clr = seg(t, CL, CL + .35), two = t >= CL + .35, best = seg(t, B1, B1 + .35);
  let cur = -1; if (two && t < F[3] + .8) F.forEach((f, i) => { if (t >= f) cur = i; }); const first = [a, m + .7, m, 1e9];
  A.wall(c); who(c, 'boss', { x: 270, y: 912, s: 1.4, t, mood: t < n ? 'think' : t < A4 ? 'worry' : t < B2 ? 'determined' : 'happy', look: [t > A4 && cur >= 0 ? cur % 2 ? .7 : -.7 : 0, -.9], handL: [-46, -64], handR: t < A4 ? [24, -108] : [46, -64] }); A.counter(c, 776);
  rect(c, 16, 84, 508, 488, 18, CREAM, INK, 6);
  CX.forEach((x, i) => { const on = cur >= 0 && CELL[cur][0] === i; if (on) rect(c, x - 90, 92, 180, 62, 10, '#cfe2cc', null); dial(c, x - 58, 125, 21, 2 + i * 2); text(c, 2 + i * 2 + " min", x + 30, 125, { s: 38, w: 900 }); });
  RY.forEach((y, i) => { const on = cur >= 0 && CELL[cur][1] === i; if (on) rect(c, 24, y + 8, 104, 186, 10, '#fbe3a8', null); fire(c, 76, y + 118, i ? .54 : .72, i, t); text(c, i ? 'High' : 'Low', 76, y + 150, { s: 36, w: 900 }); });
  CELL.forEach(([i, j, d, face], q) => { const x = CX[i], y = RY[j], w = q === 2 ? best : 0; if (cur === q || w) rect(c, x - 91, y + 5, 182, 192, 10, mix('#fff3cf', '#ffe08a', w), null); });
  if (best > 0) { c.save(); c.beginPath(); c.rect(CX[0] - 91, RY[1] + 5, 182, 192); c.clip(); A.rays(c, CX[0], RY[1] + 105, t, '#ffffff', .5 * best); c.restore(); }
  line(c, [[132, 90], [132, 566]], INK, 5); line(c, [[323, 90], [323, 566]], INK, 5); line(c, [[22, 158], [518, 158]], INK, 5); line(c, [[22, 360], [518, 360]], INK, 5);
  CELL.forEach(([i, j, d, face], q) => { const k = two ? clamp((t - F[q]) / .3) : clamp((t - first[q]) / .3), x = CX[i], y = RY[j] + 184; if (k > 0) fishy(c, { x, y, s: 1.16 * back(k) * (two ? 1 : 1 - clr) * (q === 2 ? 1 + .04 * best : 1), t, done: d, face, shadow: 0, seed: q, arms: q === 2 ? best * .7 : 0 }); if (q === 3 && k >= 1) wisp(c, x, y - 142, t, .5, 3, 26, 18, 6); });
  if (!two) { const k = 1 - clr; at(c, CX[1], RY[1] + 102, k * bump(t, n, .35, .6), 0, () => text(c, '?', 0, 0, { s: 128, w: 900, c: t > n ? C.goldL : '#d9c9a4', line: INK, lw: 14 })); if (off > 0) alpha(c, off, () => { arrow(c, 306, 300, 306, 424, seg(t, m, m + .3), RED, 12); lab(c, 212, 381, "Heat changed", { s: pop(t, m), fs: 23, c: RED, tc: '#fff6e2' }); arrow(c, 280, 228, 372, 228, seg(t, m + .7, m + 1), '#7fb088', 12); lab(c, 324, 185, "Time changed", { s: pop(t, m + .7), fs: 27, c: GRN, tc: '#fffdf0' }); }); }
  if (best > 0) { for (const [x, y] of [[CX[0], RY[0]], [CX[1], RY[0]], [CX[1], RY[1]]]) alpha(c, (y === RY[0] && x === CX[1] ? .2 : .6) * best, () => { c.fillStyle = CREAM; c.fillRect(x - 91, y + 2, 184, 196); }); rect(c, CX[0] - 94, RY[1] - 1, 188, 206, 10, null, C.goldD, 9 * best); lab(c, CX[0], RY[1] + 6, "Best", { s: pop(t, B2), fs: 32, c: C.goldL }); if (t > B2) stars(c, CX[0], RY[1] + 110, t, B2, 72, 60); }
  if (two) lab(c, CX[1], RY[0] + 26, "Good", { s: pop(t, F[1] + .3), fs: 30 }); } });

add({ id: 'sold', lines: ['l16'], tr: 'push', pre: .5, post: 1.2, sfx: s => { const M = s.m('l16', 0); return [...[0, 1, 2].flatMap(i => { const e = lerp(s.a(0), M, (i + .4) / 3.6); return [['snap', e, .4], ['pop', e + .45, .4]]; }), ['ding', M + .1, .7], ['cheer', M + .3, .35]]; }, draw(c, u) {
  const t = u.t, M = u.m('l16', 0), E = [1, 0, 2].map(i => lerp(u.a(0), M, (i + .4) / 3.6)); diners(c, t, i => ({ mood: t > E[i] + .45 && t < M ? 'yum' : 'happy', look: [0, .4], ...(t > M ? { handL: [-46, -96], handR: [46, -96] } : {}) }), (i, x) => {
    const k = clamp((t - E[i] - .4) / .3); if (k > 0) for (const [a, b] of [[-26, 2], [-6, 6], [16, 1], [30, 5]]) circ(c, x + a, 676 + b, 3.6, '#c98a45', null); if (k < 1) fishy(c, { x, y: 678 - k * 165, s: 1.02 * (1 - k * .75), t, done: 0, face: 'happy', bite: t > E[i] ? 1 : 0, shadow: 0, seed: i }); if (t > M) star(c, x + 40, 652, (t - M - i * .15) / .8, 1.3); }, 1); } });

// ---------- 이름 붙이기 ----------
add({ id: 'name', lines: ['l17'], tr: 'push', pre: .5, post: 3.8, sfx: s => [['pop', s.q(0, .1), .5], ['pop', s.q(0, .28), .5], ['whoosh', s.m('l17', 0), .3], ['tada', s.m('l17', 1), .9]], draw(c, u) {
  const t = u.t, a = u.m('l17', 0), N = u.m('l17', 1), S = [u.q(0, .1), u.q(0, .28)]; A.paper(c);
  alpha(c, 1 - seg(t, N - .3, N - .05), () => text(c, "From 2 min to 4 min", 270, 170, { s: 42, w: 900 })); if (t > N) at(c, 270, 142, pop(t, N, .35), 0, () => text(c, "Interaction", 0, 0, { s: 88, w: 900, c: C.goldL, line: INK, lw: 22 }));
  alpha(c, seg(t, N + .5, N + .8), () => text(c, "Time’s effect depends on heat", 270, 238, { s: 34, w: 900 }));
  for (const [x, s] of [[232, "2 min"], [440, "4 min"]]) text(c, s, x, 300, { s: 34, w: 900 });
  [330, 540].forEach((y, i) => { const k = seg(t, S[i], S[i] + .45); rect(c, 18, y, 504, 192, 18, CREAM, INK, 5.5); fire(c, 88, y + 108, i ? .66 : .9, i, t); text(c, i ? "High heat" : "Low heat", 96, y + 152, { s: 30, w: 900, c: i ? RED : INK });
    fishy(c, { x: 232, y: y + 170, s: 1.15, t, done: i ? 0 : RAWD, face: i ? 'happy' : 'sad', shadow: 0, seed: i }); if (t > S[i] + .3) fishy(c, { x: 440, y: y + 170, s: 1.15 * pop(t, S[i] + .3), t, done: i ? 1 : SOSO, face: i ? 'cough' : 'smile', shadow: 0, seed: i + 3 });
    const z = bump(t, a, .1); at(c, 336, y + 98, z, 0, () => arrow(c, -38, i ? -46 : 46, 38, i ? 46 : -46, k, i ? RED : '#7fb088', 17)); }); } });

(window.QS ??= {})['E02'] = { name: "Two good ideas, one burnt pastry", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E02, window.QS_TIME.E02), s = pl.shots.find(x => x.id === 'burn'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 2', 540, 220); fit("Two good ideas,", 366, 124, '#33291f'); fit("one burnt pastry", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -230); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.3); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Interaction", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'try'], ['warm', 'try', 'burn'], ['night', 'why', 'road', { gain: .5 }], ['think', 'road', 'grid'], ['warm', 'grid', 'name'], ['outro', 'name', 'end']],
  poster: c => { burnt(c, 3, 2.2, 1); title(c); } };
})();


(window.QS_TIME??={})["E02"]={"g1":{"d":4.208,"m":[1.86,4.208],"k":[2.26],"e":"0379953208889863467314400366555445553125552000025420455420048311265200004541024332100"},"g2":{"d":3.598,"m":[2.07,3.598],"k":[0.62,1.18,2.33],"e":"039327998721520475301565045045513555554300465235412578742454642544310110"},"l1":{"d":2.605,"m":[1.59,2.605],"k":[1.04,1.82],"e":"02874210000001789863034689421882001311118787653101100"},"l2":{"d":3.654,"m":[1.76,3.654],"k":[0.86,2.44],"e":"02789989765243204755202763000000000004510340543105343100454210103541012110"},"l3":{"d":3.893,"m":[1.32,2.79,3.893],"k":[1.55,3.53],"e":"036197036026778753336667777565424797852452198850000000000046111353124314545430"},"l4":{"d":3.093,"m":[1.46,3.093],"k":[0.96,2.23],"e":"00789988715651004445553134410045411460000230000467555443201110"},"l5":{"d":2.374,"m":[1.19,2.374],"k":[0.92],"e":"017983013962134211665643445410465201444411686542"},"l6":{"d":3.013,"m":[1.45,3.013],"k":[0.39,1.49,2.27],"e":"0149794160421687365333200000002688401651002200047866543210100"},"l7":{"d":1.571,"k":[0.9],"e":"02897211487302454256765203466310"},"l8":{"d":3.089,"m":[1.98,3.089],"k":[2.02],"e":"03518201486379576348961142432321000000001233446551771234575211"},"l9":{"d":3.167,"m":[1.48,3.167],"k":[2.46],"e":"0297896488776664226541111466443331255510463001210036544444333200"},"l10":{"d":3.248,"m":[1.09,3.248],"k":[1.13,2.89],"e":"02666765899652666300000000878877655511101660120555556877435433210"},"l11":{"d":4.849,"m":[1.29,3.23,4.849],"k":[1.33,4.52],"e":"0177877437984498500000000001798765403421146655455554320000000000014401348873000000000002304654321"},"l12":{"d":4.291,"m":[2.7,4.291],"k":[1.17,2.93],"e":"00199305712054115777665356511155554444530787400000000005320489402110035555212544422431"},"l13":{"d":6.932,"m":[1.45,4.31,5.12,6.932],"k":[2.52,4.66],"e":"0260298956359763134434420000003892127667612145666433557740455554521245654420000000000000224636244445653430000011555333431025962002321334430"},"l14":{"d":5.327,"m":[2.68,5.327],"k":[1.36],"e":"02683118766542000055139402068994038961266565554215552332002662001565554135544343100000012787326531133333210"},"l15":{"d":2.693,"m":[1.61,2.693],"k":[0.07,2.11],"e":"013788314861004520112998887774121135520542411244421110"},"l16":{"d":2.373,"m":[0.95,2.373],"k":[1.44],"e":"027428995277655311000243451730345410035244244330"},"l17":{"d":7.826,"m":[1.96,4.97,6.81,7.826],"k":[3.32,7.02],"e":"0169887886999501781138533368886055545420356530001157775565200000001611677786251577655555577464431000134443000002677300000000000431038974553037535555301233310"}};
