/* Nodal Load 추출(APDL 반력값 추출) 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, tkinter + Excel) 화면을 단순하게 다시 그린 것입니다.
   예제 = 사이트 계산과정 페이지와 같은 합성 모델(412 kg 강재 캐비닛)의 SSE 반력 출력 3개(PRRSOL, Node 1·22·43·64).
   Excel 표의 숫자는 아래 텍스트 목록을 프로그램과 같은 방식(공백으로 나눈 뒤 숫자 토큰만, 붙은 숫자는 부호에서 분리)으로 브라우저에서 직접 읽은 값입니다. 회사 데이터 없음 */
PDEMO.register('nodal', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1100, H = 670, Y = 30;

  /* PRRSOL 출력 텍스트(합성 예제). 머리 부분은 세 파일이 같음 */
  const HEAD = ['PRINT REACTION SOLUTIONS PER NODE', '*****  POST1 TOTAL REACTION SOLUTION LISTING  *****', '', ' LOAD STEP=     3  SUBSTEP=     1', '  FREQ=    0.0000      LOAD CASE=   0', '',
    ' THE FOLLOWING X,Y,Z SOLUTIONS ARE IN THE GLOBAL COORDINATE SYSTEM', '', '   NODE       FX           FY           FZ           MX           MY           MZ'];
  const BODY = {
    X: ['       1       1160.2       1964.4       502.18       22734. 0.66604E+006       91082.', '      22       1158.1       2216.2       819.52       38405. 0.66392E+006       95580.',
      '      43       583.23       26.877       11212.       38885.       72548.       77829.', '      64       5429.1       32.751       10732.       34358.       86369.       71634.',
      'VALUE   7156.4         350.       92.206       27433. 0.11734E+007 0.33612E+006'],
    Y: ['       1       40.041       2105.7       4376.6       34899.       22115.       4722.3', '      22       40.369       1884.1       4068.6       33569.       22174.       4818.4',
      '      43       37.968       212.11       4026.1       23552.       12960.       4503.9', '      64       297.84       243.34       4501.8       24027.       15321.        7031.',
      'VALUE     350.        3542.       244.96 0.11484E+006       40925.       20531.'],
    Z: ['       1       5.7848       113.96       626.08       3032.3        2887.       480.72', '      22       5.9459       76.553       587.06       2024.2       2887.9       578.85',
      '      43       5.6448       6.6322       216.33       1626.3       1418.9       423.19', '      64       56.622       11.154       343.38       2710.3        3505.       1245.9',
      'VALUE   64.912       175.72       1491.8       8396.2       7307.8        1958.']
  };
  const DIRS = ['X', 'Y', 'Z'], FN = d => `SSE_${d}_reaction.txt`;
  const lines = d => [...HEAD, ...BODY[d].slice(0, 4), '', 'TOTAL VALUES', BODY[d][4]];
  /* 숫자 토큰: 공백으로 나눈 토큰 중 숫자로만 된 것. 0.14659E-005-1.8531 처럼 붙은 값은 부호에서 나눔 */
  const NUM = /[-+]?(?:\d+\.\d*|\.\d+|\d+)(?:[EeDd][-+]?\d+)?/g, ISNUM = /^(?:[-+]?(?:\d+\.\d*|\.\d+|\d+)(?:[EeDd][-+]?\d+)?)+$/;
  const nums = s => s.split(/\s+/).filter(k => ISNUM.test(k)).flatMap(k => k.match(NUM).map(v => parseFloat(v.replace(/[Dd]/, 'E'))));
  /* 파일별 결과: Node 행(첫 값이 양의 정수 + 숫자 7개) + 마지막 VALUE 행(TOTAL) */
  const RES = {}; for (const d of DIRS) {
    const ls = lines(d), node = [], tot = []; for (const s of ls) { const v = nums(s); if (v.length === 7 && Number.isInteger(v[0]) && v[0] > 0 && /^\s*\d/.test(s)) node.push(v); if (/^\s*VALUE/.test(s) && v.length === 6) tot.length = 0, tot.push(...v) }
    RES[d] = { node, tot };
  }
  const EF = v => v.toExponential(5).toUpperCase().replace(/E([+-])(\d)$/, 'E$10$2');   // 1.16020E+03
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* 시간표(초) */
  const T = 19;
  const tm = { radio: .9, sel: 1.8, dlg: [2.0, 2.25], r1: 2.9, r3: 3.6, open: 4.3, dlgOut: [4.4, 4.65], list: [4.7, 5.0], ext: 5.8, rd: [5.95, 9.3],
    skip: 6.1, tot: 6.3, node: [7.05, 7.35, 7.65, 7.95], fy: 8.4, fz: 8.8, xl: [9.3, 9.65], rows: [9.75, 9.95, 10.15, 10.35, 10.55, 10.75, 10.95], toast: [11.1, 12.2],
    tabY: 12.4, tabZ: 13.8, xclose: 15.2, xout: [15.3, 15.75], close: 16.6, appOut: [16.75, 17.2], appIn: [17.6, 18.1] };

  /* 배치: 왼쪽 = 프로그램 창(tkinter), 오른쪽 = 바탕화면 위에 파일 선택 창·Excel 창 */
  const AW = 470, BG = '#dcdad5';
  const R1 = [38, Y + 132], R2 = [38, Y + 164];
  const BSEL = { x: 30, y: Y + 238, w: 410, h: 40 }, BEXT = { x: 16, y: Y + 570, w: 300, h: 46 }, BCLS = { x: 328, y: Y + 570, w: 126, h: 46 };
  const c = b => [b.x + b.w / 2, b.y + b.h / 2];
  const DLG = { x: 250, y: 110, w: 600, h: 400 }, FL = ['OBE_X_reaction.txt', 'OBE_Y_reaction.txt', 'OBE_Z_reaction.txt', ...DIRS.map(FN)];
  const rowY = i => DLG.y + 108 + i * 24 + 12, BOPEN = { x: DLG.x + DLG.w - 220, y: DLG.y + 352, w: 96, h: 30 };
  const XL = { x: 482, y: 40, w: 606, h: 600 }, CW = 82, RH = 26, XR0 = 102;    // Excel: 칸 폭·행 높이, 1행 시작(창 안)
  const tabC = i => [XL.x + 8 + 58 + i * 120, XL.y + 584], XCL = [XL.x + XL.w - 18, XL.y + 15];
  const RD = { x: 482, y: 46, w: 604, h: 512 };

  const cursor = [[0, 300, 430], [.4, 300, 430], [.85, R2[0] + 34, R2[1]], [1.2, R2[0] + 34, R2[1]], [1.75, ...c(BSEL)], [2.3, ...c(BSEL)],
    [2.85, 470, rowY(3)], [3.05, 470, rowY(3)], [3.55, 470, rowY(5)], [3.75, 470, rowY(5)], [4.25, ...c(BOPEN)], [4.9, ...c(BOPEN)], [5.75, ...c(BEXT)], [9.2, ...c(BEXT)],
    [9.9, 760, 420], [11.9, 760, 420], [12.35, ...tabC(1)], [12.9, ...tabC(1)], [13.75, ...tabC(2)], [14.6, ...tabC(2)], [15.15, ...XCL], [15.8, ...XCL], [16.55, ...c(BCLS)], [17.4, ...c(BCLS)], [18.9, 300, 430]];
  const clicks = [[tm.radio, '#nodal-r2'], [tm.sel, '#nodal-bsel'], [tm.r1], [tm.r3], [tm.open, '#nodal-bopen'], [tm.ext, '#nodal-bext'], [tm.tabY, '#nodal-tab1'], [tm.tabZ, '#nodal-tab2'], [tm.xclose, '#nodal-xcl'], [tm.close, '#nodal-bcls']];
  const keys = [[3.3, 4.0, 'Shift + Click']];

  const CSS = `<style>
  .pdg .nodal-desk{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(160deg,#e4e9ee,#d8dee5)}
  .pdg .nodal-app{position:absolute;left:0;top:0;width:${AW}px;height:${H}px;background:${BG};border-right:1px solid #9c9a94;box-shadow:6px 0 18px -10px #0004}
  .pdg .nodal-app .tb{right:auto;width:${AW}px}
  .pdg .nodal-h1{position:absolute;left:0;width:${AW}px;text-align:center;font-weight:700;font-size:21px;color:#111}
  .pdg .nodal-sub{position:absolute;left:0;width:${AW}px;text-align:center;font-size:11.5px;color:#222}
  .pdg .nodal-lab{position:absolute;font-size:12.5px;color:#222}
  .pdg .nodal-grp{position:absolute;border:1px solid #b5b3ac;box-shadow:inset 1px 1px 0 #fff;border-radius:2px}
  .pdg .nodal-rad{position:absolute;display:flex;align-items:center;gap:7px;font-size:13px;color:#111}
  .pdg .nodal-rad i{width:12px;height:12px;border-radius:50%;border:1px solid #777;background:#fff;display:grid;place-items:center}
  .pdg .nodal-rad.on i::after{content:"";width:6px;height:6px;border-radius:50%;background:#111}
  .pdg .nodal-app .qb{background:${BG};border-color:#9e9c96;border-radius:2px;box-shadow:inset 1px 1px 0 #f4f3f0}
  .pdg .nodal-app .qb.press{background:#cde3f7;border-color:#3b84c4}
  .pdg .nodal-lb{position:absolute;background:#fff;border:1px solid #8d8b86;font-size:12.5px;padding:4px 4px;line-height:20px}
  .pdg .nodal-lb .vs{position:absolute;right:0;top:0;bottom:0;width:14px;background:#efefef;border-left:1px solid #d0d0d0}
  .pdg .nodal-hs{position:absolute;height:14px;background:#efefef;border:1px solid #b5b3ac}
  .pdg .nodal-dlg{position:absolute;background:#fff;border:1px solid #8c96a0;border-radius:8px;box-shadow:0 20px 44px -14px #0007;overflow:hidden;z-index:6}
  .pdg .nodal-dlg .dt{height:30px;display:flex;align-items:center;padding:0 12px;font-size:12.5px;border-bottom:1px solid #e4e4e4}
  .pdg .nodal-dlg .dt span{margin-left:auto;color:#555}
  .pdg .nodal-addr{position:absolute;height:26px;border:1px solid #cfd4d9;border-radius:4px;display:flex;align-items:center;padding:0 8px;font-size:12px;color:#333;gap:6px}
  .pdg .nodal-nav{position:absolute;font-size:12px;color:#333;line-height:24px}
  .pdg .nodal-nav div{padding-left:10px;border-radius:3px}
  .pdg .nodal-nav .on{background:#e5eef7}
  .pdg .nodal-fr{position:absolute;height:24px;display:flex;align-items:center;font-size:12px;color:#111}
  .pdg .nodal-fr span{display:block;white-space:nowrap;overflow:hidden;padding-left:8px}
  .pdg .nodal-fr.hd{color:#555;border-bottom:1px solid #e2e2e2}
  .pdg .nodal-fr.on{background:#cce4f7}
  .pdg .nodal-fr .fi{display:inline-block;width:11px;height:13px;border:1px solid #8a8a8a;border-radius:1px;margin-right:7px;vertical-align:-2px;background:#fff}
  .pdg .nodal-in{position:absolute;height:26px;border:1px solid #b9bec4;border-radius:3px;font-size:11.5px;padding:4px 7px;white-space:nowrap;overflow:hidden;color:#111}
  .pdg .nodal-db{position:absolute;height:30px;border:1px solid #adadad;border-radius:4px;background:#fdfdfd;display:grid;place-items:center;font-size:12.5px}
  .pdg .nodal-db.pri{background:#0067c0;border-color:#0067c0;color:#fff}
  .pdg .nodal-db.press{filter:brightness(.85)}
  .pdg .nodal-rd{position:absolute;background:#fbfbf9;border:1px solid #b9bdb5;border-radius:10px;box-shadow:0 18px 40px -14px #0006;z-index:5;overflow:hidden}
  .pdg .nodal-rd .rh{height:34px;display:flex;align-items:center;gap:10px;padding:0 12px;background:#2e3a31;color:#f5f7f1;font-size:12.5px}
  .pdg .nodal-rd .rh em{font-style:normal;background:#5e7a64;border-radius:9px;padding:1px 8px;font-size:11.5px}
  .pdg .nodal-rd .rh u{margin-left:auto;text-decoration:none;font:600 11.5px Consolas,"DejaVu Sans Mono",monospace;color:#cfe0c8}
  .pdg .nodal-txt{position:absolute;left:8px;right:8px;top:42px;font:11px/17px "DejaVu Sans Mono",Consolas,"Courier New",monospace;color:#222}
  .pdg .nodal-txt div{white-space:pre;height:17px;padding-left:4px;border-radius:3px}
  .pdg .nodal-txt .sk{color:#9a9a9a}
  .pdg .nodal-txt .hl{background:#fff1bf}
  .pdg .nodal-txt .hl b{font-weight:400;outline:1.5px solid #d9822b;outline-offset:0;border-radius:2px;background:#ffe39a}
  .pdg .nodal-txt b{font-weight:400}
  .pdg .nodal-sum{position:absolute;left:12px;right:12px;top:330px;border-collapse:collapse;font-size:12px}
  .pdg .nodal-sum td,.pdg .nodal-sum th{border:1px solid #c9ccc4;padding:3px 8px;height:24px;background:#fff}
  .pdg .nodal-sum th{background:#e4ece0;font-weight:600}
  .pdg .nodal-sum td:nth-child(2),.pdg .nodal-sum td:nth-child(3){text-align:center}
  .pdg .nodal-sum tr.no td{opacity:.18}
  .pdg .nodal-pg{position:absolute;left:12px;right:12px;bottom:14px;font-size:12px;color:#333}
  .pdg .nodal-pg .bar{height:6px;border-radius:3px;background:#e3e3e3;margin-top:6px;overflow:hidden}
  .pdg .nodal-pg .bar i{display:block;height:100%;width:0;background:#3b84c4}
  .pdg .nodal-xl .xt b{margin-left:auto;font-weight:400;display:flex;gap:16px}
  .pdg .nodal-xl .xt b span{padding:0 4px;border-radius:3px}
  .pdg .nodal-xl .xt b span.press{background:#c42b1c}
  .pdg .nodal-rib{position:absolute;left:0;right:0;top:30px;height:26px;background:#f3f3f3;border-bottom:1px solid #dadada;display:flex;gap:14px;align-items:center;padding:0 10px;font-size:12px;color:#333}
  .pdg .nodal-rib span:nth-child(2){color:#1e6b41;border-bottom:2px solid #1e6b41}
  .pdg .nodal-fx{position:absolute;left:0;right:0;top:56px;height:24px;border-bottom:1px solid #dadada;display:flex;align-items:center;font-size:12px;color:#333}
  .pdg .nodal-fx span{padding:0 8px;border-right:1px solid #dadada;height:100%;display:flex;align-items:center}
  .pdg .nodal-c{position:absolute;height:${RH}px;border-right:1px solid #e2e2e2;border-bottom:1px solid #e2e2e2;padding:0 5px;display:flex;align-items:center;justify-content:flex-end;font-size:12.5px;white-space:nowrap;color:#111}
  .pdg .nodal-c.l{justify-content:flex-start}
  .pdg .nodal-c.lb{background:#efefef;font-weight:700;justify-content:flex-start}
  .pdg .nodal-c.bh{background:#0070c0;color:#fff;font-weight:700;justify-content:center;border-color:#fff;position:absolute}
  .pdg .nodal-c.bh::after{content:"";position:absolute;right:6px;top:9px;border:6px solid transparent;border-top:8px solid #fff;border-bottom:0}
  .pdg .nodal-c.bd{border-color:#555;border-width:0 1px 1px 0}
  .pdg .nodal-c.tt{background:#ffff99;font-weight:700;border-color:#555;border-width:0 1px 1px 0}
  .pdg .nodal-c.f{animation:none;background-image:linear-gradient(#2f7a4f30,#2f7a4f30)}
  .pdg .nodal-rn{position:absolute;left:0;width:26px;height:${RH}px;background:#f1f1f1;color:#666;font-size:11px;display:grid;place-items:center;border-bottom:1px solid #e2e2e2;border-right:1px solid #d6d6d6}
  .pdg .nodal-tabs{position:absolute;left:0;right:0;top:${XL.h - 30}px;height:30px;background:#f3f3f3;border-top:1px solid #d6d6d6}
  .pdg .nodal-tab{position:absolute;top:2px;height:24px;width:116px;display:grid;place-items:center;font-size:12px;color:#666;border:1px solid #cfcfcf;background:#e9e9e9}
  .pdg .nodal-tab.on{background:#fff;color:#1e6b41;font-weight:700;border-color:#bcbcbc;border-bottom:2px solid #1e6b41}
  .pdg .nodal-tab.press{background:#d7ecdf}
  </style>`;

  function html() {
    const lab = (x, y, s) => `<div class="nodal-lab" style="left:${x}px;top:${y}px">${s}</div>`;
    const qb = (id, b, s) => `<div class="qb" id="${id}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px">${s}</div>`;
    /* 파일 선택 창(Windows 열기 창 비슷하게) */
    const D = DLG, fx = D.x + 140;
    const dlg = `<div class="nodal-dlg" id="nodal-dlg" style="left:${D.x}px;top:${D.y}px;width:${D.w}px;height:${D.h}px">
      <div class="dt">${L('Open', '열기')}<span>✕</span></div>
      <div class="nodal-addr" style="left:12px;top:40px;width:400px">‹ › ↑ <span style="color:#888">▸</span> analysis <span style="color:#888">▸</span> results</div>
      <div class="nodal-addr" style="left:424px;top:40px;width:164px;color:#888">⌕ ${L('Search results', 'results 검색')}</div>
      <div class="nodal-nav" style="left:8px;top:80px;width:122px">${[L('Desktop', '바탕 화면'), L('Documents', '문서'), L('Downloads', '다운로드'), 'analysis', '<span style="padding-left:12px">results</span>'].map((s, i) => `<div class="${i === 4 ? 'on' : ''}">${s}</div>`).join('')}</div>
      <div class="ab" style="left:136px;top:76px;bottom:96px;width:1px;background:#e2e2e2"></div>
      <div class="nodal-fr hd" style="left:${fx - D.x}px;top:80px;width:${D.w - 152}px"><span style="width:210px">${L('Name', '이름')}</span><span style="width:130px">${L('Type', '유형')}</span><span style="width:80px">${L('Size', '크기')}</span></div>
      ${FL.map((f, i) => `<div class="nodal-fr" data-f="${i}" style="left:${fx - D.x}px;top:${rowY(i) - 12 - D.y}px;width:${D.w - 152}px"><span style="width:210px"><i class="fi"></i>${f}</span><span style="width:130px">${L('Text Document', '텍스트 문서')}</span><span style="width:80px">1 KB</span></div>`).join('')}
      <div class="ab" style="left:12px;top:${D.h - 92}px;font-size:12px">${L('File name:', '파일 이름(N):')}</div>
      <div class="nodal-in" id="nodal-fn" style="left:110px;top:${D.h - 98}px;width:300px"></div>
      <div class="nodal-in" style="left:420px;top:${D.h - 98}px;width:168px;color:#333">APDL (*.txt;*.out;*.lis) ⌄</div>
      <div class="nodal-db pri" id="nodal-bopen" style="left:${BOPEN.x - D.x}px;top:${BOPEN.y - D.y}px;width:${BOPEN.w}px">${L('Open', '열기(O)')}</div>
      <div class="nodal-db" style="left:${BOPEN.x - D.x + 106}px;top:${BOPEN.y - D.y}px;width:${BOPEN.w}px">${L('Cancel', '취소')}</div></div>`;
    /* 읽는 중 패널: PRRSOL 텍스트 + 줄 판정 표 + 진행 막대 */
    const rd = `<div class="nodal-rd" id="nodal-rd" style="left:${RD.x}px;top:${RD.y}px;width:${RD.w}px;height:${RD.h}px">
      <div class="rh"><span>Extract</span><span id="nodal-rdf"></span><em id="nodal-enc">encoding: utf-8 ✓</em><u id="nodal-rdn"></u></div>
      <div class="nodal-txt" id="nodal-txt"></div>
      <table class="nodal-sum"><tr><th style="width:52%">${L('Line', '줄')}</th><th>${L('Numbers', '숫자 개수')}</th><th>${L('Use', '용도')}</th></tr>
      <tr data-s="0"><td>${L('Header (NODE FX …)', '머리글 (NODE FX …)')}</td><td>0</td><td>skip</td></tr>
      <tr data-s="1"><td>LOAD STEP / FREQ</td><td>2</td><td>skip</td></tr>
      <tr data-s="2"><td id="nodal-sn">${L('Node rows', 'Node 행')}</td><td>7</td><td>node row</td></tr>
      <tr data-s="3"><td>${L('Last VALUE row (TOTAL VALUES)', '마지막 VALUE 행 (TOTAL VALUES)')}</td><td>6</td><td>total</td></tr></table>
      <div class="nodal-pg"><span id="nodal-pgt"></span><div class="bar"><i id="nodal-pgb"></i></div></div></div>`;
    /* Excel 결과 창 */
    const cx = k => 26 + k * CW, ry = r => XR0 + (r - 1) * RH;
    let cells = '';
    for (let r = 1; r <= 18; r++) cells += `<div class="nodal-rn" style="top:${ry(r)}px">${r}</div>`;
    cells += `<div class="nodal-c" data-x="1" style="left:26px;top:${ry(1)}px;width:${CW * 7}px;justify-content:center;font-weight:700;font-size:15px;border-bottom:1px solid #e2e2e2">APDL Reaction Force Extraction Results</div>`;
    ['Source File', 'Extraction', 'Result Rows'].forEach((s, i) => { cells += `<div class="nodal-c lb" data-x="1" style="left:26px;top:${ry(i + 2)}px;width:${CW}px">${s}</div><div class="nodal-c l" data-x="1" id="nodal-m${i}" style="left:${cx(1)}px;top:${ry(i + 2)}px;width:${CW * 6}px;border-right:0"></div>` });
    ['Node', 'FX', 'FY', 'FZ', 'MX', 'MY', 'MZ'].forEach((s, k) => { cells += `<div class="nodal-c bh" data-x="2" style="left:${cx(k)}px;top:${ry(6)}px;width:${CW}px;padding-right:14px">${s}</div>` });
    for (let i = 0; i < 5; i++) for (let k = 0; k < 7; k++) cells += `<div class="nodal-c ${i === 4 ? 'tt' : 'bd'}${i === 4 && !k ? ' l' : ''}" data-x="${3 + i}" data-v="${i},${k}" style="left:${cx(k)}px;top:${ry(7 + i)}px;width:${CW}px${!k ? ';border-left:1px solid #555' : ''}"></div>`;
    for (let r = 1; r <= 18; r++) for (let k = 0; k < 7; k++) if (r === 5 || r >= 12) cells += `<div class="nodal-c" style="left:${cx(k)}px;top:${ry(r)}px;width:${CW}px"></div>`;
    const xl = `<div class="xl nodal-xl" id="nodal-xl" style="left:${XL.x}px;top:${XL.y}px;width:${XL.w}px;height:${XL.h}px;z-index:7"><div class="xt"><i></i>${L('Book1 - Excel', '통합 문서1 - Excel')}<b><span>—</span><span>☐</span><span id="nodal-xcl">✕</span></b></div>
      <div class="nodal-rib">${(P.lang() === 'ko' ? ['파일', '홈', '삽입', '페이지 레이아웃', '수식', '데이터', '검토', '보기'] : ['File', 'Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'Review', 'View']).map(s => `<span>${s}</span>`).join('')}</div>
      <div class="nodal-fx"><span style="width:62px">A1</span><span style="color:#777;font-style:italic">fx</span><span style="border:0">APDL Reaction Force Extraction Results</span></div>
      <div class="xc xh" style="top:80px;left:0"><span style="width:26px"></span>${'ABCDEFG'.split('').map(s => `<span style="width:${CW}px">${s}</span>`).join('')}</div>
      ${cells}
      <div class="nodal-tabs">${DIRS.map((d, i) => `<div class="nodal-tab" id="nodal-tab${i}" style="left:${8 + i * 120}px">SSE_${d}_reaction</div>`).join('')}</div>
      <div class="toast" id="nodal-toast" style="left:380px;top:${XL.h - 70}px">✓ ${L('3 files → 3 sheets', '파일 3개 → 시트 3장')}</div></div>`;
    return CSS + `<div class="nodal-desk"></div>
    <div class="nodal-app" id="nodal-app"><div class="tb"><span class="ic"></span>Extract Nodal Load<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
      <div class="nodal-h1" style="top:${Y + 20}px">${L('APDL Reaction Force Extraction', 'APDL 반력값 추출')}</div>
      <div class="nodal-sub" style="top:${Y + 60}px">${L('Select the extraction range, then select the TXT files.', '추출할 데이터 범위를 선택하고 TXT 파일을 선택해 주세요.')}</div>
      ${lab(18, Y + 92, L('Extraction range', '추출 범위'))}
      <div class="nodal-grp" style="left:16px;top:${Y + 112}px;width:438px;height:80px"></div>
      <div class="nodal-rad" id="nodal-r1" style="left:${R1[0] - 6}px;top:${R1[1] - 9}px"><i></i>${L('Total only', 'Total 값만 추출')}</div>
      <div class="nodal-rad" id="nodal-r2" style="left:${R2[0] - 6}px;top:${R2[1] - 9}px"><i></i>${L('All values', '전체 값 추출')}</div>
      ${lab(18, Y + 206, L('TXT files', 'TXT 파일'))}
      <div class="nodal-grp" style="left:16px;top:${Y + 226}px;width:438px;height:330px"></div>
      ${qb('nodal-bsel', BSEL, L('Select Files (multiple)', '파일 선택하기 (파일 다중 선택)'))}
      <div class="ab" id="nodal-cnt" style="left:30px;top:${Y + 290}px;font-weight:700;font-size:12.5px"></div>
      <div class="nodal-lb" id="nodal-lb" style="left:30px;top:${Y + 314}px;width:410px;height:200px"><div id="nodal-lbi"></div><div class="vs"></div></div>
      <div class="nodal-hs" style="left:30px;top:${Y + 514}px;width:410px"></div>
      ${qb('nodal-bext', BEXT, L('Extract', '추출하기'))}${qb('nodal-bcls', BCLS, L('Close', '종료'))}</div>
    ${dlg}${rd}${xl}`;
  }

  let E = {}, st = {};
  function mount(gui) {
    const q = s => gui.querySelector(s);
    E = { app: q('#nodal-app'), r1: q('#nodal-r1'), r2: q('#nodal-r2'), cnt: q('#nodal-cnt'), lbi: q('#nodal-lbi'), dlg: q('#nodal-dlg'), fr: [...gui.querySelectorAll('.nodal-fr[data-f]')], fn: q('#nodal-fn'),
      rd: q('#nodal-rd'), rdf: q('#nodal-rdf'), rdn: q('#nodal-rdn'), txt: q('#nodal-txt'), sum: [...gui.querySelectorAll('.nodal-sum tr[data-s]')], sn: q('#nodal-sn'), pgt: q('#nodal-pgt'), pgb: q('#nodal-pgb'),
      xl: q('#nodal-xl'), xs: [...gui.querySelectorAll('#nodal-xl [data-x]')], v: [...gui.querySelectorAll('#nodal-xl [data-v]')], m: [0, 1, 2].map(i => q('#nodal-m' + i)), tabs: DIRS.map((d, i) => q('#nodal-tab' + i)), toast: q('#nodal-toast') };
    st = {};
  }
  const once = (k, v, f) => { if (st[k] !== v) { st[k] = v; f(v) } };
  const fade = (e, a, dx, dy) => { e.style.opacity = a; e.style.visibility = a > 0 ? 'visible' : 'hidden'; e.style.transform = `translate(${dx || 0}px,${dy || 0}px)` };

  function render(t) {
    /* 프로그램 창: Close 로 종료 → 다시 실행된 처음 상태 */
    const out = ease(span(t, ...tm.appOut)), inn = ease(span(t, ...tm.appIn)), fresh = t >= tm.appOut[1];
    E.app.style.opacity = t < tm.appIn[0] ? 1 - out : inn; E.app.style.transform = `scale(${t < tm.appIn[0] ? 1 - out * .03 : .97 + inn * .03})`; E.app.style.transformOrigin = '50% 50%';
    const all = !fresh && t >= tm.radio + .05;
    E.r1.classList.toggle('on', !all); E.r2.classList.toggle('on', all);
    const nf = !fresh && t >= tm.list[0] ? Math.min(3, Math.floor(span(t, ...tm.list) * 3) + 1) : 0;
    once('nf', nf, n => { E.cnt.textContent = L(`Selected files: ${n}`, `선택된 파일: ${n}개`); E.lbi.innerHTML = DIRS.slice(0, n).map(d => `<div>${FN(d)}</div>`).join('') });
    /* 파일 선택 창 */
    const di = ease(span(t, ...tm.dlg)), dout = ease(span(t, ...tm.dlgOut));
    fade(E.dlg, di * (1 - dout), 0, (1 - di) * 14 + dout * 10);
    const sel = t >= tm.r3 ? [3, 4, 5] : t >= tm.r1 ? [3] : [];
    once('sel', sel.join(), () => { E.fr.forEach((e, i) => e.classList.toggle('on', sel.includes(i))); E.fn.textContent = sel.length > 1 ? sel.map(i => `"${FL[i]}"`).join(' ') : sel.length ? FL[sel[0]] : '' });
    /* 읽는 중 패널 */
    const ri = span(t, tm.rd[0], tm.rd[0] + .2), ro = span(t, tm.rd[1] - .2, tm.rd[1]);
    fade(E.rd, ri * (1 - ro), 0, (1 - ri) * 10);
    const fi = t >= tm.fz ? 2 : t >= tm.fy ? 1 : 0, d = DIRS[fi];
    once('file', d, () => { E.rdf.textContent = FN(d); E.rdn.textContent = `${fi + 1} / 3`;
      E.txt.innerHTML = lines(d).map(s => `<div>${esc(s).replace(/\S+/g, k => ISNUM.test(k) ? `<b>${k}</b>` : k) || ' '}</div>`).join('') });
    const nn = fi ? 4 : tm.node.filter(a => t >= a).length, tot = fi > 0 || t >= tm.tot, skip = fi > 0 || t >= tm.skip;
    once('hl', [d, nn, tot, skip].join(), () => { const ds = [...E.txt.children];
      ds.forEach((e, i) => { e.classList.toggle('hl', (i >= 9 && i < 9 + nn) || ((i === 15 || i === 14) && tot)); e.classList.toggle('sk', skip && [0, 1, 3, 4, 6, 8].includes(i)) });
      E.sum.forEach((e, i) => e.classList.toggle('no', i < 2 ? !skip : i === 2 ? !nn : !tot));
      E.sn.textContent = L('Node rows', 'Node 행') + (nn ? ' ' + RES.X.node.slice(0, nn).map(v => v[0]).join(', ') : '') });
    const pg = span(t, tm.rd[0] + .1, tm.rd[1] - .25);
    E.pgb.style.width = pg * 100 + '%';
    once('pgt', fi, () => { E.pgt.textContent = L(`Reading file ${fi + 1} of 3 · ${FN(d)}`, `파일 ${fi + 1} / 3 읽는 중 · ${FN(d)}`) });
    /* Excel 결과 창 */
    const xi = ease(span(t, ...tm.xl)), xo = ease(span(t, ...tm.xout));
    fade(E.xl, xi * (1 - xo), (1 - xi) * 60, xo * 30);
    const nr = tm.rows.filter(a => t >= a).length;            // 0..7: 1=제목·정보, 2=머리글, 3~6=Node, 7=TOTAL
    const sh = t >= tm.tabZ ? 2 : t >= tm.tabY ? 1 : 0;
    once('xs', nr, n => E.xs.forEach(e => { const x = +e.dataset.x; e.style.visibility = x <= n ? 'visible' : 'hidden' }));
    once('sh', sh, i => { const R = RES[DIRS[i]], rowsV = [...R.node, ['TOTAL', ...R.tot]];
      E.tabs.forEach((e, k) => e.classList.toggle('on', k === i));
      E.m[0].textContent = FN(DIRS[i]); E.m[1].textContent = L('All values', '전체 값 추출'); E.m[2].textContent = String(rowsV.length);
      E.v.forEach(e => { const [r, k] = e.dataset.v.split(',').map(Number), v = rowsV[r][k]; e.textContent = typeof v === 'string' ? v : k ? EF(v) : String(v) }) });
    const flash = sh && t - (sh === 1 ? tm.tabY : tm.tabZ) < .35;
    once('fl', flash, f => E.v.forEach(e => e.classList.toggle('f', f)));
    E.toast.style.opacity = t >= tm.toast[0] && t < tm.toast[1] ? Math.min(1, (t - tm.toast[0]) * 6, (tm.toast[1] - t) * 4) : 0;
  }
  return { follow: true, rate: .7, W, H, T, poster: 11.6, html, mount, render, cursor, clicks, keys };
});
