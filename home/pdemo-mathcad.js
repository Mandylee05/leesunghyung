/* PyMathcad Worksheet 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, PyQt5 + pint) 화면을 단순하게 다시 그린 것입니다.
   흐름: 빈 계산서 클릭 → 수학(Math) 영역에 SRSS Function·Unit 값 입력 → 샘플 계산서 채우기 → 위에서 아래로 자동 계산·O.K 판정 → PDF 출력(A4 미리보기) → 새 문서
   예제 = 사이트 계산과정 페이지의 Anchor Bolt 검토 예제(합성 값): V = 5.443 kN, T = 11.915 kN, A_s = 84.3 mm², F_t = 300 MPa, F_v = 160 MPa
   결과 숫자는 아래에서 JS 로 직접 계산합니다. 상표 그림 없음, 회사 데이터 없음 */
PDEMO.register('mathcad', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1100, H = 680;

  /* ── 계산 (단위: N, mm², MPa) ── */
  const SRSS = (a, b, c) => Math.hypot(a, b, c);
  const Vx = SRSS(5429, 298, 57), Vy = SRSS(33, 243, 11), V = Math.hypot(Vx, Vy), Tt = SRSS(11212, 4026, 216);
  const As = 84.3, Ft = 300, Fv = 160, ft = Tt / As, fv = V / As, IR = (ft / Ft) ** 2 + (fv / Fv) ** 2, OK = IR <= 1 ? 'O.K' : 'N.G';

  /* ── 시간표(초) ── */
  const T = 19;
  const tm = { c1: .95, math: 1.6, ty1: [1.95, 3.6], done1: 3.75, c2: 4.2, ty2: [4.4, 5.85], done2: 6.0, fill: 6.9, items: [7.15, 9.3],
    calc: [9.7, 11.1], ok: 11.35, pdf: 12.4, busy: [12.6, 13.4], prev: [13.4, 13.9], toast: [13.95, 15.9], prevOut: [16.0, 16.4], nw: 17.0 };

  /* ── 계산서 위치: 내용 상자(격자) 왼쪽 위 = (OX, OY) ── */
  const OX = 250, OY = 178;
  const v = (n, s) => `<i>${n}</i>${s ? `<sub>${s}</sub>` : ''}`;
  const u = s => `<span class="u">${s}</span>`;
  const df = '<span class="op">:=</span>', eq = '<span class="op">=</span>';
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const rt = s => `<span class="rt"><span class="rs"></span><span class="ri">${s}</span></span>`;
  const sq = s => `${s}<sup>2</sup>`;
  const n3 = x => (x).toFixed(3);
  const srssArgs = (a, b, c) => `SRSS(${a}&#8201;${u('N')},${b}&#8201;${u('N')},${c}&#8201;${u('N')})`;
  /* 영역: [id, x, y, html, 종류] 종류: h=제목, d=정의(채우기), r=결과(자동 계산), k=직접 입력 */
  const R = [
    ['tt', 4, 6, '<b class="tt">Anchor Bolt Check of the Steel Cabinet (SSE)</b>', 'h'],
    ['h1', 4, 38, '<b class="hh">■ Seismic reactions at the anchors (SRSS of X, Y, Z spectra)</b>', 'h'],
    ['k1', 30, 70, `SRSS(${v('a')},${v('b')},${v('c')})${df}${rt(`${sq(v('a'))}+${sq(v('b'))}+${sq(v('c'))}`)}`, 'k'],
    ['k2', 30, 104, `${v('V', 'x')}${df}${srssArgs(5429, 298, 57)}`, 'k'],
    ['d3', 312, 104, `${v('V', 'y')}${df}${srssArgs(33, 243, 11)}`, 'd'],
    ['d4', 30, 136, `${v('V')}${df}${rt(`${sq(v('V', 'x'))}+${sq(v('V', 'y'))}`)}`, 'd'],
    ['r4', 186, 140, `${v('V')}${eq}${n3(V / 1000)}&#8201;·&#8201;${u('kN')}`, 'r'],
    ['d5', 312, 140, `${v('T')}${df}${srssArgs(11212, 4026, 216)}`, 'd'],
    ['r5', 312, 172, `${v('T')}${eq}${n3(Tt / 1000)}&#8201;·&#8201;${u('kN')}`, 'r'],
    ['h2', 4, 206, '<b class="hh">■ Bolt section and allowable stresses</b>', 'h'],
    ['d6', 30, 238, `${v('A', 's')}${df}84.3&#8201;${u('mm<sup>2</sup>')}`, 'd'],
    ['d7', 190, 238, `${v('F', 't')}${df}300&#8201;${u('MPa')}`, 'd'],
    ['d8', 350, 238, `${v('F', 'v')}${df}160&#8201;${u('MPa')}`, 'd'],
    ['h3', 4, 274, '<b class="hh">■ Stress check and interaction</b>', 'h'],
    ['d9', 30, 302, `${v('f', 't')}${df}${fr(v('T'), v('A', 's'))}`, 'd'],
    ['r9', 190, 310, `${v('f', 't')}${eq}${n3(ft)}&#8201;·&#8201;${u('MPa')}`, 'r'],
    ['d10', 30, 342, `${v('f', 'v')}${df}${fr(v('V'), v('A', 's'))}`, 'd'],
    ['r10', 190, 350, `${v('f', 'v')}${eq}${n3(fv)}&#8201;·&#8201;${u('MPa')}`, 'r'],
    ['d11', 30, 384, `${v('IR')}${df}<span class="pa">(</span>${fr(v('f', 't'), v('F', 't'))}<span class="pa">)</span><sup>2</sup>+<span class="pa">(</span>${fr(v('f', 'v'), v('F', 'v'))}<span class="pa">)</span><sup>2</sup>`, 'd'],
    ['r11', 278, 396, `${v('IR')}${eq}${n3(IR)}`, 'r'],
    ['r12', 30, 436, `if(${v('IR')}&#8201;&lt;=&#8201;1,&#8201;"O.K",&#8201;"N.G")${eq}<span class="ok">${OK}</span>`, 'r']
  ];
  const FILL = R.filter(r => r[4] !== 'k' && r[4] !== 'r'), RES = R.filter(r => r[4] === 'r');
  const fillAt = id => { const i = FILL.findIndex(r => r[0] === id); return tm.items[0] + i * (tm.items[1] - tm.items[0]) / (FILL.length - 1) };
  const resAt = id => { const i = RES.findIndex(r => r[0] === id); return tm.calc[0] + i * (tm.calc[1] - tm.calc[0]) / (RES.length - 1) };
  /* 직접 입력하는 글자(입력 중엔 글자 그대로, Enter 후 수식 모양) */
  const TY1 = 'SRSS(a,b,c):=\\(a^2+b^2+c^2)', TY2 = 'Vx:=SRSS(5429 N,298 N,57 N)';
  const ROOT_AT = tm.ty1[0] + (TY1.indexOf('\\') + .5) / TY1.length * (tm.ty1[1] - tm.ty1[0]);
  const pos = id => { const r = R.find(r => r[0] === id); return [OX + r[1], OY + r[2]] };

  /* ── 버튼 위치 ── */
  const MENU = [['new', L('New', '새 문서'), 44], ['open', L('Open', '열기'), L(96, 104)], ['save', L('Save', '저장'), L(146, 150)], ['undo', L('Undo', '실행 취소'), L(196, 196)], ['redo', L('Redo', '다시 실행'), L(248, 270)], ['pdf', L('PDF Output', 'PDF 출력'), L(302, 344)]];
  const MW = { new: L(48, 56), open: 46, save: 46, undo: L(48, 70), redo: L(48, 70), pdf: 84 };
  const mc = k => { const m = MENU.find(m => m[0] === k); return [m[2] + MW[k] / 2, 44] };
  const FILLB = [940, 34, 146, 22];
  const RIB = [['math', 'x+y', L('Math', '수학'), 46], ['text', '≡=', L('Text Block', '텍스트 블록'), 112], ['tbox', 'A', L('Text Box', '텍스트 상자'), 184], ['img', '▣', L('Image', '이미지'), 248], ['del', '×', L('Delete', '영역 삭제'), 306],
    ['ops', '√', L('Operators ▾', '연산자 ▾'), 380, 68], ['sym', 'β', L('Symbols ▾', '기호 ▾'), 449, 66], ['prog', 'if', L('Programming', '프로그래밍'), 516, 74], ['const', 'π', L('Constants ▾', '상수 ▾'), 598],
    ['sub', 'a₂', L('Subscript', '아래 첨자'), 662], ['unit', 'm', L('Units ▾', '단위 ▾'), 724], ['cut', '✂', L('Cut', '잘라내기'), 796], ['copy', '❐', L('Copy', '복사'), 852], ['paste', '⎘', L('Paste', '붙여넣기'), 912]];
  const RW = 62, rc = k => { const r = RIB.find(r => r[0] === k); return [r[3] + (r[4] || RW) / 2, 112] };

  const k1p = pos('k1'), k2p = pos('k2'), fb = [FILLB[0] + FILLB[2] / 2, FILLB[1] + FILLB[3] / 2];
  const cursor = [[0, 700, 560], [.4, 700, 560], [.9, k1p[0] + 4, k1p[1] + 8], [1.1, k1p[0] + 4, k1p[1] + 8], [1.55, ...rc('math')], [1.8, ...rc('math')], [2.2, 640, 430], [3.9, 640, 430],
    [4.15, k2p[0] + 4, k2p[1] + 8], [4.35, k2p[0] + 4, k2p[1] + 8], [4.8, 660, 470], [6.2, 660, 470], [6.85, ...fb], [7.4, ...fb], [8.6, 760, 520], [11.6, 760, 520],
    [12.35, ...mc('pdf')], [12.8, ...mc('pdf')], [13.6, 120, 560], [16.3, 120, 560], [16.95, ...mc('new')], [19, ...mc('new')]];
  const clicks = [[tm.c1], [tm.math, '#b-math'], [tm.c2], [tm.fill, '#b-fill'], [tm.pdf, '#b-pdf'], [tm.nw, '#b-new']];
  const keys = [[ROOT_AT - .15, ROOT_AT + .45, '\\'], [tm.ty2[1] + .05, tm.done2 + .35, 'Enter']];

  const CSS = `<style>
  .pdg .mc-mb{position:absolute;left:0;right:0;top:30px;height:28px;background:#fafafa;border-bottom:1px solid #e0e0e0}
  .pdg .mc-lg{position:absolute;left:12px;top:36px;width:18px;height:18px;border-radius:50%;background:#5e7a64}
  .pdg .mc-mn.qb{top:34px;height:22px;border-color:transparent;background:none;font-size:12.5px}
  .pdg .mc-mn.qb.press{background:#cde3f7;border-color:#3b84c4}
  .pdg .mc-fill.qb{background:#f3fbf3;border-color:#6dbb6d;color:#1d7a1d;font-weight:600;font-size:12px}
  .pdg .mc-fill.qb.press{background:#cde3f7;border-color:#3b84c4}
  .pdg .mc-tabs{position:absolute;left:0;right:0;top:58px;height:28px;background:#fafafa;display:flex;gap:2px;padding-left:12px;border-bottom:1px solid #e0e0e0}
  .pdg .mc-tabs span{padding:6px 16px 0;font-size:12.5px;color:#333}
  .pdg .mc-tabs span.on{color:#1d7a1d;font-weight:600;border-bottom:2px solid #2f9a3f;background:#fff}
  .pdg .mc-rb{position:absolute;left:0;right:0;top:86px;height:64px;background:#fff;border-bottom:1px solid #d6d6d6}
  .pdg .mc-ri.qb{top:90px;height:42px;border-color:transparent;background:none;display:flex;flex-direction:column;justify-content:center;gap:1px;font-size:11.5px;line-height:1.15;text-align:center;white-space:nowrap}
  .pdg .mc-ri.qb b{font:400 13px "Segoe UI",sans-serif;color:#333}
  .pdg .mc-ri.qb.press{background:#cde3f7;border-color:#3b84c4}
  .pdg .mc-gl{position:absolute;top:134px;font-size:10.5px;color:#777;text-align:center}
  .pdg .mc-dt{position:absolute;left:0;right:0;top:150px;height:24px;background:#ececec;border-bottom:1px solid #cfcfcf}
  .pdg .mc-dt span{position:absolute;left:12px;top:3px;height:21px;padding:2px 12px;background:#fff;border:1px solid #cfcfcf;border-bottom:0;border-top:2px solid #2f9a3f;font-size:12px}
  .pdg .mc-ws{position:absolute;left:0;top:174px;width:1086px;height:476px;background:#5b5b5b;overflow:hidden}
  .pdg .mc-vs{position:absolute;left:1086px;top:174px;width:14px;height:476px;background:#f0f0f0;border-left:1px solid #d0d0d0}
  .pdg .mc-vs i{position:absolute;left:3px;right:3px;top:14px;height:62%;background:#c8c8c8;border-radius:2px}
  .pdg .mc-pg{position:absolute;left:196px;top:174px;width:700px;height:476px;background:#fff}
  .pdg .mc-gd{position:absolute;left:${OX - 8}px;top:${OY - 6}px;width:612px;height:${650 - OY + 6}px;border:1px dashed #9db2d6;border-bottom:0;
    background-image:linear-gradient(#e3ecf9 1px,transparent 1px),linear-gradient(90deg,#e3ecf9 1px,transparent 1px);background-size:19px 19px;background-position:-1px -1px}
  .pdg .mc-sh{position:absolute;left:0;top:0;width:${W}px;height:650px;pointer-events:none;overflow:hidden}
  .pdg .mc-m{position:absolute;display:flex;align-items:center;white-space:nowrap;font:13px "Segoe UI","DejaVu Sans",Arial,sans-serif;color:#111;line-height:1.1;padding:1px 2px;border-radius:2px}
  .pdg .mc-m i{font-style:italic;font-family:"Cambria","DejaVu Serif","Times New Roman",serif;font-size:14px}
  .pdg .mc-m sub{font-size:9.5px;position:relative;top:4px;vertical-align:baseline;margin-left:1px;font-style:italic}
  .pdg .mc-m sup{font-size:9.5px;position:relative;top:-6px;vertical-align:baseline;margin-left:1px}
  .pdg .mc-m .u{color:#1f4fbf}
  .pdg .mc-m .op{margin:0 6px}
  .pdg .mc-m .tt{font:700 17px Arial,"Segoe UI",sans-serif;color:#1c3f94}
  .pdg .mc-m .hh{font:700 13px Arial,"Segoe UI",sans-serif;color:#111}
  .pdg .mc-m .fr{display:inline-flex;flex-direction:column;align-items:center;margin:0 3px}
  .pdg .mc-m .fr>span{padding:0 3px;line-height:1.15}
  .pdg .mc-m .fr>span:first-child{border-bottom:1px solid #222;padding-bottom:1px}
  .pdg .mc-m .pa{font-size:24px;font-weight:200;color:#333;line-height:1;margin:0 1px}
  .pdg .mc-m .rt{display:inline-flex;align-items:stretch;margin-left:2px}
  .pdg .mc-m .rs{width:11px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 11 24' preserveAspectRatio='none'%3E%3Cpath d='M0 14 L3 12.5 L6.5 23 L10.6 .5' fill='none' stroke='%23222' stroke-width='1.1'/%3E%3C/svg%3E") 0 0/100% 100% no-repeat}
  .pdg .mc-m .ri{border-top:1.1px solid #222;padding:8px 3px 1px 2px;display:inline-flex;align-items:center}
  .pdg .mc-m .ok{display:inline-block;padding:1px 6px;border-radius:3px;font-weight:700;color:#106b21;background:#d9f2dc;border:1px solid #7cc58a}
  .pdg .mc-m.hl{background:#fff3b8}
  .pdg .mc-ed{position:absolute;border:1.5px solid #3b84c4;background:#f5faff;padding:2px 4px;font:13px Consolas,"JetBrains Mono",monospace;color:#123;white-space:pre;display:none}
  .pdg .mc-ed b{display:inline-block;width:1.5px;height:15px;background:#123;vertical-align:-3px;margin-left:1px}
  .pdg .mc-xh{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;display:none}
  .pdg .mc-xh::before,.pdg .mc-xh::after{content:"";position:absolute;background:#e03b3b}
  .pdg .mc-xh::before{left:6px;top:0;width:1.5px;height:14px}.pdg .mc-xh::after{top:6px;left:0;height:1.5px;width:14px}
  .pdg .mc-st{position:absolute;left:0;right:0;top:650px;height:30px;background:#f3f3f3;border-top:1px solid #d0d0d0;display:flex;align-items:center;gap:14px;padding:0 12px;font-size:11.5px;color:#444}
  .pdg .mc-st .au{font-weight:700;color:#1d8a2b;display:flex;align-items:center;gap:5px}
  .pdg .mc-st .au i{width:9px;height:9px;border-radius:50%;background:#2aa13a}
  .pdg .mc-st .au.run{color:#c57a00}.pdg .mc-st .au.run i{background:#f0a020}
  .pdg .mc-st .zm{margin-left:auto;display:flex;align-items:center;gap:8px}
  .pdg .mc-st .zm s{display:block;width:96px;height:4px;border-radius:2px;background:#c9c9c9;position:relative;text-decoration:none}
  .pdg .mc-st .zm s::after{content:"";position:absolute;left:30px;top:-4px;width:9px;height:12px;border-radius:2px;background:#7a7a7a}
  .pdg .mc-pv{position:absolute;left:592px;top:40px;width:492px;height:600px;background:#e8e8e8;border:1px solid #9a9a9a;border-radius:6px;box-shadow:0 18px 40px -12px #0007;overflow:hidden;visibility:hidden;z-index:8}
  .pdg .mc-pv .pt{height:30px;background:#3b3f44;color:#fff;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:12.5px}
  .pdg .mc-pv .pt i{width:14px;height:16px;border-radius:2px;background:#e04a3f}
  .pdg .mc-pv .pt em{margin-left:auto;font-style:normal;opacity:.75}
  .pdg .mc-a4{position:absolute;left:56px;top:48px;width:380px;height:537px;background:#fff;box-shadow:0 2px 8px #0003;overflow:hidden}
  .pdg .mc-a4 .sc{position:absolute;left:0;top:0;width:${W}px;height:650px;transform-origin:0 0}
  </style>`;

  function sheet(all) {
    return R.map(r => `<div class="mc-m" data-id="${r[0]}" style="left:${OX + r[1]}px;top:${OY + r[2]}px${all ? '' : ';visibility:hidden'}">${r[3]}</div>`).join('');
  }
  function html() {
    const grp = (x, w, s) => `<div class="mc-gl" style="left:${x}px;width:${w}px">${s}</div>`;
    return CSS + `<div class="tb"><span class="ic"></span>PyMathcad Worksheet<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
    <div class="mc-mb"></div><div class="mc-lg"></div>
    ${MENU.map(([k, s, x]) => `<div class="qb mc-mn" id="b-${k}" style="left:${x}px;width:${MW[k]}px">${s}</div>`).join('')}
    <div class="qb mc-fill" id="b-fill" style="left:${FILLB[0]}px;top:${FILLB[1]}px;width:${FILLB[2]}px;height:${FILLB[3]}px">${L('Fill Sample Sheet', '샘플 계산서 채우기')}</div>
    <div class="mc-tabs"><span class="on">${L('Math', '수학')}</span><span>${L('Matrix/Table', '행렬/표')}</span><span>${L('Calc Format', '계산 서식 지정')}</span><span>${L('Text Format', '텍스트 서식 지정')}</span><span>${L('Document', '문서')}</span></div>
    <div class="mc-rb"></div>
    ${RIB.map(([k, g, s, x, w]) => `<div class="qb mc-ri" id="b-${k}" style="left:${x}px;width:${w || RW}px"><b>${g}</b>${s}</div>`).join('')}
    ${grp(46, 322, L('Regions', '영역'))}${grp(380, 210, L('Operators & Symbols', '연산자 및 기호'))}${grp(596, 190, L('Style & Units', '스타일 및 단위'))}${grp(796, 178, L('Clipboard', '클립보드'))}
    <div class="mc-dt"><span id="doc">${L('Untitled', '제목 없음')} &nbsp;×</span></div>
    <div class="mc-ws"></div><div class="mc-pg"></div><div class="mc-vs"><i></i></div><div class="mc-gd"></div>
    <div class="mc-sh" id="sh">${sheet(false)}<div class="mc-xh" id="xh"></div><div class="mc-ed" id="ed"></div></div>
    <div class="mc-st"><span>1 / 1</span><span class="au" id="au"><i></i><span>AUTO</span></span><span id="hint"></span>
      <span class="zm">100%<s></s></span></div>
    <div class="busy" id="busy" style="left:330px;top:300px;width:280px"><b>PDF</b> · A4 · 1 ${L('page', '페이지')} → ${L('exporting…', '출력 중…')}<div class="bar"><i id="busyb"></i></div></div>
    <div class="mc-pv" id="pv"><div class="pt"><i></i>anchor_bolt_check.pdf<em>A4 · 1 / 1</em></div><div class="mc-a4"><div class="sc" style="transform:translate(${-(OX - 30) * .56}px,${-(OY - 40) * .56}px) scale(.56)"><div class="mc-gd"></div>${sheet(true)}</div></div></div>
    <div class="toast" id="toast" style="left:640px;top:600px">✓ ${L('Saved anchor_bolt_check.pdf (A4, 1 page)', 'anchor_bolt_check.pdf 저장됨 (A4, 1페이지)')}</div>`;
  }

  let E = {}, last = {};
  function mount(gui) {
    const q = s => gui.querySelector(s);
    E = { sh: q('#sh'), ed: q('#ed'), xh: q('#xh'), au: q('#au'), aus: q('#au span'), hint: q('#hint'), busy: q('#busy'), busyb: q('#busyb'), pv: q('#pv'), toast: q('#toast'), doc: q('#doc'), m: {} };
    E.sh.querySelectorAll('.mc-m').forEach(e => E.m[e.dataset.id] = e);
    last = {};
  }
  const set = (k, v, f) => { if (last[k] !== v) { last[k] = v; f(v) } };
  const HINT = () => L("Click to input | Subscript: Ctrl+- | Fraction: '/' | Power: '^' | Root: '\\' | Global(≡): Ctrl+Shift+~",
    "클릭 후 입력 | 아래첨자: Ctrl+- | 분수: '/' | 거듭제곱: '^' | 루트: '\\' | 전역(≡): Ctrl+Shift+~");

  function render(t) {
    const cleared = t >= tm.nw + .05;
    /* 영역 보이기: 직접 입력(k) / 채우기(d·h) / 결과(r) */
    for (const r of R) {
      const id = r[0]; let on;
      if (cleared) on = false;
      else if (id === 'k1') on = t >= tm.done1;
      else if (id === 'k2') on = t >= tm.done2;
      else if (r[4] === 'r') on = t >= resAt(id);
      else on = t >= fillAt(id);
      const at = r[4] === 'r' ? resAt(id) : r[4] === 'k' ? (id === 'k1' ? tm.done1 : tm.done2) : fillAt(id);
      const hl = on && t - at < .45 && r[4] !== 'h';
      set('v' + id, on ? 1 : 0, x => E.m[id].style.visibility = x ? 'visible' : 'hidden');
      set('h' + id, hl ? 1 : 0, x => E.m[id].classList.toggle('hl', !!x));
    }
    /* 클릭 지점 십자 표시 + 입력 상자 */
    const xh = t >= tm.c1 && t < tm.ty1[0] ? k1p : t >= tm.c2 && t < tm.ty2[0] ? k2p : null;
    set('xh', xh ? xh.join() : '', s => { E.xh.style.display = s ? 'block' : 'none'; if (xh) { E.xh.style.left = xh[0] + 6 + 'px'; E.xh.style.top = xh[1] + 10 + 'px' } });
    let ed = null;
    if (t >= tm.math + .1 && t < tm.done1) ed = [k1p, TY1.slice(0, Math.round(span(t, ...tm.ty1) * TY1.length)).replace('\\', '√')];
    else if (t >= tm.ty2[0] - .1 && t < tm.done2) ed = [k2p, TY2.slice(0, Math.round(span(t, ...tm.ty2) * TY2.length))];
    set('ed', ed ? ed.join('|') : '', () => {
      if (!ed) { E.ed.style.display = 'none'; return }
      Object.assign(E.ed.style, { display: 'block', left: ed[0][0] + 'px', top: ed[0][1] + 'px' });
      E.ed.innerHTML = ed[1].replace(/&/g, '&amp;').replace(/</g, '&lt;') + '<b></b>';
    });
    /* 상태줄: 계산 중 / AUTO */
    const run = !cleared && ((t >= tm.items[0] && t < tm.calc[1] + .2) || (t >= tm.done1 && t < tm.done1 + .3) || (t >= tm.done2 && t < tm.done2 + .3));
    set('au', run ? 1 : 0, x => { E.au.classList.toggle('run', !!x); E.aus.textContent = x ? L('Calculating…', '계산 중…') : 'AUTO' });
    let hs = HINT();
    if (t >= tm.fill && t < tm.items[1] + .3) hs = L('Sample sheet: anchor bolt check (21 regions)', '샘플 계산서: Anchor Bolt 검토 (영역 21개)');
    else if (t >= tm.calc[0] && t < tm.pdf) hs = L(`Calculated top to bottom · IR = ${n3(IR)} → ${OK}`, `위에서 아래로 계산 완료 · IR = ${n3(IR)} → ${OK}`);
    else if (t >= tm.pdf && t < tm.prevOut[1]) hs = L('PDF Output · A4 portrait · 1 page', 'PDF 출력 · A4 세로 · 1페이지');
    else if (t >= tm.nw && t < tm.nw + 1.4) hs = L('New document', '새 문서');
    set('hint', hs, s => E.hint.textContent = s);
    /* PDF: 출력 중 → A4 미리보기 → 저장 알림 → 닫기 */
    const bz = t >= tm.busy[0] && t < tm.busy[1];
    E.busy.style.opacity = bz ? Math.min(1, (t - tm.busy[0]) * 8, (tm.busy[1] - t) * 8) : 0; E.busyb.style.width = span(t, ...tm.busy) * 100 + '%';
    const pin = ease(span(t, ...tm.prev)), pout = ease(span(t, ...tm.prevOut)), po = pin * (1 - pout);
    E.pv.style.opacity = po; E.pv.style.visibility = po > 0 ? 'visible' : 'hidden'; E.pv.style.transform = `translate(${(1 - pin) * 50}px,${pout * 30}px)`;
    E.toast.style.opacity = t >= tm.toast[0] && t < tm.toast[1] ? Math.min(1, (t - tm.toast[0]) * 6, (tm.toast[1] - t) * 4) : 0;
  }
  return { follow: true, rate: .7, W, H, T, poster: 11.8, html, mount, render, cursor, clicks, keys };
});
