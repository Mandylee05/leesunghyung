/* 쉬운 편 10편 이야기: 똑같은 팥을 왜 두 번 적었을까요? (더미법) */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: '붕어빵 가게 사장님이|*가장 맛있게 굽는 방법*을/찾고 있습니다.', say: '붕어빵 가게 사장님이, ^가장 맛있게 굽는 방법을 찾고 있습니다.' },
  l2: { w: 'n', t: '*불*과 *시간*과 *속재료*를|표에 적힌 대로/바꿔 가며 굽고|*맛 점수*를 매깁니다.', say: '^불과 ^시간과 ^속재료를, ^표에 적힌 대로 바꿔 가며 ^굽고 ^맛 점수를 매깁니다.' },
  l3: { w: 'n', t: '그런데 표의/*속재료 칸*에는|팥과 슈크림, 그리고/*또 팥*이 적혀 있습니다.', say: '그런데 표의 ^속재료 칸에는, ^팥과 ^슈크림, 그리고 ^또 팥이 적혀 있습니다.' },
  l4: { w: 'n', t: '똑같은 팥을/왜 *두 번*이나 적었을까요?', say: '^똑같은 팥을, 왜 ^두 번이나 적었을까요?' },
  l5: { w: 'n', t: '이 표에는/불도 *3가지*, 시간도 *3가지*,|속재료도 *3가지*를/적게 되어 있습니다.', say: '이 표에는, ^불도 세 가지, ^시간도 세 가지, ^속재료도 세 가지를 적게 되어 있습니다.' },
  l6: { w: 'n', t: '그런데 속재료는/*팥*과 *슈크림*뿐이라서|*1칸*이 남았습니다.', say: '그런데 속재료는 ^팥과 ^슈크림뿐이라서, ^한 칸이 남았습니다.' },
  l7: { w: 'n', t: '칸을 *비워 두면*/속에 무엇을 넣을지 몰라서|그 붕어빵은/*못 굽습니다.*', say: '칸을 ^비워 두면, 속에 ^무엇을 넣을지 몰라서 그 붕어빵은 ^못 굽습니다.' },
  l8: { w: 'n', t: '못 굽는 붕어빵 중에는|*약한 불*로 *오래* 구울 것도/있었습니다.', say: '^못 굽는 붕어빵 중에는, ^약한 불로 ^오래 구울 것도 있었습니다.' },
  l9: { w: 'n', t: '그런데 *센 불*로 *오래*/구울 것은 빠지지 않아서|센 불과 약한 불을/*공평하게* 비교할 수 없습니다.', say: '그런데 ^센 불로 ^오래 구울 것은 ^빠지지 않아서, 센 불과 약한 불을 ^공평하게 비교할 수 없습니다.' },
  l10: { w: 'n', t: '그래서 사장님은 남는 칸에/*팥*을 *한 번 더* 적었습니다.', say: '그래서 사장님은, ^남는 칸에 ^팥을 한 번 더 적었습니다.' },
  l11: { w: 'n', t: '그러자 표에 적힌 붕어빵을|*빠짐없이 모두*/구울 수 있었습니다.', say: '그러자 ^표에 적힌 붕어빵을, ^빠짐없이 모두 구울 수 있었습니다.' },
  l12: { w: 'n', t: '팥 붕어빵은/*더 많이* 구웠으니|맛 점수를 *모두 더하면*/팥이 유리합니다.', say: '팥 붕어빵은 ^더 많이 구웠으니, 맛 점수를 ^모두 더하면 ^팥이 유리합니다.' },
  l13: { w: 'n', t: '그래서 점수는 더하지 않고/*평균*으로 비교했습니다.', say: '그래서 점수는, 더하지 않고 ^평균으로 비교했습니다.' },
  l14: { w: 'n', t: '그렇게 *공평하게* 비교해서|*가장 맛있게 굽는 방법*을/골랐습니다.', say: '그렇게 ^공평하게 비교해서, ^가장 맛있게 굽는 방법을 ^골랐습니다.' },
  l15: { w: 'n', t: '이렇게 *남는 칸*에/이미 있는 것을|*한 번 더* 넣는 방법을|*더미법*이라고/부릅니다.', say: '이렇게 ^남는 칸에 ^이미 있는 것을 ^한 번 더 넣는 방법을, ^더미법이라고 부릅니다.' },
};
// ---------- 이 편 내내 같은 약속 ----------
// 구울 차례 9줄 [속재료 칸, 불, 시간] (0부터). 표, 네모 칸, 빈 자리, 개수, 점수를 모두 여기서 뽑는다
const RUNS = [[0, 0, 0], [0, 1, 1], [0, 2, 2], [1, 0, 1], [1, 1, 2], [1, 2, 0], [2, 0, 2], [2, 1, 0], [2, 2, 1]];
const PTS = [6, 10, 8, 4, 5, 3, 7, 8, 9];                        // 보기 점수. 팥 6개의 합 48, 슈크림 3개의 합 12
const KIND = ['bean', 'cream', 'bean'], BEANS = [0, 1, 2, 6, 7, 8], CREAMS = [3, 4, 5], sum = a => a.reduce((p, i) => p + PTS[i], 0);
const RUN = (f, h) => RUNS.findIndex(r => r[1] === f && r[2] === h);
const WORD = [['약한 불', '중간 불', '센 불'], ['짧게', '중간', '오래'], ['팥', '슈크림', '팥']], NAME = ['불', '시간', '속재료'], MIN = [1, 2, 3];
const RED = '#c9553d', GRN = '#6f9c78', CREAM = '#fffaf0', FILLC = '#ffdc70', FILLD = '#d39a35', NC = [RED, '#4d7a58', '#9a5a3c'];
const TINT = [['#fdf0c6', '#fadcae', '#f5c4ae'], ['#e6f0e1', '#cbe0c9', '#a9cdab'], ['#efd3c8', '#fff2c2', '#efd3c8']];
const mix3 = (a, b, d, k) => k < 0 ? mix(b, a, -k) : mix(b, d, k);
const flame = (c, x, y, s, o = {}) => at(c, x, y, s, o.lean || 0, () => {
  const t = o.t || 0, w = Math.sin(t * 11 + (o.seed || 0)) * .05; c.scale(1 - w, 1 + w); if (o.flip) c.scale(-1, 1);
  path(c, 'M0 0C-32 0 -38 -28 -26 -48C-22 -38 -16 -36 -12 -40C-16 -62 -4 -76 6 -90C6 -72 18 -62 23 -50C27 -54 27 -60 26 -66C44 -42 38 0 0 0Z', '#e8743b', INK, o.lw || 5);
  path(c, 'M1 -5C-19 -5 -21 -24 -11 -35C-8 -28 -4 -30 -1 -43C5 -32 19 -30 18 -17C17 -9 10 -5 1 -5Z', '#ffd260', null, 0); if (o.flip) c.scale(-1, 1);
  if (o.face) alpha(c, o.face, () => { const e = o.mood || 'smile', lk = o.look || [0, 0];
    if (e === 'happy') path(c, 'M-14 -20Q-9 -28 -4 -20M4 -20Q9 -28 14 -20', null, INK, 4); else if (e === 'huff') { path(c, 'M-15 -26L-5 -22M5 -22L15 -26', null, INK, 4.4); circ(c, -9 + lk[0] * 2, -17, 3, INK, null); circ(c, 9 + lk[0] * 2, -17, 3, INK, null); } else for (const k of [-1, 1]) circ(c, k * 9 + lk[0] * 3, -20, 4, INK, null);
    path(c, e === 'happy' ? 'M-6 -13Q0 -5 6 -13Z' : e === 'huff' ? 'M-5 -7Q0 -12 5 -7' : 'M-5 -12Q0 -7 5 -12', e === 'happy' ? '#8f3f30' : null, INK, 3.6); });
});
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
    if (o.fill) belly(c, o.fill, o.fk ?? 1, lw); else for (const [x, y] of [[-11, -52], [11, -52], [0, -36]]) at(c, x, y, 1, 0, () => path(c, 'M-8 -4C-6 6 6 6 8 -4', null, sc, 3.8 * lw));
    if (hot) { line(c, [[-22, -66], [-13, -60], [-16, -52]], '#c9694b', 3); line(c, [[20, -40], [12, -30]], '#c9694b', 3); }
    if (o.bite) { c.save(); c.clip(new Path2D(FBODY)); if (o.gut) path(c, NOTCH, null, '#cdb27c', o.gut + 5); path(c, NOTCH, null, hot ? '#79604f' : d < -.4 ? '#fffdf4' : '#fbe6b2', o.gut || 17); if (o.fill && !hot) for (const [x, y] of [[10, -56], [5, -46], [9, -36]]) circ(c, x, y, 5, o.fill === 'cream' ? FILLC : A.BEAN, null); c.restore(); }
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
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
function dial(c, x, y, r, m) {
  const a = m / 6 * TAU; rect(c, x - r * .16, y - r * 1.3, r * .32, r * .34, 4, C.woodD, INK, Math.max(3, r * .08)); circ(c, x, y, r, CREAM, INK, Math.max(3.5, r * .11));
  if (m > .01) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .84, -Math.PI / 2, a - Math.PI / 2); c.closePath(); c.fillStyle = '#a3c4a5'; c.fill(); }
  for (let i = 0; i < 6; i++) { const b = i / 6 * TAU; line(c, [[x + Math.sin(b) * r * .7, y - Math.cos(b) * r * .7], [x + Math.sin(b) * r * .85, y - Math.cos(b) * r * .85]], INK, Math.max(2.5, r * .07)); }
  line(c, [[x, y], [x + Math.sin(a) * r * .62, y - Math.cos(a) * r * .62]], RED, Math.max(3.5, r * .11)); circ(c, x, y, r * .1, INK, null);
}
function grill(c, x, y, s, L, t) {
  const lv = L < 0 ? 0 : L / 2;
  at(c, x, y, s, 0, () => {
    alpha(c, .16, () => circ(c, 0, 3, [118, 9], INK, null)); glow(c, 0, -40, 80 + lv * 110, '#ff9d4a', .35 + lv * .5);
    for (const q of [-1, 1]) { line(c, [[q * 92, -84], [q * 100, 0]], INK, 15); line(c, [[q * 92, -84], [q * 100, 0]], '#7b6d60', 6.5); }
    rect(c, -80, -10, 160, 12, 5, '#6d5a4b', INK, 5); if (L >= 0) fires(c, 0, -9, .84, L, t);
    rect(c, 100, -92, 54, 13, 6, C.woodD, INK, 5); rect(c, -108, -97, 216, 21, 7, '#5d5046', INK, 5.5); if (lv > .3) alpha(c, (lv - .3) * 1.1, () => line(c, [[-92, -82], [92, -82]], '#ff9d4a', 4));
  });
}
// 불: 약한 불은 작은 불꽃 하나, 중간 불은 둘, 센 불은 큰 불꽃 셋. 바닥 가운데가 (x, y)
function fires(c, x, y, s, L, t = 0, th = 1) {
  at(c, x, y, s, 0, () => { const P = [[[0, .56]], [[-21, .7], [21, .74]], [[-54, .84], [54, .84], [0, 1.02]]][L]; P.forEach(([X, m], i) => flame(c, X, 0, m, { t, seed: i * 2, lw: 5 * th / m })); });
}
// 위에서 본 짜 놓은 크림: 둥근 물결 테두리
const ROSE = 'M' + Array.from({ length: 9 }, (_, i) => { const p = (a, q) => `${(Math.sin(a / 9 * TAU) * q).toFixed(1)} ${(-11 - Math.cos(a / 9 * TAU) * q * .92).toFixed(1)}`; return (i ? '' : p(0, 18)) + `Q${p(i + .5, 27)} ${p(i + 1, 18)}`; }).join('') + 'Z';
// 속재료 한 덩이. 바닥 가운데가 (x, y): 팥알 셋, 노란 크림
const dollop = (c, kind, x, y, s = 1, lw = 1) => at(c, x, y, s, 0, () => {
  if (kind === 'cream') { path(c, ROSE, FILLC, INK, 4 * lw); path(c, 'M-12 -10C-14 -25 12 -27 11 -11C10 0 -6 0 -5 -10C-4 -16 4 -16 4 -11', null, FILLD, 3.4); }
  else for (const [X, Y, R] of [[-13, -4, -.5], [13, -4, .5], [0, -16, -.12]]) at(c, X, Y, 1, R, () => { circ(c, 0, 0, [14, 10], A.BEAN, INK, 4 * lw); line(c, [[-5, -3], [4, -3]], '#f0d9c4', 3); });
});
// 붕어빵 배의 창: 속에 무엇이 들었는지 늘 같은 자리, 같은 꼴로 보인다. k 는 들어찬 정도
function belly(c, kind, k, lw = 1) {
  circ(c, 0, -42, [24, 22], '#fdf1d2', INK, 4 * lw); if (k <= 0) return; const r = kind === 'cream' ? FILLC : A.BEAN;
  circ(c, 0, -42, [17.5 * k, 15.5 * k], r, null); if (k < .7) return;
  if (kind === 'cream') path(c, 'M-9 -40C-7 -51 9 -51 9 -41C9 -33 -2 -33 -1 -40', null, FILLD, 3.6); else for (const [x, y] of [[-7, -47], [6, -46], [-1, -36]]) circ(c, x, y, 3.8, '#e0b9a6', null);
}
const tone9 = (f, h) => (f + h - 2) * .11;                        // 익은 정도는 조금씩만 다르다
const bread = (c, i, o) => { const [m, f, h] = RUNS[i]; fishy(c, { fill: KIND[m], done: tone9(f, h), shadow: 0, seed: i, ...o }); };
const icon = (c, j, v, x, y, s, t = 0, th = 1) => j === 0 ? fires(c, x, y + (th > 1 ? 36 : 32) * s, (th > 1 ? .8 : .56) * s, v, t, th) : j === 1 ? dial(c, x, y + 5 * s, 32 * s, MIN[v]) : dollop(c, KIND[v], x, y + 24 * s, 1.75 * s, th * .8);
const GHOST = 'M0 -13C-7 -9 -17 -5 -34 -1C-22 -14 -12 -18 -14 -22C-30 -38 -34 -60 -31 -84C-28 -109 -14 -121 0 -122C14 -121 28 -109 31 -84C34 -60 30 -38 14 -22C12 -18 22 -14 34 -1C17 -5 7 -9 0 -13Z';
const dash = (c, f, d = [10, 9]) => { c.save(); c.setLineDash(d); f(); c.restore(); };
const ghost = (c, x, y, s, a = 1, q = 0) => alpha(c, a, () => at(c, x, y, s, 0, () => { dash(c, () => path(c, GHOST, '#fffdf4', '#a48f78', 4.5)); if (q > 0) at(c, 0, -66, q, 0, () => text(c, '?', 0, 0, { s: 70, w: 900, c: C.goldL, line: INK, lw: 12 })); }));
const first = (c, s = 1) => lab(c, 270, 78, '처음에는', { s, fs: 34, c: '#8b6a4c', tc: '#fff6e2' });   // 빈칸을 채우기 전 이야기라는 표시. 팥을 넣는 장면부터 없어진다
const CY = 700, BOSSY = 926;
const check = (c, x, y, k) => { if (k > 0) at(c, x, y, k, 0, () => { circ(c, 0, 0, 25, GRN, INK, 5); path(c, 'M-11 0L-3 9L12 -9', null, '#fffdf0', 7); }); };

// ---------- 고를 것 표: 가로 3칸(1번, 2번, 3번), 세로 3줄(불, 시간, 속재료) ----------
const MX = [197, 327, 457], MT = 104, MH = 56, MR = 148, my = j => MT + MH + MR * j + MR / 2;
function tile(c, j, v, k, t, ring = 0) {
  if (k <= 0) return; at(c, MX[v], my(j), k, 0, () => { if (ring > 0) rect(c, -65, -72, 130, 144, 18, alphaGold(ring), null); rect(c, -56, -63, 112, 126, 13, TINT[j][v], INK, 4.5); icon(c, j, v, 0, -20, 1.02, t); text(c, WORD[j][v], 0, 41, { s: 31, w: 900 }); });
}
const alphaGold = k => `rgba(224,164,46,${clamp(k)})`;
// o: k[줄][칸] 채워진 정도, hl[줄] 환한 정도, dim[줄] 흐린 정도, hole 빈칸 표시, ring[줄][칸]
function menu(c, t, o) {
  rect(c, 16, MT, 508, MH + MR * 3, 18, CREAM, INK, 6); text(c, '고를 것', 74, MT + 30, { s: 30, w: 900 }); MX.forEach((x, v) => text(c, v + 1 + '번', x, MT + 30, { s: 32, w: 900 }));
  [0, 1, 2].forEach(j => { const h = o.hl?.[j] || 0; if (h > 0) alpha(c, h, () => rect(c, 20, MT + MH + MR * j + 3, 500, MR - 6, j === 2 ? [0, 0, 14, 14] : 0, '#ffeeb5', null)); });
  for (const j of [0, 1, 2]) line(c, [[18, MT + MH + MR * j], [522, MT + MH + MR * j]], INK, 5); for (const x of [132, 262, 392]) line(c, [[x, MT + 3], [x, MT + MH + MR * 3 - 3]], INK, 5);
  [0, 1, 2].forEach(j => { text(c, NAME[j], 74, my(j) + 2, { s: j === 2 ? 34 : 38, w: 900, c: NC[j] });
    [0, 1, 2].forEach(v => tile(c, j, v, o.k?.[j]?.[v] ?? 1, t, o.ring?.[j]?.[v] || 0));
    if (o.dim?.[j] > 0) alpha(c, o.dim[j], () => { rect(c, 20, MT + MH + MR * j + 3, 500, MR - 6, 0, CREAM, null); }); });
  if (o.hole > 0) alpha(c, clamp(o.hole), () => at(c, MX[2], my(2), 1, 0, () => { rect(c, -56, -63, 112, 126, 13, mix('#fffdf4', '#ffd98a', o.glow || 0), null); dash(c, () => rect(c, -56, -63, 112, 126, 13, null, RED, 5)); if (o.word > 0) at(c, 0, 0, o.word, 0, () => text(c, '빈칸', 0, 2, { s: 36, w: 900, c: RED })); }));
}
const below = (c, t, o) => { who(c, 'boss', { x: 270, y: BOSSY, s: 1.4, t, handL: [-46, -64], handR: [46, -64], ...o }); A.counter(c, 776); };

// ---------- 구울 차례 표: 붕어빵 9개, 지금 굽는 줄만 밝다 ----------
const RT = 104, RH = 40, RR = 36, RX = [128, 222, 326, 448], ry = i => RT + RH + RR * i + RR / 2;
// o: lit(i) 밝은 정도, got(i) 점수 막대, miss 속재료 3번이 빈 표, q 물음표, no 못 구움, zap(i, j) 칸의 두근
function runs(c, t, o) {
  rect(c, 16, RT, 508, RH + RR * 9 + 4, 16, CREAM, INK, 6); [...NAME, '맛 점수'].forEach((s, j) => text(c, s, RX[j], RT + 22, { s: 28, w: 900, c: NC[j] || INK }));
  text(c, '차례', 45, RT + 22, { s: 24, w: 900 });
  RUNS.forEach((r, i) => { const y = ry(i), L = o.lit(i), gone = o.miss && r[0] === 2;
    if (L > 0) alpha(c, L, () => rect(c, 20, y - RR / 2 + 1, 500, RR, i === 8 ? [0, 0, 12, 12] : 0, '#ffe08e', null)); text(c, String(i + 1), 45, y + 2, { s: 27, w: 900 });
    [r[1], r[2], r[0]].forEach((v, j) => { const z = o.zap?.(i, j) || 1; if (j === 2 && gone) { dash(c, () => rect(c, RX[2] - 34, y - 14, 68, 28, 7, '#fffdf4', RED, 3.6), [7, 6]); if (o.q > 0) at(c, RX[2], y + 1, o.q, 0, () => text(c, '?', 0, 0, { s: 28, w: 900, c: RED })); } else at(c, RX[j], y, z, 0, () => icon(c, j, v, 0, j === 0 ? -1 : j === 1 ? 0 : -1, j === 1 ? .39 : .43, 0, 1.7)); });
    rect(c, RX[3] - 56, y - 9, 112, 18, 8, '#efe4c8', '#b9a27f', 3); const g = o.got?.(i) || 0; if (g > 0) rect(c, RX[3] - 56, y - 9, Math.max(16, 112 * PTS[i] / 10 * g), 18, 8, C.gold, INK, 3);
    if (gone && o.no > 0) at(c, RX[3], y, o.no, 0, () => { rect(c, -58, -15, 116, 30, 8, RED, null); text(c, '못 구움', 0, 1, { s: 27, w: 900, c: '#fff6e2' }); });
    if (L < 1) alpha(c, .5 * (1 - L), () => rect(c, 20, y - RR / 2 + 2, 500, RR - 2, 0, CREAM, null)); });
  line(c, [[18, RT + RH], [522, RT + RH]], INK, 4.5); for (const x of [72, 176, 268, 384]) line(c, [[x, RT + 3], [x, RT + RH + RR * 9]], '#cdb994', 3);
}
// 표 아래의 굽는 자리. L 불, h 시간(0~1 로 자람)
const GX = 334, PY = CY + 6 - 97 * .95;
function bakery(c, t, o) {
  who(c, 'boss', { x: 98, y: CY + 62, s: 1.24, t, look: [.8, .1], handL: [-44, -60], handR: [54, -76], ...o.boss }); A.counter(c, CY); grill(c, GX, CY + 6, .95, o.f, t); o.food?.();
  dial(c, 484, 566, 38, o.m); if (o.h >= 0) lab(c, 484, 642, WORD[1][o.h], { s: o.hs ?? 1, fs: 32 }); if (o.f >= 0) lab(c, GX, CY + 58, WORD[0][o.f], { s: o.fs ?? 1, fs: 32, c: o.f === 2 ? RED : CREAM, tc: o.f === 2 ? '#fff6e2' : INK });
}

// ---------- 네모 칸: 가로는 굽는 시간, 세로는 불의 세기 ----------
const GT = 72, G0 = 48, G1 = 56, GR = 182, gy = f => GT + G0 + G1 + GR * f;
const verdict = (c, i, s, k, col) => { if (k > 0) at(c, MX[RUNS[i][2]], gy(RUNS[i][1]) + 28, k, 0, () => { rect(c, -57, -20, 114, 40, 9, col, INK, 4); text(c, s, 0, 1, { s: 30, w: 900, c: '#fff6e2' }); }); };   // 칸 위쪽의 이름표: 못 구움과 구움이 같은 자리, 같은 크기
// o: fish(i) 0~1, gh(i) 빈 자리, lit[f][h], no(i) 못 구움, row(f), col(h), veil(f, h), face(i)
function grid(c, t, o) {
  const B = GT + G0 + G1 + GR * 3; rect(c, 16, GT, 508, B - GT, 18, CREAM, INK, 6);
  for (const v of [0, 1, 2]) { const p = o.col?.(v) || 0, q = o.row?.(v) || 0; if (p > 0) alpha(c, p, () => rect(c, MX[v] - 62, GT + G0 + 3, 124, G1 - 6, 8, '#ffd98a', null)); if (q > 0) alpha(c, q, () => rect(c, 23, gy(v) + 5, 106, GR - 10, 8, '#ffd98a', null)); }
  text(c, '불의', 74, GT + 35, { s: 30, w: 900, c: NC[0] }); text(c, '세기', 74, GT + 70, { s: 30, w: 900, c: NC[0] }); text(c, '굽는 시간', 327, GT + 26, { s: 32, w: 900, c: NC[1] });
  MX.forEach((x, v) => { dial(c, x - 34, GT + G0 + 31, 17, MIN[v]); text(c, WORD[1][v], x + 20, GT + G0 + 30, { s: 32, w: 900 }); fires(c, 74, gy(v) + 98, v === 2 ? .56 : .66, v, t); text(c, WORD[0][v], 74, gy(v) + 132, { s: 31, w: 900 }); });
  RUNS.forEach((r, i) => { const x = MX[r[2]], y = gy(r[1]), l = o.lit?.(i) || 0; if (l > 0) alpha(c, l, () => rect(c, x - 65, y, 130, GR, 0, '#ffe08e', null)); });
  line(c, [[132, GT + G0], [522, GT + G0]], '#cdb994', 3.5); for (const f of [0, 1, 2]) line(c, [[18, gy(f)], [522, gy(f)]], INK, 5); line(c, [[132, GT + 3], [132, B - 3]], INK, 5); for (const x of [262, 392]) line(c, [[x, GT + G0], [x, B - 3]], INK, 5);
  RUNS.forEach((r, i) => { const x = MX[r[2]], y = gy(r[1]) + 171, k = o.fish(i), g = o.gh?.(i) || 0; if (g > 0) ghost(c, x, y, .97, g); if (k > 0) bread(c, i, { x, y: y - (o.hop?.(i) || 0), s: .97 * k, t, face: o.face?.(i) || 'smile', arms: o.arms?.(i) || 0 });
    const n = o.no?.(i) || 0; if (n > 0) verdict(c, i, '못 구움', n, RED);
    const v = o.veil?.(i) || 0; if (v > 0) alpha(c, v, () => rect(c, x - 62, gy(r[1]) + 3, 124, GR - 6, 0, CREAM, null)); });
  RUNS.forEach((r, i) => { const l = o.lit?.(i) || 0; if (l > 0) alpha(c, l, () => rect(c, MX[r[2]] - 66, gy(r[1]) - 1, 132, GR + 2, 6, null, C.goldD, 9)); });
}
const title = c => { text(c, '똑같은 팥을', 270, 86, { s: 46, w: 900, c: CREAM, line: INK, lw: 14 }); text(c, '왜 두 번 적었을까요?', 270, 148, { s: 54, w: 900, c: C.goldL, line: INK, lw: 16 }); };
const shots = [], add = s => shots.push(s), T1 = [1, 1, 1], ALL = [T1, T1, T1], O0 = [0, 0, 0];

// 무엇을 하려는 이야기인지
add({ id: 'goal', lines: ['l1'], pre: .45, post: 1.1, sfx: s => [['pop', s.m('l1', 0), .7]], draw(c, u) {
  const t = u.t, a = u.m('l1', 0), p = pop(t, a - .1); A.wall(c); who(c, 'boss', { x: 270, y: 822, s: 1.72, t, mood: t < a ? 'think' : 'happy', look: t < a ? [.2, -.6] : [0, -.8], handL: [-58, -70], handR: [58, -70] }); A.counter(c, 662);
  if (p > 0) { for (const [d, r] of [[36, 6], [17, 9]]) circ(c, 270 + d * .5, 402 + d, r * Math.min(1, p), CREAM, INK, 4.5); at(c, 270, 304, p, 0, () => { circ(c, 0, 0, [128, 98], CREAM, INK, 6); fishy(c, { x: 0, y: 80, s: 1.28, t, face: 'happy', shadow: 0, arms: .5 }); stars(c, 0, -20, t, a + .15, 78, 46); }); }
  title(c); } });

// 표의 한 줄대로 불, 시간, 속재료를 맞추어 굽고, 먹어 보고, 점수를 매긴다. 첫 줄(팥)은 말에 맞추어, 2~4번 줄은 점수만 차례로, 5번 줄(슈크림)은 한 번 더 처음부터 끝까지
const GO = .3, MARCH = 1.15, QK = 3.45, Q5 = { F: .15, H: .5, B: .85, K0: 1.55, K1: 2.05, E: 2.2 };
add({ id: 'bake', lines: ['l2'], tr: 'push', pre: .6, post: GO + MARCH + QK, sfx: s => { const m = i => s.m('l2', i), e = s.b('l2') + GO, w = e + MARCH; return [['fizz', m(0), .5], ['tick', m(1), .6], ['pop', m(2) + .5, .6], ['sizzle', m(3), .4, Math.max(.5, m(4) - m(3))], ['ding', m(4) + .2, .5], ['pen', m(5) + .3, .5], ...[0, 1, 2].map(i => ['tick', e + .15 + i * .33, .35]), ['fizz', w + Q5.F, .4], ['pop', w + Q5.B + .5, .5], ['sizzle', w + Q5.K0, .35, .5], ['ding', w + Q5.K1, .4], ['pen', w + Q5.E + .35, .5]]; }, draw(c, u) {
  const t = u.t, m = i => u.m('l2', i), e = u.b('l2') + GO, w = e + MARCH, n = t < w ? 0 : 1, r = n ? 4 : 0, [, f, h] = RUNS[r], now = n ? t - w : t, off = n ? 0 : seg(t, e, e + .25);
  const { F, H, B, K0, K1, E } = n ? Q5 : { F: m(0), H: m(1), B: m(2), K0: m(3), K1: m(4) + .2, E: m(5) - .15 }, eat = seg(now, E, E + .28), bit = now > E + .3, fk = seg(now, B + .5, B + .68);
  const step = i => seg(t, e + .1 + (i - 1) * .33, e + .2 + (i - 1) * .33), got = i => i === r ? seg(now, E + .35, E + .75) : i > 4 ? 0 : n ? 1 : i > 3 ? 0 : seg(t, e + .13 + (i - 1) * .33, e + .43 + (i - 1) * .33); A.wall(c);
  runs(c, t, { lit: i => n ? (i === 4 ? 1 : 0) : i === 0 ? 1 - step(1) : i < 4 ? step(i) * (1 - (i < 3 ? step(i + 1) : 0)) : 0, got, zap: (i, j) => i === r ? bump(now, [F, H, B][j], .35, .5) : 1 });
  bakery(c, t, { f: now >= F && off < .5 ? f : -1, fs: pop(now, F) * (1 - off), m: MIN[h] * seg(now, H, H + .4) * (1 - off), h: now >= H && off < 1 ? h : -1, hs: pop(now, H) * (1 - off), boss: { mood: bit && off < 1 ? 'yum' : 'smile', look: off > 0 ? [.6, -.9] : now > E ? [.8, .4] : now < F ? [.6, -.8] : [.9, .1] }, food: () => {
    bread(c, r, { x: lerp(GX, 178, eat), y: lerp(PY, CY - 14, eat) - Math.sin(eat * Math.PI) * 26, s: n ? back(clamp(now / .25)) : 1, op: 1 - off, t, fk, done: lerp(-1, tone9(f, h), seg(now, K0, K1)), face: bit ? 'happy' : 'smile', bite: bit ? 1 : 0, rot: .06 * eat });
    // 속재료는 틀 오른쪽 빈자리에 나타나 배로 들어간다 (표의 다른 줄과 붕어빵 얼굴 위를 지나지 않게)
    const v = ease(clamp((now - B - .2) / .4)); if (now > B && v < 1) dollop(c, KIND[RUNS[r][0]], lerp(412, GX, v), lerp(540, PY - 30, v), 1.05 * back(clamp((now - B) / .2)) * lerp(1, .8, v)); } }); } });

// 고를 것 표의 속재료 줄: 팥, 슈크림, 또 팥
const wink = (t, a, n = 3, w = .5) => t < a || t > a + n * w ? 0 : Math.sin((t - a) / w * Math.PI) ** 2;
function twice(c, t, o) { A.wall(c); below(c, t, { mood: o.q > 0 ? 'think' : 'calm', look: [lerp(-.6, .7, o.p), -.9], ...(o.q > 0 ? { handR: [24, -108] } : {}) }); menu(c, t, { k: [T1, T1, o.k], hl: [0, 0, o.hl], dim: [.62 * o.hl, .62 * o.hl, 0], ring: [O0, O0, [o.r, 0, o.r]] }); if (o.q > 0) { A.mark(c, 416, 668, 1.35 * o.q, .1, '?'); A.mark(c, 128, 668, 1.35 * o.q, -.1, '?'); } }
add({ id: 'twice', lines: ['l3', 'l4'], tr: 'push', pre: .5, gap: .7, post: 1.5, sfx: s => [['pop', s.m('l3', 1), .6], ['pop', s.m('l3', 2), .6], ['pop', s.m('l3', 3), .7], ['boing', s.m('l4', 1), .5]], draw(c, u) {
  const t = u.t, m = [1, 2, 3].map(i => u.m('l3', i)), a = u.m('l4', 0), b = u.m('l4', 1);
  twice(c, t, { k: m.map(x => pop(t, x - .05)), hl: seg(t, u.m('l3', 0), u.m('l3', 0) + .3), p: t < m[1] ? 0 : t < m[2] ? .5 : 1, r: t < a ? 0 : Math.max(wink(t, a, 2, .7), t > b ? .5 + .5 * Math.cos((t - b) * 2.4) ** 2 : 0), q: pop(t, b) }); } });

// 처음 상태로 되돌린 표: 불 셋, 시간 셋, 속재료는 둘뿐이라 셋째 칸이 빈다
add({ id: 'slots', lines: ['l5', 'l6'], tr: 'back', pre: .6, gap: .7, post: 1.4, sfx: s => { const m = (l, i) => s.m(l, i); return [['pop', m('l5', 0), .5], ['pop', m('l5', 1), .5], ['tick', m('l5', 2), .5], ['pop', m('l6', 0), .6], ['pop', m('l6', 1), .6], ['boing', m('l6', 2), .5]]; }, draw(c, u) {
  const t = u.t, f = u.m('l5', 0), h = u.m('l5', 1), s = u.m('l5', 2), a = u.m('l6', 0), b = u.m('l6', 1), z = u.m('l6', 2), row = x => [0, 1, 2].map(i => pop(t, x + i * .28)), w = (x, y) => seg(t, x - .1, x + .15) * (1 - seg(t, y - .1, y + .15)); A.wall(c);
  below(c, t, { mood: t > z ? 'worry' : t > a ? 'think' : 'smile', look: [t > z ? .7 : t > b ? .1 : t > a ? -.6 : 0, -.9] });
  menu(c, t, { k: [row(f), row(h), [pop(t, a), pop(t, b), 0]], hl: [w(f, h), w(h, s), seg(t, s - .1, s + .15)], dim: [0, 1].map(() => .55 * seg(t, a - .3, a)), hole: t > z - .02 ? 1 : 0, word: pop(t, z), glow: wink(t, z + .3, 2, .7) });
  if (t < z) [0, 1, 2].forEach(i => { const k = pop(t, s + i * .28); if (k > 0 && !(i === 0 && t > a) && !(i === 1 && t > b)) at(c, MX[i], my(2), k, 0, () => dash(c, () => rect(c, -56, -63, 112, 126, 13, '#fffdf4', '#a48f78', 4.5))); }); first(c, pop(t, .35)); } });

// 속재료 3번 줄: 불과 시간은 맞추었는데 속에 무엇을 넣을지 몰라 굽지 못한다
add({ id: 'stuck', lines: ['l7'], tr: 'push', pre: .6, post: 1.5, sfx: s => [['fizz', .5, .4], ['boing', s.m('l7', 1), .5], ['thud', s.m('l7', 2), .6]], draw(c, u) {
  const t = u.t, a = u.m('l7', 0), b = u.m('l7', 1), z = u.m('l7', 2); A.wall(c);
  runs(c, t, { miss: 1, lit: i => RUNS[i][0] === 2 ? (i === 6 ? 1 : seg(t, a - .1, a + .2)) : 0, q: pop(t, a), no: pop(t, z), zap: (i, j) => i === 6 && j < 2 ? bump(t, .5 + j * .4, .35, .5) : 1 });
  bakery(c, t, { f: t > .5 ? 0 : -1, fs: pop(t, .5), m: MIN[2] * seg(t, .9, 1.4), h: t > .9 ? 2 : -1, hs: pop(t, .9), boss: { mood: t > z ? 'worry' : t > a ? 'think' : 'smile', look: t > a && t < b ? [.8, -.7] : [.9, .1], ...(t > b ? { handR: [24, -108] } : {}) }, food: () => ghost(c, GX, PY - 1, 1, 1, pop(t, b)) }); first(c); } });

// 불과 시간으로 나눈 칸: 약한 불-오래는 없고 센 불-오래는 있다
const LATE = RUN(0, 2), LATES = RUN(2, 2), gone = i => RUNS[i][0] === 2;
add({ id: 'map', lines: ['l8', 'l9'], tr: 'push', pre: 1.5, gap: .7, post: 1.9, sfx: s => { return [['slide', .45, .35], ['thud', s.m('l8', 0) + .05, .6], ['pop', s.m('l8', 2), .6], ['pop', s.m('l9', 2), .7], ['sad', s.m('l9', 3), .5]]; }, draw(c, u) {
  const t = u.t, x = u.m('l8', 0), a = u.m('l8', 1), b = u.m('l8', 2), d = u.m('l9', 0), e = u.m('l9', 1), g = u.m('l9', 2), z = u.m('l9', 3), S = (p, q = .25) => seg(t, p - .05, p + q), A9 = u.a('l9'); A.paper(c);
  grid(c, t, { gh: i => gone(i) || t < .45 + i * .14 ? 1 : 0, fish: i => gone(i) ? 0 : pop(t, .45 + i * .14), no: i => gone(i) ? pop(t, x + .05 + (i - 6) * .22) : 0, row: f => f === 0 ? S(a) * (1 - S(A9)) + S(z) : f === 2 ? S(d) : 0, col: h => h === 2 ? S(b) * (1 - S(A9)) + S(e) : 0, lit: i => i === LATE ? S(b) : i === LATES ? S(g) : 0,
    face: i => i === LATES && t > g ? 'happy' : 'smile', veil: i => i === LATE ? 0 : .55 * S(b) * (i === LATES ? 1 - S(d) : 1) });
  verdict(c, LATES, '구움', pop(t, g), GRN);
  lab(c, 270, 757, '공평하지 않음', { s: pop(t, z), fs: 36, c: RED, tc: '#fff6e2' }); } });

// 남는 칸에 팥을 한 번 더
function put(c, t, a, d = .7) { const k = seg(t, a, a + d); if (k > 0 && k < 1) at(c, lerp(MX[0], MX[2], k), my(2) - Math.sin(k * Math.PI) * 70, 1, 0, () => { rect(c, -56, -63, 112, 126, 13, TINT[2][0], INK, 4.5); icon(c, 2, 0, 0, -20, 1.02, t); text(c, WORD[2][0], 0, 41, { s: 31, w: 900 }); }); return k; }
add({ id: 'put', lines: ['l10'], tr: 'push', pre: .5, post: 1.4, sfx: s => [['tick', s.m('l10', 0), .5], ['whoosh', s.m('l10', 1), .4], ['stamp', s.m('l10', 1) + .68, .7]], draw(c, u) {
  const t = u.t, h = u.m('l10', 0), a = u.m('l10', 1), D = a + .7; A.wall(c); below(c, t, { mood: t > D ? 'happy' : 'smile', look: [t < a ? .7 : lerp(-.7, .7, clamp((t - a) / .7)), -.9] });
  menu(c, t, { k: [T1, T1, [1, 1, t >= D ? bump(t, D, .08, .3) : 0]], dim: [.55, .55, 0], hl: [0, 0, 1], hole: t < D ? 1 : 0, word: 1, glow: wink(t, h, 2, .5), ring: [O0, O0, [t > D ? .9 : 0, 0, t > D ? .9 : 0]] }); put(c, t, a); if (t > D) [[412, 462], [462, 448], [508, 466]].forEach(([x, y], i) => star(c, x, y, (t - D - i * .12) / .7, 1.1)); } });

// 비어 있던 세 자리에 팥 붕어빵이 들어가 9칸이 모두 찬다
add({ id: 'full', lines: ['l11'], tr: 'push', pre: .5, post: 1.8, sfx: s => { const F = s.m('l11', 0), G = s.b('l11'); return [...[0, 1, 2].map(i => ['pop', lerp(F, s.m('l11', 1) + .3, i / 2) + .15, .7]), ['tada', s.m('l11', 1) + .8, .6]]; }, draw(c, u) {
  const t = u.t, F = u.m('l11', 0), M = u.m('l11', 1), W = i => lerp(F, M + .3, (i - 6) / 2), Z = M + .8, j = i => Math.abs(Math.sin(clamp((t - Z) / .7) * TAU)) * 10; A.paper(c);
  grid(c, t, { gh: i => gone(i) && t < W(i) + .2 ? 1 : 0, fish: i => gone(i) ? pop(t, W(i), .35) : 1, no: i => gone(i) ? 1 - seg(t, W(i) - .2, W(i)) : 0, lit: i => gone(i) ? seg(t, W(i) - .05, W(i) + .2) * (1 - seg(t, Z, Z + .3)) : 0, face: i => t > Z || gone(i) ? 'happy' : 'smile', arms: () => .6 * seg(t, Z, Z + .3), hop: j });
  lab(c, 270, 757, '붕어빵 9개 모두 구움', { s: pop(t, Z), fs: 34, c: GRN, tc: '#fffdf0' }); } });

// 합계는 많이 구운 팥이 유리하다. 그래서 한 개의 평균으로 견준다 (합계 막대와 평균 막대는 따로 보인다)
add({ id: 'score', lines: ['l12', 'l13'], tr: 'push', pre: .6, gap: .8, post: 2.4, sfx: s => [['pop', s.m('l12', 0), .6], ['pen', s.m('l12', 1) - .1, .5], ['slide', s.m('l12', 1) + .2, .4], ['boing', s.m('l12', 2), .4], ['whoosh', s.m('l13', 0) - .3, .4], ['ding', s.m('l13', 0) + .5, .7], ['pop', s.m('l13', 0) + 1.5, .6]], draw(c, u) {
  const t = u.t, n = u.m('l12', 0), a = u.m('l12', 1), w = u.m('l12', 2), v = u.m('l13', 0), av = t >= v - .1, off = 1 - seg(t, v - .4, v - .15), k = av ? seg(t, v + .5, v + 1.1) : seg(t, a, a + .8), op = av ? seg(t, v - .1, v + .1) : off; A.paper(c);
  alpha(c, op, () => lab(c, 270, 106, av ? '한 개의 평균 점수' : t < a ? '맛 점수' : '맛 점수 합계', { fs: 40, c: av ? GRN : t < a ? CREAM : C.goldL, tc: av ? '#fffdf0' : INK })); text(c, '보기', 490, 108, { s: 28, w: 900, c: '#8b7765' });
  [[BEANS, '팥', 'bean'], [CREAMS, '슈크림', 'cream']].forEach(([L, nm, kind], r) => { const y = 148 + r * 314, S = sum(L), N = L.length, M = S / N;
    rect(c, 16, y, 508, 300, 18, CREAM, INK, 6); dollop(c, kind, 56, y + 48, 1.15); text(c, nm, 92, y + 38, { s: 36, w: 900, a: 'left' }); 
    at(c, r ? 258 : 176, y + 38, bump(t, n + r * .5, .25, .5), 0, () => alpha(c, 1 - .7 * seg(t, v + 1.5, v + 1.8), () => text(c, N + '개', 0, 0, { s: 40, w: 900, c: RED })));
    L.forEach((i, q) => { const x = 62 + q * 83; bread(c, i, { x, y: y + 166, s: .76, t, lw: 1.15, face: 'smile' }); text(c, String(PTS[i]), x, y + 191, { s: 33, w: 900 }); if (q < N - 1 && !av) alpha(c, seg(t, a - .1, a + .1) * off, () => text(c, '+', x + 41.5, y + 190, { s: 30, w: 900, c: RED })); });
    alpha(c, op, () => { const F = av ? 200 * M / 8 : 330 * S / 48, x0 = av ? 210 : 34, by = y + 216;
      if (av) { at(c, 110, by + 32, pop(t, v), 0, () => text(c, S + ' ÷ ' + N, 0, 0, { s: 42, w: 900 })); }
      if (k > 0) { rect(c, x0, by, Math.max(12, F * k), 62, 10, av ? '#8fb894' : C.gold, INK, 5); alpha(c, seg(k, .8, 1), () => text(c, (av ? M : S) + '점', x0 + F + (av ? 50 : 62), by + 33, { s: 44, w: 900, c: av ? '#4d7a58' : INK })); } }); });
  if (t > w && !av) alpha(c, off, () => lab(c, 412, 185, '많아서 유리', { s: pop(t, w), fs: 32, c: RED, tc: '#fff6e2' }));
  lab(c, 402, 455, '공평하게 비교', { s: pop(t, v + 1.5), fs: 32, c: GRN, tc: '#fffdf0' }); } });   // 두 상자 사이에 걸쳐, 앞의 공평하지 않음이 풀렸다는 표시

// 하나씩 골라 맛있는 붕어빵을 굽는다. 고른 불과 시간은 글자로 정하지 않는다
add({ id: 'pick', lines: ['l14'], tr: 'push', pre: .5, post: 1.6, sfx: s => [...[0, 1, 2].map(i => ['pop', s.m('l14', 0) + i * .55, .6]), ['ding', s.m('l14', 1) + .1, .7], ['cheer', s.m('l14', 2) + .2, .3]], draw(c, u) {
  const t = u.t, a = u.m('l14', 0), g = u.m('l14', 1), z = u.m('l14', 2), k = seg(t, g - .1, g + .4), bit = t > z; A.wall(c);
  [96, 270, 444].forEach((x, j) => { const q = clamp((t - a - j * .55) / .3); rect(c, x - 78, 96, 156, 186, 18, mix(CREAM, '#ffeeb5', q), INK, 6); text(c, NAME[j], x, 126, { s: 36, w: 900, c: NC[j] }); icon(c, j, j === 2 ? 0 : 1, x, j === 2 ? 212 : 208, j === 2 ? 1.12 : 1.5, t); check(c, x + 58, 276, pop(t, a + j * .55)); });
  who(c, 'boss', { x: 196, y: 760, s: 1.9, t, mood: bit ? 'happy' : 'smile', look: t < g ? [clamp((t - a) / 1.1, 0, 1) * 1.4 - .7, -.9] : [.8, .2], handL: [-50, -70], handR: [62, -84] }); A.counter(c, 662);
  if (k > 0) { fishy(c, { x: 388, y: lerp(560, 676, back(k)), s: 1.75 * k, t, fill: 'bean', done: 0, face: 'happy', shadow: 0, arms: .6, bite: 0 }); if (t > z) [[372, 432], [452, 446], [492, 530], [496, 628]].forEach(([x, y], i) => star(c, x, y, (t - z - i * .12) / .7, 1.25)); } } });

// 이름 붙이기
add({ id: 'name', lines: ['l15'], tr: 'push', pre: .5, post: 2.7, sfx: s => [['tick', s.m('l15', 0), .5], ['pop', s.m('l15', 1), .5], ['whoosh', s.m('l15', 2), .4], ['stamp', s.m('l15', 2) + .68, .6], ['tada', s.m('l15', 3), .9]], draw(c, u) {
  const t = u.t, h = u.m('l15', 0), i0 = u.m('l15', 1), a = u.m('l15', 2), N = u.m('l15', 3), D = a + .7, dn = seg(t, D + .15, Math.max(D + .5, N - .05)), y0 = lerp(51, 187, dn), Z = .95, q = pop(t, N, .45), kk = clamp((t - N) / .35); A.paper(c);
  at(c, 270 - 270 * Z, y0, Z, 0, () => { menu(c, t, { k: [T1, T1, [1, 1, t >= D ? bump(t, D, .08, .3) : 0]], dim: [.6, .6, 0], hl: [0, 0, 1], hole: t < D ? 1 : 0, word: 1, glow: wink(t, h, 2, .5), ring: [O0, O0, [Math.max(wink(t, i0, 2, .5), t > D ? .9 : 0), 0, t > D ? .9 : 0]] }); put(c, t, a); });
  if (t > N) { const X = 270 + (MX[2] - 270) * Z, Y = y0 + my(2) * Z; at(c, lerp(X, 270, ease(kk)), lerp(Y, 134, ease(kk)), lerp(.2, 1, q), 0, () => text(c, '더미법', 0, 0, { s: 118, w: 900, c: C.goldL, line: INK, lw: 22 })); }
  alpha(c, seg(t, N + .6, N + .9), () => text(c, '남는 칸에 이미 있는 것을 한 번 더', 270, 238, { s: 34, w: 900 })); } });

(window.QS ??= {})['10'] = { name: '똑같은 팥을 왜 두 번 적었을까요?', lines, shots, words: '처음에는 공평하게 비교 똑같은 팥을 왜 두 번 적었을까요 약한 중간 센 불 짧게 오래 팥 슈크림 속재료 시간 맛 점수 고를 것 번 빈칸 못 구움 불의 세기 굽는 차례 구움 공평하지 않음 붕어빵 개 모두 구움 한 개의 평균 합계 보기 점 많아서 유리 더미법 남는 칸에 이미 있는 것을 한 더',
  music: [['intro_hook', 'goal', 'twice'], ['think', 'twice', 'stuck'], ['night', 'stuck', 'put', { gain: .5 }], ['warm', 'put', 'name'], ['outro', 'name', 'end']],
  poster: c => { A.wall(c); A.counter(c, 846); at(c, 0, 108, 1, 0, () => menu(c, 3, { k: ALL, hl: [0, 0, 1], dim: [.55, .55, 0], ring: [O0, O0, [1, 0, 1]] })); title(c); } };
})();
(window.QS_TIME??={})["10"]={"l1":{"d":4.491,"m":[2.021,4.491],"k":[2.061],"e":"024898109753265154152544445444441100000001355565564330055003676734955523221001332214412210"},"l2":{"d":5.74,"m":[1.84,4.458,5.74],"k":[0.013,0.388,0.874,1.88,3.447,4.498],"e":"0045419964524843482120015446279964310021455222001443645012002620542234443211000000047643101650026432135314212222010"},"l3":{"d":6.119,"m":[2.67,6.119],"k":[1.105,2.71,3.173,4.642],"e":"024777767777766410246794240037463014567667753210000000176000399955661022658330000000016866710477510272433201685454364124220"},"l4":{"d":3.298,"k":[0.015,1.032],"e":"071038012201733567664310000026972011332854469347264323101335645520"},"l5":{"d":6.504,"m":[4.219,6.504],"k":[1.422,2.756,4.259],"e":"06640148999766666522100000000168626732844861345430000001343395545315256303221100000001440037564363251772354412300462433112111101110"},"l6":{"d":4.49,"m":[3.344,4.49],"k":[1.435,1.866,3.384],"e":"014766478764211223004746355302810029985331134520245544213552100000005210494246435442421110"},"l7":{"d":5.45,"m":[3.431,5.45],"k":[0.365,2.107,4.831],"e":"0236576213777202566789754320000000002151993248973784556842331234763166300000000460125650585651200402323432210"},"l8":{"d":4.401,"m":[1.966,4.401],"k":[0.015,2.006,2.745],"e":"04730056778731489308775246656653200000002880038544566898667693013665053023222332355334200"},"l9":{"d":7.103,"m":[4.199,7.103],"k":[0.705,1.824,2.818,5.524],"e":"04497634554443210000000055993412567844558400135530163256449723236643432123432000000002232246539743101443464650066316863230210564102101134521210"},"l10":{"d":3.933,"k":[1.603,2.302],"e":"0235436426387446677666621000000036567995227950146043575222287336322334345413320"},"l11":{"d":4.313,"m":[2.117,4.313],"k":[0.446,2.157],"e":"026694750117753600452025681088457653000000049923438235433633401255422132327322242114210"},"l12":{"d":5.548,"m":[2.797,5.548],"k":[1.183,3.466,4.543],"e":"045700024689209856644410156787775335752213334566300000000385026754344414532415667444421100012916643435964530441"},"l13":{"d":3.881,"k":[2.437],"e":"025964612556533557652000000001589944564431016530015535545441023056633223102210"},"l14":{"d":4.888,"m":[2.529,4.888],"k":[0.833,2.569,4.128],"e":"03584013888887630169715579264231278633577631000000003665946554620631255643234484451055663413313431"},"l15":{"d":6.168,"m":[2.552,4.545,6.168],"k":[0.428,1.664,2.592,4.585],"e":"0668202645434676322635677776521000788887467633451244312322633453133578841123233013210000000012999510796464521100144431123210"}};
