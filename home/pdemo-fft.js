/* FFT 분석기 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, PyQt) 화면을 단순하게 다시 그린 것입니다.
   예제 신호 = 사이트 계산과정 페이지와 같은 합성 신호: 0.5 sin(2π·2.5t) + 0.3 sin(2π·8t) + 0.2 sin(2π·25t), Fs 200 Hz, N 2000
   Spectrum 은 브라우저에서 직접 DFT 로 계산합니다(미리 그려 둔 그림 아님). 회사 데이터 없음 */
PDEMO.register('fft', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1100, H = 670, Y = 30;                 // Y = 제목줄 높이(원래 화면 좌표에 더함)
  const N = 2000, FS = 200, DT = 1 / FS;
  const sig = n => { const t = n * DT; return .5 * Math.sin(2 * Math.PI * 2.5 * t) + .3 * Math.sin(2 * Math.PI * 8 * t) + .2 * Math.sin(2 * Math.PI * 25 * t) };
  const X = []; for (let n = 0; n < N; n++) X.push(sig(n));
  /* 단측 Amplitude Spectrum: |X[k]|/N, 0 과 Fs/2 를 뺀 양의 주파수는 2배 */
  const C = [], Sn = []; for (let i = 0; i < N; i++) { C.push(Math.cos(2 * Math.PI * i / N)); Sn.push(Math.sin(2 * Math.PI * i / N)) }
  const F = [], A = [];
  for (let k = 0; k <= N / 2; k++) { let re = 0, im = 0, idx = 0; for (let n = 0; n < N; n++) { re += X[n] * C[idx]; im -= X[n] * Sn[idx]; idx += k; if (idx >= N) idx -= N }
    let a = Math.hypot(re, im) / N; if (k > 0 && k < N / 2) a *= 2; F.push(k * FS / N); A.push(a) }
  /* Peak: 0.05 G 이상, 서로 10칸 이상 떨어진 극댓값, 큰 순서 */
  let pk = []; for (let k = 1; k < A.length - 1; k++) if (A[k] >= .05 && A[k] >= A[k - 1] && A[k] >= A[k + 1]) pk.push(k);
  pk.sort((a, b) => A[b] - A[a]); const PK = []; for (const k of pk) if (PK.every(j => Math.abs(j - k) >= 10)) PK.push(k);
  const num = v => { const s = String(+v.toFixed(6)); return s.indexOf('.') < 0 ? s + '.0' : s };

  /* 시간표(초) */
  const T = 19;
  const tm = { xin: [.3, .8], sel: [1.55, 2.1], xout: [2.9, 3.3], fill: [3.8, 4.5], st: [4.7, 5.1, 5.5, 5.9], start: 6.4, busy: [6.6, 7.3], draw: [7.3, 9.3], add: [10.4, 11.5, 12.6], copy: 14.0, x2in: [14.4, 14.9], x2fill: [15.6, 16.0], x2out: [16.7, 17.1], reset: 17.6 };
  const XL = { x: 600, y: 100 + Y, w: 440, h: 330 }, XL2 = { x: 40, y: 120 + Y, w: 420, h: 310 };
  const cell = (b, c, r) => [b.x + 30 + c * 100 + 50, b.y + 30 + 22 + r * 22 + 11];  // 엑셀 창 칸 가운데
  const a1 = cell(XL, 0, 0), b12 = cell(XL, 1, 11), x2a1 = cell(XL2, 0, 0);
  const BT = { start: [610, 590], add: [860, 550], rem: [680, 550], copy: [770, 590], reset: [930, 590] };
  const ctr = b => [BT[b][0] + 62, BT[b][1] + Y + 17];
  const cursor = [[0, 760, 640], [.9, 760, 640], [1.4, a1[0], a1[1]], [1.55, a1[0], a1[1]], [2.1, b12[0], b12[1]], [2.9, b12[0], b12[1]], [3.5, 150, 330], [5.6, 150, 330],
    [6.3, ...ctr('start')], [9.8, ...ctr('start')], [10.3, ...ctr('add')], [13.2, ...ctr('add')], [13.8, ...ctr('copy')], [14.5, ...ctr('copy')], [15.0, ...x2a1], [16.9, ...x2a1], [17.5, ...ctr('reset')], [19, ...ctr('reset')]];
  const clicks = [[1.5], [3.5], [tm.start, '#b-start'], ...tm.add.map(s => [s, '#b-add']), [tm.copy, '#b-copy'], [15.05], [tm.reset, '#b-reset']];
  const keys = [[2.2, 2.8, 'Ctrl + C'], [3.6, 4.1, 'Ctrl + V'], [15.2, 15.7, 'Ctrl + V']];

  /* 그래프(matplotlib 모양): 캔버스 500×408 가상 px, 2배 해상도 */
  const PW = 500, PH = 408, ax = { l: 78, r: 452, t: 44, b: 352 }, xr = [-5, 105], yr = [-.025, .525];
  const px = f => ax.l + (f - xr[0]) / (xr[1] - xr[0]) * (ax.r - ax.l), py = a => ax.b - (a - yr[0]) / (yr[1] - yr[0]) * (ax.b - ax.t);
  let g, cv, lastKey = '';
  function plot(fr, np, flash) {
    const key = fr.toFixed(3) + '|' + np + '|' + flash; if (key === lastKey) return; lastKey = key;
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, PW, PH);
    if (fr <= 0) return;
    g.font = '15px "DejaVu Sans",Arial,sans-serif'; g.fillStyle = '#000'; g.textAlign = 'center'; g.fillText('FFT Spectrum', (ax.l + ax.r) / 2, ax.t - 10);
    g.strokeStyle = '#b0b0b0'; g.lineWidth = .8; g.font = '12.5px "DejaVu Sans",Arial,sans-serif';
    for (let f = 0; f <= 100; f += 20) { g.beginPath(); g.moveTo(px(f), ax.t); g.lineTo(px(f), ax.b); g.stroke(); g.fillText(String(f), px(f), ax.b + 18) }
    g.textAlign = 'right';
    for (let a = 0; a <= .5001; a += .1) { g.beginPath(); g.moveTo(ax.l, py(a)); g.lineTo(ax.r, py(a)); g.stroke(); g.fillText(a.toFixed(1), ax.l - 8, py(a) + 4) }
    g.strokeStyle = '#000'; g.lineWidth = 1; g.strokeRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t);
    g.textAlign = 'center'; g.font = '13.5px "DejaVu Sans",Arial,sans-serif'; g.fillText('Frequency [Hz]', (ax.l + ax.r) / 2, ax.b + 40);
    g.save(); g.translate(ax.l - 46, (ax.t + ax.b) / 2); g.rotate(-Math.PI / 2); g.fillText('Amplitude [G]', 0, 0); g.restore();
    /* 파란 선: 0 Hz 부터 fr 비율만큼 */
    const kmax = Math.round(fr * (A.length - 1));
    g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
    g.strokeStyle = '#1f3cff'; g.lineWidth = 1.6; g.beginPath(); for (let k = 0; k <= kmax; k++) { const x = px(F[k]), y = py(A[k]); k ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke();
    if (fr < 1) { g.fillStyle = '#1f3cff'; g.beginPath(); g.arc(px(F[kmax]), py(A[kmax]), 3, 0, 7); g.fill() }
    /* Peak 표시: 빨간 점선 + 글자 */
    g.setLineDash([5, 4]); g.strokeStyle = '#e8161b'; g.lineWidth = 1.4;
    for (let i = 0; i < np; i++) { const k = PK[i], x = px(F[k]), y = py(A[k]); g.beginPath(); g.moveTo(x, py(0)); g.lineTo(x, y); g.lineTo(px(0), y); g.stroke() }
    g.restore(); g.setLineDash([]); g.fillStyle = '#e8161b'; g.font = '11.5px "DejaVu Sans",Arial,sans-serif'; g.textAlign = 'left';
    for (let i = 0; i < np; i++) { const k = PK[i]; g.fillText(`${F[k].toFixed(2)} Hz, ${A[k].toFixed(2)} G`, Math.max(px(0) - 34, px(F[k]) - 44 + (i === 2 ? 50 : 0)), py(A[k]) - 9) }
    if (flash) { g.fillStyle = `rgba(59,132,196,${flash * .18})`; g.fillRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t) }
  }
  const row = (i, a, b, top) => `<div class="r" style="top:${top}px"><span style="width:40px">${i}</span><span style="width:102px">${a}</span><span style="width:104px">${b}</span></div>`;
  const xlwin = (b, id, name, hdA, hdB, chart) => `<div class="xl" id="${id}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px"><div class="xt"><i></i>${name}</div>
    <div class="xc xh" style="top:30px;left:0"><span style="width:30px"></span><span style="width:100px">A</span><span style="width:100px">B</span><span style="width:${b.w - 230}px">C</span></div>
    ${Array.from({ length: 12 }, (_, r) => `<div class="xc" style="top:${52 + r * 22}px;left:0"><span style="width:30px">${r + 1}</span><span style="width:100px" data-c="${r}a">${r ? '' : hdA}</span><span style="width:100px" data-c="${r}b">${r ? '' : hdB}</span></div>`).join('')}
    ${chart ? `<svg class="ab" style="left:240px;top:64px" width="${b.w - 252}" height="150" viewBox="0 0 188 150"><rect x=".5" y=".5" width="187" height="149" fill="#fff" stroke="#d0d0d0"/><text x="94" y="16" font-size="10" text-anchor="middle" fill="#444">${chart.t}</text><path d="${chart.d}" fill="none" stroke="#3f6fb5" stroke-width="1.2"/><line x1="10" x2="180" y1="85" y2="85" stroke="#bbb" stroke-width=".6"/></svg>` : ''}
    <div class="sel" style="display:none"></div></div>`;
  /* 엑셀 창 작은 그래프: 처음 1.2초 시간이력 */
  let d = ''; for (let n = 0; n <= 240; n++) d += (n ? 'L' : 'M') + (10 + n * 170 / 240).toFixed(1) + ' ' + (85 - sig(n) * 58).toFixed(1);

  function html() {
    const stl = (y, lab) => `<div class="gbx" style="left:310px;top:${y + Y}px;width:150px;height:40px;padding:6px 8px">${lab}</div>`;
    return `<div class="tb"><span class="ic"></span>FFT Analyzer<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
    <div class="ab" style="left:24px;top:${22 + Y}px">Ver. 1.1</div><div class="qb" style="left:90px;top:${10 + Y}px;width:50px;height:34px">Info.</div>
    <div class="gbx" id="msg" style="left:20px;top:${60 + Y}px;width:261px;height:40px;padding:6px 8px"></div>
    <div class="tbl" id="tbl" style="left:20px;top:${110 + Y}px;width:261px;height:522px"><div class="r hd" style="top:0"><span style="width:40px"></span><span style="width:102px">${L('Time [s]', '시간 [s]')}</span><span style="width:104px">${L('Accel. [G]', '가속도 [G]')}</span></div><div id="rows"></div><div class="sb"><i id="sbi" style="display:none"></i></div></div>
    <div class="ab" style="left:305px;top:${40 + Y}px">Status</div>
    <div class="gbx" style="left:300px;top:${64 + Y}px;width:261px;height:566px;background:#f0f0f0"></div>
    ${stl(80, L('Signal length', '신호의 길이'))}${stl(130, L('Sampling freq. (Fs)', '샘플링 주파수 (Fs)'))}${stl(180, L('Time step (dt)', '시간 간격 (dt)'))}${stl(230, L('Detected peaks', '탐색된 피크 수'))}
    ${[80, 130, 180, 230].map((y, i) => `<div class="vbx" id="v${i}" style="left:470px;top:${y + Y}px;width:80px;height:40px"></div>`).join('')}
    <div class="gbx" style="left:580px;top:${62 + Y}px;width:500px;height:32px;background:#f0f0f0;display:flex;align-items:center;gap:3px;padding:0 4px;font-size:16px;color:#222">⌂ ← → <span style="margin-left:8px">✥ ⌕ ☰ ⟋</span><span style="margin-left:8px">▣</span></div>
    <canvas id="cv" class="ab" style="left:580px;top:${102 + Y}px;width:${PW}px;height:${PH}px" width="${PW * 2}" height="${PH * 2}"></canvas>
    <div class="busy" id="busy" style="left:700px;top:${260 + Y}px;width:260px"><b>FFT</b> · N = 2000 → ${L('computing…', '계산 중…')}<div class="bar"><i id="busyb"></i></div></div>
    ${Object.entries({ rem: 'Remove Peak', add: 'Add Peak', start: 'Start', copy: 'Copy to Clipboard', reset: 'Reset' }).map(([k, s]) => `<div class="qb" id="b-${k}" style="left:${BT[k][0]}px;top:${BT[k][1] + Y}px;width:125px;height:34px">${s}</div>`).join('')}
    <div class="toast" id="toast" style="left:700px;top:${516 + Y}px">✓ ${L('Copied 1,001 rows · Frequency [Hz], Amplitude [G]', '1,001행 복사됨 · 주파수 [Hz], 진폭 [G]')}</div>
    ${xlwin(XL, 'xl1', 'time_history.xlsx', L('Time [s]', '시간 [s]'), L('Accel. [G]', '가속도 [G]'), { t: L('Acceleration [G]', '가속도 [G]'), d })}
    ${xlwin(XL2, 'xl2', 'spectrum.xlsx', 'Freq. [Hz]', 'Amp. [G]', null)}`;
  }
  let E = {};
  function mount(gui) {
    const q = s => gui.querySelector(s);
    E = { msg: q('#msg'), rows: q('#rows'), sbi: q('#sbi'), v: [0, 1, 2, 3].map(i => q('#v' + i)), busy: q('#busy'), busyb: q('#busyb'), toast: q('#toast'), xl1: q('#xl1'), xl2: q('#xl2'), sel: q('#xl1 .sel'), c1: [...gui.querySelectorAll('#xl1 [data-c]')], c2: [...gui.querySelectorAll('#xl2 [data-c]')] };
    cv = q('#cv'); g = cv.getContext('2d'); lastKey = ''; nRows = -1; x1fill = -1; x2fill = -1;
  }
  let nRows = -1, x1fill = -1, x2fill = -1;
  function render(t) {
    const cleared = t >= tm.reset;
    /* 엑셀 1: 들어옴 → 드래그 선택 → Ctrl+C → 나감 */
    const in1 = ease(span(t, ...tm.xin)), out1 = ease(span(t, ...tm.xout));
    E.xl1.style.opacity = in1 * (1 - out1); E.xl1.style.transform = `translate(${(1 - in1) * 60}px,${out1 * 40}px)`; E.xl1.style.visibility = in1 * (1 - out1) > 0 ? 'visible' : 'hidden';
    if (x1fill !== 1) { E.c1.forEach(e => { const [r, c] = [parseInt(e.dataset.c), e.dataset.c.slice(-1)]; if (r) e.textContent = num(c === 'a' ? (r - 1) * DT : X[r - 1]) }); x1fill = 1 }
    const s = span(t, ...tm.sel);
    if (t >= tm.sel[0] && t < tm.xout[1]) { const rr = Math.max(1, Math.ceil(s * 12)); Object.assign(E.sel.style, { display: 'block', left: '30px', top: '52px', width: (s < .35 ? 100 : 200) + 'px', height: rr * 22 + 'px' }); E.sel.classList.toggle('ants', t >= 2.2) } else E.sel.style.display = 'none';
    /* 표에 붙여넣기 */
    const nr = cleared ? 0 : Math.floor(span(t, ...tm.fill) * 16);
    if (nr !== nRows) { nRows = nr; E.rows.innerHTML = Array.from({ length: nr }, (_, i) => row(i + 1, num(i * DT), num(X[i]), 31 + i * 31)).join(''); E.sbi.style.display = nr ? 'block' : 'none'; E.sbi.style.height = '3%' }
    E.msg.textContent = !cleared && t >= tm.fill[1] ? L('Paste complete', '붙여넣기 완료') : cleared && t < tm.reset + 1.2 ? L('Reset', '초기화되었습니다') : '';
    /* Status 값: 차례로 숫자 올라감 */
    const sv = [span(t, tm.st[0], tm.st[1]), span(t, tm.st[1], tm.st[2]), span(t, tm.st[2], tm.st[3])];
    const on = i => !cleared && t >= tm.st[i];
    E.v[0].textContent = on(0) ? String(Math.round(N * sv[0])) : '';
    E.v[1].textContent = on(1) ? (FS * sv[1]).toFixed(3) + '\n Hz' : '';
    E.v[2].textContent = on(2) ? (sv[2] < 1 ? (DT * (2 - sv[2])).toFixed(6) : DT.toFixed(6)) : '';
    E.v[3].textContent = !cleared && t >= tm.draw[1] + .1 ? String(PK.length) : '';
    /* FFT 계산 중 → 그래프 그리기 → Peak 하나씩 */
    const bz = t >= tm.busy[0] && t < tm.busy[1]; E.busy.style.opacity = bz ? Math.min(1, (t - tm.busy[0]) * 8, (tm.busy[1] - t) * 8) : 0; E.busyb.style.width = span(t, ...tm.busy) * 100 + '%';
    const fr = cleared ? 0 : t < tm.draw[0] ? 0 : span(t, ...tm.draw);
    const np = cleared ? 0 : tm.add.filter(a => t >= a + .05).length;
    const fl = t >= tm.reset && t < tm.reset + .3 ? 1 - (t - tm.reset) / .3 : 0;
    plot(fr > 0 ? (fr < 1 ? fr : 1) : (fl ? 1 : 0), fl ? PK.length : np, fl ? +fl.toFixed(2) : 0);
    /* 복사 알림 + 엑셀 2 에 붙여넣기 */
    E.toast.style.opacity = t >= tm.copy + .1 && t < 16.6 ? Math.min(1, (t - tm.copy - .1) * 6, (16.6 - t) * 4) : 0;
    const in2 = ease(span(t, ...tm.x2in)), out2 = ease(span(t, ...tm.x2out));
    E.xl2.style.opacity = in2 * (1 - out2); E.xl2.style.transform = `translate(${(1 - in2) * -60}px,${out2 * 40}px)`; E.xl2.style.visibility = in2 * (1 - out2) > 0 ? 'visible' : 'hidden';
    const f2 = Math.floor(span(t, ...tm.x2fill) * 11);
    if (f2 !== x2fill) { x2fill = f2; E.c2.forEach(e => { const r = parseInt(e.dataset.c), c = e.dataset.c.slice(-1); if (r) e.textContent = r <= f2 ? (c === 'a' ? F[r + 19].toFixed(1) : num(A[r + 19])) : '' }) }
  }
  return { follow: true, rate: .7, W, H, T, poster: 13.4, html, mount, render, cursor, clicks, keys };
});
