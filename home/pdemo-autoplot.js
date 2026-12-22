/* AutoPlot Excel→Word 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, PyQt + Excel·Word) 화면을 단순하게 다시 그린 것입니다.
   예제 = 합성 데이터만(회사·실제 기기 데이터 없음): 난수 위상 정현파 합으로 만든 바닥 가속도(20 s, dt 0.005 s)
   → SSE FRS(감쇠비 3 %), 캐비닛 모드(16.2 Hz) 를 거친 노드 IERS 4개, 시험 IERS(15 Hz 시험체) 를 브라우저에서 직접 계산합니다.
   RRS = FRS 를 ±15 % 넓힌 Envelope × 1.10 (FRS 이상, 보수성), New RRS = 1.10 × RRS × max(1, 해석/시험 비율 ±15 % 확장) */
PDEMO.register('autoplot', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1100, H = 690;
  /* 원래 화면(hero 그림 900×731) 좌표 → 가상 화면 좌표 */
  const sx = x => Math.round(x * 1.2 + 16), sy = y => Math.round(30 + (y - 14) * .93);
  const R = (x, y, w, h) => `left:${sx(x)}px;top:${sy(y)}px;width:${Math.round(w * 1.2)}px;height:${Math.round(h * .93)}px`;
  const ctr = (x, y, w, h) => [sx(x) + w * .6, sy(y) + h * .465];

  /* ── 합성 데이터 계산 ───────────────────────────────── */
  const DT = .005, NT = 4001, ZS = .03;                     // 20 s, SSE 감쇠비 3 %
  const F = []; for (let i = 0; i < 91; i++) F.push(.5 * Math.pow(100, i / 90));   // 0.5~50 Hz, 로그 간격 91점
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const lor = (f, f0, z) => 1 / Math.sqrt((1 - (f / f0) ** 2) ** 2 + (2 * z * f / f0) ** 2);
  function floorAcc(seed, sh, pga) {
    const r = rng(seed), K = 260, a = new Float64Array(NT);
    for (let k = 0; k < K; k++) { const f = .3 * Math.pow(110, k / (K - 1)), A = sh(f) * Math.sqrt(f * Math.log(110) / (K - 1)), ph = r() * 6.2832, w = 2 * Math.PI * f * DT;
      for (let n = 0; n < NT; n++) a[n] += A * Math.sin(w * n + ph) }
    let m = 0; for (let n = 0; n < NT; n++) { const t = n * DT, e = t < 2 ? (t / 2) ** 2 : t < 13 ? 1 : Math.exp(-(t - 13) * .45); a[n] *= e; m = Math.max(m, Math.abs(a[n])) }
    for (let n = 0; n < NT; n++) a[n] *= pga / m; return a;
  }
  /* SDOF 절대가속도 응답(선형 보간 하중의 정확해, Nigam-Jennings) */
  function sdof(a, f, z) {
    const w = 2 * Math.PI * f, q = Math.sqrt(1 - z * z), wd = w * q, e = Math.exp(-z * w * DT), s = Math.sin(wd * DT), c = Math.cos(wd * DT), k = w * w, h = DT;
    const A = e * (z / q * s + c), B = e * s / wd, C = (2 * z / (w * h) + e * (((1 - 2 * z * z) / (wd * h) - z / q) * s - (1 + 2 * z / (w * h)) * c)) / k, D = (1 - 2 * z / (w * h) + e * ((2 * z * z - 1) / (wd * h) * s + 2 * z / (w * h) * c)) / k;
    const A1 = -e * w / q * s, B1 = e * (c - z / q * s), C1 = (-1 / h + e * ((w / q + z / (h * q)) * s + c / h)) / k, D1 = (1 - e * (z / q * s + c)) / (k * h);
    let u = 0, v = 0; const o = new Float64Array(NT);
    for (let n = 0; n < NT - 1; n++) { const p0 = -a[n], p1 = -a[n + 1], u1 = A * u + B * v + C * p0 + D * p1; v = A1 * u + B1 * v + C1 * p0 + D1 * p1; u = u1; o[n + 1] = -(2 * z * w * v + k * u) }
    return o;
  }
  const sm = y => y.map((v, i) => i && i < y.length - 1 ? (y[i - 1] + 2 * v + y[i + 1]) / 4 : v);
  const rs = a => sm(F.map(f => { const o = sdof(a, f, ZS); let m = 0; for (let n = 0; n < NT; n++) { const x = o[n] < 0 ? -o[n] : o[n]; if (x > m) m = x } return m }));
  const broad = Y => F.map(f => { let m = 0; F.forEach((g, j) => { if (g >= f / 1.15 && g <= f * 1.15 && Y[j] > m) m = Y[j] }); return m });   // ±15 % 확장
  const mix = (af, ac, p) => { const o = new Float64Array(NT); for (let n = 0; n < NT; n++) o[n] = af[n] + p * (ac[n] - af[n]); return o };
  /* 수평(X): 바닥 모드 3.0·8.5 Hz, PGA 0.5 G / 수직(Z): 12 Hz, PGA 0.35 G */
  const afx = floorAcc(7, f => f * f / (1 + f * f) / (1 + (f / 30) ** 3) * (lor(f, 3, .15) + .9 * lor(f, 8.5, .15) + .35), .5);
  const afz = floorAcc(11, f => f * f / (4 + f * f) / (1 + (f / 40) ** 3) * (lor(f, 12, .2) + .4), .35);
  const FRS = rs(afx), FRSZ = rs(afz);
  const RRS = broad(FRS).map(v => v * 1.1), RRSZ = broad(FRSZ).map(v => v * 1.1);           // RRS ≥ FRS
  const acab = sdof(afx, 16.2, .04);                                                       // 해석 캐비닛 모드
  const NODES = [9, 30, 51, 72], PART = [1, .86, .72, .58];
  const IERS = PART.map(p => rs(mix(afx, acab, p)));
  const TEST = rs(mix(afx, sdof(afx, 14.8, .05), .97));                                    // 시험체(조금 더 유연)
  let AMAX = 0; PART.forEach(p => { const a = mix(afx, acab, p); for (let n = 0; n < NT; n++) AMAX = Math.max(AMAX, Math.abs(a[n])) });
  /* [1] IERS/RRS 최대 비율 */
  const nodeMax = IERS.map(Y => { let m = 0, im = 0; Y.forEach((v, i) => { if (v / RRS[i] > m) { m = v / RRS[i]; im = i } }); return [m, im] });
  const R1 = nodeMax[0];
  /* [2] 해석/시험 비율과 Peak */
  const RT = IERS[0].map((v, i) => v / TEST[i]);
  let R2 = [0, 0]; RT.forEach((v, i) => { if (v > R2[0]) R2 = [v, i] });
  /* [3] New RRS = 1.10 × RRS × max(1, 비율 ±15 % 확장) */
  const RB = broad(RT.map(v => Math.max(1, v)));
  const NEW = RRS.map((v, i) => 1.1 * v * RB[i]), NEWZ = RRSZ.map(v => 1.1 * v);
  const fN = f => f.toFixed(2);

  /* ── 시간표(초) ─────────────────────────────────── */
  const T = 19;
  const tm = { load: .9, xin: [1.05, 1.45], tabs: [1.7, 3.2], xout: [3.45, 3.85], st: [3.7, 4.7], sse: 4.9, log: 5.5, run: 6.2, busy: [6.35, 7.25], win: [7.2, 7.6],
    fig: [[7.7, 9.1], [9.6, 10.9], [12.1, 13.3], [13.6, 14.6]], scr: [11.4, 12.0], wx: 16.3, wout: [16.4, 16.8], reset: 17.4 };
  const BX = [32, 410, 118, 35], BRUN = [630, 670, 125, 35], BRST = [760, 670, 120, 35];
  const pX = ctr(...BX), pRun = ctr(...BRUN), pRst = ctr(...BRST), pSse = [sx(36) + 6, sy(110) + 9], pLog = [sx(476) + 6, sy(110) + 9];
  const WD = { x: 24, y: 38, w: 1052, h: 640 }, pWx = [WD.x + WD.w - 22, WD.y + 14];
  const cursor = [[0, ...pRst], [.15, ...pRst], [.85, ...pX], [1.3, ...pX], [1.9, 650, 330], [4.3, 650, 330], [4.8, ...pSse], [5.0, ...pSse], [5.4, ...pLog], [5.65, ...pLog],
    [6.1, ...pRun], [6.7, ...pRun], [7.9, 560, 430], [11.2, 560, 430], [11.45, 560, 450], [12.0, 560, 450], [15.8, 560, 450], [16.25, ...pWx], [16.7, ...pWx], [17.3, ...pRst], [19, ...pRst]];
  const clicks = [[tm.load, '#ap-bx'], [tm.sse, '#ap-sse'], [tm.log, '#ap-rlog'], [tm.run, '#ap-run'], [tm.wx, '#ap-wx'], [tm.reset, '#ap-rst']];

  /* ── 상태창 로그(색: c 하늘, y 노랑, g 초록, w 흰색) ─────────────── */
  const LOG = [
    [1.3, 'c', '------------------------------------------', null], [1.3, 'c', '[Data integrity check]', '[데이터 무결성 검사 시작]'],
    [1.5, 'y', '[Run] Starting Excel in the background...', '[진행] Excel 프로그램을 백그라운드에서 준비 중입니다...'],
    [1.75, 'y', '[Run] Checking required sheets (time, freq, ...)...', '[진행] 필수 시트(time, freq 등) 존재 여부를 확인하는 중입니다...'],
    [2.15, 'g', '[Pass] Time sheet structure OK', '[Pass] Time 시트 데이터 구조 일치'], [2.4, 'g', '[Pass] Freq sheet structure OK', '[Pass] Freq 시트 데이터 구조 일치'],
    [2.65, 'g', '[Pass] Time–Freq node count match', '[Pass] Time-Freq 상호 노드 개수 일치'],
    [2.9, 'w', `[Info] Max acceleration : ${AMAX.toFixed(2)} G`, `[Info] 최대 가속도 : ${AMAX.toFixed(2)} G`],
    [3.1, 'g', "[Info] 'RRS' sheet found", "[Info] 'RRS' 시트 인식됨"],
    [3.3, 'g', '[Info] RRS check -> Vertical: Z / Horizontal: X, Y', '[Info] RRS 비교 판별 -> Vertical: Z 방향 / Horizontal: X, Y 방향'],
    [3.55, 'g', "[Info] 'test_x, y, z' sheets found", "[Info] 'test_x, y, z' 시트 인식됨"],
    [3.8, 'g', '[Info] Groups loaded (analysis: 3, test mapping: 3)', '[Info] 통합 그룹 정보 로드 완료 (해석 그룹: 3개, 시험 매핑: 3개)'],
    [4.1, 'g', '[Pass] Test IERS and group count verified', '[Pass] 시험 IERS 데이터 및 그룹 개수 검증 완료'],
    [6.3, 'c', '------------------------------------------', null], [6.3, 'c', '[Run]', '[실행]'],
    [6.45, 'y', '[Run] Drawing charts in Excel... [1] IERS & RRS', '[진행] Excel에서 그래프를 그리는 중입니다... [1] IERS & RRS'],
    [6.75, 'y', '[Run] [2] Test IERS vs Analysis IERS', '[진행] [2] 시험 IERS vs 해석 IERS'],
    [6.95, 'y', '[Run] [3] Original RRS vs New RRS', '[진행] [3] Original RRS vs New RRS'],
    [7.15, 'y', '[Run] Pasting charts into Word...', '[진행] Word 문서에 그래프를 붙여넣는 중입니다...'],
    [7.6, 'g', '[Done] Word report created (4 charts)', '[완료] Word 문서 작성 완료 (그래프 4개)']];
  const STV = () => [['iers_sse.xlsx', 'g'], [L('12', '12 개'), 'g'], [L('20.00 s', '20.00 초'), 'g'], ['50 Hz', 'g'], [L('Default', '기본 서식'), 'c'], [L('Default', '기본 서식'), 'c'], [L('Yes', '네'), 'g'], [L('3', '3 개'), 'g']];

  /* ── Excel 차트 모양 그래프(캔버스 418×300, 2배 해상도) ─────────────── */
  const CW = 418, CH = 340, ax = { l: 56, r: 406, t: 38, b: 256 };
  const XT = [.5, 1, 2, 5, 10, 20, 50], YT = [.02, .05, .1, .2, .5, 1, 2, 5, 10, 20];
  const FONT = s => `${s}px Calibri,Carlito,"Segoe UI","Noto Sans KR",Arial,sans-serif`;
  const lx = f => ax.l + Math.log(f / .5) / Math.log(100) * (ax.r - ax.l);
  function chart(g, o, fr, lab) {
    const yr = o.yr, ly = v => ax.b - Math.log(v / yr[0]) / Math.log(yr[1] / yr[0]) * (ax.b - ax.t);
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, CW, CH);
    if (fr <= 0) return;
    g.strokeStyle = '#d9d9d9'; g.lineWidth = .8; g.fillStyle = '#595959'; g.font = FONT(12); g.textAlign = 'center';
    for (const f of XT) { g.beginPath(); g.moveTo(lx(f), ax.t); g.lineTo(lx(f), ax.b); g.stroke(); g.fillText(String(f), lx(f), ax.b + 17) }
    g.textAlign = 'right';
    for (const v of YT) if (v >= yr[0] * .999 && v <= yr[1]) { g.beginPath(); g.moveTo(ax.l, ly(v)); g.lineTo(ax.r, ly(v)); g.stroke(); g.fillText(String(v), ax.l - 6, ly(v) + 3.5) }
    g.strokeStyle = '#bfbfbf'; g.beginPath(); g.moveTo(ax.l, ax.b); g.lineTo(ax.r, ax.b); g.stroke();
    g.textAlign = 'center'; g.font = FONT(15.5); g.fillText(o.title, (ax.l + ax.r) / 2, 22);
    g.font = FONT(12.5); g.fillText('Frequency (Hz)', (ax.l + ax.r) / 2, ax.b + 37);
    g.save(); g.translate(14, (ax.t + ax.b) / 2); g.rotate(-Math.PI / 2); g.fillText('Acceleration (G)', 0, 0); g.restore();
    /* 범례 */
    g.font = FONT(10.5); const ws = o.s.map(s => 20 + g.measureText(s.name).width + 10); let x0 = (CW - ws.reduce((a, b) => a + b, 0)) / 2; const yl = ax.b + 62;
    o.s.forEach((s, i) => { g.strokeStyle = s.c; g.lineWidth = s.w; g.setLineDash(s.d || []); g.beginPath(); g.moveTo(x0, yl); g.lineTo(x0 + 16, yl); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#595959'; g.textAlign = 'left'; g.fillText(s.name, x0 + 20, yl + 3.5); x0 += ws[i] });
    /* 곡선: 0.5 Hz 부터 fr 비율만큼 */
    const fm = .5 * Math.pow(100, fr);
    g.save(); g.beginPath(); g.rect(ax.l, ax.t - 4, ax.r - ax.l, ax.b - ax.t + 4); g.clip(); g.lineJoin = 'round';
    for (const s of o.rev ? [...o.s].reverse() : o.s) { g.strokeStyle = s.c; g.lineWidth = s.w; g.setLineDash(s.d || []); g.beginPath();
      for (let i = 0; i < F.length; i++) { let f = F[i], v = s.y[i];
        if (f > fm) { const u = Math.log(fm / F[i - 1]) / Math.log(f / F[i - 1]); f = fm; v = Math.exp(Math.log(s.y[i - 1]) * (1 - u) + Math.log(v) * u); g.lineTo(lx(f), ly(v)); break }
        i ? g.lineTo(lx(f), ly(v)) : g.moveTo(lx(f), ly(v)) }
      g.stroke() }
    g.restore(); g.setLineDash([]);
    /* 비율 표시: 검은 세로선 + ×값 */
    if (lab) for (const b of o.lab) { const x = lx(F[b.i]); g.strokeStyle = '#000'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, ly(b.lo)); g.lineTo(x, ly(b.hi)); g.stroke();
      g.fillStyle = '#000'; g.font = 'bold ' + FONT(12.5); g.textAlign = 'left'; g.fillText('×' + b.r.toFixed(2), x + 5, ly(b.hi) - 3) }
  }
  const BL = ['#264478', '#4472c4', '#7f9fd9', '#b4c7e7'];
  const FIG = [
    { title: 'Group 2 - X Direction', yr: [.04, 12], s: [...IERS.map((y, i) => ({ y, c: BL[i], w: 1.6, name: `SSE ${NODES[i]} (X)` })), { y: RRS, c: '#ff0000', w: 2.2, d: [7, 4], name: 'RRS (X)' }],
      lab: [{ i: R1[1], lo: RRS[R1[1]], hi: IERS[0][R1[1]], r: R1[0] }] },
    { title: 'Group 2 - X Direction', yr: [.04, 12], s: [{ y: IERS[0], c: '#0000ff', w: 2, name: 'SSE 9 (X)' }, { y: TEST, c: '#ff0000', w: 2, name: 'S2 (CH4)' }], rev: 1,
      lab: [{ i: R2[1], lo: TEST[R2[1]], hi: IERS[0][R2[1]], r: R2[0] }] },
    { title: 'Original RRS vs New RRS (X)', yr: [.04, 6], s: [{ y: RRS, c: '#808080', w: 2.2, d: [7, 4], name: 'Original RRS (X)' }, { y: NEW, c: '#ff0000', w: 2.2, name: 'New RRS (X)' }],
      lab: [{ i: R2[1], lo: RRS[R2[1]] * 1.1, hi: NEW[R2[1]], r: R2[0] }] },
    { title: 'Original RRS vs New RRS (Z)', yr: [.015, 6], s: [{ y: RRSZ, c: '#808080', w: 2.2, d: [7, 4], name: 'Original RRS (Z)' }, { y: NEWZ, c: '#ff0000', w: 2.2, name: 'New RRS (Z)' }], lab: [] }];
  /* Word 쪽 글자 */
  const lo = F[R2[1]] / 1.15, hi = F[R2[1]] * 1.15;
  const PG = () => [
    { h: ['==== [1] Analysis IERS &amp; RRS ====', 'Group No. 2 - Analysis IERS &amp; RRS'],
      b: NODES.map((n, i) => L(`- [Above criterion 1.0] Group: 2, Dir.: X, IERS: ${n} (max ratio: ${fN(nodeMax[i][0])})`, `- [허용기준 1.0 초과] 그룹: 2, 방향: X, IERS 이름: ${n} (최대 배율: ${fN(nodeMax[i][0])}배)`)) },
    { h: ['==== [2] Test IERS vs Analysis IERS ====', 'Group No. 2 - Sensor S2'],
      b: [L(`- [Above criterion 1.0] Group: 2, Dir.: X, Sensor: S2 (${F[R2[1]].toFixed(1)} Hz, ratio: ${fN(R2[0])})`, `- [허용기준 1.0 초과] 그룹: 2, 방향: X, 센서: S2 (${F[R2[1]].toFixed(1)} Hz, 배율: ${fN(R2[0])}배)`)] },
    { h: ['==== [3] Original RRS vs New RRS ====', 'X Direction'],
      b: [L(`- Peak ${F[R2[1]].toFixed(1)} Hz (×${fN(R2[0])}) → ${lo.toFixed(1)}–${hi.toFixed(1)} Hz (±15 %), +10 % margin`, `- Peak ${F[R2[1]].toFixed(1)} Hz (×${fN(R2[0])}) → ${lo.toFixed(1)}~${hi.toFixed(1)} Hz (±15 %) 확장, 여유 +10 %`)] },
    { h: ['', 'Z Direction'], b: [L('- Test IERS ≥ Analysis IERS → +10 % margin only', '- 시험 IERS ≥ 해석 IERS → 여유 +10 %만 적용')] }];

  function html() {
    const lab = (x, y, s, ex = '') => `<div class="ab" style="left:${sx(x)}px;top:${sy(y)}px;${ex}">${s}</div>`;
    const grp = (x, y, w, h) => `<div class="autoplot-g" style="${R(x, y, w, h)}"></div>`;
    const rd = (id, x, y, s) => `<div class="autoplot-rd" id="${id}" style="left:${sx(x)}px;top:${sy(y)}px"><i></i>${s}</div>`;
    const qb = (id, b, s, ex = '') => `<div class="qb ${ex}" id="${id}" style="${R(...b)}">${s}</div>`;
    const yes = L('Yes', '네'), no = L('No', '아니요');
    const stl = [L('Excel file', 'Excel 파일 선택됨'), L('IERS points', 'IERS Point 개수'), L('Max time', '최대 시간'), L('Max frequency', '최대 주파수'), L('Time chart format', '시간이력 그래프 서식 상태'), L('Freq. chart format', '주파수이력 그래프 서식 상태'), L('Grouping', '그룹화 여부'), L('Groups found', '인식된 그룹 수')];
    const tabs = ['time_x', 'time_y', 'time_z', 'freq_x', 'freq_y', 'freq_z', 'test_x', 'test_y', 'test_z', 'RRS', 'Group'];
    const pg = PG();
    const page = (i, x, y) => `<div class="autoplot-pg" style="left:${x}px;top:${y}px"><div class="autoplot-ph" data-p="${i}"><div>${pg[i].h[0] || '&nbsp;'}</div><div>${pg[i].h[1]}</div></div>
      <canvas class="autoplot-cv" width="${CW * 2}" height="${CH * 2}" style="width:${CW}px;height:${CH}px"></canvas><div class="autoplot-bl" data-b="${i}">${pg[i].b.map(s => `<div>${s}</div>`).join('')}</div></div>`;
    return `<style>
.pdg .autoplot-g{position:absolute;border:1px solid #3a3a3a}
.pdg .autoplot-rd{position:absolute;display:flex;align-items:center;gap:9px;font-size:13px;white-space:nowrap}
.pdg .autoplot-rd i{width:14px;height:14px;border-radius:50%;border:1px solid #444;background:#fff;flex:none}
.pdg .autoplot-rd.on i{background:radial-gradient(circle,#222 0 3.4px,#fff 4px)}
.pdg .autoplot-in{position:absolute;background:#fff;border:1px solid #7a7a7a;padding:6px 6px;font-size:13px}
.pdg .autoplot-sl{position:absolute;background:#fff;border:1px solid #3a3a3a;padding:7px 8px;font-size:13px;white-space:nowrap;overflow:hidden}
.pdg .autoplot-sv{position:absolute;background:#000;font-weight:700;font-size:13.5px;padding:8px 8px;white-space:nowrap;overflow:hidden}
.pdg .autoplot-sv.g{color:#2bff4a}.pdg .autoplot-sv.c{color:#2fb8ff}
.pdg .autoplot-log{position:absolute;background:#000;padding:8px 8px;font-size:12px;font-weight:700;line-height:1.42;overflow:hidden}
.pdg .autoplot-log div{word-break:keep-all;overflow-wrap:anywhere}
.pdg .autoplot-log .c{color:#2fd0ff}.pdg .autoplot-log .y{color:#ffff3c}.pdg .autoplot-log .g{color:#2bff4a}.pdg .autoplot-log .w{color:#fff}
.pdg .qb.autoplot-run{background:linear-gradient(#ffd8b0,#fcc795);border-color:#d49a62}
.pdg .xl .autoplot-tabs{position:absolute;left:0;right:0;bottom:0;height:26px;background:#f3f3f3;border-top:1px solid #d6d6d6;display:flex;padding-left:30px;font-size:10.5px}
.pdg .xl .autoplot-tabs span{width:50px;text-align:center;line-height:25px;color:#444;border-right:1px solid #ddd;transition:background .15s}
.pdg .xl .autoplot-tabs span.act{background:#fff;color:#1e6b3a;font-weight:700;box-shadow:inset 0 -2px #2f7a4f}
.pdg .xl .autoplot-tabs span.ok{background:#d6f0dd;color:#1e6b3a}
.pdg .xl .autoplot-tabs span.ok::before{content:"✓"}
.pdg .autoplot-wd{position:absolute;background:#e6e6e6;border:1px solid #8c8c8c;box-shadow:0 18px 40px -12px #0007;overflow:hidden;z-index:10}
.pdg .autoplot-wt{height:28px;background:#2b579a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12.5px;position:relative}
.pdg .autoplot-wt .wb{position:absolute;right:0;top:0;bottom:0;display:flex}
.pdg .autoplot-wt .wb span{width:44px;display:grid;place-items:center}
.pdg .autoplot-wt .wb span.press{background:#c42b1c}
.pdg .autoplot-wm{height:30px;background:#f3f3f3;border-bottom:1px solid #d0d0d0;display:flex;align-items:center;gap:34px;padding-left:18px;font-size:12.5px;color:#333}
.pdg .autoplot-wa{position:absolute;left:0;right:0;top:58px;bottom:0;overflow:hidden}
.pdg .autoplot-pg{position:absolute;width:486px;height:600px;background:#fff;border:1px solid #cfcfcf;padding:24px 34px;font-family:Calibri,Carlito,"Segoe UI","Malgun Gothic","Noto Sans KR",sans-serif;font-size:12px;color:#111}
.pdg .autoplot-ph div{height:20px;white-space:nowrap;font-size:12.5px}.pdg .autoplot-ph div+div{margin-bottom:6px}
.pdg .autoplot-bl{margin-top:6px;font-size:12px;line-height:19px;white-space:nowrap}
.pdg .autoplot-ph,.pdg .autoplot-bl{transition:opacity .25s}
</style>
    <div class="tb"><span class="ic"></span>AutoPlot<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
    ${lab(25, 48, L('1. Load case', '1. 지진하중 선택'))}${lab(165, 48, L('2. Accel. unit', '2. 가속도 단위 선택'))}${lab(305, 48, L('3. Test vs analysis IERS', '3. 시험과 해석 IERS 비교'))}${lab(465, 48, L('4. Graph scale', '4. 그래프 선택'))}
    ${grp(20, 70, 130, 62)}${grp(160, 70, 120, 62)}${grp(300, 70, 140, 62)}${grp(460, 70, 150, 62)}
    ${rd('ap-obe', 32, 80, 'OBE')}${rd('ap-sse', 32, 110, 'SSE')}${rd('ap-g', 172, 80, '[G]')}${rd('ap-ms', 172, 110, '[m/s^2]')}${rd('ap-ty', 312, 80, yes)}${rd('ap-tn', 312, 110, no)}${rd('ap-lin', 472, 80, 'Linear')}${rd('ap-rlog', 472, 110, 'Log')}
    ${lab(25, 160, L('5. Group IERS (accel. sensors)', '5. IERS 그룹화 여부 선택 (가속도 센서)'))}${lab(305, 160, L('8. Predicted test with New RRS vs predicted analysis', '8. NewRRS 적용된 예측 내진시험 vs 예측 내진해석'))}
    ${grp(20, 185, 260, 65)}${grp(300, 185, 310, 65)}
    ${rd('ap-5y', 32, 194, L('Yes (X, Y, Z graphs per group)', '네 (그룹마다 X,Y,Z 그래프 생성)'))}${rd('ap-5n', 32, 224, L('No (one graph per node)', '아니요 (각 노드마다 그래프를 생성)'))}${rd('ap-8y', 312, 194, yes)}${rd('ap-8n', 312, 224, no)}
    ${lab(25, 270, L('6. Compare analysis RRS &amp; IERS', '6. 해석 RRS와 해석 IERS 비교 여부 선택'))}${grp(20, 297, 260, 63)}${rd('ap-6y', 32, 305, yes)}${rd('ap-6n', 32, 335, no)}
    ${lab(25, 378, L('7. IERS data', '7. IERS 데이터 선택'))}${grp(20, 405, 260, 50)}${qb('ap-bx', BX, L('Load Excel', 'Excel 가져오기'))}${qb('ap-bn', [160, 410, 110, 35], L('New Form', '새로 양식 만들기'))}
    ${lab(25, 478, L('(Optional)', '(선택사항)'))}${grp(20, 505, 260, 205)}
    ${lab(30, 520, L('Time chart format', '시간이력 그래프 서식'))}${qb('ap-f1', [170, 510, 100, 35], L('Load format', '서식 가져오기'))}
    ${lab(30, 568, L('Freq. chart format', '주파수이력 그래프 서식'))}${qb('ap-f2', [170, 560, 100, 35], L('Load format', '서식 가져오기'))}
    ${lab(30, 618, L('Excel chart width (W)', 'Excel 그래프 너비 (W)'))}<div class="autoplot-in" style="${R(170, 610, 60, 32)}">16.86</div>${lab(232, 618, 'cm')}
    ${lab(30, 668, L('Plot area height (H)', '그래프 그림영역 높이 (H)'))}<div class="autoplot-in" style="${R(170, 660, 60, 32)}">6.0</div>${lab(232, 668, 'cm')}
    ${lab(305, 270, L('Status', '상태창'))}${grp(300, 297, 310, 413)}
    ${stl.map((s, i) => `<div class="autoplot-sl" style="${R(310, 310 + 50 * i, 170, 40)}">${s}</div><div class="autoplot-sv" id="ap-v${i}" style="${R(490, 310 + 50 * i, 110, 40)}"></div>`).join('')}
    ${lab(755, 42, 'Ver. 4.4', 'font-size:14px')}${qb('ap-info', [820, 20, 50, 35], L('Info', '정보'))}
    <div class="autoplot-log" id="ap-logp" style="${R(630, 70, 250, 585)}"></div>
    ${qb('ap-run', BRUN, L('Run', '실행'), 'autoplot-run')}${qb('ap-rst', BRST, L('Reset', '초기화'))}
    <div class="busy" id="ap-busy" style="left:${sx(300) + 20}px;top:${sy(330)}px;width:330px"><b>Excel</b> → ${L('drawing charts…', '그래프 생성 중…')}<div class="bar"><i id="ap-busyb"></i></div></div>
    <div class="xl" id="ap-xl" style="left:330px;top:110px;width:600px;height:412px"><div class="xt"><i></i>iers_sse.xlsx</div>
      <div class="xc xh" style="top:30px;left:0"><span style="width:30px"></span>${'ABCDE'.split('').map(c => `<span style="width:96px">${c}</span>`).join('')}<span style="width:90px">F</span></div>
      ${Array.from({ length: 15 }, (_, r) => `<div class="xc" style="top:${52 + r * 22}px;left:0"><span style="width:30px">${r + 1}</span>${[0, 1, 2, 3, 4].map(c => `<span style="width:96px;text-align:${r ? 'right' : 'center'}">${r ? (c ? IERS[c - 1][r - 1].toFixed(3) : F[r - 1].toFixed(2)) : (c ? NODES[c - 1] : 'Hz')}</span>`).join('')}</div>`).join('')}
      <div class="autoplot-tabs">${tabs.map((s, i) => `<span${i === 3 ? ' class="act"' : ''}>${s}</span>`).join('')}</div></div>
    <div class="autoplot-wd" id="ap-wd" style="left:${WD.x}px;top:${WD.y}px;width:${WD.w}px;height:${WD.h}px">
      <div class="autoplot-wt">AutoPlot output - Word<span class="wb"><span>—</span><span>☐</span><span id="ap-wx">✕</span></span></div>
      <div class="autoplot-wm">${['File', 'Home', 'Insert', 'Layout', 'References', 'Review', 'View'].map(s => `<span>${s}</span>`).join('')}</div>
      <div class="autoplot-wa"><div id="ap-wsc" style="position:absolute;left:0;top:0;width:100%">${page(0, 27, 14)}${page(1, 539, 14)}${page(2, 27, 632)}${page(3, 539, 632)}</div></div></div>`;
  }
  let E = {}, last = {};
  function mount(gui) {
    const q = s => gui.querySelector(s), qa = s => [...gui.querySelectorAll(s)];
    E = { v: [0, 1, 2, 3, 4, 5, 6, 7].map(i => q('#ap-v' + i)), log: q('#ap-logp'), busy: q('#ap-busy'), busyb: q('#ap-busyb'), xl: q('#ap-xl'), tabs: qa('#ap-xl .autoplot-tabs span'),
      wd: q('#ap-wd'), wsc: q('#ap-wsc'), cv: qa('.autoplot-cv').map(c => c.getContext('2d')), ph: qa('.autoplot-ph'), bl: qa('.autoplot-bl'),
      rd: { obe: q('#ap-obe'), sse: q('#ap-sse'), lin: q('#ap-lin'), log: q('#ap-rlog'), on: ['#ap-g', '#ap-ty', '#ap-5y', '#ap-8n', '#ap-6y'].map(q) } };
    E.rd.on.forEach(e => e.classList.add('on')); last = {};
  }
  const set = (k, v, fn) => { if (last[k] !== v) { last[k] = v; fn(v) } };
  function render(t) {
    const cl = t >= tm.reset;
    /* 라디오: 처음 OBE·Linear → SSE·Log */
    const sse = !cl && t >= tm.sse + .05, lg = !cl && t >= tm.log + .05;
    set('sse', sse, v => { E.rd.sse.classList.toggle('on', v); E.rd.obe.classList.toggle('on', !v) });
    set('lg', lg, v => { E.rd.log.classList.toggle('on', v); E.rd.lin.classList.toggle('on', !v) });
    /* 입력 Excel 창: 들어옴 → 시트 탭 차례로 확인 → 나감 */
    const in1 = ease(span(t, ...tm.xin)), out1 = ease(span(t, ...tm.xout)), op = in1 * (1 - out1);
    E.xl.style.opacity = op; E.xl.style.transform = `translate(${(1 - in1) * 60}px,${out1 * 40}px)`; E.xl.style.visibility = op > 0 ? 'visible' : 'hidden';
    const nt = Math.floor(span(t, ...tm.tabs) * 11.999);
    set('tabs', t >= tm.tabs[0] ? nt + 1 : 0, v => E.tabs.forEach((e, i) => e.classList.toggle('ok', i < v)));
    /* 상태창 값 */
    const ns = cl ? 0 : Math.floor(span(t, ...tm.st) * 8.999) + (t >= tm.st[0] ? 1 : 0);
    set('st', ns + L('e', 'k'), v => { const sv = STV(); E.v.forEach((e, i) => { e.textContent = i < ns ? sv[i][0] : ''; e.className = 'autoplot-sv ' + sv[i][1] }) });
    /* 로그 */
    const nl = cl ? (t < tm.reset + 1.3 ? -1 : -2) : LOG.filter(r => t >= r[0]).length;
    set('log', nl, v => { E.log.innerHTML = v === -2 ? '' : v < 0 ? `<div class="w">${L('[Reset] All settings cleared.', '[초기화] 모든 설정이 초기화되었습니다.')}</div>` : LOG.slice(0, v).map(r => `<div class="${r[1]}">${r[3] === null ? r[2] : L(r[2], r[3])}</div>`).join(''); E.log.scrollTop = 1e5 });
    /* 계산 중 표시 */
    const bz = t >= tm.busy[0] && t < tm.busy[1]; E.busy.style.opacity = bz ? Math.min(1, (t - tm.busy[0]) * 8, (tm.busy[1] - t) * 8) : 0; E.busyb.style.width = span(t, ...tm.busy) * 100 + '%';
    /* Word 창 */
    const in2 = ease(span(t, ...tm.win)), out2 = ease(span(t, ...tm.wout)), op2 = in2 * (1 - out2);
    E.wd.style.opacity = op2; E.wd.style.transform = `translate(0,${(1 - in2) * 50 + out2 * 30}px) scale(${.96 + .04 * in2})`; E.wd.style.visibility = op2 > 0 ? 'visible' : 'hidden';
    const sc = Math.round(ease(span(t, ...tm.scr)) * 620); set('scr', sc, v => { E.wsc.style.transform = `translateY(${-v}px)` });
    tm.fig.forEach((f, i) => {
      const fr = t < f[0] ? 0 : span(t, ...f), lb = t >= f[1] + .1;
      set('f' + i, fr.toFixed(3) + lb, () => chart(E.cv[i], FIG[i], fr, lb));
      set('h' + i, t >= f[0] - .15, v => { E.ph[i].style.opacity = v ? 1 : 0 });
      set('b' + i, t >= f[1] + .25, v => { E.bl[i].style.opacity = v ? 1 : 0 });
    });
  }
  return { follow: true, rate: .7, W, H, T, poster: 15.2, html, mount, render, cursor, clicks, keys: [] };
});
