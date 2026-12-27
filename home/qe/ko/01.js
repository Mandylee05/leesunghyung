/* 쉬운 편 1편 이야기: 왜 할머니 가게에만 줄을 설까? (손실함수) */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, R, FAT } = A;
// 자막: | 는 자막을 나누는 곳, * * 는 노란 글자, / 는 줄바꿈
const lines = {
  l1: { w: 'n', t: '붕어빵 가게 두 곳이/나란히 있습니다.', say: '붕어빵 가게 두 곳이, 나란히 있습니다.' },
  l2: { w: 'n', t: '값도 맛도 같은데 손님은/*할머니 가게*에만 갑니다.', say: '값도 맛도 같은데, 손님은 할머니 가게에만 갑니다.' },
  l3: { w: 'n', t: '왜 그럴까요?', say: '왜 그럴까요?' },
  l4: { w: 'n', t: '이유는 사장님 붕어빵의/*들쭉날쭉한 무게*였습니다.', say: '이유는, 사장님 붕어빵의 들쭉날쭉한 무게였습니다.' },
  l5: { w: 'n', t: '할머니 붕어빵은 언제나/목표인 *100 g*에 가깝습니다.', say: '할머니 붕어빵은, 언제나 목표인 백 그램에 가깝습니다.' },
  l6: { w: 'n', t: '그런데 사장님 붕어빵은/살 때마다 *무게가 다릅니다.*', say: '그런데 사장님 붕어빵은, 살 때마다 무게가 다릅니다.' },
  l7: { w: 'n', t: '사장님은 이 정도 차이는/괜찮다고 생각했습니다.', say: '사장님은, 이 정도 차이는 괜찮다고 생각했습니다.' },
  l8: { w: 'n', t: '하지만 *95 g*을 받은 손님은|*손해*를 봐서/다시 오지 않았습니다.', say: '하지만 구십오 그램을 받은 손님은, 손해를 봐서 다시 오지 않았습니다.' },
  l9: { w: 'n', t: '반대로 *105 g*을 팔면|팥이 더 들어서/*사장님이 손해*입니다.', say: '반대로 백오 그램을 팔면, 팥이 더 들어서 사장님이 손해입니다.' },
  l10: { w: 'n', t: '100 g에서 *조금* 벗어나면/손해도 *조금*입니다.', say: '백 그램에서 조금 벗어나면, 손해도 조금입니다.' },
  l11: { w: 'n', t: '하지만 *많이* 벗어나면/손해가 *훨씬* 커집니다.', say: '하지만 많이 벗어나면, 손해가 훨씬 커집니다.' },
  l12: { w: 'n', t: '그래서 사장님은 모두/*100 g*에 가깝게 구웠습니다.', say: '그래서 사장님은, 모두 백 그램에 가깝게 구웠습니다.' },
  l13: { w: 'n', t: '그러자 사장님 가게에도/손님이 줄을 섰습니다.', say: '그러자 사장님 가게에도, 손님이 줄을 섰습니다.' },
  l14: { w: 'n', t: '목표에서 얼마나 벗어났는지 알면/*손해를 계산*할 수 있습니다.', say: '목표에서 얼마나 벗어났는지 알면, 손해를 계산할 수 있습니다.' },
  l15: { w: 'n', t: '이 계산식을/*손실함수*라고 부릅니다.', say: '이 계산식을, 손실함수라고 부릅니다.' },
};
const title = c => { text(c, '왜 할머니 가게에만', 270, 82, { s: 52, w: 900, c: '#fffaf0', line: INK, lw: 15 }); text(c, '줄을 설까?', 270, 148, { s: 58, w: 900, c: C.goldL, line: INK, lw: 16 }); };
const night = (c, t, gy = 640) => A.alley(c, { t, cam: 0, ground: gy });
const hop = (t, a, d = .36, h = 60) => { const k = clamp((t - a) / d); return [k, Math.sin(k * Math.PI) * h]; };
const nums = (u, i, n, a, b) => Array.from({ length: n }, (_, j) => u.q(i, a + (b - a) * j / n));
const slide = (c, k, a, b) => { if (k <= 0) return a(); if (k >= 1) return b(); const e = ease(k); c.save(); c.translate(-540 * e, 0); a(); c.restore(); c.save(); c.translate(540 * (1 - e), 0); c.beginPath(); c.rect(0, -60, 540, 1080); c.clip(); b(); c.restore(); };
const cam = (c, s, fx, fy, f, X = 270, Y = 520) => { c.save(); c.translate(X, Y); c.scale(s, s); c.translate(-fx, -fy); f(); c.restore(); };
// 저울이 있는 장면은 자막 자리를 비우려고 36만큼 올려 그린다
let DY = 0; const flat = (c, f) => { c.save(); c.translate(0, -DY); f(); c.restore(); }, lift = f => (c, u) => { DY = -36; c.save(); c.translate(0, DY); f(c, u); c.restore(); DY = 0; };
const wall = c => flat(c, () => { A.plain(c, '#f3dfb4', '#dcb676'); for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#e6c58a' : '#edd09a'; c.fillRect(i * 80 - 10, 0, 80, 700); } for (const x of [120, 420]) { line(c, [[x, 0], [x, 24]], INK, 5); glow(c, x, 34, 120, '#fff3c4', .8); } });
const counter = c => { rect(c, -20, 690, 580, 26, 4, C.woodL, INK, 6); rect(c, -20, 716, 580, 300, 0, C.wood, INK, 6); line(c, [[0, 800], [540, 800]], C.woodD, 5); };
const sleeve = (c, x0, y0, mx, my, x1, y1, w = 34) => { for (const [col, ww] of [[INK, w + 12], ['#e9dcc0', w]]) { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); paint(c, null, col, ww); } };
const hand = (c, x, y, r = 21) => circ(c, x, y, r, '#f1c39a', INK, 5.5);
const note = (c, x, y, s, k, o = {}) => { if (k > 0) A.tag(c, x, y, s, { s: back(k), fs: 32, w: 40 + [...s].reduce((n, q) => n + (/[ -~]/.test(q) ? .56 : .95), 0) * (o.fs || 32), c: C.red, tc: '#fff6e2', ...o }); };

// ---------- 두 가게 ----------
const FOLK = ['man', 'aunt', 'student', 'lady', 'kid'];
function shops(c, t, o = {}) {
  night(c, t, 600);
  const st = (x, col, name, m, face) => A.stall(c, { x, y: 612, s: .83, t, c: col, signFace: face, inside: cc => who(cc, name, { x: 0, y: -12, t, ...m }) });
  st(136, C.sage, 'granny', { mood: 'smile', eyes: 'arc', handL: [-46, -96 + Math.sin(t * 6) * 5], handR: [48, -88 - Math.sin(t * 6) * 5], ...o.granny }, 'smile');
  st(404, C.terra, 'boss', { mood: 'smile', ...o.boss }, o.sign || 'smile');
  A.steam(c, 100, 510, t, { a: .6 }); A.steam(c, 376, 510, t + 1, { a: .6 });
  for (const [x, s, col] of [[136, '할머니', C.sageD], [404, '사장님', C.terra]]) { A.tag(c, x, 262, s, { w: 138, fs: 34, c: col, tc: '#fff8e8' }); A.plate(c, x, 316, 178, '3마리 2000원', 25); }
}
const stand = (c, n, x, i, t, o = {}) => who(c, n, { x, y: 742 + (i % 2) * 5, s: (n === 'girl' ? 1.05 : n === 'kid' ? 1 : .84), t, look: [-1, 0], mood: i % 2 ? 'smile' : 'calm', seed: i, handL: [-30, -70], handR: [30, -70], ...o });
const shots = [], add = s => shots.push(s);
add({ id: 'two', lines: ['l1'], pre: .4, min: 3.4, post: .6, sfx: s => [['wind', .1, .5], ['pop', .5, .6], ['pop', 1.0, .6]], draw(c, u) {
  const t = u.t, w = k => Math.sin(t * 7 + k) * 8; shops(c, t, { granny: { handR: [50, -124 + w(0)] }, boss: { mood: 'happy', handL: [-50, -124 + w(1)] } });
  cat(c, { x: 470, y: 744, s: 1.05, t, flip: 1, scarf: C.terra }); A.snow(c, t, 40, .8); title(c); } });
const Q = i => 34 + i * 58;
add({ id: 'line', lines: ['l2'], min: 4.8, post: .9, sfx: s => [['step', .4, .6], ['step', .8, .6], ['step', 1.2, .6], ['step', 1.6, .6], ['step', 2.0, .6], ['meow', 2.9, .8], ['wind', 3.5, .7]], draw(c, u) {
  const t = u.t, cw = seg(t, 2.8, 3.7), sad = t > 3.0;
  shops(c, t + 3.4, { sign: sad ? 'sad' : 'smile', boss: sad ? { mood: 'shock', look: [-1, .4], handL: [-46, -76], handR: [46, -76] } : { mood: t > 1.5 ? 'think' : 'happy', look: [t > .8 ? -1 : 1, .2], handL: [-50, -118 + Math.sin(t * 9) * 10], handR: [46, -76] } });
  const kitty = () => cat(c, { x: lerp(470, 330, cw), y: 746 - Math.abs(Math.sin(cw * TAU * 1.5)) * 9, s: 1.05, t, flip: 1, scarf: C.terra, happy: cw >= 1 }); if (t < 2.4) kitty();
  FOLK.forEach((n, i) => { const x0 = 620 + i * 84, x1 = Q(i), x = Math.max(x1, x0 - t * 330), mv = x > x1; stand(c, n, x, i, t, { walk: mv ? (x0 - x) / 74 : undefined, mood: 'smile' }); });
  if (t >= 2.4) kitty(); A.snow(c, t + 3.4, 40, .8); title(c); } });
add({ id: 'why', lines: ['l3'], tr: 'iris', iris: [404, 470], pre: .3, min: 2.3, post: .9, sfx: s => [['boing', .3, .5], ['tick', 1.0], ['tick', 1.3]], draw(c, u) {
  const t = u.t; A.plain(c, '#cfdccb', '#8fa693'); A.rays(c, 270, 480, t, '#ffffff', .16);
  who(c, 'boss', { x: 262, y: 1190, s: 4.5, t, mood: 'think', look: [Math.sin(t * 2.2) > 0 ? .8 : -.8, -.5], tilt: .1 * Math.sin(t * 2.2), handL: [-46, -50], handR: [22, -108] });
  [[270, 112, 2.1, .06, .35], [92, 190, 1.5, -.2, .65], [456, 170, 1.4, .24, .95]].forEach(([x, y, s, r, a]) => { const k = clamp((t - a) / .3); if (k > 0) A.mark(c, x, y, s * back(k), r + Math.sin(t * 2 + x) * .04, '?'); }); } });

// ---------- 무게 ----------
const FOUR = [[95, .72], [105, 1.4], [96, .8], [104, 1.28]], FX = i => [66, 192, 324, 454][i];
add({ id: 'uneven', lines: ['l4'], tr: 'push', min: 4.2, post: .8, sfx: s => { const T = nums(s, 0, 4, .1, .82); return T.map((t, i) => [i % 2 ? 'boing' : 'pop', t + .3, .6]); }, draw: lift((c, u) => {
  const t = u.t, T = nums(u, 0, 4, .1, .82); wall(c); who(c, 'boss', { x: 270, y: 760, s: 2.15, t, mood: t > T[1] + .4 ? 'worry' : 'think', look: [clamp((t - T[1]) * .9 - 1, -1, 1), .7], handL: [-20, -78], handR: [22, -84] }); counter(c);
  FOUR.forEach(([g, f], i) => { const [k, h] = hop(t, T[i], .32, 90), d = t - T[i] - .32; if (k > 0) bung(c, { x: FX(i), y: 694 - h - (1 - k) * 330, s: 1.5, fat: f, face: i % 2 ? 'happy' : 'worry', t, seed: i, sq: d > 0 ? .2 * Math.exp(-d * 8) * Math.cos(d * 24) : 0, arms: .4 }); if (d > 0) A.tag(c, FX(i), 754, g + ' g', { w: 116, fs: 37, s: back(d / .25) }); }); }) });
// 저울에 차례로 올리기
function weigh(c, t, name, G, T, o) {
  wall(c); let i = -1; T.forEach((x, j) => { if (t >= x) i = j; }); const S = 1.4, X = 174, Y = 694, top = Y - 196 * S + 3, off = i >= 0 && i < G.length - 1 ? seg(t, T[i + 1] - .3, T[i + 1] - .1) : 0, g = i < 0 ? 80 : lerp(lerp(80, G[i], out((t - T[i]) / .28)), 80, off);
  who(c, name, { x: 404, y: 716, s: 2.05, t, look: [-.9, .1], handL: [-56, -54], handR: [54, -54], ...o.who(i, i < 0 ? 0 : t - T[i]) }); counter(c);
  A.scale(c, { x: X, y: Y, s: S, g, mark: 1, press: i >= 0 && !off ? 4 : 0, c: '#8b9b8e' }); A.tag(c, X, Y - 156 * S, '목표 100 g', { w: 190, fs: 32, c: C.red, tc: '#fff6e2' });
  G.forEach((w, j) => { const k = clamp((t - T[j] + .26) / .26), k2 = j < G.length - 1 ? clamp((t - T[j + 1] + .3) / .3) : 0; if (k <= 0 || k2 >= 1) return; const d = t - T[j];
    bung(c, { x: lerp(-70, X, k), y: top - Math.sin(k * Math.PI) * 60 - inn(k2) * 460, s: 1.24 * (1 - k2 * .4), op: 1 - inn(k2), fat: o.fat(w), face: k >= 1 ? o.face(w) : 'smile', t, sq: d > 0 ? .16 * Math.exp(-d * 8) * Math.cos(d * 24) : 0, arms: .5 }); });
  if (i >= 0 && off < .5) A.tag(c, X, 758, G[i] + ' g', { w: 178, fs: 58, s: lerp(1.25, 1, seg(t, T[i], T[i] + .2)) });
}
add({ id: 'steady', lines: ['l5'], tr: 'push', pre: .5, min: 5, post: 1, sfx: s => nums(s, 0, 3, .12, 1).map(t => ['ding', t, .6]), draw: lift((c, u) => {
  const T = nums(u, 0, 3, .12, 1); weigh(c, u.t, 'granny', [99, 100, 101], T, { who: () => ({ mood: 'smile', eyes: 'arc' }), fat: () => 1, face: () => 'happy' }); flat(c, () => A.table(c, T.reduce((n, x) => n + clamp((u.t - x) / .3), 0), 0)); }) });
add({ id: 'vary', lines: ['l6'], tr: 'push', pre: .5, min: 5, post: 1, sfx: s => nums(s, 0, 4, .06, 1).map((t, i) => [i % 2 ? 'stamp' : 'boing', t, i % 2 ? .6 : .5]), draw: lift((c, u) => {
  const T = nums(u, 0, 4, .06, 1); weigh(c, u.t, 'boss', [95, 105, 96, 104], T, { who: i => ({ mood: i < 0 ? 'smile' : i % 2 ? 'shock' : 'worry', sweat: i > 0 }), fat: w => 1 + (w - 100) * .075, face: w => w > 100 ? 'happy' : 'worry' }); flat(c, () => A.table(c, 3, T.reduce((n, x) => n + clamp((u.t - x) / .3), 0))); }) });
add({ id: 'okay', lines: ['l7'], tr: 'push', min: 4.4, post: .9, sfx: s => nums(s, 0, 4, .08, .8).map(t => ['stamp', t, .9]), draw: lift((c, u) => {
  const t = u.t, T = nums(u, 0, 4, .08, .8), end = T[3] + .3, fin = t > end; wall(c);
  who(c, 'boss', { x: 270, y: 760, s: 2.15, t, mood: fin ? 'smug' : 'determined', look: fin ? [0, .2] : [clamp((t - T[1]) * 1.2, -1, 1), .6], back: fin ? '' : 'LR', handL: [-22, -78], handR: [22, -84], tilt: fin ? Math.sin((t - end) * 5) * .05 : 0 }); counter(c);
  FOUR.forEach(([g, f], i) => { const k = t - T[i]; bung(c, { x: FX(i), y: 694, s: 1.5, fat: f, face: k > 0 ? 'proud' : 'smile', stamp: k > 0 ? 1 : 0, sq: k > 0 ? .22 * Math.exp(-k * 9) : 0, t, seed: i, arms: k > 0 ? .8 : 0 }); A.tag(c, FX(i), 754, g + ' g', { w: 116, fs: 37 }); });
  if (!fin) { let i = T.findIndex(x => t < x + .14); if (i < 0) i = 3; const p = i ? T[i - 1] + .14 : 0, k = seg(t, p, T[i] - .1), hit = seg(t, T[i] - .1, T[i], inn) - seg(t, T[i] + .06, T[i] + .14), x = lerp(i ? FX(i - 1) : 150, FX(i), k), y = 560 + hit * 58 - Math.sin(k * Math.PI) * 26, L = x < 270; sleeve(c, L ? 190 : 350, 548, (x + (L ? 190 : 350)) / 2, 600, x, y - 52); at(c, x, y - 18, 1.4, 0, () => A.stampTool(c)); hand(c, x, y - 58); } }) });

// ---------- 손해 ----------
const RAW = 'M0 -13C-27 -20 -35 -54 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C35 -54 27 -20 0 -13Z';
const wings = (c, x, y, r, t) => { for (const k of [-1, 1]) at(c, x + k * r * .8, y - r * .2, [k, 1], Math.sin(t * 16) * .45 * k, () => path(c, 'M0 4C8 -22 30 -26 40 -16C38 -8 34 -6 34 -6C34 2 26 4 26 4C22 12 8 12 0 4Z', '#fffdf5', INK, 4)); A.coin(c, x, y, r); };
add({ id: 'less', lines: ['l8'], tr: 'push', min: 5.6, post: .9, sfx: s => [['pop', .85], ['sad', 1.2, .5], ['whoosh', s.q(0, .47) - .1, .5], ['step', s.q(0, .47) + .6, .7], ['step', s.q(0, .47) + 1, .7], ['step', s.q(0, .47) + 1.4, .7]], draw(c, u) {
  const t = u.t, M = u.q(0, .47) - .15; slide(c, clamp((t - M) / .45), () => {
    const e = t > 1.1, S = 3.2, k = seg(t, .8, 1.1); night(c, t, 650); A.stall(c, { x: 440, y: 690, s: 1, t, c: C.terra, signFace: 'smile' }); A.snow(c, t, 34, .8);
    who(c, 'girl', { x: 230, y: 790, s: S, t, seed: 2, mood: e ? 'sad' : 'happy', look: [0, .7], handL: [-66 / S * 1.35, -96 / S * 1.35], handR: [66 / S * 1.35, -96 / S * 1.35], tilt: e ? .05 : 0 });
    // 점선은 100 g 크기
    if (k > 0) at(c, 230, 748, 1.52, 0, () => alpha(c, k, () => { path(c, RAW, 'rgba(255,250,240,.9)', null); c.setLineDash([9, 7]); path(c, RAW, null, C.red, 4.5); c.setLineDash([]); }));
    bung(c, { x: 230, y: 748, s: 1.5, fat: .7, face: e ? 'worry' : 'smile', t, shadow: 0, arms: 0 });
    for (const q of [-1, 1]) circ(c, 230 + q * 66, 694, 21, C.skin, INK, 5.5); if (k > 0) { note(c, 372, 636, '100 g 크기', k, { fs: 30, c: '#fffaf0', tc: C.red }); line(c, [[290, 640], [272, 650]], C.red, 5); }
    A.tag(c, 150, 768, '95 g', { w: 130, fs: 42 }); note(c, 336, 768, '5 g 부족', clamp((t - 1.2) / .3), { fs: 42 });
  }, () => {
    const v = t - M, k = seg(v, .5, 2.3, x => x), x = lerp(420, 268, k); shops(c, t, { sign: 'sad', boss: { mood: 'worry', look: [-1, .5], handL: [-60, -100], handR: [46, -76], sweat: 1 } });
    [0, 1, 2, 3].forEach(i => stand(c, FOLK[i], Q(i), i, t, { mood: 'smile' })); stand(c, 'girl', x, 0, t, { mood: k < 1 ? 'sad' : 'calm', walk: k > 0 && k < 1 ? k * 2.6 : undefined }); for (let i = 0; i < 5; i++) { const q = (v - 1.15 - i * .3) / 1.5; if (q > 0 && q < 1) wings(c, 270 + Math.sin(q * 5 + i * 2) * 8, 590 - q * 470, 19, t + i); } cat(c, { x: 480, y: 746, s: 1, t, flip: 1, scarf: C.terra, tilt: -.1 }); A.snow(c, t, 34, .8);
  }); } });
add({ id: 'more', lines: ['l9'], tr: 'push', min: 5.4, post: 1, sfx: s => [['pop', .5], ['pop', .95], ['boing', 1.4, .8], ['coin3', s.q(0, .45), .7], ['coin4', s.q(0, .45) + .35, .7], ['coin5', s.q(0, .45) + .7, .7], ['sad', s.b(0) - .1, .4]], draw(c, u) {
  const t = u.t, D = [.5, .95, 1.4], f = 1 + .16 * D.reduce((n, x) => n + spring(t - x, 2, 6), 0), ov = seg(t, 1.45, 2), P = u.q(0, .45), sad = t > P, L = D.reduce((m, x) => Math.max(m, Math.sin(clamp((t - x + .22) / .4) * Math.PI)), 0);
  wall(c); c.fillStyle = C.woodL; c.fillRect(0, 660, 540, 300); line(c, [[-10, 660], [550, 660]], INK, 6); for (const y of [720, 800, 890]) line(c, [[0, y], [540, y]], '#c69c66', 4);
  A.pot(c, 492, 716, .95, clamp(1 - t * .3), '팥'); if (ov > 0) { circ(c, 372, 744, [128 * ov, 20 * ov], A.BEAN, INK, 5); for (let i = 0; i < 11; i++) if (ov > .5) circ(c, 268 + i * 20, 740 + (i * 7) % 12, 8, i % 2 ? A.BEAND : A.BEAN, null); }
  bung(c, { x: 372, y: 736, s: 2.1, fat: Math.min(f, 1.46), face: t > 1.4 ? 'worry' : 'happy', t, arms: .6 });
  if (sad) for (let i = 0; i < 5; i++) { const q = (t - P - i * .34) / 1.7; if (q > 0 && q < 1) wings(c, 132 + Math.sin(q * 6 + i) * 34 + (i % 2 ? 34 : -20), 470 - q * 560, 26, t + i); }
  who(c, 'boss', { x: 132, y: 770, s: 1.95, t, mood: sad ? 'shock' : t > 1.5 ? 'worry' : 'smile', look: sad ? [.3, -1] : [.9, 0], handL: sad ? [-58, -146 + Math.sin(t * 13) * 10] : [-48, -62], handR: sad ? [58, -146 - Math.sin(t * 13) * 10] : [60, -112 - L * 14], itemR: sad ? undefined : x => A.ladle(x, L < .5) });
  if (ov > 0) for (let i = 0; i < 9; i++) { const q = (t * .9 + i / 9) % 1, k = i % 2 ? 1 : -1; circ(c, 372 + k * (34 + q * 66), 596 + q * q * 140, 9, i % 3 ? A.BEAND : A.BEAN, INK, 3); }
  A.tag(c, 372, 426, t > 1.4 ? '105 g' : t > .95 ? '103 g' : t > .5 ? '101 g' : '100 g', { w: 150, fs: 44 }); note(c, 372, 360, '팥 5 g 더', clamp((t - 1.6) / .3), { fs: 36 }); } });

// ---------- 동전으로 세는 손해 (눈금자는 끝까지 같은 자리) ----------
const legend = (c, t) => { rect(c, 112, 40, 316, 84, 16, '#fffaf0', INK, 5.5); wings(c, 188, 84, 22, t * .35); text(c, '= 손해', 324, 84, { s: 46, w: 900 }); };
const tower = (c, g, n) => { if (n >= 1) A.stack(c, R.x(g), R.y, Math.floor(n), 36, R.h, { j: 2.2 }); };
const coins = (c, x, y, n, s) => at(c, x, y, s, 0, () => { A.tag(c, 0, 0, '', { w: 138, fs: 42, c: '#fffaf0' }); A.coin(c, -38, 0, 20); text(c, n + '개', 26, 2, { s: 42, w: 900 }); });
const field = (c, t) => { night(c, t, 650); A.snow(c, t, 26, .5); };
const lab = (c, g, n, s = 26, up = 20, dx = 0) => text(c, n + '개', R.x(g) + dx, R.top(g) - up, { s, w: 900, c: '#fff3cf', line: INK, lw: 8 });
add({ id: 'little', lines: ['l10'], tr: 'push', pre: .5, min: 4.6, post: 1, sfx: s => [['pop', .35], ['pop', .55], ['pop', .75], ['coin1', s.q(0, .55)], ['coin2', s.q(0, .55) + .3]], draw(c, u) {
  const t = u.t, T = u.q(0, .55); field(c, t); cam(c, 1.7, 270, 634, () => { A.ruler(c); A.flag(c, R.x(100), R.y);
    [99, 101, 100].forEach((g, i) => { const [k, h] = hop(t, .1 + i * .2, .3, 70), a = T + (g === 101 ? .3 : 0), n = g === 100 ? 0 : clamp((t - a) / .25), d = Math.sin(n * Math.PI) * 16; if (n > 0) A.stack(c, R.x(g), R.y, 1, 40, R.h, { j: 0 }); if (k > 0) bung(c, { x: R.x(g) + (g === 100 ? 0 : (g - 100) * 3), y: R.y - h - (1 - k) * 300 - (n > 0 ? R.h : 0) - d, s: .62, fat: .96, face: n > 0 ? 'flat' : 'happy', t, seed: g, shadow: 0, arms: g === 100 ? .8 : 0 });
      if (n >= 1) coins(c, R.x(g) + (g - 100) * 28, R.y - 108, 1, .6 * back((t - a - .25) / .25)); }); });
  legend(c, t); } });
add({ id: 'much', lines: ['l11'], min: 5.6, post: 1.5, sfx: s => [2, 3, 4, 5].flatMap(d => { const x = s.q(0, .12 + (d - 2) * .21); return [['coin' + d, x, .8], ['coin' + (d + 1), x + .16, .7]]; }).concat([['coin_pour', s.q(0, .75), .5], ['sad', s.b(0) + .1, .5]]), draw(c, u) {
  const t = u.t, z = seg(t, 0, .9), n = d => d < 2 ? d : d * d * ease(clamp((t - u.q(0, .12 + (d - 2) * .21)) / (.2 + d * .07))); field(c, t); cam(c, lerp(1.7, 1, z), 270, lerp(634, 520, z), () => { A.ruler(c); A.flag(c, R.x(100), R.y);
    for (let g = 95; g <= 105; g++) { const d = Math.abs(g - 100); tower(c, g, n(d)); }
    for (const g of [95, 105]) { const k = n(5); bung(c, { x: R.x(g), y: R.y - Math.floor(k) * R.h, s: .66, fat: 1 + (g - 100) * .07, face: k > 1 ? (k >= 25 ? 'shock' : 'worry') : 'smile', look: [g < 100 ? .8 : -.8, .8], t, seed: g, shadow: 0, arms: k > 1 ? .9 : 0 }); }
    for (const g of [99, 101, 100]) if (g === 100 || z < 1) bung(c, { x: R.x(g) + (g - 100) * 3, y: R.y - (g === 100 ? 0 : R.h), s: .62, fat: .96, op: g === 100 ? 1 : 1 - z, face: g === 100 ? 'happy' : 'flat', look: [Math.sign(g - 100) * .8, -.6], t, seed: g, shadow: 0, arms: 0 });
    for (let g = 95; g <= 105; g++) { const d = Math.abs(g - 100), k = n(d); if (d === 5 ? k >= 25 : d > 1 && k >= d * d) lab(c, g, d * d, d === 5 ? 34 : 26, d === 5 ? 116 : 20, 0); else if (d === 1 && z >= 1) lab(c, g, 1, 22, 16, 0); }
  }); legend(c, t); } });

// ---------- 달라진 뒤 ----------
const raw = (c, x, y, s, f, a = 1) => { bung(c, { x, y, s, shadow: 0, face: 'sleep' }); alpha(c, a, () => at(c, x, y, s, 0, () => { path(c, RAW, '#f3e3b8', INK, 5.5); if (f > 0) { circ(c, 0, -62, [20 * f, 42 * f], A.BEAN, INK, 4); if (f > .6) for (const [p, q] of [[-7, -78], [7, -68], [-6, -54], [6, -42]]) circ(c, p * f, -62 + (q + 62) * f, 4.5, A.BEAND, null); } })); };
add({ id: 'fix', lines: ['l12'], tr: 'push', pre: .4, min: 6, post: 1.1, sfx: s => { const M = s.q(0, .72); return [['pop', .75, .7], ['pop', 1.4, .7], ['tick', 1.9], ['ding', 2.15, .8], ['whoosh', M, .4], ['pop', M + .7], ['pop', M + .95], ['pop', M + 1.2]]; }, draw: lift((c, u) => {
  const t = u.t, M = u.q(0, .72); slide(c, clamp((t - M) / .4), () => {
    const D = [.75, 1.4, 2.15], S = 1.4, X = 174, Y = 694, top = Y - 196 * S + 3, i = D.filter(x => t >= x).length, G = [93, 96, 99, 100], g = i ? lerp(G[i - 1], G[i], out((t - D[i - 1]) / .25)) : 93, last = i >= 2;
    wall(c); who(c, 'boss', { x: 388, y: 716, s: 2.15, t, mood: i > 2 ? 'happy' : 'determined', look: [-.9, -.2], back: 'L', handL: [-30, -100], handR: [54, -54], sweat: i < 3 }); counter(c);
    A.scale(c, { x: X, y: Y, s: S, g, mark: 1, press: 4, c: '#8b9b8e' }); A.tag(c, X, Y - 156 * S, '목표 100 g', { w: 190, fs: 32, c: C.red, tc: '#fff6e2' }); raw(c, X, top, 1.02, [.8, .88, .95, 1][i]);
    const n = Math.min(i, 2), dn = t - D[n], hx = X + 26, hy = top - 146 + (last ? 0 : Math.sin(clamp((dn + .3) / .3) * Math.PI) * 14); sleeve(c, 312, 512, 306, 400, hx + 26, hy - 2, 38);
    if (!last) at(c, hx - 14, hy + 60, 1, 0, () => A.ladle(c, dn < -.1)); else if (t < D[2]) circ(c, X, lerp(hy + 14, top - 66, inn(clamp((t - D[2] + .22) / .22))), 9, A.BEAN, INK, 4);
    hand(c, hx + 12, hy); A.tag(c, X, 758, Math.round(g) + ' g', { w: 178, fs: 58, c: i > 2 ? C.goldL : undefined, s: i > 2 ? lerp(1.25, 1, seg(t, D[2], D[2] + .25)) : 1 });
  }, () => {
    const v = t - M; wall(c); who(c, 'boss', { x: 270, y: 760, s: 2.35, t, mood: 'happy', look: [0, .5], handL: [-52, -120 + Math.sin(t * 8) * 6], handR: [52, -120 - Math.sin(t * 8) * 6] }); counter(c);
    [99, 100, 101].forEach((g, i) => { const [k, h] = hop(v, .45 + i * .25, .3, 40); if (k > 0) bung(c, { x: 116 + i * 154, y: 694 - h - (1 - k) * 200, s: 1.62, face: 'happy', t, seed: i, arms: .9 }); if (k >= 1) A.tag(c, 116 + i * 154, 754, g + ' g', { w: 128, fs: 38, s: back((v - .75 - i * .25) / .25) }); });
  }); }) });
add({ id: 'back', lines: ['l13'], tr: 'push', min: 4.8, post: 1.2, sfx: s => [['step', .4, .6], ['step', .7, .6], ['step', 1, .6], ['tada', 1.7, .7]], draw(c, u) {
  const t = u.t, cry = seg(t, 1.7, 2.1); shops(c, t, { sign: 'happy', boss: { mood: 'happy', handL: [-50, -128 + Math.sin(t * 9) * 8], handR: [50, -128 - Math.sin(t * 9) * 8] } });
  ['man', 'aunt', 'kid'].forEach((n, i) => stand(c, n, 30 + i * 56, i, t, { mood: 'smile' }));
  ['girl', 'student', 'lady'].forEach((n, i) => { const x0 = 620 + i * 84, x1 = 312 + i * 76, x = Math.max(x1, x0 - t * 280), mv = x > x1; stand(c, n, x, i, t, { walk: mv ? (x0 - x) / 74 : undefined, mood: 'happy', top: i === 3 ? '#8a7258' : undefined }); });
  if (cry > 0) for (const k of [-1, 1]) { const X = 404 + k * 17, Y = 468; for (const [col, w] of [[INK, 17], ['#e4f0ea', 9]]) { c.beginPath(); for (let i = 0; i <= 14; i++) { const q = i / 14 * cry; c.lineTo(X + k * q * 58, Y - 84 * q + 128 * q * q + Math.sin(q * 9 - t * 14) * 2); } paint(c, null, col, w); } if (cry >= 1) for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i / 3) % 1; alpha(c, 1 - q, () => circ(c, X + k * (58 + q * 26 + i * 4), Y + 44 + q * q * 34 - q * 14, 6, '#e4f0ea', INK, 4)); } }
  A.snow(c, t, 34, .7); } });

// ---------- 이름 붙이기 ----------
const curve = (c, g0, g1, w = 9) => { c.beginPath(); for (let i = 0; i <= 80; i++) { const g = lerp(g0, g1, i / 80), y = R.top(g) - 4; i ? c.lineTo(R.x(g), y) : c.moveTo(R.x(g), y); } paint(c, null, INK, w + 7); paint(c, null, C.red, w); };
const paper = c => { c.fillStyle = '#f7f1e0'; c.fillRect(0, 0, 540, 960); c.strokeStyle = '#dde3d1'; c.lineWidth = 2; for (let x = 6; x < 540; x += 44) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 960); c.stroke(); } for (let y = 30; y < 960; y += 44) { c.beginPath(); c.moveTo(0, y); c.lineTo(540, y); c.stroke(); } };
const graph = (c, t, g, face, sw = 1, k = .5) => { paper(c); alpha(c, k, () => { for (let i = 95; i <= 105; i++) tower(c, i, (i - 100) ** 2); }); A.ruler(c); curve(c, lerp(100, 95, sw), lerp(100, 105, sw)); const s = Math.atan2(R.top(g + .02) - R.top(g - .02), .04 * 44); bung(c, { x: R.x(g), y: R.top(g) - 6, s: .86, fat: FAT(g), face, t, shadow: 0, rot: clamp(s * .3, -.4, .4), arms: .7 }); };
add({ id: 'calc', lines: ['l14'], tr: 'push', pre: .5, min: 6, post: 1, sfx: s => [['slide', .4, .5], ['slide', s.q(0, .55), .3], ['pop', s.q(0, .55) + .4], ['pop', s.q(0, .92) + .4], ['ding', s.q(0, .92) + .45, .7]], draw(c, u) {
  const t = u.t, k1 = seg(t, u.q(0, .55), u.q(0, .55) + .4), k2 = seg(t, u.q(0, .92), u.q(0, .92) + .4), g = 105 - 3 * k1 - 2 * k2, d = k2 >= .5 ? 0 : k1 >= .5 ? 2 : 5, hold = d === 5 ? k1 <= 0 : d === 2 ? k1 >= 1 && k2 <= 0 : k2 >= 1;
  graph(c, t, g, d > 2 ? 'worry' : d ? 'flat' : 'happy', seg(t, .3, 1.1));
  for (const [x, w, a, b, fs] of [[18, 178, '벗어난 무게', d + ' g', 60], [238, 284, '손해', `${d} × ${d} = ${d * d}개`, 45]]) { rect(c, x, 60, w, 148, 16, '#fffaf0', INK, 5.5); text(c, a, x + w / 2 + (x > 100 ? 10 : 0), 96, { s: 29, w: 900, c: C.woodD }); text(c, b, x + w / 2, 161, { s: fs, w: 900, c: x > 100 ? C.terraD : INK }); }
  A.coin(c, 336, 95, 17); path(c, 'M206 134L226 134M218 124L229 134L218 144', null, INK, 7);
  // 5 × 5 는 동전 다섯 개씩 다섯 줄
  const t1 = d === 5 ? .7 : u.q(0, .55) + .4; if (hold && d) for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) { const k = clamp((t - t1 - (y * d + x) * (d === 5 ? .022 : .05)) / .15); if (k > 0) A.coin(c, 270 + (x - (d - 1) / 2) * 40, 330 + (y - (d - 1) / 2) * 38, 16 * back(k)); }
  if (hold && d) { const a = R.x(100) + 4, b = R.x(100 + d) - 4; path(c, `M${a} 762L${b} 762M${a + 11} 752L${a} 762L${a + 11} 772M${b - 11} 752L${b} 762L${b - 11} 772`, null, C.terraD, 6); A.tag(c, d === 5 ? (a + b) / 2 : b + 48, 762, d + ' g', { w: 72, fs: 27 }); } } });
add({ id: 'name', lines: ['l15'], pre: .2, min: 5.4, post: 2.6, sfx: s => [['tada', s.q(0, .36), .9]], draw(c, u) {
  const t = u.t, Q = u.q(0, .36); graph(c, t, 100, 'happy', 1, .32); { const k = 1 + .03 * Math.sin(clamp((t - .3) / .5) * Math.PI); at(c, 270, 256, k, 0, () => { rect(c, -256, -40, 512, 80, 16, '#fffaf0', INK, 5.5); A.coin(c, -226, 0, 17); text(c, '손해 = 벗어난 무게 × 벗어난 무게', 20, 2, { s: 30, w: 900, c: C.terraD }); }); }
  line(c, [[24, 690], [24, 420]], INK, 6); path(c, 'M12 436L24 414L36 436', null, INK, 6); text(c, '손해', 44, 388, { s: 34, w: 900 }); text(c, '무게 (g)', 470, 768, { s: 28, w: 900 });
  if (t > Q) at(c, 270, 132, back((t - Q) / .35), 0, () => text(c, '손실함수', 0, 0, { s: 112, w: 900, c: C.goldL, line: INK, lw: 22 })); alpha(c, seg(t, Q + .5, Q + .8), () => { text(c, '손실은 손해와 같은 말입니다', 270, 334, { s: 33, w: 900 }); }); } });
add({ id: 'end', lines: [], tr: 'iris', iris: [270, 420], min: 4, sfx: s => [['pop', .6], ['boing', .95, .8], ['meow', 1.6, .9]], draw: lift((c, u) => {
  const t = u.t, S = 1.45, X = 270, Y = 694, top = Y - 196 * S + 4, k = seg(t, .55, .9, inn), on = t > .9, w = on ? 5 * Math.exp(-(t - .9) * 3) * Math.cos((t - .9) * 22) : 0; wall(c);
  who(c, 'granny', { x: 84, y: 776, s: 1.55, t, mood: on ? 'shock' : 'smile', eyes: on ? 'big' : 'arc', look: [.8, 0], handL: [-44, -62], handR: [44, -62] }); who(c, 'boss', { x: 460, y: 776, s: 1.55, t, mood: on ? 'shock' : 'smile', look: [-.8, 0] }); counter(c);
  A.scale(c, { x: X, y: Y, s: S, g: on ? 118 - Math.abs(w) : 80, mark: 1, press: on ? 9 : 0, c: '#8b9b8e' }); A.tag(c, X, Y - 156 * S, '목표 100 g', { w: 190, fs: 32, c: C.red, tc: '#fff6e2' }); cat(c, { x: X, y: lerp(-60, top + (on ? 9 : 0), k), s: 1.55, t, happy: t > 1.6, open: t > 1.6 && t < 2.1, scarf: C.terra });
  if (on) A.tag(c, X, 758, '5000 g', { w: 230, fs: 58, s: back((t - 1.1) / .25) }); }) });

(window.QS ??= {})['01'] = { name: '왜 할머니 가게에만 줄을 설까?', lines, shots, music: [['intro_hook', 'two', 'uneven'], ['think', 'uneven', 'less'], ['trouble', 'less', 'little'], ['think', 'little', 'fix'], ['warm', 'fix', 'calc'], ['think', 'calc', 'name'], ['outro', 'name', 'end']], poster: (c, A, pl) => window.Story.frame(c, pl, 8.0) };
})();
(window.QS_TIME??={})["01"]={"l1":{"d":2.806,"e":"018977009446333011113334244444211000026857845324324551100"},"l2":{"d":4.826,"e":"0224100004556515730014212100125524666564100000000166334439940001463494231354048874665323323306630"},"l3":{"d":1.447,"e":"03347988875201134420024455410"},"l4":{"d":4.724,"e":"04565446655310000000328396222201458500895456665321000000148503522685021015773232396333153204420"},"l5":{"d":4.182,"e":"017985943420356205854555555320000004567585984310037677714200176856412006212353211210"},"l6":{"d":4.772,"e":"013544434555655543210000000114296234411467205844566544220000000259309678173012361732325544302210"},"l7":{"d":3.855,"e":"022756878856887421000000005837986513376677841001699425215425245540032212210100"},"l8":{"d":5.499,"m":[2.781,5.499],"e":"04355995301446543772125595782155264213333456776310000000022134795730275326642000000047555766358755752236531320"},"l9":{"d":4.873,"m":[2.196,4.873],"e":"03488598830026515312395651014545466520000000028834198013684134444200000001234663367531323323540210"},"l10":{"d":3.624,"e":"0481005979667472231583153345664344676422100000000216495452221477755621310"},"l11":{"d":4.247,"e":"0286347988897543210000000045789811642788544654332100000012254848715754544235215730111"},"l12":{"d":4.41,"e":"02557512655214289223455655410000000015520456202610035974554102630792044002786112332044200"},"l13":{"d":3.348,"e":"0137517635493452696167663156775443100002234355463343873633223415320"},"l14":{"d":4.575,"e":"06820037778525986443257776875911636698777637753457777542210014637565134266631132124442132110"},"l15":{"d":2.934,"e":"03531563575554206777542001216346799522258736213455540476420"}};
