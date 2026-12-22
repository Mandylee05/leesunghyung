/* Modal to Word 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, Tkinter) 화면을 단순하게 다시 그린 것입니다.
   예제 = 사이트 페이지 hero 그림과 같은 가상 강재 캐비닛(총 질량 약 412.4 kg) Modal 결과 20개 모드. 회사 데이터 없음.
   ANSYS Participation Factor 텍스트(주기·Ratio·누적 비율 등)와 Word 표(지배 모드·합계·%)는 여기서 직접 계산합니다. */
PDEMO.register('modal', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1100, H = 700;
  /* 고유진동수 [Hz] (20개 모드) */
  const FQ = [17.7663, 22.4891, 26.3768, 52.5989, 69.0960, 106.5975, 109.8202, 122.8046, 124.5968, 134.4820, 148.6511, 188.7218, 219.5697, 228.0969, 229.4816, 232.6063, 240.4954, 252.0944, 290.2412, 304.7508];
  const MT = 412.398;   // 총 질량 [kg]
  /* 방향별 Participation Factor(X) 또는 Effective Mass(Y, Z, 부호 따로) */
  const PFX = [16.50218, -0.19253, -4.45235, 1.57501, 6.27326, 0.93132, -1.77852, -1.31150, -2.64459, -6.02702, -2.56639, -0.10986, 0.22952, 0.23616, 0.07180, -0.25209, 0.64911, -1.19626, -0.00210, 0.08361];
  const MEY = [0.25352, 261.0540, 0.4120, 41.8730, 0.9260, 52.4180, 0.3180, 9.7420, 0.2050, 4.1370, 12.6840, 3.9060, 0.3880, 0.5120, 1.2880, 0.0940, 0.3470, 0.0620, 0.96248, 0.0070];
  const SGY = [1, -1, 1, -1, 1, 1, -1, 1, -1, 1, -1, 1, 1, -1, 1, 1, -1, 1, -1, 1];
  const MEZ = [0.0030, 0.0320, 0.0080, 0.4120, 6.8250, 0.0910, 2.3140, 1.0870, 31.5480, 0.2060, 0.6830, 18.7920, 262.6610, 24.3370, 7.9120, 0.0480, 3.6610, 0.1250, 1.6050, 0.0200];
  const SGZ = [-1, 1, 1, -1, 1, -1, 1, 1, -1, 1, -1, 1, -1, 1, -1, 1, 1, -1, 1, -1];
  const PFR = [0.0213, -0.4127, 0.0861, 1.2034, -0.0457, 0.8812];   // ROTX(무시됨) 앞 6개만
  const dirs = [
    { d: 'X', pf: PFX },
    { d: 'Y', pf: MEY.map((m, i) => SGY[i] * Math.sqrt(m)) },
    { d: 'Z', pf: MEZ.map((m, i) => SGZ[i] * Math.sqrt(m)) }].map(o => {
    const me = o.pf.map(p => p * p), mx = Math.max(...me), sum = me.reduce((a, b) => a + b, 0);
    let c = 0; const cum = me.map(m => (c += m) / sum);
    return { d: o.d, pf: o.pf, me, sum, cum, ratio: me.map(m => Math.sqrt(m / mx)), dom: me.indexOf(mx) };
  });
  /* ANSYS Solution Information 텍스트 */
  const pad = (s, n) => String(s).padStart(n), eF = v => { const e = Math.floor(Math.log10(v)) + 1; return (v / Math.pow(10, e)).toFixed(5) + 'E' + (e < 0 ? '-' : '+') + String(Math.abs(e)).padStart(2, '0') };
  function block(d, pf) {
    const me = pf.map(p => p * p), sum = me.reduce((a, b) => a + b, 0), mx = Math.max(...me); let c = 0;
    const out = [` ***** PARTICIPATION FACTOR CALCULATION *****     ${pad(d, 4)}  DIRECTION`, `${' '.repeat(80)}CUMULATIVE      RATIO EFF.MASS`,
      ' MODE   FREQUENCY       PERIOD       PARTIC.FACTOR     RATIO     EFFECTIVE MASS   MASS FRACTION    TO TOTAL MASS'];
    pf.forEach((p, i) => { c += me[i]; out.push(`${pad(i + 1, 5)}${pad(FQ[i].toFixed(4), 12)}${pad(eF(1 / FQ[i]), 16)}${pad(p.toFixed(5), 15)}${pad(Math.sqrt(me[i] / mx).toFixed(6), 13)}${pad(me[i].toFixed(4), 15)}${pad((c / sum).toFixed(6), 16)}${pad((me[i] / MT).toFixed(6), 17)}`) });
    out.push(` sum${' '.repeat(65)}${pad(sum.toFixed(4), 12)}${' '.repeat(16)}${pad((sum / MT).toFixed(6), 17)}`, '');
    return out;
  }
  const PRE = [' *** PRECISE MODAL ANALYSIS (BLOCK LANCZOS) ***', '   NUMBER OF MODES EXTRACTED = 20     FREQUENCY RANGE 0.0 - 1000.0 Hz', '   TOTAL MASS OF MODEL =  412.40 kg', ''];
  const TX = [...block('X', dirs[0].pf), ...block('Y', dirs[1].pf), ...block('Z', dirs[2].pf),
    ...block('ROTX', PFR).slice(0, 3), ...PFR.map((p, i) => `${pad(i + 1, 5)}${pad(FQ[i].toFixed(4), 12)}${pad(eF(1 / FQ[i]), 16)}${pad(p.toFixed(5), 15)}`), '   . . .'];
  const AT = [...PRE, ...TX];
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* Word 표: 1차·방향별 지배·마지막 모드, 빈 구간은 ⋮ 행 */
  const keep = [...new Set([0, ...dirs.map(o => o.dom), FQ.length - 1])].sort((a, b) => a - b);
  const rows = []; keep.forEach((k, i) => { if (i && k - keep[i - 1] > 1) rows.push(-1); rows.push(k) });
  const f3 = v => v.toFixed(3);

  /* 시간표(초) */
  const T = 19;
  const tm = { ain: [.2, .7], sel: [1.2, 2.1], aout: [2.8, 3.2], paste: 3.95, scr: [4.6, 5.5], scr2: [5.8, 6.2], r8: 6.7, rm: 7.5, gen: 8.4, busy: [8.6, 9.9], win: [9.9, 10.4], hd: 10.5, rows: [10.8, 12.4], bold: [12.7, 13.5], toast: [13.4, 15.6], wx: 15.9, wout: [16.0, 16.4], cA: [16.9, 17.4], del: 17.6, r5: 18.3 };
  /* 화면 배치 */
  const TB = { x: 24, y: 226, w: W - 48, h: 410 }, LH = 17, VIS = Math.floor((TB.h - 16 - 6) / LH);
  const AW = { x: 460, y: 104, w: 610, h: 400 }, ALH = 15, AT0 = AW.y + 60;
  const XW = { x: 220, y: 50, w: 850, h: 590 };
  const RD = { r5: [70, 117], r8: [440, 117], m0: [70, 185], m6: [330, 185], m10: [560, 185], mA: [790, 185] };
  const BTN = { x: W / 2 - 100, y: 650, w: 200, h: 36 };
  const selA = [AW.x + 14, AT0 + PRE.length * ALH + 7], selB = [AW.x + 560, AT0 + 21 * ALH + 7];
  const tbc = [TB.x + 420, TB.y + 200], rc = k => [RD[k][0] + 7, RD[k][1] + 7];
  const btc = [BTN.x + BTN.w / 2, BTN.y + BTN.h / 2], wxc = [XW.x + XW.w - 22, XW.y + 15];
  const cursor = [[0, 880, 600], [.7, 880, 600], [1.15, ...selA], [1.2, ...selA], [2.1, ...selB], [2.9, ...selB], [3.5, ...tbc], [6.3, ...tbc], [6.65, ...rc('r8')], [7.0, ...rc('r8')], [7.45, ...rc('m0')], [7.8, ...rc('m0')],
    [8.35, ...btc], [9.0, ...btc], [10.6, 700, 560], [13.6, 700, 560], [14.2, 560, 268], [14.8, 712, 300], [15.3, 960, 400], [15.85, ...wxc], [16.3, ...wxc], [16.8, ...tbc], [17.95, ...tbc], [18.25, ...rc('r5')], [18.6, ...rc('r5')], [19, 880, 600]];
  const clicks = [[1.2], [3.5], [tm.r8], [tm.rm], [tm.gen, '#md-gen'], [tm.wx, '#md-wx'], [16.8], [tm.r5]];
  const keys = [[2.2, 2.7, 'Ctrl + C'], [3.65, 4.2, 'Ctrl + V'], [tm.cA[0], tm.cA[1], 'Ctrl + A'], [17.45, 17.95, 'Delete']];

  function html() {
    const radio = (k, lab) => `<div class="ab modal-rd" id="md-${k}" style="left:${RD[k][0]}px;top:${RD[k][1]}px"><i></i>${lab}</div>`;
    const grp = (y, h, lab) => `<div class="ab modal-gb" style="left:24px;top:${y}px;width:${W - 48}px;height:${h}px"></div><div class="ab modal-lg" style="left:34px;top:${y - 9}px">${lab}</div>`;
    /* Word 표 */
    const th = (s, a) => `<th ${a || ''}>${s}</th>`;
    const hd = `<tr>${th(L('Mode<br>No.', '모드<br>번호'), 'rowspan="3" style="width:76px"')}${th(L('Natural<br>freq.<br>[Hz]', '고유진<br>동수<br>[Hz]'), 'rowspan="3" style="width:86px"')}${th(L('Effective mass', '유효 질량'), 'colspan="6"')}</tr>
      <tr>${['X', 'Y', 'Z'].map(d => th(d, 'colspan="2"')).join('')}</tr><tr>${'<th>[kg]</th><th>[%]</th>'.repeat(3)}</tr>`;
    const body = rows.map((k, r) => `<tr data-r="${r}">${k < 0 ? '<td>⋮</td>'.repeat(8) : `<td>${k + 1}</td><td>${f3(FQ[k])}</td>${dirs.map((o, j) => `<td data-b="${o.dom === k ? 1 : 0}">${f3(o.me[k])}</td><td data-b="${o.dom === k ? 1 : 0}">${f3(o.me[k] / MT * 100)}</td>`).join('')}`}</tr>`).join('')
      + `<tr data-r="${rows.length}"><td colspan="2">Sum</td>${dirs.map(o => `<td>${f3(o.sum)}</td><td>${f3(o.sum / MT * 100)}</td>`).join('')}</tr>`;
    const busyLine = (i, s) => `<div class="modal-bl" data-i="${i}">${s}</div>`;
    return `<style>
      .pdg .modal-bg{position:absolute;left:0;top:30px;right:0;bottom:0;background:#e3e3e3}
      .pdg .modal-msg{width:100%;text-align:center;font-size:13px;color:#111;line-height:20px}
      .pdg .modal-gb{border:1px solid #b9b9b9;border-radius:2px;box-shadow:inset 1px 1px #fff}
      .pdg .modal-lg{background:#e3e3e3;padding:0 4px;font-weight:700;font-size:13px}
      .pdg .modal-rd{display:flex;align-items:center;gap:8px;font-size:13px;white-space:nowrap}
      .pdg .modal-rd i{width:14px;height:14px;border-radius:50%;border:1px solid #8f8f8f;background:#fff;display:grid;place-items:center}
      .pdg .modal-rd.on i::after{content:"";width:6px;height:6px;border-radius:50%;background:#222}
      .pdg .modal-tx{border:1px solid #8a8a8a;background:#fff;overflow:hidden}
      .pdg .modal-pre{position:absolute;left:8px;top:6px;margin:0;font:12.5px/${LH}px "DejaVu Sans Mono",Consolas,"JetBrains Mono",monospace;color:#111;white-space:pre}
      .pdg .modal-vs{position:absolute;right:0;top:0;bottom:16px;width:16px;background:#f0f0f0;border-left:1px solid #d4d4d4}
      .pdg .modal-vs i{position:absolute;left:3px;right:3px;background:#c3c3c3;border-radius:2px}
      .pdg .modal-hs{position:absolute;left:0;right:16px;bottom:0;height:16px;background:#f0f0f0;border-top:1px solid #d4d4d4}
      .pdg .modal-hs i{position:absolute;top:3px;bottom:3px;left:16px;width:72%;background:#c3c3c3;border-radius:2px}
      .pdg .modal-sel{position:absolute;background:#3390ff55;pointer-events:none;display:none}
      .pdg .modal-btn{position:absolute;background:#2f5597;color:#fff;font-weight:700;font-size:14px;display:grid;place-items:center;border:1px solid #1e3c70;box-shadow:inset 0 0 0 1px #4f74b5}
      .pdg .modal-btn.press{background:#1e3c70}
      .pdg .modal-aw{position:absolute;background:#fff;border:1px solid #8d97a3;border-radius:6px;box-shadow:0 18px 40px -12px #0006;overflow:hidden;visibility:hidden}
      .pdg .modal-aw .t{height:28px;background:#dfe6ee;border-bottom:1px solid #b8c3cf;display:flex;align-items:center;padding:0 10px;gap:8px;font-size:12.5px;color:#1d2a38;font-weight:600}
      .pdg .modal-aw .t b{width:13px;height:13px;border-radius:3px;background:#f2b700}
      .pdg .modal-aw .s{height:30px;border-bottom:1px solid #e0e0e0;display:flex;align-items:center;padding:0 10px;gap:8px;font-size:12px;color:#333}
      .pdg .modal-aw .s span{border:1px solid #b8b8b8;padding:1px 8px;border-radius:2px;background:#f7f7f7}
      .pdg .modal-aw pre{position:absolute;left:8px;top:60px;margin:0;font:11px/${ALH}px "DejaVu Sans Mono",Consolas,monospace;color:#222;white-space:pre}
      .pdg .modal-aw .modal-sel{background:#3390ff;mix-blend-mode:multiply;opacity:.45}
      .pdg .modal-busy{left:${TB.x + TB.w / 2 - 190}px;top:${TB.y + 110}px;width:380px}
      .pdg .modal-busy{background:#fff}
      .pdg .modal-bl{font:12.5px/20px "DejaVu Sans Mono",Consolas,monospace;opacity:0;white-space:pre}
      .pdg .modal-xw{position:absolute;background:#e9e9e9;border:1px solid #7a8aa6;box-shadow:0 22px 50px -14px #0007;border-radius:6px;overflow:hidden;visibility:hidden;font-family:Arial,"Liberation Sans","Malgun Gothic","Noto Sans KR",sans-serif}
      .pdg .modal-xw .t{height:30px;background:#2b579a;color:#fff;display:flex;align-items:center;padding:0 12px;gap:8px;font-size:12.5px}
      .pdg .modal-xw .t b{width:15px;height:15px;border-radius:3px;background:#fff;color:#2b579a;font:700 11px/15px Arial;text-align:center}
      .pdg .modal-xw .t .x{margin-left:auto;display:flex;gap:6px}
      .pdg .modal-xw .t .x span{width:32px;text-align:center;border-radius:3px}
      .pdg .modal-xw .t .x span.press{background:#e81123}
      .pdg .modal-xw .tabs{height:26px;background:#2b579a;color:#dfe8f6;display:flex;align-items:flex-end;gap:2px;padding:0 10px;font-size:12px}
      .pdg .modal-xw .tabs span{padding:4px 10px}
      .pdg .modal-xw .tabs span.on{background:#f3f3f3;color:#2b579a;border-radius:3px 3px 0 0}
      .pdg .modal-xw .rb{height:46px;background:#f3f3f3;border-bottom:1px solid #d5d5d5;display:flex;align-items:center;gap:14px;padding:0 14px}
      .pdg .modal-xw .rb i{width:26px;height:24px;border-radius:3px;background:#dde3ec}
      .pdg .modal-xw .rb u{width:1px;height:30px;background:#d0d0d0}
      .pdg .modal-pg{position:absolute;left:70px;top:122px;width:700px;height:520px;background:#fff;box-shadow:0 1px 4px #0003}
      .pdg .modal-wt{position:absolute;left:46px;top:46px;border-collapse:collapse;font-size:15px;color:#111;table-layout:fixed}
      .pdg .modal-wt th,.pdg .modal-wt td{border:1px solid #222;height:31px;text-align:center;padding:0 4px;font-weight:400;width:72px}
      .pdg .modal-wt th{background:#d9d9d9;line-height:1.15;height:27px}
      .pdg .modal-wt tr:first-child th,.pdg .modal-wt tr:nth-child(3) th{border-top-width:2px}
      .pdg .modal-wt td.b{font-weight:700}
      .pdg .modal-wt thead,.pdg .modal-wt tr[data-r]{visibility:hidden}
      .pdg .modal-wt td[data-b="1"]{transition:none}
      .pdg .modal-wt tr:last-child td{border-top:2px solid #222}
      .pdg .modal-wt{border:2px solid #222}
      .pdg .modal-caret{position:absolute;left:46px;width:1.5px;height:18px;background:#111}
    </style>
    <div class="tb"><span class="ic" style="background:#3b6fb6"></span>Modal to Word<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
    <div class="modal-bg"></div>
    <div class="ab modal-msg" style="left:0;top:40px">${L('Copy the X, Y, Z modal results from the Solution Information text and paste them below.', 'Solution Information 텍스트 중 X,Y,Z 모달결과를 복사해서 붙여넣으세요.')}</div>
    <div class="ab modal-msg" style="left:0;top:60px">${L('Extra data such as ROTX is ignored automatically; only the <b>X, Y, Z</b> directions are parsed.', 'ROTX 등 불필요한 데이터가 포함되어 있어도 자동으로 무시하고 <b>X, Y, Z</b> 방향만 파싱합니다.')}</div>
    ${grp(100, 48, L('1. Table columns', '1. 표 출력 항목 선택'))}${grp(166, 48, L('2. Mode range', '2. 표시할 모드 범위 선택'))}
    ${radio('r5', L('EFFECTIVE MASS [kg] only (5 columns)', 'EFFECTIVE MASS [kg] 만 표시 (5열)'))}${radio('r8', L('EFFECTIVE MASS [kg] + ratio [%] (8 columns/classic)', 'EFFECTIVE MASS [kg] + 비율 [%] 같이 표시 (8열/기존방식)'))}
    ${radio('m0', L('Main modes only (recommended)', '주요모드만 (추천)'))}${radio('m6', L('Modes 1–6 + main', '6차 + 주요모드'))}${radio('m10', L('Modes 1–10 + main', '10차 + 주요모드'))}${radio('mA', L('All modes', '전체모드'))}
    <div class="ab modal-tx" style="left:${TB.x}px;top:${TB.y}px;width:${TB.w}px;height:${TB.h}px"><pre class="modal-pre" id="md-pre">${esc(TX.join('\n'))}</pre><div class="modal-sel" id="md-tsel"></div>
      <div class="modal-vs"><i id="md-vt"></i></div><div class="modal-hs"><i id="md-ht"></i></div></div>
    <div class="modal-btn" id="md-gen" style="left:${BTN.x}px;top:${BTN.y}px;width:${BTN.w}px;height:${BTN.h}px">${L('Generate Word Table', 'Word 표 자동 생성')}</div>
    <div class="busy modal-busy" id="md-busy"><b>${L('Reading X, Y, Z blocks…', 'X, Y, Z 블록 읽는 중…')}</b><div class="bar"><i id="md-busyb"></i></div><div style="margin-top:8px">
      ${dirs.map((o, i) => busyLine(i, `${o.d}     ${L('20 modes', '20개 모드')}  →  Mode ${pad(o.dom + 1, 2)}  ${f3(o.me[o.dom])} kg`)).join('')}${busyLine(3, `ROTX  ${L('ignored', '무시')}`)}</div></div>
    <div class="modal-aw" id="md-aw" style="left:${AW.x}px;top:${AW.y}px;width:${AW.w}px;height:${AW.h}px"><div class="t"><b></b>Solution Information</div>
      <div class="s">Solution Output <span>Solver Output ▾</span></div><pre>${esc(AT.slice(0, 24).join('\n'))}</pre><div class="modal-sel" id="md-asel"></div></div>
    <div class="modal-xw" id="md-xw" style="left:${XW.x}px;top:${XW.y}px;width:${XW.w}px;height:${XW.h}px">
      <div class="t"><b>W</b>modal_table.docx - Word<span class="x"><span>—</span><span>☐</span><span id="md-wx">✕</span></span></div>
      <div class="tabs">${[L('File', '파일'), L('Home', '홈'), L('Insert', '삽입'), L('Layout', '레이아웃'), L('References', '참조'), L('Review', '검토'), L('View', '보기')].map((s, i) => `<span${i === 1 ? ' class="on"' : ''}>${s}</span>`).join('')}</div>
      <div class="rb"><i></i><i></i><u></u><i></i><i></i><i></i><u></u><i></i><i></i><i></i><i></i><u></u><i></i><i></i></div>
      <div class="modal-pg"><table class="modal-wt" id="md-wt"><thead>${hd}</thead><tbody>${body}</tbody></table><div class="modal-caret" id="md-caret"></div></div>
      <div class="toast" id="md-toast" style="left:220px;top:${XW.h - 44}px">✓ ${L('Table created · governing modes', '표 생성 완료 · 지배 모드')} X ${dirs[0].dom + 1} · Y ${dirs[1].dom + 1} · Z ${dirs[2].dom + 1}</div></div>`;
  }
  let E = {}, st = '';
  function mount(gui) {
    const q = s => gui.querySelector(s);
    E = { pre: q('#md-pre'), tsel: q('#md-tsel'), vt: q('#md-vt'), ht: q('#md-ht'), aw: q('#md-aw'), asel: q('#md-asel'), busy: q('#md-busy'), busyb: q('#md-busyb'), bl: [...gui.querySelectorAll('.modal-bl')],
      xw: q('#md-xw'), thead: q('#md-wt thead'), tr: [...gui.querySelectorAll('#md-wt tr[data-r]')], bc: [...gui.querySelectorAll('#md-wt td[data-b="1"]')], caret: q('#md-caret'), toast: q('#md-toast'), wt: q('#md-wt'),
      rd: Object.fromEntries(Object.keys(RD).map(k => [k, q('#md-' + k)])) };
    st = '';
  }
  const win = (el, a, b, dx, dy) => { const i = ease(span(t0, ...a)), o = ease(span(t0, ...b)), v = i * (1 - o); el.style.opacity = v; el.style.transform = `translate(${(1 - i) * dx}px,${o * dy}px)`; el.style.visibility = v > 0 ? 'visible' : 'hidden' };
  let t0 = 0;
  function render(t) {
    t0 = t;
    /* Solution Information 창: 들어옴 → 드래그 선택 → Ctrl+C → 나감 */
    win(E.aw, tm.ain, tm.aout, 60, 40);
    const s = span(t, ...tm.sel), nl = Math.max(1, Math.ceil(s * (21 - PRE.length + 1)));
    if (t >= tm.sel[0] && t < tm.aout[1]) Object.assign(E.asel.style, { display: 'block', left: '6px', top: (60 + PRE.length * ALH) + 'px', width: (s < .1 ? 120 : AW.w - 20) + 'px', height: nl * ALH + 'px' }); else E.asel.style.display = 'none';
    /* 텍스트 상자: 붙여넣기 → 아래로 훑기 → 위로 → (끝) Ctrl+A, Delete */
    const has = t >= tm.paste && t < tm.del, maxS = (TX.length - VIS) * LH;
    const sc = has ? maxS * ease(span(t, ...tm.scr)) * (1 - ease(span(t, ...tm.scr2))) : 0;
    E.pre.style.visibility = has ? 'visible' : 'hidden'; E.pre.style.transform = `translateY(${-sc}px)`;
    const vh = (TB.h - 16) * VIS / TX.length;
    E.vt.style.display = has ? 'block' : 'none'; E.vt.style.height = vh + 'px'; E.vt.style.top = (2 + (TB.h - 20 - vh) * (maxS ? sc / maxS : 0)) + 'px';
    E.ht.style.display = has ? 'block' : 'none';
    if (has && t >= tm.cA[0] + .1) Object.assign(E.tsel.style, { display: 'block', left: '6px', top: '6px', width: (TB.w - 120) + 'px', height: (TB.h - 24) + 'px' }); else E.tsel.style.display = 'none';
    /* 라디오 단추 */
    const r8 = t >= tm.r8 && t < tm.r5, key = (r8 ? 1 : 0) + '';
    if (key !== st) { st = key; E.rd.r5.classList.toggle('on', !r8); E.rd.r8.classList.toggle('on', r8); E.rd.m0.classList.add('on') }
    /* 표 만들기: 블록 읽기 → 지배 모드 */
    const bz = t >= tm.busy[0] && t < tm.busy[1]; E.busy.style.opacity = bz ? Math.min(1, (t - tm.busy[0]) * 8, (tm.busy[1] - t) * 8) : 0; E.busyb.style.width = span(t, tm.busy[0], tm.busy[1] - .3) * 100 + '%';
    E.bl.forEach((e, i) => e.style.opacity = t >= 8.85 + i * .25 ? 1 : 0);
    /* Word 창: 머리글 → 행 하나씩 → 지배 모드 굵게 */
    win(E.xw, tm.win, tm.wout, 80, 40);
    E.thead.style.visibility = t >= tm.hd ? 'visible' : 'hidden';
    const nr = Math.floor(span(t, ...tm.rows) * E.tr.length + 1e-9);
    E.tr.forEach((e, i) => e.style.visibility = i < nr ? 'visible' : 'hidden');
    const bo = t >= tm.bold[0], fl = bo ? 1 - span(t, tm.bold[0], tm.bold[1]) : 0;
    E.bc.forEach(e => { e.classList.toggle('b', bo); e.style.background = fl > 0 ? `rgba(255,214,0,${(fl * .75).toFixed(2)})` : '' });
    E.caret.style.display = t >= tm.rows[1] + .1 && (t * 2 % 1.2) < .7 ? 'block' : 'none';
    E.caret.style.top = (46 + E.wt.offsetHeight + 14) + 'px';
    E.toast.style.opacity = t >= tm.toast[0] && t < tm.toast[1] ? Math.min(1, (t - tm.toast[0]) * 6, (tm.toast[1] - t) * 4) : 0;
  }
  return { follow: true, rate: .7, W, H, T, poster: 14.2, html, mount, render, cursor, clicks, keys };
});
