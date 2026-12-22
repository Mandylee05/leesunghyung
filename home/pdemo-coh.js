/* Coherence 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, PyQt) 화면을 단순하게 다시 그린 것입니다.
   예제 = 계산과정 페이지와 같은 조건의 합성 지진 가속도: X·Y 방향 서로 독립, PGA 0.30 g, 20 s, dt 0.005 s (N 4000)
   Welch 방법(Hann 창 1024점, 50 % Overlap)으로 FFT → PSD·CSD → Coherence 를 브라우저에서 직접 계산합니다(미리 그린 그림 아님). 회사 데이터 없음 */
(function () {
  const N = 4000, FS = 200, DT = 1 / FS, NS = 1024, HOP = 512, NH = NS / 2 + 1;
  let D = null;   // 계산 결과(언어가 바뀌어도 다시 계산하지 않음)
  function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  /* 반복형 radix-2 FFT (Bit Reversal → Butterfly) */
  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let q = re[i]; re[i] = re[j]; re[j] = q; q = im[i]; im[i] = im[j]; im[j] = q } }
    for (let len = 2; len <= n; len <<= 1) { const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a), h = len >> 1;
      for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = 0; k < h; k++) { const p = i + k, q = p + h, tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr;
        re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; const nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr } } }
  }
  /* 합성 지진 가속도: 정규 난수 → 주파수 영역에서 모양 잡기(0.5~50 Hz) → 포락선(상승 2 s, 강진 10 s, 감쇠) → PGA 맞춤 */
  function quake(seed, pga) {
    const r = rng(seed), M = 4096, re = new Float64Array(M), im = new Float64Array(M);
    for (let n = 0; n < M; n++) { const u = Math.max(1e-12, r()), v = r(); re[n] = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v) }
    fft(re, im);
    for (let k = 0; k < M; k++) { const f = Math.min(k, M - k) * FS / M, w = f < .4 ? 0 : f < 1.5 ? f / 1.5 : f < 9 ? 1 : Math.pow(9 / f, 1.3); re[k] *= w; im[k] *= -w }
    fft(re, im);
    const x = new Float64Array(N); let m = 0;
    for (let n = 0; n < N; n++) { const t = n * DT, e = t < 2 ? t / 2 : t < 12 ? 1 : Math.exp(-.35 * (t - 12)); x[n] = re[n] * e; m = Math.max(m, Math.abs(x[n])) }
    for (let n = 0; n < N; n++) x[n] *= pga / m;
    return x;
  }
  function calc() {
    const X = quake(47, .3), Y = quake(48, .3);
    /* 전체 신호 FFT (4096점 zero padding) — 단측 진폭 */
    const amp = s => { const re = new Float64Array(4096), im = new Float64Array(4096); s.forEach((v, i) => re[i] = v); fft(re, im); const a = []; for (let k = 0; k <= 1024; k++) a.push(Math.hypot(re[k], im[k]) * 2 / N); return a };
    /* Welch: Hann 1024점, 50 % Overlap, 구간 평균 제거 */
    const w = [], pxx = new Float64Array(NH), pyy = new Float64Array(NH), cr = new Float64Array(NH), ci = new Float64Array(NH); let s2 = 0, ns = 0;
    for (let i = 0; i < NS; i++) { w.push(.5 - .5 * Math.cos(2 * Math.PI * i / NS)); s2 += w[i] * w[i] }
    for (let o = 0; o + NS <= N; o += HOP) {
      ns++; let mx = 0, my = 0; for (let i = 0; i < NS; i++) { mx += X[o + i]; my += Y[o + i] } mx /= NS; my /= NS;
      const ar = new Float64Array(NS), ai = new Float64Array(NS), br = new Float64Array(NS), bi = new Float64Array(NS);
      for (let i = 0; i < NS; i++) { ar[i] = (X[o + i] - mx) * w[i]; br[i] = (Y[o + i] - my) * w[i] }
      fft(ar, ai); fft(br, bi);
      for (let k = 0; k < NH; k++) { pxx[k] += ar[k] * ar[k] + ai[k] * ai[k]; pyy[k] += br[k] * br[k] + bi[k] * bi[k]; cr[k] += ar[k] * br[k] + ai[k] * bi[k]; ci[k] += ar[k] * bi[k] - ai[k] * br[k] }
    }
    const sc = 2 / (FS * s2 * ns), coh = [], csd = [];
    for (let k = 0; k < NH; k++) { coh.push((cr[k] * cr[k] + ci[k] * ci[k]) / (pxx[k] * pyy[k])); pxx[k] *= sc; pyy[k] *= sc; csd.push(Math.hypot(cr[k], ci[k]) * sc) }
    const df = FS / NS, k0 = Math.ceil(.5 / df), k1 = Math.floor(50 / df);
    let pk = k0; for (let k = k0; k <= k1; k++) if (coh[k] > coh[pk]) pk = k;
    return { X, Y, ax: amp(X), ay: amp(Y), pxx, pyy, csd, coh, df, k0, k1, pk, ns };
  }

  PDEMO.register('coh', function (P) {
    const L = P.L, span = P.span, ease = P.ease;
    if (!D) D = calc();
    const W = 1100, H = 680;
    /* 시간표(초) */
    const T = 20;
    const tm = { radio: .6, x1in: [1.1, 1.6], sel1: [2.0, 2.5], c1: [2.6, 3.1], x1out: [3.2, 3.6], t1: 3.9, v1: [4.0, 4.5], f1: [4.3, 4.9],
      x2in: [5.0, 5.5], sel2: [5.9, 6.4], c2: [6.5, 7.0], x2out: [7.1, 7.5], t2: 7.8, v2: [7.9, 8.4], f2: [8.2, 8.8],
      start: 9.4, st: [9.6, 10.5, 11.4, 12.3, 12.8], ofade: [12.8, 13.1], draw: [13.1, 14.4], peak: 14.5, copy: 16.4, toast: [16.5, 17.8], reset: 18.3 };
    const XL = { x: 600, y: 100, w: 430, h: 330 };
    const cell = (c, r) => [XL.x + 30 + c * 100 + 50, XL.y + 30 + 22 + r * 22 + 11];
    const a1 = cell(0, 0), b12 = cell(1, 11);
    const BT = { start: 482, copy: 621, reset: 760 }, BY = 590;
    const ctr = b => [BT[b] + 57, BY + 27];
    const T1 = [140, 290], T2 = [140, 552], RXY = [55, 128];
    const cursor = [[0, 560, 640], [.55, ...RXY], [1.4, ...RXY], [1.95, ...a1], [2.0, ...a1], [2.5, ...b12], [3.3, ...b12], [3.85, ...T1], [5.3, ...T1], [5.85, ...a1], [5.9, ...a1], [6.4, ...b12], [7.2, ...b12],
      [7.75, ...T2], [8.8, ...T2], [9.35, ...ctr('start')], [15.8, ...ctr('start')], [16.35, ...ctr('copy')], [17.7, ...ctr('copy')], [18.25, ...ctr('reset')], [20, ...ctr('reset')]];
    const clicks = [[tm.radio, '#coh-xy'], [1.95], [tm.t1], [5.85], [tm.t2], [tm.start, '#coh-start'], [tm.copy, '#coh-copy'], [tm.reset, '#coh-reset']];
    const keys = [[tm.c1[0], tm.c1[1], 'Ctrl + C'], [tm.v1[0], tm.v1[1], 'Ctrl + V'], [tm.c2[0], tm.c2[1], 'Ctrl + C'], [tm.v2[0], tm.v2[1], 'Ctrl + V']];
    const num = (v, d) => { const s = String(+v.toFixed(d)); return s === '-0' ? '0' : s };
    const FONT = '"DejaVu Sans",Arial,sans-serif';

    /* 그래프 1: Coherence (matplotlib 모양), 흰 영역 696×487 */
    const PW = 796, PH = 470, ax = { l: 87, r: 736, t: 56, b: 414 }, xr = [.5, 50];
    const px = f => ax.l + (f - xr[0]) / (xr[1] - xr[0]) * (ax.r - ax.l), py = c => ax.b - c * (ax.b - ax.t);
    let g, og, lastKey = '', lastO = '';
    function plot(fr, peak, flash) {
      const key = fr.toFixed(3) + '|' + peak + '|' + flash; if (key === lastKey) return; lastKey = key;
      g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, PW, PH);
      if (fr <= 0) return;
      g.fillStyle = '#000'; g.textAlign = 'center'; g.font = `20px ${FONT}`; g.fillText('Cross Coherence between X and Y', (ax.l + ax.r) / 2, ax.t - 11);
      g.font = `16px ${FONT}`; g.strokeStyle = '#b0b0b0'; g.lineWidth = .9;
      for (let f = 10; f <= 50; f += 10) { g.beginPath(); g.moveTo(px(f), ax.t); g.lineTo(px(f), ax.b); g.stroke(); g.fillText(String(f), px(f), ax.b + 23) }
      g.textAlign = 'right';
      for (let c = 0; c <= 1.0001; c += .2) { g.beginPath(); g.moveTo(ax.l, py(c)); g.lineTo(ax.r, py(c)); g.stroke(); g.fillText(c.toFixed(1), ax.l - 9, py(c) + 6) }
      g.strokeStyle = '#000'; g.lineWidth = 1.1; g.strokeRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t);
      g.textAlign = 'center'; g.font = `17px ${FONT}`; g.fillText('Frequency [Hz]', (ax.l + ax.r) / 2, ax.b + 46);
      g.save(); g.translate(ax.l - 52, (ax.t + ax.b) / 2); g.rotate(-Math.PI / 2); g.fillText('Coherence', 0, 0); g.restore();
      const kk = Math.round(D.k0 + fr * (D.k1 - D.k0));
      g.save(); g.beginPath(); g.rect(ax.l, ax.t - 2, ax.r - ax.l, ax.b - ax.t + 2); g.clip();
      g.strokeStyle = '#1f77b4'; g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath();
      for (let k = D.k0; k <= kk; k++) { const x = px(k * D.df), y = py(D.coh[k]); k > D.k0 ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke();
      if (fr < 1) { g.fillStyle = '#1f77b4'; g.beginPath(); g.arc(px(kk * D.df), py(D.coh[kk]), 3.2, 0, 7); g.fill() }
      if (peak) { const f = D.pk * D.df, c = D.coh[D.pk], x = px(f), y = py(c);
        g.setLineDash([6, 4]); g.strokeStyle = '#e8161b'; g.lineWidth = 2; g.beginPath(); g.moveTo(ax.l, y); g.lineTo(x, y); g.lineTo(x, ax.b); g.stroke(); g.setLineDash([]);
        g.restore(); g.fillStyle = '#e8161b'; g.font = `17px ${FONT}`; g.textAlign = 'left'; g.fillText(`(${f.toFixed(2)} Hz, ${c.toFixed(2)})`, x + 7, y - 14) }
      else g.restore();
      if (flash) { g.fillStyle = `rgba(59,132,196,${flash * .18})`; g.fillRect(0, 0, PW, PH) }
    }
    /* 그래프 2: 계산 과정 판(FFT → PSD → CSD → Coherence 식) */
    const OW = 640, OH = 392, PN = [{ t: '1  FFT', s: '|X(f)|, |Y(f)|  [G]' }, { t: '2  PSD', s: 'Gxx, Gyy  [G²/Hz]' }, { t: '3  CSD', s: '|Gxy|  [G²/Hz]' }];
    const lg = v => Math.log10(Math.max(v, 1e-30));
    const rngLog = arr => { let m = -99; for (let k = D.k0; k <= D.k1; k++) m = Math.max(m, lg(arr[k])); const top = Math.ceil(m); return [top - 5, top] };
    const RP = rngLog(D.pxx.map((v, i) => Math.max(v, D.pyy[i]))), RC = rngLog(D.csd);
    let AM = 0; for (let k = 0; k <= 1024; k++) AM = Math.max(AM, D.ax[k], D.ay[k]);
    function over(fr) {   // fr: 단계별 진행 [fft, psd, csd, coh] 0~1
      const key = fr.map(v => v.toFixed(2)).join('|') + P.lang(); if (key === lastO) return; lastO = key;
      og.setTransform(2, 0, 0, 2, 0, 0); og.fillStyle = '#fff'; og.fillRect(0, 0, OW, OH);
      og.fillStyle = '#222'; og.textAlign = 'left'; og.font = `600 14px ${FONT}`; og.fillText('Welch · Hann 1024 · 50 % overlap · fs = 200 Hz', 18, 28);
      og.textAlign = 'right'; og.font = `13px ${FONT}`; og.fillStyle = '#666';
      og.fillText(fr[3] >= 1 ? L('done', '완료') : `${D.ns} ${L('segments', '구간')} · ${L('computing…', '계산 중…')}`, OW - 18, 28);
      PN.forEach((p, i) => {
        const x0 = 18 + i * 205, y0 = 46, bw = 194, bh = 232, a = { l: x0 + 30, r: x0 + bw - 10, t: y0 + 46, b: y0 + bh - 28 }, u = fr[i];
        og.strokeStyle = u > 0 && u < 1 ? '#3b84c4' : '#d0d0d0'; og.lineWidth = u > 0 && u < 1 ? 2 : 1; og.strokeRect(x0 + .5, y0 + .5, bw, bh);
        og.textAlign = 'left'; og.font = `600 14px ${FONT}`; og.fillStyle = u >= 1 ? '#2e7d32' : u > 0 ? '#1d5f99' : '#999';
        og.fillText((u >= 1 ? '✓ ' : '') + p.t, x0 + 10, y0 + 20); og.font = `11.5px ${FONT}`; og.fillStyle = '#555'; og.fillText(p.s, x0 + 10, y0 + 37);
        og.strokeStyle = '#000'; og.lineWidth = .8; og.strokeRect(a.l, a.t, a.r - a.l, a.b - a.t);
        og.fillStyle = '#333'; og.font = `11px ${FONT}`; og.textAlign = 'center';
        const fx = f => a.l + f / 50 * (a.r - a.l);
        [0, 25, 50].forEach(f => og.fillText(String(f), fx(f), a.b + 14));
        og.fillText('Hz', (a.l + a.r) / 2 + 40, a.b + 14);
        if (u <= 0) return;
        og.save(); og.beginPath(); og.rect(a.l, a.t, a.r - a.l, a.b - a.t); og.clip(); og.lineWidth = 1;
        const line = (arr, dfr, yf, col, kmax) => { og.strokeStyle = col; og.beginPath(); for (let k = 0; k <= kmax; k++) { const x = fx(k * dfr), y = yf(arr[k]); k ? og.lineTo(x, y) : og.moveTo(x, y) } og.stroke() };
        if (i === 0) { const yf = v => a.b - v / (AM * 1.08) * (a.b - a.t), km = Math.round(u * 1024); line(D.ay, FS / 4096, yf, '#ff7f0e', km); line(D.ax, FS / 4096, yf, '#1f77b4', km) }
        else { const R = i === 1 ? RP : RC, yf = v => a.b - (lg(v) - R[0]) / (R[1] - R[0]) * (a.b - a.t), km = Math.round(u * D.k1);
          if (i === 1) { line(D.pyy, D.df, yf, '#ff7f0e', km); line(D.pxx, D.df, yf, '#1f77b4', km) } else line(D.csd, D.df, yf, '#2ca02c', km) }
        og.restore();
        if (i < 2) { og.font = `11px ${FONT}`; og.textAlign = 'left'; og.fillStyle = '#1f77b4'; og.fillText(i ? 'Gxx' : 'X', a.r - (i ? 62 : 34), a.t + 14); og.fillStyle = '#ff7f0e'; og.fillText(i ? 'Gyy' : 'Y', a.r - (i ? 32 : 16), a.t + 14) }
        if (i) { og.fillStyle = '#333'; og.font = `10.5px ${FONT}`; og.textAlign = 'right'; const R = i === 1 ? RP : RC; og.fillText('1e' + R[1], a.l - 3, a.t + 8); og.fillText('1e' + R[0], a.l - 3, a.b) }
      });
      /* 4 Coherence 식 */
      const u = fr[3], y4 = 306;
      og.strokeStyle = u > 0 && u < 1 ? '#3b84c4' : '#d0d0d0'; og.lineWidth = u > 0 && u < 1 ? 2 : 1; og.strokeRect(18.5, y4 - 24.5, 604, 44);
      og.textAlign = 'left'; og.font = `600 14px ${FONT}`; og.fillStyle = u >= 1 ? '#2e7d32' : u > 0 ? '#1d5f99' : '#999'; og.fillText((u >= 1 ? '✓ ' : '') + '4  Coherence', 28, y4 + 3);
      og.font = `15px ${FONT}`; og.fillStyle = u > 0 ? '#111' : '#aaa'; og.fillText('Cxy(f) = |Gxy(f)|² / ( Gxx(f) · Gyy(f) )', 190, y4 + 3);
      /* 진행 막대 */
      const tot = (fr[0] + fr[1] + fr[2] + fr[3]) / 4;
      og.fillStyle = '#e3e3e3'; og.fillRect(18, 352, 604, 7); og.fillStyle = '#3b84c4'; og.fillRect(18, 352, 604 * tot, 7);
    }

    const radio = (id, x, lab, on) => `<div class="ab coh-rd" id="${id}" style="left:${x}px;top:115px"><i class="${on ? 'on' : ''}"></i>${lab}</div>`;
    const tbl = (id, y) => `<div class="ab coh-lb" id="${id}l" style="left:30px;top:${y - 28}px"></div>
      <div class="tbl coh-tb" id="${id}" style="left:24px;top:${y}px;width:232px;height:214px"><div class="coh-hd"><span>time [s]</span><span>Acc. [G]</span></div><div class="coh-rows"></div>
      <div class="coh-vs"><i></i></div><div class="coh-hs"><i></i></div></div>`;
    let ch = ''; for (let n = 0; n <= 400; n++) ch += (n ? 'L' : 'M') + (10 + n * 168 / 400).toFixed(1) + ' ' + (85 - D.X[Math.min(N - 1, n * 10)] / .3 * 55).toFixed(1);
    let ch2 = ''; for (let n = 0; n <= 400; n++) ch2 += (n ? 'L' : 'M') + (10 + n * 168 / 400).toFixed(1) + ' ' + (85 - D.Y[Math.min(N - 1, n * 10)] / .3 * 55).toFixed(1);
    const xlwin = (id, name, d, ttl) => `<div class="xl" id="${id}" style="left:${XL.x}px;top:${XL.y}px;width:${XL.w}px;height:${XL.h}px"><div class="xt"><i></i>${name}</div>
      <div class="xc xh" style="top:30px;left:0"><span style="width:30px"></span><span style="width:100px">A</span><span style="width:100px">B</span><span style="width:${XL.w - 230}px">C</span></div>
      ${Array.from({ length: 12 }, (_, r) => `<div class="xc" style="top:${52 + r * 22}px;left:0"><span style="width:30px">${r + 1}</span><span style="width:100px">${r ? num((r - 1) * DT, 3) : 'time [s]'}</span><span style="width:100px">${r ? num((id === 'coh-x1' ? D.X : D.Y)[r - 1], 4) : 'Acc. [G]'}</span></div>`).join('')}
      <svg class="ab" style="left:240px;top:64px" width="${XL.w - 252}" height="150" viewBox="0 0 188 150"><rect x=".5" y=".5" width="187" height="149" fill="#fff" stroke="#d0d0d0"/><text x="94" y="16" font-size="10" text-anchor="middle" fill="#444">${ttl}</text><line x1="10" x2="180" y1="85" y2="85" stroke="#bbb" stroke-width=".6"/><path d="${d}" fill="none" stroke="#3f6fb5" stroke-width=".8"/></svg>
      <div class="sel" style="display:none"></div></div>`;

    function html() {
      const bt = (k, s) => `<div class="qb coh-bt" id="coh-${k}" style="left:${BT[k]}px;top:${BY}px;width:114px;height:54px">${s}</div>`;
      return `<style>
      .pdg .coh-mono{font-family:"D2Coding",Consolas,"Malgun Gothic",monospace;letter-spacing:0}
      .pdg .coh-rd{display:flex;align-items:center;gap:7px;font-size:17px;color:#111}
      .pdg .coh-rd i{width:15px;height:15px;border-radius:50%;border:1.5px solid #555;background:#fff;display:block}
      .pdg .coh-rd i.on{border:4.5px solid #1565c0}
      .pdg .coh-lb{font-size:14px;color:#111}
      .pdg .coh-tb .coh-hd{position:absolute;left:0;right:20px;top:0;height:30px;display:flex;border-bottom:1px solid #e3e3e3}
      .pdg .coh-tb .coh-hd span,.pdg .coh-tb .r span{display:block;padding:7px 5px;white-space:nowrap;overflow:hidden}
      .pdg .coh-tb .coh-hd span{text-align:center;font-size:13px}
      .pdg .coh-tb span:first-child{width:116px;border-right:1px solid #e3e3e3}
      .pdg .coh-tb span:last-child{width:96px}
      .pdg .coh-tb .r span:first-child{background:#fff;color:#111}
      .pdg .coh-tb .r{position:absolute;left:0;right:20px;height:35px;border-bottom:1px solid #e3e3e3;display:flex;font-size:13px}
      .pdg .coh-tb .r span{padding:9px 5px}
      .pdg .coh-vs{position:absolute;right:0;top:0;width:20px;bottom:22px;background:#f7f7f7}
      .pdg .coh-vs i{position:absolute;left:5px;right:5px;top:20px;height:20px;background:#8a8a8a;display:none}
      .pdg .coh-hs{position:absolute;left:0;right:0;bottom:0;height:22px;background:#f7f7f7;border-top:1px solid #eee}
      .pdg .coh-hs i{position:absolute;left:20px;width:85px;top:6px;height:10px;background:#8a8a8a;display:none}
      .pdg .coh-bt{font-size:16px}
      .pdg .coh-ov{position:absolute;border:1px solid #c9c9c9;border-radius:8px;box-shadow:0 14px 34px -12px #0006;overflow:hidden;z-index:6}
      </style>
      <div class="tb"><span class="ic"></span>Dialog<span class="wb"><span>?</span><span>✕</span></span></div>
      <div class="ab" style="left:186px;top:42px;font-size:14px">Ver. 1.0</div>
      <div class="gbx" style="left:24px;top:68px;width:233px;height:78px;border:1.5px solid #222;background:#f0f0f0"><div class="coh-mono" style="height:33px;border-bottom:1.5px solid #222;padding:7px 6px;font-size:12.5px;white-space:nowrap;background:#fff">Select directions to compare.</div></div>
      ${radio('coh-xy', 46, 'XY', 1)}${radio('coh-yz', 116, 'YZ', 0)}${radio('coh-zx', 186, 'ZX', 0)}
      ${tbl('coh-t1', 188)}${tbl('coh-t2', 450)}
      <div class="ab" style="left:280px;top:68px;width:${PW}px;height:${PH}px;background:#fff"></div>
      <canvas id="coh-cv" class="ab" style="left:280px;top:68px;width:${PW}px;height:${PH}px" width="${PW * 2}" height="${PH * 2}"></canvas>
      <canvas id="coh-ov" class="coh-ov" style="left:358px;top:106px;width:${OW}px;height:${OH}px" width="${OW * 2}" height="${OH * 2}"></canvas>
      ${bt('start', 'Start')}${bt('copy', 'Plot Copy')}${bt('reset', 'Reset')}
      <div class="toast" id="coh-toast" style="left:540px;top:548px">✓ ${L('Graph image copied to clipboard', '그래프 이미지가 클립보드에 복사되었습니다')}</div>
      ${xlwin('coh-x1', 'eq_x.xlsx', ch, 'X Acc. [G]')}${xlwin('coh-x2', 'eq_y.xlsx', ch2, 'Y Acc. [G]')}`;
    }
    let E = {}, fill = [-1, -1];
    function mount(gui) {
      const q = s => gui.querySelector(s);
      E = { t: [q('#coh-t1'), q('#coh-t2')], lb: [q('#coh-t1l'), q('#coh-t2l')], xl: [q('#coh-x1'), q('#coh-x2')], ov: q('#coh-ov'), toast: q('#coh-toast') };
      E.rows = E.t.map(e => e.querySelector('.coh-rows')); E.sb = E.t.map(e => [...e.querySelectorAll('.coh-vs i,.coh-hs i')]); E.sel = E.xl.map(e => e.querySelector('.sel'));
      g = q('#coh-cv').getContext('2d'); og = E.ov.getContext('2d'); lastKey = ''; lastO = ''; fill = [-1, -1];
    }
    function render(t) {
      const cleared = t >= tm.reset;
      /* 엑셀 두 창: 들어옴 → 드래그 선택 → Ctrl+C → 나감 */
      [[tm.x1in, tm.sel1, tm.c1, tm.x1out], [tm.x2in, tm.sel2, tm.c2, tm.x2out]].forEach(([xi, se, cc, xo], i) => {
        const a = ease(span(t, ...xi)), b = ease(span(t, ...xo)), op = a * (1 - b), e = E.xl[i];
        e.style.opacity = op; e.style.transform = `translate(${(1 - a) * 60}px,${b * 40}px)`; e.style.visibility = op > 0 ? 'visible' : 'hidden';
        const s = span(t, ...se);
        if (t >= se[0] && t < xo[1]) { const rr = Math.max(1, Math.ceil(s * 12)); Object.assign(E.sel[i].style, { display: 'block', left: '30px', top: '52px', width: (s < .35 ? 100 : 200) + 'px', height: rr * 22 + 'px' }); E.sel[i].classList.toggle('ants', t >= cc[0]) }
        else E.sel[i].style.display = 'none';
      });
      /* 표에 붙여넣기 */
      [[tm.f1, D.X], [tm.f2, D.Y]].forEach(([fs, S], i) => {
        const nr = cleared ? 0 : Math.floor(span(t, ...fs) * 6);
        if (nr !== fill[i]) { fill[i] = nr; E.rows[i].innerHTML = Array.from({ length: nr }, (_, r) => `<div class="r" style="top:${30 + r * 35}px"><span>${num(r * DT, 3)}</span><span>${num(S[r], 4)}</span></div>`).join(''); E.sb[i].forEach(e => e.style.display = nr ? 'block' : 'none') }
        E.lb[i].textContent = !cleared && t >= fs[1] ? L('Paste complete', '붙여넣기 완료') : '';
      });
      /* 계산 과정 판 */
      const st = tm.st, ofr = [0, 1, 2, 3].map(i => span(t, st[i], st[i + 1]));
      const oa = cleared || t < st[0] ? 0 : Math.min(1, (t - st[0]) * 6, 1 - span(t, ...tm.ofade));
      E.ov.style.opacity = oa; E.ov.style.visibility = oa > 0 ? 'visible' : 'hidden'; E.ov.style.transform = `scale(${.96 + .04 * Math.min(1, (t - st[0]) * 5)})`;
      if (oa > 0) over(ofr);
      /* Coherence 그래프 */
      const fl = t >= tm.reset && t < tm.reset + .3 ? 1 - (t - tm.reset) / .3 : 0;
      const fr = cleared ? (fl ? 1 : 0) : t < tm.draw[0] ? 0 : span(t, ...tm.draw);
      plot(fr, fl ? 1 : (!cleared && t >= tm.peak ? 1 : 0), fl ? +fl.toFixed(2) : 0);
      E.toast.style.opacity = t >= tm.toast[0] && t < tm.toast[1] ? Math.min(1, (t - tm.toast[0]) * 6, (tm.toast[1] - t) * 4) : 0;
    }
    return { follow: true, rate: .7, W, H, T, poster: 15.2, html, mount, render, cursor, clicks, keys };
  });
})();
