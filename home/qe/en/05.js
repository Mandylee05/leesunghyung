/* Episode 5 in English for a Short. Made from ep/05.js by en/mkE.mjs */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: "Mr. Kim wanted/more *customers*,|so he called out|from his fish-shaped/pastry stall.", say: "Mister Kim wanted more ^customers, so he ^called out from his fish-shaped pastry stall." },
  l2: { w: 'n', t: "Yesterday, people/heard his voice|and came over.", say: "^Yesterday, people ^heard his voice and ^came over." },
  l3: { w: 'n', t: "Today, he shouted/*just as loudly*,|but nobody/turned around.", say: "^Today, he shouted ^just as loudly, but nobody ^turned around." },
  l4: { w: 'n', t: "His voice was/the same, so why?", say: "His voice was ^the same, so ^why?" },
  l5: { w: 'n', t: "The reason/was Grandma|at the next stall.|Today, she was/playing *loud music*.", say: "The reason was ^Grandma at the next stall. Today, she was playing ^loud music." },
  l6: { w: 'n', t: "His voice *got lost*/in the music.", say: "His ^voice ^got lost in the music." },
  l7: { w: 'n', t: "In a quiet place,|even a small voice/is *easy to hear*.", say: "In ^a quiet place, even ^a small voice is ^easy to hear." },
  l8: { w: 'n', t: "But in a noisy place,|the same voice/is *hard to hear*.", say: "But in ^a noisy place, ^the same voice is ^hard to hear." },
  l9: { w: 'n', t: "So he compared his/voice with the music.|*How many times* as/strong was his voice?", say: "So he compared ^his voice with ^the music. ^How many times as strong was his voice?" },
  l10: { w: 'n', t: "He used/a sound meter,|and the two were/*equally strong*.", say: "He used ^a sound meter, and ^the two were ^equally strong." },
  l11: { w: 'n', t: "With music as strong/as his voice,|nobody could/hear him clearly.", say: "With music ^as strong as his voice, nobody could ^hear him clearly." },
  l12: { w: 'n', t: "So he asked Grandma|to turn/the music *down*.", say: "So he asked Grandma to ^turn the music ^down." },
  l13: { w: 'n', t: "With softer music,/he measured again.|Now his voice|was *10 times stronger*/than the music.", say: "With ^softer music, he ^measured again. ^Now his voice was ^ten times stronger than the music." },
  l14: { w: 'n', t: "He shouted/exactly as before,|and this time people/heard him and came.", say: "He shouted ^exactly as before, and this time people ^heard him and ^came." },
  l15: { w: 'n', t: "How strong/is *his voice*|compared/with *the music*?|That number is called|*the signal-to-noise*/*ratio*.", say: "How strong is ^his voice compared with ^the music? ^That number is called ^the signal-to-noise ratio." },
  l16: { w: 'n', t: "*The signal* is/the sound you want.|*The noise* is/the sound in the way.", say: "^The signal is the sound you want. ^The noise is the sound in the way." },
  l17: { w: 'n', t: "And *the ratio*/is *how many times*|*stronger* the signal/is than the noise.", say: "And ^the ratio is ^how many times stronger the signal is than the noise." },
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
    if (o.dial) { const k = o.k ?? 1; rect(c, -60, -95, 120, 86, 9, CREAM, INK, lw * .8); text(c, "Low", -30, -27, { s: 21, w: 900, c: k < .4 ? VOD : '#a08f7a' }); text(c, "High", 26.5, -27, { s: 21, w: 900, c: k > .6 ? RED : '#a08f7a' }); const a = lerp(-2.7, -.44, k); circ(c, 0, -65, 20, C.sage, INK, lw * .8); line(c, [[0, -65], [Math.cos(a) * 17, -65 + Math.sin(a) * 17]], CREAM, 6); }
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
const day = (c, s, k) => { if (k > 0) at(c, 392, 182, k, 0, () => { rect(c, -134, -62, 268, 124, 14, CREAM, INK, 6); rect(c, -134, -62, 268, 30, [14, 14, 0, 0], C.terra, INK, 6); for (const q of [-84, 84]) line(c, [[q, -72], [q, -50]], INK, 9); text(c, s, 0, 17, { s: 48, w: 900 }); }); };
const title = c => { const F = (q, y, s, col, lw) => { c.font = '900 ' + s + 'px "Gothic A1",sans-serif'; const z = Math.min(1, 500 / c.measureText(q).width); text(c, q, 270, y, { s: s * z, w: 900, c: col, line: INK, lw }); }; F("Same voice, but", 84, 54, CREAM, 15); F("nobody hears him", 150, 60, C.goldL, 16); };
// 걷는 사람. x 로 걸음을 정한다
const goer = (c, n, x, y, s, t, mv, o = {}) => who(c, n, { x, y, s: s * (n === 'kid' ? 1.2 : 1), t, walk: mv ? x / (74 * s) : undefined, handL: [-32, -70], handR: [32, -70], ...o });
const GO = [['kid', 180], ['man', 292], ['lady', 404]], REST = [112, 224, 336], GV = 18, GY = 772, GS = .95;   // 어제와 오늘의 출발 자리와 빠르기는 똑같다
const songTag = (c, k) => lab(c, 468, 570, "Music", { s: k, fs: 32, w: 116, c: RED, tc: '#fff6e2' });

const shots = [], add = s => shots.push(s), Zr = v => Math.max(0, v);
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1.2, sfx: s => [['pop', s.m('l1', 0) - .35, .7], ['whoosh', s.m('l1', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), m = u.m('l1', 1), k = pop(t, a - .45) * (1 - seg(t, m - .3, m)), sh = t > m - .1;
  street(c, t, { shout: sh, vk: clamp((t - m) / 1.1), boss: sh ? {} : { mood: t > a ? 'happy' : 'smile', look: [.6, -.5], handL: [-46, -74], handR: [46, -74] } });
  if (k > 0) { circ(c, 232, 420, 7 * k, CREAM, INK, 4.5); circ(c, 252, 396, 11 * k, CREAM, INK, 4.5); at(c, 392, 318, k, 0, () => { circ(c, 0, 0, [140, 100], CREAM, INK, 6); c.save(); c.beginPath(); c.ellipse(0, 0, 136, 96, 0, 0, TAU); c.clip(); ['student', 'lady', 'man', 'aunt', 'kid'].forEach((n, i) => who(c, n, { x: -96 + i * 48, y: 74 + (i % 2) * 10, s: n === 'kid' ? .78 : .6, t, mood: 'happy', seed: i, shadow: 0, handL: [-30, -70], handR: [30, -70] })); c.restore(); }); }
  title(c); } });
// 어제: 지나가던 손님들이 소리를 듣고 돌아서서 찾아온다
add({ id: 'yest', lines: ['l2'], tr: 'push', pre: .5, post: 1.2, sfx: s => [['paper', s.m('l2', 0) - .1, .5], ['pop', s.m('l2', 1), .6], ['step', s.m('l2', 2), .5], ['step', s.m('l2', 2) + .35, .5], ['step', s.m('l2', 2) + .7, .5]], draw(c, u) {
  const t = u.t, h = u.m('l2', 1), g = u.m('l2', 2) - .15;
  street(c, t, { folk: () => GO.forEach(([n, x0], i) => { const x1 = x0 + GV * h, b = seg(t, g + i * .12, g + 1.25 + i * .12), hear = t > h + i * .08, x = hear ? lerp(x1, REST[i], b) : x0 + GV * t, mv = !hear || (b > 0 && b < 1); goer(c, n, x, GY - A.pulse(t, h + i * .08, .35) * 12, GS, t, mv, hear ? { mood: 'happy', look: [-1, -.3], seed: i, ...(b >= 1 ? { handL: [-44, -98] } : {}) } : { mood: 'calm', look: [1, .1], seed: i }); }) });
  day(c, "Yesterday", pop(t, u.m('l2', 0) - .1)); } });
// 오늘: 같은 자리, 같은 목소리인데 손님들은 그대로 지나간다
add({ id: 'today', lines: ['l3'], tr: 'push', pre: .5, post: 1.3, sfx: s => [['paper', s.m('l3', 0) - .1, .5], ['step', s.m('l3', 1), .4], ['step', s.m('l3', 1) + .4, .4], ['step', s.m('l3', 1) + .8, .4], ['sad', s.m('l3', 2) + .4, .5]], draw(c, u) {
  const t = u.t, h = u.m('l3', 1), e = u.b('l3') + .35, sad = t > u.m('l3', 2) + .45;
  street(c, t, { boss: sad ? { mood: 'worry', eyes: undefined, look: [.8, .3] } : {}, folk: () => GO.forEach(([n, x0], i) => { const x = x0 + GV * Math.min(t, h) + (610 - GO[0][1] - GV * h) * clamp((t - h) / (e - h), 0, 2) ** 1.25; if (x < 640) goer(c, n, x, GY, GS, t, 1, { mood: 'calm', look: [1, .1], seed: i }); }) });
  day(c, "Today", pop(t, u.m('l3', 0) - .1)); } });
const table = (c, y) => { rect(c, -20, y, 580, 26, 4, C.woodL, INK, 6); rect(c, -20, y + 26, 580, 960 - y, 0, C.wood, INK, 6); };
// 목소리는 어제와 오늘이 똑같다
const same = (c, x, s, k, t, hi) => at(c, x, 196, k, 0, () => { rect(c, -112, -112, 224, 224, 18, CREAM, INK, 6); text(c, s, 0, -76, { s: 37, w: 900 }); c.save(); c.beginPath(); c.rect(-108, -56, 216, 164); c.clip(); who(c, 'boss', { x: -62, y: 136, s: .82, t, ...SHOUT, talk: talkM(t), shadow: 0 }); c.restore(); waves(c, -34, 32, 0, .46, { k: hi, t }); });
add({ id: 'why', lines: ['l4'], tr: 'iris', iris: [150, 430], pre: .5, post: 1.1, sfx: s => [['pop', s.m('l4', 0) - .6, .5], ['pop', s.m('l4', 0) - .3, .5], ['ding', s.m('l4', 0) + .2, .5], ['boing', s.m('l4', 1), .4]], draw(c, u) {
  const t = u.t, a = u.m('l4', 0), w = u.m('l4', 1), q = seg(t, a - .3, a + .4); A.plain(c, '#cfdccb', '#8fa693');
  who(c, 'boss', { x: 262, y: 900, s: 2.5, t, mood: 'think', look: [t < w ? 0 : .8, -.7], tilt: .1 * seg(t, w - .3, w + .5), handL: [-46, -58], handR: [22, -106] }); table(c, 766);
  same(c, 130, "Yesterday", pop(t, a - .7), t, q); same(c, 410, "Today", pop(t, a - .4), t, q); const e = pop(t, a + .2); if (e > 0) at(c, 270, 206, e, 0, () => { circ(c, 0, 0, 34, C.goldL, INK, 5.5); line(c, [[-15, -8], [15, -8]], INK, 8); line(c, [[-15, 9], [15, 9]], INK, 8); });
  if (t > w) A.mark(c, 464, 430, 2 * pop(t, w), .1, '?'); } });
// 화면이 옆으로 넓어지며 까닭이 보인다
const PASS = [['man', 212], ['lady', 326]];
add({ id: 'song', lines: ['l5', 'l6'], tr: 'push', pre: .6, gap: .8, post: 1.5, sfx: s => [['slide', s.a('l5') + .2, .4], ['pop', s.m('l5', 0), .5], ['thud', s.m('l5', 1), .6], ['pop', s.m('l6', 0), .6], ['whoosh', s.m('l6', 1), .6]], draw(c, u) {
  const t = u.t, g = u.m('l5', 0), b = u.m('l5', 1), v = u.m('l6', 0), x = u.m('l6', 1), z = seg(t, u.a('l5') - .1, g + .1), puz = t > x + .35;
  street(c, t, { z, song: clamp((t - b + .1) / 1.1), veil: .8 * seg(t, x - .1, x + .6), folk: () => PASS.forEach(([n, X], i) => goer(c, n, X + (1 - z) * 70, lerp(GY, 784, z), lerp(GS, .92, z), t, 0, { mood: 'calm', look: puz ? [i ? .5 : -.5, -.3] : [.6, .1], seed: i, ...(puz ? { mood: 'think', handR: [48, -150] } : {}) })) });
  lab(c, 279, 372, "Voice", { s: pop(t, v), fs: 32, w: 106, c: VO }); songTag(c, pop(t, b + .5)); } });

// ---------- 조용한 곳과 시끄러운 곳: 두 사람, 거리, 목소리는 똑같고 스피커 소리만 다르다 ----------
function room(c, t, y, o) {
  const H = 340, loud = o.loud; c.save(); c.beginPath(); c.roundRect(14, y, 512, H, 20); c.clip(); c.fillStyle = loud ? '#f3dfc3' : '#e2ebdc'; c.fillRect(0, y, 540, H); c.fillStyle = loud ? '#dcbf93' : '#c5d5bf'; c.fillRect(0, y + 290, 540, 60);
  who(c, 'girl', { x: 104, y: y + 392, s: 1.72, t, mood: 'smile', look: [.8, 0], talk: o.v > 0 && !o.mute ? talkM(t) * .5 : 0, handL: [-36, -66], handR: [38, -80] });
  who(c, 'student', { x: 436, y: y + 392 + (o.nod || 0) * 9, s: 1.27, t, look: [-.9, .1], mood: 'calm', handL: [-38, -66], handR: [38, -66], ...o.lis });
  const V = () => waves(c, 176, y + 204, 0, 1, { n: 3, r0: 34, step: 56, half: .3, lw: 6.5, k: o.v, t }); V();   // 두 칸의 목소리는 똑같다
  if (loud) { waves(c, 272, y + 88, Math.PI / 2, 1, { n: 4, r0: 58, step: 45, half: .42, spike: 1, k: o.noise, veil: .5 * (o.cover || 0), t }); alpha(c, 1 - (o.cover || 0), V); }   // 또렷하던 목소리가 차츰 덮인다
  at(c, 272, y + 118, 1, 0, () => { for (const q of [-1, 1]) line(c, [[q * 34, 6], [q * 34, 18]], INK, 8); rect(c, -56, 0, 112, 11, 3, C.wood, INK, 4.5); });
  spk(c, 272, y + 117, .56, { t, on: loud ? o.noise : 0, k: loud ? 1 : .05, shadow: 0 });
  c.restore(); rect(c, 14, y, 512, H, 20, null, INK, 6); lab(c, 123, y + 34, loud ? "Noisy place" : "Quiet place", { fs: 30, w: 202, c: loud ? RED : CREAM, tc: loud ? '#fff6e2' : INK });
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
  at(c, 50, (base + top) / 2 - lerp(8, 0, clamp((cell - 18) / 13)), 1, -Math.PI / 2, () => text(c, "Sound strength", 0, 0, { s: lerp(27, 33, clamp((cell - 18) / 13)), w: 900 })); line(c, [[84, base], [84, top - 6]], INK, 5); path(c, 'M0 0', null, null, 0); at(c, 84, top - 10, 1, 0, () => path(c, 'M-10 8L0 -8L10 8Z', INK, INK, 3)); line(c, [[80, base], [500, base]], INK, 6);
  [[o.v, VO, "Voice", o.vs ?? 1, o.va ?? 1], [o.n, RED, "Music", o.ns ?? 1, o.na ?? 1]].forEach(([val, col, name, k, al], i) => { if (k <= 0) return; const x = BX[i];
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
const PIL = { base: 494, cell: 31 }, EQ1 = [['10', -135, VOD], ['÷', -79], ['10', -23, '#b5452f'], ['=', 33], ["1×", 88]];
// 재는 차례: 사장님이 기계를 들고 와(P1~P2) 손님 옆에 놓고(P3) 돌아가서(P4) 외친다. f 목소리를 재는 때, g 노래를 재는 때
const turn = u => { const b9 = u.b('l9'), m = u.m('l10', 0), two = u.m('l10', 1), P0 = b9 + .1, P1 = P0 + .35, P2 = Math.max(u.a('l10') - .35, P1 + .7), P3 = P2 + .35, P4 = P3 + .7, f0 = Math.max(m + .2, P4 + .05), f1 = Math.max(two - .15, f0 + .75), g0 = f1 + .15, g1 = Math.max(u.m('l10', 2) + .2, g0 + .85); return { P0, P1, P2, P3, P4, f0, f1, g0, g1 }; };
add({ id: 'measure', lines: ['l9', 'l10', 'l11'], tr: 'push', pre: .6, gap: 1.5, post: 1.4, sfx: s => { const { P0, P1, P2, P3, f0, f1, g0, g1 } = turn(s); return [['pop', s.m('l9', 0), .6], ['pop', s.m('l9', 1), .6], ['boing', s.m('l9', 2), .5], ['pop', P0, .6], ['step', P1 + .1, .4], ['step', P1 + .45, .4], ['thud', P2 + .2, .4], ['step', P3 + .1, .4], ['step', P3 + .45, .4], ...[0, 1, 2, 3].map(i => ['tick', lerp(f0, f1, i / 3), .6]), ...[0, 1, 2, 3].map(i => ['tick', lerp(g0, g1, i / 3), .6]), ['ding', g1 + .05, .7], ['pop', s.m('l11', 0), .6], ['boing', s.m('l11', 1), .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l9', 0), b = u.m('l9', 1), q = u.m('l9', 2), A11 = u.a('l11'), o1 = u.m('l11', 0), no = u.m('l11', 1), { P0, P1, P2, P3, P4, f0, f1, g0, g1 } = turn(u);
  const v = 10 * clamp((t - f0) / (f1 - f0)), n = 10 * clamp((t - g0) / (g1 - g0)), off = 1 - seg(t, P0 - .1, P0 + .1), fin = seg(t, A11 - .3, A11);
  const go = seg(t, a - .85, a - .3), vk = t < P1 ? clamp((t - .3) / .6) * off : t < f1 + .1 ? clamp((t - f0 + .25) / .4) : fin, sk = t < P1 ? clamp((t - .7) / .6) * off : t < g1 + .3 ? clamp((t - g0 + .1) / .35) : fin, mv = t < f1 + .1 ? v / 10 : t < g0 + .05 ? 0 : n / 10;
  const bx = lerp(BO, MX - 54, seg(t, P1, P2) - seg(t, P3, P4)), carry = t > P0 && t < P2 + .3, back_ = t > P3 && t < P4, wk = (t > P1 && t < P2) || back_;
  scene(c, t, { dy: -230 * (1 - go), panel: go, vk, sk, vo: t > f1 && t < A11 - .3 ? 1 - seg(t, f1, f1 + .15) : 1, so: t > g1 && t < A11 - .3 ? 1 - seg(t, g1 + .4, g1 + .7) : 1,
    bx, m: pop(t, P0), mx: t < P2 ? bx + 54 : MX, lift: 14 * (1 - seg(t, P2, P2 + .25)), mv, mon: t > f0 - .2 && t < g1 + .3,
    boss: t > no + .2 ? { mood: 'worry', eyes: undefined, talk: 0, handL: [-44, -66], handR: [46, -70] } : t > P0 && t < P4 ? { walk: wk ? bx / (74 * .82) : undefined, look: back_ ? [-.8, 0] : [.8, .2], ...(carry ? { handL: [22, -72], handR: [54, -92] } : {}) } : {},
    cust: t > no ? { mood: 'worry', eyes: 'dot', tilt: .1, look: [-.4, -.2], handR: [49, -150] } : t < P0 ? { mood: 'think', look: go < 1 ? [Math.sin(t * 2) * .8, 0] : [0, -.8], ...(go < 1 ? { handR: [49, -150] } : {}) } : { look: [-.7, .3] } });
  if (go >= 1) pillars(c, { ...PIL, v: t < f0 ? 0 : v, n: t < g0 ? 0 : n, vs: pop(t, a), ns: pop(t, b), num: t > f0 });
  const h = pop(t, q) * (1 - seg(t, o1 - .3, o1)); if (h > 0) at(c, 270, 104, h, 0, () => text(c, "How many times?", 0, 0, { s: 44, w: 900 }));
  if (t > g1) { const k = seg(t, g1, g1 + .35), y = PIL.base - PIL.cell * 10; c.save(); c.setLineDash([12, 9]); line(c, [[BX[0] + BW / 2 + 6, y], [lerp(BX[0] + BW / 2 + 6, BX[1] - BW / 2 - 6, k), y]], C.goldD, 6); c.restore(); }
  eq(c, 293, 104, pop(t, o1), EQ1);
  const L = pop(t, Math.max(P3 + .1, u.m('l10', 0))) * (1 - seg(t, g1 - .3, g1)); if (L > 0) { alpha(c, L, () => line(c, [[MX, 597], [MX, 648]], INK, 4.5)); lab(c, MX, 578.5, "Sound meter", { s: L, fs: 31, w: 228 }); }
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
  eq(c, 293, 104, pop(t, T), [['10', -136, VOD], ['÷', -80], ['1', -38, '#b5452f'], ['=', 4], ["10×", 74]]); } });

// ---------- 같은 자리, 같은 자세, 같은 목소리. 이번에는 들린다 ----------
const LAST = [['kid', 66, 60], ['man', 168, 162], ['lady', 270, 264]];
add({ id: 'heard', lines: ['l14'], tr: 'push', pre: .6, post: 1.5, sfx: s => [['whoosh', s.a('l14') + .2, .5], ['ding', s.m('l14', 1), .7], ['step', s.m('l14', 2), .5], ['step', s.m('l14', 2) + .35, .5], ['step', s.m('l14', 2) + .7, .5], ['cheer', s.m('l14', 2) + 1, .35]], draw(c, u) {
  const t = u.t, m = u.a('l14') + .2, h = u.m('l14', 1), g = u.m('l14', 2) - .15;
  street(c, t, { z: 1, song: 1, p: SOFT, vk: clamp((t - m + .1) / .9), shout: t > m - .15, boss: t > m - .15 ? {} : { mood: 'smile', look: [.6, .2], handL: [-46, -74], handR: [46, -74] }, folk: () => LAST.forEach(([n, x0, xe], i) => { const hh = h + i * .07, hear = t > hh, x1 = x0 + 15 * hh, b = seg(t, g + i * .1, g + 1.2 + i * .1), x = hear ? lerp(x1, xe, b) : x0 + 15 * t; goer(c, n, x, 784 - A.pulse(t, hh, .35) * 10, .92, t, !hear || (b > 0 && b < 1), hear ? { mood: 'happy', look: [-1, -.2], seed: i } : { mood: 'calm', look: [1, .1], seed: i }); }) }); songTag(c, 1); } });

// ---------- 이름 붙이기 ----------
add({ id: 'name', lines: ['l15', 'l16', 'l17'], tr: 'push', pre: .6, gap: .8, post: 3.8, sfx: s => [['pop', s.m('l15', 0), .5], ['pop', s.m('l15', 1), .5], ['ding', s.m('l15', 2), .5], ['tada', s.m('l15', 3), .8], ['pop', s.m('l16', 0), .6], ['pop', s.m('l16', 1), .6], ['pop', s.m('l17', 0), .5], ['ding', s.m('l17', 1), .7]], draw(c, u) {
  const t = u.t, a = u.m('l15', 0), b = u.m('l15', 1), x = u.m('l15', 2), N = u.m('l15', 3), S = u.m('l16', 0), No = u.m('l16', 1), R = u.m('l17', 0), Q = u.m('l17', 1);
  scene(c, t, { vk: clamp((t - a + .1) / .7), sk: clamp((t - b + .1) / .7), p: SOFT, cust: 0, panel: 0 });
  const z = seg(t, x - .75, x - .1), f = seg(t, Q - .15, Q + .25); alpha(c, lerp(1, .28, f), () => pillars(c, { base: lerp(542, 558, z), cell: lerp(34, 18, z), v: 10, n: 1, num: 1 }));   // 끝에는 기둥을 흐리게 하고 뜻만 남긴다
  eq(c, 270, 300, pop(t, x), [['10', -182, VOD], ['÷', -91], ['1', -5, '#b5452f'], ['=', 80], ["10×", 164, null, bump(t, Q + .2, .12)]], 40);
  if (f > 0) alpha(c, f, () => eq(c, 270, 243, 1, [["Signal", -182, VOD], ['÷', -91], ["Noise", -5, '#b5452f'], ['=', 80], ["Ratio", 164]], 41));
  if (t > N) at(c, 270, 124, pop(t, N, .35), 0, () => { c.font = '900 100px "Gothic A1",sans-serif'; const W = ['Signal', '-to-', 'noise'].map(q => c.measureText(q).width / 100), sum = W[0] + W[1] + W[2], fs = Math.min(72, 478 / sum), X = [(W[0] - sum) / 2, W[0] + (W[1] - sum) / 2, (sum - W[2]) / 2];
    const T = [['Signal', X[0] * fs, -38, VO, S], ['-to-', X[1] * fs, -38, CREAM, 0], ['noise', X[2] * fs, -38, RED, No], ['ratio', 0, 38, C.goldL, R]]; for (const o of [{ line: INK, lw: 16 }, {}]) T.forEach(([s, x, y, col, w]) => at(c, x, y, w ? bump(t, w, .08, .5) : 1, 0, () => text(c, s, 0, 0, { s: fs, w: 900, c: col, ...o }))); });
  lab(c, 193, 752, "Signal", { s: pop(t, S), fs: 34, w: 136, c: VO }); lab(c, 341, 752, "Noise", { s: pop(t, No), fs: 34, w: 136, c: RED, tc: '#fff6e2' }); } });

(window.QS ??= {})['E05'] = { name: "Same voice, but nobody hears him", creditAt: 0.4, thumb: (c, A, short) => { const F = '"Gothic A1",sans-serif', K = 1.92; c.fillStyle = '#e3eadf'; c.fillRect(0, 0, 1080, 1920); const pl = window.Story.plan(window.QS.E05, window.QS_TIME.E05), s = pl.shots.find(x => x.id === 'song'), box = () => { c.beginPath(); c.roundRect(22, 640, 1036, 1016, 40); }, fit = (q, y, z, col) => { c.font = '900 ' + z + 'px ' + F; const w = c.measureText(q).width; if (w > 1000) c.font = '900 ' + Math.floor(z * 1000 / w) + 'px ' + F; c.fillStyle = col; c.fillText(q, 540, y); };
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5b7a64'; c.beginPath(); c.roundRect(240, 176, 600, 84, 42); c.fill(); c.fillStyle = '#fffaf0'; c.font = '800 46px ' + F; c.fillText('Quality Engineering 5', 540, 220); fit("Same voice, but", 366, 124, '#33291f'); fit("nobody hears him", 512, 124, '#a8442c');
  c.save(); box(); c.clip(); c.translate(22, 640); c.scale(K, K); c.translate(0, -262); c.lineJoin = c.lineCap = 'round'; window.Story.frame(c, { ...pl, caps: [] }, s.at + s.d - 0.3); c.restore(); box(); c.strokeStyle = '#33291f'; c.lineWidth = 9; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#33291f'; c.font = '900 66px ' + F; c.fillText("Signal-to-noise ratio", 540, 1732); }, credit3: [['With sincere thanks to the author of', 1424, 38, 700], ['the Quality Engineering course', 1474, 44, 900], ['q-engineering.pe.kr', 1528, 40, 800, '#a8442c'], ['Computer-generated voice', 1586, 36, 700]], lines, shots,
  music: [['intro_hook', 'goal', 'today'], ['night', 'today', 'song', { gain: .5 }], ['think', 'song', 'ask'], ['warm', 'ask', 'name'], ['outro', 'name', 'end']],
  poster: c => { street(c, 1.3, { z: 1, song: 1, veil: .8, folk: () => PASS.forEach(([n, X], i) => goer(c, n, X, 784, .92, 1, 0, { mood: 'think', seed: i, handR: [48, -150] })) }); title(c); } };
})();

(window.QS_TIME??={})["E05"]={"l1":{"d":5.338,"m":[2.31,3.26,5.338],"k":[1.29,2.7],"e":"03962261018777556663465675016742255442100000000001887501258957788204555421009822127910000376203532124443310"},"l2":{"d":2.693,"m":[1.94,2.693],"k":[0.07,1.3,2.15],"e":"027951254543200000002716545958522564421455314666543321"},"l3":{"d":3.899,"m":[2.35,3.899],"k":[0.07,1.41,3.24],"e":"017599875420002763246765632167304641354442345411543001677976554114554434443322"},"l4":{"d":2.368,"k":[0.79,1.91],"e":"039632698521431231144432000000000001343356642100"},"l5":{"d":4.535,"m":[1.47,2.69,4.535],"k":[0.93,3.93],"e":"0254577478884125320235555444213034431111443320000000000569997643115431003555444677435565131"},"l6":{"d":1.889,"k":[0.19,0.54],"e":"02953398742068522335653110355445542320"},"l7":{"d":3.572,"m":[1.49,3.572],"k":[0.2,1.8,2.87],"e":"039811255675012478622100000000078599632266664224675311322443443321444331"},"l8":{"d":3.333,"m":[1.7,3.333],"k":[0.34,1.74,2.65],"e":"0278777778993540045552110000000000032248887356862342347731332466531"},"l9":{"d":4.693,"m":[2.57,4.693],"k":[1.03,1.67,2.61],"e":"0138999864506734776672146652114024455422100000000000368884114555552541101455444332144213564211"},"l10":{"d":3.249,"m":[1.44,3.249],"k":[0.51,1.64,2.24],"e":"02767994043255565255343210000045420167865530064055432103666543310"},"l11":{"d":3.887,"m":[2.21,3.887],"k":[0.67,2.87],"e":"019737898363482220145556634632355552210000000233453964163325666654200356654320"},"l12":{"d":3.014,"m":[1.8,3.014],"k":[2.02,2.69],"e":"0019987520000012588884101048765433320111166666676351044443320"},"l13":{"d":5.571,"m":[2.66,3.49,5.571],"k":[0.29,1.34,2.7,3.81],"e":"0168122389404766785354004665554946266655430000000000003557998433787511464200004677425665531103676454244445682331"},"l14":{"d":4.614,"m":[2.46,4.614],"k":[0.73,3.58,4.24],"e":"039721389858454332227871035665421220033332000000002589420443332014324323784433443451166665320"},"l15":{"d":6.653,"m":[1.86,3.75,4.86,6.653],"k":[1.23,2.76,3.79,4.9],"e":"00247982232012688875664237742135654220045411136666423403555552442000000000005973577979884103677622431115747775057667667522444213432210"},"l16":{"d":4.287,"m":[2.07,4.287],"k":[0.07,2.11],"e":"02322694688752186242236777548974777520000036667889775210004413212455563147643345553310"},"l17":{"d":3.807,"m":[1.89,3.807],"k":[0.21,1.2],"e":"03986499621676545554321146788612555631103655442321362543333210244444555321100"}};
