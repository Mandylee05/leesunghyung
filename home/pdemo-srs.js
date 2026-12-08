/* SRS Analysis Transfer 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, PyQt) 화면을 단순하게 다시 그린 것입니다.
   예제 = 사이트 계산과정 페이지와 같은 조건의 합성 가속도 시간이력 3개: 20 s, PGA 0.30 g, dt 0.001 s(20000 rows), Damping 3 %(SSE), 0.5~50 Hz
   (무작위 위상 정현파 합 × 포락선, 고정 시드라 언제나 같은 신호). 회사·기기 데이터 없음
   SRS 는 브라우저에서 직접 계산합니다: SDOF 직접적분(구간 선형 입력의 정확해 점화식, Nigam-Jennings), 1/6 Octave 주파수마다 최대 절대가속도 */
(function () {
  const DT = .001, N = 20000, ZETA = .03, NS = 3, PGA = .30;
  const FR = []; for (let k = 0; k < 40; k++) FR.push(.5 * Math.pow(2, k / 6)); FR.push(50);   // 0.5 Hz 부터 1/6 Octave, 끝은 50 Hz
  /* 예제 RRS (Hz, G): 세 SRS 모두 이보다 높음(보수성 확인용) */
  const RRS = [[.5, .015], [1, .04], [2, .10], [4, .20], [6, .30], [10, .50], [25, .65], [35, .50], [50, .35]];
  let D = null;
  function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  const env = t => t < 2 ? (t / 2) * (t / 2) : t < 11 ? 1 : Math.exp(-.35 * (t - 11));
  /* 합성 신호: 0.3~60 Hz 정현파 160개(위상 무작위) × 포락선(2 s 상승, 9 s 강진, 감쇠) → PGA 0.30 g 로 맞춤 */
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
    for (let n = 0; n < N; n++) x[n] *= PGA / m;
    return x;
  }
  /* SDOF 직접적분: u'' + 2ζωu' + ω²u = -a_g(t), a_g 를 시간 간격 안에서 직선으로 보고 정확히 적분. 절대가속도 = -(2ζωu' + ω²u) */
  function peak(x, f, z) {
    const w = 2 * Math.PI * f, q1 = Math.sqrt(1 - z * z), wd = w * q1, E = Math.exp(-z * w * DT), S = Math.sin(wd * DT), C = Math.cos(wd * DT), q = z / q1;
    const a11 = E * (q * S + C), a12 = E * S / wd, a21 = -w / q1 * E * S, a22 = E * (C - q * S);
    const t1 = (2 * z * z - 1) / (w * w * DT), t2 = 2 * z / (w * w * w * DT), w2 = 1 / (w * w);
    const b11 = E * ((t1 + z / w) * S / wd + (t2 + w2) * C) - t2, b12 = -E * (t1 * S / wd + t2 * C) - w2 + t2;
    const b21 = E * ((t1 + z / w) * (C - q * S) - (t2 + w2) * (wd * S + z * w * C)) + w2 / DT, b22 = -E * (t1 * (C - q * S) - t2 * (wd * S + z * w * C)) - w2 / DT;
    let u = 0, v = 0, pk = 0;
    for (let n = 0; n < N - 1; n++) {
      const p = x[n], p1 = x[n + 1], u1 = a11 * u + a12 * v + b11 * p + b12 * p1; v = a21 * u + a22 * v + b21 * p + b22 * p1; u = u1;
      const aa = Math.abs(2 * z * w * v + w * w * u); if (aa > pk) pk = aa;
    }
    return pk;
  }
  function calc() {
    const X = [gen(11, 1), gen(23, .92), gen(37, 1.08)];
    const S = X.map(x => FR.map(f => peak(x, f, ZETA)));
    return { X, S, max: Math.max(...S.map(s => Math.max(...s))) };
  }
  PDEMO.srsData = () => (D = D || calc(), { D, FR, RRS, DT, N });   // 확인용

  PDEMO.register('srs', function (P) {
    const L = P.L, span = P.span, ease = P.ease;
    D = D || calc();
    const W = 1100, H = 760;
    const f6 = v => { const s = Math.abs(v).toFixed(6); return (v < 0 && +s ? '-' : '') + s };
    const xg = v => { const a = Math.abs(v); if (!v) return '0'; if (a < 1e-4) return v.toExponential(2).toUpperCase().replace(/E([+-])(\d)$/, 'E$10$2'); return String(+v.toPrecision(6)) };

    /* 시간표(초) */
    const T = 19.5;
    const tm = { d3: .9, o6: 1.6, xr: [2.0, 2.35], rsel: [2.6, 3.1], xrout: [3.6, 3.9], rpaste: 4.25, rfill: [4.4, 4.8], xi: [5.0, 5.35], isel: [5.6, 6.2], xiout: [6.75, 7.05], ipaste: 7.4, ifill: [7.6, 8.0], st: [8.1, 8.5, 8.9, 9.3], start: 9.8, run: [9.95, 12.6], copy: 13.45, xo: [14.0, 14.35], opaste: 14.7, ofill: [15.05, 15.6], xoout: [16.6, 17.0], reset: 17.6 };
    const XR = { x: 600, y: 160, w: 300, h: 276, cw: [110, 110], rows: 10, name: 'rrs.xlsx' };
    const XI = { x: 520, y: 140, w: 560, h: 340, cw: [80, 80, 80, 80], rows: 13, name: 'iers.xlsx' };
    const XO = { x: 40, y: 150, w: 440, h: 318, cw: [100, 100, 100, 100], rows: 12, name: 'srs_result.xlsx' };
    const cell = (b, c, r) => { let x = b.x + 30; for (let i = 0; i < c; i++) x += b.cw[i]; return [x + b.cw[c] / 2, b.y + 52 + r * 22 + 11] };
    const BT = { start: [610, 700], copy: [770, 700], reset: [930, 700] };
    const ctr = k => [BT[k][0] + 61, BT[k][1] + 16];
    const r2a = cell(XR, 0, 1), r9b = cell(XR, 1, 8), i2a = cell(XI, 0, 1), i13d = cell(XI, 3, 12), o1a = cell(XO, 0, 0);
    const cursor = [[0, ...ctr('reset')], [.2, ...ctr('reset')], [.75, 37, 197], [1.05, 37, 197], [1.45, 137, 167], [2.25, 137, 167], [2.55, ...r2a], [2.6, ...r2a], [3.1, ...r9b], [3.6, ...r9b], [4.15, 150, 395], [5.15, 150, 395],
      [5.5, ...i2a], [5.6, ...i2a], [6.2, ...i13d], [6.8, ...i13d], [7.3, 140, 640], [8.6, 140, 640], [9.6, ...ctr('start')], [12.7, ...ctr('start')], [13.3, ...ctr('copy')], [13.9, ...ctr('copy')],
      [14.55, ...o1a], [16.4, ...o1a], [17.4, ...ctr('reset')], [19.5, ...ctr('reset')]];
    const clicks = [[tm.d3, '#srs-d3'], [tm.o6, '#srs-o6'], [2.58], [5.58], [tm.rpaste], [tm.ipaste], [tm.start, '#srs-start'], [tm.copy, '#srs-copy'], [tm.opaste], [tm.reset, '#srs-reset']];
    const keys = [[3.15, 3.55, 'Ctrl + C'], [4.3, 4.7, 'Ctrl + V'], [6.25, 6.65, 'Ctrl + C'], [7.45, 7.85, 'Ctrl + V'], [14.8, 15.2, 'Ctrl + V']];

    /* 그래프(matplotlib 모양): 캔버스 482×432 가상 px, 2배 해상도. x 는 log 축 */
    const PW = 482, PH = 432, ax = { l: 62, r: 436, t: 52, b: 382 };
    const xr = [Math.log10(.46), Math.log10(54)], ytop = Math.ceil(D.max * 1.1 / .2) * .2;
    const px = f => ax.l + (Math.log10(f) - xr[0]) / (xr[1] - xr[0]) * (ax.r - ax.l), py = a => ax.b - a / ytop * (ax.b - ax.t);
    const COL = ['#1f77b4', '#ff7f0e', '#2ca02c'];
    const FONT = '"DejaVu Sans",Arial,sans-serif';
    let g, lastKey = '';
    function plot(p, z, flash) {
      const key = p.toFixed(3) + '|' + z + '|' + flash; if (key === lastKey) return; lastKey = key;
      g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, PW, PH);
      if (p <= 0) return;
      g.fillStyle = '#000'; g.textAlign = 'center'; g.font = '15.5px ' + FONT;
      g.fillText(`Shock Response Spectrum (MIL-STD-810H, ζ=${z.toFixed(2)})`, (ax.l + ax.r) / 2 + 6, ax.t - 16);
      /* 격자: x 는 주·보조 눈금 모두 점선, y 는 0.2 G 간격 */
      g.strokeStyle = '#b0b0b0'; g.lineWidth = .8; g.setLineDash([3, 3]);
      const minor = []; for (const dec of [.1, 1, 10]) for (let m = 1; m < 10; m++) { const f = m * dec; if (f >= .46 && f <= 54) minor.push(f) }
      for (const f of minor) { g.beginPath(); g.moveTo(px(f), ax.t); g.lineTo(px(f), ax.b); g.stroke() }
      for (let a = .2; a < ytop - 1e-9; a += .2) { g.beginPath(); g.moveTo(ax.l, py(a)); g.lineTo(ax.r, py(a)); g.stroke() }
      g.setLineDash([]); g.strokeStyle = '#000'; g.lineWidth = 1;
      for (const f of minor) { const mj = f === 1 || f === 10; g.beginPath(); g.moveTo(px(f), ax.b); g.lineTo(px(f), ax.b + (mj ? 5 : 3)); g.stroke() }
      g.font = '13px ' + FONT; g.textAlign = 'center';
      for (const [f, e] of [[1, '0'], [10, '1']]) { g.font = '13px ' + FONT; g.fillText('10', px(f) - 3, ax.b + 21); g.font = '9px ' + FONT; g.fillText(e, px(f) + 9, ax.b + 14) }
      g.textAlign = 'right'; g.font = '12.5px ' + FONT;
      for (let a = 0; a < ytop + 1e-9; a += .2) { g.beginPath(); g.moveTo(ax.l - 4, py(a)); g.lineTo(ax.l, py(a)); g.stroke(); g.fillText(a.toFixed(1), ax.l - 7, py(a) + 4.5) }
      g.strokeRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t);
      g.textAlign = 'center'; g.font = '14px ' + FONT; g.fillText('Frequency (Hz)', (ax.l + ax.r) / 2, ax.b + 42);
      g.save(); g.translate(ax.l - 42, (ax.t + ax.b) / 2); g.rotate(-Math.PI / 2); g.fillText('Peak Absolute Acceleration (G)', 0, 0); g.restore();
      /* SRS: 계산된 주파수까지 선 + 동그라미 표시 */
      const kmax = Math.min(FR.length, Math.round(p * FR.length));
      g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
      for (let s = NS - 1; s >= 0; s--) {
        g.strokeStyle = COL[s]; g.fillStyle = COL[s]; g.lineWidth = 2; g.beginPath();
        for (let k = 0; k < kmax; k++) { const x = px(FR[k]), y = py(D.S[s][k]); k ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke();
        for (let k = 0; k < kmax; k++) { g.beginPath(); g.arc(px(FR[k]), py(D.S[s][k]), 3.3, 0, 7); g.fill() }
      }
      /* RRS: 빨간 점선 */
      g.strokeStyle = '#e8161b'; g.lineWidth = 2; g.setLineDash([6, 4]); g.beginPath();
      RRS.forEach(([f, a], i) => i ? g.lineTo(px(f), py(a)) : g.moveTo(px(f), py(a))); g.stroke(); g.setLineDash([]);
      g.restore();
      /* 범례 */
      g.fillStyle = '#ffffffe0'; g.strokeStyle = '#d0d0d0'; g.lineWidth = 1; g.beginPath(); g.rect(ax.l + 7, ax.t + 7, 82, 28); g.fill(); g.stroke();
      g.strokeStyle = '#e8161b'; g.lineWidth = 2; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(ax.l + 15, ax.t + 21); g.lineTo(ax.l + 45, ax.t + 21); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#000'; g.textAlign = 'left'; g.font = '13.5px ' + FONT; g.fillText('RRS', ax.l + 53, ax.t + 26);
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

    const rad = (id, x, y, lab) => `<div class="ab srs-rb" id="${id}" style="left:${x}px;top:${y - 9}px"><i></i>${lab}</div>`;
    const stl = (y, lab) => `<div class="gbx srs-m" style="left:311px;top:${y}px;width:148px;height:40px;padding:3px 6px;line-height:1.3">${lab}</div>`;
    function html() {
      return `<style>
      .pdg .srs-m{font-family:"D2Coding","NanumGothicCoding",Consolas,"DejaVu Sans Mono",monospace;font-size:11.5px;letter-spacing:-.1px}
      .pdg .srs-rb{display:flex;align-items:center;gap:7px;font-family:"D2Coding","NanumGothicCoding",Consolas,"DejaVu Sans Mono",monospace;font-size:11.5px;white-space:nowrap}
      .pdg .srs-rb i{width:14px;height:14px;border-radius:50%;border:1px solid #555;background:#fff;flex:none}
      .pdg .srs-rb.on i{border:0;background:radial-gradient(circle,#fff 0 2.6px,#005fb8 3.2px)}
      .pdg .srs-rb.sm{font-size:10.5px;gap:6px;letter-spacing:-.2px}
      .pdg .srs-t .r span{font-family:"D2Coding",Consolas,"DejaVu Sans Mono",monospace;font-size:11.5px;text-align:center;padding:8px 2px}
      .pdg .srs-t .r span:first-child{text-align:left;padding-left:5px;background:#fff}
      .pdg .srs-t .hd span:first-child{background:#fff}
      .pdg .srs-hs{position:absolute;left:0;right:14px;bottom:0;height:14px;background:#f0f0f0;border-top:1px solid #d0d0d0}
      .pdg .srs-hs i{position:absolute;top:3px;bottom:3px;left:30px;width:20px;background:#a8a8a8;border-radius:1px}
      .pdg .srs-pb{position:absolute;border:1px solid #bcbcbc;background:#e6e6e6;overflow:hidden}
      .pdg .srs-pb i{position:absolute;left:0;top:0;bottom:0;width:0;background:#06b025}
      .pdg .srs-pb b{position:absolute;inset:0;display:grid;place-items:center;font-weight:400;font-size:12px;color:#111}
      .pdg .srs-btn{background:#fdfdfd;border-color:#d2d2d2;border-radius:4px;font-family:"D2Coding",Consolas,"DejaVu Sans Mono",monospace;font-size:11.5px;white-space:nowrap}
      </style>
      <div class="tb"><span class="ic"></span>Form<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
      <div class="ab srs-m" style="left:22px;top:81px;font-size:11px">www.leesunghyung.com&nbsp;&nbsp;Ver. 1.0</div><div class="qb srs-btn" style="left:231px;top:71px;width:48px;height:32px">Info.</div>
      <div class="ab srs-m" style="left:27px;top:117px">Damping</div><div class="ab srs-m" style="left:127px;top:117px">Octave</div><div class="ab srs-m" style="left:306px;top:117px">Select how to paste</div>
      <div class="gbx" style="left:21px;top:139px;width:90px;height:91px;background:#f0f0f0;border-color:#333"></div>
      <div class="gbx" style="left:121px;top:139px;width:160px;height:91px;background:#f0f0f0;border-color:#333"></div>
      <div class="gbx" style="left:301px;top:139px;width:259px;height:91px;background:#f0f0f0;border-color:#333"></div>
      ${rad('srs-d2', 31, 167, '2%')}${rad('srs-d3', 31, 197, '3%')}${rad('srs-o6', 130, 167, '1/6')}${rad('srs-o12', 130, 197, '1/12')}
      <div class="ab srs-rb sm on" style="left:310px;top:158px"><i></i>Once to the left of the time column</div><div class="ab srs-rb sm" style="left:310px;top:188px"><i></i>Each acceleration in time column</div>
      <div class="gbx srs-m" id="srs-m1" style="left:21px;top:251px;width:260px;height:40px;padding:4px 6px;border-color:#333"></div>
      <div class="tbl srs-t" style="left:21px;top:300px;width:260px;height:191px"><div class="r hd" style="top:0"><span style="width:26px"></span><span style="width:110px">Hz</span><span style="width:108px">G</span></div><div id="srs-rr"></div><div class="sb"><i id="srs-rs" style="display:none;height:45%"></i></div></div>
      <div class="gbx srs-m" id="srs-m2" style="left:21px;top:500px;width:260px;height:40px;padding:4px 6px;border-color:#333"></div>
      <div class="tbl srs-t" style="left:21px;top:550px;width:260px;height:190px"><div class="r hd" style="top:0"><span style="width:26px"></span><span style="width:76px">s</span><span style="width:72px">G</span><span style="width:72px">G</span></div><div id="srs-ir"></div><div class="sb"><i id="srs-is" style="display:none;height:12px"></i></div><div class="srs-hs"><i id="srs-ih" style="display:none;width:150px;left:16px"></i></div></div>
      <div class="ab" style="left:306px;top:277px;font-size:12px">${L('Status', '상태창')}</div>
      <div class="gbx" style="left:301px;top:298px;width:259px;height:442px;background:#f0f0f0;border-color:#333"></div>
      ${stl(318, 'Recognized Number of IERS')}${stl(368, 'Recognized Time Step')}${stl(418, 'Recognized Number of Time Steps')}
      ${[318, 368, 418].map((y, i) => `<div class="vbx" id="srs-v${i}" style="left:470px;top:${y}px;width:78px;height:40px;font:400 11.5px Consolas,'DejaVu Sans Mono',monospace"></div>`).join('')}
      <div class="gbx" style="left:580px;top:139px;width:499px;height:450px;background:#f0f0f0;border-color:#333"></div>
      <canvas id="srs-cv" class="ab" style="left:589px;top:148px;width:${PW}px;height:${PH}px" width="${PW * 2}" height="${PH * 2}"></canvas>
      <div class="srs-pb" style="left:580px;top:609px;width:499px;height:40px"><i id="srs-pi"></i><b id="srs-pt">0%</b></div>
      ${Object.entries({ start: 'Start', copy: 'Copy to Clipboard', reset: 'Reset' }).map(([k, s]) => `<div class="qb srs-btn" id="srs-${k}" style="left:${BT[k][0]}px;top:${BT[k][1]}px;width:123px;height:33px">${s}</div>`).join('')}
      <div class="toast" id="srs-toast" style="left:640px;top:660px">✓ ${L(`Copied ${FR.length} rows · Frequency (Hz), SRS (G) × ${NS}`, `${FR.length}행 복사됨 · 주파수 (Hz), SRS (G) × ${NS}`)}</div>
      ${xlwin(XR, 'srs-xr', ['Freq (Hz)', 'RRS (G)'])}
      ${xlwin(XI, 'srs-xi', ['Time (s)', 'IERS 1', 'IERS 2', 'IERS 3'], ichart)}
      ${xlwin(XO, 'srs-xo', ['', '', '', ''])}`;
    }
    let E = {}, cv;
    function mount(gui) {
      const q = s => gui.querySelector(s), cells = id => { const m = {}; gui.querySelectorAll(`#${id} [data-c]`).forEach(e => m[e.dataset.c] = e); return m };
      E = { d2: q('#srs-d2'), d3: q('#srs-d3'), o6: q('#srs-o6'), m1: q('#srs-m1'), m2: q('#srs-m2'), rr: q('#srs-rr'), rs: q('#srs-rs'), ir: q('#srs-ir'), is: q('#srs-is'), ih: q('#srs-ih'),
        v: [0, 1, 2].map(i => q('#srs-v' + i)), pi: q('#srs-pi'), pt: q('#srs-pt'), toast: q('#srs-toast'), xr: q('#srs-xr'), xi: q('#srs-xi'), xo: q('#srs-xo'),
        sr: q('#srs-xr .sel'), si: q('#srs-xi .sel'), cr: cells('srs-xr'), ci: cells('srs-xi'), co: cells('srs-xo') };
      /* 엑셀 내용(고정): RRS 표, IERS 시간이력(Excel 일반 서식) */
      RRS.forEach(([f, a], i) => { if (i + 1 < XR.rows) { E.cr[`${i + 1},0`].textContent = f; E.cr[`${i + 1},1`].textContent = a } });
      for (let r = 1; r < XI.rows; r++) { E.ci[`${r},0`].textContent = +(r * DT).toFixed(3); for (let s = 0; s < NS; s++) E.ci[`${r},${s + 1}`].textContent = xg(D.X[s][r - 1]) }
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
      const z3 = t >= tm.d3 && !cleared; E.d2.classList.toggle('on', !z3); E.d3.classList.toggle('on', z3); E.o6.classList.add('on');
      /* RRS: 엑셀에서 선택 → Ctrl+C → 표에 붙여넣기 */
      win(E.xr, span(t, ...tm.xr), span(t, ...tm.xrout), 60);
      const rs = span(t, ...tm.rsel);
      selbox(E.sr, XR, t >= tm.rsel[0] && t < tm.xrout[1], 0, 1, rs < .3 ? 1 : 2, Math.max(1, Math.ceil(rs * 8)), t >= 3.15);
      const nr = cleared ? 0 : Math.floor(span(t, ...tm.rfill) * 6);
      if (nr !== nR) { nR = nr; E.rr.innerHTML = RRS.slice(0, nr).map(([f, a], i) => trow([[26, i + 1], [110, f6(f)], [108, f6(a)]], 31 + i * 31)).join(''); E.rs.style.display = nr ? 'block' : 'none' }
      E.m1.textContent = !cleared && t >= tm.rfill[1] ? 'Paste Complete' : '';
      /* IERS: Time + IERS 1~3 열 → 붙여넣기 */
      win(E.xi, span(t, ...tm.xi), span(t, ...tm.xiout), 60);
      const is = span(t, ...tm.isel);
      selbox(E.si, XI, t >= tm.isel[0] && t < tm.xiout[1], 0, 1, Math.max(1, Math.ceil(Math.min(1, is * 1.6) * 4)), Math.max(1, Math.ceil(is * 12)), t >= 6.25);
      const ni = cleared ? 0 : Math.floor(span(t, ...tm.ifill) * 6);
      if (ni !== nI) { nI = ni; E.ir.innerHTML = Array.from({ length: ni }, (_, i) => trow([[26, i + 1], [76, f6((i + 1) * DT)], [72, f6(D.X[0][i])], [72, f6(D.X[1][i])]], 31 + i * 31)).join(''); E.is.style.display = E.ih.style.display = ni ? 'block' : 'none' }
      E.m2.textContent = !cleared && t >= tm.ifill[1] ? 'Paste Complete' : '';
      /* 상태창: IERS 개수, 시간 간격, 시간 스텝 수 */
      const on = i => !cleared && t >= tm.st[i], sv = i => span(t, tm.st[i], tm.st[i + 1]);
      E.v[0].textContent = on(0) ? `${Math.max(1, Math.round(NS * sv(0)))} sets` : '';
      E.v[1].textContent = on(1) ? `${(DT * (1 + 4 * (1 - sv(1)))).toFixed(4)} s` : '';
      E.v[2].textContent = on(2) ? `${Math.round(N * sv(2))} rows` : '';
      /* Start: 진행 막대 + 주파수마다 SRS 점이 늘어남 */
      const p = cleared ? 0 : span(t, ...tm.run), pr = Math.round(p * 100);
      E.pi.style.width = pr + '%'; E.pt.textContent = pr + '%';
      const fl = t >= tm.reset && t < tm.reset + .3 ? 1 - (t - tm.reset) / .3 : 0;
      plot(fl ? 1 : p, ZETA, fl ? +fl.toFixed(2) : 0);
      /* Copy to Clipboard → 알림 → srs_result.xlsx 에 붙여넣기 */
      E.toast.style.opacity = t >= tm.copy + .1 && t < 16.4 ? Math.min(1, (t - tm.copy - .1) * 6, (16.4 - t) * 4) : 0;
      win(E.xo, span(t, ...tm.xo), span(t, ...tm.xoout), -60);
      const no = Math.floor(span(t, ...tm.ofill) * XO.rows);
      if (no !== nO) { nO = no; for (const k in E.co) E.co[k].textContent = parseInt(k) < no ? E.co[k].dataset.v : '' }
    }
    return { W, H, T, poster: 13.2, html, mount, render, cursor, clicks, keys };
  });
})();
