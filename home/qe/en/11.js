/* Episode 11 in English for a Short. Made from ep/11.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "Not too many,/not too few.|Mr. Kim wanted/to make just enough|fish-shaped pastries.", say: "^Not too many, ^not too few. Mister Kim wanted to ^make just enough fish-shaped pastries." },
  l2: { w: 'n', t: "Every evening had/one busy hour,|and he always made|*the same number*/ahead of time.", say: "Every evening had ^one busy hour, and he ^always made ^the same number ahead of time." },
  l3: { w: 'n', t: "But some days/he had *leftovers*,|and some days/he *ran out*.", say: "But some days he had ^leftovers, and some days he ^ran out." },
  l4: { w: 'n', t: "It was the same/number every day,|so why?", say: "It was ^the same number every day, so ^why?" },
  l5: { w: 'n', t: "The reason was/that *the temperature*|changed every day.", say: "The reason was that ^the temperature ^changed every day." },
  l6: { w: 'n', t: "On cold days/he sold *a lot*,|and on warm days,/*only a few*.", say: "On ^cold days he sold ^a lot, and on ^warm days, ^only a few." },
  l7: { w: 'n', t: "Cold days meant/more sales.|He knew that.", say: "^Cold days meant ^more sales. He ^knew that." },
  l8: { w: 'n', t: "But *how many more*?|He didn’t know.", say: "But ^how many more? He ^didn't know." },
  l9: { w: 'n', t: "So he kept throwing/out leftovers,|or running out and/turning people away.", say: "So he kept ^throwing out leftovers, or ^running out and ^turning people away." },
  l10: { w: 'n', t: "He wanted to know/how many would sell.|So for *5 days*,/he made plenty.", say: "He wanted to know ^how many would sell. So for ^five days, he made ^plenty." },
  l11: { w: 'n', t: "He wrote down/*the temperature*|and *the number sold*/each day.", say: "He wrote down ^the temperature and ^the number sold ^each day." },
  l12: { w: 'n', t: "Then, on a graph,|he drew *one dot*/for each day.", say: "Then, on ^a graph, he drew ^one dot for ^each day." },
  l13: { w: 'n', t: "Cold days went/on the left,|warm days/on the right.|The more he sold,/the higher the dot.", say: "^Cold days went on the left, ^warm days on the right. ^The more he sold, the higher the dot." },
  l14: { w: 'n', t: "The dots sloped down,/so he drew|*one straight line*/that fit them well.", say: "The dots ^sloped down, so he drew ^one straight line that ^fit them well." },
  l15: { w: 'n', t: "He turned the line/into *a formula*.|From the temperature,/it could tell him|*roughly how many*/would sell.", say: "He turned the line into ^a formula. From ^the temperature, it could tell him ^roughly how many would sell." },
  l16: { w: 'n', t: "The next day, it was/*3 degrees* Celsius.", say: "^The next day, it was ^three degrees Celsius." },
  l17: { w: 'n', t: "He put 3 into/the formula,|and it said *about 19*.", say: "He put ^three into the formula, and it said ^about nineteen." },
  l18: { w: 'n', t: "So he made that many.|Almost none/were left,|and nobody/missed out.", say: "So he ^made that many. ^Almost none were left, and ^nobody missed out." },
  l19: { w: 'n', t: "The dots gave him the/best-fitting line,|and the line/gave him *a formula*.", say: "^The dots gave him ^the best-fitting line, and the line gave him ^a formula." },
  l20: { w: 'n', t: "That formula/is called|*a regression*/*equation*.", say: "^That formula is called ^a regression equation." },
};
// ---------- 이 편 내내 같은 약속 ----------
// 붕어빵은 끝까지 같은 크기, 쟁반은 한 줄에 5개, 팔린 자리는 빈 자국으로 남는다. 추운 날은 왼쪽 세이지색, 따뜻한 날은 오른쪽 금색.
// 적어 둔 값은 속이 찬 점, 짐작한 값은 속이 빈 동그라미. 선과 식은 초록.
const DATA = [[2, 22], [10, 4], [4, 15], [8, 11], [6, 13]], F = x => 25 - 2 * x;   // 적은 차례. 가장 잘 맞는 선은 25 - 2 × 기온
const RED = '#c9553d', GRN = '#4f8a60', CREAM = '#fffaf0', COLD = '#c3d8c8', WARM = '#ffe08a', TY = 440;
const FBODY = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z', FTAIL = 'M0 -24C-10 -16 -27 -14 -36 1C-22 8 -8 4 0 -4C8 4 22 8 36 1C27 -14 10 -16 0 -24Z';
// 노릇한 붕어빵(2편과 같은 모양). 꼬리 끝 가운데가 (x, y), 키 122
function fishy(c, o) {
  const e = o.face || 'smile', t = o.t || 0, lw = o.lw || 1, sc = '#a8642c';
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op);
    const g = c.createLinearGradient(0, -122, 0, 0); g.addColorStop(0, '#fbd488'); g.addColorStop(.5, '#eeab52'); g.addColorStop(1, '#cf8439');
    path(c, FTAIL, g, INK, 5 * lw); const wig = o.stiff ? 0 : Math.sin(t * 3 + (o.seed || 0)) * .12;
    for (const k of [-1, 1]) at(c, k * 29, -58, 1, k * (-.5 + wig - (o.arms || 0) * 1.5), () => path(c, k < 0 ? 'M2 -7C-14 -12 -22 -4 -20 4C-14 10 -4 8 2 5Z' : 'M-2 -7C14 -12 22 -4 20 4C14 10 4 8 -2 5Z', '#dd9340', INK, 4.5 * lw));
    path(c, FBODY, g, INK, 5.5 * lw); alpha(c, .6, () => path(c, 'M-20 -92C-18 -106 -10 -112 0 -113', null, '#fff4d2', 6));
    for (const [x, y] of [[-11, -52], [11, -52], [0, -36]]) at(c, x, y, 1, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, sc, 3.8 * lw));
    for (const k of [-1, 1]) circ(c, k * 19, -80, [5.5, 4], '#ef8f63', null);
    for (const k of [-1, 1]) if (e === 'happy') path(c, k < 0 ? 'M-17 -90Q-11 -99 -5 -90' : 'M5 -90Q11 -99 17 -90', null, INK, 4.4 * lw); else circ(c, k * 11, -92, 4.8 * Math.sqrt(lw), INK, null);
    if (e === 'sad') for (const k of [-1, 1]) line(c, [[k * 17, -102], [k * 7, -106]], INK, 3.8 * lw);
    path(c, e === 'happy' ? 'M-7 -80Q0 -68 7 -80Z' : e === 'sad' ? 'M-6 -74Q0 -81 6 -74' : 'M-6 -80Q0 -74 6 -80', e === 'happy' ? '#8f3f30' : null, INK, 3.8 * lw);
  });
}
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
const pop = (t, a, d = .3) => t < a ? 0 : back(clamp((t - a) / d)), bump = (t, a, h = .16, d = .4) => 1 + h * A.pulse(t, a, d);
const wide = (c, s, z) => { c.save(); c.font = '900 ' + z + 'px "Gothic A1","Noto Sans KR",sans-serif'; const w = c.measureText(s).width; c.restore(); return w; };
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: wide(c, s, o.fs || 34) + 34, ...o }); };
const desk = (c, y, h = 84) => { rect(c, -20, y, 580, h, 0, C.woodL, INK, 6); rect(c, -20, y + h, 580, 960, 0, C.wood, INK, 6); };
const table = c => desk(c, TY, 352);
function arrow(c, x0, y0, x1, y1, k, col, w = 15) {
  if (k <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), X = lerp(x0, x1, k), Y = lerp(y0, y1, k), h = w * 1.9 * Math.min(1, k * 2);
  const sh = (cl, e) => { line(c, [[x0, y0], [X - Math.cos(a) * h, Y - Math.sin(a) * h]], cl, w + e * 2); c.beginPath(); c.moveTo(X, Y); c.lineTo(X - Math.cos(a - .62) * h * 1.5, Y - Math.sin(a - .62) * h * 1.5); c.lineTo(X - Math.cos(a + .62) * h * 1.5, Y - Math.sin(a + .62) * h * 1.5); c.closePath(); paint(c, cl, cl, e * 2 + 3); };
  sh(INK, 5); sh(col, 0);
}
// 쟁반. 위쪽 가운데가 (x, y). n 개를 한 줄에 5개씩. put(i): 놓인 정도, ring(i): i 번째 자리의 금색 테두리, sold(j): j 번째로 떠나는 것의 정도(뒤에서부터), to(j): 그것이 갈 곳
const FS = .41, CW = 45, CH = 53, TW = CW * 5 + 20, trayH = n => Math.ceil(n / 5) * CH + 18, slot = (x, y, i) => [x + (i % 5 - 2) * CW, y + 7 + (Math.floor(i / 5) + 1) * CH];
function tray(c, x, y, n, o = {}) {
  const h = trayH(n), fly = [], gc = '#d9d3bd'; alpha(c, .16, () => rect(c, x - TW / 2 + 5, y + 7, TW, h, 16, INK, null)); rect(c, x - TW / 2, y, TW, h, 16, '#e4e2d0', INK, 5.5); rect(c, x - TW / 2 + 7, y + 7, TW - 14, h - 14, 10, '#f6f2e4', '#cfcab4', 2.5);
  for (let i = 0; i < n; i++) { const [X, Y] = slot(x, y, i), p = o.put ? o.put(i) : 1, s = o.sold ? o.sold(n - 1 - i) : 0;
    const rg = o.ring ? o.ring(i) : 0; if (rg > 0) alpha(c, rg, () => at(c, X, Y, FS, 0, () => { path(c, FTAIL, null, '#e0a024', 24); path(c, FBODY, null, '#e0a024', 24); }));
    if (s > 0) at(c, X, Y, FS, 0, () => { path(c, FTAIL, gc, null, 0); path(c, FBODY, gc, null, 0); });
    if (s >= 1 || p <= 0) continue; if (s > 0) fly.push([i, X, Y, s]); else fishy(c, { x: X, y: Y - (1 - out(p)) * 46, s: FS, op: p * 2, lw: 1.35, stiff: 1, face: o.face }); }
  for (const [i, X, Y, s] of fly) { const [tx, ty] = o.to ? o.to(n - 1 - i) : [X, Y - 60], k = ease(s); fishy(c, { x: lerp(X, tx, k), y: lerp(Y, ty, k) - Math.sin(k * Math.PI) * 40, s: FS, rot: Math.sin(k * Math.PI) * .25, op: (1 - s) * 5, lw: 1.35, stiff: 1, face: o.fly || 'happy' }); }
}
const seq = (t, a, b, n, d = .38) => j => clamp((t - lerp(a, b, n > 1 ? j / (n - 1) : 0)) / d);   // a~b 초 사이에 n 개가 차례로
// 온도계. 0 ℃ 자리가 (x, y0), 1 ℃ 가 u 픽셀, 눈금은 늘 0~12
function thermo(c, x, y0, u, deg, o = {}) {
  const w = o.w || 26, H = u * 12, r = w * .92, m = o.m || 4; rect(c, x - w / 2 - 6, y0 - H - 22, w + 12, H + 40, (w + 12) / 2, CREAM, INK, 5); circ(c, x, y0 + r * 1.25, r + 6, CREAM, INK, 5); rect(c, x - w / 2 - 3.5, y0 - 12, w + 7, 26, 0, CREAM, null);
  circ(c, x, y0 + r * 1.25, r - 1, RED, null); rect(c, x - w * .25, y0 - deg * u, w * .5, deg * u + r, w * .16, RED, null);
  for (let i = 0; i <= 12; i++) { const big = i % m === 0; if (!big && i % (o.n || 2)) continue; line(c, [[x + w / 2 + 6, y0 - i * u], [x + w / 2 + (big ? 19 : 14), y0 - i * u]], INK, big ? 4 : 3); if (big) text(c, i + '', x + w / 2 + 24, y0 - i * u + 1, { s: o.fs || 26, w: 900, a: 'left' }); }
}
const degTag = (c, x, y, d, o = {}) => lab(c, x, y, d + ' ℃', { fs: 38, w: d > 9 ? 124 : 104, ...o });
const flake = (c, x, y, s, rot = 0) => at(c, x, y, s, rot, () => { for (const [cl, w] of [[INK, 13], ['#f4faf3', 6]]) for (let i = 0; i < 3; i++) at(c, 0, 0, 1, i * Math.PI / 3, () => { line(c, [[0, -40], [0, 40]], cl, w); for (const k of [-1, 1]) line(c, [[-13, k * 33], [0, k * 21], [13, k * 33]], cl, w); }); });
const sun = (c, x, y, r) => { for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2; line(c, [[x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4], [x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75]], '#d99a3c', 6); } circ(c, x, y, r, '#ffdc8c', INK, 5); };
const boss = (c, t, o) => who(c, 'boss', { x: 112, y: 556, s: 1.42, t, handL: [-44, -84], handR: [44, -84], ...o });
const clock67 = (c, x, y, r) => { circ(c, x, y, r, CREAM, INK, 6); c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .82, Math.PI / 2, Math.PI / 2 + TAU / 12); c.closePath(); c.fillStyle = C.gold; c.fill(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(c, [[x + Math.sin(a) * r * .72, y - Math.cos(a) * r * .72], [x + Math.sin(a) * r * .84, y - Math.cos(a) * r * .84]], INK, i % 3 ? 2.5 : 4.5); } line(c, [[x, y], [x, y - r * .64]], INK, 5); line(c, [[x, y], [x, y + r * .46]], RED, 7); circ(c, x, y, 5, INK, null); };
const cal = (c, x, y, s, k = 0) => { rect(c, x - 52, y - 50, 104, 112, 10, CREAM, INK, 5.5); rect(c, x - 52, y - 50, 104, 26, 8, RED, INK, 5.5); for (const q of [-24, 24]) line(c, [[x + q, y - 60], [x + q, y - 42]], INK, 6); text(c, s, x, y + 20, { s: 40, w: 900 }); if (k > 0 && k < 1) at(c, x, y - 24, [1, 1 - k], 0, () => rect(c, -52, 0, 104, 86, 4, '#efe8d2', INK, 5)); };
const sack = c => A.bag(c, .72, 'happy');
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("How many should", 84, 54, CREAM, 15); F("he make?", 150, 60, C.goldL, 16); };
const shots = [], add = s => shots.push(s), TX = 270, TR = 484, LY = 706, LX = 137, RX = 403;

// ---------- 목적: 손님 한 사람에 붕어빵 하나씩, 딱 맞게 ----------
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1, sfx: s => [['pop', .15, .5], ...[0, 1, 2].map(i => ['pop', Math.max(s.m('l1', 0) + .45, .95) + i * .2, .5]), ['ding', s.m('l1', 2) + .55, .7]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), b = u.m('l1', 1), e = u.m('l1', 2), G = [['kid', -124, 1.06], ['lady', 0, .9], ['man', 124, .9]], K = i => pop(t, .35 + i * .12), Q = i => pop(t, Math.max(a + .45, .95) + i * .2), S = i => seg(t, e - .1 + i * .16, e + .3 + i * .16);
  A.wall(c); who(c, 'boss', { x: 270, y: 838, s: 1.56, t, mood: t < a ? 'think' : t < e + .5 ? 'smile' : 'happy', look: [0, -.8], handL: [-56, -72], handR: [56, -72] }); A.counter(c, 676);
  const p = pop(t, .15); if (p > 0) { for (const [y, r] of [[458, 9], [477, 6]]) circ(c, 270, y, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 318, p, 0, () => { rect(c, -208, -124, 416, 248, 80, CREAM, INK, 6); c.save(); c.beginPath(); c.roundRect(-205, -121, 410, 242, 78); c.clip();
    G.forEach(([n, x, s], i) => { if (K(i) > 0) who(c, n, { x, y: 150 + (1 - Math.min(1, K(i))) * 110, s, t, seed: i, shadow: 0, mood: S(i) >= 1 ? 'happy' : 'calm', look: [0, S(i) >= 1 ? 0 : -.7], handL: [-20, -78], handR: [20, -78] }); });
    G.forEach(([, x], i) => { if (Q(i) > 0) fishy(c, { x, y: lerp(-62, i ? 92 : 104, S(i)), s: FS * Math.min(1, Q(i)), lw: 1.35, stiff: 1, face: 'happy' }); }); c.restore(); }); }
  if (t > e + .55) stars(c, 270, 318, t, e + .55, 200, 90); title(c); } });

// ---------- 날마다 같은 13개. 어떤 날은 9개가 남고, 어떤 날은 0개 ----------
const CROWD = [['aunt', 250, 1.28], ['man', 340, 1.32], ['student', 432, 1.28]];
add({ id: 'days', lines: ['l2', 'l3'], tr: 'push', pre: .5, gap: .7, post: 1.4, sfx: s => { const f = s.m('l3', 0), g = s.m('l3', 1); return [['pop', s.m('l2', 0), .5], ['paper', s.m('l2', 1), .5], ['paper', s.m('l2', 2), .5], ['paper', s.a('l3') - .3, .5], ['boing', f, .4], ['paper', lerp(f, g, .4), .5], ['sad', g, .5]]; }, draw(c, u) {
  const t = u.t, h = u.m('l2', 0), d2 = u.m('l2', 2), A3 = u.a('l3'), f = u.m('l3', 0), g = u.m('l3', 1), D = [u.m('l2', 1), Math.max(d2, u.m('l2', 1) + .6), A3 - .3, lerp(f, g, .4)], S = .4, i = D.filter(v => t >= v).length, k = i ? clamp((t - D[i - 1]) / S) : 1;
  const sA = seq(t, A3 + .35, Math.max(A3 + .7, f - .45), 4), b0 = D[3] + .3, b1 = Math.max(b0 + .6, g - .35), sB = seq(t, b0, b1, 13, .34), got = (n, s, z, m) => [...Array(n).keys()].some(j => j % m === z && s(j) >= 1);
  const folk = n => () => { if (n === 3) for (const [w, x, q] of [['lady', 312, 0], ['man', 456, 1]]) { const m = got(4, sA, q, 2); who(c, w, { x, y: 556, s: 1.3, t, seed: q + 1, mood: m ? 'happy' : 'calm', look: [-.3, m ? 0 : .6], handL: [-32, -92], handR: [16, -98], itemR: m ? sack : undefined }); }
    if (n === 4) CROWD.forEach(([w, x, s], z) => { const m = got(13, sB, z, 3); who(c, w, { x, y: 556, s, t, seed: z + 1, mood: m ? 'happy' : 'calm', look: [0, m ? 0 : .6], handL: [-28, -92], handR: [14, -98], itemR: m ? sack : undefined }); }); };
  const tr = n => () => { const o = {}; if (n === 0) o.put = seq(t, .5, Math.max(1, h), 13, .3); if (n === 3) { o.sold = j => j < 4 ? sA(j) : 0; o.to = j => [j % 2 ? 470 : 350, 424]; if (t > f) o.face = 'sad'; } if (n === 4) { o.sold = sB; o.to = j => [CROWD[j % 3][1] + 16, 424]; }
    tray(c, TX, TR, 13, o); if (n === 4) { const z = t > b1; who(c, 'girl', { x: 466, y: 772, s: 1.42, t, mood: z ? 'sad' : 'calm', look: [-.8, z ? .4 : .1], handL: z ? [-50, -78] : [-30, -74], handR: z ? [50, -78] : [30, -74] }); }
    if (n === 3) lab(c, TX, LY, "Leftovers", { s: pop(t, f), fs: 42, c: WARM }); if (n === 4) lab(c, TX, LY, "Ran out", { s: pop(t, g), fs: 42, c: RED, tc: '#fff6e2' }); };
  A.wall(c); if (i > 2) A.slide(c, k, folk(i - 1), folk(i)); boss(c, t, { mood: i === 3 && t > f || i === 4 && t > b1 ? 'worry' : 'smile', look: [.7, .5] }); table(c); A.slide(c, k, tr(Math.max(0, i - 1)), tr(i));
  if (t > h - .1) { at(c, 284, 112, pop(t, h - .1), 0, () => clock67(c, 0, 0, 52)); lab(c, 284, 198, "One hour", { s: pop(t, h), fs: 28 }); } cal(c, 456, 118, ["Mon", "Tue", "Wed", "Thu", "Fri"][i], i ? k : 0);
  if (i === 1 && t >= d2 || i === 2) lab(c, TX, LY, "Same number", { s: pop(t, d2), fs: 38 }); } });

// ---------- 두 날의 쟁반을 나란히. 추운 날은 늘 왼쪽 ----------
function pair(c, t, ring, op = 1) { tray(c, LX, TR, 13, { sold: () => 1, ring }); tray(c, RX, TR, 13, { sold: j => j < 4 ? 1 : 0, ring, face: 'sad' }); alpha(c, op, () => { lab(c, LX, 691, "Ran out", { fs: 34, c: RED, tc: '#fff6e2' }); lab(c, RX, 691, "Leftovers", { fs: 34, c: WARM }); }); }
function whyPic(c, t, o) {
  A.wall(c); boss(c, t, { x: 270, y: 564, s: 1.55, mood: 'think', look: o.look, tilt: o.look[0] * .05, handR: [22, -108] }); table(c); pair(c, t, o.ring); lab(c, 270, 751, "Same number made", { s: o.same, fs: 36 });
  if (o.q > 0) { A.mark(c, 104, 280, 1.9 * o.q, -.12, '?'); A.mark(c, 436, 280, 1.9 * o.q, .12, '?'); } }
add({ id: 'why', lines: ['l4'], tr: 'push', pre: .5, post: 1.1, sfx: s => [['pop', s.m('l4', 0), .5], ['boing', s.m('l4', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l4', 0), q = u.m('l4', 1), w = -Math.cos(clamp((t - .5) / Math.max(1, q - .5)) * TAU) * .9; whyPic(c, t, { look: t < q ? [w, .6] : [0, -.4], ring: i => seg(t, a + i * .085, a + i * .085 + .2) * (1 - seg(t, q + .3, q + .7)), same: pop(t, a), q: pop(t, q) }); } });

// ---------- 같은 쟁반 위로 두 날의 하늘이 열린다: 온도계, 그리고 손님 ----------
const ROWS = [[4, 380], [6, 402], [6, 422], [6, 442]], NAMES = ['man', 'aunt', 'student', 'lady'];
function folkIn(c, x, y0, n, t, a, warm) { let q = 0; const R = warm ? [[4, 414]] : ROWS; for (const [m, y] of R) for (let j = 0; j < m; j++, q++) { const k = out(clamp((t - a - q * (warm ? .12 : .035)) / .4)), X = x + (m === 4 ? (warm ? (j - 1.5) * 42 : 34 + (j - 1.5) * 38) : (j - 2.5) * 39); if (k > 0 && q < n) who(c, NAMES[(q * 3 + (y % 5)) % 4], { x: X, y: y + (1 - k) * 170, s: .42, t, seed: q, shadow: 0, mood: q % 3 ? 'smile' : 'happy', handL: [-30, -70], handR: [30, -70] }); } }
function sky(c, x, cold, k, t, f) {
  const L = x - 125, W = 250; c.save(); c.beginPath(); c.roundRect(L, 84, W, 348, 16); c.fillStyle = mix('#efe6cd', cold ? '#a9c0b0' : '#f8dfa6', k); c.fill(); c.clip(); f(); c.restore(); rect(c, L, 84, W, 348, 16, null, INK, 6); }
add({ id: 'temp', lines: ['l5', 'l6'], tr: 'push', pre: .6, gap: .7, post: 1.5, sfx: s => [['pop', s.m('l5', 0), .5], ['slide', s.m('l5', 1), .5], ['ding', s.m('l5', 1) + .7, .5], ['wind', s.m('l6', 0), .3, 1.4], ['murmur', s.m('l6', 1) - .2, .4, 1.2], ['pop', s.m('l6', 2), .5]], draw(c, u) {
  const t = u.t, a = u.m('l5', 0), b = u.m('l5', 1), cd = u.m('l6', 0), mu = u.m('l6', 1), wm = u.m('l6', 2), fe = u.m('l6', 3), k = seg(t, b, b + .7); A.wall(c); table(c);
  for (const [x, cold, deg, g] of [[LX, 1, 2, cd], [RX, 0, 10, wm]]) { const e = seg(t, g, g + .4), p = pop(t, a - .05), q = 1 - seg(t, a - .3, a - .05); sky(c, x, cold, e, t, () => {
      if (q > 0) A.mark(c, x, 258, 1.9 * q, cold ? -.12 : .12, '?');
      if (cold && e > 0) alpha(c, e, () => { for (let i = 0; i < 34; i++) circ(c, x - 125 + (rnd(i) * 250 + Math.sin(t + i) * 8 + 250) % 250, 66 + (rnd(i + 50) * 366 + t * (28 + rnd(i + 9) * 22)) % 366, 2.6 + rnd(i + 3) * 2.4, '#fbfdf8', null); });
      if (e > 0) at(c, x + 46, 235, e, 0, () => cold ? flake(c, 0, 0, .74) : sun(c, 0, 0, 24));
      if (p > 0) at(c, x - 94, 264, Math.min(1, p), 0, () => thermo(c, 0, 0, 10.4, lerp(6, deg, k), { w: 22, fs: 26 }));
      folkIn(c, x, 0, cold ? 22 : 4, t, (cold ? Math.min(mu - .5, g + .5) : Math.min(fe - .4, g + .4)), !cold); });
    degTag(c, x + 48, 156, deg, { s: pop(t, b + .6) }); lab(c, x, 84, cold ? "Cold day" : "Warm day", { s: pop(t, g), fs: 32, c: cold ? COLD : WARM }); }
  pair(c, t, null, 1 - .7 * seg(t, cd - .2, cd + .1) * (1 - seg(t, fe + .8, fe + 1.1))); } });

// ---------- 아는 것은 "More", 모르는 것은 "How many?" ----------
const FIVE = [[0, -44], [40, -44], [80, -44], [20, 12], [60, 12]], thinkCard = (c, x, y, k, f) => { if (k > 0) at(c, x, y, k, 0, () => { rect(c, -118, -130, 236, 260, 22, CREAM, INK, 6); f(); }); };
add({ id: 'know', lines: ['l7', 'l8'], tr: 'push', pre: .5, gap: .5, post: 1.1, sfx: s => [['pop', s.m('l7', 0), .5], ['pop', Math.max(s.m('l7', 0) + .7, s.m('l7', 1)), .5], ['ding', s.m('l7', 2), .6], ['pop', s.m('l8', 0), .5], ['boing', s.m('l8', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l7', 0), b = Math.max(a + .7, u.m('l7', 1)), e = u.m('l7', 2), g = u.m('l8', 0), h = u.m('l8', 1), un = t > g - .2; A.plain(c, '#cfdccb', '#8fa693');
  who(c, 'boss', { x: 270, y: 948, s: 2.1, t, mood: un ? 'think' : t > b ? 'happy' : 'smile', look: [un ? .8 : -.7, -.7], tilt: un ? .07 * seg(t, g - .2, g + .3) : 0, handL: [-46, -66], handR: un ? [24, -106] : [46, -66] }); desk(c, 744, 52);
  for (const [x, k] of [[-1, pop(t, a - .1)], [1, pop(t, g - .1)]]) if (k > 0) for (const [d, y, r] of [[78, 440, 9], [62, 463, 6]]) circ(c, 270 + x * d, y - 30, r * Math.min(1, k), CREAM, INK, 4.5);
  thinkCard(c, 142, 250, pop(t, a - .1), () => { const k = pop(t, b); flake(c, k > 0 ? lerp(0, -64, Math.min(1, k)) : 0, -34, .86); if (k > 0) { FIVE.forEach(([x, y], i) => { const q = pop(t, b + i * .07); if (q > 0) fishy(c, { x: x + 6, y: y + 6, s: FS * q, lw: 1.35, stiff: 1, face: 'happy' }); }); at(c, 0, 78, k, 0, () => text(c, "More", 0, 0, { s: 62, w: 900, c: '#4d7a58' })); } });
  if (t > e) at(c, 238, 136, pop(t, e), 0, () => { circ(c, 0, 0, 27, GRN, INK, 5); line(c, [[-12, 0], [-3, 10], [13, -10]], '#fffdf0', 8); });
  thinkCard(c, 398, 250, pop(t, g - .1), () => { flake(c, -64, -34, .86); alpha(c, .32, () => FIVE.forEach(([x, y]) => fishy(c, { x: x + 6, y: y + 6, s: FS, lw: 1.35, stiff: 1, face: 'happy' }))); at(c, 46, -38, bump(t, h, .14, .5), 0, () => text(c, '?', 0, 0, { s: 124, w: 900, c: C.lamp, line: INK, lw: 14 })); text(c, 'How many', 0, 60, { s: 42, w: 900, c: RED }); text(c, 'more?', 0, 101, { s: 42, w: 900, c: RED }); }); } });

// ---------- 남으면 버리고, 모자라면 돌려보낸다 ----------
const BX = 456, bin = (c, x, y) => { alpha(c, .16, () => circ(c, x, y, [70, 9], INK, null)); at(c, x, y, 1, 0, () => { path(c, 'M-58 -128L58 -128L46 0L-46 0Z', '#8d9a8b', INK, 6); for (const k of [-26, 0, 26]) line(c, [[k, -108], [k * .82, -18]], '#66756a', 6); rect(c, -66, -142, 132, 20, 9, '#a5b1a2', INK, 6); }); };
add({ id: 'loss', lines: ['l9'], tr: 'push', pre: .6, post: 1.1, sfx: s => { const a = s.m('l9', 0), b = s.m('l9', 1); return [['whoosh', a - .1, .3], ['thud', a + .35, .4], ['thud', a + .75, .3], ['paper', b - .3, .5], ['step', s.m('l9', 2) + .1, .5], ['step', s.m('l9', 2) + .5, .5], ['sad', s.m('l9', 2) + .2, .4]]; }, draw(c, u) {
  const t = u.t, a = u.m('l9', 0), b = u.m('l9', 1), d = u.m('l9', 2), M = b - .35, s9 = seq(t, a - .25, Math.max(a + .3, M - .5), 9, .42), w = clamp((t - d + .45) / 2.4), X = w * 230;
  A.wall(c); boss(c, t, { x: 150, mood: 'sad', look: [.8, .5] }); table(c); cal(c, 456, 118, t < M ? "Thu" : "Fri", t < M ? 0 : clamp((t - M) / .4));
  A.slide(c, clamp((t - M) / .42), () => { tray(c, 150, TR, 13, { sold: j => j < 4 ? 1 : s9(j - 4), to: () => [BX, 640], face: 'sad', fly: 'sad' }); bin(c, BX, 778); lab(c, 150, LY, "Thrown out", { s: pop(t, a), fs: 38, c: RED, tc: '#fff6e2' }); },
    () => { tray(c, 150, TR, 13, { sold: () => 1 }); lab(c, 150, LY, "Ran out", { fs: 42, c: RED, tc: '#fff6e2' }); const wk = w > 0 && w < 1 ? { walk: w * 3.4 } : {}; who(c, 'girl', { x: 412 + X, y: 772, s: 1.42, t, seed: 2, mood: 'sad', look: [w > 0 ? .7 : -.6, .4], ...wk, handL: [-42, -60], handR: [42, -60] }); }); } });

// ---------- 닷새 동안 25개씩 굽고, 기온과 팔린 개수를 적는다 ----------
const NX = 24, NW = 492, NH = 48, CO = [118, 352], RowY = i => 147 + i * NH;
function book(c, rows, o = {}) {
  rect(c, NX, 66, NW, 304, 14, CREAM, INK, 6); rect(c, NX + 3, 69, NW - 6, 49, 11, '#dfe8d8', null); line(c, [[NX, 119], [NX + NW, 119]], INK, 5); line(c, [[206, 68], [206, 368]], INK, 4); text(c, "Temp. (°C)", 115, 94, { s: 28, w: 900 }); text(c, "Sold (in 1 hour)", 361, 94, { s: 28, w: 900 });
  for (let i = 1; i < 5; i++) line(c, [[NX + 8, 119 + i * NH + i * 1.6], [NX + NW - 8, 119 + i * NH + i * 1.6]], '#cfc6ad', 3);
  DATA.forEach(([a, b], i) => { const [p, q] = rows(i); if (p > 0) at(c, 115, RowY(i) + i * 1.6, p, 0, () => text(c, a + '', 0, 0, { s: 38, w: 900 })); if (q > 0) at(c, 361, RowY(i) + i * 1.6, q, 0, () => text(c, b + '', 0, 0, { s: 38, w: 900, c: RED })); });
}
// 하루의 차례: 밀려 들어옴 -> 기온 -> 팔림 -> 적기. 둘째 날부터 하루가 DT 초
const DT = 2.2, WR = [1.55, 1.75], MX = 344, THX = 456, BUY = [['man', 1.04], ['lady', 1.04], ['student', 1.04], ['aunt', 1.04], ['girl', 1.26]];
add({ id: 'record', lines: ['l10', 'l11'], tr: 'push', pre: .6, gap: 2, post: 4 * DT + 1.1, sfx: s => { const Q = s.b('l10'), W = s.b('l11') + .2, D = [0, 1, 2, 3]; return [['pop', s.m('l10', 0), .5], ['paper', s.m('l10', 1), .5], ['slide', s.m('l10', 2), .5], ['murmur', Q + .7, .3, 1.4], ['pen', s.m('l11', 0), .6], ['pen', s.m('l11', 1), .6], ...D.map(i => ['paper', W + i * DT, .5]), ...D.map(i => ['pen', W + i * DT + WR[0], .5])]; }, draw(c, u) {
  const t = u.t, o0 = u.m('l10', 0), five = u.m('l10', 1), big = u.m('l10', 2), Q = u.b('l10'), g = u.m('l11', 0), n = u.m('l11', 1), W = u.b('l11') + .2, X = 137, Y = 412;
  const day = t < W ? 0 : Math.min(4, 1 + Math.floor((t - W) / DT)), T0 = W + (day - 1) * DT, k = day ? clamp((t - T0) / .45) : 1;
  A.wall(c); desk(c, 392, 400); book(c, i => i === 0 ? [seg(t, g + .2, g + .4) ? 1 : 0, seg(t, n + .2, n + .4) ? 1 : 0] : WR.map(v => pop(t, W + (i - 1) * DT + v, .2)));
  const ask = pop(t, o0) * (1 - seg(t, five - .1, five + .15)); if (ask > 0) at(c, 361, 243, ask, 0, () => text(c, '?', 0, 0, { s: 170, w: 900, c: C.lamp, line: INK, lw: 16 }));
  if (A.pulse(t, five, .9) > 0) for (let i = 0; i < 5; i++) alpha(c, A.pulse(t, five + i * .1, .7), () => rect(c, NX + 7, RowY(i) + i * 1.6 - 21, NW - 14, 42, 8, WARM, null));
  const off = seg(t, Q, Q + .35), man = seg(t, Q + .35, Q + .7);
  // 하루치: 쟁반, 손님 한 사람, 팔린 개수
  const one = i => () => { const N = DATA[i][1], S = i < day ? () => 1 : i ? seq(t, T0 + .75, T0 + 1.2, N, .32) : seq(t, Q + .75, Math.min(Q + 2.2, g - .5), N, .36), got = S(0) >= 1, dn = i ? W + (i - 1) * DT + 1.4 : Math.min(Q + 2.6, g - .1);
    tray(c, X, Y, 25, { put: i ? undefined : seq(t, big - .5, big + .5, 25, .3), sold: j => j < N ? S(j) : 0, to: () => [MX + 10, 690] });
    alpha(c, i ? 1 : man, () => who(c, BUY[i][0], { x: MX + (i ? 0 : 1 - man) * 46, y: 780, s: BUY[i][1], t, seed: i, mood: got ? 'happy' : 'calm', look: [-.6, 0], handL: [-34, -74], handR: [18, -84], itemR: got ? sack : undefined }));
    lab(c, X, 742, N + " sold", { s: pop(t, dn, .2), fs: 38, w: 190, c: CREAM, tc: RED }); };
  c.save(); c.beginPath(); c.rect(0, 395, THX - 20, 392); c.clip(); A.slide(c, k, one(Math.max(0, day - 1)), one(day)); c.restore();   // 온도계 자리는 지나가지 않게
  alpha(c, 1 - off, () => who(c, 'boss', { x: MX - off * 46, y: 780, s: 1.04, t, mood: t < big ? 'think' : 'happy', look: [-.4, -.7], handL: [-50, -84], handR: [42, -66] }));
  at(c, MX, 458, pop(t, five), 0, () => cal(c, 0, 0, ["Mon", "Tue", "Wed", "Thu", "Fri"][day], day ? k : 0));
  thermo(c, THX, 690, 19, lerp(DATA[Math.max(0, day - 1)][0], DATA[day][0], day ? seg(t, T0 + .3, T0 + .65) : 1), { w: 26, m: 2, n: 1 });
  // 첫날: 온도계의 수와 쟁반의 수가 공책으로 옮겨 간다
  const m1 = seg(t, g - .2, g + .3), m2 = seg(t, n - .2, n + .3); if (m1 > 0 && m1 < 1) degTag(c, lerp(THX, 115, m1), lerp(652, RowY(0), m1), 2, { fs: 36 }); if (m2 > 0 && m2 < 1) lab(c, lerp(X, 361, m2), lerp(742, RowY(0), m2), "22", { fs: 38, tc: RED }); } });

// ---------- 그래프. l12~l15, l17, l19 가 모두 같은 자리 ----------
const PX = v => 86 + 35 * v, PY = n => 640 - 17 * n, UNDER = 714;
function axes(c, k = 1, o = {}) {
  A.paper(c); if (k <= 0) return; const X = lerp(PX(0), 516, k), Y = lerp(PY(0), 208, k);
  alpha(c, k, () => { for (let n = 5; n <= 25; n += 5) line(c, [[PX(0), PY(n)], [506, PY(n)]], '#d3dac4', 3); });
  line(c, [[PX(0), Y], [PX(0), PY(0)], [X, PY(0)]], INK, 6);
  alpha(c, seg(k, .5, 1), () => { for (let n = 0; n <= 25; n += 5) { line(c, [[PX(0) - 8, PY(n)], [PX(0), PY(n)]], INK, 4); text(c, n + '', PX(0) - 14, PY(n) + 1, { s: 27, w: 900, a: 'right' }); } for (let v = 0; v <= 12; v += 2) { line(c, [[PX(v), PY(0)], [PX(v), PY(0) + 8]], INK, 4); if (v) text(c, v + '', PX(v), PY(0) + 27, { s: 27, w: 900 }); }
    alpha(c, 1 - 2 * (o.hi || 0), () => text(c, "Sold (in 1 hour)", 94, 193, { s: 28, w: 900, a: 'left' })); text(c, "Temp. (°C)", 266, UNDER, { s: 27, w: 900 }); });
  lab(c, 98, UNDER, "Cold day", { fs: 28, w: wide(c, "Cold day", 28) + 24, c: COLD, s: k * (o.cs || 1) }); lab(c, 440, UNDER, "Warm day", { fs: 28, w: wide(c, "Warm day", 28) + 24, c: WARM, s: k * (o.ws || 1) });
}
const dot = (c, [v, n], k = 1, r = 9.5) => { if (k > 0) circ(c, PX(v), PY(n), r * k, RED, INK, 4); };
const dash = (c, pts, col, w = 5) => { c.save(); c.setLineDash([9, 9]); line(c, pts, col, w); c.restore(); };
const fitLine = (c, k, w = 6) => { if (k <= 0) return; const v = lerp(2, 10, k); line(c, [[PX(2), PY(F(2))], [PX(v), PY(F(v))]], INK, w + 3.5); line(c, [[PX(2), PY(F(2))], [PX(v), PY(F(v))]], GRN, w); };
const pencil = (c, x, y, op = 1) => alpha(c, op, () => at(c, x, y, 1, 1.2, () => { path(c, 'M0 0L-9 -20L9 -20Z', '#f3d6a4', INK, 4); path(c, 'M-9 -20L-9 -84L9 -84L9 -20Z', C.gold, INK, 4.5); path(c, 'M-9 -84L-9 -98L9 -98L9 -84Z', '#dd9a86', INK, 4.5); path(c, 'M0 0L-3.4 -8L3.4 -8Z', INK, null, 0); }));
// 식. 카드 위쪽 가운데가 (x, y). slot: "Temp." 또는 수, hole: 빈칸이 된 정도, ans: 둘째 줄이 나온 정도
function formula(c, x, y, o = {}) {
  const fs = 41, T = { s: fs, w: 900, a: 'left' }; c.save(); c.font = `900 ${fs}px "Gothic A1","Noto Sans KR",sans-serif`; const w1 = c.measureText("Sold").width, w2 = c.measureText(' = ').width, w3 = c.measureText('25 - 2 × ').width; c.restore(); const sw = 136, W = w1 + w2 + w3 + sw, L = -W / 2;
  at(c, x, y, o.s ?? 1, 0, () => { const h = 64 + 37 * (o.ans || 0); rect(c, L - 14, 0, W + 28, h, 16, CREAM, GRN, 7); if (o.left) alpha(c, o.left, () => rect(c, L - 6, 7, w1 + 12, 50, 10, WARM, null)); text(c, "Sold", L, 34, T); text(c, '=', L + w1 + w2 / 2, 34, { s: fs, w: 900 }); text(c, '25 - 2 ×', L + w1 + w2, 34, T);
    const sx = L + w1 + w2 + w3 + sw / 2, k = o.hole || 0; if (k > 0) alpha(c, k, () => { rect(c, sx - sw / 2 + 1, 6, sw - 2, 52, 10, o.full ? '#ffe9dd' : '#fff3cf', null); c.save(); c.setLineDash(o.full ? [] : [9, 8]); rect(c, sx - sw / 2 + 1, 6, sw - 2, 52, 10, null, RED, 4.5); c.restore(); }); if (o.slot !== '') text(c, o.slot || "Temp.", sx - 3 * (1 - k), 33, { s: o.slot && o.slot !== "Temp." ? 46 : lerp(fs, 38, k), w: 900, c: k > .5 ? RED : INK });
    if (o.ans > 0) alpha(c, o.ans, () => { text(c, '=', L + w1 + w2 / 2, 78, { s: fs, w: 900 }); at(c, L + w1 + w2 + 32, 78, o.as || 1, 0, () => text(c, '19', 0, 0, { s: 48, w: 900, c: RED })); }); });
  return x + (L + w1 + w2 + w3 + sw / 2);
}
const FY = 60, SLOTX = 466, D0 = s => Math.max(s.m('l12', 1) + .35, s.m('l12', 0) + 1.45);
add({ id: 'graph', lines: ['l12', 'l13', 'l14', 'l15'], tr: 'push', pre: .6, gap: .8, post: 1.5, sfx: s => { const e = s.b('l13'); return [['pen', s.m('l12', 0), .5], ['stamp', D0(s), .5], ['stamp', s.m('l13', 1) + 1.05, .5], ...[0, 1, 2].map(i => ['pop', dotAt(s, i + 2), .6]), ['slide', RU(s) - .2, .4], ['pen', DR(s), .7], ['whoosh', s.m('l15', 0) - .1, .3], ['pop', s.m('l15', 1), .5], ['ding', s.m('l15', 2), .6]]; }, draw(c, u) {
  const t = u.t, pa = u.m('l12', 0), L = u.m('l13', 0), R = u.m('l13', 1), H = u.m('l13', 2), sl = u.m('l14', 0), ru = RU(u), dr = DR(u), eq = u.m('l15', 0), te = u.m('l15', 1), cn = u.m('l15', 2);
  const hi = seg(t, H, H + .3) * (1 - seg(t, u.b('l13') + .2, u.b('l13') + .5));   // 많이 팔릴수록 높이: 세로축 바로 옆에서 위로
  axes(c, seg(t, .3, pa + .2), { hi, cs: bump(t, L, .09, .6), ws: bump(t, R, .09, .6) });
  if (hi > .5) alpha(c, hi * 2 - 1, () => { arrow(c, 111, PY(3), 111, PY(23), seg(t, H, H + .8), '#8fb596', 9); lab(c, 192, 188, "Sold more", { fs: 30, c: CREAM }); });
  // 비스듬히 내려가는 모양
  const ba = seg(t, sl, sl + .3) * (1 - seg(t, ru - .1, ru + .3)); if (ba > 0) alpha(c, ba * .5, () => { const k = seg(t, sl, sl + .8), a = [PX(1.3), PY(F(1.3))], b = [PX(10.9), PY(F(10.9))]; line(c, [a, [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]], '#f0c04e', 76); });
  // 곧은 자
  const ri = seg(t, ru - .25, ru + .3), ro = seg(t, dr + .8, dr + 1.2); if (ri > 0 && ro < 1) { const q = clamp((t - ru - .1) / Math.max(.5, dr - ru - .15)), wob = Math.cos(q * 8) * .13 * (1 - q), th = Math.atan2(PY(5) - PY(21), PX(10) - PX(2)); alpha(c, ri * (1 - ro), () => at(c, PX(6), PY(13), 1, th + wob, () => { c.translate(-(1 - ri) * 60, (1 - ri) * 80 + ro * 60); rect(c, -262, 3, 524, 46, 5, '#ecd29a', INK, 4.5); for (let i = 0; i < 26; i++) line(c, [[-250 + i * 20, 6], [-250 + i * 20, i % 5 ? 15 : 24]], C.woodD, 3); })); }
  const kl = seg(t, dr, dr + .7, v => v); fitLine(c, kl, 6 + 4 * A.pulse(t, eq - .5, .8));
  // 점 찍기: 기온만큼 옆으로 가고, 팔린 개수만큼 올라간다
  DATA.forEach((d, i) => { const T = i ? dotAt(u, i) : D0(u), v = i < 2 ? 1.1 : .5, s = T - v, kx = seg(t, s, s + v * .45), ky = seg(t, s + v * .5, T); if (t > s && t < T + .5) alpha(c, 1 - seg(t, T + .2, T + .5), () => { dash(c, [[PX(0), PY(0)], [PX(d[0] * kx), PY(0)]], RED, 7); if (ky > 0) dash(c, [[PX(d[0]), PY(0)], [PX(d[0]), PY(d[1] * ky)]], RED, 5); }); dot(c, d, pop(t, T, .25)); if (i < 2 && t > s && t < T + .5) pencil(c, PX(d[0] * kx), PY(d[1] * ky), 1 - seg(t, T + .25, T + .5)); });
  for (const [T, i] of [[L, 0]]) { const k = clamp((t - T) / .8); if (k > 0 && k < 1) alpha(c, 1 - k, () => circ(c, PX(DATA[i][0]), PY(DATA[i][1]), 14 + k * 30, null, RED, 5)); }
  if (kl > 0 && kl < 1) pencil(c, PX(lerp(2, 10, kl)), PY(F(lerp(2, 10, kl))));
  // 위의 줄: 공책에서 옮겨 온 하루치
  const n = DATA.filter((_, i) => i && t > dotAt(u, i) - (i < 2 ? 1.25 : .55)).length, T = n ? dotAt(u, n) : D0(u), v = n < 2 ? 1.1 : .5, fade = 1 - seg(t, sl - .5, sl - .1); if (fade > 0 && t > pa) alpha(c, fade * seg(t, pa, pa + .3), () => { rect(c, 24, 66, 492, 84, 14, CREAM, INK, 5.5); const p1 = t > T - v && t < T - v * .5, p2 = t >= T - v * .5 && t < T + .3; if (p1) rect(c, 30, 72, 214, 72, 10, WARM, null); if (p2) rect(c, 254, 72, 256, 72, 10, WARM, null); line(c, [[249, 68], [249, 148]], INK, 4); text(c, "Temp.", 80, 109, { s: 29, w: 900 }); text(c, DATA[n][0] + ' ℃', 185, 109, { s: 38, w: 900 }); text(c, "Sold", 338, 109, { s: 32, w: 900 }); text(c, DATA[n][1] + '', 458, 109, { s: 42, w: 900, c: RED }); });
  const k = seg(t, eq - .15, eq + .5); if (k > 0) formula(c, lerp(PX(6), 270, k), lerp(PY(13) - 30, FY, k), { s: lerp(.2, 1, k), hole: seg(t, te, te + .25), left: seg(t, cn, cn + .3) }); } });
// 두 번째 점은 "Warm day" 에 맞추고, 나머지 셋은 '많이 팔릴수록 높이' 를 말하는 동안
function RU(s) { return Math.max(s.m('l14', 0) + 1.1, s.m('l14', 1) - .5); }
function DR(s) { return Math.max(RU(s) + .9, s.m('l14', 1) + .45); }
function dotAt(s, i) { const R = s.m('l13', 1), H = s.m('l13', 2), a = s.a('l14') + .1, h = Math.max(R + 1.1, Math.min(R + 1.15, H + .2)); return i === 1 ? h : Math.max(h + .5, H + .6) + (i - 2) * Math.max(.45, (a - Math.max(h + .5, H + .6)) / 2.4); }

// ---------- 다음 날은 3 ℃ ----------
add({ id: 'next', lines: ['l16'], tr: 'push', pre: .5, post: 1, sfx: s => [['pop', s.m('l16', 0), .5], ['slide', s.m('l16', 1) - .3, .4], ['ding', s.m('l16', 1) + .35, .6]], draw(c, u) {
  const t = u.t, a = u.m('l16', 0), b = u.m('l16', 1), k = seg(t, b - .4, b + .35); A.wall(c); who(c, 'boss', { x: 138, y: 838, s: 1.7, t, mood: t > b + .3 ? 'happy' : 'smile', look: [.8, -.2], handL: [-46, -74], handR: [56, -98] }); A.counter(c, 664);
  lab(c, 146, 216, "Next day", { s: pop(t, a), fs: 44 }); thermo(c, 418, 566, 32, lerp(0, 3, k), { w: 40, m: 2, n: 1, fs: 34 }); degTag(c, 310, 566 - 96, 3, { s: pop(t, b + .3), fs: 46, w: 126, c: COLD }); } });

// ---------- 식에 3을 넣으면 19. 그래프에서도 같은 답 ----------
function guess(c, up, lf, op = 1) { if (up > 0) dash(c, [[PX(3), PY(0)], [PX(3), PY(19 * up)]], RED, 6); if (lf > 0) dash(c, [[PX(3), PY(19)], [lerp(PX(3), PX(0), lf), PY(19)]], RED, 6); if (up >= 1) circ(c, PX(3), PY(19), 12, CREAM, RED, 6); }
add({ id: 'predict', lines: ['l17'], tr: 'push', pre: .6, post: 2, sfx: s => { const a = s.m('l17', 0), b = s.m('l17', 1); return [['whoosh', a - .1, .3], ['pop', a + .4, .6], ['rise', Math.max(0, b - .6), .3, .6], ['ding', b, .8]]; }, draw(c, u) {
  const t = u.t, a = u.m('l17', 0), b = u.m('l17', 1), fl = seg(t, a - .1, a + .4), inS = fl >= 1, up = seg(t, a + .5, Math.max(a + .9, b - .45)), lf = seg(t, Math.max(a + .95, b - .4), b + .05), an = seg(t, b - .05, b + .15);
  axes(c, 1); fitLine(c, 1); guess(c, up, lf); DATA.forEach(d => dot(c, d)); if (inS) text(c, '3', PX(3), PY(0) + 27, { s: 34, w: 900, c: RED }); if (an > 0) alpha(c, an, () => text(c, '19', PX(0) + 14, PY(19) + 24, { s: 32, w: 900, a: 'left', c: RED }));
  const sx = formula(c, 270, FY, { hole: 1, full: inS, slot: inS ? '3' : fl > .6 ? '' : "Temp.", ans: an, as: bump(t, b, .2) }); if (!inS) degTag(c, lerp(410, sx, fl), lerp(330, FY + 38, fl), 3, { fs: 42, w: 112, c: COLD });
  lab(c, 340, PY(20.4), "About 19", { s: pop(t, b + .1), fs: 44, c: WARM }); } });

// ---------- 19개를 구웠더니 1개만 남고, 빈손인 손님은 없다 ----------
add({ id: 'sold', lines: ['l18'], tr: 'push', pre: 1.2, post: 1.8, sfx: s => { const a = s.m('l18', 0), b = s.m('l18', 1); return [['slide', a - .9, .4], ['pop', a, .5], ['snap', a + 1, .3], ['snap', lerp(a, b, .8) + .2, .3], ['pop', b, .6], ['cheer', s.m('l18', 2) + .3, .35]]; }, draw(c, u) {
  const t = u.t, a = u.m('l18', 0), b = u.m('l18', 1), d = u.m('l18', 2), s0 = a + .85, s1 = Math.max(s0 + .7, b - .1), S = seq(t, s0, s1, 18, .36), P = [...CROWD.map(q => [q[0], q[1], q[2]]), ['girl', 466, 1.42]], got = z => [...Array(18).keys()].some(j => (j + 3) % 4 === z && S(j) >= 1), all = t > d;
  A.wall(c); CROWD.forEach(([w, x, s], z) => { const m = got(z); who(c, w, { x, y: 556, s, t, seed: z + 1, mood: m ? 'happy' : 'calm', look: [0, m ? 0 : .6], handL: all ? [-44, -112] : [-28, -92], handR: [14, -98], itemR: m ? sack : undefined }); });
  boss(c, t, { mood: t > b ? 'happy' : 'smile', look: [.7, .5] }); table(c); thermo(c, 420, 196, 9.2, 3, { w: 20, m: 4, fs: 26 }); degTag(c, 318, 166, 3, { c: COLD });
  tray(c, TX, TR, 19, { put: seq(t, a - 1, a - .25, 19, .3), sold: j => j < 18 ? S(j) : 0, to: j => { const z = (j + 3) % 4; return z > 2 ? [480, 650] : [CROWD[z][1] + 16, 424]; } });
  const m = got(3); who(c, 'girl', { x: 466, y: 772, s: 1.42, t, mood: m ? 'happy' : 'calm', look: [m ? 0 : -.8, .1], handL: all ? [-46, -108] : [-30, -74], handR: [16, -82], itemR: m ? sack : undefined });
  lab(c, TX, 752, "19", { s: pop(t, a) * (1 - seg(t, s0 - .1, s0 + .1)), fs: 44, c: WARM }); lab(c, TX, 752, "1 left", { s: pop(t, Math.max(b, s1 + .3)), fs: 40, c: CREAM }); if (t > d) stars(c, 466, 640, t, d + .1, 56, 80); } });

// ---------- 점, 선, 식, 그리고 이름 ----------
add({ id: 'name', lines: ['l19', 'l20'], tr: 'push', pre: .6, gap: 1.4, post: 3.8, sfx: s => [['pop', s.m('l19', 0), .5], ['pen', s.m('l19', 1), .6], ['whoosh', s.m('l19', 2) - .1, .3], ['pop', s.m('l20', 0), .5], ['tada', s.m('l20', 1), .9]], draw(c, u) { A.slide(c, clamp((u.t - u.a('l20') + .5) / .42), () => fitPic(c, u), () => namePic(c, u)); } });
function fitPic(c, u) {
  const t = u.t, a = u.m('l19', 0), b = u.m('l19', 1), e = u.m('l19', 2); axes(c, 1); fitLine(c, seg(t, b - .2, b + .5), 6 + 4 * A.pulse(t, e - .5, .8)); DATA.forEach((d, i) => dot(c, d, bump(t, a + i * .1, .5, .4)));
  const k = seg(t, e - .15, e + .5); if (k > 0) formula(c, lerp(PX(6), 270, k), lerp(PY(13) - 30, FY, k), { s: lerp(.2, 1, k) }); }
function namePic(c, u) {
  const t = u.t, a = u.m('l20', 0), N = u.m('l20', 1), k = seg(t, N + .5, N + .9), on = lerp(.35, 1, seg(t, N + 1.8, N + 2.2)); A.wall(c);   // 이름과 풀이가 나올 때까지 아래 그림은 흐리게
  who(c, 'boss', { x: 224, y: 604, s: 1.12, t, mood: t > N ? 'happy' : 'smile', look: [0, -.7], handL: [-62, -106], handR: [62, -106] }); desk(c, 522, 270);
  alpha(c, on, () => { thermo(c, 62, 710, 18, 3, { w: 28, m: 4 }); degTag(c, 184, 712, 3, { fs: 40, c: COLD }); tray(c, 404, 512, 19); lab(c, 404, 768, "About 19", { fs: 32, c: WARM }); }); arrow(c, 146, 630, 254, 630, seg(t, N + 2.2, N + 2.7), GRN, 16);
  if (t > N) { line(c, [[270, 160], [270, 206]], INK, 15); line(c, [[270, 160], [270, 206]], C.goldL, 6); } formula(c, 270, 206, { s: bump(t, a, .05, .5) });
  if (t > N) at(c, 270, 124, pop(t, N, .35), 0, () => { text(c, 'Regression', 0, -44, { s: 73, w: 900, c: C.goldL, line: INK, lw: 17 }); text(c, 'Equation', 0, 25, { s: 73, w: 900, c: C.goldL, line: INK, lw: 17 }); text(c, 'Regression', 0, -44, { s: 73, w: 900, c: C.goldL }); }); alpha(c, k, () => { rect(c, 28, 290, 484, 50, 12, CREAM, INK, 4.5); text(c, "Formula for the best-fitting line", 270, 316, { s: 29, w: 900 }); }); }

(window.QS ??= {})['E11'] = { name: "How many should he make?", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E11, window.QS_TIME.E11), s = pl.shots.find(x => x.id === 'why'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 11', 540, 220); fit("How many should", 366, 124, '#33291f'); fit("he make?", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -192); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.35); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Regression equation", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'why'], ['night', 'why', 'temp', { gain: .5 }], ['think', 'temp', 'record'], ['warm', 'record', 'next'], ['bright', 'next', 'name', { gain: .7 }], ['outro', 'name', 'end']],
  poster: c => { whyPic(c, 2, { look: [0, -.4], same: 0, q: 0 }); title(c); } };
})();

(window.QS_TIME??={})["E11"]={"l1":{"d":5.921,"m":[2.64,4.58,5.921],"k":[0.07,1.15,3.72],"e":"03795027998777766300000256630016762015544300000000000196156114878887773146662221277520587740003841116620000354102232110"},"l2":{"d":4.855,"m":[2.31,3.38,4.855],"k":[0.93,2.68,3.42],"e":"02758876366566543223566653624664433332000000000243300068979952555542322255555554456455320033333200"},"l3":{"d":3.654,"m":[1.93,3.654],"k":[1.27,3.18],"e":"02414438988699877523665345420133223321244431111235675433221114423333334320"},"l4":{"d":2.773,"m":[2.16,2.773],"k":[0.41,2.41],"e":"03856624422788887775766535545564420000000000137689985320"},"l5":{"d":2.934,"m":[1.7,2.934],"k":[1.16,1.74],"e":"02888976876530057278604213894515512686773112663455355664310"},"l6":{"d":4.452,"m":[2.41,4.452],"k":[0.28,1.65,2.84,3.7],"e":"038822399634865442112454322676534346542000000000035655555787863444442210013577774018975310"},"l7":{"d":3.158,"m":[2.54,3.158],"k":[0.07,1.37,2.76],"e":"0138997531587666763234443024454311344434332100000000455765344310"},"l8":{"d":2.204,"m":[1.33,2.204],"k":[0.23,1.54],"e":"036557887877798641000000000076978732555665420"},"l9":{"d":4.857,"m":[2.64,4.857],"k":[0.85,3.06,3.95],"e":"00298940065187002698656665124430144323333211100000000378865466555445554333332015665414233334443210"},"l10":{"d":4.93,"m":[2.4,4.93],"k":[0.85,2.83,4.4],"e":"038899972488888765777666645421126665320000000000005612310056783257676663100000027766621002444133210"},"l11":{"d":2.851,"m":[1.31,2.851],"k":[0.69,1.48,2.28],"e":"0276997228766612774312333115655665651147764213521046643200"},"l12":{"d":3.178,"m":[1.48,3.178],"k":[0.62,1.94,2.68],"e":"0178763003885586652000000000000763577643899868871015653110443320"},"l13":{"d":5.571,"m":[1.63,3.42,5.571],"k":[0.07,1.67,3.46],"e":"0129964566553124444443345431000000225887663544224432344432000000000000577875531278996210000000332578844414666310"},"l14":{"d":4.298,"m":[1.98,4.298],"k":[0.57,2.02,3.55],"e":"01749983122247740034444443100026562359863466655111013565023445555443000033025544443331"},"l15":{"d":5.81,"m":[2.11,4.19,5.81],"k":[1.21,2.36,4.23],"e":"037158898867777766663344200576653221000000006764169744134442000000000730340169987765487201344445556665434211135643210"},"l16":{"d":2.603,"k":[0.07,1.32],"e":"02789321497664210064256210267545325765223663113322100"},"l17":{"d":3.891,"m":[1.66,3.891],"k":[0.44,2.43],"e":"026392002389788744520255554455431145554022278967378886100000000244553114432110"},"l18":{"d":4.362,"m":[2.08,3.29,4.362],"k":[0.82,2.12,3.56],"e":"0028874100003898884587434443322000000000003579721267776654334430145554446559555420456641"},"l19":{"d":3.813,"m":[2.27,3.813],"k":[0.07,0.94,3.26],"e":"02839986112785366543167420065544566644320000005864589876664574675302787874320"},"l20":{"d":2.696,"m":[1.44,2.696],"k":[0.07,1.48],"e":"016840079987554432321126664213453214764134420145422211"}};
