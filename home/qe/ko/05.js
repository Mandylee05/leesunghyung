/* 쉬운 편 5편 이야기: 똑같이 외쳤는데 왜 안 들릴까요? (SN비) */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: '사장님은 *손님을 많이*/모으고 싶어서|시장 골목에서 붕어빵을/사라고 *외치고* 있습니다.', say: '사장님은 ^손님을 많이 모으고 싶어서, 시장 골목에서 붕어빵을 ^사라고 외치고 있습니다.' },
  l2: { w: 'n', t: '어제는 손님들이/그 *목소리를 듣고* 찾아왔습니다.', say: '^어제는 손님들이, 그 목소리를 ^듣고 ^찾아왔습니다.' },
  l3: { w: 'n', t: '그런데 *오늘*은 똑같이 외쳐도/아무도 *돌아보지 않습니다.*', say: '그런데 ^오늘은, ^똑같이 외쳐도 아무도 ^돌아보지 않습니다.' },
  l4: { w: 'n', t: '목소리는 그대로인데/*왜 그럴까요?*', say: '목소리는 ^그대로인데, ^왜 그럴까요?' },
  l5: { w: 'n', t: '이유는/옆 가게 할머니가|오늘 *크게 틀어 놓은 노래*/때문이었습니다.', say: '이유는, 옆 가게 ^할머니가 오늘 ^크게 틀어 놓은 노래 때문이었습니다.' },
  l6: { w: 'n', t: '사장님 목소리가/노랫소리에 *묻혀 버렸습니다.*', say: '사장님 ^목소리가, 노랫소리에 ^묻혀 버렸습니다.' },
  l7: { w: 'n', t: '*조용한 곳*에서는/작은 목소리도 *잘 들립니다.*', say: '^조용한 곳에서는, ^작은 목소리도 ^잘 들립니다.' },
  l8: { w: 'n', t: '하지만 *시끄러운 곳*에서는|같은 목소리도/*잘 들리지 않습니다.*', say: '하지만 ^시끄러운 곳에서는, ^같은 목소리도 ^잘 들리지 않습니다.' },
  l9: { w: 'n', t: '그래서/잘 들릴지 알려면|목소리가 노랫소리보다/*몇 배 큰지*를 봐야 합니다.', say: '그래서 잘 들릴지 알려면, ^목소리가 ^노랫소리보다 ^몇 배 큰지를 봐야 합니다.' },
  l10: { w: 'n', t: '사장님이 *소리 재는 기계*로/재어 보니|두 소리의 크기가/*똑같았습니다.*', say: '사장님이 ^소리 재는 기계로 재어 보니, ^두 소리의 크기가 ^똑같았습니다.' },
  l11: { w: 'n', t: '노랫소리가/*목소리만큼 커서*|손님들이/*알아듣지 못한* 것입니다.', say: '노랫소리가 ^목소리만큼 커서, 손님들이 ^알아듣지 못한 것입니다.' },
  l12: { w: 'n', t: '그래서 사장님은/할머니에게|노랫소리를 *줄여 달라고*/부탁했습니다.', say: '그래서 사장님은 할머니에게, ^노랫소리를 줄여 달라고 ^부탁했습니다.' },
  l13: { w: 'n', t: '노래가 작아진 뒤에/다시 재어 보니|이제는 목소리가 노랫소리보다/*10배* 컸습니다.', say: '노래가 ^작아진 뒤에 ^다시 재어 보니, ^이제는 목소리가 노랫소리보다 ^열 배 컸습니다.' },
  l14: { w: 'n', t: '사장님이 아까와/*똑같이* 외쳤는데도|이번에는 손님들이/*듣고 찾아왔습니다.*', say: '사장님이 아까와 ^똑같이 외쳤는데도, 이번에는 손님들이 ^듣고 ^찾아왔습니다.' },
  l15: { w: 'n', t: '이렇게 *듣고 싶은 소리*가/*방해하는 소리*보다|몇 배 큰지 나타낸 값을/*SN비*라고 부릅니다.', say: '이렇게 ^듣고 싶은 소리가 ^방해하는 소리보다 ^몇 배 큰지 나타낸 값을, ^에스엔비라고 부릅니다.' },
  l16: { w: 'n', t: '*S*는 듣고 싶은 신호이고/*N*은 방해하는 잡음입니다.', say: '^에스는 듣고 싶은 신호이고, ^엔은 방해하는 잡음입니다.' },
  l17: { w: 'n', t: '*비*는 몇 배인지/비교한다는 뜻입니다.', say: '^비는, ^몇 배인지 비교한다는 뜻입니다.' },
};

// ---------- 이 편 내내 같은 약속: 목소리는 초록 둥근 물결 다섯 줄, 노래는 빨간 뾰족 물결 다섯 줄 ----------
// 노래의 세기가 10분의 1이 되면 물결의 높이와 굵기는 약 3.2분의 1(세기는 높이의 제곱)
const VO = '#93c98f', VOD = '#4d7f55', RED = '#d15a41', CREAM = '#fffaf0', SOFT = 1 / Math.sqrt(10);
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .62 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
const talkM = t => .35 + .6 * Math.abs(Math.sin(t * 6.4));
// 소리 물결. (x, y) 에서 dir 쪽으로 퍼진다. k 퍼져 나간 정도, p 물결의 높이(1 큰 소리), spike 뾰족, veil 뒤의 것을 덮는 정도
function waves(c, x, y, dir, s, o = {}) {
  const n = o.n || 5, k = o.k ?? 1, p = o.p ?? 1, h = o.half || .55, t = o.t || 0, col = o.col || (o.spike ? RED : VO), R0 = o.r0 ?? 42, D = o.step || 47; if (k <= 0 || (o.op ?? 1) <= 0) return;
  c.save(); c.globalAlpha *= clamp(o.op ?? 1);
  const pts = (r, amp) => { c.beginPath(); if (!amp) { c.arc(x, y, r, dir - h, dir + h); return; } const m = Math.max(4, 2 * Math.round(r * h / (16 * s))); for (let j = 0; j <= m; j++) { const a = dir - h + 2 * h * j / m, q = r + (j % 2 ? amp : -amp); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } };
  if (o.veil) alpha(c, o.veil, () => { pts(s * (R0 + D * (n - 1)) + 14 * s, 13 * s); c.lineTo(x, y); c.closePath(); c.fillStyle = '#efb7a0'; c.fill(); });
  for (let i = 0; i < n; i++) { const a = clamp(k * (n + .6) - i); if (a <= 0) continue; const q = Math.max(0, Math.sin(t * 5 - i * 1.15)) ** 3 * (o.still ? 0 : 1), r = s * (R0 + D * i - (1 - a) * 26 + q * 5), w = (o.lw || 9.5) * s * p; c.save(); c.globalAlpha *= a; for (const [cl, W] of [[INK, w + Math.max(3.4, 8 * s * Math.min(1, p * 1.4))], [col, Math.max(2.6, w)]]) { pts(r, o.spike ? 12 * s * p : 0); paint(c, null, cl, W); } c.restore(); }
  c.restore();
}
const nota = (c, x, y, s, r = 0, col = RED) => at(c, x, y, s, r, () => { for (const [cl, w] of [[INK, 9], [col, 0]]) { circ(c, 0, 0, [12 + w * .4, 9.5 + w * .4], cl, null); line(c, [[10, -2], [10, -42]], cl, 5 + w); path(c, 'M10 -42C15 -31 27 -31 24 -15', null, cl, 5 + w); } });
// 큰 스피커. 바닥 가운데 (x, y), 폭 130, 높이 200. on 소리가 나는 정도
function spk(c, x, y, s, o = {}) {
  const lw = 5 / Math.sqrt(s), on = o.on ?? 1, t = o.t || 0, b = Math.abs(Math.sin(t * 4.7)) * on;
  at(c, x, y, s, 0, () => {
    if (o.shadow !== 0) alpha(c, .16, () => circ(c, 0, 2, [76, 9], INK, null)); rect(c, -65, -200, 130, 198, 13, '#a9835d', INK, lw * 1.15); rect(c, -54, -189, 108, o.dial ? 88 : 122, 9, '#866549', null);
    const Y = o.dial ? -145 : -128, r = o.dial ? 42 : 52; circ(c, 0, Y, r, '#efe0c0', INK, lw); circ(c, 0, Y, r * .77 + b * 2, mix('#a39a8c', RED, clamp(on * 2)), INK, lw * .9); circ(c, 0, Y, r * .33 + b * 2, '#efe0c0', INK, lw * .8);
    if (o.dial) { const k = o.k ?? 1; rect(c, -57, -95, 114, 86, 9, CREAM, INK, lw * .8); text(c, '작게', -28, -27, { s: 23.5, w: 900, c: k < .4 ? VOD : '#a08f7a' }); text(c, '크게', 28, -27, { s: 23.5, w: 900, c: k > .6 ? RED : '#a08f7a' }); const a = lerp(-2.7, -.44, k); circ(c, 0, -65, 20, C.sage, INK, lw * .8); line(c, [[0, -65], [Math.cos(a) * 17, -65 + Math.sin(a) * 17]], CREAM, 6); }
    else { circ(c, 0, -34, 15, C.sage, INK, lw * .8); const a = lerp(-2.6, -.54, o.k ?? 1); line(c, [[0, -34], [Math.cos(a) * 12, -34 + Math.sin(a) * 12]], CREAM, 5); for (const q of [-1, 1]) circ(c, q * 36, -34, 5, '#866549', null); }
  });
}
// 소리 재는 기계. 받침 바닥 가운데 (x, y). v 0~1 바늘, on 이 아니면 화면이 꺼져 바늘이 없다. leg 다리를 늘인 길이
function meter(c, x, y, s, v, o = {}) {
  const L = o.leg || 0, on = o.on;
  at(c, x, y, s, 0, () => {
    alpha(c, .15, () => circ(c, 0, 2, [36, 7], INK, null)); for (const q of [-27, 27, 0]) line(c, [[0, -30 - L], [q, -2]], INK, 8); at(c, 0, -L, 1, 0, () => {
      line(c, [[0, -112], [0, -128]], INK, 11); circ(c, 0, -134, 15, '#c9cfc4', INK, 5); path(c, 'M-9 -138L9 -130M-9 -130L7 -141', null, '#8a9488', 2.6);
      rect(c, -42, -116, 84, 92, 13, C.sage, INK, 5.5); rect(c, -33, -107, 66, 52, 8, on ? CREAM : '#a9b5a6', INK, 3.6);
      if (on) { c.beginPath(); c.arc(0, -62, 31, -2.65, -.5); paint(c, null, '#d9cba8', 6); const a = lerp(-2.6, -.95, clamp(v)); line(c, [[0, -62], [Math.cos(a) * 33, -62 + Math.sin(a) * 33]], INK, 5); circ(c, 0, -61, 5, INK, null); }
      for (const q of [-1, 0, 1]) circ(c, q * 20, -40, 6, on ? C.goldL : '#c3c9b8', INK, 3); });
  });
}

// ---------- 시장 골목: 왼쪽은 사장님, 오른쪽은 할머니. z 0 은 사장님 가게만, 1 은 두 가게 ----------
const SHOUT = { mood: 'happy', eyes: 'arc', look: [.35, .1], handL: [-46, -122], handR: [46, -122] };
const vsrc = z => { const Z = lerp(1.12, .8, z), x = lerp(150, 100, z), y = lerp(612, 560, z); return [x + 54 * Z, y - 138 * Z, lerp(.16, .28, z), Z, x, y]; };
function street(c, t, o = {}) {
  const z = o.z || 0, [vx, vy, vd, Z, bx, by] = vsrc(z), gx = lerp(740, 446, z), sx = lerp(800, 468, z), sy = lerp(828, 784, z), q = .95 * Z / .8, sp = o.p ?? 1, song = o.song || 0;
  A.night(c, t, by - 12); const sh = o.shout ?? 1;
  A.shop(c, bx, by, Z, t, { who: 'boss', c: C.terra, act: { ...SHOUT, talk: sh ? talkM(t) : 0, ...o.boss } });
  if (z > .02) A.shop(c, gx, by, Z, t + 1, { who: 'granny', c: C.sage, act: { mood: 'smile', eyes: 'arc', tilt: Math.sin(t * 2.4) * .07, handL: [-46, -80], handR: [46, -80], ...o.granny } });
  if (z > .02) spk(c, sx, sy, q, { t, on: song ? lerp(.55, 1, sp) : 0, k: sp > .6 ? 1 : .12 });
  const V = () => waves(c, vx, vy, vd, Z, { k: o.vk ?? 1, t }), S = () => waves(c, sx - 50 * q, sy - 140 * q, Math.PI + (sp < .6 ? .85 : .62), Z, { k: song, t, spike: 1, p: sp, veil: o.veil || 0, half: sp < .6 ? .35 : .55 });
  if (sp < .6) { S(); V(); } else { V(); S(); }
  o.folk?.();
}
const day = (c, s, k) => { if (k > 0) at(c, 392, 214, k, 0, () => { rect(c, -84, -62, 168, 124, 14, CREAM, INK, 6); rect(c, -84, -62, 168, 30, [14, 14, 0, 0], C.terra, INK, 6); for (const q of [-44, 44]) line(c, [[q, -72], [q, -50]], INK, 9); text(c, s, 0, 17, { s: 58, w: 900 }); }); };
const title = c => { text(c, '똑같이 외쳤는데', 270, 82, { s: 52, w: 900, c: CREAM, line: INK, lw: 15 }); text(c, '왜 안 들릴까요?', 270, 148, { s: 58, w: 900, c: C.goldL, line: INK, lw: 16 }); };
// 걷는 사람. x 로 걸음을 정한다
const goer = (c, n, x, y, s, t, mv, o = {}) => who(c, n, { x, y, s: s * (n === 'kid' ? 1.2 : 1), t, walk: mv ? x / (74 * s) : undefined, handL: [-32, -70], handR: [32, -70], ...o });
const GO = [['kid', 180], ['man', 292], ['lady', 404]], REST = [112, 224, 336], GV = 18, GY = 772, GS = .95;   // 어제와 오늘의 출발 자리와 빠르기는 똑같다
const songTag = (c, k) => lab(c, 468, 570, '노래', { s: k, fs: 32, w: 84, c: RED, tc: '#fff6e2' });

const shots = [], add = s => shots.push(s), Zr = v => Math.max(0, v);
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1.2, sfx: s => [['pop', s.m('l1', 0), .7], ['whoosh', s.m('l1', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), m = u.m('l1', 1), k = pop(t, a - .1) * (1 - seg(t, m - .5, m - .15)), sh = t > m - .1;
  street(c, t, { shout: sh, vk: clamp((t - m) / 1.1), boss: sh ? {} : { mood: t > a ? 'happy' : 'smile', look: [.6, -.5], handL: [-46, -74], handR: [46, -74] } });
  if (k > 0) { circ(c, 232, 420, 7 * k, CREAM, INK, 4.5); circ(c, 252, 396, 11 * k, CREAM, INK, 4.5); at(c, 392, 318, k, 0, () => { circ(c, 0, 0, [140, 100], CREAM, INK, 6); c.save(); c.beginPath(); c.ellipse(0, 0, 136, 96, 0, 0, TAU); c.clip(); ['student', 'lady', 'man', 'aunt', 'kid'].forEach((n, i) => who(c, n, { x: -96 + i * 48, y: 74 + (i % 2) * 10, s: n === 'kid' ? .78 : .6, t, mood: 'happy', seed: i, shadow: 0, handL: [-30, -70], handR: [30, -70] })); c.restore(); }); }
  title(c); } });
// 어제: 지나가던 손님들이 소리를 듣고 돌아서서 찾아온다
add({ id: 'yest', lines: ['l2'], tr: 'push', pre: .5, post: 1.2, sfx: s => [['paper', s.m('l2', 0) - .1, .5], ['pop', s.m('l2', 1), .6], ['step', s.m('l2', 2), .5], ['step', s.m('l2', 2) + .35, .5], ['step', s.m('l2', 2) + .7, .5]], draw(c, u) {
  const t = u.t, h = u.m('l2', 1), g = u.m('l2', 2) - .15;
  street(c, t, { folk: () => GO.forEach(([n, x0], i) => { const x1 = x0 + GV * h, b = seg(t, g + i * .12, g + 1.25 + i * .12), hear = t > h + i * .08, x = hear ? lerp(x1, REST[i], b) : x0 + GV * t, mv = !hear || (b > 0 && b < 1); goer(c, n, x, GY - A.pulse(t, h + i * .08, .35) * 12, GS, t, mv, hear ? { mood: 'happy', look: [-1, -.3], seed: i, ...(b >= 1 ? { handL: [-44, -98] } : {}) } : { mood: 'calm', look: [1, .1], seed: i }); }) });
  day(c, '어제', pop(t, u.m('l2', 0) - .1)); } });
// 오늘: 같은 자리, 같은 목소리인데 손님들은 그대로 지나간다
add({ id: 'today', lines: ['l3'], tr: 'push', pre: .5, post: 1.3, sfx: s => [['paper', s.m('l3', 0) - .1, .5], ['step', s.m('l3', 1), .4], ['step', s.m('l3', 1) + .4, .4], ['step', s.m('l3', 1) + .8, .4], ['sad', s.m('l3', 2) + .4, .5]], draw(c, u) {
  const t = u.t, h = u.m('l3', 1), e = u.b('l3') + .35, sad = t > u.m('l3', 2) + .45;
  street(c, t, { boss: sad ? { mood: 'worry', eyes: undefined, look: [.8, .3] } : {}, folk: () => GO.forEach(([n, x0], i) => { const x = x0 + GV * Math.min(t, h) + (610 - GO[0][1] - GV * h) * clamp((t - h) / (e - h), 0, 2) ** 1.25; if (x < 640) goer(c, n, x, GY, GS, t, 1, { mood: 'calm', look: [1, .1], seed: i }); }) });
  day(c, '오늘', pop(t, u.m('l3', 0) - .1)); } });
const table = (c, y) => { rect(c, -20, y, 580, 26, 4, C.woodL, INK, 6); rect(c, -20, y + 26, 580, 960 - y, 0, C.wood, INK, 6); };
// 목소리는 어제와 오늘이 똑같다
const same = (c, x, s, k, t, hi) => at(c, x, 196, k, 0, () => { rect(c, -112, -112, 224, 224, 18, CREAM, INK, 6); text(c, s, 0, -76, { s: 40, w: 900 }); c.save(); c.beginPath(); c.rect(-108, -56, 216, 164); c.clip(); who(c, 'boss', { x: -62, y: 136, s: .82, t, ...SHOUT, talk: talkM(t), shadow: 0 }); c.restore(); waves(c, -34, 32, 0, .46, { k: hi, t }); });
add({ id: 'why', lines: ['l4'], tr: 'iris', iris: [150, 430], pre: .5, post: 1.1, sfx: s => [['pop', s.m('l4', 0) - .6, .5], ['pop', s.m('l4', 0) - .3, .5], ['ding', s.m('l4', 0) + .2, .5], ['boing', s.m('l4', 1), .4]], draw(c, u) {
  const t = u.t, a = u.m('l4', 0), w = u.m('l4', 1), q = seg(t, a - .3, a + .4); A.plain(c, '#cfdccb', '#8fa693');
  who(c, 'boss', { x: 262, y: 900, s: 2.5, t, mood: 'think', look: [t < w ? 0 : .8, -.7], tilt: .1 * seg(t, w - .3, w + .5), handL: [-46, -58], handR: [22, -106] }); table(c, 766);
  same(c, 130, '어제', pop(t, a - .7), t, q); same(c, 410, '오늘', pop(t, a - .4), t, q); const e = pop(t, a + .2); if (e > 0) at(c, 270, 206, e, 0, () => { circ(c, 0, 0, 34, C.goldL, INK, 5.5); line(c, [[-15, -8], [15, -8]], INK, 8); line(c, [[-15, 9], [15, 9]], INK, 8); });
  if (t > w) A.mark(c, 464, 430, 2 * pop(t, w), .1, '?'); } });
// 화면이 옆으로 넓어지며 까닭이 보인다
const PASS = [['man', 212], ['lady', 326]];
add({ id: 'song', lines: ['l5', 'l6'], tr: 'push', pre: .6, gap: .8, post: 1.5, sfx: s => [['slide', s.a('l5') + .2, .4], ['pop', s.m('l5', 0), .5], ['thud', s.m('l5', 1), .6], ['pop', s.m('l6', 0), .6], ['whoosh', s.m('l6', 1), .6]], draw(c, u) {
  const t = u.t, g = u.m('l5', 0), b = u.m('l5', 1), v = u.m('l6', 0), x = u.m('l6', 1), z = seg(t, u.a('l5') - .1, g + .1), puz = t > x + .35;
  street(c, t, { z, song: clamp((t - b + .1) / 1.1), veil: .8 * seg(t, x - .1, x + .6), folk: () => PASS.forEach(([n, X], i) => goer(c, n, X + (1 - z) * 70, lerp(GY, 784, z), lerp(GS, .92, z), t, 0, { mood: 'calm', look: puz ? [i ? .5 : -.5, -.3] : [.6, .1], seed: i, ...(puz ? { mood: 'think', handR: [48, -150] } : {}) })) });
  lab(c, 279, 372, '목소리', { s: pop(t, v), fs: 32, w: 106, c: VO }); songTag(c, pop(t, b + .5)); } });

// ---------- 조용한 곳과 시끄러운 곳: 두 사람, 거리, 목소리는 똑같고 스피커 소리만 다르다 ----------
function room(c, t, y, o) {
  const H = 340, loud = o.loud; c.save(); c.beginPath(); c.roundRect(14, y, 512, H, 20); c.clip(); c.fillStyle = loud ? '#f3dfc3' : '#e2ebdc'; c.fillRect(0, y, 540, H); c.fillStyle = loud ? '#dcbf93' : '#c5d5bf'; c.fillRect(0, y + 290, 540, 60);
  who(c, 'girl', { x: 104, y: y + 392, s: 1.72, t, mood: 'smile', look: [.8, 0], talk: o.v > 0 && !o.mute ? talkM(t) * .5 : 0, handL: [-36, -66], handR: [38, -80] });
  who(c, 'student', { x: 436, y: y + 392 + (o.nod || 0) * 9, s: 1.27, t, look: [-.9, .1], mood: 'calm', handL: [-38, -66], handR: [38, -66], ...o.lis });
  const V = () => waves(c, 176, y + 204, 0, 1, { n: 3, r0: 34, step: 56, half: .3, lw: 6.5, k: o.v, t }); V();   // 두 칸의 목소리는 똑같다
  if (loud) { waves(c, 272, y + 88, Math.PI / 2, 1, { n: 4, r0: 58, step: 45, half: .42, spike: 1, k: o.noise, veil: .5 * (o.cover || 0), t }); alpha(c, 1 - (o.cover || 0), V); }   // 또렷하던 목소리가 차츰 덮인다
  at(c, 272, y + 118, 1, 0, () => { for (const q of [-1, 1]) line(c, [[q * 34, 6], [q * 34, 18]], INK, 8); rect(c, -56, 0, 112, 11, 3, C.wood, INK, 4.5); });
  spk(c, 272, y + 117, .56, { t, on: loud ? o.noise : 0, k: loud ? 1 : .05, shadow: 0 });
  c.restore(); rect(c, 14, y, 512, H, 20, null, INK, 6); lab(c, loud ? 116 : 102, y + 34, loud ? '시끄러운 곳' : '조용한 곳', { fs: 32, c: loud ? RED : CREAM, tc: loud ? '#fff6e2' : INK });
}
add({ id: 'rooms', lines: ['l7', 'l8'], tr: 'push', pre: .6, gap: .8, post: 1.4, sfx: s => [['pop', s.m('l7', 1), .5], ['ding', s.m('l7', 2), .6], ['thud', s.m('l8', 0), .6], ['pop', s.m('l8', 1), .5], ['boing', Math.max(s.m('l8', 2), s.m('l8', 1) + 1.1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l7', 1), b = u.m('l7', 2), A8 = u.a('l8'), n = u.m('l8', 0), v = u.m('l8', 1), X = Math.max(u.m('l8', 2), v + 1.1), veil = 1 - seg(t, A8 - .2, A8 + .15); A.paper(c);
  const nod = t > b ? Math.max(0, Math.sin(clamp((t - b) / 1.3) * TAU * 2)) : 0;
  room(c, t, 72, { v: clamp((t - a + .15) / .5), nod, lis: t > b ? { mood: 'happy' } : {} }); if (t > b) star(c, 372, 216, (t - b) / .7, 1.2), star(c, 500, 200, (t - b - .15) / .7, 1.2);
  room(c, t, 428, { loud: 1, v: clamp((t - v + .15) / .5), cover: seg(t, v + .85, v + 1.35), noise: clamp((t - n + .1) / .9), lis: t > X ? { mood: 'worry', eyes: 'dot', handL: [-50, -152], tilt: -.08 } : {} }); if (t > X) A.mark(c, 492, 494, .95 * pop(t, X), .1, '?');
  if (veil > 0) alpha(c, .8 * veil, () => { c.fillStyle = '#f7f1e0'; c.fillRect(0, 422, 540, 352); }); } });
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };

// ---------- 두 기둥: 세로는 소리의 세기, 한 칸의 크기는 모두 같다 ----------
const BX = [178, 408], BW = 104;
function pillars(c, o) {
  const { base, cell } = o, top = base - cell * 10;
  at(c, 50, (base + top) / 2, 1, -Math.PI / 2, () => text(c, '소리의 세기', 0, 0, { s: 33, w: 900 })); line(c, [[84, base], [84, top - 6]], INK, 5); path(c, 'M0 0', null, null, 0); at(c, 84, top - 10, 1, 0, () => path(c, 'M-10 8L0 -8L10 8Z', INK, INK, 3)); line(c, [[80, base], [500, base]], INK, 6);
  [[o.v, VO, '목소리', o.vs ?? 1, o.va ?? 1], [o.n, RED, '노래', o.ns ?? 1, o.na ?? 1]].forEach(([val, col, name, k, al], i) => { if (k <= 0) return; const x = BX[i];
    alpha(c, clamp(k), () => { for (let j = 0; j < 10; j++) rect(c, x - BW / 2, base - (j + 1) * cell, BW, cell, 3, mix(CREAM, col, .07), mix(CREAM, INK, .28), 2.5); text(c, name, x, base + 27, { s: 35, w: 900, c: i ? '#b5452f' : VOD }); });
    alpha(c, al, () => { for (let j = 0; j < 10; j++) { const f = clamp(val - j); if (f <= 0) continue; const hi = o.hi && o.hi[0] === i ? clamp(1 - Math.abs(o.hi[1] - j) / 1.2) : 0; at(c, x, base - (j + .5) * cell, back(Math.min(1, f * 1.6)), 0, () => rect(c, -BW / 2, -cell / 2, BW, cell, 4, mix(col, '#fff6d0', hi * .75), INK, 4.5)); }
      const N = Math.round(val); if (o.num && val > .4) text(c, String(N), x, base - Math.ceil(val - .01) * cell - 24, { s: 38, w: 900, c: i ? '#b5452f' : VOD }); }); });
}
const eq = (c, x, y, k, parts, fs = 46) => { if (k <= 0) return; at(c, x, y, k, 0, () => parts.forEach(([s, X, col, z]) => at(c, X, 0, z ?? 1, 0, () => text(c, s, 0, 0, { s: fs, w: 900, c: col || INK })))); };
// 아래 줄: 왼쪽 사장님, 오른쪽 스피커, 가운데에 손님과 그 옆에 세운 기계
const VX = 110, SX = 444, MX = 242, KX = 303, BO = 70, FY = 784;
function scene(c, t, o) {
  const dy = o.dy || 0, bx = o.bx ?? BO; A.paper(c); c.save(); c.translate(0, dy); c.fillStyle = '#dfe5d3'; c.fillRect(0, 764, 540, 200 - dy); line(c, [[0, 764], [540, 764]], '#b9c6b2', 4);
  spk(c, 480, FY, .84, { t, on: o.sk > 0 ? lerp(.55, 1, o.p ?? 1) : 0, k: (o.p ?? 1) > .6 ? 1 : .12 });
  waves(c, VX, 676, 0, .46, { k: o.vk, t, op: o.vo ?? 1 }); waves(c, SX, 676, Math.PI, .46, { k: o.sk, t, spike: 1, p: o.p ?? 1, op: o.so ?? 1 });
  if (o.cust !== 0) who(c, 'lady', { x: KX, y: FY, s: .82, t, mood: 'calm', look: [0, .1], handL: [-32, -60], handR: [32, -60], ...o.cust });
  if (o.m) meter(c, o.mx ?? MX, FY + 2 - (o.lift || 0), .68 * o.m, o.mv || 0, { on: o.mon, leg: 34 });
  who(c, 'boss', { x: bx, y: FY, s: .82, t, ...(o.vk > 0 ? { ...SHOUT, talk: talkM(t) } : { mood: 'smile', look: [.8, 0], handL: [-44, -66], handR: [46, -70] }), ...o.boss });
  c.restore(); if (o.panel !== 0) alpha(c, o.panel ?? 1, () => at(c, 270, 306, lerp(.9, 1, o.panel ?? 1), 0, () => rect(c, -254, -242, 508, 484, 18, CREAM, INK, 6)));
}
const PIL = { base: 494, cell: 31 }, EQ1 = [['10', -130, VOD], ['÷', -78], ['10', -26, '#b5452f'], ['=', 30], ['1배', 92]];
// 재는 차례: 사장님이 기계를 들고 와(P1~P2) 손님 옆에 놓고(P3) 돌아가서(P4) 외친다. f 목소리를 재는 때, g 노래를 재는 때
const turn = u => { const b9 = u.b('l9'), m = u.m('l10', 0), two = u.m('l10', 1), P0 = b9 + .1, P1 = P0 + .35, P2 = Math.max(u.a('l10') + .1, P1 + .75), P3 = P2 + .4, P4 = P3 + .8, f0 = Math.max(m + .5, P4 + .1), f1 = Math.max(two - .15, f0 + .8), g0 = f1 + .2, g1 = Math.max(u.m('l10', 2) + .2, g0 + 1.05); return { P0, P1, P2, P3, P4, f0, f1, g0, g1 }; };
add({ id: 'measure', lines: ['l9', 'l10', 'l11'], tr: 'push', pre: .6, gap: 1.1, post: 1.4, sfx: s => { const { P0, P1, P2, P3, f0, f1, g0, g1 } = turn(s); return [['pop', s.m('l9', 0), .6], ['pop', s.m('l9', 1), .6], ['boing', s.m('l9', 2), .5], ['pop', P0, .6], ['step', P1 + .1, .4], ['step', P1 + .45, .4], ['thud', P2 + .2, .4], ['step', P3 + .1, .4], ['step', P3 + .45, .4], ...[0, 1, 2, 3].map(i => ['tick', lerp(f0, f1, i / 3), .6]), ...[0, 1, 2, 3].map(i => ['tick', lerp(g0, g1, i / 3), .6]), ['ding', g1 + .05, .7], ['pop', s.m('l11', 0), .6], ['boing', s.m('l11', 1), .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l9', 0), b = u.m('l9', 1), q = u.m('l9', 2), A11 = u.a('l11'), o1 = u.m('l11', 0), no = u.m('l11', 1), { P0, P1, P2, P3, P4, f0, f1, g0, g1 } = turn(u);
  const v = 10 * clamp((t - f0) / (f1 - f0)), n = 10 * clamp((t - g0) / (g1 - g0)), off = 1 - seg(t, P0 - .1, P0 + .1), fin = seg(t, A11 - .3, A11);
  const go = seg(t, a - .85, a - .3), vk = t < P1 ? clamp((t - .3) / .6) * off : t < f1 + .1 ? clamp((t - f0 + .25) / .4) : fin, sk = t < P1 ? clamp((t - .7) / .6) * off : t < g1 + .3 ? clamp((t - g0 + .1) / .35) : fin, mv = t < f1 + .1 ? v / 10 : t < g0 + .05 ? 0 : n / 10;
  const bx = lerp(BO, MX - 54, seg(t, P1, P2) - seg(t, P3, P4)), carry = t > P0 && t < P2 + .3, back_ = t > P3 && t < P4, wk = (t > P1 && t < P2) || back_;
  scene(c, t, { dy: -230 * (1 - go), panel: go, vk, sk, vo: t > f1 && t < A11 - .3 ? 1 - seg(t, f1, f1 + .15) : 1, so: t > g1 && t < A11 - .3 ? 1 - seg(t, g1 + .4, g1 + .7) : 1,
    bx, m: pop(t, P0), mx: t < P2 ? bx + 54 : MX, lift: 14 * (1 - seg(t, P2, P2 + .25)), mv, mon: t > f0 - .2 && t < g1 + .3,
    boss: t > no + .2 ? { mood: 'worry', eyes: undefined, talk: 0, handL: [-44, -66], handR: [46, -70] } : t > P0 && t < P4 ? { walk: wk ? bx / (74 * .82) : undefined, look: back_ ? [-.8, 0] : [.8, .2], ...(carry ? { handL: [22, -72], handR: [54, -92] } : {}) } : {},
    cust: t > no ? { mood: 'worry', eyes: 'dot', tilt: .1, look: [-.4, -.2], handR: [49, -150] } : t < P0 ? { mood: 'think', look: go < 1 ? [Math.sin(t * 2) * .8, 0] : [0, -.8], ...(go < 1 ? { handR: [49, -150] } : {}) } : { look: [-.7, .3] } });
  if (go >= 1) pillars(c, { ...PIL, v: t < f0 ? 0 : v, n: t < g0 ? 0 : n, vs: pop(t, a), ns: pop(t, b), num: t > f0 });
  const h = pop(t, q) * (1 - seg(t, o1 - .3, o1)); if (h > 0) at(c, 293, 330, h, 0, () => text(c, '몇 배?', 0, 0, { s: 38, w: 900 }));
  if (t > g1) { const k = seg(t, g1, g1 + .35), y = PIL.base - PIL.cell * 10; c.save(); c.setLineDash([12, 9]); line(c, [[BX[0] + BW / 2 + 6, y], [lerp(BX[0] + BW / 2 + 6, BX[1] - BW / 2 - 6, k), y]], C.goldD, 6); c.restore(); }
  eq(c, 293, 104, pop(t, o1), EQ1);
  const L = pop(t, P3 + .3) * (1 - seg(t, f1 - .3, f1)); if (L > 0) { alpha(c, L, () => line(c, [[MX, 600], [MX, 648]], INK, 4.5)); lab(c, MX, 582, '소리 재는 기계', { s: L, fs: 30, w: 204 }); }
  if (t > no) A.mark(c, 364, 604, .72 * pop(t, no), .1, '?'); } });

// ---------- 할머니에게 부탁한다 ----------
add({ id: 'ask', lines: ['l12'], tr: 'push', pre: .5, post: 2.2, sfx: s => [['pop', s.m('l12', 0), .4], ['tick', s.m('l12', 1) + .75, .6], ['tick', s.m('l12', 1) + 1, .6], ['tick', s.m('l12', 1) + 1.25, .5], ['ding', s.m('l12', 1) + 1.8, .5]], draw(c, u) {
  const t = u.t, n = u.m('l12', 0), b = u.m('l12', 1), T = b + .65, k = 1 - seg(t, T, T + 1.2), p = lerp(SOFT, 1, k), bow = seg(t, b - .15, b + .15) - seg(t, b + .7, b + 1);
  A.night(c, t, 600); A.stall(c, { x: 412, y: 612, s: .98, t, c: C.sage, signFace: 'smile' });
  waves(c, 268, 560, -Math.PI / 2, 1.12, { t, spike: 1, p, half: .5, k: clamp((t + .4) / .8) }); spk(c, 268, 782, 1.3, { t, on: lerp(.55, 1, k), dial: 1, k: lerp(.05, 1, k) });
  who(c, 'boss', { x: 86, y: 782, s: 1.22, t, mood: k < .2 ? 'happy' : 'worry', eyes: k < .2 ? undefined : 'dot', look: [.9, -.1], lean: .16 * bow, handL: t > n && t < b - .2 ? [-40, -66] : [-5, -98], handR: t > n && t < b - .2 ? [78, -112] : [9, -98] });
  who(c, 'granny', { x: 440, y: 782, s: 1.22, t, mood: 'smile', eyes: 'arc', look: t > T - .2 ? [-.6, .5] : [-.8, 0], tilt: t > b && t < T ? .1 * Math.sin((t - b) / .65 * Math.PI) : 0, handL: [lerp(-46, -88, seg(t, T - .3, T)), lerp(-66, -74, seg(t, T - .3, T))], handR: [46, -66] });
  } });

// ---------- 다시 재기: 목소리는 그대로, 노래만 열 칸에서 한 칸으로 ----------
add({ id: 'again', lines: ['l13'], tr: 'push', pre: .7, post: 1.7, sfx: s => { const b = s.m('l13', 1), i = s.m('l13', 2); return [...[0, 1, 2].map(j => ['tick', lerp(b, i - .3, j / 2), .5]), ['slide', i, .5], ['ding', s.m('l13', 3), .8]]; }, draw(c, u) {
  const t = u.t, b = u.m('l13', 1), i = u.m('l13', 2), T = u.m('l13', 3), e0 = i - .25, d1 = lerp(i, T, .55), n = lerp(10, 1, seg(t, i, d1)), win = t > T + .5, OLD = .32;   // OLD 다시 재기 전의 옛 값은 흐리게
  scene(c, t, { p: SOFT, vk: t < b - .2 ? 0 : t < e0 ? clamp((t - b + .2) / .4) : win ? clamp((t - T - .5) / .4) : 0, sk: t < b - .2 ? 1 - seg(t, b - .45, b - .2) : t < e0 ? 0 : clamp((t - e0) / .4), m: 1, mon: t > b - .2 && t < T + .4, mv: t < b - .2 ? 0 : t < e0 ? clamp((t - b) / .5) : .1 * clamp((t - i) / .4), cust: win ? { mood: 'happy', look: [-.7, 0] } : { look: [-.7, .3] } });
  const cnt = clamp((t - d1) / Math.max(.3, T + .1 - d1)); pillars(c, { ...PIL, v: 10, n, num: 1, va: lerp(OLD, 1, seg(t, b - .2, b + .2)), na: lerp(OLD, 1, seg(t, e0 - .1, i + .1)), hi: t > b - .2 && t < e0 ? [0, lerp(-1, 11, clamp((t - b + .2) / Math.max(.6, e0 - b)))] : cnt > 0 && cnt < 1 ? [0, cnt * 11 - .5] : null });
  alpha(c, OLD * (1 - seg(t, b - .5, b - .2)), () => eq(c, 293, 104, 1, EQ1));
  eq(c, 293, 104, pop(t, T), [['10', -122, VOD], ['÷', -70], ['1', -30, '#b5452f'], ['=', 12], ['10배', 90]]); } });

// ---------- 같은 자리, 같은 자세, 같은 목소리. 이번에는 들린다 ----------
const LAST = [['kid', 66, 60], ['man', 168, 162], ['lady', 270, 264]];
add({ id: 'heard', lines: ['l14'], tr: 'push', pre: .6, post: 1.5, sfx: s => [['whoosh', s.m('l14', 0), .5], ['ding', s.m('l14', 1), .7], ['step', s.m('l14', 2), .5], ['step', s.m('l14', 2) + .35, .5], ['step', s.m('l14', 2) + .7, .5], ['cheer', s.m('l14', 2) + 1, .35]], draw(c, u) {
  const t = u.t, m = u.m('l14', 0), h = u.m('l14', 1), g = u.m('l14', 2) - .15;
  street(c, t, { z: 1, song: 1, p: SOFT, vk: clamp((t - m + .1) / .9), shout: t > m - .15, boss: t > m - .15 ? {} : { mood: 'smile', look: [.6, .2], handL: [-46, -74], handR: [46, -74] }, folk: () => LAST.forEach(([n, x0, xe], i) => { const hh = h + i * .07, hear = t > hh, x1 = x0 + 15 * hh, b = seg(t, g + i * .1, g + 1.2 + i * .1), x = hear ? lerp(x1, xe, b) : x0 + 15 * t; goer(c, n, x, 784 - A.pulse(t, hh, .35) * 10, .92, t, !hear || (b > 0 && b < 1), hear ? { mood: 'happy', look: [-1, -.2], seed: i } : { mood: 'calm', look: [1, .1], seed: i }); }) }); songTag(c, 1); } });

// ---------- 이름 붙이기 ----------
add({ id: 'name', lines: ['l15', 'l16', 'l17'], tr: 'push', pre: .6, gap: .8, post: 2.7, sfx: s => [['pop', s.m('l15', 0), .5], ['pop', s.m('l15', 1), .5], ['ding', s.m('l15', 2), .5], ['tada', s.m('l15', 3), .8], ['pop', s.m('l16', 0), .6], ['pop', s.m('l16', 1), .6], ['pop', s.m('l17', 0), .5], ['ding', s.m('l17', 1), .7]], draw(c, u) {
  const t = u.t, a = u.m('l15', 0), b = u.m('l15', 1), x = u.m('l15', 2), N = u.m('l15', 3), S = u.m('l16', 0), No = u.m('l16', 1), R = u.m('l17', 0), Q = u.m('l17', 1);
  scene(c, t, { vk: clamp((t - a + .1) / .7), sk: clamp((t - b + .1) / .7), p: SOFT, cust: 0, panel: 0 });
  const z = seg(t, x - .75, x - .1), f = seg(t, Q - .15, Q + .25); alpha(c, lerp(1, .28, f), () => pillars(c, { base: lerp(542, 558, z), cell: lerp(34, 19, z), v: 10, n: 1, num: 1 }));   // 끝에는 기둥을 흐리게 하고 뜻만 남긴다
  eq(c, 277, 282, pop(t, x), [['10', -170, VOD], ['÷', -92], ['1', -14, '#b5452f'], ['=', 64], ['10배', 150]], 38);
  if (f > 0) alpha(c, f, () => eq(c, 277, 219, 1, [['신호', -170, VOD], ['÷', -92], ['잡음', -14, '#b5452f'], ['=', 64], ['몇 배', 150, null, bump(t, Q + .2, .12)]], 48));
  if (t > N) at(c, 270, 108, pop(t, N, .35), 0, () => [['S', -112, VO, S], ['N', -18, RED, No], ['비', 90, C.goldL, R]].forEach(([s, X, col, w]) => at(c, X, 0, bump(t, w, .1, .5), 0, () => text(c, s, 0, 0, { s: 112, w: 900, c: col, line: INK, lw: 22 }))));
  lab(c, 194, 752, 'S 신호', { s: pop(t, S), fs: 35, c: VO }); lab(c, 346, 752, 'N 잡음', { s: pop(t, No), fs: 35, c: RED, tc: '#fff6e2' }); } });

(window.QS ??= {})['05'] = { name: '똑같이 외쳤는데 왜 안 들릴까요?', lines, shots, words: '똑같이 외쳤는데 왜 안 들릴까요 어제 오늘 목소리 노래 조용한 시끄러운 곳 소리의 세기 몇 배 소리 재는 기계 작게 크게 신호 잡음 비 SN ÷ = 0123456789',
  music: [['intro_hook', 'goal', 'today'], ['night', 'today', 'song', { gain: .5 }], ['think', 'song', 'ask'], ['warm', 'ask', 'name'], ['outro', 'name', 'end']],
  poster: c => { street(c, 1.3, { z: 1, song: 1, veil: .8, folk: () => PASS.forEach(([n, X], i) => goer(c, n, X, 784, .92, 1, 0, { mood: 'think', seed: i, handR: [48, -150] })) }); title(c); } };
})();
(window.QS_TIME??={})["05"]={"l1":{"d":6.117,"m":[2.922,6.117],"k":[0.76,4.726],"e":"136677557656664421233327635534423431243300342289852100000001332982675674563236776201188970895652257722322023514322133211320"},"l2":{"d":4.812,"k":[0.015,3.069,3.749],"e":"0452168667777777532000001234234234955666654001176223112464648711210000254443024829986333232320110"},"l3":{"d":5.045,"k":[0.934,2.129,3.681],"e":"02238865569999887652124455443554442000000005106714456521352488600178667524114783443874322234552255320"},"l4":{"d":2.589,"k":[0.596,1.682],"e":"0631116455531355955532155200000000348923456302444430"},"l5":{"d":5.166,"m":[2.349,5.166],"k":[1.665,3.001],"e":"07877668887776556320000006810792696643534500156665420457995013326011485477775132520474434652231332033100"},"l6":{"d":3.01,"k":[0.404,1.894],"e":"0242822345512254538975200003757521546973340353565322465123200"},"l7":{"d":3.596,"k":[0.015,1.712,2.594],"e":"032699769863742632555554321000000012351378630225240213222143233333013210"},"l8":{"d":4.4,"m":[2.004,4.4],"k":[0.414,2.044,2.982],"e":"0984457757820166886544534324678773200000015202899731166534863358722464633664333375311310"},"l9":{"d":5.405,"m":[2.438,5.405],"k":[2.478,2.988,3.806],"e":"0347425677763323661133466136964356357884210000000046116773994649721546203067742320063015552547301245532321110"},"l10":{"d":4.723,"m":[2.921,4.723],"k":[0.635,2.961,3.832],"e":"01224365223233223433543444441003314756234999204335531000000013254586014132530310841422245214320"},"l11":{"d":4.234,"m":[2.144,4.234],"k":[0.585,2.765],"e":"0896842355486321234557641560213218840000000011244544346889793310453420174375336312310"},"l12":{"d":5.478,"m":[3.104,5.478],"k":[3.144,4.593],"e":"02669644788775210000002255693354456423232662356310255530000000036697226544587133288397574030100521433234312210"},"l13":{"d":5.794,"m":[2.686,5.794],"k":[0.385,1.294,2.726,4.648],"e":"03649949547386346623466530234452037663034555652000000004338676425101252304653127697215552021333554068014523224420120"},"l14":{"d":5.575,"m":[3.145,5.575],"k":[1.126,4.278,4.527],"e":"0153652233586003789950020017103243440235344335514446653200000000452644545313333325350021000452114199832134403210"},"l15":{"d":7.974,"m":[3.29,7.974],"k":[0.324,1.414,3.33,6.046],"e":"0567600471230045410254256572178877776102355456999745531444301314787630000000037107711343336388104677531340122575200000000385322699755446655464113100354331033310"},"l16":{"d":4.202,"k":[0.015,2.447],"e":"0555436989961320076530015545434546610046310000000134353644124557877743322133322100100"},"l17":{"d":2.809,"k":[0.015,0.976],"e":"043788879852000000004730076454431421897576761434366203200"}};
