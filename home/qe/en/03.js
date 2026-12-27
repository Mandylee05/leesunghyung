/* Episode 3 in English for a Short. Made from ep/03.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "Mr. Kim wanted every/fish-shaped pastry|at his stall/to weigh *100 g*.", say: "Mister Kim wanted ^every fish-shaped pastry at his stall to weigh ^one hundred grams." },
  l2: { w: 'n', t: "So he and Grandma,/at the next stall,|each made 3/and weighed them.", say: "So he and ^Grandma, at the next stall, each made ^three and ^weighed them." },
  l3: { w: 'n', t: "*The average* was *100 g*/at both stalls.", say: "^The average was ^one hundred grams at both stalls." },
  l4: { w: 'n', t: "But only/Mr. Kim’s customers|were *complaining*.", say: "But only Mister Kim's customers were ^complaining." },
  l5: { w: 'n', t: "The average was/the same, so why?", say: "The average was the same, so ^why?" },
  l6: { w: 'n', t: "The reason was/that the weights|of his pastries/were *very different*|from each other.", say: "The reason was that the weights of his pastries were ^very different from each other." },
  l7: { w: 'n', t: "Grandma’s 3 were all/*close to 100 g*.", say: "Grandma's ^three were all ^close to one hundred grams." },
  l8: { w: 'n', t: "But Mr. Kim’s were/*90, 100*, and *110 g*.", say: "But Mister Kim's were ^ninety, ^one hundred, and ^one hundred ten grams." },
  l9: { w: 'n', t: "The heavy one/and the light one|balanced out,/so *the average*|still came to 100 g.", say: "The ^heavy one and the ^light one ^balanced out, so ^the average still came to one hundred grams." },
  l10: { w: 'n', t: "But a customer|doesn’t get/the average.|A customer gets/*one pastry*.", say: "But a customer doesn't get ^the average. A customer gets ^one pastry." },
  l11: { w: 'n', t: "So the customer/who got 90 g|complained that/it was *smaller*|than the next/customer’s.", say: "So the customer who got ^ninety grams ^complained that it was ^smaller than the next customer's." },
  l12: { w: 'n', t: "Mr. Kim was pouring|the batter/*without measuring*,|so the amount/*kept changing*.", say: "Mister Kim was pouring the batter ^without measuring, so the amount ^kept changing." },
  l13: { w: 'n', t: "Now he filled *a ladle*/to the top,|and poured *the same*/*amount* every time.", say: "Now he filled ^a ladle to the top, and poured ^the same amount every time." },
  l14: { w: 'n', t: "And he checked/*each weight*,|not just the average.", say: "And he checked ^each weight, not just the average." },
  l15: { w: 'n', t: "Soon, every pastry/was close to 100 g,|and the complaints/*stopped*.", say: "Soon, ^every pastry was ^close to one hundred grams, and the complaints ^stopped." },
  l16: { w: 'n', t: "How much/the weights differ|from each other/is called *variation*.", say: "^How much the weights ^differ from each other is called ^variation." },
  l17: { w: 'n', t: "Mr. Kim kept/the average the same,|and made *the*/*variation smaller*.", say: "Mister Kim kept ^the average the same, and made ^the variation smaller." },
};
// ---------- 이 편 내내 같은 약속: 금빛은 평균, 붉은 화살표는 흩어진 폭, 초록 이름표는 할머니, 붉은 이름표는 사장님. 붕어빵 크기는 늘 무게를 따른다 ----------
const RED = '#c9553d', CREAM = '#fffaf0', FW = g => 1 + (g - 100) * .014, FH = g => 1 + (g - 100) * .004;
const FBODY = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z', FTAIL = 'M0 -24C-10 -16 -27 -14 -36 1C-22 8 -8 4 0 -4C8 4 22 8 36 1C27 -14 10 -16 0 -24Z';
// 붕어빵. 꼬리 끝 가운데가 (x, y), 키 122. g 무게(크기가 조금 달라진다), fins 0 이면 지느러미 없이
function fishy(c, o) {
  const e = o.face || 'smile', lk = o.look || [0, 0], t = o.t || 0, lw = o.lw || 1, g0 = o.g ?? 100, sc = '#a8642c';
  at(c, o.x, o.y, o.s || 1, o.rot || 0, () => {
    if (o.op !== undefined) c.globalAlpha *= clamp(o.op); if (o.sq) c.scale(1 + o.sq, 1 - o.sq);
    if (o.shadow !== 0) alpha(c, .16, () => circ(c, 0, 2, [32, 6], INK, null)); c.scale(FW(g0), FH(g0));
    const g = c.createLinearGradient(0, -122, 0, 0); g.addColorStop(0, '#fbd488'); g.addColorStop(.5, '#eeab52'); g.addColorStop(1, '#cf8439');
    path(c, FTAIL, g, INK, 5 * lw); path(c, 'M-20 -4L-10 -11M20 -4L10 -11', null, sc, 3 * lw);
    const wig = Math.sin(t * 3 + (o.seed || 0)) * .12, up = o.arms || 0;
    if (o.fins !== 0) for (const k of [-1, 1]) at(c, k * 29, -58, 1, k * (-.5 + wig - up * 1.5), () => path(c, k < 0 ? 'M2 -7C-14 -12 -22 -4 -20 4C-14 10 -4 8 2 5Z' : 'M-2 -7C14 -12 22 -4 20 4C14 10 4 8 -2 5Z', '#dd9340', INK, 4.5 * lw));
    path(c, FBODY, g, INK, 5.5 * lw); alpha(c, .6, () => path(c, 'M-20 -92C-18 -106 -10 -112 0 -113', null, '#fff4d2', 6));
    for (const [x, y] of [[-11, -52], [11, -52], [0, -36]]) at(c, x, y, 1, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, sc, 3.8 * lw));
    const X = lk[0] * 4, ey = -92 + lk[1] * 3, bl = e !== 'happy' && (t + (o.seed || 0) * .7 + .9) % 3.3 < .12;
    for (const k of [-1, 1]) circ(c, k * 19 + X * .5, -80, [5.5, 4], '#ef8f63', null);
    for (const k of [-1, 1]) { const x = k * 11 + X; if (e === 'happy') path(c, k < 0 ? 'M-17 -90Q-11 -99 -5 -90' : 'M5 -90Q11 -99 17 -90', null, INK, 4.4 * lw); else if (bl) line(c, [[x - 6, ey], [x + 6, ey]], INK, 4.2 * lw); else { circ(c, x, ey, 4.8, INK, null); circ(c, x - 1.5, ey - 1.8, 1.5, '#fff', null); } }
    if (e === 'sad') for (const k of [-1, 1]) line(c, [[k * 17 + X, -102], [k * 7 + X, -106]], INK, 3.8 * lw);
    at(c, X, 0, 1, 0, () => { if (e === 'happy') path(c, 'M-7 -80Q0 -68 7 -80Z', '#8f3f30', INK, 3.6 * lw); else path(c, e === 'sad' ? 'M-6 -74Q0 -81 6 -74' : 'M-6 -80Q0 -74 6 -80', null, INK, 3.8 * lw); });
  });
}
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
const avg = (c, x, y, k = 1, s = "Average 100 g", fs = 34) => lab(c, x, y, s, { s: k, fs, c: C.goldL });                                    // 평균은 늘 금빛 이름표
const nameTag = (c, x, y, boss, k = 1, fs = 34) => lab(c, x, y, boss ? "Mr. Kim" : "Grandma", { s: k, fs, c: boss ? C.terra : C.sageD, tc: '#fff8e8' });
const goal = (c, x, y, k = 1) => lab(c, x, y, "Target 100 g", { s: k, fs: 32, c: C.red, tc: '#fff6e2' });
const dash = (c, p, col, w, d = [12, 10]) => { c.save(); c.setLineDash(d); line(c, p, col, w); c.restore(); };
const jump = (k, a, b, h) => [lerp(a[0], b[0], ease(k)), lerp(a[1], b[1], ease(k)) - Math.sin(clamp(k) * Math.PI) * h];                    // 포물선으로 옮겨 가기
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Same average,", 84, 54, CREAM, 15); F("so why complain?", 150, 60, C.goldL, 16); };

// ---------- 무게 줄: 모든 장면이 같은 눈금(90~110 g, 5 g 마다)을 쓴다. 판 윗면이 y ----------
const GX = g => 270 + (g - 100) * 22.4, FS = .66;
const track = (c, y) => { rect(c, 12, y, 516, 46, 13, '#efe0b8', INK, 5.5); for (let g = 90; g <= 110; g += 5) { line(c, [[GX(g), y + 3], [GX(g), y + 11]], INK, 4); text(c, String(g), GX(g), y + 29, { s: 28, w: 900 }); } };
const nudge = (G, i) => (G[2] - G[0] < 6 ? [-1, 0, 1][i] * (G[2] - G[0] < 3 ? [44, 0, 53][i] : [20, 0, 31][i]) : 0);                                              // 좁게 모이면 숫자만 옆으로 비켜 적는다
const unit = (c, x, y) => text(c, "Weight (g)", x, y, { s: 30, w: 900 });
// 줄 위의 붕어빵 셋. G 무게, D 저마다 내려앉은 뒤의 초(음수면 아직), N 숫자가 보이는 정도
function trio(c, y, G, o) {
  for (const i of [0, 2, 1]) { const d = o.D ? o.D[i] : 9; if (d < -.35) continue; const k = clamp(d / .35 + 1), h = o.hop?.[i] || 0; fishy(c, { x: GX(G[i]), y: y - 3 - (1 - inn(k)) * 260 - h, op: k * 3, s: FS, g: o.size ? o.size[i] : G[i], t: o.t, seed: i, fins: 0, shadow: 0, face: o.face || 'smile', sq: A.squash(d, .14), lw: 1.15 }); }
  G.forEach((g, i) => { if (!o.D || o.D[i] > -.02) circ(c, GX(g), y + 1, 6, RED, INK, 3.5); const n = o.N ? o.N[i] : 0; if (n > 0) at(c, GX(g) + nudge(o.at || G, i), y - 104 - (o.hop?.[i] || 0), n, 0, () => text(c, String(o.num ? o.num[i] : g), 0, 0, { s: 34, w: 900, line: '#f7f1e0', lw: 8 })); });
}
// 흩어진 폭 화살표: 가장 가벼운 것에서 가장 무거운 것까지
function span(c, a, b, y, k = 1, w = 11) {
  if (k <= 0) return; const m = (a + b) / 2, x0 = lerp(m, a, k), x1 = lerp(m, b, k), nr = x1 - x0 < 70, h = Math.min(24, (x1 - x0) * (nr ? .34 : .36)); if (x1 - x0 < 4) return; if (nr) w = 7;
  for (const [col, e] of [[INK, nr ? 3.5 : 5], [RED, 0]]) { line(c, [[x0 + h * .8, y], [x1 - h * .8, y]], col, w + e * 2); for (const [x, q] of [[x0, 1], [x1, -1]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + q * h, y - h * .72); c.lineTo(x + q * h, y + h * .72); c.closePath(); paint(c, col, col, e * 2 + 1); } }
}

// ---------- 골목과 가게 ----------
const FOLKS = { girl: 1 / .74, kid: 1 / .72 }, folk = (c, n, o) => who(c, n, { ...o, s: o.s * (FOLKS[n] || 1) * (n === 'girl' || n === 'kid' ? o.small ?? 1 : 1) });
const shopAt = (c, x, y, s, t, boss, act, face = 'smile') => A.stall(c, { x, y, s, t, c: boss ? C.terra : C.sage, signFace: face, inside: cc => who(cc, boss ? 'boss' : 'granny', { x: 0, y: -26, t, mood: 'smile', ...act }) });
function street(c, t, o) {
  A.night(c, t, 600); [[136, 0, o.granny], [404, 1, o.boss]].forEach(([x, b, act]) => { shopAt(c, x, 612, .83, t, b, act, b && o.sad ? 'sad' : 'smile'); nameTag(c, x, 262, b); [-1, 0, 1].forEach(i => o.gone?.(b, i) || fishy(c, { x: x + i * 34, y: 527, s: .36, g: b ? 100 + i * 10 : 100 + i * 2, t, seed: i + 2, shadow: 0, fins: 0, lw: 1.6 })); avg(c, x, 318, o.k, "Average 100 g", 29); });
}
const near = (c, t, o) => { A.night(c, t, 620); shopAt(c, 270, 520, 1.05, t, 1, o.boss, o.face); A.snow(c, t, 26, .6); };

// ---------- 저울 앞 ----------
const CY = 662, SC = { x: 270, y: CY + 10, s: 1.25 }, PAN = SC.y - 196 * SC.s + 4;
const weighAt = (c, X, Y, S, t, W) => { let g = 80, pr = 0; for (const [a, b, w] of W) { if (t >= a && t < b) { g = lerp(80, w, out((t - a) / .25)); pr = 4; } else if (t >= b && t < b + .2) g = lerp(w, 80, (t - b) / .2); } A.scale(c, { x: X, y: Y, s: S, g, mark: 1, press: pr, c: '#8b9b8e' }); };
const shots = [], add = s => shots.push(s), Z = v => Math.max(0, v);

// 맨 앞: 100 g 붕어빵을 만들고 싶어서, 할머니와 세 개씩 구워 저울에 잰다
const GI = .5, GL = 1, GO = .4, GT = s => { const b = Math.max(s.m('l2', 1) + .7, s.m('l2', 2) - .1), q = Math.min(.9, (s.d - .3 - GL - GO - b) / 5); return [0, 1, 2, 3, 4, 5].map(i => b + i * q); };             // 하나씩 사이, 올라가는 데, 접시를 떠나는 때, 내려오는 데 걸리는 초
// 저울까지 가는 길: 계산대를 따라 옆으로 나온 뒤, 얼굴과 저울 사이 빈 자리로 올라가 위에서 내려앉는다
const lift = (k, h, b, gx) => { if (k < .36) return [lerp(h[0], gx, ease(k / .36)), h[1] - Math.sin(k / .36 * Math.PI) * 6]; const q = ease((k - .36) / .64), z = 1 - q, ty = b[1] - 120; return [z * z * gx + 2 * z * q * gx + q * q * b[0], z * z * h[1] + 2 * z * q * ty + q * q * b[1]]; };
const HOME = [[38, 88, 138], [402, 452, 501]], GW = [[98, 100, 102], [90, 100, 110]];
add({ id: 'goal', lines: ['l1', 'l2'], pre: .45, gap: .5, post: 5.2, sfx: s => [['pop', s.m('l1', 0), .7], ['pop', s.m('l1', 1), .6], ['whoosh', s.a('l2'), .35], ['pop', s.m('l2', 1), .6], ...GT(s).map(a => ['tick', a + GI, .6])], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), hg = u.m('l1', 1), k = seg(t, u.a('l2') - .1, u.a('l2') + .6), f = u.m('l2', 1), T = GT(u), last = T[5] + GL + GO;
  A.wall(c); const lk = t > T[0] && t < last;
  who(c, 'boss', { x: lerp(270, 440, k), y: lerp(822, 730, k), s: lerp(1.72, 1.28, k), t, mood: t < a ? 'think' : lk ? 'calm' : 'happy', look: t < a ? [.2, -.6] : k < 1 ? [0, -.7] : [-.8, -.1], handL: [-46, -62], handR: [46, -62] });
  if (k > 0) who(c, 'granny', { x: lerp(-110, 92, k), y: 730, s: 1.28, t, mood: 'smile', eyes: 'arc', look: [.8, -.1], handL: [-46, -62], handR: [46, -62] });
  A.counter(c, CY); if (k > .5) { nameTag(c, 92, 396, 0, pop(t, u.a('l2') + .45), 31); nameTag(c, 450, 396, 1, pop(t, u.a('l2') + .45), 31); } const p = pop(t, a - .1) * (1 - seg(t, u.a('l2') - .25, u.a('l2') + .1)); 
  if (p > 0) { for (const [d, r] of [[28, 6], [12, 9]]) circ(c, 270 + d * .5, 418 + d, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 312, p, 0, () => { circ(c, 0, 0, [150, 104], CREAM, INK, 6); fishy(c, { x: lerp(0, -62, seg(t, hg - .3, hg)), y: 72, s: 1.12, t, face: 'happy', shadow: 0, arms: .5 }); if (t > hg - .05) at(c, 61, 4, pop(t, hg - .05), 0, () => text(c, '100 g', 0, 0, { s: 50, w: 900, c: C.red })); }); }
  if (k > .5) { const q = pop(t, u.a('l2') + .35); at(c, SC.x, SC.y, q, 0, () => c.translate(-SC.x, -SC.y) || (weighAt(c, SC.x, SC.y, SC.s, t, T.map((x, i) => [x + GI, x + GL, GW[i % 2][i >> 1]])))); }
  const S = .82; for (const w of [0, 1]) [0, 1, 2].forEach(i => { const n = i * 2 + w, d = t - f - i * .2; if (d < 0) return; const h = [HOME[w][i], CY + 14], q = t - T[n]; let P = h, s = S * back(d / .3);
    if (q > 0) { const b = [SC.x, PAN]; const gx = w ? 337 : 194; if (q < GI) P = lift(q / GI, h, b, gx); else if (q < GL) P = b; else if (q < GL + GO) P = lift(1 - (q - GL) / GO, h, b, gx); } fishy(c, { x: P[0], y: P[1], s, g: GW[w][i], t, seed: n, fins: 0, shadow: P === h ? 1 : 0, sq: q > GI && q < GL ? A.squash(q - GI, .12) : 0 }); });
  if (k > .5) at(c, SC.x, SC.y, pop(t, u.a('l2') + .35), 0, () => goal(c, 0, -157 * SC.s)); title(c); } });

// 평균은 같은데 사장님 손님만 투덜거린다
// 이름, 서는 자리, 가게, 받은 무게, 판매대에서 나온 자리(-1, 0, 1). 할머니 가게에는 102 g, 사장님 가게에는 110 g 하나가 남는다
const BACKERS = [['lady', 82, 0, 98, -1], ['student', 182, 0, 100, 0], ['girl', 352, 1, 90, -1], ['kid', 456, 1, 100, 0]];
const BS = n => .92 * (FOLKS[n] || 1) * (n === 'girl' ? .74 * .86 : n === 'kid' ? .72 * .86 : 1), BF = n => (FOLKS[n] ? .63 : .54), BH1 = [12, -55];                                // 손님의 실제 배율, 든 붕어빵 배율, 손 자리
const backer = (c, i, o, held) => { const [n, x, b, g] = BACKERS[i]; folk(c, n, { x, y: 762, s: .92, small: .86, seed: i, handL: [-30, -66], handR: BH1, ...o, itemR: held ? cc => fishy(cc, { x: 0, y: 18, s: BF(n), g, t: o.t, seed: i, shadow: 0, fins: 0, lw: 1.4, face: o.mood === 'sulk' ? 'sad' : 'smile' }) : null }); };
const GIVE = (s, i) => Math.max(s.a('l4') + 1.2, s.m('l4', 0) - .95) + (i % 2) * .3, GRUMP = s => Math.max(s.m('l4', 0), GIVE(s, 1) + .6);
add({ id: 'same', lines: ['l3', 'l4', 'l5'], tr: 'push', pre: .6, gap: .7, post: 1.2, sfx: s => [['pop', s.m('l3', 1) - .1, .7], ['step', s.a('l4') + .1, .5], ['step', s.a('l4') + .5, .5], ['step', s.a('l4') + .9, .5], ['pop', GIVE(s, 0) + .2, .5], ['pop', GIVE(s, 1) + .2, .5], ['boing', GRUMP(s), .6], ['pop', s.m('l5', 0), .6]], draw(c, u) {
  const t = u.t, m = u.m('l3', 1) - .1, A4 = u.a('l4') - .2, g = GRUMP(u), q = u.m('l5', 0), sad = t > g, GV = i => GIVE(u, i);
  street(c, t, { gone: (b, j) => BACKERS.some((B, i) => B[2] === b && B[4] === j && t > GV(i)), k: pop(t, m) * bump(t, u.a('l5') + .1, .1), sad, granny: { eyes: 'arc' }, boss: sad ? { mood: t > u.a('l5') ? 'think' : 'worry', look: [0, .5] } : {} });
  // 빈손으로 와서, 판매대에 있던 붕어빵을 하나씩 받는다
  BACKERS.forEach(([n, x, b, gg, j], i) => { if (t < A4) return; const w = A.walkTo(t, A4 + (i % 2) * .15, b ? x + 300 : x - 300, x, 250), k = clamp((t - GV(i)) / .6), S = BS(n), T = [x + BH1[0] * S, 762 + (BH1[1] + 18) * S], P = [lerp((b ? 404 : 136) + j * 34, T[0], ease(k)), lerp(527, T[1], ease(k))], fly = front => { if (k > 0 && k < 1 && front === P[1] > 762 - 82 * S) fishy(c, { x: P[0], y: P[1], s: lerp(.36, BF(n) * S, ease(k)), g: gg, t, seed: i, shadow: 0, fins: 0, lw: 1.5 }); }, mad = b && sad;
    fly(false); backer(c, i, { x: w.x, walk: w.walk, t, mood: mad ? 'sulk' : !b && k >= 1 ? 'happy' : 'calm', anger: mad, look: k < 1 ? [0, -.3] : [mad ? (i % 2 ? -.5 : .5) : 0, .5] }, k >= 1); fly(true); });
  A.snow(c, t, 30, .7); if (t > q) A.mark(c, 270, 158, 2.3 * pop(t, q), .06, '?'); } });

// ---------- 무게 줄 두 개: 위는 할머니, 아래는 사장님. l6~l8 을 한 그림으로 이어 간다 ----------
const Y1 = 272, Y2 = 600;
const LAND = (s, i) => lerp(s.a('l7') + .2, Math.max(s.m('l7', 0) + .1, s.a('l7') + .8), i / 2), CLOSE = s => Math.max(s.m('l7', 1), LAND(s, 2) + .15);
add({ id: 'spread', lines: ['l6', 'l7', 'l8'], tr: 'push', pre: .6, gap: .9, post: 1.9, sfx: s => { const h = s.m('l6', 0); return [...[0, 1, 2].map(i => ['pop', lerp(s.a('l6') + .5, h, i / 2), .7]), ...[0, 1, 2].map(i => ['pop', LAND(s, i), .6]), ['ding', CLOSE(s) + .1, .6], ...[0, 1, 2].map(i => ['tick', s.m('l8', i), .8]), ['slide', s.b('l8') + .1, .4]]; }, draw(c, u) {
  const t = u.t, h = u.m('l6', 0), A7 = u.a('l7'), n = CLOSE(u), A8 = u.a('l8'), W = [0, 1, 2].map(i => u.m('l8', i)), top = seg(t, A7 - .35, A7), veil = .72 * (seg(t, A7 - .35, A7) - seg(t, A8 - .35, A8)), e = u.b('l8') + .1;
  A.paper(c); alpha(c, top, () => { dash(c, [[270, Y1 + 50], [270, Y2 - 124]], C.goldD, 6); track(c, Y1); nameTag(c, 106, Y1 - 50, 0, 1, 31); avg(c, 270, 424); });
  trio(c, Y1, [98, 100, 102], { t, D: [0, 1, 2].map(i => t - LAND(u, i)), N: [0, 1, 2].map(i => pop(t, n + i * .12)), face: t > n ? 'happy' : 'smile' }); span(c, GX(98), GX(102), Y1 + 74, seg(t, n + .5, n + .9));
  track(c, Y2); nameTag(c, 158, Y2 - 50, 1, 1, 31); trio(c, Y2, [90, 100, 110], { t, D: [0, 1, 2].map(i => t - lerp(u.a('l6') + .5, h, i / 2)), N: W.map(x => pop(t, x) * bump(t, x + .3, .15)), hop: W.map(x => A.pulse(t, x, .4) * 22) }); span(c, GX(90), GX(110), Y2 + 74, seg(t, e, e + .6)); unit(c, 446, Y2 + 128);
  if (veil > 0) alpha(c, veil, () => { c.fillStyle = '#f7f1e0'; c.fillRect(0, Y2 - 124, 540, 290); }); } });

// ---------- 10 g 칸 쌓기: 9칸, 10칸, 11칸에서 한 칸만 옮기면 모두 10칸 ----------
const BX = [106, 270, 434], BASE = 592, BH = 36, BW = 100, BY = n => BASE - n * BH, block = (c, x, y, col = '#f0b25c', lw = 4.5) => rect(c, x - BW / 2, y, BW, BH, 7, col, INK, lw);
add({ id: 'mean', lines: ['l9'], tr: 'push', pre: 2.5, post: 1.9, sfx: s => { const m = s.m('l9', 2); return [...[0, 1, 2, 3, 4].map(i => ['tick', .85 + i * .28, .4]), ['pop', s.m('l9', 0), .6], ['pop', s.m('l9', 1), .6], ['whoosh', m, .5], ['stamp', m + .85, .6], ['ding', Math.max(s.m('l9', 3), m + 1), .8]]; }, draw(c, u) {
  const t = u.t, hv = u.m('l9', 0), lt = u.m('l9', 1), mv = u.m('l9', 2), av = Math.max(u.m('l9', 3), mv + 1), n = clamp((t - .75) / 1.4) * 11, k = clamp((t - mv) / .85); A.paper(c);
  alpha(c, seg(t, .7, 1), () => { block(c, 196, 74); text(c, '= 10 g', 322, 93, { s: 40, w: 900 }); });
  line(c, [[24, BASE], [516, BASE]], INK, 6);
  [90, 100, 110].forEach((g, i) => { fishy(c, { x: BX[i], y: 716, s: .88, g, t, seed: i, shadow: 0, fins: 0 }); lab(c, BX[i], 748, g + ' g', { fs: 36 });
    const N = g / 10; for (let j = 0; j < N; j++) { if (i === 2 && j === 10 && k > 0) continue; const q = clamp(n - j); if (q > 0) alpha(c, q * 2, () => block(c, BX[i], BY(j + 1) - (1 - q) * 14, i === 2 && j === 10 ? mix('#f0b25c', '#e58a6c', seg(t, hv, hv + .25)) : undefined)); } });
  const box = (i, m, a) => alpha(c, a, () => { c.save(); c.setLineDash([9, 8]); rect(c, BX[i] - BW / 2, BY(m), BW, BH, 7, null, RED, 5); c.restore(); });
  box(0, 10, seg(t, lt, lt + .25) * (k < 1 ? 1 : 0)); box(2, 11, k > 0 ? 1 : 0); if (k > 0) { const P = jump(k, [BX[2], BY(11)], [BX[0], BY(10)], 62); block(c, P[0], P[1], '#e58a6c'); }
  const w = seg(t, av - .1, av + .4); if (w > 0) { line(c, [[24, BY(10)], [lerp(24, 516, w), BY(10)]], INK, 13); line(c, [[24, BY(10)], [lerp(24, 516, w), BY(10)]], C.gold, 6); } avg(c, 188, BY(10) - 40, pop(t, av + .1), "Average 100 g", 38); } });

// ---------- 손님은 한 개만 받는다 ----------
const HOLD = { handL: [-24, -52], handR: [24, -52] }, GIRL = 132, MAN = 408, FYY = 724;
add({ id: 'one', lines: ['l10', 'l11'], tr: 'push', pre: .6, gap: .7, post: 1.5, sfx: s => [['whoosh', s.m('l10', 0) + .3, .3], ['pop', s.m('l10', 1), .7], ['pop', s.m('l10', 1) + .25, .7], ['tick', s.m('l11', 0), .7], ['sad', s.m('l11', 1), .5], ['tick', s.m('l11', 2), .7]], draw(c, u) {
  const t = u.t, a = u.m('l10', 0), b = u.m('l10', 1) - .1, L = u.m('l11', 0), R = u.m('l11', 1), m = u.m('l11', 2), got = t > b + .8, mad = t > R, cmp = t > m; near(c, t, { boss: { mood: mad ? 'worry' : 'smile', look: [mad ? -.7 : 0, .6] } });
  alpha(c, 1 - .78 * seg(t, a + .3, a + .8), () => avg(c, 270, 144, 1, "Average 100 g", 42));
  fishy(c, { x: 270, y: 414, s: .42, g: 100, t, seed: 4, shadow: 0, fins: 0, lw: 1.4 });                                                                    // 100 g 하나는 판매대에 남는다
  const give = back => [[GIRL, 90, 0], [MAN, 110, .25]].forEach(([x, g, w], i) => { const k = clamp((t - b - w) / .8), P = [lerp(238 + i * 64, x, ease(k)), lerp(414, FYY, ease(k))]; if (back !== (P[1] < 685)) return; if (i === 0 && cmp) at(c, x, FYY, 1.28, 0, () => alpha(c, seg(t, m, m + .3), () => { c.scale(FW(110), FH(110)); path(c, FBODY, 'rgba(255,250,240,.92)', null, 0); c.save(); c.setLineDash([9, 8]); path(c, FBODY, null, RED, 5.5); c.restore(); }));
    fishy(c, { x: P[0], y: P[1], s: lerp(.42, 1.28, ease(k)), g, t, seed: i, shadow: 0, fins: 0, face: i === 0 && mad ? 'sad' : 'smile', sq: A.squash(t - b - w - .8, .1) }); if (k >= 1) for (const q of [-1, 1]) circ(c, x + q * 44, 680, 19, C.skin, INK, 5.5); });
  give(true); folk(c, 'girl', { x: GIRL, y: 776, s: 1.85, t, seed: 2, mood: mad ? 'sulk' : got ? 'smile' : 'calm', anger: mad, look: cmp ? [1, .5] : [got ? 0 : .7, got ? .7 : -.4], ...HOLD, tilt: mad ? .05 : 0 }); folk(c, 'man', { x: MAN, y: 776, s: 1.85, t, seed: 5, mood: got ? 'happy' : 'calm', look: [got ? 0 : -.7, got ? .6 : -.4], ...HOLD });
  give(false);
  lab(c, GIRL, 754, '90 g', { fs: 40, s: pop(t, L) }); lab(c, MAN, 754, '110 g', { fs: 40, s: pop(t, m) }); } });

// ---------- 반죽 붓기: 같은 틀, 같은 자리에서 눈대중과 국자만 다르다 ----------
const MX = [108, 270, 432], MS = 1.56, MF = 722, LV = { lo: .7, mid: .83, hi: .96 }, LY = f => MF - f * 122 * MS, DOUGH = '#f8eac2';
function mould(c, F, guide) {
  A.wall(c); return () => { rect(c, -20, 700, 580, 300, 0, C.wood, INK, 6); rect(c, -20, 684, 580, 26, 4, C.woodL, INK, 6); rect(c, 14, 496, 512, 250, 24, '#7a6a5b', INK, 6); rect(c, 26, 508, 488, 226, 16, null, '#94826f', 4);
    MX.forEach((x, i) => at(c, x, MF, MS, 0, () => { path(c, FTAIL, '#4d4138', INK, 5); path(c, FBODY, '#4d4138', INK, 5); if (F[i] > 0) { for (const p of [FTAIL, FBODY]) { path(c, p, null, null, 0); c.save(); c.clip(new Path2D(p)); c.fillStyle = DOUGH; c.fillRect(-60, -122 * F[i], 120, 140 * F[i] + 20); c.fillStyle = '#fffaf0'; c.fillRect(-60, -122 * F[i], 120, 4); c.restore(); } path(c, FBODY, null, INK, 4); } }));
    if (guide > 0) alpha(c, guide, () => dash(c, [[34, LY(LV.mid)], [506, LY(LV.mid)]], C.gold, 6)); };
}
const stream = (c, x, y0, y1, k) => { if (k > 0) { line(c, [[x, y0], [x, y1]], INK, 17 * k); line(c, [[x, y0], [x, y1 + 2]], DOUGH, 10 * k); } };
// 주전자. 가운데가 (0, 0). dir 1 은 주둥이가 왼쪽, -1 은 오른쪽. 돌릴 때는 주둥이만 몸통 뒤로 돌아가고 몸통은 그대로다
const kettle = (c, r, dir) => at(c, 0, 0, 1.15, r * Math.sign(dir), () => { c.translate(4 * dir - 4, 0); c.beginPath(); c.arc(4, -22, 34, Math.PI, 0); paint(c, null, INK, 13); paint(c, null, C.woodL, 5); if (Math.abs(dir) > .3) at(c, 4, 0, [dir, 1], 0, () => path(c, 'M-34 8L-60 -22L-50 -28L-28 -10Z', '#d9b04c', INK, 5)); path(c, 'M-32 -20C-42 8 -36 32 -22 34L30 34C44 32 50 8 40 -20Z', '#e3bd59', INK, 5.5); circ(c, 4, -21, [37, 9], '#cfa242', INK, 5); circ(c, 4, -31, 6, C.woodD, INK, 4); path(c, 'M-20 -2C-24 10 -20 20 -14 24', null, '#fff2c0', 5); });
// 국자. 국 담는 곳 가운데 위가 (0, 0), 자루는 오른쪽 위. f 는 담긴 양
// dir 1 은 자루가 오른쪽, -1 은 왼쪽. 그 사이에는 자루만 돌아가고 국 담는 곳은 그대로다
const HY = d => -31 - 26 * (1 - d * d), scoop = (c, r, dir, f) => at(c, 0, 0, 1.25, r, () => { const h = [[34 * dir, 3], [90 * dir, HY(dir)]]; line(c, h, INK, 14); line(c, h, C.woodL, 6); path(c, 'M-40 0C-40 30 -22 40 0 40C22 40 40 30 40 0Z', '#a9b8a9', INK, 5.5); circ(c, 0, 0, [40, 9], '#7f8f82', INK, 5); if (f > .03) { circ(c, 0, 8 - 8 * f, [38 * Math.sqrt(f), 8 * f], DOUGH, null); if (f > .9) path(c, 'M-37 -1C-26 -15 26 -15 37 -1C22 9 -22 9 -37 -1Z', DOUGH, INK, 4); } });
const BB = { x: 270, y: 544, s: 1.72 }, rel = (x, y) => [(x - BB.x) / BB.s, (y - BB.y) / BB.s];
const cook = (c, t, o, L, R) => who(c, 'boss', { ...BB, t, ...o, handL: rel(...L), handR: rel(...R) });
const RL = [196, 484], RR = [344, 484];
add({ id: 'guess', lines: ['l12'], tr: 'push', pre: .9, post: 1.7, sfx: s => { const e = s.m('l12', 1) - .1, a = .55, d = (e - a) / 3; return [0, 1, 2].map(i => ['fizz', a + i * d + .25, .35, d * .6]).concat([['pop', s.m('l12', 0), .6], ['boing', e + .1, .5]]); }, draw(c, u) {
  const t = u.t, e = u.m('l12', 1) - .1, a = .55, d = (e - a) / 3, i = clamp(Math.floor((t - a) / d), 0, 2), q = clamp((t - a) / d - i), end = t > e, FF = [LV.lo, LV.mid, LV.hi], pr = seg(q, .24, .34) - seg(q, .78, .88), F = FF.map((f, j) => f * (j < i || end ? 1 : j > i ? 0 : clamp((q - .32) / .46)));
  const TX = [MX[0] + 64, MX[1] + 64, MX[2] - 64], x = i ? lerp(TX[i - 1], TX[i], ease(q / .24)) : TX[0], dir = i < 2 ? 1 : lerp(1, -1, ease(q / .24)), put = seg(t, e, e + .4), rot = -.62 * pr * (end ? 0 : 1), ty = lerp(436, 440, put), tx = lerp(x, 370, put);
  const KH = [tx + 4 * dir, ty - 66], mid = (a, b, k) => [lerp(a[0], b[0], ease(k)), lerp(a[1], b[1], ease(k))];
  const front = mould(c, F, seg(t, e, e + .3)); cook(c, t, end ? { mood: 'worry', look: [clamp(Math.sin((t - e) * 2.4) * 1.4, -1, 1), .8] } : { mood: 'smug', look: [i - 1, .8], tilt: (i - 1) * .06 }, tx < 262 ? KH : mid(KH, RL, (tx - 262) / 50), tx < 262 ? mid(RR, KH, (tx - 205) / 57) : KH);
  if (!end && pr > .55 && Math.abs(dir) > .9) stream(c, MX[i], 456, LY(F[i]), pr); at(c, tx, ty, 1, 0, () => kettle(c, rot, dir)); front(); if (!end && pr > .55 && Math.abs(dir) > .9) stream(c, MX[i], 500, LY(F[i]) - 2, pr);
  A.hand(c, tx + 4 * dir, ty - 66, 17); lab(c, 270, 106, "No measuring", { s: pop(t, u.m('l12', 0)), fs: 54 }); } });
const PT = 454;                                                                                              // 반죽 통 윗면
add({ id: 'ladle', lines: ['l13'], tr: 'push', pre: .8, post: 3, sfx: s => { const T = LT(s); return [['pop', s.m('l13', 0), .6], ...T.map((a, i) => ['fizz', a + (i === 2 ? .75 : .45), .35, .5]), ['ding', T[2] + 1.45, .7]]; }, draw(c, u) {
  const t = u.t, T = LT(u), up = [270, 396], S = [MX[0] + 44, MX[1] + 44, MX[2] - 44], fst = u.m('l13', 0) - .25; let i = 0; T.forEach((a, j) => { if (t >= a) i = j; }); const mv = i === 2 ? .65 : .35, q0 = t - T[i], q = q0 - mv + .35, end = i === 2 && q > 1.1;
  let P, f = 1, pr = 0, dip = 0; if (t < fst + .5) { const w = seg(t, fst, fst + .5); P = [270 + (w > 0 ? 0 : Math.sin(t * 5) * 9), lerp(PT, up[1], w)]; f = t > fst ? 1 : .7; dip = w < .75; } else if (t < T[0]) P = up; else if (q0 < mv) P = jump(q0 / mv, up, [S[i], 446], 0); else if (q < .95) { P = [S[i], 446]; f = 1 - clamp((q - .45) / .42); pr = seg(q, .33, .45) - seg(q, .85, .95); } else if (i === 2) { P = [S[i], lerp(446, 436, seg(q, .95, 1.2))]; f = 0; } else if (q < 1.2) { P = jump((q - .95) / .25, [S[i], 446], [270, PT], 26); f = 0; } else { const w = seg(q, 1.2, 1.45); P = [270, lerp(PT, up[1], w)]; f = 1; dip = w < .75; }
  const D = i < 2 ? 1 : lerp(1, -1, seg(q0, .08, mv - .08)), F = [0, 1, 2].map(j => LV.mid * (j < i ? 1 : j > i || t < T[0] ? 0 : clamp((q - .47) / .4))), rot = -.5 * pr * (i < 2 ? 1 : -1), ex = 112 * D, ey = 1.25 * HY(D), hx = P[0] + ex * Math.cos(rot) - ey * Math.sin(rot), hy = P[1] + ex * Math.sin(rot) + ey * Math.cos(rot);   // 셋째 칸으로 가는 동안 자루가 왼쪽으로 돌아가 손이 늘 닿는다
  const front = mould(c, F, end ? 1 : 0); cook(c, t, end ? { mood: 'happy', look: [0, .6] } : { mood: 'determined', brow: .2, look: [t < T[0] ? 0 : i - 1, .8] }, RL, [hx, hy]);
  const SP = () => { at(c, P[0], P[1], 1, 0, () => scoop(c, rot, D, f)); A.hand(c, hx, hy, 17); }; circ(c, 270, PT, [66, 15], DOUGH, INK, 5.5); if (dip) SP(); path(c, 'M204 454C204 474 336 474 336 454L330 540L210 540Z', '#8b9b8e', INK, 6); path(c, 'M222 480L224 500', null, '#ffffff55', 7);
  front(); if (!dip) SP(); if (pr > .55) stream(c, MX[i], 472, LY(F[i]) - 2, pr); lab(c, 270, 106, "Full ladle", { s: pop(t, fst + .3), fs: 54, c: C.sageL }); } });
function LT(s) { const b = s.m('l13', 0) + .75; return [b, b + 1.45, b + 2.9]; }

// ---------- 하나하나 재기: 잰 붕어빵이 그대로 무게 줄로 올라간다 ----------
const KG = [99, 101, 100], KT = s => { const a = s.a('l14') + .2; return [a, a + 1.45, a + 2.9]; }, YK = 226, KS = { x: 170, y: CY + 10, s: 1.3 }, KP = KS.y - 196 * KS.s + 4;
add({ id: 'check', lines: ['l14'], tr: 'push', min: 6.3, pre: .6, post: 2.2, sfx: s => KT(s).map(a => ['tick', a + .6, .7]).concat([['ding', KT(s)[2] + 1.6, .7]]), draw(c, u) {
  const t = u.t, T = KT(u), done = t > T[2] + 1.6; A.wall(c); track(c, YK); unit(c, 446, YK + 76); who(c, 'boss', { x: 406, y: 752, s: 1.75, t, mood: done ? 'happy' : 'determined', brow: done ? undefined : .3, look: done ? [-.5, -.8] : [-.9, 0], handL: [-52, -58], handR: [50, -58] }); A.counter(c, CY);
  weighAt(c, KS.x, KS.y, KS.s, t, T.map((a, i) => [a + .35, a + 1.1, KG[i]])); goal(c, KS.x, KS.y - 157 * KS.s);
  KG.forEach((g, i) => { const q = t - T[i]; if (q < 0) return; const on = clamp(q / .35), up = clamp((q - 1.1) / .4), P = up > 0 ? jump(up, [KS.x, KP], [GX(g), YK - 3], 30) : [lerp(-70, KS.x, on), KP - Math.sin(on * Math.PI) * 18]; fishy(c, { x: P[0], y: P[1], s: lerp(1.02, FS, ease(up)), g, t, seed: i, shadow: 0, fins: up > 0 ? 0 : 1, face: done ? 'happy' : 'smile', sq: A.squash(q - .35, .12), lw: lerp(1, 1.15, up) }); if (up >= 1) circ(c, GX(g), YK + 1, 6, RED, INK, 3.5);
    if (q > .6 && q < 1.5) lab(c, KS.x, 744, g + ' g', { fs: 46, s: pop(q, .6, .2) }); if (up >= 1) at(c, GX(g) + nudge([99, 100, 101], g - 99), YK - 104, pop(q, 1.5), 0, () => text(c, String(g), 0, 0, { s: 34, w: 900, line: '#f3dfb4', lw: 8 })); });
  span(c, GX(99), GX(101), YK + 74, seg(t, T[2] + 1.6, T[2] + 2)); } });

add({ id: 'glad', lines: ['l15'], tr: 'push', pre: .6, post: 1.4, sfx: s => { const a = s.m('l15', 0); return [['pop', a + .7, .6]].concat([['tick', Math.max(s.m('l15', 1), s.m('l15', 0) + .7), .6], ['cheer', s.m('l15', 2), .4], ['ding', s.m('l15', 2), .6]]); }, draw(c, u) {
  const t = u.t, a = u.m('l15', 0) - .1, g = u.m('l15', 1), M = u.m('l15', 2); near(c, t, { face: 'happy', boss: { mood: t > M ? 'happy' : 'smile', look: [0, .5] } });
  const W3 = [['girl', 92, 99], ['kid', 270, 100], ['man', 448, 101]], K = i => clamp((t - a - i * .45) / .8);
  const give = back => W3.forEach(([n, x, w], i) => { const k = K(i), P = [lerp(236 + i * 34, x, ease(k)), lerp(414, 724, ease(k))]; if (back !== (P[1] < 690)) return; fishy(c, { x: P[0], y: P[1] - (t > M ? Math.abs(Math.sin(clamp((t - M) / .7) * TAU)) * 9 : 0), s: lerp(.46, .98, ease(k)), g: w, t, seed: i, shadow: 0, fins: 0, face: k >= 1 ? 'happy' : 'smile', sq: A.squash(t - a - i * .45 - .8, .1) }); if (k >= 1) for (const q of [-1, 1]) circ(c, x + q * 35, 694, 15, C.skin, INK, 5); });
  give(true); W3.forEach(([n, x], i) => folk(c, n, { x, y: 772, s: n === 'kid' ? 1.36 : 1.5, t, seed: i * 2, mood: t > M || K(i) >= 1 ? 'happy' : 'calm', look: [K(i) >= 1 ? 0 : (270 - x) / 220, K(i) >= 1 ? .5 : -.5], handL: [-24, -50], handR: [24, -50] })); give(false);
  W3.forEach(([n, x, w], i) => { lab(c, x, 754, w + ' g', { fs: 36, s: pop(t, Math.max(g + i * .12, a + i * .45 + .8)) }); if (t > M) stars(c, x, 528, t, M + i * .12, 66, 60); }); } });

// ---------- 이름 붙이기 ----------
add({ id: 'name', lines: ['l16', 'l17'], tr: 'push', pre: .6, gap: .9, post: 3.8, sfx: s => { const N = s.m('l16', 2), r = s.m('l17', 1); return [['slide', s.m('l16', 1), .4], ['tada', N, .9], ['pop', s.a('l17'), .5], ['ding', s.m('l17', 0), .5], ['slide', r, .5], ['pop', r + .7, .4], ['ding', r + 1, .8]]; }, draw(c, u) {
  const t = u.t, f = u.m('l16', 0), z = u.m('l16', 1), N = u.m('l16', 2), B = u.a('l17') - .35, v = u.m('l17', 0), r = u.m('l17', 1), up = seg(t, B, B + .5), y1 = lerp(500, 346, up), y2 = 634, k = seg(t, r, r + 1), dn = seg(t, v - .15, v + .35), NA = r + .7; A.paper(c);
  if (t > N) at(c, 270, 100, pop(t, N, .35), 0, () => text(c, "Variation", 0, 0, { s: 100, w: 900, c: '#f2917a', line: INK, lw: 20 })); alpha(c, seg(t, N + .5, N + .8), () => text(c, "How much the weights differ", 270, 188, { s: 34, w: 900 }));
  if (dn > 0) alpha(c, dn, () => { dash(c, [[270, y1 + 50], [270, y2 - 84]], C.goldD, 6); track(c, y2); unit(c, 446, y2 + 117); });
  track(c, y1); trio(c, y1, [90, 100, 110], { t, N: [1, 1, 1] }); lab(c, 158, y1 - 48, "Before", { fs: 31, s: pop(t, f) }); span(c, GX(90), GX(110), y1 + 73, seg(t, z, z + .6));
  if (dn > 0) { const W = 10 - 9 * k; alpha(c, dn, () => { trio(c, y2, [100 - W, 100, 100 + W], { t, size: [100 - W, 100, 100 + W], N: [1, 1, 1].map(() => k >= 1 ? pop(t, r + 1) : 0), at: [99, 100, 101], num: [99, 100, 101], face: k >= 1 ? 'happy' : 'smile' }); span(c, GX(100 - W), GX(100 + W), y2 + 73); }); lab(c, 136, y2 - 48, "After", { fs: 31, s: pop(t, NA) }); }
  avg(c, 270, y1 + 128, pop(t, v), "Same average"); lab(c, 184, y2 + 117, "Smaller variation", { fs: 34, w: 316, s: pop(t, r + 1.1), c: RED, tc: '#fff6e2' }); } });

(window.QS ??= {})['E03'] = { name: "Same average, so why complain?", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E03, window.QS_TIME.E03), s = pl.shots.find(x => x.id === 'same'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 3', 540, 220); fit("Same average,", 366, 124, '#33291f'); fit("so why complain?", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -231); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.3); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Variation", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'spread'], ['think', 'spread', 'one'], ['trouble', 'one', 'ladle', { gain: .7 }], ['warm', 'ladle', 'name'], ['outro', 'name', 'end']],
  poster: c => { street(c, 3, { gone: (b, j) => j < 1, k: 1, sad: 1, granny: { eyes: 'arc' }, boss: { mood: 'worry', look: [0, .5] } }); BACKERS.forEach((B, i) => backer(c, i, { t: 3, mood: B[2] ? 'sulk' : 'happy', anger: B[2], look: [0, .4] }, true)); title(c); } };
})();

(window.QS_TIME??={})["E03"]={"l1":{"d":5.164,"m":[2.61,5.164],"k":[1.11,3.81],"e":"03971681159877665654206746961007952127730002663113455444221178753124446776533368885047755732466654332100"},"l2":{"d":4.608,"m":[2.74,4.608],"k":[0.65,3.39,4.05],"e":"013883699987377766555410000211455412047875431000000000054112565200036787532025543666313333310"},"l3":{"d":2.608,"k":[0.07,0.81],"e":"01679845982364235567647323544444231004762111244432100"},"l4":{"d":3.248,"m":[2.38,3.248],"k":[2.58],"e":"03997000000000038888776114102767641025311454332233103320344444321"},"l5":{"d":2.774,"k":[2.39],"e":"02698783697321100157433322567654321100123665554323445653"},"l6":{"d":4.21,"m":[1.75,3.59,4.21],"k":[2.98],"e":"0088996487775556774246630243359611443420004851013443222443247866286046402554214643210"},"l7":{"d":2.674,"k":[0.55,1.33],"e":"029878764113688865441598601476202234566535223333332210"},"l8":{"d":3.652,"k":[1.08,1.64,2.4],"e":"02869716318998863365565567767765356777764765555556777564115556344444332100"},"l9":{"d":6.132,"m":[1.78,3.89,6.132],"k":[0.23,1.25,1.82,3.23],"e":"024548779753443000001675589613444553366555314775300000000000049677678477664321110598701567651343235667657646831465553321100"},"l10":{"d":4.367,"m":[0.96,2.56,4.367],"k":[1.51,3.48],"e":"0299300550385235884797476275046755424431100000000000621673035542342102367775137522033320"},"l11":{"d":6.204,"m":[2.99,4.99,6.204],"k":[2,3.03,4.49],"e":"01289861000000003931483137666773777510345564422565553444311025400166665532344352023322111146998766524444445110004310243221100"},"l12":{"d":5.086,"m":[1.6,3.49,5.086],"k":[2.11,4.21],"e":"027821750157666665210011179997655345545543647871355664544444300000000001647778897400167101267763444320"},"l13":{"d":4.93,"m":[2.29,4.93],"k":[0.93,2.88],"e":"026889967831289867754566675143511445411000000014411487521322222578777655665420000585344311244443331"},"l14":{"d":3.01,"m":[1.95,3.01],"k":[0.91],"e":"0278977852489500006823347652000000000000787058524765673543110"},"l15":{"d":5.725,"m":[4.55,5.725],"k":[1.16,2.31,5.42],"e":"0022699897653000000000059747830178620367645310047741034423576777755621255444444110000000000035402541268752110455420"},"l16":{"d":3.087,"m":[1.21,3.087],"k":[0.07,0.84,2.41],"e":"02699220845783111582144203454114423333210146542225655456212221"},"l17":{"d":3.97,"m":[2.32,3.97],"k":[0.96,2.72],"e":"03882450398878715710567784354223322666555300000016888836389877793155421456643210"}};
