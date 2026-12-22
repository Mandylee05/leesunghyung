/* SRS Analysis Transfer 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램 Ver 3.1(Python, PyQt, 웹 앱과 같은 배치) 화면을 단순하게 다시 그린 것입니다.
   예제 = 웹 앱 '예제 데이터 넣기'와 같은 합성 가속도 시간이력 3개: 20 s, PGA 0.30 g, dt 0.001 s(20000 rows, 소수 6자리), Damping 3 %(SSE), 0.5~50 Hz
   (무작위 위상 정현파 합 × 포락선, 고정 시드라 언제나 같은 신호). 회사·기기 데이터 없음
   SRS 는 브라우저에서 웹 앱과 같은 방법으로 계산합니다: 512 Hz 재샘플(Cubic Spline, not-a-knot) → 1/6 Octave(20 Hz 규칙) → Smallwood 점화식(ISO 18431-4, 10/fn 초 0 덧붙임) → 최대 |절대가속도| */
(function () {
  const DT = .001, N = 20000, ZETA = .03, NS = 3, PGA = .30, T0 = (N - 1) * DT;
  /* 0.5 Hz 부터 1/6 Octave, 20 Hz 에 가장 가까운 값은 20 Hz 로, 끝은 50 Hz (웹 앱 vrFreqs 와 같음) */
  const FR = []; for (let k = 0; 0.5 * Math.pow(2, k / 6) <= 50 * (1 + 1e-9); k++) FR.push(.5 * Math.pow(2, k / 6));
  { let bi = 0; FR.forEach((v, i) => { if (Math.abs(v - 20) < Math.abs(FR[bi] - 20)) bi = i }); FR[bi] = 20 } if (Math.abs(FR[FR.length - 1] - 50) > 1e-9) FR.push(50);
  /* 예제 RRS (Hz, G): 웹 앱 예제와 같음, 세 SRS 모두 이보다 높음 */
  const RRS = [[.5, .015], [1, .04], [2, .10], [4, .20], [6, .30], [10, .50], [25, .65], [35, .50], [50, .35]];
  let D = null;
  function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  const env = t => t < 2 ? (t / 2) * (t / 2) : t < 11 ? 1 : Math.exp(-.35 * (t - 11));
  /* 합성 신호: 0.3~60 Hz 정현파 160개(위상 무작위) × 포락선(2 s 상승, 9 s 강진, 감쇠) → PGA 0.30 g 로 맞춤, 소수 6자리 (Excel 에 붙여넣는 값) */
  function gen(seed, tilt) {
    const r = rng(seed), x = new Float64Array(N);
    for (let k = 0; k < 160; k++) {
      const f = .3 * Math.pow(200, k / 159) * (1 + .04 * (r() - .5)), fp = 24 * tilt;
      const a = Math.pow(f / fp, .3) / (1 + Math.pow(f / fp, 3)) * (1 + .5 * (r() - .5)) * Math.sqrt(f);
      const ph = 2 * Math.PI * r(), w = 2 * Math.PI * f * DT, cw = Math.cos(w), sw = Math.sin(w);
      let c = Math.cos(ph), s = Math.sin(ph);
      for (let n = 0; n < N; n++) { x[n] += a * s; const c2 = c * cw - s * sw; s = s * cw + c * sw; c = c2 }
    }
    let m = 0; for (let n = 0; n < N; n++) { x[n] *= env((n + 1) * DT); m = Math.max(m, Math.abs(x[n])) }
    for (let n = 0; n < N; n++) x[n] = Math.round(x[n] * PGA / m * 1e6) / 1e6;
    return x;
  }
  /* 512 Hz 재샘플: 원래 시간 0~T 를 N' = int(T*512)+1 개로 다시 나누고 Cubic Spline(not-a-knot) 보간 */
  function resample(y) {
    const n = N, h = DT, M = new Float64Array(n), m = n - 2, B = new Float64Array(m), C = new Float64Array(m), A = new Float64Array(m), R = new Float64Array(m);
    for (let i = 1; i <= m; i++) { A[i - 1] = h; B[i - 1] = 4 * h; C[i - 1] = h; R[i - 1] = 6 * (y[i + 1] - 2 * y[i] + y[i - 1]) / h }
    B[0] += 2 * h; C[0] -= h; B[m - 1] += 2 * h; A[m - 1] -= h;   // not-a-knot (간격이 같을 때)
    for (let i = 1; i < m; i++) { const w = A[i] / B[i - 1]; B[i] -= w * C[i - 1]; R[i] -= w * R[i - 1] }
    M[m] = R[m - 1] / B[m - 1]; for (let i = m - 2; i >= 0; i--) M[i + 1] = (R[i] - C[i] * M[i + 2]) / B[i];
    M[0] = 2 * M[1] - M[2]; M[n - 1] = 2 * M[n - 2] - M[n - 3];
    const n2 = Math.floor(T0 * 512) + 1, d2 = T0 / (n2 - 1), out = new Float64Array(n2);
    for (let k = 0; k < n2; k++) {
      const t = k * d2; let j = Math.min(n - 1, Math.max(1, Math.ceil(t / h - 1e-12))); const lo = j - 1, a = j * h - t, b = t - lo * h;
      out[k] = M[lo] * a * a * a / (6 * h) + M[j] * b * b * b / (6 * h) + (y[lo] / h - M[lo] * h / 6) * a + (y[j] / h - M[j] * h / 6) * b;
    }
    return { x: out, dt: d2 };
  }
  /* Smallwood 점화식 (ISO 18431-4): 입력 끝에 10/fn 초 0 을 덧붙이고 |절대가속도| 최대값 */
  function peak(r, f, z) {
    const dt = r.dt, wn = 2 * Math.PI * f, wd = wn * Math.sqrt(1 - z * z), E = Math.exp(-z * wn * dt), K = wd * dt, C = E * Math.cos(K), S = E * Math.sin(K), Sp = S / K;
    const b0 = 1 - Sp, b1 = 2 * (Sp - C), b2 = E * E - Sp, a1 = -2 * C, a2 = E * E, n = r.x.length + Math.floor(10 / f / dt);
    let y1 = 0, y2 = 0, x1 = 0, x2 = 0, pk = 0;
    for (let i = 0; i < n; i++) { const x = i < r.x.length ? r.x[i] : 0, y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; const v = Math.abs(y); if (v > pk) pk = v }
    return pk;
  }
  /* RRS 대비 최대 배율: 주파수마다 세 SRS 중 최대 / RRS(직선 보간, 범위 밖 직선 연장), RRS > 0 만 */
  function rrsAt(f) { let i = 1; while (i < RRS.length - 1 && RRS[i][0] < f) i++; const [fa, ya] = RRS[i - 1], [fb, yb] = RRS[i]; return ya + (yb - ya) * (f - fa) / (fb - fa) }
  function calc() {
    const X = [gen(11, 1), gen(23, .92), gen(37, 1.08)];
    const S = X.map(x => { const r = resample(x); return FR.map(f => peak(r, f, ZETA)) });
    let best = { r: -1 };
    FR.forEach((f, k) => { const p = Math.max(...S.map(s => s[k])), q = rrsAt(f); if (q > 0 && p / q > best.r) best = { r: p / q, k, f, p, q } });
    return { X, S, best, max: Math.max(...S.map(s => Math.max(...s))) };
  }
  PDEMO.srsData = () => (D = D || calc(), { D, FR, RRS, DT, N });   // 확인용

  PDEMO.register('srs', function (P) {
    const L = P.L, span = P.span, ease = P.ease;
    D = D || calc();
    const W = 1120, H = 760;
    const f6 = v => { const s = Math.abs(v).toFixed(6); return (v < 0 && +s ? '-' : '') + s };
    const xg = v => { const a = Math.abs(v); if (!v) return '0'; if (a < 1e-4) return v.toExponential(2).toUpperCase().replace(/E([+-])(\d)$/, 'E$10$2'); return String(+v.toPrecision(6)) };

    /* 시간표(초) */
    const T = 19.5;
    const tm = { d3: .9, o6: 1.6, xr: [2.0, 2.35], rsel: [2.6, 3.1], xrout: [3.6, 3.9], rpaste: 4.25, rfill: [4.4, 4.8], xi: [5.0, 5.35], isel: [5.6, 6.2], xiout: [6.75, 7.05], ipaste: 7.4, ifill: [7.6, 8.0], st: [8.1, 8.5, 8.9, 9.3], start: 9.8, run: [9.95, 12.6], copy: 13.45, xo: [14.0, 14.35], opaste: 14.7, ofill: [15.05, 15.6], xoout: [16.6, 17.0], reset: 17.6 };
    const XR = { x: 600, y: 160, w: 300, h: 276, cw: [110, 110], rows: 10, name: 'rrs.xlsx' };
    const XI = { x: 520, y: 140, w: 560, h: 340, cw: [80, 80, 80, 80], rows: 13, name: 'iers.xlsx' };
    const XO = { x: 40, y: 150, w: 440, h: 318, cw: [100, 100, 100, 100], rows: 12, name: 'srs_result.xlsx' };
    const cell = (b, c, r) => { let x = b.x + 30; for (let i = 0; i < c; i++) x += b.cw[i]; return [x + b.cw[c] / 2, b.y + 52 + r * 22 + 11] };
    const BT = { start: [610, 700], copy: [780, 700], reset: [950, 700] };
    const ctr = k => [BT[k][0] + 62, BT[k][1] + 17];
    const r2a = cell(XR, 0, 1), r9b = cell(XR, 1, 8), i2a = cell(XI, 0, 1), i13d = cell(XI, 3, 12), o1a = cell(XO, 0, 0);
    const cursor = [[0, ...ctr('reset')], [.2, ...ctr('reset')], [.75, 37, 148], [1.05, 37, 148], [1.45, 167, 118], [2.25, 167, 118], [2.55, ...r2a], [2.6, ...r2a], [3.1, ...r9b], [3.6, ...r9b], [4.15, 150, 396], [5.15, 150, 396],
      [5.5, ...i2a], [5.6, ...i2a], [6.2, ...i13d], [6.8, ...i13d], [7.3, 150, 646], [8.6, 150, 646], [9.6, ...ctr('start')], [12.7, ...ctr('start')], [13.3, ...ctr('copy')], [13.9, ...ctr('copy')],
      [14.55, ...o1a], [16.4, ...o1a], [17.4, ...ctr('reset')], [19.5, ...ctr('reset')]];
    const clicks = [[tm.d3, '#srs-d3'], [tm.o6, '#srs-o6'], [2.58], [5.58], [tm.rpaste], [tm.ipaste], [tm.start, '#srs-start'], [tm.copy, '#srs-copy'], [tm.opaste], [tm.reset, '#srs-reset']];
    const keys = [[3.15, 3.55, 'Ctrl + C'], [4.3, 4.7, 'Ctrl + V'], [6.25, 6.65, 'Ctrl + C'], [7.45, 7.85, 'Ctrl + V'], [14.8, 15.2, 'Ctrl + V']];

    /* 그래프(matplotlib 모양, Ver 3.1): 캔버스 511×491 가상 px, 2배 해상도. x 는 log 축 0.5~50 Hz, 눈금 0.5 1 2 5 10 20 50 */
    const PW = 511, PH = 491, ax = { l: 64, r: 496, t: 44, b: 428 };
    const xr = [Math.log10(.5), Math.log10(50)], ytop = D.max * 1.05;
    const px = f => ax.l + (Math.log10(f) - xr[0]) / (xr[1] - xr[0]) * (ax.r - ax.l), py = a => ax.b - a / ytop * (ax.b - ax.t);
    const COL = ['#1f77b4', '#ff7f0e', '#2ca02c'];
    const FONT = '"DejaVu Sans",Arial,sans-serif';
    let g, lastKey = '';
    function plot(p, z, flash, rr) {
      const key = p.toFixed(3) + '|' + z + '|' + flash + '|' + rr; if (key === lastKey) return; lastKey = key;
      g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, PW, PH);
      g.fillStyle = '#000'; g.textAlign = 'center'; g.font = '14px ' + FONT;
      g.fillText(`Shock Response Spectrum (MIL-STD-810H, \u03b6=${z.toFixed(2)})`, (ax.l + ax.r) / 2, ax.t - 12);
      /* 격자: which='both' 점선 */
      g.strokeStyle = '#b0b0b0'; g.lineWidth = .6; g.setLineDash([3, 3]);
      const minor = []; for (const dec of [.1, 1, 10]) for (let m = 1; m < 10; m++) { const f = +(m * dec).toFixed(1); if (f >= .5 && f <= 50) minor.push(f) }
      for (const f of minor) { g.beginPath(); g.moveTo(px(f), ax.t); g.lineTo(px(f), ax.b); g.stroke() }
      for (let a = .2; a < ytop - 1e-9; a += .2) { g.beginPath(); g.moveTo(ax.l, py(a)); g.lineTo(ax.r, py(a)); g.stroke() }
      g.setLineDash([]); g.strokeStyle = '#000'; g.lineWidth = 1;
      const TK = [.5, 1, 2, 5, 10, 20, 50];
      for (const f of minor) { const mj = TK.includes(f); g.beginPath(); g.moveTo(px(f), ax.b); g.lineTo(px(f), ax.b + (mj ? 5 : 3)); g.stroke() }
      g.font = '12.5px ' + FONT; g.textAlign = 'center'; for (const f of TK) g.fillText(String(f), px(f), ax.b + 19);
      g.textAlign = 'right';
      for (let a = 0; a < ytop + 1e-9; a += .2) { g.beginPath(); g.moveTo(ax.l - 4, py(a)); g.lineTo(ax.l, py(a)); g.stroke(); g.fillText(a.toFixed(1), ax.l - 7, py(a) + 4.5) }
      g.strokeRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t);
      g.textAlign = 'center'; g.font = '13.5px ' + FONT; g.fillText('Frequency (Hz)', (ax.l + ax.r) / 2, ax.b + 40);
      g.save(); g.translate(ax.l - 44, (ax.t + ax.b) / 2); g.rotate(-Math.PI / 2); g.fillText('Peak Absolute Acceleration (G)', 0, 0); g.restore();
      if (p <= 0 && !rr) return;
      /* SRS: 계산된 주파수까지 선 + 점 */
      const kmax = Math.min(FR.length, Math.round(Math.max(0, p) * FR.length));
      g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
      for (let s = 0; s < NS; s++) {
        g.strokeStyle = COL[s]; g.fillStyle = COL[s]; g.lineWidth = 1.6; g.beginPath();
        for (let k = 0; k < kmax; k++) { const x = px(FR[k]), y = py(D.S[s][k]); k ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke();
        for (let k = 0; k < kmax; k++) { g.beginPath(); g.arc(px(FR[k]), py(D.S[s][k]), 2.6, 0, 7); g.fill() }
      }
      /* RRS: 빨간 점선 */
      g.strokeStyle = '#e8161b'; g.lineWidth = 1.6; g.setLineDash([6, 4]); g.beginPath();
      RRS.forEach(([f, a], i) => i ? g.lineTo(px(f), py(a)) : g.moveTo(px(f), py(a))); g.stroke(); g.setLineDash([]);
      g.restore();
      /* 범례: RRS, IERS 1~3 */
      const lx = ax.l + 8, ly = ax.t + 8;
      const LG = [['RRS', '#e8161b', 1], ...(p > 0 ? COL.map((c, i) => ['IERS ' + (i + 1), c, 0]) : [])];
      g.fillStyle = '#ffffffe8'; g.strokeStyle = '#d0d0d0'; g.lineWidth = 1; g.beginPath(); g.rect(lx, ly, 78, 6 + LG.length * 17); g.fill(); g.stroke();
      g.textAlign = 'left'; g.font = '11.5px ' + FONT;
      LG.forEach(([t, c, dash], i) => {
        const y = ly + 13 + i * 17; g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 1.6; g.setLineDash(dash ? [5, 3] : []);
        g.beginPath(); g.moveTo(lx + 6, y); g.lineTo(lx + 32, y); g.stroke(); g.setLineDash([]);
        if (!dash) { g.beginPath(); g.arc(lx + 19, y, 2.6, 0, 7); g.fill() }
        g.fillStyle = '#000'; g.fillText(t, lx + 38, y + 4);
      });
      /* 계산이 끝나면 RRS 대비 최대 배율 표시 (원본 annotate 모양) */
      if (p >= 1) {
        const B = D.best, x = px(B.f), y = py(B.p), right = B.f <= 15;
        const lines = [`Peak : ${B.p.toFixed(2)}G (@${B.f.toFixed(2)}Hz)`, `RRS : ${B.q.toFixed(2)}G`, `Ratio : ${B.r.toFixed(2)}${L('x', '\ubc30')}`];
        g.font = 'bold 11.5px ' + FONT; const tw = Math.max(...lines.map(t => g.measureText(t).width)) + 12, th = 52;
        const bx = right ? x + 20 : x - 20 - tw, by = y - 20 - th;
        g.strokeStyle = '#e8161b'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(right ? bx : bx + tw, by + th); g.lineTo(x, y); g.stroke();
        g.fillStyle = '#ffffe0'; g.beginPath(); g.roundRect ? g.roundRect(bx, by, tw, th, 5) : g.rect(bx, by, tw, th); g.fill(); g.stroke();
        g.fillStyle = '#000'; g.textAlign = 'left'; lines.forEach((t, i) => g.fillText(t, bx + 6, by + 15 + i * 15));
        g.fillStyle = '#e8161b'; g.strokeStyle = '#000'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.stroke();
      }
      if (flash) { g.fillStyle = `rgba(59,132,196,${flash * .18})`; g.fillRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t) }
    }

    /* 엑셀 비슷한 창(열 수·폭 지정) */
    const xlwin = (b, id, head, chart) => {
      const cols = b.cw.map((w, i) => `<span style="width:${w}px">${'ABCD'[i]}</span>`).join('');
      const rest = b.w - 30 - b.cw.reduce((a, c) => a + c, 0);
      return `<div class="xl" id="${id}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px"><div class="xt"><i></i>${b.name}</div>
      <div class="xc xh" style="top:30px;left:0"><span style="width:30px"></span>${cols}${rest > 0 ? `<span style="width:${rest}px"></span>` : ''}</div>
      ${Array.from({ length: b.rows }, (_, r) => `<div class="xc" style="top:${52 + r * 22}px;left:0"><span style="width:30px">${r + 1}</span>${b.cw.map((w, c) => `<span style="width:${w}px" data-c="${r},${c}">${r ? '' : head[c]}</span>`).join('')}</div>`).join('')}
      ${chart || ''}<div class="sel" style="display:none"></div></div>`;
    };
    /* iers.xlsx 작은 그래프: IERS 1 전체 20 s */
    let d = ''; for (let n = 0; n <= 800; n++) d += (n ? 'L' : 'M') + (8 + n * 172 / 800).toFixed(1) + ' ' + (80 - D.X[0][Math.min(N - 1, n * 25)] / PGA * 52).toFixed(1);
    const ichart = `<svg class="ab" style="left:${30 + 320 + 8}px;top:64px" width="188" height="150" viewBox="0 0 188 150"><rect x=".5" y=".5" width="187" height="149" fill="#fff" stroke="#d0d0d0"/><text x="94" y="16" font-size="10" text-anchor="middle" fill="#444">IERS 1 (G)</text><line x1="8" x2="180" y1="80" y2="80" stroke="#bbb" stroke-width=".6"/><path d="${d}" fill="none" stroke="#3f6fb5" stroke-width=".7"/><text x="8" y="142" font-size="9" fill="#777">0</text><text x="180" y="142" font-size="9" text-anchor="end" fill="#777">20 s</text></svg>`;

    const rad = (id, x, y, lab, on, w) => `<div class="ab srs-rb${on ? ' on' : ''}" ${id ? `id="${id}" ` : ''}style="left:${x}px;top:${y - 9}px${w ? `;width:${w}px;white-space:normal;align-items:flex-start;line-height:1.25` : ''}"><i></i><span>${lab}</span></div>`;
    /* Qt GroupBox: 테두리 + 위 왼쪽 제목 */
    const grp = (x, y, w, h, t) => `<div class="gbx srs-g" style="left:${x}px;top:${y + 8}px;width:${w}px;height:${h - 8}px"></div><div class="ab srs-gt" style="left:${x + 8}px;top:${y}px">${t}</div>`;
    const stl = (y, lab) => `<div class="gbx srs-m" style="left:310px;top:${y}px;width:150px;height:41px;padding:4px 6px;line-height:1.3">${lab}</div>`;
    function html() {
      return `<style>
      .pdg .srs-m{font-family:"D2Coding","NanumGothicCoding",Consolas,"DejaVu Sans Mono",monospace;font-size:11.5px;letter-spacing:-.1px}
      .pdg .srs-g{background:#f0f0f0;border-color:#a0a0a0;border-radius:3px}
      .pdg .srs-gt{background:#f0f0f0;padding:0 3px;font-size:12px;line-height:16px;color:#111}
      .pdg .srs-rb{display:flex;align-items:center;gap:7px;font-size:11.5px;white-space:nowrap}
      .pdg .srs-rb i{width:14px;height:14px;border-radius:50%;border:1px solid #555;background:#fff;flex:none}
      .pdg .srs-rb.on i{border:0;background:radial-gradient(circle,#fff 0 2.6px,#005fb8 3.2px)}
      .pdg .srs-in{position:absolute;background:#fff;border:1px solid #a0a0a0}
      .pdg .srs-t .r span{font-family:"D2Coding",Consolas,"DejaVu Sans Mono",monospace;font-size:11.5px;text-align:center;padding:8px 2px}
      .pdg .srs-t .r span:first-child{text-align:left;padding-left:5px;background:#fff}
      .pdg .srs-t .hd span:first-child{background:#fff}
      .pdg .srs-hs{position:absolute;left:0;right:14px;bottom:0;height:14px;background:#f0f0f0;border-top:1px solid #d0d0d0}
      .pdg .srs-hs i{position:absolute;top:3px;bottom:3px;left:30px;width:20px;background:#a8a8a8;border-radius:1px}
      .pdg .srs-pb{position:absolute;border:1px solid #bcbcbc;background:#e6e6e6;overflow:hidden}
      .pdg .srs-pb i{position:absolute;left:0;top:0;bottom:0;width:0;background:#06b025}
      .pdg .srs-pb b{position:absolute;inset:0;display:grid;place-items:center;font-weight:400;font-size:12px;color:#111}
      .pdg .srs-btn{background:#fdfdfd;border-color:#d2d2d2;border-radius:4px;font-size:12px;white-space:nowrap}
      .pdg .srs-btn.off{color:#9a9a9a;background:#f4f4f4}
      </style>
      <div class="tb"><span class="ic"></span>Form<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
      <div class="ab srs-m" style="left:982px;top:66px">Ver. 3.1</div><div class="qb srs-btn" style="left:1050px;top:50px;width:50px;height:35px">${L('Info', '정보')}</div>
      ${grp(20, 80, 121, 161, L('Damping', '감쇠'))}${grp(150, 80, 131, 161, L('Octave', '옥타브 설정'))}
      ${rad('srs-d2', 30, 118, '2%', 1)}${rad('srs-d3', 30, 148, '3%')}${rad('', 30, 178, L('Manual', '직접입력'))}
      <div class="srs-in" style="left:30px;top:200px;width:61px;height:31px"></div><div class="ab" style="left:100px;top:207px;font-size:12px">[%]</div>
      ${rad('srs-o6', 160, 118, '1/6')}${rad('srs-o12', 160, 148, '1/12', 1)}${rad('', 160, 178, L('Manual', '직접입력'))}
      <div class="ab" style="left:166px;top:207px;font-size:12px">1 /</div><div class="srs-in" style="left:200px;top:200px;width:61px;height:31px"></div>
      ${grp(300, 80, 271, 101, L('Time column layout', '시간 붙여넣기 방법'))}
      ${rad('', 310, 128, L('One time column (left)', '좌측 열 1회만'), 1)}${rad('', 310, 158, L('Time column for each IERS', '각 열 마다'))}
      ${grp(300, 190, 271, 101, L('Interpolation', '보간법'))}
      ${rad('', 310, 238, 'Cubic (y = ax^3 + bx^2 + cx + d)', 1)}${rad('', 310, 268, 'Linear (y = ax + b)')}
      ${grp(300, 300, 271, 101, L('Low-pass filter (Butterworth)', 'Low-pass필터(Butterworth)'))}
      ${rad('', 310, 348, L('Off (no filter)', 'Off (필터 미적용)'), 1)}${rad('', 310, 371, L('On (65 Hz cutoff: reduces high-frequency noise)', 'On (65Hz 컷오프: 고주파 노이즈 감쇠)'), 0, 250)}
      ${grp(300, 420, 271, 321, L('Status', '상태창'))}
      ${stl(460, L('Number of IERS', 'IERS 개수 인식'))}${stl(510, L('Time step', 'Time Step 인식'))}${stl(560, L('Number of time steps', 'Time Step 개수 인식'))}
      ${[460, 510, 560].map((y, i) => `<div class="vbx" id="srs-v${i}" style="left:470px;top:${y}px;width:91px;height:41px;font:400 11.5px Consolas,'DejaVu Sans Mono',monospace"></div>`).join('')}
      <div class="gbx srs-m" id="srs-m1" style="left:20px;top:250px;width:261px;height:41px;padding:4px 6px"></div>
      <div class="tbl srs-t" style="left:20px;top:300px;width:261px;height:192px"><div class="r hd" style="top:0"><span style="width:26px"></span><span style="width:110px">Hz</span><span style="width:108px">G</span></div><div id="srs-rr"></div><div class="sb"><i id="srs-rs" style="display:none;height:45%"></i></div></div>
      <div class="gbx srs-m" id="srs-m2" style="left:20px;top:500px;width:261px;height:41px;padding:4px 6px"></div>
      <div class="tbl srs-t" style="left:20px;top:550px;width:261px;height:192px"><div class="r hd" style="top:0"><span style="width:26px"></span><span style="width:76px">s</span><span style="width:72px">G</span><span style="width:72px">G</span></div><div id="srs-ir"></div><div class="sb"><i id="srs-is" style="display:none;height:12px"></i></div><div class="srs-hs"><i id="srs-ih" style="display:none;width:150px;left:16px"></i></div></div>
      <canvas id="srs-cv" class="ab" style="left:590px;top:99px;width:${PW}px;height:${PH}px" width="${PW * 2}" height="${PH * 2}"></canvas>
      <div class="qb srs-btn off" style="left:610px;top:600px;width:125px;height:35px">${L('View 50 Hz', '50Hz 보기')}</div><div class="qb srs-btn" style="left:950px;top:600px;width:125px;height:35px">${L('View 100 Hz', '100Hz 보기')}</div>
      <div class="srs-pb" style="left:590px;top:650px;width:511px;height:41px"><i id="srs-pi"></i><b id="srs-pt">0%</b></div>
      ${Object.entries({ start: L('Run', '실행'), copy: L('Copy to Clipboard', '클립보드 복사'), reset: L('Reset', '초기화') }).map(([k, s]) => `<div class="qb srs-btn" id="srs-${k}" style="left:${BT[k][0]}px;top:${BT[k][1]}px;width:125px;height:35px">${s}</div>`).join('')}
      <div class="toast" id="srs-toast" style="left:660px;top:655px">✓ ${L(`Copied ${FR.length} rows · Frequency (Hz), SRS (G) × ${NS}`, `${FR.length}행 복사됨 · 주파수 (Hz), SRS (G) × ${NS}`)}</div>
      ${xlwin(XR, 'srs-xr', ['Freq (Hz)', 'RRS (G)'])}
      ${xlwin(XI, 'srs-xi', ['Time (s)', 'IERS 1', 'IERS 2', 'IERS 3'], ichart)}
      ${xlwin(XO, 'srs-xo', ['', '', '', ''])}`;
    }
    let E = {}, cv;
    function mount(gui) {
      const q = s => gui.querySelector(s), cells = id => { const m = {}; gui.querySelectorAll(`#${id} [data-c]`).forEach(e => m[e.dataset.c] = e); return m };
      E = { d2: q('#srs-d2'), d3: q('#srs-d3'), o6: q('#srs-o6'), o12: q('#srs-o12'), m1: q('#srs-m1'), m2: q('#srs-m2'), rr: q('#srs-rr'), rs: q('#srs-rs'), ir: q('#srs-ir'), is: q('#srs-is'), ih: q('#srs-ih'),
        v: [0, 1, 2].map(i => q('#srs-v' + i)), pi: q('#srs-pi'), pt: q('#srs-pt'), toast: q('#srs-toast'), xr: q('#srs-xr'), xi: q('#srs-xi'), xo: q('#srs-xo'),
        sr: q('#srs-xr .sel'), si: q('#srs-xi .sel'), cr: cells('srs-xr'), ci: cells('srs-xi'), co: cells('srs-xo') };
      /* 엑셀 내용(고정): RRS 표, IERS 시간이력(Excel 일반 서식) */
      RRS.forEach(([f, a], i) => { if (i + 1 < XR.rows) { E.cr[`${i + 1},0`].textContent = f; E.cr[`${i + 1},1`].textContent = a } });
      for (let r = 1; r < XI.rows; r++) { E.ci[`${r},0`].textContent = +((r - 1) * DT).toFixed(3); for (let s = 0; s < NS; s++) E.ci[`${r},${s + 1}`].textContent = xg(D.X[s][r - 1]) }
      E.co['0,0'].dataset.v = 'Freq (Hz)'; for (let s = 0; s < NS; s++) E.co[`0,${s + 1}`].dataset.v = 'IERS ' + (s + 1);
      for (let r = 1; r < XO.rows; r++) { E.co[`${r},0`].dataset.v = FR[r - 1].toFixed(2); for (let s = 0; s < NS; s++) E.co[`${r},${s + 1}`].dataset.v = D.S[s][r - 1].toFixed(4) }
      cv = q('#srs-cv'); g = cv.getContext('2d'); lastKey = ''; nR = nI = nO = -1;
    }
    let nR = -1, nI = -1, nO = -1;
    const trow = (cells, top) => `<div class="r" style="top:${top}px">${cells.map(([w, v]) => `<span style="width:${w}px">${v}</span>`).join('')}</div>`;
    const win = (e, io, oo, dx) => { const a = ease(io), b = ease(oo), o = a * (1 - b); e.style.opacity = o; e.style.visibility = o > 0 ? 'visible' : 'hidden'; e.style.transform = `translate(${(1 - a) * dx}px,${b * 40}px)` };
    const selbox = (e, b, on, c0, r0, nc, nr, ants) => {
      if (!on) { e.style.display = 'none'; return }
      let x = 30; for (let i = 0; i < c0; i++) x += b.cw[i]; let w = 0; for (let i = c0; i < c0 + nc; i++) w += b.cw[i];
      Object.assign(e.style, { display: 'block', left: x + 'px', top: 52 + r0 * 22 + 'px', width: w + 'px', height: nr * 22 + 'px' }); e.classList.toggle('ants', ants);
    };
    function render(t) {
      const cleared = t >= tm.reset;
      /* Damping 3 % · Octave 1/6 선택 (Reset 때 처음 값 2 % 로) */
      const z3 = t >= tm.d3 && !cleared; E.d2.classList.toggle('on', !z3); E.d3.classList.toggle('on', z3);
      const o6 = t >= tm.o6 && !cleared; E.o6.classList.toggle('on', o6); E.o12.classList.toggle('on', !o6);
      /* RRS: 엑셀에서 선택 → Ctrl+C → 표에 붙여넣기 */
      win(E.xr, span(t, ...tm.xr), span(t, ...tm.xrout), 60);
      const rs = span(t, ...tm.rsel);
      selbox(E.sr, XR, t >= tm.rsel[0] && t < tm.xrout[1], 0, 1, rs < .3 ? 1 : 2, Math.max(1, Math.ceil(rs * 8)), t >= 3.15);
      const nr = cleared ? 0 : Math.floor(span(t, ...tm.rfill) * 6);
      if (nr !== nR) { nR = nr; E.rr.innerHTML = RRS.slice(0, nr).map(([f, a], i) => trow([[26, i + 1], [110, f6(f)], [108, f6(a)]], 31 + i * 31)).join(''); E.rs.style.display = nr ? 'block' : 'none' }
      E.m1.textContent = !cleared && t >= tm.rfill[1] ? L('Paste complete', '붙여넣기 완료') : L('Paste the RRS (optional)', 'RRS를 붙여넣으세요(선택사항)');
      /* IERS: Time + IERS 1~3 열 → 붙여넣기 */
      win(E.xi, span(t, ...tm.xi), span(t, ...tm.xiout), 60);
      const is = span(t, ...tm.isel);
      selbox(E.si, XI, t >= tm.isel[0] && t < tm.xiout[1], 0, 1, Math.max(1, Math.ceil(Math.min(1, is * 1.6) * 4)), Math.max(1, Math.ceil(is * 12)), t >= 6.25);
      const ni = cleared ? 0 : Math.floor(span(t, ...tm.ifill) * 6);
      if (ni !== nI) { nI = ni; E.ir.innerHTML = Array.from({ length: ni }, (_, i) => trow([[26, i + 1], [76, f6(i * DT)], [72, f6(D.X[0][i])], [72, f6(D.X[1][i])]], 31 + i * 31)).join(''); E.is.style.display = E.ih.style.display = ni ? 'block' : 'none' }
      E.m2.textContent = !cleared && t >= tm.ifill[1] ? L('Paste complete', '붙여넣기 완료') : L('Paste the IERS', 'IERS들을 붙여넣으세요');
      /* 상태창: IERS 개수, 시간 간격, 시간 스텝 수 */
      const on = i => !cleared && t >= tm.st[i], sv = i => span(t, tm.st[i], tm.st[i + 1]);
      E.v[0].textContent = on(0) ? Math.max(1, Math.round(NS * sv(0))) + L('', ' 개') : L('Waiting', '대기중');
      E.v[1].textContent = on(1) ? `${(DT * (1 + 4 * (1 - sv(1)))).toFixed(4)} s` : L('Waiting', '대기중');
      E.v[2].textContent = on(2) ? Math.round(N * sv(2)) + L(' rows', ' 행') : L('Waiting', '대기중');
      /* Start: 진행 막대 + 주파수마다 SRS 점이 늘어남 */
      const p = cleared ? 0 : span(t, ...tm.run), pr = Math.round(p * 100);
      E.pi.style.width = pr + '%'; E.pt.textContent = pr + '%';
      const fl = t >= tm.reset && t < tm.reset + .3 ? 1 - (t - tm.reset) / .3 : 0;
      plot(fl ? 1 : p, ZETA, fl ? +fl.toFixed(2) : 0, !cleared && t >= tm.rfill[1] || fl > 0);
      /* Copy to Clipboard → 알림 → srs_result.xlsx 에 붙여넣기 */
      E.toast.style.opacity = t >= tm.copy + .1 && t < 16.4 ? Math.min(1, (t - tm.copy - .1) * 6, (16.4 - t) * 4) : 0;
      win(E.xo, span(t, ...tm.xo), span(t, ...tm.xoout), -60);
      const no = Math.floor(span(t, ...tm.ofill) * XO.rows);
      if (no !== nO) { nO = no; for (const k in E.co) E.co[k].textContent = parseInt(k) < no ? E.co[k].dataset.v : '' }
    }
    return { follow: true, rate: .7, W, H, T, poster: 13.2, html, mount, render, cursor, clicks, keys };
  });
})();
