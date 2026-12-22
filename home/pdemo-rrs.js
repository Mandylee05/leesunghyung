/* RRS 검증 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, Tkinter) 입력 창과 결과 보기 창을 단순하게 다시 그린 것입니다.
   예제 = 사이트 RRS 검증 페이지 그림과 같은 합성 값: RRS 수평(H)·수직(V) 19개 점(0.5~50 Hz), FRS = SSE, Damping 3 %, broadened ±15 % 합성 곡선
   RRS/FRS 여유율(최소값·진동수)은 브라우저에서 직접 계산합니다(미리 그려 둔 그림 아님). 회사·실제 기기 데이터 없음 */
PDEMO.register('rrs', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1100, H = 670, Y = 30;
  /* RRS (Excel 에서 붙여넣는 값) */
  const RH = [[.5, .16], [.8, .48], [1, .48], [1.5, .77], [2, 1.29], [2.5, 3.37], [3, 3.37], [4, 3.37], [5, 1.66], [6, 3.63], [8, 4.91], [10, 4.63], [12.5, 3.41], [16, 3.41], [20, 2.03], [25, .95], [33, .85], [40, .86], [50, .86]];
  const RV = [[.5, .09], [.8, .15], [1, .21], [1.5, .21], [2, .29], [2.5, .41], [3, .41], [4, .44], [5, .74], [6, .81], [8, 2.05], [10, 3.46], [12.5, 3.46], [16, 3.46], [20, 2.76], [25, 2.76], [33, 1.1], [40, .67], [50, .56]];
  /* FRS 이미지 안의 파란 곡선(합성, Log-Log 꺾은선). 넓힌 봉우리(±15 %)는 평평한 구간 */
  const FH = [[.5, .14], [.55, .15], [.6, .2], [.7, .28], [.8, .4], [.9, .42], [1.2, .44], [1.35, .6], [1.5, .7], [1.7, .72], [1.9, 1.05], [2, 1.15], [2.2, 1.4], [2.35, 2.1], [2.5, 3], [3.6, 3], [3.8, 2.9], [4, 2], [4.4, 1.1], [4.8, .88], [5.2, 1], [5.6, 1.3], [6, 1.6], [6.5, 2.4], [6.75, 3.2], [6.95, 4.03], [9.3, 4.03], [9.6, 3.6], [10.2, 2.6], [10.8, 1.8], [11.3, 2], [11.8, 3], [16.2, 3], [17, 2.4], [18, 1.3], [20, 1.1], [22, .8], [25, .75], [28, .74], [33, .76], [40, .78], [50, .78]];
  const FV = [[.5, .078], [.6, .08], [.7, .1], [.8, .13], [.9, .15], [1, .18], [1.2, .185], [1.5, .19], [1.7, .22], [1.8, .244], [1.9, .25], [2.1, .26], [2.3, .33], [2.6, .37], [3.5, .37], [3.8, .36], [4.2, .38], [4.6, .55], [5, .62], [5.5, .66], [6, .68], [6.5, .75], [7, 1.1], [7.6, 1.6], [8, 1.9], [8.5, 2.1], [9, 2.45], [9.4, 2.75], [9.8, 3.01], [14, 3.01], [14.5, 2.6], [15.5, 1.9], [16.5, 1.55], [17, 1.6], [17.5, 2], [18.2, 2.45], [24, 2.45], [25, 2.3], [27, 1.6], [30, 1], [33, .75], [40, .55], [50, .5]];
  const li = (Pt, f) => { for (let i = 0; i < Pt.length - 1; i++) { const a = Pt[i], b = Pt[i + 1]; if (f <= b[0]) { const u = Math.log(f / a[0]) / Math.log(b[0] / a[0]); return Math.exp(Math.log(a[1]) + u * Math.log(b[1] / a[1])) } } return Pt[Pt.length - 1][1] };
  /* 여유율 Margin(f) = RRS(f)/FRS(f), 0.5~50 Hz 로그 600칸 */
  function margin(R, F) { let mn = 9, fm = 0; for (let i = 0; i <= 600; i++) { const f = .5 * Math.pow(100, i / 600), m = li(R, f) / li(F, f); if (m < mn) { mn = m; fm = f } } return { mn, fm, pk: Math.max(...F.map(p => p[1])) } }
  const IM = [{ R: RH, F: FH, dir: 'E-W', hv: 'H', file: 'frs_H.png', M: margin(RH, FH) }, { R: RV, F: FV, dir: 'V-S', hv: 'V', file: 'frs_V.png', M: margin(RV, FV) }];
  const n1 = v => { const s = String(v); return s.indexOf('.') < 0 ? s + '.0' : s };

  /* 시간표(초) */
  const T = 19.6;
  const tm = { dlg: [.95, 1.15], selH: 1.55, selV: 1.95, open: 2.45, xin: [2.75, 3.15], sel1: [3.35, 3.9], fillH: [4.95, 5.35], drag: [5.7, 6.3], sel2: [6.5, 7.0], fillV: [7.85, 8.25], xout: [8.3, 8.6], run: 8.9, busy: [9.0, 9.9], vin: [9.9, 10.2],
    im: [{ ocr: 10.3, dir: 10.45, frame: 10.6, draw: [10.8, 12.0], judge: 12.15 }, { ocr: 13.2, dir: 13.35, frame: 13.45, draw: [13.6, 14.6], judge: 14.75 }], next: 13.0, copy: 15.4, close: 17.0, hclr: 17.8, vclr: 18.45 };
  /* 위치(가상 px) */
  const DL = { x: 290, y: 140, w: 520, h: 300 };                 // 파일 열기 창
  const XW = 400, XH = 316, XR = 660, XLx = 40, XY = 150;          // Excel 창(오른쪽 → 왼쪽으로 끌어 옮김)
  const VW = { x: 20, y: 36, w: 1060, h: 628 };                  // 결과 보기 창
  const cellXY = (x0, c, r) => [x0 + 30 + c * 90 + 45, XY + 52 + r * 22 + 11];
  const A2 = cellXY(XR, 0, 1), B12 = cellXY(XR, 1, 11), C2 = cellXY(XLx, 2, 1), D12 = cellXY(XLx, 3, 11);
  const fileRow = i => [DL.x + 170, DL.y + 86 + i * 34], openB = [DL.x + DL.w - 158 + 42, DL.y + DL.h - 40 + 14];
  const vb = (x, w) => [VW.x + x + w / 2, VW.y + 48];
  const cursor = [[0, 560, 400], [.4, 560, 400], [.85, 178, 117], [1.0, 178, 117], [1.45, ...fileRow(0)], [1.6, ...fileRow(0)], [1.85, ...fileRow(1)], [2.0, ...fileRow(1)], [2.35, ...openB], [2.55, ...openB],
    [3.25, ...A2], [3.4, ...A2], [3.9, ...B12], [4.4, ...B12], [4.8, 270, 430], [5.4, 270, 430], [5.62, XR + 200, XY + 15], [5.7, XR + 200, XY + 15], [6.3, XLx + 200, XY + 15], [6.42, ...C2], [6.52, ...C2], [7.0, ...D12], [7.45, ...D12], [7.75, 830, 430], [8.3, 830, 430],
    [8.8, 550, 642], [9.95, 550, 642], [12.5, ...vb(108, 92)], [13.1, ...vb(108, 92)], [14.95, ...vb(206, 150)], [15.5, ...vb(206, 150)], [16.6, ...vb(960, 88)], [17.1, ...vb(960, 88)], [17.65, 476, 232], [17.9, 476, 232], [18.3, 1024, 232], [18.6, 1024, 232], [19.6, 560, 400]];
  const clicks = [[tm.dlg[0], '#r-frs'], [tm.selH], [tm.selV], [tm.open, '#r-open'], [3.37], [5.66], [6.5], [tm.run, '#r-run'], [tm.next, '#r-next'], [tm.copy, '#r-copy'], [tm.close, '#r-close'], [tm.hclr, '#r-hclr'], [tm.vclr, '#r-vclr']];
  const keys = [[1.72, 2.2, 'Ctrl + Click'], [4.0, 4.45, 'Ctrl + C'], [4.85, 5.3, 'Ctrl + V'], [7.05, 7.45, 'Ctrl + C'], [7.8, 8.25, 'Ctrl + V']];

  /* FRS 그래프 이미지(가로축이 50 → 0.5 로 뒤집힌 Log-Log). 캔버스 780×472, 2배 해상도 */
  const PW = 780, PH = 472, ax = { l: 92, r: 744, t: 76, b: 382 };
  const lx = f => ax.r - Math.log(f / .5) / Math.log(100) * (ax.r - ax.l), ly = a => ax.b - Math.log(a / .05) / Math.log(700) * (ax.b - ax.t);
  const FN = '"DejaVu Sans",Arial,sans-serif', FM = '"DejaVu Sans Mono",Consolas,monospace';
  let g, cv, lastKey = '';
  function plot(k, ocr, frame, fr, flash) {
    const key = [k, ocr, frame, fr.toFixed(3), flash].join('|'); if (key === lastKey) return; lastKey = key;
    const im = IM[k];
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, PW, PH);
    g.fillStyle = '#000'; g.textAlign = 'center'; g.font = `16px ${FN}`; g.fillText('Floor Response Spectrum', (ax.l + ax.r) / 2, 26);
    /* 격자 */
    g.lineWidth = .8;
    for (let d = .1; d <= 10; d *= 10) for (let m = 1; m <= 9; m++) { const f = d * m; if (f < .5 || f > 50) continue; g.strokeStyle = m === 1 || m === 2 || m === 5 ? '#555' : '#9a9a9a'; g.beginPath(); g.moveTo(lx(f), ax.t); g.lineTo(lx(f), ax.b); g.stroke() }
    for (let d = .01; d <= 10; d *= 10) for (let m = 1; m <= 9; m++) { const a = d * m; if (a < .05 || a > 35) continue; g.strokeStyle = m === 1 ? '#555' : '#a8a8a8'; g.beginPath(); g.moveTo(ax.l, ly(a)); g.lineTo(ax.r, ly(a)); g.stroke() }
    g.strokeStyle = '#000'; g.lineWidth = 1.2; g.strokeRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t);
    const xt = [50, 20, 10, 5, 2, 1, .5];
    g.font = `12.5px ${FN}`; g.fillStyle = '#000'; xt.forEach(f => g.fillText(String(f), lx(f), ax.b + 17));
    g.font = `14px ${FN}`; g.fillText('Frequency (Hz)', (ax.l + ax.r) / 2, ax.b + 38);
    g.textAlign = 'right'; g.font = `11.5px ${FN}`; [.05, .1, .2, .5, 1, 2, 5, 10, 20, 35].forEach(a => g.fillText(String(a), ax.l - 6, ly(a) + 4));
    g.save(); g.translate(ax.l - 46, (ax.t + ax.b) / 2); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.font = `14px ${FN}`; g.fillText('Spectral Acceleration (g)', 0, 0); g.restore();
    /* FRS 파란 곡선 */
    g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
    g.strokeStyle = '#2459c9'; g.lineWidth = 1.8; g.beginPath(); im.F.forEach((p, i) => { const x = lx(p[0]), y = ly(p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y) }); g.stroke(); g.restore();
    /* 범례 */
    const lgx = ax.l + 10, lgy = ax.b - 34; g.fillStyle = '#fff'; g.strokeStyle = '#bbb'; g.lineWidth = 1; g.fillRect(lgx, lgy, 292, 24); g.strokeRect(lgx, lgy, 292, 24);
    g.strokeStyle = '#2459c9'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(lgx + 10, lgy + 12); g.lineTo(lgx + 36, lgy + 12); g.stroke();
    g.fillStyle = '#000'; g.textAlign = 'left'; g.font = `12px ${FN}`; g.fillText('FRS (SSE, 3% damping, broadened ±15%)', lgx + 44, lgy + 16.5);
    /* 그래프 아래 Direction 표기 */
    g.font = `17px ${FN}`; g.fillText('Direction   ' + im.dir, 104, 450);
    g.textAlign = 'right'; g.font = `14px ${FN}`; g.fillText('Damping 3%   Level EL. 100 ft', 728, 450);
    if (ocr) { g.strokeStyle = '#1aa33a'; g.lineWidth = 2; g.setLineDash([5, 3]); g.strokeRect(96, 428, 150, 30); g.setLineDash([]) }
    if (!frame) return;
    /* 격자 인식: 빨간 테두리 + 위쪽 진동수 눈금(프로그램이 추가) */
    g.strokeStyle = '#ff1010'; g.lineWidth = 3; g.strokeRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t);
    g.fillStyle = '#ff1010'; g.textAlign = 'center'; g.font = `14px ${FN}`; g.fillText('Frequency [Hz]', (ax.l + ax.r) / 2, 50);
    g.fillStyle = '#000'; g.font = `11.5px ${FM}`; xt.forEach(f => { g.fillText(String(f), lx(f), ax.t - 8); g.beginPath(); g.moveTo(lx(f), ax.t); g.lineTo(lx(f), ax.t - 4); g.stroke() });
    if (flash) { g.fillStyle = `rgba(255,16,16,${flash * .12})`; g.fillRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t) }
    if (fr <= 0) return;
    /* RRS 빨간 선: 0.5 Hz 점부터 차례로 */
    const R = im.R, s = fr * (R.length - 1), nf = Math.floor(s);
    g.strokeStyle = '#ff1010'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i <= Math.min(nf, R.length - 1); i++) { const x = lx(R[i][0]), y = ly(R[i][1]); i ? g.lineTo(x, y) : g.moveTo(x, y) }
    if (nf < R.length - 1) { const a = R[nf], b = R[nf + 1], u = s - nf, f = Math.exp(Math.log(a[0]) + u * Math.log(b[0] / a[0])), v = Math.exp(Math.log(a[1]) + u * Math.log(b[1] / a[1])); g.lineTo(lx(f), ly(v)) }
    g.stroke();
    g.font = `9.5px ${FM}`; g.textAlign = 'left'; g.lineJoin = 'round';
    for (let i = 0; i <= Math.min(nf, R.length - 1); i++) {
      const x = lx(R[i][0]), y = ly(R[i][1]), [tx, ty] = im.lab[i];
      g.fillStyle = '#0a14ff'; g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 2.6; ['x:' + R[i][0], 'y:' + R[i][1]].forEach((s, j) => { g.strokeText(s, tx, ty + j * 10); g.fillText(s, tx, ty + j * 10) });
    }
  }
  /* 값 라벨 위치: 기본은 점 위(골짜기 점은 아래), 옆 라벨과 겹치면 반대쪽으로 */
  IM.forEach(im => { const R = im.R, out = []; let prev = null;
    R.forEach((p, i) => { const x = lx(p[0]), y = ly(p[1]), tx = Math.min(x - 8, ax.r - 44);
      let lo = i > 0 && i < R.length - 1 && p[1] < R[i - 1][1] && p[1] < R[i + 1][1];
      const at = l => l ? y + 14 : y - 16;
      if (prev && Math.abs(prev[0] - tx) < 46 && Math.abs(prev[1] - at(lo)) < 22) lo = !lo;
      out.push(prev = [tx, at(lo)]) });
    im.lab = out });

  const rowsHtml = (R, n) => R.slice(0, n).map((p, i) => `<div class="rrs-r" style="top:${22 + i * 20}px"><span>${n1(p[0])}</span><span>${p[1]}</span></div>`).join('');
  const table = (id, x) => `<div class="rrs-tb" style="left:${x}px;top:${256}px;width:496px;height:342px"><div class="rrs-r rrs-h"><span>Frequency [Hz]</span><span>Acceleration [g]</span></div><div id="${id}"></div><div class="rrs-sb"><b>▴</b><i></i><b style="bottom:0">▾</b></div></div>`;
  const group = (x, y, w, h, lab, inner) => `<div class="rrs-gb" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><em>${lab}</em>${inner || ''}</div>`;
  const qb = (id, x, y, w, h, lab, cls) => `<div class="qb ${cls || ''}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${lab}</div>`;
  const thumb = `<svg width="30" height="22" viewBox="0 0 30 22"><rect x=".5" y=".5" width="29" height="21" fill="#fff" stroke="#9a9a9a"/><path d="M4 17 L9 15 L12 8 L16 9 L19 5 L23 12 L27 13" fill="none" stroke="#2459c9" stroke-width="1.3"/></svg>`;
  const xlCols = () => [L('Freq. [Hz]', '진동수 [Hz]'), L('H [g]', '수평 [g]'), L('Freq. [Hz]', '진동수 [Hz]'), L('V [g]', '수직 [g]')];

  function html() {
    const css = `<style>
.pdg .rrs-bg{position:absolute;left:0;top:30px;right:0;bottom:0;background:#dcdcdc}
.pdg .rrs-gb{position:absolute;border:1px solid #bdbdbd;border-radius:3px}
.pdg .rrs-gb>em{position:absolute;top:-9px;left:8px;background:#dcdcdc;padding:0 3px;font-style:normal;font-size:13px;line-height:16px}
.pdg .rrs-msg{position:absolute;left:18px;top:${Y + 10}px;font-size:17px;font-weight:700;color:#138a1e;white-space:nowrap}
.pdg .rrs-msg b{display:inline-grid;place-items:center;width:22px;height:22px;border:2px solid #138a1e;border-radius:50%;font-size:13px;margin-right:6px;vertical-align:1px}
.pdg .rrs-tb{position:absolute;background:#fff;border:1px solid #8f8f8f;overflow:hidden}
.pdg .rrs-r{position:absolute;left:0;right:16px;height:20px;display:flex;font-size:13.5px;line-height:20px}
.pdg .rrs-r span{flex:1;text-align:center}
.pdg .rrs-h{top:0;background:#f0f0f0;font-weight:700;border-bottom:1px solid #c8c8c8}
.pdg .rrs-h span+span{border-left:1px solid #c8c8c8}
.pdg .rrs-sb{position:absolute;right:0;top:0;bottom:0;width:16px;background:#ececec;border-left:1px solid #d0d0d0}
.pdg .rrs-sb b{position:absolute;left:0;right:0;height:16px;font-size:10px;line-height:16px;text-align:center;color:#555;font-weight:400}
.pdg .rrs-sb i{position:absolute;left:2px;right:2px;top:18px;height:0;background:#c3c3c3;border-radius:2px}
.pdg .qb.rrs-run{font-weight:700;font-size:15px;transition:box-shadow .2s}
.pdg .qb.rrs-go{box-shadow:0 0 0 3px #f5c6c6}
.pdg .qb.rrs-off{color:#9a9a9a}
.pdg .rrs-dlg,.pdg .rrs-vw{position:absolute;background:#f3f3f3;border:1px solid #8c9a92;border-radius:6px;box-shadow:0 18px 40px -12px #0006;overflow:hidden;z-index:6}
.pdg .rrs-wt{height:28px;background:#fff;border-bottom:1px solid #d6d6d6;display:flex;align-items:center;padding:0 10px;gap:8px;font-size:12.5px}
.pdg .rrs-wt i{width:13px;height:13px;border-radius:3px;background:#5e7a64}
.pdg .rrs-wt s{margin-left:auto;text-decoration:none;color:#555;display:flex;gap:16px}
.pdg .rrs-fl{position:absolute;left:12px;right:12px;height:32px;display:flex;align-items:center;gap:10px;padding:0 8px;font-size:13px;border:1px solid transparent}
.pdg .rrs-fl.on{background:#cce4f7;border-color:#7eb4ea}
.pdg .rrs-fl small{margin-left:auto;color:#666;font-size:12px}
.pdg .rrs-in{position:absolute;background:#fff;border:1px solid #9a9a9a;padding:4px 6px;font-size:12.5px;white-space:nowrap;overflow:hidden}
.pdg .rrs-vw{background:#d9d9d9;z-index:7}
.pdg .rrs-dk{position:absolute;left:0;right:0;bottom:0;top:150px;background:#2c2c2c}
.pdg .rrs-dir{position:absolute;font-size:16px;font-weight:700;color:#138a1e;white-space:nowrap}
.pdg .rrs-dbx{position:absolute;background:#fff;font-size:16px;padding:6px 14px;white-space:pre}
.pdg .rrs-jd{position:absolute;background:#fff;border:2px solid #138a1e;border-radius:4px;font-size:13.5px;padding:0 10px;display:flex;align-items:center;gap:10px;white-space:nowrap}
.pdg .rrs-jd b{background:#138a1e;color:#fff;border-radius:3px;padding:1px 8px;font-size:13px}
</style>`;
    const st = { x: 16, y: Y + 52 };
    return css + `<div class="tb"><span class="ic"></span>RRS Verification<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div><div class="rrs-bg"></div>
    <div class="rrs-msg" id="r-msg"></div>
    <div class="ab" style="left:950px;top:${Y + 15}px;color:#888;font-size:13px">Ver 1.3</div>${qb('r-info', 1004, Y + 8, 72, 30, L('Info', '정보'))}
    ${group(st.x, st.y, 1068, 62, L('FRS image selection (H/V auto-detect)', 'FRS 이미지 선택 (H/V 자동 인식)'))}
    ${qb('r-frs', 28, Y + 72, 300, 30, L('Select FRS images (H and V together)', 'FRS 이미지 다수선택 (수평·수직 함께 선택)'))}
    <div class="ab" id="r-nsel" style="left:346px;top:${Y + 79}px;font-size:13.5px"></div>
    ${[['h', 16, L('RRS horizontal (H) data', 'RRS 수평 (H) 데이터')], ['v', 564, L('RRS vertical (V) data', 'RRS 수직 (V) 데이터')]].map(([k, x, lab]) => group(x, Y + 128, 520, 452, lab,
      `<div class="ab" style="left:12px;top:20px;font-size:13px;line-height:20px">${L('Copy two columns in Excel, then hover over the', '엑셀의 2개 열을 복사한 뒤,')}<br>${L('table and press Ctrl+V.', '표 위에 마우스를 놓고 Ctrl+V를 누르세요.')}</div>`)
      + qb('r-' + k + 'clr', x + 412, 218, 96, 28, L('Clear All', '전체 삭제')) + table('r-' + k + 'rows', x + 12)).join('')}
    ${qb('r-run', 16, 622, 1068, 40, L('Run FRS graph overlay', 'FRS 그래프 오버레이 실행'), 'rrs-run')}
    <div class="busy" id="r-busy" style="left:350px;top:330px;width:400px"><b>${L('Overlay', '오버레이')}</b> · <span id="r-bt"></span><div class="bar"><i id="r-bb"></i></div></div>
    <div class="rrs-dlg" id="r-dlg" style="left:${DL.x}px;top:${DL.y}px;width:${DL.w}px;height:${DL.h}px"><div class="rrs-wt"><i></i>${L('Open', '열기')}<s>✕</s></div>
      <div class="ab" style="left:12px;top:40px;right:12px;height:24px;border-bottom:1px solid #d0d0d0;font-size:12px;color:#555;display:flex;padding:3px 8px"><span>${L('Name', '이름')}</span><span style="margin-left:auto">${L('Size', '크기')}</span></div>
      ${IM.map((m, i) => `<div class="rrs-fl" id="r-f${i}" style="top:${70 + i * 34}px">${thumb}${m.file}<small>${i ? 88 : 96} KB</small></div>`).join('')}
      <div class="ab" style="left:14px;top:${DL.h - 82}px;font-size:12.5px">${L('File name:', '파일 이름:')}</div><div class="rrs-in" id="r-fn" style="left:100px;top:${DL.h - 88}px;width:${DL.w - 114}px;height:26px"></div>
      ${qb('r-open', DL.w - 196, DL.h - 40, 84, 28, L('Open', '열기'))}${qb('r-cancel', DL.w - 100, DL.h - 40, 84, 28, L('Cancel', '취소'))}</div>
    <div class="xl" id="r-xl" style="left:0;top:${XY}px;width:${XW}px;height:${XH}px"><div class="xt"><i></i>rrs_input.xlsx</div>
      <div class="xc xh" style="top:30px;left:0"><span style="width:30px"></span>${['A', 'B', 'C', 'D'].map(c => `<span style="width:90px">${c}</span>`).join('')}</div>
      ${Array.from({ length: 12 }, (_, r) => `<div class="xc" style="top:${52 + r * 22}px;left:0"><span style="width:30px">${r + 1}</span>${[0, 1, 2, 3].map(c => `<span style="width:90px;${r ? 'text-align:right' : 'font-weight:700'}">${r ? (c % 2 ? (c < 2 ? RH : RV)[r - 1][1] : n1((c < 2 ? RH : RV)[r - 1][0])) : xlCols()[c]}</span>`).join('')}</div>`).join('')}
      <div class="sel" style="display:none"></div></div>
    <div class="rrs-vw" id="r-vw" style="left:${VW.x}px;top:${VW.y}px;width:${VW.w}px;height:${VW.h}px"><div class="rrs-wt"><i></i>FRS + RRS Overlay<s><span>—</span><span>☐</span><span>✕</span></s></div>
      ${qb('r-prev', 10, 34, 92, 28, L('◀ Previous', '◀ 이전'), 'rrs-off')}${qb('r-next', 108, 34, 92, 28, L('Next ▶', '다음 ▶'))}${qb('r-copy', 206, 34, 150, 28, L('Copy image', '이미지 클립보드 복사'))}${qb('r-zoom', 362, 34, 96, 28, L('Reset zoom', '배율 초기화'))}
      <div class="ab" style="left:470px;top:40px">${L('Red RRS line width:', '빨간 RRS 선 두께:')}</div>${qb('r-minus', 604, 34, 30, 28, '−')}<div class="ab" style="left:646px;top:40px;font-weight:700">2 px</div>${qb('r-plus', 690, 34, 30, 28, '+')}${qb('r-close', 960, 34, 88, 28, L('Close', '닫기'))}
      <div class="ab" id="r-pg" style="left:12px;top:72px;font-size:13.5px"></div>
      <div class="rrs-dir" id="r-dir" style="left:12px;top:102px"></div><div class="rrs-dbx" id="r-dbx" style="left:${L(296, 250)}px;top:94px;width:190px;height:34px"></div>
      <div class="rrs-jd" id="r-jd" style="left:500px;top:94px;width:548px;height:34px"></div>
      <div class="ab" style="left:12px;top:132px;color:#8a8a8a;font-size:12.5px">${L('Mouse wheel: zoom | Left-drag: pan', '마우스 휠: 확대/축소 | 왼쪽 버튼 드래그: 이동')}</div>
      <div class="rrs-dk"></div><canvas id="r-cv" class="ab" style="left:${(VW.w - PW) / 2}px;top:152px;width:${PW}px;height:${PH}px" width="${PW * 2}" height="${PH * 2}"></canvas>
      <div class="toast" id="r-toast" style="left:206px;top:70px">✓ ${L('Image copied to clipboard · paste into the report with Ctrl+V', '이미지를 클립보드에 복사했습니다 · 보고서에 Ctrl+V')}</div></div>`;
  }
  const MSG = () => [L('Select the FRS images.', 'FRS 이미지를 선택하세요.'), L('Paste the horizontal (H) RRS data.', '수평(H) RRS 데이터를 붙여넣으세요.'), L('Paste the vertical (V) RRS data.', '수직(V) RRS 데이터를 붙여넣으세요.'), L('Ready. Press the overlay button.', '준비가 완료되었습니다. 오버레이 실행 버튼을 누르세요.')];
  let E = {}, nH = -1, nV = -1, msgI = -1, imI = -1, jdK = '';
  function mount(gui) {
    const q = s => gui.querySelector(s);
    E = { msg: q('#r-msg'), nsel: q('#r-nsel'), hr: q('#r-hrows'), vr: q('#r-vrows'), sb: [...gui.querySelectorAll('.rrs-sb i')], run: q('#r-run'), busy: q('#r-busy'), bt: q('#r-bt'), bb: q('#r-bb'),
      dlg: q('#r-dlg'), f: [q('#r-f0'), q('#r-f1')], fn: q('#r-fn'), xl: q('#r-xl'), sel: q('#r-xl .sel'), vw: q('#r-vw'), pg: q('#r-pg'), dir: q('#r-dir'), dbx: q('#r-dbx'), jd: q('#r-jd'), prev: q('#r-prev'), toast: q('#r-toast') };
    cv = q('#r-cv'); g = cv.getContext('2d'); lastKey = ''; nH = nV = msgI = imI = -1; jdK = '';
  }
  const fade = (e, a, dx, dy) => { e.style.opacity = a; e.style.visibility = a > 0 ? 'visible' : 'hidden'; e.style.transform = `translate(${dx || 0}px,${dy || 0}px)` };
  function render(t) {
    /* 파일 열기 창: frs_H → Ctrl+클릭 frs_V → 열기 */
    const dIn = ease(span(t, ...tm.dlg)), dOut = ease(span(t, tm.open + .05, tm.open + .25));
    fade(E.dlg, dIn * (1 - dOut), 0, (1 - dIn) * 16);
    E.f[0].classList.toggle('on', t >= tm.selH); E.f[1].classList.toggle('on', t >= tm.selV);
    E.fn.textContent = t >= tm.selV ? '"frs_H.png" "frs_V.png"' : t >= tm.selH ? 'frs_H.png' : '';
    const reset = t >= tm.vclr;
    E.nsel.textContent = t >= tm.open && !reset ? L('2 images selected', '2개 이미지 선택됨') : '';
    /* Excel: 오른쪽에 들어옴 → A:B 선택·복사 → 제목줄 끌어 왼쪽으로 → C:D 선택·복사 → 나감 */
    const xin = ease(span(t, ...tm.xin)), xout = ease(span(t, ...tm.xout)), xx = XR + (XLx - XR) * ease(span(t, ...tm.drag));
    E.xl.style.left = xx + 'px'; fade(E.xl, xin * (1 - xout), (1 - xin) * 60, xout * 40);
    let sv = null;
    if (t >= tm.sel1[0] && t < tm.drag[0]) { const s = span(t, ...tm.sel1); sv = [30, s < .3 ? 1 : 2, Math.max(1, Math.ceil(s * 11)), t >= 4.0] }
    else if (t >= tm.sel2[0] && t < tm.xout[1]) { const s = span(t, ...tm.sel2); sv = [210, s < .3 ? 1 : 2, Math.max(1, Math.ceil(s * 11)), t >= 7.05] }
    if (sv) { Object.assign(E.sel.style, { display: 'block', left: sv[0] + 'px', top: '74px', width: sv[1] * 90 + 'px', height: sv[2] * 22 + 'px' }); E.sel.classList.toggle('ants', sv[3]) } else E.sel.style.display = 'none';
    /* H·V 표 붙여넣기 / 전체 삭제 */
    const h = t >= tm.hclr ? 0 : Math.floor(span(t, ...tm.fillH) * 19), v = reset ? 0 : Math.floor(span(t, ...tm.fillV) * 19);
    if (h !== nH) { nH = h; E.hr.innerHTML = rowsHtml(RH, h); E.sb[0].style.height = h ? '78%' : '0' }
    if (v !== nV) { nV = v; E.vr.innerHTML = rowsHtml(RV, v); E.sb[1].style.height = v ? '78%' : '0' }
    /* 안내 문구 ①~④ */
    const mi = reset ? 0 : t >= tm.fillV[1] ? 3 : t >= tm.fillH[1] ? 2 : t >= tm.open ? 1 : 0;
    if (mi !== msgI) { msgI = mi; E.msg.innerHTML = `<b>${mi + 1}</b>${MSG()[mi]}` }
    E.run.classList.toggle('rrs-go', mi === 3);
    /* 오버레이 실행: OCR → 격자 → Log 변환 */
    const bz = t >= tm.busy[0] && t < tm.busy[1], bs = span(t, ...tm.busy);
    E.busy.style.opacity = bz ? Math.min(1, (t - tm.busy[0]) * 8, (tm.busy[1] - t) * 8) : 0; E.bb.style.width = bs * 100 + '%';
    E.bt.textContent = bs < .34 ? L('Direction label (OCR)…', '방향 인식 (OCR)…') : bs < .67 ? L('Grid detection…', '격자 인식…') : L('Log mapping…', 'Log 변환…');
    /* 결과 보기 창 */
    const vIn = ease(span(t, ...tm.vin)), vOut = ease(span(t, tm.close + .05, tm.close + .35));
    fade(E.vw, vIn * (1 - vOut), 0, (1 - vIn) * 20);
    const k = t >= tm.next + .05 ? 1 : 0, s = tm.im[k], im = IM[k];
    if (k !== imI) { imI = k; E.pg.textContent = `${k + 1} / 2 | ${im.file}`; E.prev.classList.toggle('rrs-off', !k) }
    E.dir.textContent = t >= s.dir ? L(`Detected: ${im.dir} → ${im.hv === 'H' ? 'Horizontal' : 'Vertical'} (${im.hv})`, `인식 방향: ${im.dir} → ${im.hv === 'H' ? '수평' : '수직'} (${im.hv})`) : '';
    E.dbx.textContent = t >= s.dir ? 'Direction   ' + im.dir : '';
    const jk = t >= s.judge ? k : -1;
    if (jk + '' !== jdK) { jdK = jk + ''; E.jd.innerHTML = jk < 0 ? '' : `<b>OK</b><span>RRS ≥ FRS (0.5–50 Hz) · ${L('min. margin', '최소 여유율')} <strong>${im.M.mn.toFixed(2)}</strong> @ ${im.M.fm.toFixed(1)} Hz · FRS ${L('peak', '최대')} ${im.M.pk.toFixed(2)} g</span>`; E.jd.style.visibility = jk < 0 ? 'hidden' : 'visible' }
    const fl = t >= s.frame && t < s.frame + .35 ? 1 - (t - s.frame) / .35 : 0;
    plot(k, t >= s.ocr && t < s.frame + .6 ? 1 : 0, t >= s.frame ? 1 : 0, span(t, ...s.draw) * (t >= s.draw[0] ? 1 : 0), +fl.toFixed(2));
    E.toast.style.opacity = t >= tm.copy + .1 && t < 16.7 ? Math.min(1, (t - tm.copy - .1) * 6, (16.7 - t) * 4) : 0;
  }
  return { follow: true, rate: .7, W, H, T, poster: 12.5, html, mount, render, cursor, clicks, keys };
});
