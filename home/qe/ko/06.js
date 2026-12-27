/* 쉬운 편 6편 이야기: 네 번만 굽고 알아낸 맛의 비밀 (직교표) */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: '붕어빵 가게 사장님이|더 *맛있게 굽는 방법*을/찾고 있습니다.', say: '붕어빵 가게 사장님이, 더 ^맛있게 굽는 방법을 ^찾고 있습니다.' },
  l2: { w: 'n', t: '그래서 *불*은 더 세게/*시간*은 더 길게|*반죽*은 더 많이 해서/구웠습니다.', say: '그래서 ^불은 더 세게, ^시간은 더 길게, ^반죽은 더 많이 해서 ^구웠습니다.' },
  l3: { w: 'n', t: '그러자 붕어빵이/*훨씬 맛있어졌습니다.*', say: '그러자 붕어빵이 ^훨씬 맛있어졌습니다.' },
  l4: { w: 'n', t: '*무엇 덕분에*/맛있어졌을까요?', say: '^무엇 덕분에 맛있어졌을까요?' },
  l5: { w: 'n', t: '세 가지를/*한꺼번에* 바꿔서|사장님도/알 수 없었습니다.', say: '^세 가지를 ^한꺼번에 바꿔서, 사장님도 알 수 ^없었습니다.' },
  l6: { w: 'n', t: '알아내려면/*약한 불*과 *센 불*|*짧은 시간*과 *긴 시간*/*적은 반죽*과 *많은 반죽*을|*섞어서* 다시/구워 봐야 합니다.', say: '알아내려면, ^약한 불과 ^센 불, ^짧은 시간과 ^긴 시간, ^적은 반죽과 ^많은 반죽을 ^섞어서 다시 구워 봐야 합니다.' },
  l7: { w: 'n', t: '이것을 빠짐없이/섞어서 구우면|*8번*이나/구워야 합니다.', say: '이것을 ^빠짐없이 섞어서 구우면, ^여덟 번이나 구워야 합니다.' },
  l8: { w: 'n', t: '그래서 사장님은/그 가운데 *네 번만* 골라|표에 적고/구웠습니다.', say: '그래서 사장님은, 그 가운데 ^네 번만 골라 ^표에 적고 구웠습니다.' },
  l9: { w: 'n', t: '두 번은 *약한 불*/두 번은 *센 불*입니다.', say: '두 번은 ^약한 불, 두 번은 ^센 불입니다.' },
  l10: { w: 'n', t: '약한 불로 한 번은 *짧게*/한 번은 *길게* 구웠습니다.', say: '약한 불로, 한 번은 ^짧게, 한 번은 ^길게 구웠습니다.' },
  l11: { w: 'n', t: '센 불로도 한 번은 *짧게*/한 번은 *길게* 구웠습니다.', say: '센 불로도, 한 번은 ^짧게, 한 번은 ^길게 구웠습니다.' },
  l12: { w: 'n', t: '반죽도/골고루 섞어서|불마다 한 번은 *적게*/한 번은 *많이* 넣었습니다.', say: '^반죽도 골고루 섞어서, 불마다 한 번은 ^적게, 한 번은 ^많이 넣었습니다.' },
  l13: { w: 'n', t: '그러면 약한 불 두 번과/센 불 두 번은|*불만 다르고*/시간과 반죽은|*똑같이*/섞여 있습니다.', say: '그러면 ^약한 불 두 번과 ^센 불 두 번은, ^불만 다르고 ^시간과 ^반죽은 ^똑같이 섞여 있습니다.' },
  l14: { w: 'n', t: '그런데도/맛이 크게 다르다면|*불 때문*이라고/볼 수 있습니다.', say: '그런데도 ^맛이 크게 다르다면, ^불 때문이라고 볼 수 있습니다.' },
  l15: { w: 'n', t: '비교해 보니/*센 불*로 구운 두 번이|*훨씬 맛있었습니다.*', say: '비교해 보니, ^센 불로 구운 두 번이 ^훨씬 맛있었습니다.' },
  l16: { w: 'n', t: '*시간*과 *반죽*도/똑같은 방법으로 비교했지만|*불만큼* 맛을/바꾸지는 못했습니다.', say: '^시간과 ^반죽도 똑같은 방법으로 비교했지만, ^불만큼 맛을 바꾸지는 못했습니다.' },
  l17: { w: 'n', t: '맛있어진 것은/*불 덕이 가장* 커서|사장님은 이제/*센 불*로 굽습니다.', say: '맛있어진 것은 ^불 덕이 가장 커서, ^사장님은 이제 ^센 불로 굽습니다.' },
  l18: { w: 'n', t: '이렇게 몇 번만 구워도/공평하게 비교되도록|골고루 짠 표를/*직교표*라고 부릅니다.', say: '이렇게 몇 번만 구워도 공평하게 비교되도록 골고루 짠 표를, ^직교표라고 부릅니다.' },
};
// ---------- 이 편의 표. [불, 시간, 반죽] 0 = 약하게·짧게·적게, 1 = 세게·길게·많이. 그림의 짝과 숫자는 모두 여기서 셈한다 ----------
const ROWS = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]], SCORE = [60, 74, 84, 90], DONE = [-.45, -.2, -.05, 0];   // DONE 은 네 번 구운 붕어빵이 익은 정도(끝까지 같은 값)
const AVG = (j, v) => { const q = SCORE.filter((_, i) => ROWS[i][j] === v); return q.reduce((a, b) => a + b, 0) / q.length; };   // 불 67·87, 시간 72·82, 반죽 75·79
const GAIN = [0, 1, 2].map(j => AVG(j, 1) - AVG(j, 0));                                                                          // 20, 10, 4
const ALL8 = Array.from({ length: 8 }, (_, i) => [i >> 2 & 1, i >> 1 & 1, i & 1]), PICK = ALL8.map(q => ROWS.findIndex(r => r.join() === q.join()));
const NAME = ['불', '시간', '반죽'], WORD = [['약하게', '세게'], ['짧게', '길게'], ['적게', '많이']];
const RED = '#c9553d', GRN = '#6f9c78', GOLD = '#dba23f', CREAM = '#fffaf0';
const FCOL = [RED, GRN, GOLD], TINT = [['#fbeab4', '#f5c4ae'], ['#e0ecdb', '#a9cdab'], ['#f6ecd2', '#e6c57f']];   // 불·시간·반죽의 색, 묶음의 바탕색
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
// 반죽 컵. 한가운데가 (x, y), 높이 60. v 0 적게 ~ 1 많이. 컵 크기는 늘 같고 담긴 높이만 다르다
function cup(c, x, y, s, v) {
  at(c, x, y, s, 0, () => {
    const lw = 4.2 / Math.max(.8, Math.min(s, 1.5)), body = () => { c.beginPath(); c.moveTo(-28, -29); c.lineTo(28, -29); c.lineTo(22, 29); c.lineTo(-22, 29); c.closePath(); };
    path(c, 'M25 -14C46 -18 46 14 22 12', null, INK, lw * 2.6); path(c, 'M25 -14C46 -18 46 14 22 12', null, CREAM, lw * .9);
    body(); paint(c, '#fffdf6', null, 0); const h = lerp(15, 49, clamp(v)); c.save(); body(); c.clip(); c.fillStyle = '#eec678'; c.fillRect(-32, 29 - h, 64, h + 4); circ(c, 0, 29 - h, [30, 5], '#f8dfa3', INK, lw * .75); c.restore(); body(); paint(c, null, INK, lw);
  });
}
// 불, 시간, 반죽 그림. 한가운데가 (x, y), s 1 이면 높이 60쯤. v 는 0(약하게·짧게·적게) ~ 1(세게·길게·많이)
const icon = (c, j, v, x, y, s, t = 0) => j === 0 ? fire(c, x, y + lerp(19, 25, v) * s, s * lerp(.82, .52, v), v, t) : j === 1 ? dial(c, x, y + 4 * s, 26 * s, lerp(1, 3.3, v)) : cup(c, x - 3 * s, y + 2 * s, s * .86, v);
const INKS = ['#b5452f', '#4d7a58', '#94661c'], word = (c, j, v, x, y, fs) => text(c, WORD[j][v], x, y, { s: fs, w: 900 });
// 조절판. 한가운데가 (x, y), 164 x 212
const panel = (c, j, v, x, y, k, t, o = {}) => { if (k > 0) at(c, x, y, k, 0, () => { rect(c, -80, -106, 160, 212, 16, mix(CREAM, '#ffe9ad', o.hi || 0), INK, 6); text(c, NAME[j], 0, -76, { s: 36, w: 900, c: INKS[j] }); icon(c, j, v, 0, -4, 1.45, t); at(c, 0, 76, o.wk ?? 1, 0, () => word(c, j, v > .5 ? 1 : 0, 0, 0, 38)); }); };
const PX = [94, 270, 446];
const badge = (c, x, y, k, col) => { if (k > 0) at(c, x, y, k, 0, () => { circ(c, 0, 0, 17, col, INK, 4.5); path(c, 'M-8 0L-2 7L9 -7', null, '#fffdf0', 5); }); };

// ---------- 표 하나를 끝까지 쓴다. g 는 자리와 크기, 내용은 늘 ROWS ----------
const G1 = { x: 16, w: 508, y: 70, hh: 54, rh: 114, c0: 67, cw: 147, s: 1.05, fs: 31 }, G2 = { x: 16, w: 508, y: 62, hh: 46, rh: 88, c0: 67, cw: 147, s: .8, fs: 30 }, G3 = { x: 16, w: 508, y: 222, hh: 50, rh: 122, c0: 62, cw: 116, s: 1.05, fs: 31 };
const gx = (g, j) => g.x + g.c0 + g.cw * (j + .5), gy = (g, i) => g.y + g.hh + g.rh * (i + .5);
function sheet(c, g, o = {}) {      // 바탕, 머리글, 줄 이름. tint(i) 줄 전체의 색
  rect(c, g.x, g.y, g.w, g.hh + g.rh * 4, 16, CREAM, INK, 6);
  if (o.tint) for (let i = 0; i < 4; i++) { const q = o.tint(i); if (q) rect(c, g.x + 5, g.y + g.hh + g.rh * i + 4, g.w - 10, g.rh - 8, 8, q, null); }
  for (let j = 0; j < 3; j++) { const h = o.head ? o.head(j) : 0; if (h > 0) alpha(c, h, () => rect(c, gx(g, j) - g.cw / 2 + 5, g.y + 6, g.cw - 10, g.hh - 11, 8, FCOL[j], null)); text(c, NAME[j], gx(g, j), g.y + g.hh / 2 + 4, { s: g.hh < 50 ? 30 : 34, w: 900, c: h > .5 ? '#fffdf0' : INKS[j] }); }
}
function grid(c, g) {
  for (let i = 0; i < 4; i++) line(c, [[g.x + 3, g.y + g.hh + g.rh * i], [g.x + g.w - 3, g.y + g.hh + g.rh * i]], INK, 4.5);
  for (let j = 0; j < (g === G3 ? 4 : 3); j++) line(c, [[g.x + g.c0 + g.cw * j, g.y + 3], [g.x + g.c0 + g.cw * j, g.y + g.hh + g.rh * 4 - 3]], INK, 4);
  for (let i = 0; i < 4; i++) text(c, i + 1 + '번', g.x + g.c0 / 2 + 1, gy(g, i) + 1, { s: 29, w: 900 });
}
// 칸 하나. k 켜진 정도(0 이면 흐린 자국), w h 바탕 크기
function cell(c, i, j, x, y, w, h, s, fs, k, t, o = {}) {
  const v = ROWS[i][j], z = o.z ?? 1; if (o.bg !== 0 && k > 0) alpha(c, clamp(k), () => rect(c, x - w / 2, y - h / 2, w, h, 9, TINT[j][v], null));
  alpha(c, lerp(o.ghost ?? .2, 1, clamp(k)), () => at(c, x, y - (o.iy ?? 20 * s), z, 0, () => icon(c, j, v, 0, 0, s, t))); if (k > 0) at(c, x, y + (o.wy ?? 32 * s), Math.min(1.15, k), 0, () => word(c, j, v, 0, 0, fs));
}
const cells = (c, g, t, K, o = {}) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cell(c, i, j, gx(g, j), gy(g, i), g.cw - 8, g.rh - 8, g.s, g.fs, K(i, j), t, { ...o, ...(o.of ? o.of(i, j) : {}) }); };
const gold = (c, x, y, w, h, k, col = '#e8a92c') => { if (k > 0) alpha(c, clamp(k * 2), () => { const e = 10 * (1 - Math.min(1, k)); rect(c, x - w / 2 - e, y - h / 2 - e, w + e * 2, h + e * 2, 12, null, INK, 11); rect(c, x - w / 2 - e, y - h / 2 - e, w + e * 2, h + e * 2, 12, null, col, 6); }); };

// ---------- 굽는 자리 ----------
const CY = 662, GX = 344, PY = CY + 8 - 97 * 1.3;
function kitchen(c, t, o) {
  A.wall(c); who(c, 'boss', { x: 116, y: 744, s: 1.85, t, look: [.8, .1], handL: [-46, -60], handR: [58, -88], ...o.boss }); A.counter(c, CY); grill(c, GX, CY + 8, 1.3, o.lv, t);
  for (const f of o.fish || []) fishy(c, { x: GX, y: PY, s: 1.5, t, shadow: 0, ...f }); o.over?.();
}
const title = c => { text(c, '네 번만 굽고 알아낸', 270, 86, { s: 48, w: 900, c: CREAM, line: INK, lw: 14 }); text(c, '맛의 비밀', 270, 148, { s: 60, w: 900, c: C.goldL, line: INK, lw: 16 }); };
const shots = [], add = s => shots.push(s), Z = v => Math.max(0, v);

add({ id: 'goal', lines: ['l1'], pre: .45, post: 1.3, sfx: s => [['pop', s.m('l1', 0), .7], ['boing', s.m('l1', 1), .4]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), b = u.m('l1', 1), p = pop(t, a - .1);
  kitchen(c, t, { lv: 0, fish: [{ face: 'smile', s: 1.35 }], boss: { mood: t < a ? 'think' : t < b ? 'happy' : 'think', look: t < a ? [.8, .1] : [.8, -.6], ...(t > b ? { handR: [30, -108] } : {}) }, over: () => { if (p <= 0) return;
    for (const [x, y, r] of [[206, 346, 7], [226, 322, 10]]) circ(c, x, y, r * Math.min(1, p), CREAM, INK, 4.5);
    at(c, 326, 270, p, 0, () => { circ(c, 0, 0, [106, 82], CREAM, INK, 6); fishy(c, { x: 0, y: 62, s: 1.02, t, face: 'happy', shadow: 0, arms: .6 }); stars(c, 0, -4, t, a + .15, 62, 32); }); if (t > b) A.mark(c, 474, 258, 1.7 * pop(t, b), .1, '?'); } }); title(c); } });

// 세 가지를 한꺼번에 바꾼다. 세 판 모두 큰 쪽에서 끝난다
add({ id: 'turn', lines: ['l2'], tr: 'push', pre: 1, post: 1, sfx: s => [['fizz', s.m('l2', 0), .5], ['tick', s.m('l2', 1), .6], ['tick', s.m('l2', 1) + .35, .6], ['pour', s.m('l2', 2), .5], ['pop', s.m('l2', 2), .5], ['sizzle', s.m('l2', 3), .5, 1.2]].filter(x => x[0] !== 'pour'), draw(c, u) {
  const t = u.t, M = [0, 1, 2, 3].map(i => u.m('l2', i)), v = [0, 1, 2].map(j => seg(t, M[j], M[j] + .7)), k = clamp((t - M[3]) / .9), on = [0, 1, 2].map(j => t > M[j] && t < (M[j + 1] ?? 1e9));
  kitchen(c, t, { lv: v[0], fish: [{ done: lerp(-1, 0, k), face: 'smile' }], boss: { mood: k > 0 ? 'happy' : 'smile', look: t < M[0] ? [.5, -.7] : on[0] ? [-.1, -.9] : on[1] ? [.5, -.9] : on[2] ? [.9, -.8] : [.8, .1] }, over: () => PX.forEach((x, j) => panel(c, j, v[j], x, 196, 1, t, { hi: on[j] ? seg(t, M[j], M[j] + .2) : 0, wk: bump(t, M[j] + .25, .25) })) }); } });

const munch = (c, t, x, y, s, w) => fishy(c, { x, y, s, t, face: w ? 'happy' : 'smile', bite: 1, gut: 24, shadow: 0, stiff: 1, rot: .1 });
add({ id: 'yum', lines: ['l3'], tr: 'push', pre: .5, post: 1.1, sfx: s => [['snap', s.a(0), .4], ['ding', s.m('l3', 0), .8]], draw(c, u) {
  const t = u.t, a = u.m('l3', 0), e = t > a; A.wall(c); who(c, 'boss', { x: 232, y: 822, s: 2, t, mood: e ? 'happy' : 'calm', look: [.5, e ? 0 : .3], ...(e ? {} : { mouth: 'chew' }), handL: e ? [-56, -112] : [-46, -60], handR: [64, -84] }); A.counter(c, CY);
  munch(c, t, 392, 682, 1.75, e); A.hand(c, 366, 644); PX.forEach((x, j) => panel(c, j, 1, x, 196, 1, t)); if (e) { [[72, 480], [56, 580], [150, 372]].forEach(([x, y], i) => star(c, x, y, (t - a - i * .12) / .8, 1.25)); [[452, 424], [506, 500], [508, 600]].forEach(([x, y], i) => star(c, x, y, (t - a - .3 - i * .12) / .8, 1.25)); } } });

// 어느 것 덕분인지 모른다. 점선도 물음표도 셋이 똑같다
add({ id: 'ask', lines: ['l4', 'l5'], tr: 'push', pre: .5, gap: .8, post: 1.3, sfx: s => [['pop', s.m('l4', 0), .5], ['boing', s.m('l4', 0) + .9, .5], ['whoosh', s.m('l5', 1), .6], ['sad', s.m('l5', 2), .4]], draw(c, u) {
  const t = u.t, a = u.m('l4', 0), q = a + .9, h = u.m('l5', 0), b = u.m('l5', 1), n = u.m('l5', 2), FX = 330, FY = 672, k = seg(t, a, a + .7), g = pop(t, b, .4), j2 = 1 + .03 * A.pulse(t, b, .5); A.wall(c);
  who(c, 'boss', { x: 108, y: 820, s: 1.6, t, mood: t > n ? 'worry' : 'think', look: [.7, -.7], handL: [-46, -60], handR: t > n - .3 ? [50 + Math.sin(t * 9) * 3, -176] : [26, -108] }); A.counter(c, CY);
  PX.forEach((x, j) => { const x0 = lerp(FX, x, .12) + [-14, 0, 26][j], y0 = [500, 476, 500][j], x1 = x + [52, 14, -6][j], y1 = 436; c.save(); c.lineCap = 'round'; c.setLineDash([3, 17]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); c.strokeStyle = INK; c.lineWidth = 10; if (k > 0) c.stroke(); c.restore(); });
  dish(c, FX, FY, 88); fishy(c, { x: FX, y: FY, s: 1.55, t, face: 'happy', shadow: 0, stiff: 1 });
  if (g > 0) alpha(c, clamp(g * 2), () => rect(c, 6, 200, 528, 236, 24, '#ffe08a', INK, 5.5));
  PX.forEach((x, j) => { panel(c, j, 1, x, 321, j2, t); if (t > q) A.mark(c, x, 116, 1.4 * pop(t, q) * bump(t, n, .18), 0, '?'); }); lab(c, 270, 190, '한꺼번에 바꿈', { s: g, fs: 34, c: C.goldL }); } });

// ---------- 두 가지씩 세 줄 → 여덟 장 ----------
const KW = 118, KH = 250, KX = n => 16 + 59 + (n % 4) * 130, KY = n => 206 + (n >> 2) * 268, KI = j => 46 + 79 * j, FXS = [84, 192, 300];
const card8 = (c, n, t, k = 1, a = 1, sel = 0, o = {}) => { if (k > 0) alpha(c, a, () => at(c, KX(n), KY(n) + KH / 2 + (o.dy || 0), k, 0, () => { rect(c, -KW / 2, -KH / 2, KW, KH, 14, mix(CREAM, '#ffd774', o.lit || 0), INK, 5.5); ALL8[n].forEach((v, j) => icon(c, j, v, 0, KI(j) - KH / 2, 1.12, t)); if (sel > 0) gold(c, 0, 0, KW + 4, KH + 4, sel, '#f2b632'); })); };
const formula = (c, a, k8) => alpha(c, a, () => { [0, 1, 2].forEach(j => { text(c, '2', FXS[j], 104, { s: 64, w: 900, c: INKS[j] }); text(c, NAME[j], FXS[j], 158, { s: 32, w: 900, c: INKS[j] }); }); for (const x of [138, 246]) text(c, '×', x, 104, { s: 48, w: 900 }); if (k8 > 0) { text(c, '=', 356, 104, { s: 52, w: 900 }); at(c, 452, 104, k8, 0, () => text(c, '8번', 0, 0, { s: 72, w: 900, c: RED })); } });
const under = c => rect(c, -20, 776, 580, 26, 4, C.woodL, INK, 6), floor = c => A.counter(c, 776);
const SY = [168, 372, 576];
add({ id: 'mix', lines: ['l6', 'l7'], tr: 'push', pre: .3, gap: .9, post: .7, sfx: s => [...[0, 2, 4].map(i => ['pop', s.m('l6', i), .5]), ['tick', s.m('l6', 6), .5], ['slide', s.a('l7') - .3, .4], ...[0, 4].map(i => ['paper', lerp(s.m('l7', 0), s.m('l7', 1), i / 7.5), .45]), ['ding', s.m('l7', 1), .7], ...[0, 1, 2, 3, 4, 5, 6, 7].map(n => ['tick', s.m('l7', 1) + .32 + n * .19, .4])], draw(c, u) {
  const t = u.t, X = u.m('l6', 6), E = u.a('l7') - .35, z = seg(t, E, E + .55), B = [u.m('l7', 0), u.m('l7', 1)], step = Math.floor((t - X) / .5), cur = t > X && t < E ? [[0, 1, 0], [1, 0, 1], [1, 1, 0], [0, 0, 1], [1, 0, 0], [0, 1, 1]][step % 6] : null; A.wall(c); floor(c);
  if (z < 1) SY.forEach((y, j) => at(c, lerp(270, FXS[j], seg(z, .4, 1)), lerp(y, 118, seg(z, .4, 1)), lerp(1, .16, seg(z, 0, .6)) * lerp(.6, 1, seg(t, .3 + j * .2, .55 + j * .2)), 0, () => alpha(c, (1 - seg(z, .75, 1)) * seg(t, .3 + j * .2, .5 + j * .2), () => { rect(c, -254, -94, 508, 188, 18, CREAM, INK, 6); text(c, NAME[j], -188, 2, { s: 44, w: 900, c: INKS[j] });
    for (const v of [0, 1]) { const k = pop(t, u.m('l6', j * 2 + v)), x = v ? 158 : -28, on = cur && cur[j] === v; if (k > 0) at(c, x, 0, k, 0, () => { rect(c, -84, -80, 168, 160, 14, on ? TINT[j][v] : cur ? '#fffdf6' : TINT[j][v ? 1 : 0], INK, 4.5); icon(c, j, v, 0, -20, 1.45, t); word(c, j, v, 0, 54, 38); if (on) gold(c, 0, 0, 172, 164, 1); }); } })));
  if (z > .8) { formula(c, seg(z, .8, 1), pop(t, B[1])); ALL8.forEach((_, n) => card8(c, n, t, pop(t, lerp(B[0], B[1], n / 7.5), .28), 1, 0, { lit: A.pulse(t, B[1] + .25 + n * .19, .36) })); } } });

// ---------- 네 장만 골라 표로. l8~l12 를 한 그림으로 이어 간다 ----------
const crew = (c, t, up, o = {}) => { if (up > 0) who(c, 'boss', { x: 140, y: 912 + (1 - up) * 240, s: 1.4, t, mood: 'smile', look: [.4, -.9], handL: [-46, -64], handR: [46, -64], ...o }); floor(c); };
// 네 장은 '네 번만'이라는 말에 맞추어 하나씩 켜지고, 한 장씩 제 줄로 올라가 펼쳐진다. RM 은 펼칠 때 옆 카드를 덮지 않으려고 잠깐 멈추는 오른쪽 끝
const RM = [398, 520, 268, 520], TICK = .34;
add({ id: 'pick', lines: ['l8', 'l9', 'l10', 'l11', 'l12'], pre: .2, gap: .8, post: 1.2, sfx: s => { const F = Math.max(s.m('l8', 1) - .1, s.m('l8', 0) + 1); return [...[0, 1, 2, 3].map(i => ['pop', s.m('l8', 0) - 1.5 + i * .5, .55]), ...[0, 1, 2, 3].map(i => ['paper', F + i * .42, .4]), ['pop', s.m('l9', 0), .6], ['pop', s.m('l9', 1), .6], ...['l10', 'l11'].flatMap(l => [['tick', s.m(l, 0), .6], ...[0, 1, 2, 3].map(i => ['tick', s.m(l, 1) + i * TICK, .5])]), ['pop', s.m('l12', 1), .6], ['pop', s.m('l12', 2), .6], ['ding', s.m('l12', 2) + .7, .5]]; }, draw(c, u) {
  const t = u.t, g = G1, P = u.m('l8', 0), F = Math.max(u.m('l8', 1) - .1, P + 1), w0 = u.m('l9', 0), w1 = u.m('l9', 1), T = [u.m('l10', 0), u.m('l10', 1), u.m('l11', 0), u.m('l11', 1)], D = [u.m('l12', 1), u.m('l12', 2)], up = seg(t, F + 1.65, F + 2.1), dim = seg(t, P + .12, P + .5), E = seg(t, F + 1.88, F + 2.18), sh = 34 * seg(t, F - .42, F - .04);
  const cookOn = seg(t, u.a('l10') - .5, u.a('l10') - .05) - seg(t, u.b('l11') + .75, u.b('l11') + 1.15), hot = seg(t, u.a('l11') - .08, u.a('l11') + .35);
  const on = (i, j) => j === 0 ? pop(t, i < 2 ? w0 : w1) : j === 1 ? pop(t, T[i]) : pop(t, ROWS[i][2] ? D[1] : D[0]);
  A.wall(c); crew(c, t, up, { mood: t > D[1] + .6 ? 'happy' : 'smile', look: cookOn > .5 ? [.9, .3] : [.4, -.9] });
  // 굽는 틀과 시계. 짧게는 한 칸, 길게는 세 칸 넘게 차오르고 그동안 익는다. 익은 정도는 DONE
  if (cookOn > 0) { const X = 392 + (1 - cookOn) * 300; let m = 0; grill(c, X, 790, .8, hot, t); T.forEach((a, i) => { const e = i % 2 ? u.b(i < 2 ? 'l10' : 'l11') + .42 : T[i + 1] - .45, full = i % 2 ? 3.3 : 1; if (t > a - .12 && t < e + .3) { const q = clamp((t - e) / .3), n = clamp((t - a) / TICK, 0, full); m = n * (1 - q);
    alpha(c, (1 - q) * clamp((t - a + .12) / .14), () => fishy(c, { x: X + ease(q) * 84, y: 712 - (1 - out(clamp((t - a + .12) / .2))) * 15, s: .92, t, done: lerp(-1, DONE[i], n / full), face: 'smile', shadow: 0 })); } }); dial(c, X - 100, 654, 32, m); }
  if (t < F + .1) { const fo = seg(t, F - .35, F + .05); formula(c, 1 - fo, 1); ALL8.forEach((_, n) => { if (PICK[n] < 0) card8(c, n, t, 1, lerp(1, .22, dim) * (1 - fo)); }); }
  if (E > 0) alpha(c, E, () => sheet(c, g, { head: j => j === 0 ? seg(t, w0 - .3, w0) - seg(t, T[0] - .5, T[0] - .2) : j === 1 ? seg(t, T[0] - .5, T[0] - .2) - seg(t, u.m('l12', 0) - .2, u.m('l12', 0) + .1) : seg(t, u.m('l12', 0) - .2, u.m('l12', 0) + .1) }));
  [0, 1, 2, 3].forEach(i => { const n = PICK.indexOf(i), k = clamp((t - F - i * .42) / .62); if (k <= 0) return card8(c, n, t, 1, 1, clamp((t - P + 1.5 - i * .5) / .25), { dy: sh });
    if (E >= 1) return ROWS[i].forEach((v, j) => cell(c, i, j, gx(g, j), gy(g, i), g.cw - 8, g.rh - 8, g.s, g.fs, on(i, j), t));
    const k1 = seg(k, 0, .6), k2 = seg(k, .58, 1), ky = seg(k, 0, .65), y0 = KY(n) + sh, L = lerp(KX(n) - KW / 2, g.x + 4, k1), R = lerp(lerp(KX(n) + KW / 2, RM[i], k1), g.x + g.w - 4, k2), Y = lerp(y0, gy(g, i) - g.rh / 2 + 4, ky), B = lerp(y0 + KH, gy(g, i) + g.rh / 2 - 4, ky), W = R - L, sp = (W - KW) / (g.w - 8 - KW);
    alpha(c, 1 - E, () => { rect(c, L, Y, W, B - Y, 14, CREAM, '#e8a92c', 7); if (k2 > 0) alpha(c, seg(k, .82, 1), () => text(c, i + 1 + '번', g.x + g.c0 / 2 + 1, gy(g, i) + 1, { s: 29, w: 900 })); });
    ROWS[i].forEach((v, j) => alpha(c, lerp(1, .2, E), () => icon(c, j, v, L + W * lerp(lerp(.5, .2 + .3 * j, clamp(sp / .3)), (gx(g, j) - g.x - 4) / (g.w - 8), seg(sp, .4, 1)), lerp(y0 + KI(j), gy(g, i) - 20 * g.s, ky), lerp(1.12, g.s, k1), t))); });
  if (E > 0) alpha(c, E, () => grid(c, g));
  T.forEach((a, i) => { const e = i % 2 ? u.b(i < 2 ? 'l10' : 'l11') + .5 : T[i + 1]; if (t > a - .15 && t < e) gold(c, 270, gy(g, i), g.w - 2, g.rh - 2, clamp((t - a + .15) / .2)); });
  const dk = clamp((t - D[1] - .5) / .25); for (const p of [0, 1]) { gold(c, gx(g, 2), g.y + g.hh + g.rh * (1 + p * 2), g.cw - 6, g.rh * 2 - 8, dk); badge(c, gx(g, 2) + g.cw / 2 - 12, g.y + g.hh + g.rh * (1 + p * 2), pop(t, D[1] + .6 + p * .15), '#4d7a58'); } } });

// ---------- 표를 약한 불 두 번과 센 불 두 번으로 가른다. l13~l15 를 한 그림으로 이어 간다 ----------
// 줄은 줄인 채로 두고 아래 두 줄만 내려온다. 그래서 앞의 표와 같은 표인 것이 끝까지 보인다
const GAP = 120, MID = 412, yy = (i, k = 1) => gy(G1, i) + (i > 1 ? GAP * k : 0);
function half(c, p, k, o) {      // p 0 위의 두 줄(머리글과 함께), 1 아래 두 줄. dim[j] 그 세로줄을 흐리는 정도
  const g = G1, y = p ? g.y + g.hh + g.rh * 2 + GAP * k : g.y, h = g.rh * 2 + (p ? 0 : g.hh), r = 16 * k, bg = mix(CREAM, TINT[0][p], .42 * k), y1 = p ? y : y + g.hh; rect(c, g.x, y, g.w, h, p ? [r, r, 16, 16] : [16, 16, r, r], bg, INK, 6);
  if (!p) for (let j = 0; j < 3; j++) { const q = o.head[j]; if (q > 0) alpha(c, q, () => rect(c, gx(g, j) - g.cw / 2 + 5, g.y + 6, g.cw - 10, g.hh - 11, 8, FCOL[j], null)); text(c, NAME[j], gx(g, j), g.y + g.hh / 2 + 4, { s: 34, w: 900, c: q > .5 ? '#fffdf0' : INKS[j] }); }
  for (const i of [p * 2, p * 2 + 1]) for (let j = o.move ? 1 : 0; j < 3; j++) cell(c, i, j, gx(g, j), yy(i, k), g.cw - 8, g.rh - 8, g.s, g.fs, 1, o.t);
  for (let j = 0; j < 3; j++) if (o.dim[j] > 0) alpha(c, o.dim[j] * .74, () => rect(c, gx(g, j) - g.cw / 2 + 3, y1 + 4, g.cw - 6, g.rh * 2 - 8, 8, bg, null));
  for (const q of p ? [1] : [0, 1]) line(c, [[g.x + 3, y1 + g.rh * q], [g.x + g.w - 3, y1 + g.rh * q]], INK, 4.5); for (let j = 0; j < 3; j++) line(c, [[g.x + g.c0 + g.cw * j, y + 3], [g.x + g.c0 + g.cw * j, y + h - 3]], INK, 4);
  if (!o.move) for (const i of [p * 2, p * 2 + 1]) text(c, i + 1 + '번', g.x + g.c0 / 2 + 1, yy(i, k) + 1, { s: 29, w: 900 });
}
const tag2 = (c, x, y, a, b, s, col, tc) => { if (s > 0) at(c, x, y, s, 0, () => { rect(c, -66, -45, 132, 90, 15, col, INK, 5); text(c, a, 0, -19, { s: 31, w: 900, c: tc }); text(c, b, 0, 21, { s: 31, w: 900, c: tc }); }); };
// 맛 점수 막대 둘. 왼쪽은 약한 불 두 번, 오른쪽은 센 불 두 번. 바닥 0점, 한 점에 U
const QX = i => 78 + 122 * (i & 1) + 262 * (i >> 1), QY0 = 180, BASE = 716, U = 4, BX = [139, 401], BW = 128, BCOL = ['#f0c95e', '#ee9f80'], LOW = AVG(0, 0), TOP = AVG(0, 1), SLICE = { x: BX[1] - BW / 2, y: BASE - TOP * U, w: BW, h: GAIN[0] * U };
function duel(c, t, o) {      // k 두 막대가 자란 정도, n 점수 글자, fish(i) 붕어빵, dash 점선, slice 20점 토막
  for (const p of [0, 1]) rect(c, 16 + 262 * p, 78, 246, 662, 18, mix(CREAM, TINT[0][p], .42), INK, 6);
  for (const q of [0, 50, 100]) alpha(c, o.axis ?? 1, () => { const y = BASE - q * U; text(c, String(q), 42, y, { s: 24, w: 900 }); if (q) alpha(c, .5, () => { for (const [a, b] of [[69, 75], [216, 254], [286, 324], [478, 516]]) line(c, [[a, y], [b, y]], INK, 4); }); else for (const [a, b] of [[67, 254], [286, 516]]) line(c, [[a, y], [b, y]], INK, 5); });
  for (const p of [0, 1]) { const h = AVG(0, p) * U * o.k[p], y = BASE - h; if (h > 1) { rect(c, BX[p] - BW / 2, y, BW, h, 0, BCOL[p], INK, 5.5); at(c, BX[p], BASE - LOW * U + 46, o.n[p], 0, () => text(c, AVG(0, p) + '점', 0, 0, { s: 50, w: 900 })); if (p && o.slice > 0) alpha(c, clamp(o.slice * 2), () => { rect(c, SLICE.x, SLICE.y, SLICE.w, SLICE.h, 0, RED, INK, 5.5); at(c, BX[1], SLICE.y + SLICE.h / 2 + 2, o.slice, 0, () => text(c, '+' + GAIN[0] + '점', 0, 0, { s: 42, w: 900, c: '#fff6e2' })); }); line(c, [[BX[p] - 74, y], [BX[p] + 74, y]], INK, 9); } }
  if (o.dash > 0) { c.save(); c.setLineDash([12, 9]); line(c, [[BX[0] + 80, BASE - LOW * U], [lerp(BX[0] + 80, BX[1] - BW / 2 - 4, o.dash), BASE - LOW * U]], RED, 6); c.restore(); }
  for (let i = 0; i < 4; i++) { const q = o.fish(i), p = i >> 1; if (q.s > 0) fishy(c, { x: lerp(QX(i), BX[p] + (i & 1 ? 33 : -33), q.go), y: BASE - AVG(0, p) * U * o.k[p] - 5 - (q.up || 0), s: .62 * q.s, lw: 1.35, t, done: DONE[i], face: q.happy ? 'happy' : 'smile', arms: q.happy ? .7 : 0, shadow: 0, seed: i }); }
  if (o.lab > 0) lab(c, 270, 748, '두 번 구운 맛 점수의 평균', { s: o.lab, fs: 28 });
}
// 불 칸 하나와 번호. k 0 표 안의 자리 → 1 막대 위의 자리. 먼저 옆으로 벌어지고 그다음 올라가서 서로 겹치지 않는다
function fireCell(c, i, k, t) { const g = G1, kx = seg(k, 0, .5), ky = seg(k, .46, 1), a = (i ? seg(k, .3, .7) : seg(k, 0, .3)) * Math.PI / 2, x = lerp(gx(g, 0), QX(i), kx), y = lerp(yy(i), QY0, ky); cell(c, i, 0, x, y, lerp(g.cw - 8, 114, kx), 106, lerp(g.s, 1.02, kx), g.fs, 1, t); text(c, i + 1 + '번', x - 106 * Math.cos(a), y + 1 - 76 * Math.sin(a), { s: 29, w: 900 }); }
add({ id: 'fair', lines: ['l13', 'l14', 'l15'], pre: .5, gap: .9, post: 2.3, sfx: s => { const Y = s.m('l13', 3), W = Math.max(s.m('l13', 4) + .3, Y + 1.3), a = s.a('l15'), V = s.m('l15', 1); return [['slide', s.m('l13', 0) - .35, .5], ['tick', s.m('l13', 1), .5], ['pop', s.m('l13', 2), .6], ['tick', Y, .5], ['tick', Y + .5, .5], ['pop', Y + 1, .5], ['tick', W, .5], ['tick', W + .5, .5], ['ding', W + 1, .5], ['pop', s.m('l14', 0), .5], ['ding', s.m('l14', 1), .6], ['slide', a - .5, .4], ['whoosh', a + .9, .4], ['whoosh', s.m('l15', 0), .5], ['tada', V, .7], ['pop', V + 1.25, .6]]; }, draw(c, u) {
  const t = u.t, m = [0, 1, 2, 3, 4].map(i => u.m('l13', i)), k = seg(t, m[0] - .38, m[0] + .3), Y = m[3], W = Math.max(m[4] + .3, Y + 1.3), Z = u.b('l13') + .25, H = u.m('l14', 0), I = u.m('l14', 1), a = u.a('l15'), R = a - .6, S = [a + .9, u.m('l15', 0)], LT = [.6, .85], V = u.m('l15', 1), gone = 1 - seg(t, R, R + .3), win = (p, q) => clamp((t - p) / .2) * clamp((q - t) / .2), y2 = [238, 586];
  A.wall(c); crew(c, t, 1 - seg(t, 0, .4), { mood: 'happy' });
  if (gone > 0) { const dim = [seg(t, Y - .15, Y + .1) - seg(t, Z, Z + .3), seg(t, W - .15, W + .1), seg(t, m[2] - .1, m[2] + .15) - seg(t, W - .15, W + .1) + seg(t, Z, Z + .3)], f = seg(t, 0, .35), head = [seg(t, m[2] - .1, m[2] + .1) - dim[0], seg(t, Y - .15, Y + .1) - dim[1], 1 - f + seg(t, W - .15, W + .1) - seg(t, Z, Z + .3)];
    alpha(c, gone, () => { for (const p of [0, 1]) half(c, p, k, { t, dim, head, move: t > R });
      gold(c, 270, y2[0], 500, 222, win(m[0] + .4, m[1] - .15)); gold(c, 270, y2[1], 500, 222, win(m[1], m[2] - .1));
      for (const p of [0, 1]) gold(c, gx(G1, 0), y2[p], G1.cw - 8, 220, win(m[2], Y - .1) + (t > I ? clamp((t - I) / .25) : 0));
      // 같은 것끼리 위와 아래에서 함께 켜진다
      for (const [j, b] of [[1, Y], [2, W]]) for (const v of [0, 1]) for (let i = 0; i < 4; i++) if (ROWS[i][j] === v) gold(c, gx(G1, j), yy(i), G1.cw - 10, G1.rh - 10, win(b + v * .5, b + v * .5 + .62));
      const keep = 1 - seg(t, H - .3, H - .05); tag2(c, gx(G1, 0), MID, '불:', '다름', pop(t, m[2] + .1) * bump(t, I, .07, .5), RED, '#fff6e2'); if (keep > 0) alpha(c, keep, () => { tag2(c, gx(G1, 1), MID, '시간:', '한 번씩', pop(t, Y + 1), GRN, '#fffdf0'); tag2(c, gx(G1, 2), MID, '반죽:', '한 번씩', pop(t, W + 1), GOLD, INK); });
      lab(c, 424, MID, '맛 차이', { s: pop(t, H), fs: 38, c: CREAM }); arrow(c, 338, MID, 234, MID, seg(t, I - .1, I + .35), RED, 15); }); }
  if (t > R) { const go = p => seg(t, S[p] - .2, S[p] + .12), w = t > V; alpha(c, seg(t, R + .2, R + .5), () => duel(c, t, { axis: seg(t, R + .95, R + 1.15), k: S.map((q, p) => seg(t, q, q + LT[p])), n: S.map((q, p) => pop(t, q + LT[p])), lab: pop(t, R + 1.1), dash: seg(t, V + .75, V + 1.15), slice: pop(t, V + 1.25), fish: i => ({ s: pop(t, R + .85 + i * .04), go: go(i >> 1), happy: w && i > 1, up: w && i > 1 ? Math.abs(Math.sin(clamp((t - V) / .8) * TAU)) * 12 : 0 }) }));
    for (let i = 0; i < 4; i++) fireCell(c, i, clamp((t - R - .1) / .9), t); if (w) stars(c, BX[1], SLICE.y - 40, t, V, 90, 36); } } });

// ---------- 시간과 반죽도 같은 방법으로. 막대 높이는 20 대 10 대 4 ----------
const EB = 728, EU = 8, EX = [120, 270, 420], EH = GAIN[0] * EU;
function board(c, t, o) {      // K[j] 막대가 자란 정도, w[j] 그 세로줄로 묶어 견주는 정도
  const g = G2, bg = i => o.w.reduce((q, k, j) => mix(q, TINT[j][ROWS[i][j]], k), CREAM); sheet(c, g, { tint: bg, head: j => o.w[j] });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const k = o.w[j], v = ROWS[i][j], x = gx(g, j), y = gy(g, i); alpha(c, lerp(.28, 1, k), () => icon(c, j, v, x, y - 18 * k, lerp(.66, g.s, k), t)); if (k > 0) alpha(c, k, () => word(c, j, v, x, y + 25, g.fs)); }
  grid(c, g); rect(c, 16, 470, 508, 302, 16, CREAM, INK, 6); alpha(c, o.title ?? 1, () => text(c, '바꾸었을 때 올라간 맛 점수', 270, 494, { s: 32, w: 900 })); line(c, [[56, EB], [500, EB]], INK, 5); text(c, '0', 39, EB, { s: 26, w: 900 });
  [0, 1, 2].forEach(j => { const h = GAIN[j] * EU * o.K[j]; if (h > 1) { rect(c, EX[j] - 46, EB - h, 92, h, 0, FCOL[j], INK, 5.5); at(c, EX[j], EB - h - 25, o.n[j], 0, () => text(c, '+' + GAIN[j] + '점', 0, 0, { s: 40, w: 900, c: INKS[j] })); } text(c, NAME[j], EX[j], 752, { s: 32, w: 900, c: INKS[j] }); });
}
add({ id: 'effect', lines: ['l16', 'l17'], pre: 2.1, gap: .8, post: 1.3, sfx: s => { const a = s.m('l16', 0), b = s.m('l16', 1), T2 = Math.max(b + .8, a + 1.5), M = s.m('l17', 1) - .3; return [['slide', .3, .5], ['pop', a, .5], ['pop', T2, .5], ['ding', s.m('l16', 2), .6], ['pop', s.m('l17', 0), .6], ['whoosh', M, .4], ['fizz', s.m('l17', 2), .5], ['sizzle', s.m('l17', 2) + .2, .5, 1.4], ['ding', s.b('l17') + .3, .7]]; }, draw(c, u) {
  const t = u.t, a = u.m('l16', 0), b = u.m('l16', 1), T2 = Math.max(b + .8, a + 1.5), Q = Math.max(u.m('l16', 2), T2 + 1.1), f = u.m('l17', 0), M = u.m('l17', 1) - .3, hot = u.m('l17', 2), x = [seg(t, a - .1, a + .2), seg(t, T2 - .1, T2 + .2), seg(t, Q, Q + .3)], w = [1 - x[0] + x[2], x[0] - x[1], x[1] - x[2]], in0 = seg(t, .38, .7), gone0 = 1 - seg(t, .1, .4), k = seg(t, .35, 1.1);
  A.slide(c, clamp((t - M) / .42), () => { A.wall(c); floor(c);
    // 앞 장면의 20점 토막이 그대로 옮겨 와서 첫 막대가 된다
    if (gone0 > 0) alpha(c, gone0, () => { duel(c, t, { k: [1, 1], n: [1, 1], lab: 1, dash: 1, slice: 0, fish: i => ({ s: 1, go: 1, happy: i > 1 }) }); for (let i = 0; i < 4; i++) fireCell(c, i, 1, t); });
    if (in0 > 0) alpha(c, in0, () => board(c, t, { w, title: seg(k, .8, 1), K: [k < 1 ? 0 : 1, seg(t, a + .1, a + .8), seg(t, T2 + .1, T2 + .7)], n: [pop(t, 1.05) * bump(t, Q, .12) * bump(t, f, .12), pop(t, a + .8), pop(t, T2 + .7)] }));
    if (k < 1) { const h = lerp(SLICE.h, EH, k), y = lerp(SLICE.y, EB - EH, k), q = lerp(SLICE.w, 92, k), X = lerp(BX[1], EX[0], k); rect(c, X - q / 2, y, q, h, 0, RED, INK, 5.5); alpha(c, 1 - seg(k, .6, .85), () => text(c, '+' + GAIN[0] + '점', X, y + h / 2 + 2, { s: lerp(42, 34, k), w: 900, c: '#fff6e2' })); }
    if (t > Q) alpha(c, x[2], () => { c.save(); c.setLineDash([12, 10]); line(c, [[EX[0] + 52, EB - EH], [494, EB - EH]], RED, 4.5); c.restore(); }); if (t > f) { gold(c, EX[0], EB - EH / 2, 98, EH + 4, clamp((t - f) / .25)); stars(c, EX[0], 640, t, f, 58, 74); } }, () => {
    const v = seg(t, hot, hot + .6), n = clamp((t - hot - .2) / Math.max(1, u.b('l17') - hot)), y = t > u.b('l17') + .2; kitchen(c, t, { lv: v, fish: [{ done: lerp(-1, 0, n), face: y ? 'happy' : 'smile', arms: y ? .7 : 0 }], boss: { mood: v > .5 ? 'happy' : 'smile', look: t < hot + .6 ? [.6, -.7] : [.8, .1], handR: [58, -92] }, over: () => { panel(c, 0, v, 410, 200, 1.15, t, { hi: seg(t, hot, hot + .2), wk: bump(t, hot + .3, .25) }); if (y) [[GX + 74, PY - 150], [GX + 96, PY - 70], [GX - 58, PY - 178]].forEach(([p, q], i) => star(c, p, q, (t - u.b('l17') - .2 - i * .12) / .8, 1.25)); } }); }); } });

// ---------- 이름 붙이기: 어느 두 줄을 골라도 네 가지 짝이 한 번씩 ----------
const PAIRS = [[0, 1], [0, 2], [1, 2]], PN = ['불과 시간', '불과 반죽', '시간과 반죽'];
add({ id: 'name', lines: ['l18'], tr: 'push', pre: 3, post: 2.7, sfx: s => { const S = i => lerp(.6, s.m('l18', 0) - .15, i / 3); return [...[0, 1, 2].flatMap(p => [0, 1, 2, 3].map(i => ['tick', S(p) + .15 + i * .18, .4])), ['tada', s.m('l18', 0), .9]]; }, draw(c, u) {
  const t = u.t, g = G3, N = u.m('l18', 0), S = i => lerp(.6, N - .15, i / 3), p = t < S(0) || t >= S(3) ? -1 : t < S(1) ? 0 : t < S(2) ? 1 : 2, s0 = p >= 0 ? S(p) : 0, off = p >= 0 ? seg(t, s0, s0 + .15) * (1 - seg(t, S(p + 1) - .15, S(p + 1))) : 0, D = p >= 0 ? PAIRS[p] : []; A.wall(c); floor(c);
  sheet(c, g, { head: j => D.includes(j) ? off : 0 }); cells(c, g, t, () => 1); if (p >= 0) for (let j = 0; j < 3; j++) if (!D.includes(j)) alpha(c, .74 * off, () => rect(c, gx(g, j) - g.cw / 2 + 3, g.y + g.hh + 3, g.cw - 6, g.rh * 4 - 6, 6, CREAM, null)); grid(c, g);
  for (let i = 0; i < 4; i++) { const z = t > N ? Math.abs(Math.sin(clamp((t - N - i * .1) / .7) * TAU)) * 7 : 0; fishy(c, { x: 467, y: gy(g, i) + 52 - z, s: .78, t, done: DONE[i], face: t > N ? 'happy' : 'smile', shadow: 0, seed: i }); }
  // 네 줄이 하나씩 켜지고, 켜질 때마다 줄 오른쪽 끝에 체크가 붙는다
  if (p >= 0) for (let i = 0; i < 4; i++) { const b = s0 + .15 + i * .18, z = clamp((S(p + 1) - t) / .15), k = clamp((t - b) / .16) * z, y = gy(g, i); if (k <= 0) continue; if (D[1] - D[0] === 1) gold(c, (gx(g, D[0]) + gx(g, D[1])) / 2, y, g.cw * 2 - 10, g.rh - 12, k); else { alpha(c, clamp(k * 2), () => { line(c, [[gx(g, 0) + 54, y], [gx(g, 2) - 54, y]], INK, 12); line(c, [[gx(g, 0) + 54, y], [gx(g, 2) - 54, y]], '#e8a92c', 6); }); for (const j of D) gold(c, gx(g, j), y, g.cw - 10, g.rh - 12, k); }
    badge(c, 503, y - 38, pop(t, b + .04, .22) * z, '#4d7a58'); }
  if (p >= 0) alpha(c, off, () => { text(c, PN[p], 270, 104, { s: 54, w: 900, c: CREAM, line: INK, lw: 15 }); }); lab(c, 270, 176, '네 가지 짝이 한 번씩', { s: pop(t, S(0) + .9) * clamp((N - .1 - t) / .15), fs: 34, c: C.goldL });
  if (t > N - .1) at(c, 270, 138, pop(t, N, .35), 0, () => text(c, '직교표', 0, 0, { s: 112, w: 900, c: C.goldL, line: INK, lw: 23 })); if (t > N) stars(c, 270, 142, t, N + .1, 206, 34); } });

(window.QS ??= {})['06'] = { name: '네 번만 굽고 알아낸 맛의 비밀', lines, shots, words: '네 번만 굽고 알아낸 맛의 비밀 불 시간 반죽 약하게 세게 짧게 길게 적게 많이 한꺼번에 바꿈 번 점 다름 한 번씩 맛 차이 두 번 구운 맛 점수의 평균 바꾸었을 때 올라간 맛 점수 불과 시간과 네 가지 짝이 직교표 ×=:?0123456789',
  music: [['intro_hook', 'goal', 'turn'], ['warm', 'turn', 'ask'], ['night', 'ask', 'mix', { gain: .5 }], ['think', 'mix', 'fair'], ['warm', 'fair', 'effect'], ['bright', 'effect', 'name', { gain: .7 }], ['outro', 'name', 'end']],
  poster: c => { kitchen(c, 2.6, { lv: 1, fish: [{ face: 'happy', arms: .6 }], boss: { mood: 'happy' }, over: () => stars(c, GX, PY - 80, 2.6, 2.2, 64, 34) }); title(c); } };
})();
(window.QS_TIME??={})["06"]={"l1":{"d":4.642,"m":[2.148,4.642],"k":[2.357,3.693],"e":"017988106743225348426164455555665320000000001998788644037211667761365683653330065533257523420"},"l2":{"d":5.564,"m":[3.362,5.564],"k":[0.519,2.279,3.402,4.82],"e":"0369946950245783654367415666777645511976663210145440056677751000000013686342561362444467522641001566332222223210"},"l3":{"d":3.047,"k":[1.344],"e":"0234774357655553100001779308945548744564663334356353313651221"},"l4":{"d":2.249,"k":[0.013],"e":"068960581015578987532126654445485537501344541"},"l5":{"d":3.858,"m":[2.049,3.858],"k":[0.013,0.58,3.148],"e":"033455944678432118257551320154335300000000243469444429843333630153335750444210"},"l6":{"d":8.464,"m":[2.907,6.565,8.464],"k":[1.296,2.107,2.947,3.782,4.693,5.545,6.605],"e":"06958634442346532100000000494015743035415731264331210000000289926433245328301444323342100000001342554953240189852774565474323362130026314542100013533310167614554311000110"},"l7":{"d":4.611,"m":[3.345,4.611],"k":[0.431,3.019],"e":"053087225542000000007973426313334005414100344544432210000000047599405676662011576555322101110"},"l8":{"d":5.128,"m":[3.687,5.128],"k":[2.607,3.727],"e":"0249836431519733455666544210000014529975544754433210145408667853002233454001344141002100245311243102210"},"l9":{"d":3.001,"k":[0.565,2.174],"e":"0235498688886740037455232000000002346978643233853354553211100"},"l10":{"d":4.577,"k":[2.034,3.69],"e":"05871028843455566797631000000002543973552267410012000000012339725430123664265001474212421111"},"l11":{"d":4.319,"k":[1.474,2.985],"e":"027944665852556666553122258222258500014420000000002634866630237873591015983323441233210"},"l12":{"d":5.537,"m":[2.013,5.537],"k":[0.015,3.236,4.59],"e":"038787350028832487255734401963598300000001497478166654321312772422420005543200000002523983535853544554222442121"},"l13":{"d":7.596,"m":[3.86,6.226,7.596],"k":[0.404,2.34,3.9,4.743,5.524,6.266],"e":"04643575200000000471039633663111266321466665543222832225441112343356521000000013987742343330045410000024419529702433122122221041196034642140188532222111"},"l14":{"d":4.223,"m":[2.456,4.223],"k":[0.72,2.496],"e":"0225884237527852884430022161154429554655320000000022762079366359352043223444436412210"},"l15":{"d":3.848,"m":[2.572,3.848],"k":[1.382,2.612],"e":"03462259920444555310000000002477436767401256531144987733644457623214112321010"},"l16":{"d":5.844,"m":[3.412,5.844],"k":[0.014,0.503,3.452],"e":"035219644964754330008986320052082053473582444012216730223343210000000149867511457510188446213002523555320252223212320"},"l17":{"d":5.308,"m":[3.153,5.308],"k":[1.255,3.193,3.933],"e":"06633315923225932366653321000000452992511332431075235542000000002467222452214553112342235446101012233223200"},"l18":{"d":6.095,"m":[3.029,6.095],"k":[4.723],"e":"06584004877545005856953004653034576421002961668636222142633464000000398445652683116567630000000331184037984501277862244320"}};
