/* 쉬운 편 12편 이야기: 손이 흔들려도 바구니에 넣을 수 있을까요? (시뮬레이션) */
(() => {
const A = window.Art, { C, INK, TAU, clamp, lerp, ease, out, inn, back, spring, seg, rnd, mix, at, alpha, paint, circ, rect, line, path, glow, text, who, cat, bung, tag, hop, cam } = A;
const lines = {
  l1: { w: 'n', t: '붕어빵 가게 사장님은|저녁마다 옆 가게/*할머니에게*|*붕어빵*을 드리고/싶습니다.', say: '붕어빵 가게 사장님은, 저녁마다 옆 가게 ^할머니에게 ^붕어빵을 드리고 싶습니다.' },
  l2: { w: 'n', t: '*가게를 비울 수/없어서*|붕어빵 봉지를/할머니 가게 앞|*바구니*에 넣으려고/던집니다.', say: '^가게를 비울 수 없어서, 붕어빵 봉지를 할머니 가게 앞 ^바구니에 넣으려고 ^던집니다.' },
  l3: { w: 'n', t: '그런데 봉지는 자꾸/*바구니 밖*에 떨어집니다.', say: '그런데 봉지는, ^자꾸 바구니 ^밖에 떨어집니다.' },
  l4: { w: 'n', t: '날마다 *같은 방법*으로/던지는데 *왜* 그럴까요?', say: '^날마다 같은 방법으로 던지는데, ^왜 그럴까요?' },
  l5: { w: 'n', t: '던질 때마다/사장님의 손이|*조금씩 흔들리기*/때문입니다.', say: '^던질 때마다, 사장님의 손이 ^조금씩 흔들리기 때문입니다.' },
  l6: { w: 'n', t: '사장님은 봉지를/*낮고 세게* 던졌습니다.', say: '사장님은 봉지를, ^낮고 ^세게 ^던졌습니다.' },
  l7: { w: 'n', t: '낮게 던지면 손이/*조금만* 흔들려도|날아가는 거리가/*크게 달라집니다.*', say: '^낮게 던지면, 손이 ^조금만 흔들려도 날아가는 ^거리가 ^크게 달라집니다.' },
  l8: { w: 'n', t: '*다른 방법*을/연습하고 싶지만|빗나갈 때마다/붕어빵을 *버리게* 됩니다.', say: '^다른 방법을 연습하고 싶지만, ^빗나갈 때마다 붕어빵을 ^버리게 됩니다.' },
  l9: { w: 'n', t: '그래서 사장님은/진짜 봉지를 던지는 대신|*컴퓨터 화면 속*에서/던져 보았습니다.', say: '그래서 사장님은, ^진짜 봉지를 던지는 대신 ^컴퓨터 화면 속에서 ^던져 보았습니다.' },
  l10: { w: 'n', t: '화면 속에서도/손이 진짜처럼|*조금씩 흔들리게*/했습니다.', say: '^화면 속에서도, 손이 ^진짜처럼 ^조금씩 흔들리게 했습니다.' },
  l11: { w: 'n', t: '낮게 던지니/*1000번* 가운데|*절반도* 들어가지/않았습니다.', say: '^낮게 던지니, ^천 번 가운데 ^절반도 들어가지 않았습니다.' },
  l12: { w: 'n', t: '다음에는 손은 *똑같이*/흔들리게 두고|*힘을 빼서* 더 *높이*/띄웠습니다.', say: '다음에는, 손은 ^똑같이 흔들리게 두고 ^힘을 빼서 더 ^높이 띄웠습니다.' },
  l13: { w: 'n', t: '*알맞게 높이* 띄우니/손이 흔들려도|봉지가 *거의 같은 자리*에/떨어졌습니다.', say: '^알맞게 높이 띄우니, 손이 ^흔들려도 봉지가 ^거의 같은 자리에 떨어졌습니다.' },
  l14: { w: 'n', t: '그래서 *1000번 모두*/바구니에 들어갔습니다.', say: '그래서 ^천 번 모두, 바구니에 ^들어갔습니다.' },
  l15: { w: 'n', t: '사장님은 *진짜 봉지*도/컴퓨터에서처럼|*높이 띄워* 던졌습니다.', say: '사장님은 ^진짜 봉지도, 컴퓨터에서처럼 ^높이 띄워 던졌습니다.' },
  l16: { w: 'n', t: '그러자 손은 여전히/흔들리는데도|봉지가 바구니에/*쏙 들어갔습니다.*', say: '그러자 손은 ^여전히 흔들리는데도, 봉지가 바구니에 ^쏙 들어갔습니다.' },
  l17: { w: 'n', t: '이렇게 실제로/해 보기 전에|*컴퓨터로 미리*/해 보는 것을|*시뮬레이션*이라고/부릅니다.', say: '이렇게 ^실제로 해 보기 전에 ^컴퓨터로 미리 해 보는 것을, ^시뮬레이션이라고 부릅니다.' },
};
// ---------- 이 편 내내 같은 약속: 바구니에 들어간 것은 초록, 밖에 떨어진 것은 붉은색. 화살표의 길이는 던지는 힘 ----------
const RED = '#c9553d', GRN = '#6f9c78', CREAM = '#fffaf0', OUT = '#df8a70', KRAFT = '#ecd7ab', SUN = '#ffd98a';
const mix3 = (a, b, d, k) => k < 0 ? mix(b, a, -k) : mix(b, d, k);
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
const star = (c, x, y, k, s = 1, col = '#fff6c9') => { if (k <= 0 || k >= 1) return; at(c, x, y, Math.sin(k * Math.PI) * s, k * 1.2, () => path(c, 'M0 -18L4.5 -4.5L18 0L4.5 4.5L0 18L-4.5 4.5L-18 0L-4.5 -4.5Z', col, INK, 3)); };
const stars = (c, x, y, t, a, w = 70, h = 90) => [[-1, -.7], [1, -1], [1.1, .1], [-1.15, .25]].forEach(([p, q], i) => star(c, x + p * w, y + q * h, (t - a - i * .12) / .7, 1.25));
const pop = (t, a, d = .3) => back(clamp((t - a) / d)), bump = (t, a, h = .22, d = .4) => 1 + h * A.pulse(t, a, d);
const lab = (c, x, y, s, o = {}) => { if ((o.s ?? 1) > 0) tag(c, x, y, s, { fs: 34, w: 34 + [...s].reduce((n, q) => n + (q === ' ' ? .28 : /[ -~]/.test(q) ? .58 : .93), 0) * (o.fs || 34), ...o }); };   // 글자 폭에 맞는 이름표
const desk = (c, y, h = 84) => { rect(c, -20, y, 580, h, 0, C.woodL, INK, 6); rect(c, -20, y + h, 580, 960, 0, C.wood, INK, 6); };
// 화살표. k 만큼 자란다
function arrow(c, x0, y0, x1, y1, k, col, w = 15) {
  if (k <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), X = lerp(x0, x1, k), Y = lerp(y0, y1, k), h = w * 1.9 * Math.min(1, k * 2);
  const sh = (cl, e) => { line(c, [[x0, y0], [X - Math.cos(a) * h, Y - Math.sin(a) * h]], cl, w + e * 2); c.beginPath(); c.moveTo(X, Y); c.lineTo(X - Math.cos(a - .62) * h * 1.5, Y - Math.sin(a - .62) * h * 1.5); c.lineTo(X - Math.cos(a + .62) * h * 1.5, Y - Math.sin(a + .62) * h * 1.5); c.closePath(); paint(c, cl, cl, e * 2 + 3); };
  sh(INK, 5); sh(col, 0);
}

const Z = v => Math.max(0, v), D2R = Math.PI / 180;
// ---------- 골목의 셈: 1 m 가 U 픽셀(가로와 세로 같음). 받침대 끝(12 m)과 할머니 얼굴이 겹치지 않게 U 를 정했다. 손과 바구니 입구와 받침대 윗면의 높이는 모두 RY. 거리 10 m, 바구니 폭 0.9 m ----------
// 낮게는 1초에 12.35 m 로 20도, 높이는 1초에 9.9 m 로 45도. 손은 위아래로 3도까지 흔들린다. k 는 날아간 때 0~1
const U = 32, HX = 100, RY = 528, GY = 620, SS = .82, SX = 16, GX = 540, GI = -46, BX = HX + 10 * U, far = (d, h) => (h ? 10 : 10 / Math.sin(40 * D2R)) * Math.sin(2 * d * D2R);
const pt = (d, h, k) => { const R = far(d, h), X = R * k; return [HX + X * U, RY - X * Math.tan(d * D2R) * (1 - k) * U]; };
const air = (d, h) => 2 * (h ? 9.9 : 12.35) * Math.sin(d * D2R) / 9.8 * 1.15;                                  // 날아가는 시간(낮게와 높이를 똑같이 1.15배 느리게)
const isIn = (d, h) => Math.abs(far(d, h) - 10) < .45;
const wob = t => 3 * (.62 * Math.sin(t * 3.1) + .38 * Math.sin(t * 5.3 + 1));                                 // 손 흔들림. 늘 위아래 3도 안
const way = (c, d, h, k, col, w = 4, op = 1) => { if (k <= 0 || op <= 0) return; c.save(); c.globalAlpha *= op; c.beginPath(); const n = 30; for (let i = 0; i <= n; i++) { const [x, y] = pt(d, h, k * i / n); i ? c.lineTo(x, y) : c.moveTo(x, y); } paint(c, null, col, w); c.restore(); };
// 붕어빵이 든 종이봉지. 바닥 가운데가 (x, y), s 1 이면 폭 66
const BAGP = 'M-33 -70L-26 -62L-18 -70L-9 -61L0 -70L9 -61L18 -70L26 -62L33 -70L29 -3C29 0 27 2 24 2L-24 2C-27 2 -29 0 -29 -3Z';
const sack = (c, x, y, s, o = {}) => at(c, x, y, s, 0, () => { const lw = Math.max(1, 1 / s * .62); c.translate(0, -36); c.rotate(o.rot || 0); c.translate(0, 36); if (o.sq) c.scale(1 + o.sq, 1 - o.sq);
  fishy(c, { x: 0, y: 4, s: .98, face: o.face || 'smile', t: o.t || 0, shadow: 0, stiff: 1, lw: Math.min(2, lw), done: 0, seed: o.seed }); path(c, BAGP, o.grey ? mix(KRAFT, '#c9bfae', o.grey) : KRAFT, INK, 5.5 * lw); if (lw < 1.6) path(c, 'M-15 -36C-13 -45 3 -46 9 -38L17 -44L16 -27L9 -33C3 -26 -13 -27 -15 -36Z', C.terra, null, 0); else circ(c, 0, -30, [13, 9], C.terra, null); });
const BS = 19 / 66;                                                                                              // 골목에서 봉지의 폭은 19
// 바구니. 입구 가운데가 (x, y), s 1 이면 반폭 50
const BKP = 'M-50 0C-40 8 40 8 50 0L41 62C40 70 35 73 28 73L-28 73C-35 73 -40 70 -41 62Z';
function bask(c, x, y, s, part, o = {}) { const lw = Math.max(3.4, 5 * Math.min(1, s)) / s; at(c, x, y, s, 0, () => {
  if (part === 'back') { circ(c, 0, 0, [50, 7], '#7a5437', INK, lw); return; }
  if (o.cut) { path(c, BKP, '#f6ead0', INK, lw); c.save(); c.clip(new Path2D(BKP)); for (let i = -4; i < 5; i++) line(c, [[i * 13, 0], [i * 11, 76]], '#ead6ae', 2.4); c.restore(); path(c, BKP, null, C.woodD, lw * 1.5); path(c, BKP, null, INK, lw * .5); circ(c, 0, 0, [50, 7], null, INK, lw); return; }
  path(c, BKP, '#c8935a', INK, lw); c.save(); c.clip(new Path2D(BKP)); const q = s < .6 ? 24 : 15; for (let r = 0; r * q < 80; r++) for (let i = -5; i < 6; i++) line(c, [[i * q + (r % 2) * q / 2 - q * .28, 16 + r * q * .62], [i * q + (r % 2) * q / 2 + q * .28, 16 + r * q * .62]], '#8a5c36', s < .6 ? 6 : 3.4); c.restore();
  path(c, 'M-50 0C-40 8 40 8 50 0', null, INK, lw * 2.1); path(c, 'M-50 0C-40 8 40 8 50 0', null, '#e0b57d', lw * .95); }); }
// 화살표와 위아래 3도 부채. 같은 부채를 낮게와 높이에 똑같이 쓴다
const fan = (c, x, y, r, d, col = SUN, op = .85, r0 = 0) => alpha(c, op, () => { c.beginPath(); c.arc(x, y, r, -(d + 3) * D2R, -(d - 3) * D2R); if (r0) c.arc(x, y, r0, -(d - 3) * D2R, -(d + 3) * D2R, true); else c.lineTo(x, y); c.closePath(); paint(c, col, null, 0); for (const q of [-3, 3]) line(c, [[x + Math.cos((d + q) * D2R) * (r0 || 0), y - Math.sin((d + q) * D2R) * (r0 || 0)], [x + Math.cos((d + q) * D2R) * r, y - Math.sin((d + q) * D2R) * r]], C.goldD, 2.6); });
const aimA = (c, x, y, r0, r1, d, col = RED, w = 9, k = 1) => arrow(c, x + Math.cos(d * D2R) * r0, y - Math.sin(d * D2R) * r0, x + Math.cos(d * D2R) * r1, y - Math.sin(d * D2R) * r1, k, col, w);
// 던지기 차례. L: [[놓는 때, 각도, 높이 던지기]]. 손의 자리와 날아가는 것과 내려앉은 것을 돌려준다
function toss(t, L, first = 1) {
  const o = { hx: HX - 6, hy: RY, hold: 0, fly: [], down: [] }; let nx = L.find(q => t < q[0]), pv = L.filter(q => t >= q[0]).pop();
  if (nx) { const s = t - nx[0]; o.hold = pv ? clamp((t - pv[0] - .5) / .22) : first ? 1 : clamp((s + .95) / .22); if (s > -.6) { const b = seg(s, -.6, -.2), f = seg(s, -.13, 0, inn); o.hx = lerp(lerp(HX - 6, HX - 26, b), HX, f); o.hy = RY + 3 * b * (1 - f); } }
  if (pv) { const s = t - pv[0], a = (nx || [])[2]; if (s < .55) { const f = out(s / .1) * (1 - seg(s, .2, .55)); o.hx = lerp(s < .1 ? HX : HX - 6, HX + 13, f); o.hy = RY - (pv[2] ? 15 : 6) * f; } }
  for (const [a, d, h] of L) if (t >= a) { const T = air(d, h), k = (t - a) / T; if (k < 1) o.fly.push([d, h, k]); else o.down.push([far(d, h), t - a - T, d, h]); }
  return o;
}
// 화살표가 부채의 가운데에서 벗어난 만큼. 던지기 조금 앞에 그 방향으로 천천히 옮긴다. idle 이 있으면 던진 뒤에 다시 흔들린다
const lean = (t, L, mid, idle) => { let w = idle ?? 0; for (const [s, d] of L) { w = lerp(w, d - mid, seg(t, s - .62, s - .25)); if (idle !== undefined) w = lerp(w, idle, seg(t, s + .4, s + .9)); } return w; };
// 손을 크게 본 동그라미. 부채는 가만히 있고 손과 화살표만 위아래 3도 안에서 움직인다
const loupe = (c, x, y, R, k, d, w) => { if (k > 0) at(c, x, y, k, 0, () => { circ(c, 0, 0, R, CREAM, INK, 6); c.save(); c.beginPath(); c.arc(0, 0, R - 3, 0, TAU); c.clip(); at(c, -Math.cos(d * D2R) * 196, Math.sin(d * D2R) * 196, 1, 0, () => { fan(c, 0, 0, 340, d, SUN, 1, 176); aimA(c, 0, 0, 180, 286, d + w, RED, 8); at(c, 0, 0, 1, -(d + w) * D2R, () => { A.sleeve(c, 20, 0, 80, 14, 138, 0, 32); A.hand(c, 154, 0, 20); }); }); c.restore(); circ(c, 0, 0, R - 1, null, INK, 6); }); };
const leash = (c, a, b) => { for (const [cl, q] of [[INK, 9], [CREAM, 4]]) line(c, [a, b], cl, q); };
const puffs = (c, k, L) => { if (k > .3) for (const [x, y, r] of L) circ(c, x, y, r * Math.min(1, k), CREAM, INK, 4.5); };                    // 생각 그림으로 이어지는 작은 동그라미
// ---------- 골목. sim 이면 컴퓨터 화면 속(모눈 바탕), 아니면 진짜 저녁 골목. 둘의 자리와 크기는 똑같다 ----------
function yard(c, t, o = {}) {
  const T = o.toss || { hx: HX - 6, hy: RY, hold: 1, fly: [], down: [] };
  if (o.sim) { c.fillStyle = '#eef1e2'; c.fillRect(0, 200, 540, GY - 200); c.strokeStyle = '#d6dfcc'; c.lineWidth = 2; for (let x = HX % U; x < 540; x += U) line(c, [[x, 200], [x, GY]], '#d6dfcc', 2); for (let y = RY - U * 9; y < GY; y += U) line(c, [[0, y], [540, y]], '#d6dfcc', 2); c.fillStyle = '#cbd8c4'; c.fillRect(0, GY - 4, 540, 400); } else { A.night(c, t, GY, 0); A.snow(c, t, 26, .7); }
  const g = o.gran || {}, b = o.boss || {}, B = cc => who(cc, 'boss', { x: 34, y: -12, s: 1, t, mood: 'smile', look: [.8, 0], handL: [-40, -78], ...b, back: 'R', handR: [(T.hx - SX) / SS - 34, (T.hy - GY) / SS + 12] });
  A.stall(c, { x: GX, y: GY, s: SS, t, c: C.sage, sign: 0, inside: cc => who(cc, 'granny', { x: GI, y: -23, t, mood: 'smile', look: [-.7, 0], handL: [-40, -50], handR: [40, -50], ...g }) });
  A.stall(c, { x: SX, y: GY, s: SS, t, c: C.terra, inside: B });
  if (!o.sim) { lab(c, 64, 364, '사장님', { fs: 28, c: C.terra, tc: '#fff6e2' }); lab(c, 478, 364, '할머니', { fs: 28, c: C.sageD, tc: '#fff6e2' }); }
  // 바구니 입구와 높이가 같은 긴 받침대: 7.5 m 에서 12 m 까지
  const x0 = HX + 7.5 * U, x1 = HX + 12 * U; for (const x of [x0 + 14, x1 - 14]) { line(c, [[x, RY + 8], [x, 672]], INK, 13); line(c, [[x, RY + 8], [x, 672]], C.wood, 6); } rect(c, x0, RY, x1 - x0, 11, 3, C.woodL, INK, 4);
  bask(c, BX, RY, .45 * U / 50, 'back'); (o.inb || []).forEach(([dx, r, k], i) => { if (k > 0) sack(c, BX + dx, RY + 15 * k, BS, { rot: r, t }); }); for (const [x, s, d, h] of T.down) if (isIn(d, h) && !o.noIn) sack(c, HX + x * U, RY + 15 * out(s / .14), BS, { t });
  bask(c, BX, RY, .45 * U / 50, 'front'); if (o.glowB) circ(c, BX, RY + 10, [31, 29], null, C.goldL, 5 * o.glowB);
  for (const q of o.ways || []) way(c, ...q);
  if (o.fan) fan(c, HX, RY - 4, 122, o.aim, SUN, .95 * o.fan, 20); if (o.aim !== undefined) aimA(c, HX, RY - 4, 16, (o.len || 66), o.aim + (o.w || 0), RED, 7, o.ak ?? 1);
  o.mid?.();
  for (const [x, r] of o.rest || []) sack(c, HX + x * U, RY + 1, BS, { rot: r, t, face: 'sad' }); for (const [x, s, d, h] of T.down) if (!isIn(d, h)) { sack(c, HX + x * U, RY + 1, BS, { t, face: 'sad', sq: A.squash(s, .2), rot: (d > 20 ? .16 : -.14) * seg(s, 0, .15) }); if (s < .3) at(c, HX + x * U, RY + 2, .3, 0, () => A.puff(c, 0, 0, s / .3)); }
  // 사장님의 오른팔과 봉지는 가게와 계산대를 다 그린 뒤 맨 앞에 통째로 한 번
  let hp; at(c, SX, GY, SS, 0, () => { hp = A.arm(c, 72.8, -118 - Math.sin(t * 2.1) * .65, (T.hx - SX) / SS, (T.hy - GY) / SS, '#e9dcc0', -1); }); if (T.hold > 0) sack(c, T.hx, T.hy + 3, BS * back(T.hold), { t }); at(c, SX, GY, SS, 0, () => circ(c, hp[0], hp[1], 10.5, '#f1c39a', INK, 5));
  for (const [d, h, k] of T.fly) { const [x, y] = pt(d, h, k); sack(c, x, y, BS, { t, rot: lerp(-.35, .1, k) }); }
  o.over?.();
}
// 받침대를 네 배로 가까이 본 그림. 윗면이 y, 가운데가 바구니(10 m), 1 m 가 140 픽셀
const V = 140, vx = m => 270 + (m - 10) * V;
const shelf = (c, y, L = 0, R = 540) => { rect(c, L - 8, y, R - L + 16, 24, 3, C.woodL, INK, 5.5); };
// 떨어진 자리의 점. 하나가 약 50번. 낮게: 앞 6, 안 7, 뒤 7 / 높이: 안 20
const inSlot = i => [(i % 5 - 2) * 20, 78 - Math.floor(i / 5) * 20];
const LOWD = (() => { const F = [8.72, 8.88, 9.03, 9.18, 9.32, 9.46], K = [10.55, 10.66, 10.77, 10.88, 10.98, 11.08, 11.18], P = [];
  const st = A2 => { const g = []; A2.forEach(m => { const x = clamp(vx(m), 12, 528); let l = 0; while (g.some(q => q[1] === l && Math.abs(q[0] - x) < 23)) l++; g.push([x, l]); }); return g.map(([x, l]) => [x, -12 - l * 20.5]); };
  const f = st(F), k = st(K), n = [0, 0, 0]; for (const s of 'fikfikifkikfikfikfik') { const q = 'fik'.indexOf(s), i = n[q]++; if (s === 'i') { const [x, y] = inSlot(i); P.push([270 + x, y, 1]); } else { const G = s === 'f' ? f : k, [x, y] = G[(i * 1) % G.length]; P.push([x, y, 0]); } } return P; })();
const HIGHD = Array.from({ length: 20 }, (_, i) => { const [x, y] = inSlot(i); return [270 + x, y, 1]; });
const dotsAt = (c, y, L, n) => L.forEach(([x, dy, q], i) => { const k = clamp((n - i) * 1.6); if (k > 0) circ(c, x, y + dy - (1 - ease(k)) * 28, 9.2, q ? GRN : OUT, INK, 2.8); });
// ---------- 큰 컴퓨터 화면. 위는 골목, 아래는 넣는 값이나 결과 ----------
const Q = 492 / 540, QY = 80 - 340 * Q, sy = y => QY + y * Q;
function big(c, t, o, panel) {
  A.wall(c); rect(c, -20, 778, 580, 260, 0, C.wood, INK, 6); rect(c, 8, 62, 524, 716, 26, '#7d6a5a', INK, 6); rect(c, 24, 80, 492, 678, 10, '#fbf8ec', INK, 4); c.save(); c.beginPath(); c.roundRect(26, 82, 488, 674, 8); c.clip();
  c.save(); c.beginPath(); c.rect(24, 80, 492, 330); c.clip(); c.translate(24, QY); c.scale(Q, Q); yard(c, t, { sim: 1, ...o }); c.restore(); c.fillStyle = '#fbf8ec'; c.fillRect(24, 410, 492, 360); line(c, [[24, 410], [516, 410]], INK, 4); panel(); c.restore();
}
// 던지는 방향과 힘을 보여 주는 두 장. 힘 막대는 빠르기에 비례(낮게 12.35, 높이 9.9, 막대 끝 14)
const card = (c, x, y, w, h, k, s, f) => { if (k > 0) at(c, x, y, k, 0, () => { rect(c, -w / 2, -h / 2, w, h, 18, CREAM, INK, 6); f(); text(c, s, 0, h / 2 - 28, { s: 34, w: 900 }); }); };
const dirCard = (c, x, y, k, d, w, f = 1) => card(c, x, y, 244, 236, k, '던지는 방향', () => { const X = -92, Y = 48, r = 176; c.save(); c.beginPath(); c.rect(-116, -112, 232, 172); c.clip(); line(c, [[X, Y], [108, Y]], '#cfc5ad', 5); fan(c, X, Y, r + 30, d, SUN, f, 26); c.restore(); aimA(c, X, Y, 24, r - 24, d + w, RED, 9); circ(c, X, Y, 15, '#f1c39a', INK, 5); });
const powCard = (c, x, y, k, v) => card(c, x, y, 200, 236, k, '던지는 힘', () => { rect(c, -30, -98, 60, 150, 12, '#ece2cb', INK, 5); c.save(); c.beginPath(); c.roundRect(-27, -95, 54, 144, 9); c.clip(); c.fillStyle = C.gold; c.fillRect(-30, 52 - 150 * v / 14, 60, 160); c.restore(); });
const title = c => { text(c, '손이 흔들려도', 270, 86, { s: 52, w: 900, c: CREAM, line: INK, lw: 15 }); text(c, '바구니에 넣을 수 있을까요?', 270, 148, { s: 41, w: 900, c: C.goldL, line: INK, lw: 14 }); };
const shots = [], add = s => shots.push(s);

// ---------- 목적: 할머니에게 붕어빵을 드리고 싶다. 가게를 비울 수 없어 던지는데 밖에 떨어진다 ----------
const GO = u => { const a = u.m('l2', 2) + .1, b = u.m('l3', 0) + .2; return [[a, 17.6, 0], [b, 22.6, 0], [Math.max(b + 1.75, u.m('l3', 1) + .5), 17.1, 0]]; };
add({ id: 'goal', lines: ['l1', 'l2', 'l3'], pre: .5, gap: .5, post: 2.1, sfx: s => [['pop', s.m('l1', 0) - .1, .6], ['ding', s.m('l1', 1), .5], ['step', s.a('l2') + .2, .4], ['step', s.a('l2') + .5, .4], ['pop', s.m('l2', 1), .6], ...GO(s).flatMap(([a, d]) => [['whoosh', a - .05, .5], ['thud', a + air(d, 0), .5]])], draw(c, u) {
  const t = u.t, L = GO(u), T = toss(t, L), g = u.m('l1', 0), f = u.m('l1', 1), A2 = u.a('l2'), bk = u.m('l2', 1), miss = T.down.length, bub = pop(t, g - .15) * (1 - seg(t, A2 - .3, A2));
  yard(c, t, { toss: T, boss: { mood: t < g ? 'smile' : t < A2 ? 'happy' : miss && t - L[miss - 1][0] > air(17, 0) + .1 ? (miss > 1 ? 'sad' : 'worry') : 'smile', look: t > A2 && t < bk - .4 ? [-.3, .7] : [.8, -.1] }, gran: miss ? { mood: 'worry', eyes: 'dot', look: [-.6, .5] } : {}, glowB: t > bk ? clamp((t - bk) / .2) * (1 - seg(t, L[0][0] + .6, L[0][0] + .9)) : 0 });
  if (bub > 0) { puffs(c, bub, [[138, 426, 7], [150, 396, 10]]); at(c, 262, 282, bub, 0, () => { rect(c, -132, -88, 264, 176, 60, CREAM, INK, 6); c.save(); c.beginPath(); c.roundRect(-129, -85, 258, 170, 57); c.clip(); const e = t > f; who(c, 'granny', { x: 0, y: 164, s: 1.05, t, mood: e ? 'happy' : 'smile', look: [0, e ? .5 : 0], handL: [-22, -84], handR: [22, -84] }); if (e) fishy(c, { x: 0, y: 84, s: .62 * pop(t, f), t, face: 'happy', shadow: 0, lw: 1.3 }); c.restore(); if (e) stars(c, 0, -6, t, f + .1, 96, 48); }); }
  [['kid', 62, .8], ['lady', 142, .74]].forEach(([n, x, s], i) => { const w = A.walkTo(t, A2 - .15 + i * .25, x - 260, x, 330); if (w.k > 0) who(c, n, { x: w.x, y: 772 + i * 4, s: s, t, walk: w.walk, seed: i, look: [i ? -.5 : -.1, -.9], mood: 'smile', handL: [-30, -70], handR: [30, -70] }); });
  lab(c, BX, 716, '바구니', { s: pop(t, bk), fs: 34, c: C.goldL }); if (t > bk) arrow(c, BX, 688, BX, 592, seg(t, bk + .05, bk + .3), C.goldL, 11); title(c); } });

// ---------- 궁금증과 까닭: 날마다 같은 자세인데, 가까이 보면 손이 위아래로 조금씩 흔들린다 ----------
add({ id: 'why', lines: ['l4'], tr: 'push', pre: .5, post: 1, sfx: s => [...[0, 1, 2].map(i => ['pop', s.m('l4', 0) + i * .55, .6]), ['boing', s.m('l4', 1), .5]], draw(c, u) {
  const t = u.t, a = u.m('l4', 0), y = u.m('l4', 1), z = 26 / U; A.plain(c, '#cfdccb', '#8fa693');
  [['월', 17.4], ['화', 22.6], ['수', 17]].forEach(([d, g], i) => { const s0 = a + i * .55, k = clamp((t - s0 - .3) / 1.1); at(c, 270, 322 + i * 172, pop(t, s0), 0, () => { rect(c, -254, -78, 508, 156, 16, CREAM, INK, 6); c.save(); c.beginPath(); c.roundRect(-251, -75, 502, 150, 13); c.clip(); c.fillStyle = C.terra; c.fillRect(-256, -80, 66, 160); line(c, [[-190, -80], [-190, 80]], INK, 5); text(c, d, -223, 2, { s: 42, w: 900, c: CREAM });
    c.translate(-72 - HX * z, 14 - RY * z); c.scale(z, z); at(c, HX, RY, U / 35, 0, () => who(c, 'boss', { x: -56, y: 106, s: 1, t: 1, mood: 'smile', look: [.8, -.1], handL: [-40, -66], handR: [k > 0 ? 62 : 48, -106], shadow: 0 }));
    rect(c, HX + 7.5 * U, RY, 4.6 * U, 11, 3, C.woodL, INK, 4); bask(c, BX, RY, .45 * U / 50, 'back'); bask(c, BX, RY, .45 * U / 50, 'front'); way(c, g, 0, k, OUT, 5); at(c, HX, RY - 4, U / 35, 0, () => aimA(c, 0, 0, 20, 82, 20, RED, 8)); const [x, yy] = pt(g, 0, k); sack(c, x, yy, BS * 1.15, { t: 1, face: k >= 1 ? 'sad' : 'smile', rot: k > 0 && k < 1 ? lerp(-.35, .1, k) : 0 }); c.restore(); }); });
  if (t > y) A.mark(c, 270, 152, 2.1 * pop(t, y), 0, '?'); } });
add({ id: 'hand', lines: ['l5'], tr: 'push', pre: .5, post: 1.5, sfx: s => [['pop', s.m('l5', 1), .6], ...[0, 1, 2].map(i => ['tick', s.m('l5', 0) + .35 + i * .8, .5])], draw(c, u) {
  const t = u.t, a = u.m('l5', 0) + .35, m = u.m('l5', 1), G = [17.3, 22.7, 19.2], X = 150, Y = 536; let d = 20; G.forEach((g, i) => { d = lerp(d, g, seg(t, a + i * .8 - .35, a + i * .8)); }); const e = a + 2.2; if (t > e) d = lerp(G[2], 20 + wob(t - e), seg(t, e, e + .5));
  A.plain(c, '#dfe8dc', '#b5c6b3'); who(c, 'boss', { x: 62, y: 802, s: 2.5, t, mood: t > m ? 'worry' : 'determined', look: [.9, .1], back: 'R', handL: [-40, -60], handR: [12, -84] }); A.counter(c, 690);
  fan(c, X, Y, 396, 20, SUN, seg(t, m, m + .35), 244); G.forEach((g, i) => alpha(c, .5 * clamp((t - a - i * .8 - .3) / .25) * (1 - seg(t, m, m + .35)), () => aimA(c, X, Y, 252, 356, g, '#d9a08f', 7)));
  at(c, X, Y, 1, -d * D2R, () => { A.sleeve(c, -12, 4, 84, 26, 150, 0, 42); sack(c, 186, 12, 1.15, { t, rot: d * D2R }); A.hand(c, 178, 2, 24); }); aimA(c, X, Y, 252, 356, d, RED, 9);
  lab(c, 388, 262, '손 흔들림', { s: pop(t, m), fs: 38, c: SUN }); } });

// ---------- 낮고 세게: 손이 조금만 흔들려도 떨어지는 자리가 크게 벌어진다 ----------
add({ id: 'low', lines: ['l6', 'l7'], tr: 'push', pre: .5, gap: .7, post: 1.5, sfx: s => [['pop', s.m('l6', 0), .6], ['pop', s.m('l6', 1), .6], ...LT(s).flatMap(([a, d]) => [['whoosh', a - .05, .5], ['thud', a + air(d, 0), .5]]), ['ding', s.m('l7', 3), .6]], draw(c, u) {
  const t = u.t, L = LT(u), T = toss(t, L), a = u.m('l6', 0), b = u.m('l6', 1), z = u.m('l7', 3), e = u.a('l7') - .1, off = 1 - seg(t, e - .3, e), one = L.map(([s, d]) => clamp((t - s) / air(d, 0)));
  yard(c, t, { toss: T, boss: { mood: t > z ? 'worry' : 'determined' }, gran: { mood: 'worry', eyes: 'dot' }, noIn: 0, aim: 20, w: lean(t, L.slice(1), 20), ak: seg(t, a, a + .3), len: 66, fan: seg(t, e - .3, e),
    ways: L.map(([s, d], i) => [d, 0, one[i], isIn(d, 0) ? '#cfe6c8' : '#ffd9c8', 5, i ? 1 : t < e ? 1 : off]) });
  dirCard(c, 150, 212, pop(t, a) * off, 20, 0, 0); powCard(c, 392, 212, pop(t, b) * off, 12.35);
  const k = seg(t, z - .1, z + .4); if (k > 0) { const m = HX + 9.95 * U, w = 1.26 * U * k; for (const q of [far(17, 0), far(23, 0)]) alpha(c, k, () => { line(c, [[HX + q * U, RY + 14], [HX + q * U, 706]], INK, 7); line(c, [[HX + q * U, RY + 14], [HX + q * U, 706]], OUT, 3.5); }); arrow(c, m, 692, m - w + 4, 692, 1, OUT, 9); arrow(c, m, 692, m + w - 4, 692, 1, OUT, 9); line(c, [[m - 8, 692], [m + 8, 692]], OUT, 9); }
  lab(c, HX + 9.95 * U, 744, '크게 벌어짐', { s: pop(t, z), fs: 33, c: OUT }); const p = u.m('l7', 1); lab(c, 236, 438, '손 흔들림', { s: pop(t, p), fs: 34, c: SUN }); } });
function LT(u) { const p = u.a('l7') + .3, q = u.m('l7', 3); const g = Math.max(1.35, Math.min(1.9, (q - p - 1) / 2)); return [[u.m('l6', 2), 20, 0], [p, 17, 0], [p + g, 20, 0], [p + g * 2, 23, 0]]; }

// ---------- 다른 방법을 해 보고 싶지만 빗나간 붕어빵이 쌓인다 ----------
const WB = [[8.74, -.12, 0], [11.12, .14, 0], [9.14, .1, 0], [10.8, -.08, 0]];
add({ id: 'waste', lines: ['l8'], tr: 'push', pre: .5, post: 1.4, sfx: s => { const M = s.m('l8', 1) - .45; return [['pop', s.m('l8', 0) + .1, .5], ['pop', s.m('l8', 0) + .45, .5], ['pop', s.m('l8', 0) + .8, .5], ['whoosh', M, .4], ...WB.map((_, i) => ['thud', lerp(M + .7, s.m('l8', 2), i / 3.2), .5]), ['sad', s.m('l8', 2) + .1, .5]]; }, draw(c, u) {
  const t = u.t, a = u.m('l8', 0) + .1, M = u.m('l8', 1) - .45, x = u.m('l8', 2), E = WB.map((_, i) => lerp(M + .7, x, i / 3.2)); A.slide(c, clamp((t - M) / .42), () => {
    const w = seg(t, a + 1.1, a + 1.5) - seg(t, a + 1.7, a + 2.1); yard(c, t, { toss: { hx: HX - 6 - 14 * w, hy: RY + 2 * w, hold: 1, fly: [], down: [] }, boss: { mood: t > a + 1.7 ? 'worry' : 'think', look: [.6, -.6] }, over: () => [26, 52, 78].forEach((d, i) => { const k = seg(t, a + i * .35, a + i * .35 + .3); if (k > 0) aimA(c, HX, RY - 4, 50, 100, d, C.goldL, 6, k); }) });
    if (t > a + .8) A.mark(c, 236, 392, 1.35 * pop(t, a + .8), .1, '?');
  }, () => {
    const Y = 590; A.plain(c, '#cfdccb', '#8fa693'); circ(c, 270, 222, 118, '#f3dfb4', INK, 6); c.save(); c.beginPath(); c.arc(270, 222, 115, 0, TAU); c.clip(); who(c, 'boss', { x: 270, y: 512, s: 1.75, t, mood: t > E[1] ? 'sad' : 'worry', look: [t < E[1] ? -.5 : .4, 1] }); c.restore(); circ(c, 270, 222, 117, null, INK, 6);
    shelf(c, Y); bask(c, 270, Y, 1.26, 'back'); bask(c, 270, Y, 1.26, 'front'); WB.forEach(([m, r], i) => { const s = t - E[i]; if (s < -.5) return; const k = clamp((s + .5) / .5), d = m < 10 ? 18 : 22, X = vx(m), q = 1 - k; sack(c, X - q * 330, Y + 1 - Math.tan(d * D2R) * 330 * q * (1 - q * .15), 80 / 66, { t, seed: i, face: s > 0 ? 'sad' : 'smile', rot: s > 0 ? r * seg(s, 0, .15) : -.2 * q, sq: A.squash(s, .16), grey: seg(t, x, x + .3) }); if (s > 0 && s < .3) at(c, X, Y, .7, 0, () => A.puff(c, 0, 0, s / .3)); });
    for (const X of [vx(8.94), vx(10.96)]) lab(c, clamp(X, 74, 466), 410, '버림', { s: pop(t, x), fs: 38, c: RED, tc: '#fff6e2' });
  }); } });

// ---------- 컴퓨터 화면 속에서 던져 보기 ----------
add({ id: 'pc', lines: ['l9'], tr: 'push', pre: .5, post: 1.9, sfx: s => [['paper', s.m('l9', 0) + .6, .5], ['ding', s.m('l9', 1), .6], ['tick', s.m('l9', 2) - .3, .5], ['whoosh', s.m('l9', 2) + .1, .4]], draw(c, u) {
  const t = u.t, p = u.m('l9', 0), o = u.m('l9', 1), a = u.m('l9', 2) + .15, k = seg(t, p + .1, p + .75), T = toss(t, [[a, 22.4, 0]]), on = seg(t, o - .1, o + .25), W = 322, S = W / 540, X0 = 200, Y0 = 232, H = 350 * S, hx = lerp(200, 214, k), hy = t < p + .9 ? lerp(656, 740, k) : lerp(740, 706, seg(t, p + .9, p + 1.2));
  A.wall(c); who(c, 'boss', { x: 88, y: 806, s: 1.5, t, mood: t < o ? 'think' : t < a ? 'smile' : 'happy', look: t < p + .8 ? [.3, .7] : [.9, -.1], handL: [-46, -66], handR: [40, -60] }); desk(c, 640, 116);
  rect(c, X0 + W / 2 - 24, Y0 + H + 10, 48, 662 - Y0 - H, 4, '#6d5a4b', INK, 5.5); rect(c, X0 + W / 2 - 74, 660, 148, 18, 8, '#7d6a5a', INK, 5.5); rect(c, X0 - 14, Y0 - 14, W + 28, H + 36, 18, '#7d6a5a', INK, 6); rect(c, X0, Y0, W, H, 6, '#8d978a', INK, 4); c.save(); c.beginPath(); c.roundRect(X0 + 2, Y0 + 2, W - 4, H - 4, 5); c.clip(); for (const q of [70, 118]) line(c, [[X0 + q, Y0 + H + 10], [X0 + q + 130, Y0 - 10]], '#a3ac9f', q > 100 ? 12 : 26); c.restore();
  alpha(c, on, () => { c.save(); c.beginPath(); c.roundRect(X0 + 2, Y0 + 2, W - 4, H - 4, 5); c.clip(); c.translate(X0, Y0 - 345 * S); c.scale(S, S); yard(c, t, { sim: 1, toss: T, boss: { mood: 'smile' }, ways: [[22.4, 0, clamp((t - a) / air(22.4, 0)), OUT, 5]] }); c.restore(); });
  rect(c, 236, 700, 168, 34, 8, CREAM, INK, 5); for (let i = 0; i < 7; i++) line(c, [[252 + i * 23, 711], [262 + i * 23, 711]], '#b9ab94', 5); line(c, [[272, 723], [368, 723]], '#b9ab94', 5); 
  const gx = lerp(210, 470, k), gy = lerp(660, 740, k) - Math.sin(k * Math.PI) * 40; sack(c, gx, gy, 1.05, { t, face: k >= 1 ? 'happy' : 'smile' }); const rl = seg(t, p + .75, p + 1.15), ax = lerp(gx - 4, 250, rl), ay = lerp(gy - 4, 712, rl); A.sleeve(c, 142, 640, 170, 716, ax - 14, ay, 28); A.hand(c, ax, ay, 16); } });
// 넣는 값: 거리, 바구니 폭, 손 흔들림
const row = (c, y, k, name, val, icon, on) => { if (k > 0) at(c, 270, y, k, 0, () => { rect(c, -228, -48, 456, 96, 14, mix(CREAM, '#ffe9b0', on), INK, 5); icon(); text(c, name, -112, 1, { s: 33, w: 900, a: 'left' }); text(c, val, 212, 1, { s: 34, w: 900, a: 'right', c: C.terraD }); }); };
add({ id: 'set', lines: ['l10'], tr: 'iris', iris: [350, 372], pre: .6, post: 1.5, sfx: s => [0, 1, 2].map(i => ['pop', ST(s)[i], .6]), draw(c, u) {
  const t = u.t, [a, b, h] = ST(u), w = t > h ? 3 * Math.sin((t - h - .25) / 1.45 * TAU) * seg(t, h + .25, h + .35) : 0, sh = pop(t, h - .05, .35);
  big(c, t, { aim: 20, w, ak: Z(1 - sh), boss: { mood: 'smile' }, glowB: pop(t, b) * (1 - seg(t, h - .2, h)), mid: () => { const k = seg(t, a, a + .4) * (1 - seg(t, b - .2, b)); if (k > 0) { const m = (HX + BX) / 2; arrow(c, m, 650, m + (BX - HX) / 2 * k, 650, 1, C.goldL, 9); arrow(c, m, 650, m - (BX - HX) / 2 * k, 650, 1, C.goldL, 9); line(c, [[m - 60 * k, 650], [m + 60 * k, 650]], C.goldL, 9); } } }, () => {
    row(c, 474, pop(t, a), '거리', '10 m', () => { arrow(c, -170, 0, -212, 0, 1, C.goldL, 9); arrow(c, -170, 0, -128, 0, 1, C.goldL, 9); line(c, [[-180, 0], [-160, 0]], C.goldL, 9); }, t > a && t < b ? 1 : 0);
    row(c, 584, pop(t, b), '바구니 폭', '90 cm', () => { bask(c, -170, -26, .62, 'back'); bask(c, -170, -26, .62, 'front'); }, t > b && t < h ? 1 : 0);
    row(c, 694, pop(t, h), '손 흔들림', '위아래 3도', () => { fan(c, -214, 14, 98, 20, SUN, 1, 14); aimA(c, -214, 14, 16, 76, 20 + w, RED, 6); circ(c, -212, 14, 12, '#f1c39a', INK, 4.5); }, t > h ? 1 : 0);
    if (sh > 0) { leash(c, [122, 236], [lerp(122, 200, Math.min(1, sh)), lerp(236, 160, Math.min(1, sh))]); loupe(c, 284, 204, 112, sh, 20, w); } }); } });
function ST(u) { const h = u.m('l10', 2), a = u.m('l10', 0) + .1; return [a, lerp(a, h, .5), h]; }

// ---------- 1000번 던져 보기 ----------
const vdc = i => { let v = 0, b = .5; i++; while (i) { if (i & 1) v += b; i >>= 1; b /= 2; } return v; }, MANY = 110;
const storm = (h, p, f = 1) => Array.from({ length: MANY }, (_, i) => { const d = (h ? 42 : 17) + 6 * vdc(i), k = clamp((p * (MANY + 12) - i) / 12); return [d, h, k, isIn(d, h) ? GRN : OUT, 3, .42 * f]; });
const LENS = '#c58524', lens = c => { const x0 = 24 + (HX + 8.39 * U) * Q, x1 = 24 + (HX + 11.61 * U) * Q, y0 = sy(RY - 21), y1 = sy(RY + 32), x = (x0 + x1) / 2; rect(c, x0, y0, Math.min(x1, 510) - x0, y1 - y0, 8, null, LENS, 4); line(c, [[x, y1], [x, 420]], LENS, 4); rect(c, 34, 420, 472, 216, 12, '#fffdf4', LENS, 4); };   // 바구니 자리를 크게 본 칸
const LY = 532;
function tally(c, n, h, end, k = 1) { alpha(c, k, () => { text(c, n + '번 가운데', 40, 674, { s: 35, w: 900, a: 'left' }); at(c, 500, 672, 1 + .05 * end, 0, () => text(c, h + '번', 0, 0, { s: 52, w: 900, a: 'right', c: '#4d7a58' })); rect(c, 40, 701, 460, 42, 10, '#ece2cb', INK, 4.5); c.save(); c.beginPath(); c.roundRect(42, 703, 456, 38, 8); c.clip(); c.fillStyle = GRN; c.fillRect(40, 701, 460 * h / 1000, 42); c.restore(); }); }
const strip = (c, D, n) => { shelf(c, LY, 44, 496); bask(c, 270, LY, 1.26, 'back'); bask(c, 270, LY, 1.26, 'front', { cut: 1 }); dotsAt(c, LY, D, n); };
const RUN = u => [u.m('l11', 0) + .25, Math.max(u.m('l11', 2) + .1, u.m('l11', 0) + 2.4)];
add({ id: 'simlow', lines: ['l11'], pre: .6, post: 2.1, sfx: s => { const [a, b] = RUN(s); return [['rise', Z(b - 1.2), .3], ...Array.from({ length: 5 }, (_, i) => ['tick', lerp(a, b, i / 5), .35]), ['ding', b + .1, .6]]; }, draw(c, u) {
  const t = u.t, [a, b] = RUN(u), p = clamp((t - a) / (b - a)), N = Math.round(1000 * p), h = Math.round(361 * p);
  big(c, t, { aim: 20, w: wob(t * 1.6), fan: 1, ways: storm(0, p), toss: { hx: HX - 6, hy: RY, hold: 1, fly: p > 0 && p < 1 ? [0, 1, 2].map(i => [17 + 6 * vdc(Math.floor(t * 2.2 + i / 3) * 3 + i), 0, (t * 2.2 + i / 3) % 1]) : [], down: [] }, boss: { mood: p < 1 ? 'smile' : 'worry' }, gran: { mood: 'smile' } }, () => { lens(c); strip(c, LOWD, p * 20.7); text(c, '점 하나는 약 50번', 270, 443, { s: 27, w: 900 });
    tally(c, N, h, A.pulse(t, b, .5)); const q = seg(t, b, b + .3); if (q > 0) alpha(c, q, () => { line(c, [[270, 696], [270, 748]], INK, 6); text(c, '절반', 316, 723, { s: 34, w: 900 }); }); }); } });
// 손 흔들림은 그대로 두고, 힘은 빼고 방향은 높이
add({ id: 'turn', lines: ['l12'], pre: .5, post: 1.1, sfx: s => [['pop', s.m('l12', 0), .6], ['slide', s.m('l12', 1), .5], ['rise', s.m('l12', 2) - .1, .3, .7]], draw(c, u) {
  const t = u.t, s = u.m('l12', 0), f = u.m('l12', 1), h = u.m('l12', 2), kf = seg(t, f, f + .7), kh = seg(t, h - .1, h + .8), d = lerp(20, 45, kh), v = lerp(12.35, 9.9, kf), w = wob(t * 1.2), g = 1 - seg(t, 0, .5);
  big(c, t, { aim: d, w, fan: 1, len: 66 * v / 12.35, ways: g > 0 ? storm(0, 1, g) : [], boss: { mood: kh > .5 ? 'happy' : 'think' } }, () => { alpha(c, g, () => { lens(c); strip(c, LOWD, 30); tally(c, 1000, 361, 0); }); if (t > .35) { const k = seg(t, .35, .8); alpha(c, k, () => { dirCard(c, 154, 546, 1, d, w); powCard(c, 398, 546, 1, v); }); } lab(c, 270, 712, '손 흔들림은 그대로', { s: pop(t, s), fs: 34, c: SUN }); }); } });
// 높이: 세 봉지가 거의 같은 자리에, 그리고 1000번 모두
const HT = u => { const a = u.m('l13', 0) + .1, z = u.m('l13', 2), g = clamp((z + .3 - a - 2.02) / 2, .6, 1.3); return [[a, 42, 1], [a + g, 48, 1], [a + 2 * g, 45, 1]]; }, RUNH = u => { const a = u.a('l14') + .15; return [a, Math.max(u.m('l14', 1) + .3, a + 1.8)]; };
add({ id: 'simhigh', lines: ['l13', 'l14'], pre: .5, gap: 1.1, post: 2, sfx: s => { const [a, b] = RUNH(s); return [...HT(s).flatMap(([a, d]) => [['whoosh', a, .4], ['pop', a + air(d, 1), .6]]), ...Array.from({ length: 5 }, (_, i) => ['tick', lerp(a, b, i / 5), .35]), ['tada', b + .1, .7]]; }, draw(c, u) {
  const t = u.t, L = HT(u), [a, b] = RUNH(u), p = clamp((t - a) / (b - a)), N = Math.round(1000 * p), T = toss(t, L), z = Math.max(u.m('l13', 2), L[2][0] + air(45, 1) + .4), ph = seg(t, a - .5, a - .1);
  if (p > 0 && p < 1) T.fly = [0, 1, 2].map(i => [42 + 6 * vdc(Math.floor(t * 1.6 + i / 3) * 3 + i), 1, (t * 1.6 + i / 3) % 1]); T.hold = Math.max(T.hold, seg(t, a - .5, a - .2));
  big(c, t, { toss: T, aim: 45, w: lean(t, L, 45, wob(t * 1.6)), fan: 1, len: 66 * 9.9 / 12.35, ways: [...L.map(([s, d]) => [d, 1, clamp((t - s) / air(d, 1)), GRN, 4]), ...storm(1, p)], boss: { mood: t > z ? 'happy' : 'smile' }, gran: { mood: t > b ? 'happy' : 'smile' } }, () => {
    lens(c); shelf(c, LY, 44, 496); c.save(); c.beginPath(); c.rect(36, 422, 468, 212); c.clip(); bask(c, 270, LY, 1.26, 'back'); c.save(); c.beginPath(); c.rect(36, 422, 468, LY + 4 - 422); c.rect(222, LY, 96, 90); c.clip(); if (ph < 1) T.down.forEach(([x, s], i) => alpha(c, clamp(1 - ph * 2), () => { const k = clamp(s / .38); sack(c, vx(x), LY + 70 - [26, 22, 0][i] - 235 * (1 - k * k), 80 / 66, { t, face: 'happy', rot: [-.3, .3, 0][i], sq: A.squash(s - .38, .1) }); })); c.restore(); bask(c, 270, LY, 1.26, 'front', { cut: ph > 0 ? 1 : 0 }); c.restore();
    if (ph > 0) { dotsAt(c, LY, HIGHD, p * 20.7); alpha(c, clamp(ph * 2 - 1), () => text(c, '점 하나는 약 50번', 270, 443, { s: 27, w: 900 })); tally(c, N, N, A.pulse(t, b, .5), ph); } const nr = pop(t, z) * (1 - seg(t, a - .85, a - .55));
    if (nr > 0) alpha(c, Math.min(1, nr), () => { const X = [vx(far(42, 1)), vx(10)]; for (const [cl, q] of [[INK, 7], [GRN, 3.6]]) for (const x of X) line(c, [[x, LY + 14], [x, 678]], cl, q); arrow(c, X[0] - 70, 659, X[0] - 6, 659, 1, GRN, 9); arrow(c, X[1] + 70, 659, X[1] + 6, 659, 1, GRN, 9); });
    lab(c, 270, 716, '거의 같은 자리', { s: nr, fs: 38, c: C.goldL }); }); } });

// ---------- 진짜 골목에서도 똑같이 ----------
const RT = u => { const q = u.m('l16', 1), a = u.m('l15', 1) + .1; return [[a, 46.6, 1], [Math.max(a + 2.1, q - air(43, 1)), 43, 1]]; };
add({ id: 'real', lines: ['l15', 'l16'], tr: 'push', pre: .5, gap: .6, post: 2.6, sfx: s => [['pop', s.m('l15', 0) - .1, .5], ...RT(s).flatMap(([a, d]) => [['whoosh', a - .05, .5], ['ding', a + air(d, 1) + .05, .6]]), ['pop', s.m('l16', 0), .5], ['cheer', RT(s)[1][0] + air(43, 1) + .3, .3]], draw(c, u) {
  const t = u.t, L = RT(u), T = toss(t, L), w0 = u.m('l16', 0), e2 = L[1][0] + air(43, 1), e1 = L[0][0] + air(46, 1), g = seg(t, e2 + .85, e2 + 1.55), w = lean(t, L, 45, wob(t * 1.6));
  // 할머니의 왼손: 올라와서, 바구니로 뻗고, 봉지를 위로 꺼내 가슴 옆으로 가져온다
  const PX = GX + GI * SS, PY = GY - 23 * SS, r1 = seg(t, e2 + .3, e2 + .5), r2 = seg(t, e2 + .5, e2 + .78), gu = seg(g, 0, .6), gs = seg(g, .4, 1), hxy = r2 <= 0 ? [PX - 40 * SS, PY + lerp(-50, -94, r1) * SS] : [lerp(lerp(PX - 40 * SS, BX + 3, r2), PX - 60 * SS, gs), lerp(lerp(PY - 94 * SS, RY + 1, r2), RY - 30, gu)];
  const GH = [(hxy[0] - PX) / SS, (hxy[1] - PY) / SS]; const dn = T.down; if (g > 0) T.down = dn.slice(1);
  yard(c, t, { toss: T, aim: 45, w, fan: 1, len: 53, ways: L.map(([s, d]) => [d, 1, clamp((t - s) / air(d, 1)), '#cfe6c8', 5]), boss: { mood: t > e1 ? 'happy' : 'smile' }, gran: { mood: t > e1 ? 'happy' : 'smile', handL: GH }, over: () => { if (r2 > 0) { if (g > 0) { c.save(); c.beginPath(); c.rect(0, 0, 540, RY + 3); c.clip(); sack(c, hxy[0] - 3, hxy[1] + 14, BS, { t, face: 'happy' }); c.restore(); } at(c, PX, PY, SS, 0, () => { const p = A.arm(c, -34, -106 - Math.sin(t * 2.1) * .65, ...GH, '#d9b27f', 1); circ(c, p[0], p[1], 10.5, C.skin, INK, 5); }); } if (t > e2) stars(c, BX - 24, RY - 26, t, e2, 34, 40); if (t < e2) stars(c, BX - 24, RY - 26, t, e1, 34, 40); } });
  const m0 = u.m('l15', 0), mk = pop(t, m0 - .1) * (1 - seg(t, u.a('l16') - .1, u.a('l16') + .2)); if (mk > 0) puffs(c, mk, [[138, 426, 7], [150, 396, 10], [168, 356, 13]]); if (mk > 0) at(c, 270, 214, mk, 0, () => { const S = .6, W = 540 * S, H = 262 * S; rect(c, -W / 2 - 18, -H / 2 - 18, W + 36, H + 36, 48, CREAM, INK, 6); c.save(); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 32); c.clip(); c.translate(-W / 2, -H / 2 - 392 * S); c.scale(S, S); yard(c, t, { sim: 1, toss: toss(t, [[m0 + .35, 45, 1]]), ways: [[45, 1, clamp((t - m0 - .35) / air(45, 1)), GRN, 6]], boss: { mood: 'smile' } }); c.restore(); });
  const k = pop(t, w0 - .1), G = pop(t, e2 + 1.5), ring = (x, k, f) => { if (k > 0) at(c, x, 188, k, 0, () => { circ(c, 0, 0, 114, CREAM, INK, 6); c.save(); c.beginPath(); c.arc(0, 0, 111, 0, TAU); c.clip(); f(); c.restore(); circ(c, 0, 0, 113, null, INK, 6); }); };
  if (k > 0) { leash(c, [HX + 12, RY - 28], [140, 296]); loupe(c, 140, 188, 114, k, 45, w); lab(c, 140, 304, '손 흔들림', { s: k, fs: 32, c: SUN }); }
  ring(402, G, () => { c.fillStyle = '#ffe3a6'; c.fillRect(-120, -120, 240, 240); who(c, 'granny', { x: 22, y: 236, s: 1.45, t, mood: 'happy', look: [-.5, .3], handL: [-50, -96], handR: [30, -72] }); sack(c, -54, 98, 1.05, { t, face: 'happy' }); circ(c, -52, 94, 15, C.skin, INK, 5); }); } });

// ---------- 이름 붙이기: 컴퓨터에서 먼저, 그다음 진짜로 ----------
add({ id: 'name', lines: ['l17'], tr: 'push', pre: .5, post: 2.7, sfx: s => [['whoosh', NT(s)[0], .4], ['whoosh', NT(s)[1], .4], ['tada', s.m('l17', 2), .9]], draw(c, u) {
  const t = u.t, [a, b] = NT(u), N = u.m('l17', 2), S = 484 / 540, H = 262 * S, up = 92 * (1 - seg(t, N - .5, N)), pane = (Y, sim, s0, veil) => { rect(c, 14, Y - 14, 512, H + 28, 18, sim ? '#7d6a5a' : C.woodL, INK, 6); c.save(); c.beginPath(); c.roundRect(28, Y, 484, H, 6); c.clip(); c.save(); c.translate(28, Y - 392 * S); c.scale(S, S); const T = toss(t, [[s0, 45, 1]]); yard(c, t, { sim, toss: T, aim: 45, w: wob(t * 1.3 + (sim ? 0 : 1)), fan: 1, len: 53, boss: { mood: T.down.length ? 'happy' : 'smile' }, gran: { mood: T.down.length ? 'happy' : 'smile' }, ways: [[45, 1, clamp((t - s0) / air(45, 1)), sim ? GRN : '#cfe6c8', 5]] }); c.restore(); if (veil > 0) alpha(c, veil, () => { c.fillStyle = '#f7f1e0'; c.fillRect(20, Y - 4, 500, H + 8); }); c.restore(); rect(c, 28, Y, 484, H, 6, null, INK, 4); };
  A.paper(c); c.save(); c.translate(0, -up); pane(258, 1, a, 0); pane(528, 0, b, .6 * (1 - seg(t, b - .7, b - .3)));
  lab(c, 270, 478, '컴퓨터로 미리', { fs: 30 }); lab(c, 270, 748, '진짜로', { fs: 30 }); c.restore();
  if (t > N) { const k = pop(t, N, .35); for (const x of [120, 420]) { line(c, [[x, 214], [x, 246]], INK, 13); line(c, [[x, 214], [x, 246]], C.woodL, 6); } at(c, 270, 140, k, 0, () => { rect(c, -252, -80, 504, 160, 20, C.goldL, INK, 6); text(c, '시뮬레이션', 0, -19, { s: 78, w: 900, c: CREAM, line: INK, lw: 16 }); text(c, '실제로 하기 전에 컴퓨터로 미리 해 보기', 0, 52, { s: 27, w: 900 }); }); } } });
function NT(u) { const a = u.m('l17', 1) - .1; return [a, u.m('l17', 2) + .5]; }

(window.QS ??= {})['12'] = { name: '손이 흔들려도 바구니에 넣을 수 있을까요?', lines, shots, words: '손이 흔들려도 바구니에 넣을 수 있을까요 던지는 방향 힘 조금씩 흔들림 크게 벌어짐 버림 거리 바구니 폭 위아래 도 번 가운데 점 하나는 약 절반 손 흔들림은 그대로 거의 같은 자리 월 화 수 시뮬레이션 실제로 하기 전에 컴퓨터로 미리 해 보기 진짜로 손은',
  music: [['intro_hook', 'goal', 'why'], ['think', 'why', 'waste'], ['night', 'waste', 'pc', { gain: .5 }], ['bright', 'pc', 'real', { gain: .7 }], ['warm', 'real', 'name'], ['outro', 'name', 'end']],
  poster: c => { yard(c, 3, { toss: { hx: HX + 8, hy: RY - 8, hold: 0, fly: [[45, 1, .42]], down: [] }, ways: [[45, 1, .42, '#cfe6c8', 5]], boss: { mood: 'happy' } }); title(c); } };
})();
(window.QS_TIME??={})["12"]={"l1":{"d":5.464,"m":[2.152,3.852,5.464],"k":[3.148,3.892],"e":"01588920796422515347384345555665532200000000228696497465300272353553752552310135770585552144313311213443034310"},"l2":{"d":6.574,"m":[2.155,4.556,6.574],"k":[0.015,4.596,5.921],"e":"024623757712357762116301144215766652000000001487800956007985444653543643313420233321100000002630099525676541344645401003433345520221"},"l3":{"d":3.203,"k":[1.439,2.114],"e":"04575543017872355566642100000234013114413330120141396912233144200"},"l4":{"d":3.268,"k":[0.015,2.412],"e":"058657726123201444934715531576534565267410000000178941468501565552"},"l5":{"d":4.71,"m":[2.601,4.71],"k":[0.015,2.641],"e":"01254442564044565503455420000000023869944557953454676100000345564454012224555140773333335213321"},"l6":{"d":3.019,"k":[1.482,1.729,2.1],"e":"0286594233475405776424569873003630043225445055464211343144310"},"l7":{"d":5.123,"m":[2.943,5.123],"k":[0.015,1.879,3.716,4.135],"e":"0760189155534688778995320000000022344423257798873464663257753200035683566641334252023446134476336520210"},"l8":{"d":4.767,"m":[2.504,4.767],"k":[0.015,2.544,4.04],"e":"034568688347345553330076133300234566655531200000000328976683064544400137940986610334223234210110"},"l9":{"d":6.975,"m":[3.949,6.975],"k":[2.199,3.989,5.936],"e":"01367238998510000000012284444456887420000000224317700356523364043325333343233754100000003931630676955622623523778653100455298157622111112320"},"l10":{"d":4.208,"m":[2.529,4.208],"k":[0.012,1.748,2.569],"e":"0264973265474362467774100001319687814389482435677643134266553102336656368532255223200"},"l11":{"d":3.85,"m":[2.192,3.85],"k":[0.015,1.475,2.232],"e":"07810393656533456567630000000047426821965433303475693241138344244234331231120"},"l12":{"d":5.674,"m":[3.117,5.674],"k":[1.734,3.157,4.467],"e":"046799677657897310000000134436316306903656443564433511210577763100000133355108832442000000254610230036853336212420"},"l13":{"d":5.726,"m":[2.867,5.726],"k":[0.015,2.288,3.937],"e":"0799668203943200430155555653233320000000014544544325559505543200000000678433550115430120028835122001324142213321121"},"l14":{"d":2.973,"k":[0.372,2.153],"e":"015993743242268342310233210000000137514347741235242213420110"},"l15":{"d":4.652,"m":[2.727,4.652],"k":[0.614,2.767],"e":"0178893233542445428915443330344334430132112025412023345884310000028301810268912532632233314520"},"l16":{"d":4.652,"m":[2.627,4.652],"k":[0.985,3.465],"e":"0358749448877777655225846857542274553442640466764100008953375147144486221420055938422233134200"},"l17":{"d":6.588,"m":[2.068,4.717,6.588],"k":[0.617,2.108,4.757],"e":"055640036788746584049499454055264225345777532100000001732550397863553665817725218722155554333331243424554866544655351010024455312310"}};
