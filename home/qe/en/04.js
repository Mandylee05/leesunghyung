/* Episode 4 in English for a Short. Made from ep/04.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, tag } = A;
const lines = {
  l1: { w: 'n', t: "Mr. Kim wanted|to sell *heavier*/fish-shaped pastries,|so he mixed/*a new batter*.", say: "Mister Kim wanted to sell ^heavier fish-shaped pastries, so he mixed ^a new batter." },
  l2: { w: 'n', t: "With the new batter,/he made one pastry,|and it was *heavier*/than before.", say: "With ^the new batter, he ^made one pastry, and it was ^heavier than before." },
  l3: { w: 'n', t: "He was happy,|but one thing/bothered him.", say: "He was happy, but ^one thing bothered him." },
  l4: { w: 'n', t: "Was it really/*the new batter*,|or was it/*just chance*?", say: "Was it really ^the new batter, or was it ^just chance?" },
  l5: { w: 'n', t: "It was hard to tell,|because even/the same batter gives|*slightly different*/weights.", say: "It was hard to tell, because even ^the same batter gives ^slightly different weights." },
  l6: { w: 'n', t: "The amount he pours/and the heat are|a little different/every time.", say: "^The amount he pours and ^the heat are a little different ^every time." },
  l7: { w: 'n', t: "So even with/*the old batter*,|chance can sometimes/make a heavy pastry.", say: "So even with ^the old batter, ^chance can sometimes make ^a heavy pastry." },
  l8: { w: 'n', t: "With only *one pastry*,|it could be/the batter or chance.|He *couldn’t tell*.", say: "With only ^one pastry, it could be ^the batter or ^chance. He ^couldn't tell." },
  l9: { w: 'n', t: "So he made 3/with the old batter|and 3 with/the new one,|and weighed them.", say: "So he made three with ^the old batter and three with the new one, and ^weighed them." },
  l10: { w: 'n', t: "With the same batter,|the weights differed/by about *1 g*.", say: "With ^the same batter, the weights differed by about ^one gram." },
  l11: { w: 'n', t: "The batter/was the same,|so that difference/was *just chance*.", say: "The batter was the same, so that difference was ^just chance." },
  l12: { w: 'n', t: "But *the average*/with the new batter|was *4 g* higher than/with the old one.", say: "But ^the average with the new batter was ^four grams higher than with the old one." },
  l13: { w: 'n', t: "*4 g* is much bigger/than *1 g*.|That’s very unlikely/to be just chance.", say: "^Four grams is much bigger than ^one gram. That's very ^unlikely to be just chance." },
  l14: { w: 'n', t: "So it really was/*the new batter*,|and he could/trust the result.", say: "So it really was ^the new batter, and he could ^trust the result." },
  l15: { w: 'n', t: "With no more doubts,|he switched/to the new batter.", say: "^With no more doubts, he switched to ^the new batter." },
  l16: { w: 'n', t: "*The batter* made/one difference.|*Chance* made another.|He compared the two.", say: "^The batter made one difference. ^Chance made another. He ^compared the two." },
  l17: { w: 'n', t: "This is/the idea behind|analysis of variance,/or *ANOVA*.", say: "This is the idea behind analysis of variance, or ^Anova." },
};
// ---------- 이 편 내내 같은 약속: 원래 반죽은 노란 것(0), 새 반죽은 쑥빛(1), 우연은 연보라, 반죽을 바꿔서 생긴 차이는 붉은 것 ----------
const RED = '#c9553d', CREAM = '#fffaf0', LUCK = '#c3b7d0', LUCKD = '#8f7fa3';
const KIND = [{ bowl: '#e2a94e', bat: '#fbecc0', tag: '#ffdc8c', deep: '#b5761f', name: "Old", f: ['#fbd488', '#eeab52', '#cf8439'], sc: '#a8642c', fin: '#dd9340' }, { bowl: '#8fae78', bat: '#cbdca6', tag: '#cfe2b4', deep: '#5c7d4c', name: "New", f: ['#e1eab4', '#b4c981', '#7f9c5b'], sc: '#5f7a41', fin: '#a0b86d' }];
// 붕어빵. 꼬리 끝 가운데가 (x, y), 키 122. kind 0 원래 반죽, 1 새 반죽. raw 0~1 덜 익어 허연 정도
const FBODY = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z', FTAIL = 'M0 -24C-10 -16 -27 -14 -36 1C-22 8 -8 4 0 -4C8 4 22 8 36 1C27 -14 10 -16 0 -24Z';
function fishy(c, o) {
  const K = KIND[o.kind || 0], w = o.raw || 0, e = o.face || 'smile', lk = o.look || [0, 0], t = o.t || 0, lw = o.lw || 1, col = i => mix(K.f[i], ['#fffaea', '#f7ecca', '#ead9ad'][i], w * .8), sc = mix(K.sc, '#d2b987', w * .8);
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op); if (o.sq) c.scale(1 + o.sq, 1 - o.sq);
    if (o.shadow !== 0) alpha(c, .16, () => circ(c, 0, 2, [32, 6], INK, null));
    const g = c.createLinearGradient(0, -122, 0, 0); g.addColorStop(0, col(0)); g.addColorStop(.5, col(1)); g.addColorStop(1, col(2));
    path(c, FTAIL, g, INK, 5 * lw); path(c, 'M-20 -4L-10 -11M20 -4L10 -11', null, sc, 3 * lw);
    const wig = Math.sin(t * 3 + (o.seed || 0)) * .12, up = o.arms || 0;
    if (!o.slim) for (const k of [-1, 1]) at(c, k * 29, -58, 1, k * (-.5 + wig - up * 1.5), () => path(c, k < 0 ? 'M2 -7C-14 -12 -22 -4 -20 4C-14 10 -4 8 2 5Z' : 'M-2 -7C14 -12 22 -4 20 4C14 10 4 8 -2 5Z', mix(K.fin, '#efe0b6', w * .8), INK, 4.5 * lw));
    path(c, FBODY, g, INK, 5.5 * lw); alpha(c, .6, () => path(c, 'M-20 -92C-18 -106 -10 -112 0 -113', null, '#fff8dc', 6));
    for (const [x, y] of [[-11, -52], [11, -52], [0, -36]]) at(c, x, y, 1, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, sc, 3.8 * lw));
    const X = lk[0] * 4, ey = -92 + lk[1] * 3, bl = e !== 'happy' && (t + (o.seed || 0) * .7 + .9) % 3.3 < .12;
    for (const k of [-1, 1]) circ(c, k * 19 + X * .5, -80, [5.5, 4], '#ef8f63', null);
    for (const k of [-1, 1]) { const x = k * 11 + X;
      if (e === 'happy') path(c, k < 0 ? 'M-17 -90Q-11 -99 -5 -90' : 'M5 -90Q11 -99 17 -90', null, INK, 4.4 * lw);
      else if (bl) line(c, [[x - 6, ey], [x + 6, ey]], INK, 4.2 * lw); else { circ(c, x, ey, 4.8, INK, null); circ(c, x - 1.5, ey - 1.8, 1.5, '#fff', null); } }
    at(c, X, 0, 1, 0, () => { if (e === 'happy') path(c, 'M-7 -80Q0 -68 7 -80Z', '#8f3f30', INK, 3.6 * lw); else path(c, e === 'flat' ? 'M-6 -76L6 -76' : 'M-6 -80Q0 -74 6 -80', null, INK, 3.8 * lw); });
  });
}
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .9, 1.4));
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const wide = (s, fs) => 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * fs;
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) <= 0) return; c.save(); c.font = '900 ' + (o.fs || 34) + 'px "Gothic A1",sans-serif'; const w = c.measureText(s).width + 30; c.restore(); tag(c, x, y, s, { fs: 34, w, ...o }); };   // 글자 폭에 맞는 이름표
// 불꽃. 바닥 가운데가 (x, y), 높이 90
const flame = (c, x, y, s, o = {}) => at(c, x, y, s, 0, () => { const w = Math.sin((o.t || 0) * 9 + (o.seed || 0)) * (o.fl ?? .05); c.scale(1 - w, 1 + w);
  path(c, 'M0 0C-32 0 -38 -28 -26 -48C-22 -38 -16 -36 -12 -40C-16 -62 -4 -76 6 -90C6 -72 18 -62 23 -50C27 -54 27 -60 26 -66C44 -42 38 0 0 0Z', '#e8743b', INK, o.lw || 5); path(c, 'M1 -5C-19 -5 -21 -24 -11 -35C-8 -28 -4 -30 -1 -43C5 -32 19 -30 18 -17C17 -9 10 -5 1 -5Z', '#ffd260', null, 0); });
// 굽는 틀. 바닥 가운데가 (x, y), 판 윗면은 y - 97 * s
function grill(c, x, y, s, t) {
  at(c, x, y, s, 0, () => {
    alpha(c, .16, () => circ(c, 0, 3, [118, 9], INK, null)); glow(c, 0, -40, 130, '#ff9d4a', .5);
    for (const q of [-1, 1]) { line(c, [[q * 92, -84], [q * 100, 0]], INK, 15); line(c, [[q * 92, -84], [q * 100, 0]], '#7b6d60', 6.5); }
    rect(c, -80, -10, 160, 12, 5, '#6d5a4b', INK, 5); for (const k of [-1, 1]) flame(c, k * 36, -9, .5, { t, seed: k * 2, lw: 9 }); flame(c, 0, -9, .62, { t, lw: 8 });
    rect(c, 100, -92, 54, 13, 6, C.woodD, INK, 5); rect(c, -108, -97, 216, 21, 7, '#5d5046', INK, 5.5);
  });
}
// 반죽 그릇. 바닥 가운데가 (x, y), 폭 164, 높이 100
function bowl(c, x, y, s, kind, o = {}) {
  const K = KIND[kind];
  at(c, x, y, s, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op); if (o.shadow !== 0) alpha(c, .15, () => circ(c, 0, 2, [62, 8], INK, null));
    circ(c, 0, -82, [80, 19], mix(K.bowl, '#ffffff', .35), INK, 5.5); circ(c, 0, -80, [68, 13.5], K.bat, null); path(c, 'M-34 -82C-24 -90 -6 -90 2 -83C10 -77 26 -77 34 -83', null, mix(K.bat, K.deep, .28), 4);
    path(c, 'M-80 -82C-78 -60 78 -60 80 -82C80 -40 62 -10 42 0L-42 0C-62 -10 -80 -40 -80 -82Z', K.bowl, INK, 5.5); path(c, 'M-66 -50C-62 -34 -56 -22 -46 -13', null, '#ffffff77', 6);
    if (o.name !== 0) { rect(c, -70, -53, 140, 42, 9, CREAM, INK, 4.5); text(c, K.name, 0, -28.7, { s: 38, w: 900 }); }
  });
}
// "Chance" 구름. 가운데가 (x, y), 폭 약 190
const PUFFS = [[-58, 10, 32], [-30, -20, 36], [14, -26, 40], [54, -4, 36], [30, 18, 34], [-14, 20, 36]];
const FOG = '#dbe3d6', fog = (col, k) => k > 0 ? mix(col, FOG, k) : col;                          // 흐려진 것은 바탕빛 쪽으로 섞는다
const cloud = (c, x, y, s = 1, o = {}) => { if (s > 0) at(c, x, y, s, 0, () => { const f = o.fade || 0; for (const [q, r, z] of PUFFS) circ(c, q, r, z + 5, fog(INK, f), null); for (const [q, r, z] of PUFFS) circ(c, q, r, z, fog(LUCK, f), null); if (o.name !== 0) text(c, "Chance", 0, 2, { s: 40, w: 900, c: fog(INK, f) }); }); };
// 화살표. k 만큼 자란다
function arrow(c, x0, y0, x1, y1, k, col, w = 15, ink = INK, hd = 1.9) {
  if (k <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), X = lerp(x0, x1, k), Y = lerp(y0, y1, k), h = Math.min(w * hd, Math.hypot(X - x0, Y - y0) / 1.3);
  const sh = (cl, e) => { line(c, [[x0, y0], [X - Math.cos(a) * h, Y - Math.sin(a) * h]], cl, w + e * 2); c.beginPath(); c.moveTo(X, Y); c.lineTo(X - Math.cos(a - .62) * h * 1.5, Y - Math.sin(a - .62) * h * 1.5); c.lineTo(X - Math.cos(a + .62) * h * 1.5, Y - Math.sin(a + .62) * h * 1.5); c.closePath(); paint(c, cl, cl, e * 2 + 3); };
  sh(ink, 4); sh(col, 0);
}
const gap = (c, g0, g1, y, k, col, X = GX, ink, w = 10.5, hd) => { const d = Math.sign(g1 - g0); arrow(c, X(g0) + d * (w / 2 + 3), y, X(g1) - d * 6, y, k, col, w, ink, hd); };   // 무게 줄에서 g0 부터 g1 까지의 차이
const dash = (c, x, y0, y1, col, w = 5) => { c.save(); c.setLineDash([3, 11]); line(c, [[x, y0], [x, y1]], col, w); c.restore(); };
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Was it really", 84, 54, CREAM, 15); F("the new batter?", 150, 60, C.goldL, 16); };
const shots = [], add = s => shots.push(s), Z = v => Math.max(0, v), CY = 662;

// ---------- 첫 장면: 더 묵직한 붕어빵을 만들고 싶어서 새 반죽을 준비했다 ----------
// 글자 없는 작은 저울. a 는 바늘이 기운 정도
const mini = (c, x, y, s, a) => at(c, x, y, s, 0, () => { path(c, 'M-44 0C-44 -40 -34 -60 -22 -66L22 -66C34 -60 44 -40 44 0Z', C.sage, INK, 5); line(c, [[0, -78], [0, -66]], INK, 10); rect(c, -58, -86, 116, 11, 5, CREAM, INK, 5); circ(c, 0, -32, 25, CREAM, INK, 4.5); for (const q of [-1.1, -.55, 0, .55, 1.1]) line(c, [[Math.sin(q) * 17, -32 - Math.cos(q) * 17], [Math.sin(q) * 21, -32 - Math.cos(q) * 21]], INK, 3); line(c, [[0, -32], [Math.sin(a) * 18, -32 - Math.cos(a) * 18]], RED, 5); circ(c, 0, -32, 3.5, INK, null); });
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1, sfx: s => [['pop', s.m('l1', 0) - .1, .7], ['whoosh', s.m('l1', 1) - .2, .4], ['pop', s.m('l1', 1) + .2, .4]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), b = u.m('l1', 1), p = pop(t, a - .1), k = clamp((t - b + .2) / .5), on = t > b + .2;
  A.wall(c); who(c, 'boss', { x: 270, y: 822, s: 1.72, t, mood: t < a ? 'think' : 'happy', look: t < a ? [.2, -.6] : t < b - .1 ? [0, -.8] : [.9, .5], handL: [-52, -70], handR: [52, -70] }); A.counter(c, CY);
  if (p > 0) { for (const [d, r] of [[31, 5], [15, 8]]) circ(c, 270 + d * .5, 408 + d, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 304, p, 0, () => { circ(c, 0, 0, [128, 104], CREAM, INK, 6); const h = 1.1 * spring(Z(t - a - .25), 1.6, 4), dn = clamp((t - a) / .28); mini(c, 0, 86, .98, h); fishy(c, { x: 0, y: lerp(-26, 2, inn(dn)), s: .74, t, face: 'happy', shadow: 0, arms: .5, sq: A.squash(t - a - .28, .14), lw: 1.15 }); }); }
  bowl(c, 100, CY + 22, .98, 0); if (k > 0) { bowl(c, lerp(650, 440, out(k)), CY + 22, .98, 1); if (on) stars(c, 446, 548, t, b + .15, 50, 24); } lab(c, 428, 236, "Heavier", { s: pop(t, a + .45), fs: 32, c: C.goldL }); title(c); } });

// ---------- 저울 앞: 왼쪽에 반죽 그릇, 오른쪽에 저울. 세 장면이 같은 자리와 크기를 쓴다 ----------
const SX = 344, SS = 1.75, TOP = CY - 196 * SS, DY = CY - 76 * SS, FS = 1.2;
const needle = (c, g, r0, r1, col, w) => { const a = A.DIAL(g); line(c, [[SX + Math.cos(a) * r0 * SS, DY + Math.sin(a) * r0 * SS], [SX + Math.cos(a) * r1 * SS, DY + Math.sin(a) * r1 * SS]], col, w); };
const before = (c, k) => { if (k <= 0) return; at(c, SX, DY - 60 * SS, k, 0, () => path(c, 'M-15 -24L15 -24L0 3Z', C.gold, INK, 5)); lab(c, SX, CY - 163 * SS, "Earlier one", { s: k, fs: 32, c: KIND[0].tag }); };   // 전에 구운 것의 자리(100 g)
const LUCKT = '#6f5f86';
const band = (c, g0, g1, k, col) => { if (k <= 0 || g0 === g1) return; alpha(c, k, () => { c.beginPath(); c.arc(SX, DY, 43 * SS, A.DIAL(g0), A.DIAL(g1)); c.lineCap = 'butt'; c.strokeStyle = col; c.lineWidth = 28 * SS; c.stroke(); for (let g = Math.ceil(g0); g <= g1; g++) needle(c, g, g % 5 ? 50 : 44, 57, INK, g % 5 ? 3.9 : 7); }); };
const more = (c, g, k, col) => band(c, 100, lerp(100, g, k), Math.min(1, k * 3), col);   // 전보다 더 간 만큼
const pin = (c, g, k) => { if (k > 0) needle(c, g, 57 - 24 * k, 57, LUCKT, 5.5); };   // 바늘이 섰던 눈금을 짙은 보라로 남긴다
function weigh(c, t, o) {   // fish: [{kind, from, to, g}] 뛰어올라 재고 내려간다
  A.wall(c); A.counter(c, CY); let g = 80, on = null;
  for (const f of o.fish) if (t >= f.from + .4) { g = lerp(g, f.g, ease(clamp((t - f.from - .4) / .55))); on = f; if (t > f.to) g = lerp(f.g, 80, ease(clamp((t - f.to) / .35))); }
  A.scale(c, { x: SX, y: CY + 4, s: SS, g: on ? g : 80, press: on && t < on.to ? 5 : 0, c: '#8b9b8e' }); if (o.dial) { o.dial(); needle(c, g, -12, 47, C.red, 9.6); circ(c, SX, DY, 12, INK, null); }
  for (const [i, f] of o.fish.entries()) { const k = clamp((t - f.from) / .4), q = clamp((t - f.to) / .4); if (k <= 0 || q >= 1) continue;
    fishy(c, { kind: f.kind, x: q > 0 ? SX + q * 250 : lerp(104, SX, k), y: q > 0 ? TOP - Math.sin(q * 1.9) * 40 + q * q * 160 : lerp(CY - 40, TOP, k) - Math.sin(k * Math.PI) * 90 * (1 - k * .3), s: FS * lerp(.5, 1, Math.min(1, k * 1.6)), t, rot: q * .5, face: k >= 1 ? f.face || 'smile' : 'happy', sq: A.squash(t - f.from - .4, .13), shadow: 0, seed: i, arms: k < 1 ? .8 : f.arms?.(t) || 0 }); }
  o.over?.();
}
const tell = (c, s, k, o) => lab(c, o.x || SX, 730, s, { s: k, fs: 36, ...o });
add({ id: 'first', lines: ['l2'], tr: 'push', pre: 1.9, post: 1.3, sfx: s => { const n = s.m('l2', 0), b = s.m('l2', 1), h = s.m('l2', 2); return [['pop', .95, .5], ['whoosh', n - .2, .4], ['boing', b - .1, .4], ['ding', h, .7]]; }, draw(c, u) {
  const t = u.t, n = u.m('l2', 0), b = u.m('l2', 1) - .1, h = u.m('l2', 2), sw = clamp((t - n + .25) / .45);
  weigh(c, t, { fish: [{ kind: 0, from: -1.2, to: n - .3, g: 100 }, { kind: 1, from: b, to: 99, g: 103, face: t > h ? 'happy' : 'smile', arms: () => .7 * seg(t, h, h + .2) }],
    dial: () => { before(c, pop(t, .95)); more(c, 103, seg(t, h - .1, h + .3), KIND[1].bowl); },
    over: () => { if (sw < 1) bowl(c, 104 - ease(sw) * 230, CY + 22, .98, 0); if (sw > 0) bowl(c, 104, lerp(150, CY + 22, inn(sw)), .98, 1, { shadow: 0 }); tell(c, "Heavier than before", pop(t, h), { x: 322, c: KIND[1].tag }); if (t > h) stars(c, SX, TOP - 74, t, h, 76, 48); } }); } });

// ---------- 사장님의 생각 풍선 두 개: 새 반죽 덕분일까, 우연일까. l14 에서도 같은 그림을 쓴다 ----------
function wonder(c, t, o) {
  const y = o.y || 236, d0 = o.dots || 0; A.plain(c, '#cfdccb', '#8fa693');
  const puff = (x, k, fill, ink, f) => { for (const [q, r] of o.near ? [[.3, 12]] : [[.3, 12], [.75, 8]]) circ(c, lerp(x, 270, .2 + q * .32), y + 112 + q * 58, r * Math.min(1, k), fill, ink, 5); at(c, x, y, k, 0, () => { rect(c, -118, -100, 236, 200, 74, fill, ink, 6); f(); }); };
  if (d0 > 0 && !(o.a > 0)) puff(270, d0, CREAM, INK, () => { for (const q of [-1, 0, 1]) circ(c, q * 46, 0, 13 + 4 * Math.sin(t * 4 - q), C.woodD, INK, 4.5); });   // 마음에 걸리는 것이 아직 무엇인지 모른다
  const lit = o.lit || 0, f = (o.fade || 0) * .55, L = mix(CREAM, C.goldL, lit); if (lit) glow(c, 142, y, 190, '#fff0b0', lit);
  if (o.a > 0) puff(lerp(270, 142, o.a), 1, L, INK, () => alpha(c, o.a * 1.5 - .5, () => bowl(c, 0, 52, 1.16, 1, { shadow: 0 }))); if (o.b > 0) puff(398, o.b, fog(CREAM, f), fog(INK, f), () => cloud(c, 0, 2, 1.02, { fade: f }));
  if (o.q > 0) A.mark(c, 270, y + 142, 1.25 * o.q, 0, '?');
  c.save(); c.translate(0, o.dy || 0); who(c, 'boss', { x: 270, y: 990, s: 2.6, t, handL: [-46, -76], handR: [66, -124], ...o.boss }); rect(c, -20, 728, 580, 254, 0, C.wood, INK, 6); line(c, [[-20, 752], [560, 752]], C.woodL, 40); line(c, [[-20, 774], [560, 774]], INK, 6); c.restore();
}
const held = (t, face) => c => fishy(c, { kind: 1, x: 6, y: 16, s: .5, t, face, shadow: 0, rot: .12, lw: 1.1 });
add({ id: 'wonder', lines: ['l3', 'l4'], tr: 'push', pre: .5, gap: .5, post: 1.3, sfx: s => [['boing', s.m('l3', 0) + .2, .4], ['pop', s.m('l4', 0) - .1, .6], ['pop', s.m('l4', 1) - .1, .6]], draw(c, u) {
  const t = u.t, h = u.m('l3', 0) - .1, a = u.m('l4', 0) - .25, b = u.m('l4', 1) - .1, e = u.b('l4') - .1;
  wonder(c, t, { dots: pop(t, h + .3), a: seg(t, a, a + .4), b: pop(t, b), q: pop(t, e), boss: { mood: t < h ? 'happy' : 'think', tilt: .1 * seg(t, h, h + .6), look: t < h ? [.6, .4] : t < a ? [.8, .3] : t < b ? [-.8, -.8] : t < e ? [.8, -.8] : [0, -.9], itemR: held(t, t < h ? 'happy' : 'smile') } }); } });

// ---------- 까닭: 같은 반죽으로 구워도 조금씩 다르다 ----------
const same = (c, k, s = "Same batter") => lab(c, 122, 730, s, { s: k, fs: 30, c: KIND[0].tag });
add({ id: 'vary', lines: ['l5'], tr: 'push', pre: .5, post: 1.2, sfx: s => { const F = vary(s); return [...F.map(f => ['pop', f + .4, .5]), ['ding', s.m('l5', 1), .5]]; }, draw(c, u) {
  const t = u.t, F = vary(u), G = [100, 99, 101], d = u.m('l5', 1);
  weigh(c, t, { fish: G.map((g, i) => ({ kind: 0, from: F[i], to: i < 2 ? F[i + 1] - .15 : 99, g })), dial: () => { G.forEach((g, i) => pin(c, g, seg(t, F[i] + .95, F[i] + 1.2))); },
    over: () => { bowl(c, 104, CY + 22, .98, 0); same(c, pop(t, u.m('l5', 0))); tell(c, "Slightly different", pop(t, d + .1), { x: 382, fs: 30, c: LUCK }); } }); } });
const vary = s => { const a = s.a('l5') + .1, z = s.b('l5') - 1.1; return [a, lerp(a, z, .5), z]; };
// 붓는 양과 불의 세기: 점선에 대어 보면 조금씩 다르다
const cup = (c, x, y, k, h) => { if (h > 0) { c.save(); c.beginPath(); c.roundRect(x - 36, y - 116, 72, 116, 10); c.clip(); c.fillStyle = KIND[0].bat; c.fillRect(x - 40, y - h * k, 80, 130); line(c, [[x - 40, y - h * k], [x + 40, y - h * k]], KIND[0].deep, 5); c.restore(); } at(c, x, y, 1, 0, () => { path(c, 'M-37 -118L-34 -8C-33 0 33 0 34 -8L37 -118', null, INK, 6); path(c, 'M-24 -100L-22 -40', null, '#ffffffaa', 5); }); };
const AMT = [70, 58, 82], FL = [1.12, 1.21, 1.03], COL = [226, 338, 450];
add({ id: 'cause', lines: ['l6'], tr: 'push', pre: .5, post: 1.2, sfx: s => { const a = s.m('l6', 0), b = s.m('l6', 1), e = s.m('l6', 2); return [['slide', a, .4], ['fizz', b, .5], ...[0, 1, 2].map(i => ['tick', e + i * .5, .6])]; }, draw(c, u) {
  const t = u.t, a = u.m('l6', 0) - .15, b = u.m('l6', 1) - .1, e = u.m('l6', 2), cur = t > e && t < e + 1.5 ? Math.floor((t - e) / .5) : -1;
  A.wall(c); lab(c, 372, 158, "Same batter", { fs: 36, c: KIND[0].tag }); bowl(c, 140, 208, 1.06, 0);
  for (const [y, h, s] of [[226, 268, "Amount poured"], [508, 268, "Heat"]]) { rect(c, 20, y, 500, h, 18, CREAM, INK, 6); if (cur >= 0) rect(c, COL[cur] - 53, y + 6, 106, h - 12, 12, '#ffeeb8', null); at(c, 102, y + h / 2 + 12, 1, 0, () => { const w = s.split(' '); w.forEach((q, j) => text(c, q, 0, w.length > 1 ? j * 42 - 19 : 2, { s: w.length > 1 ? 35 : 40, w: 900 })); }); }
  COL.forEach((x, i) => { for (const q of [254, 536]) text(c, ['1st', '2nd', '3rd'][i], x, q, { s: 31, w: 900 });
    const p = seg(t, a + i * .36, a + i * .36 + .4, clamp), q = pop(t, b + i * .2), Y = 474; if (p > 0 && p < 1) line(c, [[x, 290], [x, Y - AMT[i] * p]], KIND[0].deep, 15), line(c, [[x, 290], [x, Y - AMT[i] * p]], KIND[0].bat, 9); cup(c, x, Y, p, AMT[i]); if (q > 0) flame(c, x, 752, FL[i] * q * 1.25, { t, seed: i * 2, fl: .012 }); });
  const L = (y, k) => { if (k > 0) { c.save(); c.setLineDash([3, 11]); line(c, [[178, y], [lerp(178, 502, k), y]], RED, 5); c.restore(); } }; L(474 - AMT[0], seg(t, a + 1.1, a + 1.5)); L(752 - 90 * FL[0] * 1.25, seg(t, b + .75, b + 1.15)); } });
add({ id: 'luck', lines: ['l7'], tr: 'push', pre: .5, post: 1.4, sfx: s => [['boing', Math.min(s.m('l7', 1) - .75, s.m('l7', 0) + .5), .4], ['pop', s.m('l7', 1), .6], ['ding', s.m('l7', 2) + .1, .7]], draw(c, u) {
  const t = u.t, a = u.m('l7', 0), b = u.m('l7', 1), h = u.m('l7', 2) + .1;
  weigh(c, t, { fish: [{ kind: 0, from: Math.min(b - .75, a + .5), to: 99, g: 101, face: t > h ? 'happy' : 'smile', arms: () => .7 * seg(t, h, h + .2) }], dial: () => { before(c, 1); more(c, 101, seg(t, h - .1, h + .2), LUCK); },
    over: () => { bowl(c, 104, CY + 22, .98 * bump(t, a, .07), 0); same(c, pop(t, a), 'Old batter'); tell(c, "A bit heavier", pop(t, h), { x: 380, fs: 34, c: LUCK }); cloud(c, 128, 210, pop(t, b)); if (t > h) stars(c, SX, TOP - 74, t, h, 76, 48); } }); } });

// ---------- 무게 줄: 98~106 g, 1 g 이 55. l8, l10~l13, l16 이 같은 줄을 쓴다 ----------
const GX = g => 50 + (g - 98) * 55, AF = .74;
function axis(c, y, o = {}) { line(c, [[30, y], [510, y]], INK, 7); if (o.tick !== 0) for (let g = 98; g <= 106; g++) { line(c, [[GX(g), y], [GX(g), y + 11]], INK, 4.5); if (o.num !== 0) text(c, String(g), GX(g), y + 30, { s: 26, w: 800 }); } }
const cream = c => A.plain(c, '#fbf6e8', '#ecdfc2');
add({ id: 'one', lines: ['l8'], tr: 'push', pre: .5, post: 1.4, sfx: s => [['pop', s.m('l8', 0), .5], ['pop', s.m('l8', 1), .5], ['pop', s.m('l8', 2), .5], ['boing', s.m('l8', 3), .5]], draw(c, u) {
  const t = u.t, one = u.m('l8', 0), a = u.m('l8', 1), b = u.m('l8', 2), n = u.m('l8', 3), y = 640; cream(c); axis(c, y, { tick: 0 }); line(c, [[494, y - 13], [511, y], [494, y + 13]], INK, 7); text(c, "Weight", 462, y + 40, { s: 34, w: 900 });
  for (const [i, x, m] of [[0, 136, a], [1, 404, b]]) { const k = pop(t, m - .1); if (k > 0) { c.save(); c.setLineDash([3, 12]); alpha(c, .75, () => line(c, [[x, 372], [lerp(x, 270, .62), 470]], INK, 5)); c.restore(); }
    at(c, x, 246, k, 0, () => { rect(c, -116, -126, 232, 252, 22, '#e6e0d2', INK, 6); if (i) cloud(c, 0, -28, 1, { name: 0 }); else bowl(c, 0, 22, 1.14, 1, { shadow: 0, name: 0 }); text(c, i ? "Chance?" : "Batter?", 0, 84, { s: 46, w: 900 }); }); }
  fishy(c, { kind: 1, x: 270, y: y - 4, s: 1.2, t, look: [t < a ? 0 : t < b ? -.9 : t < n ? .9 : 0, -.4], face: t > n ? 'flat' : 'smile' }); lab(c, 270, y + 50, "Only one", { s: pop(t, one), fs: 38, c: KIND[1].tag }); if (t > n) A.mark(c, 270, 440, 1.3 * pop(t, n), 0, '?'); } });

// ---------- 여섯 개를 섞은 차례로 굽고, 하나씩 무게를 잰다 ----------
const BAKE = [[0, 100], [1, 103], [1, 105], [0, 99], [1, 104], [0, 101]], ROW = [436, 612], SPOT = [246, 350, 454], BS = .84;
const nth = BAKE.map(([k], i) => BAKE.slice(0, i).filter(b => b[0] === k).length);
const GR = [96, 404, .8], SC = [326, 404, 1.15], SIDE = 486, beat = () => BAKE.map((_, i) => .5 + i * 1.55);   // 한 개가 자기 칸에 앉은 뒤에 다음 것이 저울로 뛴다
const quad = (a, b, d, k) => [0, 1].map(i => (1 - k) * (1 - k) * a[i] + 2 * k * (1 - k) * b[i] + k * k * d[i]);
add({ id: 'bake', lines: ['l9'], tr: 'push', pre: 1.4, post: 3.8, min: beat().at(-1) + 2.6, sfx: s => beat().flatMap((f, i) => [['sizzle', f, .25, .5], ['tick', f + .8, .6], ['pop', f + 1.98, .4]]), draw(c, u) {
  const t = u.t, F = beat(), GP = [GR[0], GR[1] - 97 * GR[2]], ST = [SC[0], SC[1] - 196 * SC[2]]; A.wall(c);
  let g = 80, w = -1; F.forEach((f, i) => { if (t > f + .7) { g = lerp(80, BAKE[i][1], ease(clamp((t - f - .7) / .25))); w = i; if (t > f + 1.5) g = lerp(BAKE[i][1], 80, ease(clamp((t - f - 1.5) / .3))); } });
  grill(c, GR[0], GR[1], GR[2], t); A.scale(c, { x: SC[0], y: SC[1], s: SC[2], g, press: w >= 0 && t < F[w] + 1.5 ? 4 : 0, c: '#8b9b8e' });
  ROW.forEach((y, k) => { rect(c, 18, y - 16, 504, 168, 18, CREAM, INK, 6); bowl(c, 104, y + 117, .94, k); });
  // 저울에서 내려온 것은 오른쪽 빈 곳을 돌아 자기 줄로 간다. 이름표는 발밑에 붙어 같이 움직인다
  BAKE.forEach(([k, m], i) => { const f = F[i], d = t - f; if (d < 0) return; const S = [SPOT[nth[i]], ROW[k] + 98], q1 = ease(clamp((d - .45) / .25)), z = ease(clamp((d - 1.5) / .5)), M = [SIDE, 330];
    const [x, y] = z > .4 ? quad(M, [SIDE, S[1]], S, (z - .4) / .6) : z > 0 ? quad(ST, [SIDE, ST[1] - 45], M, z / .4) : [lerp(GP[0], ST[0], q1), lerp(GP[1], ST[1], q1) - Math.sin(q1 * Math.PI) * 40];
    fishy(c, { kind: k, x, y, s: BS * Math.min(1, pop(t, f, .16)), t, raw: 1 - clamp((d - .1) / .3), face: z >= 1 ? 'happy' : 'smile', shadow: 0, seed: i, sq: A.squash(d - .7, .12) + A.squash(d - 2, .1) });
    if (d > .8) lab(c, x, y + 26, m + ' g', { s: pop(t, f + .8, .2), fs: 30, c: KIND[k].tag, w: 96 }); }); } });

// ---------- 한 줄에 세워 놓고 본다. l10~l13 을 한 그림으로 이어 간다 ----------
const AY = 494, DATA = [[0, 99], [0, 100], [0, 101], [1, 103], [1, 104], [1, 105]], MEAN = [100, 104];
add({ id: 'chart', lines: ['l10', 'l11', 'l12', 'l13'], tr: 'push', pre: 1.9, gap: .8, post: 1.7, sfx: s => { const a = s.m('l10', 1), b = s.m('l11', 0), d = s.m('l12', 0), e = s.m('l12', 1), f = s.m('l13', 1), g = s.m('l13', 2); return [...DATA.map((_, i) => ['pop', .55 + i * .2, .4]), ['tick', a, .7], ['tick', a + .55, .7], ...[0, .4].map(q => ['tick', Math.max(s.a('l11') + .8, b - 1.15) + .1 + q, .4]), ['pop', b, .6], ['pop', d, .6], ['rise', Z(e - .1), .35, .6], ['ding', e + .5, .6], ['pop', f, .6], ['ding', g, .7]]; }, draw(c, u) {
  const t = u.t, s0 = u.m('l10', 0), a = u.m('l10', 1), A1 = u.a('l11'), b = u.m('l11', 0), A2 = u.a('l12'), d = u.m('l12', 0), e = u.m('l12', 1), f4 = u.m('l13', 0), f = u.m('l13', 1), h = u.m('l13', 2);
  cream(c); const lk = seg(t, b - .1, b + .25) - seg(t, A2 - .3, A2 + .1), cmp = seg(t, A2 - .3, A2 + .1);
  MEAN.forEach((m, i) => { if (lk > 0) alpha(c, lk, () => { rect(c, GX(m) - 82, 300, 164, 246, 18, mix(LUCK, '#ffffff', .45), LUCKD, 4); line(c, [[GX(m), 548], [GX(m), 640]], LUCKD, 5); }); });
  MEAN.forEach((m, i) => { const k = seg(t, a - .75 + i * .15, a - .35 + i * .15); const y = lerp(286, AY - 6, k), hole = 1 - seg(t, a + i * .55 - .2, a + i * .55) + seg(t, f + .3, f + .5); if (k > 0) { dash(c, GX(m), 286, Math.min(y, 312), KIND[i].deep, 6); if (y > 312 && hole > 0) alpha(c, hole, () => dash(c, GX(m), 314, Math.min(y, 354), KIND[i].deep, 6)); if (y > 356) dash(c, GX(m), 356, y, KIND[i].deep, 6); } const z = seg(t, d, d + .4); if (z > 0) dash(c, GX(m), 552, lerp(552, t > f - .1 && i === 0 ? 754 : 690, z), KIND[i].deep, 6); });
  axis(c, AY); text(c, "Weight (g)", 270, AY + 79, { s: 30, w: 900 });
  DATA.forEach(([k, g], i) => { const p = clamp((t - .35 - i * .2) / .3); if (p > 0) fishy(c, { kind: k, x: GX(g), y: lerp(AY - 170, AY - 4, inn(p)), s: AF, t, op: p * 3, slim: 1, shadow: 0, seed: i, face: 'smile', lw: 1.1, sq: A.squash(t - .65 - i * .2, .12) }); });
  MEAN.forEach((m, i) => { bowl(c, GX(m), 214, 1.02 * bump(t, s0 + i * .3, .07) * bump(t, A1 + .1 + i * .3, .09), i, { shadow: 0 }); const w = t > d - .05, k = pop(t, a - .75 + i * .15); if (w) at(c, GX(m), 253, k * bump(t, d, .12), 0, () => { rect(c, -76, -28, 152, 81, 10, KIND[i].tag, INK, 4.5); text(c, "Average", 0, -6, { s: 30, w: 900 }); text(c, m + ' g', 0, 28, { s: 33, w: 900 }); }); else lab(c, GX(m), 260, "Average", { s: k, fs: 30, c: KIND[i].tag });
    const q = seg(t, a + i * .55, a + i * .55 + .3); const pale = v => mix(v, '#f8f1df', .5 * cmp); const gone = 1 - seg(t, f + .05, f + .45); if (q > 0 && gone > 0) alpha(c, gone, () => { for (const z of [-1, 1]) { gap(c, m, m + z, 371.5, q, pale(LUCK), GX, pale(INK)); at(c, GX(m + z * .6), 330, bump(t, Math.max(A1 + .8, b - 1.15) + i * .4, .12, .6), 0, () => text(c, '1 g', 0, 0, { s: 31, w: 900, c: pale(INK) })); } }); });
  if (lk > 0) alpha(c, t < A2 - .35 ? 1 : lk, () => lab(c, 270, 652, "Just chance", { s: pop(t, b), fs: 38, c: LUCK }));
  if (t > e) { lab(c, 270, 624, "4 g higher", { s: pop(t, e + .4), fs: 36, tc: RED }); gap(c, 100, 104, 687, seg(t, e, e + .6), RED, GX, INK, 14, 1.35); }
  if (t > f - .1) { gap(c, 100, 101, 750, seg(t, f - .1, f + .3), LUCK, GX, INK, 14, 1.35); lab(c, 375, 750, "Just chance: 1 g", { s: Math.min(1, pop(t, f + .25)), fs: 30, tc: LUCKT }); }
  if (t > h) { const z = A.pulse(t, h, .9); alpha(c, z, () => { rect(c, GX(100) - 12, 658, 246, 58, 18, null, C.gold, 7); }); } } });

// ---------- 이제 믿고 바꾼다 ----------
add({ id: 'sure', lines: ['l14'], tr: 'push', pre: .6, post: 1.1, sfx: s => [['ding', s.m('l14', 0), .7], ['tada', s.m('l14', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l14', 0), b = u.m('l14', 1), k = seg(t, a - .1, a + .4); wonder(c, t, { a: 1, b: 1, q: 1 - seg(t, a - .2, a), lit: k, fade: k, boss: { mood: t < a ? 'think' : 'happy', tilt: .1 * (1 - k), look: t < a ? [0, -.9] : [-.7, -.6], itemR: held(t, t < a ? 'smile' : 'happy') } }); if (t > b) stars(c, 146, 226, t, b, 104, 96); } });
// 손으로 원래 반죽을 선반에 올리고, 탁자 밑에서 새 반죽을 꺼내 놓는다
const BW = .86, SHELF = [300, 470];
add({ id: 'swap', lines: ['l15'], tr: 'push', pre: 1, post: 1.5, sfx: s => { const a = s.m('l15', 0) + .45, b = s.m('l15', 1); return [['whoosh', a - .85, .4], ['thud', a + .03, .35], ['whoosh', b - .7, .4], ['thud', b + .05, .4], ['sizzle', b + .75, .4, 1], ['ding', b + 1.3, .6]]; }, draw(c, u) {
  const t = u.t, a = u.m('l15', 0) + .45, b = u.m('l15', 1), k = ease(clamp((t - a + .85) / .85)), r = ease(clamp((t - a - .12) / .4)), n = ease(clamp((t - b + .7) / .5)), dn = inn(clamp((t - b + .15) / .2)), p = clamp((t - b - .6) / .35), done = t > b + 1.3, off = ease(clamp((t - b - .2) / .35)); A.wall(c);
  rect(c, SHELF[0] - 78, SHELF[1], 156, 17, 5, C.woodL, INK, 5.5); for (const q of [-1, 1]) at(c, SHELF[0] + q * 52, SHELF[1] + 17, 1, 0, () => path(c, q < 0 ? 'M-6 0L6 0L-6 26Z' : 'M-6 0L6 0L6 26Z', C.woodD, INK, 4));
  const O = [lerp(238, SHELF[0], k), lerp(CY + 24, SHELF[1], k) - Math.sin(k * Math.PI) * 26], N = [238, n < 1 ? lerp(CY + 140, CY - 22, n) : lerp(CY - 22, CY + 24, dn)], bx = 104 + 38 * k * (1 - r), by = 744, grip = q => [q[0] - 63 * BW, q[1] - 14], rest = [bx + 54 * 1.72, by - 84 * 1.72];
  const H = r <= 0 ? grip(O) : r < 1 ? [0, 1].map(i => lerp(grip(O)[i], grip(N)[i], r)) : [0, 1].map(i => lerp(grip(N)[i], rest[i], off));
  who(c, 'boss', { x: bx, y: by, s: 1.72, t, mood: dn >= 1 ? 'happy' : 'smile', look: t < a + .1 ? [.8, lerp(.4, -.6, k)] : [.8, .4], handL: [-46, -60], handR: [(H[0] - bx) / 1.72, (H[1] - by) / 1.72] });
  if (n > 0 && dn <= 0) bowl(c, ...N, BW, 1, { shadow: 0 }); A.counter(c, CY); grill(c, 440, CY + 8, .88, t);
  bowl(c, ...O, BW, 0, { shadow: 0 }); if (dn > 0) bowl(c, ...N, BW, 1, { shadow: 0 });
  if (p > 0) fishy(c, { kind: 1, x: lerp(238, 440, p), y: lerp(CY - 50, CY + 8 - 97 * .88, p) - Math.sin(p * Math.PI) * 12, s: 1.05 * lerp(.4, 1, p * p), t, raw: 1 - clamp((t - b - .95) / .4), face: done ? 'happy' : 'smile', arms: done ? .7 : 0, shadow: 0, sq: A.squash(t - b - .95, .13) }); if (done) stars(c, 440, 512, t, b + 1.3, 50, 56); } });

// ---------- 이름 붙이기 ----------
add({ id: 'name', lines: ['l16', 'l17'], tr: 'push', pre: 1.35, gap: .6, post: 3.8, sfx: s => { const a = s.m('l16', 0) + .5, b = s.m('l16', 1) + .5; return [['pop', .5, .4], ['whoosh', a - .95, .4], ['pop', a - .45, .5], ['whoosh', b - .75, .4], ['pop', b - .25, .5], ['pop', s.m('l16', 2), .6], ['tada', s.m('l17', 0), .9]]; }, draw(c, u) {
  const t = u.t, a = u.m('l16', 0) + .5, b = u.m('l16', 1) + .5, v = u.m('l16', 2), N = u.m('l17', 0), y = 172, Y0 = 241, Y1 = 340; cream(c);
  MEAN.forEach((m, i) => { const k = pop(t, .4 + i * .15); if (k > 0) at(c, GX(m), y + 30, k, 0, () => rect(c, -26, -16, 52, 32, 9, KIND[i].tag, null)); }); axis(c, y);
  DATA.forEach(([k, g], i) => fishy(c, { kind: k, x: GX(g), y: y - 4, s: AF, t, slim: 1, shadow: 0, seed: i, lw: 1.1, face: t > N ? 'happy' : 'smile' }));
  // 차이 화살표가 무게 줄 숫자 바로 밑에서 자라, 상자 안으로 짧게 내려온다
  const part = (x, w, m, g0, g1, col, tc, dx, name, num, grow, pic) => { const mv = seg(t, m - .95, m - .45), bk = seg(t, m - .75, m - .45), cx = x + w / 2;
    if (bk > 0) alpha(c, bk, () => { rect(c, x, 282, w, 320, 20, CREAM, INK, 6); pic(cx); text(c, num, cx, 380, { s: 36, w: 900, c: tc }); });
    gap(c, g0, g1, lerp(Y0, Y1, mv), seg(t, grow, grow + .5), col, g => GX(g) + dx * mv);
    alpha(c, seg(t, m - .1, m + .2), () => { text(c, name, cx, 529, { s: 37, w: 900, c: tc }); text(c, "made this", cx, 571, { s: 37, w: 900, c: tc }); }); };
  part(16, 266, a, 100, 104, RED, RED, -121, "The batter", '4 g', a - 1.35, x => { bowl(c, x - 62, 490, .68, 0, { name: 0 }); bowl(c, x + 62, 490, .68, 1, { name: 0 }); });
  part(296, 228, b, 104, 105, LUCK, LUCKT, 2.5, "Chance", '1 g', b - 1.35, x => { for (const q of [-1, 1]) fishy(c, { kind: 1, x: x + q * 27.5, y: 498, s: AF, t, slim: 1, seed: q + 2, shadow: 0, lw: 1.1 }); });
  const k = pop(t, v); if (k > 0) at(c, 289, 282, k, 0, () => { rect(c, -46, -27, 92, 54, 27, C.goldL, INK, 5.5); text(c, "vs", 0, 2, { s: 37, w: 900 }); });
  if (t > N) at(c, 270, 677, pop(t, N, .35), 0, () => text(c, "ANOVA", 0, 0, { s: 94, w: 900, c: C.goldL, line: INK, lw: 22 })); alpha(c, seg(t, N + .5, N + .8), () => text(c, "Comparing two differences", 270, 757, { s: 35, w: 900 })); } });

(window.QS ??= {})['E04'] = { name: "Was it really the new batter?", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E04, window.QS_TIME.E04), s = pl.shots.find(x => x.id === 'wonder'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 4', 540, 220); fit("Was it really", 366, 124, '#33291f'); fit("the new batter?", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -122); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.3); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Analysis of variance", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'wonder'], ['night', 'wonder', 'vary', { gain: .5 }], ['think', 'vary', 'bake'], ['warm', 'bake', 'name'], ['outro', 'name', 'end']],
  poster: c => { wonder(c, 1, { near: 1, y: 300, dy: 32, a: 1, b: 1, q: 0, boss: { mood: 'think', tilt: .1, look: [0, -.9], itemR: held(1, 'smile') } }); title(c); } };
})();

(window.QS_TIME??={})["E04"]={"l1":{"d":5.016,"m":[0.9,3.65,5.016],"k":[1.47,4.34],"e":"03951830387665555511222235554333644598610036421146511003541113332110000000001998677612034674467642100"},"l2":{"d":3.889,"m":[2.46,3.889],"k":[0.28,1.27,2.91],"e":"018808799657533320000005767943356661566211333200004553331027555433343310344320"},"l3":{"d":2.767,"m":[1.2,2.767],"k":[1.46],"e":"00599366623764200000000006700345687088787288746445444300"},"l4":{"d":3.567,"m":[1.91,3.567],"k":[0.87,2.54],"e":"017937930023695655777734333565200000000476427836201465210000010222110110"},"l5":{"d":5.402,"m":[1.17,4.01,5.402],"k":[2.6,4.05],"e":"0396746895641266554410004406777764211000000000675998532666754564433200036542211111146511443243034213433101100"},"l6":{"d":3.738,"m":[2.13,3.738],"k":[0.07,1.55,3.04],"e":"027988899427411266666422105556651367410577775457676336204541342441135543320"},"l7":{"d":4.14,"m":[1.7,4.14],"k":[0.69,1.74,3.18],"e":"00277985888937776533444333000000001189852168731456245556446641543366342135521023310"},"l8":{"d":4.451,"m":[1.54,3.62,4.451],"k":[0.49,1.97,2.73,3.82],"e":"015698897677733563103443100000015153365431444465114541113343211000000000005039486113565210"},"l9":{"d":4.033,"m":[1.94,3.4,4.033],"k":[1.3,3.64],"e":"001544335665841037998854257765255434431343101565463355565555443100002553794232110"},"l10":{"d":3.407,"m":[1.35,3.407],"k":[0.26,2.7],"e":"019743278994654332000000000044565111065135413332134311233321233322210"},"l11":{"d":3.648,"m":[1.35,3.648],"k":[2.68],"e":"0347879967323226665544200000136636740395046661111431015642000012555432110"},"l12":{"d":5.013,"m":[2.39,5.013],"k":[0.24,2.7],"e":"01302430369935764332343024666698436444663000000004522000488983278777752125666773555554045667434432200"},"l13":{"d":5.392,"m":[2.94,5.392],"k":[0.07,1.91,3.78],"e":"029994379877843336667872101773553444434667645433431000000001553121322778886655551155353554223554101455443110"},"l14":{"d":3.733,"m":[2.35,3.733],"k":[1.39,2.95],"e":"008984000038424984567798731555662444344200000002444462051011552003342144310"},"l15":{"d":2.927,"m":[1.5,2.927],"k":[0.07,2.27],"e":"02974788788888763876630110000004621125931106468887355434321"},"l16":{"d":4.862,"m":[2.13,3.79,4.862],"k":[0.07,2.17,3.98],"e":"02428777998877863456677353045541100000000001267775221056746886654100000000000726853798542116885420"},"l17":{"d":3.574,"m":[1.41,3.574],"k":[3.15],"e":"035942542699863267873444555445544442121132234333333311100246533454442320"}};
