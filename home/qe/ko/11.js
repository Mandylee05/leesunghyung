/* 쉬운 편 11편 이야기: 내일은 붕어빵을 몇 개 구워야 할까요? (회귀식) */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: '붕어빵 가게 사장님은,|붕어빵을 *남지도*/*모자라지도 않게*|굽고 싶습니다.', say: '붕어빵 가게 사장님은, 붕어빵을 ^남지도 ^모자라지도 않게 ^굽고 싶습니다.' },
  l2: { w: 'n', t: '그래서 *저녁 한 시간* 동안/팔 붕어빵을,|날마다 *같은 개수*로/미리 구워 둡니다.', say: '그래서 저녁 ^한 시간 동안 팔 붕어빵을, ^날마다 ^같은 개수로 미리 구워 둡니다.' },
  l3: { w: 'n', t: '그런데 어떤 날은/붕어빵이 *남고*,|어떤 날은/*모자랍니다.*', say: '그런데 어떤 날은 붕어빵이 ^남고, 어떤 날은 ^모자랍니다.' },
  l4: { w: 'n', t: '날마다 *똑같은 개수*를/굽는데, 왜 그럴까요?', say: '날마다 ^똑같은 개수를 굽는데, ^왜 그럴까요?' },
  l5: { w: 'n', t: '날마다, *기온*이/달랐기 때문입니다.', say: '날마다, ^기온이 ^달랐기 때문입니다.' },
  l6: { w: 'n', t: '*추운 날*에는 붕어빵이/*많이* 팔리고,|*따뜻한 날*에는/*적게* 팔립니다.', say: '^추운 날에는 붕어빵이 ^많이 팔리고, ^따뜻한 날에는 ^적게 팔립니다.' },
  l7: { w: 'n', t: '사장님도, *추우면*/*잘 팔린다*는 것은|알고 있었습니다.', say: '사장님도, ^추우면 ^잘 팔린다는 것은 ^알고 있었습니다.' },
  l8: { w: 'n', t: '하지만 *몇 개나*/더 팔리는지는,|몰랐습니다.', say: '하지만 ^몇 개나 더 팔리는지는, ^몰랐습니다.' },
  l9: { w: 'n', t: '그래서 남으면 *버리고*,|모자라면 손님을 그냥/*돌려보냈습니다.*', say: '그래서 남으면 ^버리고, ^모자라면 손님을 그냥 ^돌려보냈습니다.' },
  l10: { w: 'n', t: '사장님은 *몇 개나*/팔리는지 알아보려고,|닷새 동안 *넉넉히*/구웠습니다.', say: '사장님은 ^몇 개나 팔리는지 알아보려고, ^닷새 동안 ^넉넉히 구웠습니다.' },
  l11: { w: 'n', t: '그리고 그날의 *기온*과/*팔린 개수*를 적었습니다.', say: '그리고 그날의 ^기온과 ^팔린 개수를 ^적었습니다.' },
  l12: { w: 'n', t: '그다음 종이에, 하루에/*점을 하나씩* 찍었습니다.', say: '그다음 ^종이에, 하루에 ^점을 하나씩 ^찍었습니다.' },
  l13: { w: 'n', t: '*추운 날은 왼쪽*에,/*따뜻한 날은 오른쪽*에,|*많이 팔릴수록 높이*/찍었습니다.', say: '^추운 날은 왼쪽에, ^따뜻한 날은 오른쪽에, ^많이 팔릴수록 높이 찍었습니다.' },
  l14: { w: 'n', t: '그러자 점들이/*비스듬히* 내려가서,|그 사이로 *곧은 선*을/하나 그었습니다.', say: '그러자 점들이 ^비스듬히 내려가서, 그 사이로 ^곧은 선을 하나 ^그었습니다.' },
  l15: { w: 'n', t: '이 선을 *계산식*으로 적으면,|*기온*만 넣어도/*몇 개 팔릴지* 나옵니다.', say: '이 선을 ^계산식으로 적으면, ^기온만 넣어도 ^몇 개 팔릴지 나옵니다.' },
  l16: { w: 'n', t: '다음 날 기온은,/*3도*였습니다.', say: '^다음 날 기온은, ^삼 도였습니다.' },
  l17: { w: 'n', t: '식에 *3도*를 넣으니,|*19개쯤* 팔린다고/나왔습니다.', say: '식에 ^삼 도를 넣으니, ^열아홉 개쯤 팔린다고 나왔습니다.' },
  l18: { w: 'n', t: '그만큼 구웠더니,|남는 것도 모자란 것도/*거의 없었습니다.*', say: '그만큼 ^구웠더니, ^남는 것도 ^모자란 것도 거의 없었습니다.' },
  l19: { w: 'n', t: '이렇게 점들에/*가장 잘 맞는 선*을 찾아서,|*식*으로 나타냈습니다.', say: '이렇게 ^점들에 가장 잘 맞는 ^선을 찾아서, ^식으로 나타냈습니다.' },
  l20: { w: 'n', t: '이 식을,/*회귀식*이라고 부릅니다.', say: '이 ^식을, ^회귀식이라고 부릅니다.' },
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
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };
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
  for (let i = 0; i <= 12; i++) { const big = i % m === 0; if (!big && i % (o.n || 2)) continue; line(c, [[x + w / 2 + 6, y0 - i * u], [x + w / 2 + (big ? 19 : 14), y0 - i * u]], INK, big ? 4 : 3); if (big) text(c, i + '', x + w / 2 + 24, y0 - i * u + 1, { s: o.fs || 25, w: 900, a: 'left' }); }
}
const degTag = (c, x, y, d, o = {}) => lab(c, x, y, d + ' ℃', { fs: 38, w: d > 9 ? 124 : 104, ...o });
const flake = (c, x, y, s, rot = 0) => at(c, x, y, s, rot, () => { for (const [cl, w] of [[INK, 13], ['#f4faf3', 6]]) for (let i = 0; i < 3; i++) at(c, 0, 0, 1, i * Math.PI / 3, () => { line(c, [[0, -40], [0, 40]], cl, w); for (const k of [-1, 1]) line(c, [[-13, k * 33], [0, k * 21], [13, k * 33]], cl, w); }); });
const sun = (c, x, y, r) => { for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2; line(c, [[x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4], [x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75]], '#d99a3c', 6); } circ(c, x, y, r, '#ffdc8c', INK, 5); };
const boss = (c, t, o) => who(c, 'boss', { x: 112, y: 556, s: 1.42, t, handL: [-44, -84], handR: [44, -84], ...o });
const clock67 = (c, x, y, r) => { circ(c, x, y, r, CREAM, INK, 6); c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .82, Math.PI / 2, Math.PI / 2 + TAU / 12); c.closePath(); c.fillStyle = C.gold; c.fill(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(c, [[x + Math.sin(a) * r * .72, y - Math.cos(a) * r * .72], [x + Math.sin(a) * r * .84, y - Math.cos(a) * r * .84]], INK, i % 3 ? 2.5 : 4.5); } line(c, [[x, y], [x, y - r * .64]], INK, 5); line(c, [[x, y], [x, y + r * .46]], RED, 7); circ(c, x, y, 5, INK, null); };
const cal = (c, x, y, s, k = 0) => { rect(c, x - 52, y - 50, 104, 112, 10, CREAM, INK, 5.5); rect(c, x - 52, y - 50, 104, 26, 8, RED, INK, 5.5); for (const q of [-24, 24]) line(c, [[x + q, y - 60], [x + q, y - 42]], INK, 6); text(c, s, x, y + 20, { s: 58, w: 900 }); if (k > 0 && k < 1) at(c, x, y - 24, [1, 1 - k], 0, () => rect(c, -52, 0, 104, 86, 4, '#efe8d2', INK, 5)); };
const sack = c => A.bag(c, .72, 'happy');
const title = c => { text(c, '내일은 붕어빵을', 270, 86, { s: 46, w: 900, c: CREAM, line: INK, lw: 14 }); text(c, '몇 개 구워야 할까요?', 270, 148, { s: 52, w: 900, c: C.goldL, line: INK, lw: 16 }); };
const shots = [], add = s => shots.push(s), TX = 270, TR = 484, LY = 706, LX = 137, RX = 403;

// ---------- 목적: 손님 한 사람에 붕어빵 하나씩, 딱 맞게 ----------
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1, sfx: s => [['pop', s.m('l1', 0), .6], ['pop', s.m('l1', 1), .6], ['ding', s.m('l1', 2), .7]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), b = u.m('l1', 1), e = u.m('l1', 2), G = [['kid', -124, 1.06], ['lady', 0, .9], ['man', 124, .9]], K = i => pop(t, 1.35 + i * .2), Q = i => pop(t, a + i * .12), S = i => seg(t, b + i * .16, b + .4 + i * .16);
  A.wall(c); who(c, 'boss', { x: 270, y: 838, s: 1.56, t, mood: t < a ? 'think' : t < e ? 'smile' : 'happy', look: [0, -.8], handL: [-56, -72], handR: [56, -72] }); A.counter(c, 676);
  const p = pop(t, .95); if (p > 0) { for (const [y, r] of [[458, 9], [477, 6]]) circ(c, 270, y, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 318, p, 0, () => { rect(c, -208, -124, 416, 248, 80, CREAM, INK, 6); c.save(); c.beginPath(); c.roundRect(-205, -121, 410, 242, 78); c.clip();
    G.forEach(([n, x, s], i) => { if (K(i) > 0) who(c, n, { x, y: 150 + (1 - Math.min(1, K(i))) * 110, s, t, seed: i, shadow: 0, mood: S(i) >= 1 ? 'happy' : 'calm', look: [0, S(i) >= 1 ? 0 : -.7], handL: [-20, -78], handR: [20, -78] }); });
    G.forEach(([, x], i) => { if (Q(i) > 0) fishy(c, { x, y: lerp(-62, i ? 92 : 104, S(i)), s: FS * Math.min(1, Q(i)), lw: 1.35, stiff: 1, face: 'happy' }); }); c.restore(); }); }
  if (t > e) stars(c, 270, 318, t, e, 200, 90); title(c); } });

// ---------- 날마다 같은 13개. 어떤 날은 9개가 남고, 어떤 날은 0개 ----------
const CROWD = [['aunt', 250, 1.28], ['man', 340, 1.32], ['student', 432, 1.28]];
add({ id: 'days', lines: ['l2', 'l3'], tr: 'push', pre: .5, gap: .7, post: 1.4, sfx: s => { const f = s.m('l3', 0), g = s.m('l3', 1); return [['pop', s.m('l2', 0), .5], ['paper', s.m('l2', 1), .5], ['paper', s.m('l2', 2), .5], ['paper', s.a('l3') - .3, .5], ['boing', f, .4], ['paper', lerp(f, g, .4), .5], ['sad', g, .5]]; }, draw(c, u) {
  const t = u.t, h = u.m('l2', 0), d2 = u.m('l2', 2), A3 = u.a('l3'), f = u.m('l3', 0), g = u.m('l3', 1), D = [u.m('l2', 1), Math.max(d2, u.m('l2', 1) + .6), A3 - .3, lerp(f, g, .4)], S = .4, i = D.filter(v => t >= v).length, k = i ? clamp((t - D[i - 1]) / S) : 1;
  const sA = seq(t, A3 + .35, Math.max(A3 + .7, f - .45), 4), b0 = D[3] + .3, b1 = Math.max(b0 + .6, g - .35), sB = seq(t, b0, b1, 13, .34), got = (n, s, z, m) => [...Array(n).keys()].some(j => j % m === z && s(j) >= 1);
  const folk = n => () => { if (n === 3) for (const [w, x, q] of [['lady', 312, 0], ['man', 456, 1]]) { const m = got(4, sA, q, 2); who(c, w, { x, y: 556, s: 1.3, t, seed: q + 1, mood: m ? 'happy' : 'calm', look: [-.3, m ? 0 : .6], handL: [-32, -92], handR: [16, -98], itemR: m ? sack : undefined }); }
    if (n === 4) CROWD.forEach(([w, x, s], z) => { const m = got(13, sB, z, 3); who(c, w, { x, y: 556, s, t, seed: z + 1, mood: m ? 'happy' : 'calm', look: [0, m ? 0 : .6], handL: [-28, -92], handR: [14, -98], itemR: m ? sack : undefined }); }); };
  const tr = n => () => { const o = {}; if (n === 0) o.put = seq(t, .5, Math.max(1, h), 13, .3); if (n === 3) { o.sold = j => j < 4 ? sA(j) : 0; o.to = j => [j % 2 ? 470 : 350, 424]; if (t > f) o.face = 'sad'; } if (n === 4) { o.sold = sB; o.to = j => [CROWD[j % 3][1] + 16, 424]; }
    tray(c, TX, TR, 13, o); if (n === 4) { const z = t > b1; who(c, 'girl', { x: 466, y: 772, s: 1.42, t, mood: z ? 'sad' : 'calm', look: [-.8, z ? .4 : .1], handL: z ? [-50, -78] : [-30, -74], handR: z ? [50, -78] : [30, -74] }); }
    if (n === 3) lab(c, TX, LY, '남음', { s: pop(t, f), fs: 42, c: WARM }); if (n === 4) lab(c, TX, LY, '모자람', { s: pop(t, g), fs: 42, c: RED, tc: '#fff6e2' }); };
  A.wall(c); if (i > 2) A.slide(c, k, folk(i - 1), folk(i)); boss(c, t, { mood: i === 3 && t > f || i === 4 && t > b1 ? 'worry' : 'smile', look: [.7, .5] }); table(c); A.slide(c, k, tr(Math.max(0, i - 1)), tr(i));
  if (t > h - .1) { at(c, 284, 112, pop(t, h - .1), 0, () => clock67(c, 0, 0, 52)); lab(c, 284, 198, '저녁 한 시간', { s: pop(t, h), fs: 28 }); } cal(c, 456, 118, '월화수목금'[i], i ? k : 0);
  if (i === 1 && t >= d2 || i === 2) lab(c, TX, LY, '똑같은 개수', { s: pop(t, d2), fs: 38 }); } });

// ---------- 두 날의 쟁반을 나란히. 추운 날은 늘 왼쪽 ----------
function pair(c, t, ring, op = 1) { tray(c, LX, TR, 13, { sold: () => 1, ring }); tray(c, RX, TR, 13, { sold: j => j < 4 ? 1 : 0, ring, face: 'sad' }); alpha(c, op, () => { lab(c, LX, 691, '모자람', { fs: 34, c: RED, tc: '#fff6e2' }); lab(c, RX, 691, '남음', { fs: 34, c: WARM }); }); }
function whyPic(c, t, o) {
  A.wall(c); boss(c, t, { x: 270, y: 564, s: 1.55, mood: 'think', look: o.look, tilt: o.look[0] * .05, handR: [22, -108] }); table(c); pair(c, t, o.ring); lab(c, 270, 751, '구운 개수는 똑같음', { s: o.same, fs: 36, w: 344 });
  if (o.q > 0) { A.mark(c, 104, 250, 1.9 * o.q, -.12, '?'); A.mark(c, 436, 250, 1.9 * o.q, .12, '?'); } }
add({ id: 'why', lines: ['l4'], tr: 'push', pre: .5, post: 1.1, sfx: s => [['pop', s.m('l4', 0), .5], ['boing', s.m('l4', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l4', 0), q = u.m('l4', 1), w = -Math.cos(clamp((t - .5) / Math.max(1, q - .5)) * TAU) * .9; whyPic(c, t, { look: t < q ? [w, .6] : [0, -.4], ring: i => seg(t, a + i * .085, a + i * .085 + .2) * (1 - seg(t, q + .3, q + .7)), same: pop(t, a), q: pop(t, q) }); } });

// ---------- 같은 쟁반 위로 두 날의 하늘이 열린다: 온도계, 그리고 손님 ----------
const ROWS = [[4, 380], [6, 402], [6, 422], [6, 442]], NAMES = ['man', 'aunt', 'student', 'lady'];
function folkIn(c, x, y0, n, t, a, warm) { let q = 0; const R = warm ? [[4, 414]] : ROWS; for (const [m, y] of R) for (let j = 0; j < m; j++, q++) { const k = out(clamp((t - a - q * (warm ? .12 : .035)) / .4)), X = x + (m === 4 ? (warm ? (j - 1.5) * 42 : 34 + (j - 1.5) * 38) : (j - 2.5) * 39); if (k > 0 && q < n) who(c, NAMES[(q * 3 + (y % 5)) % 4], { x: X, y: y + (1 - k) * 170, s: .42, t, seed: q, shadow: 0, mood: q % 3 ? 'smile' : 'happy', handL: [-30, -70], handR: [30, -70] }); } }
function sky(c, x, cold, k, t, f) {
  const L = x - 125, W = 250; c.save(); c.beginPath(); c.roundRect(L, 84, W, 348, 16); c.fillStyle = mix('#efe6cd', cold ? '#a9c0b0' : '#f8dfa6', k); c.fill(); c.clip(); f(); c.restore(); rect(c, L, 84, W, 348, 16, null, INK, 6); }
add({ id: 'temp', lines: ['l5', 'l6'], tr: 'push', pre: .6, gap: .7, post: 1.5, sfx: s => [['pop', s.a('l5') - .1, .5], ['slide', s.m('l5', 1), .5], ['ding', s.m('l5', 1) + .7, .5], ['wind', s.m('l6', 0), .3, 1.4], ['murmur', s.m('l6', 1) - .2, .4, 1.2], ['pop', s.m('l6', 2), .5]], draw(c, u) {
  const t = u.t, a = u.m('l5', 0), b = u.m('l5', 1), cd = u.m('l6', 0), mu = u.m('l6', 1), wm = u.m('l6', 2), fe = u.m('l6', 3), k = seg(t, b, b + .7); A.wall(c); table(c);
  for (const [x, cold, deg, g] of [[LX, 1, 2, cd], [RX, 0, 10, wm]]) { const e = seg(t, g, g + .4), p = pop(t, u.a('l5') - .15); sky(c, x, cold, e, t, () => {
      if (cold && e > 0) alpha(c, e, () => { for (let i = 0; i < 34; i++) circ(c, x - 125 + (rnd(i) * 250 + Math.sin(t + i) * 8 + 250) % 250, 66 + (rnd(i + 50) * 366 + t * (28 + rnd(i + 9) * 22)) % 366, 2.6 + rnd(i + 3) * 2.4, '#fbfdf8', null); });
      if (e > 0) at(c, x + 46, 235, e, 0, () => cold ? flake(c, 0, 0, .74) : sun(c, 0, 0, 24));
      if (p > 0) at(c, x - 94, 264, Math.min(1, p), 0, () => thermo(c, 0, 0, 10.4, lerp(6, deg, k), { w: 22, fs: 24 }));
      folkIn(c, x, 0, cold ? 22 : 4, t, (cold ? Math.min(mu - .5, g + .5) : Math.min(fe - .4, g + .4)), !cold); });
    degTag(c, x + 48, 156, deg, { s: pop(t, b + .6) }); lab(c, x, 84, cold ? '추운 날' : '따뜻한 날', { s: pop(t, g), fs: 30, w: cold ? 124 : 152, c: cold ? COLD : WARM }); }
  pair(c, t, null, 1 - .7 * seg(t, cd - .2, cd + .1) * (1 - seg(t, fe + .8, fe + 1.1))); } });

// ---------- 아는 것은 '많이', 모르는 것은 '몇 개?' ----------
const FIVE = [[0, -44], [40, -44], [80, -44], [20, 12], [60, 12]], thinkCard = (c, x, y, k, f) => { if (k > 0) at(c, x, y, k, 0, () => { rect(c, -118, -130, 236, 260, 22, CREAM, INK, 6); f(); }); };
add({ id: 'know', lines: ['l7', 'l8'], tr: 'push', pre: .5, gap: .5, post: 1.1, sfx: s => [['pop', s.m('l7', 0), .5], ['pop', Math.max(s.m('l7', 0) + .7, s.m('l7', 1)), .5], ['ding', s.m('l7', 2), .6], ['pop', s.m('l8', 0), .5], ['boing', s.m('l8', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l7', 0), b = Math.max(a + .7, u.m('l7', 1)), e = u.m('l7', 2), g = u.m('l8', 0), h = u.m('l8', 1), un = t > g - .2; A.plain(c, '#cfdccb', '#8fa693');
  who(c, 'boss', { x: 270, y: 948, s: 2.1, t, mood: un ? 'think' : t > b ? 'happy' : 'smile', look: [un ? .8 : -.7, -.7], tilt: un ? .07 * seg(t, g - .2, g + .3) : 0, handL: [-46, -66], handR: un ? [24, -106] : [46, -66] }); desk(c, 744, 52);
  for (const [x, k] of [[-1, pop(t, a - .1)], [1, pop(t, g - .1)]]) if (k > 0) for (const [d, y, r] of [[78, 440, 9], [62, 463, 6]]) circ(c, 270 + x * d, y - 30, r * Math.min(1, k), CREAM, INK, 4.5);
  thinkCard(c, 142, 250, pop(t, a - .1), () => { const k = pop(t, b); flake(c, k > 0 ? lerp(0, -64, Math.min(1, k)) : 0, -34, .86); if (k > 0) { FIVE.forEach(([x, y], i) => { const q = pop(t, b + i * .07); if (q > 0) fishy(c, { x: x + 6, y: y + 6, s: FS * q, lw: 1.35, stiff: 1, face: 'happy' }); }); at(c, 0, 78, k, 0, () => text(c, '많이', 0, 0, { s: 62, w: 900, c: '#4d7a58' })); } });
  if (t > e) at(c, 238, 136, pop(t, e), 0, () => { circ(c, 0, 0, 27, GRN, INK, 5); line(c, [[-12, 0], [-3, 10], [13, -10]], '#fffdf0', 8); });
  thinkCard(c, 398, 250, pop(t, g - .1), () => { flake(c, -64, -34, .86); alpha(c, .32, () => FIVE.forEach(([x, y]) => fishy(c, { x: x + 6, y: y + 6, s: FS, lw: 1.35, stiff: 1, face: 'happy' }))); at(c, 46, -38, bump(t, h, .14, .5), 0, () => text(c, '?', 0, 0, { s: 124, w: 900, c: C.lamp, line: INK, lw: 14 })); text(c, '몇 개?', 0, 78, { s: 58, w: 900, c: RED }); }); } });

// ---------- 남으면 버리고, 모자라면 돌려보낸다 ----------
const BX = 456, bin = (c, x, y) => { alpha(c, .16, () => circ(c, x, y, [70, 9], INK, null)); at(c, x, y, 1, 0, () => { path(c, 'M-58 -128L58 -128L46 0L-46 0Z', '#8d9a8b', INK, 6); for (const k of [-26, 0, 26]) line(c, [[k, -108], [k * .82, -18]], '#66756a', 6); rect(c, -66, -142, 132, 20, 9, '#a5b1a2', INK, 6); }); };
add({ id: 'loss', lines: ['l9'], tr: 'push', pre: .6, post: 1.1, sfx: s => { const a = s.m('l9', 0), b = s.m('l9', 1); return [['whoosh', a - .1, .3], ['thud', a + .35, .4], ['thud', a + .75, .3], ['paper', b - .3, .5], ['step', s.m('l9', 2) + .1, .5], ['step', s.m('l9', 2) + .5, .5], ['sad', s.m('l9', 2) + .2, .4]]; }, draw(c, u) {
  const t = u.t, a = u.m('l9', 0), b = u.m('l9', 1), d = u.m('l9', 2), M = b - .35, s9 = seq(t, a - .25, Math.max(a + .3, M - .5), 9, .42), w = clamp((t - d + .45) / 2.4), X = w * 230;
  A.wall(c); boss(c, t, { x: 150, mood: 'sad', look: [.8, .5] }); table(c); cal(c, 456, 118, t < M ? '목' : '금', t < M ? 0 : clamp((t - M) / .4));
  A.slide(c, clamp((t - M) / .42), () => { tray(c, 150, TR, 13, { sold: j => j < 4 ? 1 : s9(j - 4), to: () => [BX, 640], face: 'sad', fly: 'sad' }); bin(c, BX, 778); lab(c, 150, LY, '버림', { s: pop(t, a), fs: 42, c: RED, tc: '#fff6e2' }); },
    () => { tray(c, 150, TR, 13, { sold: () => 1 }); lab(c, 150, LY, '모자람', { fs: 42, c: RED, tc: '#fff6e2' }); const wk = w > 0 && w < 1 ? { walk: w * 3.4 } : {}; who(c, 'girl', { x: 412 + X, y: 772, s: 1.42, t, seed: 2, mood: 'sad', look: [w > 0 ? .7 : -.6, .4], ...wk, handL: [-42, -60], handR: [42, -60] }); }); } });

// ---------- 닷새 동안 25개씩 굽고, 기온과 팔린 개수를 적는다 ----------
const NX = 24, NW = 492, NH = 48, CO = [118, 352], RowY = i => 147 + i * NH;
function book(c, rows, o = {}) {
  rect(c, NX, 66, NW, 304, 14, CREAM, INK, 6); rect(c, NX + 3, 69, NW - 6, 49, 11, '#dfe8d8', null); line(c, [[NX, 119], [NX + NW, 119]], INK, 5); line(c, [[206, 68], [206, 368]], INK, 4); text(c, '기온(℃)', 115, 94, { s: 31, w: 900 }); text(c, '팔린 개수(한 시간)', 361, 94, { s: 31, w: 900 });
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
    lab(c, X, 742, N + '개 팔림', { s: pop(t, dn, .2), fs: 38, w: 190, c: CREAM, tc: RED }); };
  c.save(); c.beginPath(); c.rect(0, 395, THX - 20, 392); c.clip(); A.slide(c, k, one(Math.max(0, day - 1)), one(day)); c.restore();   // 온도계 자리는 지나가지 않게
  alpha(c, 1 - off, () => who(c, 'boss', { x: MX - off * 46, y: 780, s: 1.04, t, mood: t < big ? 'think' : 'happy', look: [-.4, -.7], handL: [-50, -84], handR: [42, -66] }));
  at(c, MX, 458, pop(t, five), 0, () => cal(c, 0, 0, '월화수목금'[day], day ? k : 0));
  thermo(c, THX, 690, 19, lerp(DATA[Math.max(0, day - 1)][0], DATA[day][0], day ? seg(t, T0 + .3, T0 + .65) : 1), { w: 26, m: 2, n: 1 });
  // 첫날: 온도계의 수와 쟁반의 수가 공책으로 옮겨 간다
  const m1 = seg(t, g - .2, g + .3), m2 = seg(t, n - .2, n + .3); if (m1 > 0 && m1 < 1) degTag(c, lerp(THX, 115, m1), lerp(652, RowY(0), m1), 2, { fs: 36 }); if (m2 > 0 && m2 < 1) lab(c, lerp(X, 361, m2), lerp(742, RowY(0), m2), '22개', { fs: 38, tc: RED }); } });

// ---------- 그래프. l12~l15, l17, l19 가 모두 같은 자리 ----------
const PX = v => 86 + 35 * v, PY = n => 640 - 17 * n, UNDER = 714;
function axes(c, k = 1, o = {}) {
  A.paper(c); if (k <= 0) return; const X = lerp(PX(0), 516, k), Y = lerp(PY(0), 208, k);
  alpha(c, k, () => { for (let n = 5; n <= 25; n += 5) line(c, [[PX(0), PY(n)], [506, PY(n)]], '#d3dac4', 3); });
  line(c, [[PX(0), Y], [PX(0), PY(0)], [X, PY(0)]], INK, 6);
  alpha(c, seg(k, .5, 1), () => { for (let n = 0; n <= 25; n += 5) { line(c, [[PX(0) - 8, PY(n)], [PX(0), PY(n)]], INK, 4); text(c, n + '', PX(0) - 14, PY(n) + 1, { s: 27, w: 900, a: 'right' }); } for (let v = 0; v <= 12; v += 2) { line(c, [[PX(v), PY(0)], [PX(v), PY(0) + 8]], INK, 4); if (v) text(c, v + '', PX(v), PY(0) + 27, { s: 27, w: 900 }); }
    alpha(c, 1 - 2 * (o.hi || 0), () => text(c, '팔린 개수(한 시간)', 94, 193, { s: 28, w: 900, a: 'left' })); text(c, '기온(℃)', 278, UNDER, { s: 30, w: 900 }); });
  lab(c, 108, UNDER, '추운 날', { fs: 30, c: COLD, s: k * (o.cs || 1) }); lab(c, 442, UNDER, '따뜻한 날', { fs: 30, c: WARM, s: k * (o.ws || 1) });
}
const dot = (c, [v, n], k = 1, r = 9.5) => { if (k > 0) circ(c, PX(v), PY(n), r * k, RED, INK, 4); };
const dash = (c, pts, col, w = 5) => { c.save(); c.setLineDash([9, 9]); line(c, pts, col, w); c.restore(); };
const fitLine = (c, k, w = 6) => { if (k <= 0) return; const v = lerp(2, 10, k); line(c, [[PX(2), PY(F(2))], [PX(v), PY(F(v))]], INK, w + 3.5); line(c, [[PX(2), PY(F(2))], [PX(v), PY(F(v))]], GRN, w); };
const pencil = (c, x, y, op = 1) => alpha(c, op, () => at(c, x, y, 1, 1.2, () => { path(c, 'M0 0L-9 -20L9 -20Z', '#f3d6a4', INK, 4); path(c, 'M-9 -20L-9 -84L9 -84L9 -20Z', C.gold, INK, 4.5); path(c, 'M-9 -84L-9 -98L9 -98L9 -84Z', '#dd9a86', INK, 4.5); path(c, 'M0 0L-3.4 -8L3.4 -8Z', INK, null, 0); }));
// 식. 카드 위쪽 가운데가 (x, y). slot: '기온' 또는 수, hole: 빈칸이 된 정도, ans: 둘째 줄이 나온 정도
function formula(c, x, y, o = {}) {
  const fs = 41, T = { s: fs, w: 900, a: 'left' }; c.save(); c.font = `900 ${fs}px "Gothic A1","Noto Sans KR",sans-serif`; const w1 = c.measureText('팔릴 개수').width, w2 = c.measureText(' = ').width, w3 = c.measureText('25 - 2 × ').width; c.restore(); const sw = 100, W = w1 + w2 + w3 + sw, L = -W / 2;
  at(c, x, y, o.s ?? 1, 0, () => { const h = 64 + 37 * (o.ans || 0); rect(c, L - 14, 0, W + 28, h, 16, CREAM, GRN, 7); if (o.left) alpha(c, o.left, () => rect(c, L - 6, 7, w1 + 12, 50, 10, WARM, null)); text(c, '팔릴 개수', L, 34, T); text(c, '=', L + w1 + w2 / 2, 34, { s: fs, w: 900 }); text(c, '25 - 2 ×', L + w1 + w2, 34, T);
    const sx = L + w1 + w2 + w3 + sw / 2, k = o.hole || 0; if (k > 0) alpha(c, k, () => { rect(c, sx - sw / 2 + 1, 6, sw - 2, 52, 10, o.full ? '#ffe9dd' : '#fff3cf', null); c.save(); c.setLineDash(o.full ? [] : [9, 8]); rect(c, sx - sw / 2 + 1, 6, sw - 2, 52, 10, null, RED, 4.5); c.restore(); }); if (o.slot !== '') text(c, o.slot || '기온', sx - 9 * (1 - k), 34, { s: o.slot && o.slot !== '기온' ? 46 : fs, w: 900, c: k > .5 ? RED : INK });
    if (o.ans > 0) alpha(c, o.ans, () => { text(c, '=', L + w1 + w2 / 2, 78, { s: fs, w: 900 }); at(c, L + w1 + w2 + 32, 78, o.as || 1, 0, () => text(c, '19', 0, 0, { s: 48, w: 900, c: RED })); }); });
  return x + (L + w1 + w2 + w3 + sw / 2);
}
const FY = 60, SLOTX = 466;
add({ id: 'graph', lines: ['l12', 'l13', 'l14', 'l15'], tr: 'push', pre: .6, gap: .8, post: 1.5, sfx: s => { const e = s.b('l13'); return [['pen', s.m('l12', 0), .5], ['stamp', s.m('l12', 2), .5], ['stamp', s.m('l13', 1) + 1.05, .5], ...[0, 1, 2].map(i => ['pop', dotAt(s, i + 2), .6]), ['slide', s.m('l14', 1) - .2, .4], ['pen', s.m('l14', 2), .7], ['whoosh', s.m('l15', 0) - .1, .3], ['pop', s.m('l15', 1), .5], ['ding', s.m('l15', 2), .6]]; }, draw(c, u) {
  const t = u.t, pa = u.m('l12', 0), L = u.m('l13', 0), R = u.m('l13', 1), H = u.m('l13', 2), sl = u.m('l14', 0), ru = u.m('l14', 1), dr = u.m('l14', 2), eq = u.m('l15', 0), te = u.m('l15', 1), cn = u.m('l15', 2);
  const hi = seg(t, H, H + .3) * (1 - seg(t, u.b('l13') + .2, u.b('l13') + .5));   // 많이 팔릴수록 높이: 세로축 바로 옆에서 위로
  axes(c, seg(t, .3, pa + .2), { hi, cs: bump(t, L, .14, .6), ws: bump(t, R, .14, .6) });
  if (hi > .5) alpha(c, hi * 2 - 1, () => { arrow(c, 111, PY(3), 111, PY(23), seg(t, H, H + .8), '#8fb596', 9); lab(c, 176, 188, '많이 팔림', { fs: 30, c: CREAM, w: 164 }); });
  // 비스듬히 내려가는 모양
  const ba = seg(t, sl, sl + .3) * (1 - seg(t, ru - .1, ru + .3)); if (ba > 0) alpha(c, ba * .5, () => { const k = seg(t, sl, sl + .8), a = [PX(1.3), PY(F(1.3))], b = [PX(10.9), PY(F(10.9))]; line(c, [a, [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]], '#f0c04e', 76); });
  // 곧은 자
  const ri = seg(t, ru - .25, ru + .3), ro = seg(t, dr + .8, dr + 1.2); if (ri > 0 && ro < 1) { const q = clamp((t - ru - .1) / Math.max(.5, dr - ru - .15)), wob = Math.cos(q * 8) * .13 * (1 - q), th = Math.atan2(PY(5) - PY(21), PX(10) - PX(2)); alpha(c, ri * (1 - ro), () => at(c, PX(6), PY(13), 1, th + wob, () => { c.translate(-(1 - ri) * 60, (1 - ri) * 80 + ro * 60); rect(c, -262, 3, 524, 46, 5, '#ecd29a', INK, 4.5); for (let i = 0; i < 26; i++) line(c, [[-250 + i * 20, 6], [-250 + i * 20, i % 5 ? 15 : 24]], C.woodD, 3); })); }
  const kl = seg(t, dr, dr + .7, v => v); fitLine(c, kl, 6 + 4 * A.pulse(t, eq - .5, .8));
  // 점 찍기: 기온만큼 옆으로 가고, 팔린 개수만큼 올라간다
  DATA.forEach((d, i) => { const T = i ? dotAt(u, i) : u.m('l12', 2), v = i < 2 ? 1.1 : .5, s = T - v, kx = seg(t, s, s + v * .45), ky = seg(t, s + v * .5, T); if (t > s && t < T + .5) alpha(c, 1 - seg(t, T + .2, T + .5), () => { dash(c, [[PX(0), PY(0)], [PX(d[0] * kx), PY(0)]], RED, 7); if (ky > 0) dash(c, [[PX(d[0]), PY(0)], [PX(d[0]), PY(d[1] * ky)]], RED, 5); }); dot(c, d, pop(t, T, .25)); if (i < 2 && t > s && t < T + .5) pencil(c, PX(d[0] * kx), PY(d[1] * ky), 1 - seg(t, T + .25, T + .5)); });
  for (const [T, i] of [[L, 0]]) { const k = clamp((t - T) / .8); if (k > 0 && k < 1) alpha(c, 1 - k, () => circ(c, PX(DATA[i][0]), PY(DATA[i][1]), 14 + k * 30, null, RED, 5)); }
  if (kl > 0 && kl < 1) pencil(c, PX(lerp(2, 10, kl)), PY(F(lerp(2, 10, kl))));
  // 위의 줄: 공책에서 옮겨 온 하루치
  const n = DATA.filter((_, i) => i && t > dotAt(u, i) - (i < 2 ? 1.25 : .55)).length, T = n ? dotAt(u, n) : u.m('l12', 2), v = n < 2 ? 1.1 : .5, fade = 1 - seg(t, sl - .5, sl - .1); if (fade > 0 && t > pa) alpha(c, fade * seg(t, pa, pa + .3), () => { rect(c, 24, 66, 492, 84, 14, CREAM, INK, 5.5); const p1 = t > T - v && t < T - v * .5, p2 = t >= T - v * .5 && t < T + .3; if (p1) rect(c, 30, 72, 214, 72, 10, WARM, null); if (p2) rect(c, 254, 72, 256, 72, 10, WARM, null); line(c, [[249, 68], [249, 148]], INK, 4); text(c, '기온', 92, 109, { s: 32, w: 900 }); text(c, DATA[n][0] + ' ℃', 182, 109, { s: 40, w: 900 }); text(c, '팔린 개수', 338, 109, { s: 32, w: 900 }); text(c, DATA[n][1] + '', 458, 109, { s: 42, w: 900, c: RED }); });
  const k = seg(t, eq - .15, eq + .5); if (k > 0) formula(c, lerp(PX(6), 270, k), lerp(PY(13) - 30, FY, k), { s: lerp(.2, 1, k), hole: seg(t, te, te + .25), left: seg(t, cn, cn + .3) }); } });
// 두 번째 점은 '따뜻한 날' 에 맞추고, 나머지 셋은 '많이 팔릴수록 높이' 를 말하는 동안
function dotAt(s, i) { const R = s.m('l13', 1), H = s.m('l13', 2), a = s.a('l14') + .1, h = Math.max(R + 1.1, Math.min(R + 1.15, H + .2)); return i === 1 ? h : Math.max(h + .5, H + .6) + (i - 2) * Math.max(.45, (a - Math.max(h + .5, H + .6)) / 2.4); }

// ---------- 다음 날은 3 ℃ ----------
add({ id: 'next', lines: ['l16'], tr: 'push', pre: .5, post: 1, sfx: s => [['pop', s.m('l16', 0), .5], ['slide', s.m('l16', 1) - .3, .4], ['ding', s.m('l16', 1) + .35, .6]], draw(c, u) {
  const t = u.t, a = u.m('l16', 0), b = u.m('l16', 1), k = seg(t, b - .4, b + .35); A.wall(c); who(c, 'boss', { x: 138, y: 838, s: 1.7, t, mood: t > b + .3 ? 'happy' : 'smile', look: [.8, -.2], handL: [-46, -74], handR: [56, -98] }); A.counter(c, 664);
  lab(c, 142, 216, '다음 날', { s: pop(t, a), fs: 46 }); thermo(c, 418, 566, 32, lerp(0, 3, k), { w: 40, m: 2, n: 1, fs: 34 }); degTag(c, 302, 566 - 96, 3, { s: pop(t, b + .3), fs: 46, w: 126, c: COLD }); } });

// ---------- 식에 3을 넣으면 19. 그래프에서도 같은 답 ----------
function guess(c, up, lf, op = 1) { if (up > 0) dash(c, [[PX(3), PY(0)], [PX(3), PY(19 * up)]], RED, 6); if (lf > 0) dash(c, [[PX(3), PY(19)], [lerp(PX(3), PX(0), lf), PY(19)]], RED, 6); if (up >= 1) circ(c, PX(3), PY(19), 12, CREAM, RED, 6); }
add({ id: 'predict', lines: ['l17'], tr: 'push', pre: .6, post: 2, sfx: s => { const a = s.m('l17', 0), b = s.m('l17', 1); return [['whoosh', a - .1, .3], ['pop', a + .4, .6], ['rise', Math.max(0, b - .6), .3, .6], ['ding', b, .8]]; }, draw(c, u) {
  const t = u.t, a = u.m('l17', 0), b = u.m('l17', 1), fl = seg(t, a - .1, a + .4), inS = fl >= 1, up = seg(t, a + .5, Math.max(a + .9, b - .45)), lf = seg(t, Math.max(a + .95, b - .4), b + .05), an = seg(t, b - .05, b + .15);
  axes(c, 1); fitLine(c, 1); guess(c, up, lf); DATA.forEach(d => dot(c, d)); if (inS) text(c, '3', PX(3), PY(0) + 27, { s: 34, w: 900, c: RED }); if (an > 0) alpha(c, an, () => text(c, '19', PX(0) + 14, PY(19) + 24, { s: 32, w: 900, a: 'left', c: RED }));
  const sx = formula(c, 270, FY, { hole: 1, full: inS, slot: inS ? '3' : fl > .6 ? '' : '기온', ans: an, as: bump(t, b, .2) }); if (!inS) degTag(c, lerp(410, sx, fl), lerp(330, FY + 38, fl), 3, { fs: 42, w: 112, c: COLD });
  lab(c, 330, PY(20.4), '19개쯤', { s: pop(t, b + .1), fs: 44, c: WARM }); } });

// ---------- 19개를 구웠더니 1개만 남고, 빈손인 손님은 없다 ----------
add({ id: 'sold', lines: ['l18'], tr: 'push', pre: 2, post: 1.8, sfx: s => { const a = s.m('l18', 0), b = s.m('l18', 1); return [['slide', .5, .4], ['pop', 1.15, .5], ['snap', a + .5, .3], ['snap', lerp(a, b, .8) + .2, .3], ['pop', b, .6], ['cheer', s.m('l18', 2) + .3, .35]]; }, draw(c, u) {
  const t = u.t, a = u.m('l18', 0), b = u.m('l18', 1), d = u.m('l18', 2), s0 = a + .35, s1 = Math.max(s0 + .7, b - .1), S = seq(t, s0, s1, 18, .36), P = [...CROWD.map(q => [q[0], q[1], q[2]]), ['girl', 466, 1.42]], got = z => [...Array(18).keys()].some(j => (j + 3) % 4 === z && S(j) >= 1), all = t > d;
  A.wall(c); CROWD.forEach(([w, x, s], z) => { const m = got(z); who(c, w, { x, y: 556, s, t, seed: z + 1, mood: m ? 'happy' : 'calm', look: [0, m ? 0 : .6], handL: all ? [-44, -112] : [-28, -92], handR: [14, -98], itemR: m ? sack : undefined }); });
  boss(c, t, { mood: t > b ? 'happy' : 'smile', look: [.7, .5] }); table(c); thermo(c, 420, 196, 9.2, 3, { w: 20, m: 4, fs: 25 }); degTag(c, 318, 166, 3, { c: COLD });
  tray(c, TX, TR, 19, { put: seq(t, .3, 1, 19, .3), sold: j => j < 18 ? S(j) : 0, to: j => { const z = (j + 3) % 4; return z > 2 ? [480, 650] : [CROWD[z][1] + 16, 424]; } });
  const m = got(3); who(c, 'girl', { x: 466, y: 772, s: 1.42, t, mood: m ? 'happy' : 'calm', look: [m ? 0 : -.8, .1], handL: all ? [-46, -108] : [-30, -74], handR: [16, -82], itemR: m ? sack : undefined });
  lab(c, TX, 752, '19개', { s: pop(t, 1.15) * (1 - seg(t, s0 - .1, s0 + .1)), fs: 44, c: WARM }); lab(c, TX, 752, '1개 남음', { s: pop(t, Math.max(b, s1 + .3)), fs: 40, c: CREAM }); if (t > d) stars(c, 466, 640, t, d + .1, 56, 80); } });

// ---------- 점, 선, 식, 그리고 이름 ----------
add({ id: 'name', lines: ['l19', 'l20'], tr: 'push', pre: .6, gap: 1.4, post: 3.4, sfx: s => [['pop', s.m('l19', 0), .5], ['pen', s.m('l19', 1), .6], ['whoosh', s.m('l19', 2) - .1, .3], ['pop', s.m('l20', 0), .5], ['tada', s.m('l20', 1), .9]], draw(c, u) { A.slide(c, clamp((u.t - u.a('l20') + .5) / .42), () => fitPic(c, u), () => namePic(c, u)); } });
function fitPic(c, u) {
  const t = u.t, a = u.m('l19', 0), b = u.m('l19', 1), e = u.m('l19', 2); axes(c, 1); fitLine(c, seg(t, b - .2, b + .5), 6 + 4 * A.pulse(t, e - .5, .8)); DATA.forEach((d, i) => dot(c, d, bump(t, a + i * .1, .5, .4)));
  const k = seg(t, e - .15, e + .5); if (k > 0) formula(c, lerp(PX(6), 270, k), lerp(PY(13) - 30, FY, k), { s: lerp(.2, 1, k) }); }
function namePic(c, u) {
  const t = u.t, a = u.m('l20', 0), N = u.m('l20', 1), k = seg(t, N + .5, N + .9), on = lerp(.35, 1, seg(t, N + 1.8, N + 2.2)); A.wall(c);   // 이름과 풀이가 나올 때까지 아래 그림은 흐리게
  who(c, 'boss', { x: 224, y: 604, s: 1.12, t, mood: t > N ? 'happy' : 'smile', look: [0, -.7], handL: [-62, -106], handR: [62, -106] }); desk(c, 522, 270);
  alpha(c, on, () => { thermo(c, 62, 710, 18, 3, { w: 28, m: 4 }); degTag(c, 184, 712, 3, { fs: 40, c: COLD }); tray(c, 404, 512, 19); lab(c, 404, 768, '19개쯤', { fs: 32, c: WARM }); }); arrow(c, 146, 630, 254, 630, seg(t, N + 2.2, N + 2.7), GRN, 16);
  if (t > N) { line(c, [[270, 160], [270, 206]], INK, 15); line(c, [[270, 160], [270, 206]], C.goldL, 6); } formula(c, 270, 206, { s: bump(t, a, .05, .5) });
  if (t > N) at(c, 270, 124, pop(t, N, .35), 0, () => text(c, '회귀식', 0, 0, { s: 112, w: 900, c: C.goldL, line: INK, lw: 22 })); alpha(c, k, () => { rect(c, 28, 290, 484, 50, 12, CREAM, INK, 4.5); text(c, '점들에 가장 잘 맞는 선을 적은 식', 270, 316, { s: 32, w: 900 }); }); }

(window.QS ??= {})['11'] = { name: '내일은 붕어빵을 몇 개 구워야 할까요?', lines, shots, words: '내일은 붕어빵을 몇 개 구워야 할까요 저녁 한 시간 월화수목금 남음 모자람 똑같은 개수 구운 개수는 똑같음 추운 날 따뜻한 날 많이 버림 기온 팔린 개수 개 팔림 팔릴 많이 팔림 다음 날 19개쯤 1개 남음 회귀식 점들에 가장 잘 맞는 선을 적은 식 ℃ ×',
  music: [['intro_hook', 'goal', 'why'], ['night', 'why', 'temp', { gain: .5 }], ['think', 'temp', 'record'], ['warm', 'record', 'next'], ['bright', 'next', 'name', { gain: .7 }], ['outro', 'name', 'end']],
  poster: c => { whyPic(c, 2, { look: [0, -.4], same: 0, q: 0 }); title(c); } };
})();
(window.QS_TIME??={})["11"]={"l1":{"d":5.432,"m":[2.037,4.02,5.432],"k":[2.598,3.116,4.06],"e":"0287940096441121432335435555556542000000001579109647567461431542221567712225422001310000000002003643223332121"},"l2":{"d":6.223,"m":[3.555,6.223],"k":[1.315,3.595,4.032],"e":"02354225664100000000034888215624448921354754037630124791038432220000000015863764711301554642222332000001583920158962442201110"},"l3":{"d":4.819,"m":[3.275,4.819],"k":[2.222,4.134],"e":"0248676467765542024200642596644420116681098531322200044322100000000530363378564310024628985330110"},"l4":{"d":3.363,"k":[0.645,2.456],"e":"06965772713402601582554357411565765323445432100003996245530156433310"},"l5":{"d":2.781,"k":[1.164,1.543],"e":"06876797168876310000000033887784344483140593333454203210"},"l6":{"d":4.646,"m":[2.703,4.646],"k":[0.014,1.324,2.743,3.631],"e":"043477338978676621378505966545474005544114654220000000059205302734765576621410064047553320110"},"l7":{"d":4.574,"m":[3.169,4.574],"k":[1.241,1.241,3.209],"e":"01776942334447788889853002325543467765323730285332295442462214454345421331232124520233332210"},"l8":{"d":3.969,"m":[2.931,3.969],"k":[0.675,2.971],"e":"02455746898731000000028940265922330036755233232575210000000045677333444034443210"},"l9":{"d":5.836,"m":[2.463,5.836],"k":[1.586,2.503,4.746],"e":"022366314654311000003536788641013332004521000000001233277365654332210000000321433435752000158974013979911434221321231"},"l10":{"d":4.955,"m":[2.945,4.955],"k":[0.773,2.985,3.68],"e":"0357684566566666555006481158654733956487254520477742000000003543295035479653433540140126742224211210"},"l11":{"d":3.558,"k":[1.397,1.932,2.732],"e":"034340156531000000013799778212588764940265534513221343322334222332104310"},"l12":{"d":3.99,"k":[0.553,2.192,3.018],"e":"02240899767521355544433444321000000015944650311556421356343003205222134521443332"},"l13":{"d":6.214,"m":[3.8,6.214],"k":[0.015,1.73,3.84],"e":"03367832799676645682244133210000000791054029768855676103556552153024300000000256568501565453112253000440014102215522223320210"},"l14":{"d":4.888,"m":[2.633,4.888],"k":[1.171,3.19,4.18],"e":"02597389985203243534452023441157624333232325420000000017446665664014246531455521456111433312221220"},"l15":{"d":4.87,"m":[2.48,4.87],"k":[0.635,2.52,3.396],"e":"04432596688860254476544247333305345876332100000000045886439935766305324400530275563033444321211210"},"l16":{"d":2.416,"k":[0.015,1.328],"e":"0347885558840115975456521112172217893323554366520"},"l17":{"d":4.815,"m":[2.553,4.815],"k":[0.761,2.593],"e":"0368663179888774344443358768658886534467763200000000267578971087045402676656962427564322333222110"},"l18":{"d":4.69,"m":[1.881,4.69],"k":[0.743,1.921,2.463],"e":"0238998613884114750046544688852000000005658975540141143275655230013001034433101242124543023210"},"l19":{"d":5.269,"m":[3.834,5.269],"k":[0.753,2.604,3.874],"e":"0659103477899743000000002266658795123428764334336445421566234267423662000000003655226553410377633232247410"},"l20":{"d":2.655,"k":[0.224,1.207],"e":"058866556239887532100000169158675337881410235665145530"}};
