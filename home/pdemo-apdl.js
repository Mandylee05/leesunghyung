/* APDL 내진해석 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, PyQt) 화면을 단순하게 다시 그린 것입니다.
   예제 = 가상 강재 캐비닛(800×600×2000 mm, Node 217개, Element 240개, 선반 700·1400 mm, 하부 Brace, 질량점 8개)
   고유진동수는 사이트 페이지와 같은 값(17.77, 22.49, 26.38, 52.60, 69.10, 106.60 Hz), RRS 는 합성 H·V Spectrum(SSE 3 %, 0.5~50 Hz)
   Mode Shape 모양·Spectrum 가속도(로그 주파수 보간)는 브라우저에서 직접 계산해서 그립니다. 회사 데이터 없음 */
PDEMO.register('apdl', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1140, H = 640, T = 20;

  /* ── 가상 캐비닛 모델: 기둥 4, 선반(0·700·1400·2000 mm) 사각 틀, 하부 Brace 3 ── */
  const CR = [[0, 0], [800, 0], [800, 600], [0, 600]];
  const seg = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a.map((v, j) => v + (b[j] - v) * i / n));
  const M = [];
  CR.forEach(([x, y]) => M.push({ k: 'c', p: seg([x, y, 0], [x, y, 2000], 20) }));
  [0, 700, 1400, 2000].forEach(z => CR.forEach(([x, y], i) => { const [x2, y2] = CR[(i + 1) % 4]; M.push({ k: 's', p: seg([x, y, z], [x2, y2, z], x === x2 ? 6 : 8) }) }));
  [[[0, 0, 0], [0, 600, 700]], [[800, 0, 0], [800, 600, 700]], [[0, 600, 0], [800, 600, 700]]].forEach(([a, b]) => M.push({ k: 'b', p: seg(a, b, 8) }));
  const MASS = []; [700, 1400].forEach(z => CR.forEach(([x, y]) => MASS.push([x, y, z])));
  const FQ = [17.77, 22.49, 26.38, 52.60, 69.10, 106.60];
  /* Mode Shape(모양만 흉내): 1 = X 흔들림, 2 = Y 흔들림, 3 = 비틀림, 4 = 2차 굽힘 + 1400 선반 보 */
  const hz = z => z <= 700 ? .08 * z / 700 : .08 + .92 * Math.pow((z - 700) / 1300, 1.2);
  const SH = [
    (x, y, z) => [hz(z), 0, 0],
    (x, y, z) => [0, hz(z), 0],
    (x, y, z) => { const a = hz(z); return [-a * (y - 300) / 500, a * (x - 400) / 500, 0] },
    (x, y, z) => { const s = z <= 700 ? .06 * z / 700 : Math.sin(Math.PI * (z - 700) / 1300) - .45 * (z - 700) / 1300; return [s, Math.abs(z - 1400) < 1 ? .45 * Math.sin(Math.PI * x / 800) : 0, 0] }];
  const U = SH.map(f => { let mx = 0; const u = M.map(m => m.p.map(p => { const v = f(...p); mx = Math.max(mx, Math.hypot(...v)); return v })); return u.map(a => a.map(v => v.map(c => c / mx))) });
  const jet = v => { const c = x => Math.round(255 * Math.max(0, Math.min(1, 1.5 - Math.abs(x)))); return `rgb(${c(4 * v - 3)},${c(4 * v - 2)},${c(4 * v - 1)})` };
  const ca = Math.cos(.5), sa = Math.sin(.5), ce = Math.cos(.3), se = Math.sin(.3);
  const prj = (p, cx, cy, k) => { const x = p[0] - 400, y = p[1] - 300, z = p[2] - 1000; return [cx + k * (x * ca + y * sa), cy - k * (z * ce + (-x * sa + y * ca) * se)] };

  /* ── 합성 RRS (SSE 3 %): H·V, 0.5~50 Hz. 사이트 사용 방법 그림의 앞 6행과 같은 값 ── */
  const HZ = [0.5, 0.8, 1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 6.0, 8.0, 10, 12.5, 16, 20, 25, 33, 50];
  const RH = [0.16, 0.48, 0.48, 0.77, 1.29, 3.37, 3.37, 3.37, 1.65, 3.63, 4.90, 4.63, 3.27, 3.42, 1.83, 0.95, 0.85, 0.86];
  const RV = [0.09, 0.15, 0.21, 0.21, 0.29, 0.41, 0.55, 0.80, 1.02, 1.25, 1.58, 1.80, 1.95, 1.86, 1.42, 0.88, 0.62, 0.58];
  const Sa = (R, f) => { if (f >= HZ[HZ.length - 1]) return R[R.length - 1]; let i = 0; while (HZ[i + 1] < f) i++; const u = Math.log(f / HZ[i]) / Math.log(HZ[i + 1] / HZ[i]); return R[i] + u * (R[i + 1] - R[i]) };
  const SA1 = Sa(RH, FQ[0]);   // 1차 모드(17.77 Hz) 수평 Spectrum 가속도 ≈ 2.67 G (계산과정 페이지와 같은 값)
  const STRESS = [89.8, 29.6, 0.7];   // X, Y, Z 방향 최대 응력 [MPa]. 지배 위치에서 SRSS 조합 89.8 MPa (계산과정 페이지 값)

  /* ── 시간표(초) ── */
  const tm = { z: .95, load: 1.6, dlg: [1.7, 1.9], fsel: 2.3, open: 2.75, dlgOut: [2.8, 2.95], rd: [2.95, 3.45], model: [3.45, 4.3], ck: [4.45, 4.9],
    tab1: 5.4, code1: [5.45, 5.95], runM: 6.1, bzM: [6.25, 7.35], res: 7.4, glob: 8.05, mv: 7.5,
    tab2: 10.0, xin: [10.15, 10.5], selH: [10.8, 11.2], fillH: 12.15, selV: [12.65, 12.95], fillV: 13.75, xout: [14.1, 14.4],
    runS: 14.8, bzS: [14.95, 15.85], sets: 15.9, str: 16.45, chart: [15.9, 16.8], fold: 17.9, ex: [18.0, 18.2], exOut: [18.95, 19.15], fade: [19.2, 19.8], reset: 19.5 };
  const XL = { x: 560, y: 100 }, xc = (c, r) => [XL.x + [59, 126, 174, 217, 284][c], XL.y + 52 + (r - 1) * 21 + 10];
  const A2 = xc(0, 2), B19 = xc(1, 19), D2 = xc(3, 2), E19 = xc(4, 19);
  const cursor = [[0, 600, 420], [.45, 600, 420], [.85, 53, 160], [1.05, 53, 160], [1.5, 151, 226], [1.75, 151, 226], [2.2, 500, 223], [2.35, 500, 223], [2.7, 648, 407], [2.85, 648, 407],
    [3.3, 430, 330], [4.35, 53, 298], [4.55, 53, 298], [4.82, 53, 322], [5.0, 53, 322], [5.3, 140, 52], [5.5, 140, 52], [6.0, 79, 607], [6.3, 79, 607], [7.0, 640, 300], [8.4, 640, 300],
    [8.9, 950, 260], [9.5, 950, 260], [9.9, 269, 52], [10.2, 269, 52], [10.7, ...A2], [10.8, ...A2], [11.2, ...B19], [11.7, ...B19], [11.9, 368, 250], [12.45, 368, 250],
    [12.6, ...D2], [12.65, ...D2], [12.95, ...E19], [13.35, ...E19], [13.5, 368, 518], [14.0, 368, 518], [14.7, 79, 607], [15.0, 79, 607], [15.6, 600, 330], [17.5, 600, 330],
    [17.85, 208, 607], [18.1, 208, 607], [18.6, 560, 300], [19.0, 560, 300], [19.9, 600, 420], [20, 600, 420]];
  const clicks = [[tm.z], [tm.load, '#a-load'], [tm.fsel], [tm.open, '#a-open'], [4.45], [4.9], [tm.tab1], [tm.runM, '#a-runm'], [tm.tab2], [10.8], [11.95], [12.65], [13.55], [tm.runS, '#a-runs'], [tm.fold, '#a-fold2']];
  const keys = [[11.25, 11.7, 'Ctrl + C'], [12.0, 12.45, 'Ctrl + V'], [13.0, 13.35, 'Ctrl + C'], [13.6, 13.95, 'Ctrl + V']];

  /* ── 그리기 도우미 ── */
  const ab = (x, y, s, cls = 'apdl-l', id = '') => `<div class="${cls}"${id ? ` id="${id}"` : ''} style="left:${x}px;top:${y}px">${s}</div>`;
  const box = (x, y, w, h, cls = 'gbx', id = '', s = '') => `<div class="${cls}"${id ? ` id="${id}"` : ''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${s}</div>`;
  const rd = (x, y, s, id, on, ck) => `<div class="apdl-rd${ck ? ' ck' : ''}${on ? ' on' : ''}"${id ? ` id="${id}"` : ''} style="left:${x}px;top:${y}px"><i></i>${s}</div>`;
  const qb = (x, y, w, s, id) => `<div class="qb" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:34px">${s}</div>`;
  const cvs = (id, x, y, w, h) => `<canvas id="${id}" class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:1px solid #555" width="${w * 2}" height="${h * 2}"></canvas>`;
  const CODE1 = ['/nerr,1,999999', '', '<b>nMode=10</b>', '/solution', 'allsel', 'wpcsys,-1,0', 'lsclear,all', 'cmsel,s,bcs', '<b>d,all,all</b>', 'allsel', 'antype,modal', 'modopt,<b>lanb</b>,nMode', 'mxpand,nMode,0,0,yes', '/output,02_Output_Modal,txt', 'solv', '/output,term', 'save,02_Modal,db,,all', 'finish'];
  const CODE2 = () => ['/clear', 'resume,02_Modal,db', '', L('! X-dir. spectrum (H)', '! X방향 응답스펙트럼 해석 (H)'), '/solu', 'antype,spectr', 'spopt,sprs,all,1', 'FREQ', 'sv', 'sed,0,0,0', 'svtyp,2,<b>9810</b>', '<b>SRSS</b>', 'sed,<b>1,0,0</b>', ''];
  const FREQL = HZ.slice(0, 11).map(f => `freq,<b>${f.toFixed(3)}</b>`);

  function html() {
    const tabs = [L('Preset', '프리셋'), L('Modal', '모드 해석'), L('Response Spectrum', '응답스펙트럼 해석')], tx = [[10, 80], [90, 100], [190, 160]];
    const stl = [L('ANSYS path', 'ANSYS 설치위치'), L('Nodes', '노드 수'), L('Elements', '요소 수'), L('BCS', 'BCS 정의'), L('Units', '단위계'), L('Elem. types', '요소 종류'), L('Mass', '무게')];
    const setl = [L('X direction', 'X 방향 해석'), L('Y direction', 'Y 방향 해석'), L('Z direction', 'Z 방향 해석'), L('XYZ set', 'XYZ 해석 세트'), L('XYZ square', 'XYZ 제곱'), L('XYZ SRSS', 'XYZ 제곱근')];
    const fold = L('Open Folder', '폴더 열기');
    const tblH = (id, y) => `${box(280, y, 176, 28, 'apdl-gl', id + 'm')}<div class="tbl" style="left:280px;top:${y + 32}px;width:176px;height:222px"><div class="r hd" style="top:0"><span style="width:24px"></span><span style="width:70px">Hz</span><span style="width:68px">G</span></div><div id="${id}"></div><div class="sb"><i style="display:none"></i></div></div>`;
    const files = ['cabinet_model.dat', '02_Modal.inp', '02_Output_Modal.txt', '02_Modal.db', '03_Spectrum.inp', '03_Output_Spectrum.txt', '03_Spectrum.db'];
    return `<style>
.pdg .apdl-tab{position:absolute;top:38px;height:29px;border:1px solid #adadad;border-bottom:0;background:#e9e9e9;border-radius:3px 3px 0 0;font-size:14px;display:grid;place-items:center;color:#111;white-space:nowrap}
.pdg .apdl-tab.on{top:35px;height:32px;background:#fafafa;z-index:3}
.pdg .apdl-pn{position:absolute;left:8px;top:66px;width:1124px;height:566px;border:1px solid #a9a9a9;background:#fafafa}
.pdg .apdl-p{position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:4;display:none}
.pdg .apdl-l{position:absolute;font-size:14.5px;white-space:nowrap;color:#111}
.pdg .apdl-l.sm{font-size:12px}
.pdg .apdl-rd{position:absolute;font-size:14.5px;white-space:nowrap;display:flex;align-items:center;gap:7px;height:20px}
.pdg .apdl-rd i{width:13px;height:13px;border:1px solid #8a8a8a;border-radius:50%;background:#fff;flex:none;position:relative}
.pdg .apdl-rd.on i{background:radial-gradient(circle,#333 0 3.2px,#fff 3.8px)}
.pdg .apdl-rd.ck i{border-radius:2px}
.pdg .apdl-rd.ck.on i{background:#fff}
.pdg .apdl-rd.ck.on i::after{content:"✓";position:absolute;left:1px;top:-4px;font-size:12px;font-weight:700}
.pdg .apdl-gl{position:absolute;border:1px solid #8a8a8a;background:#fff;font-size:13px;padding:5px 7px;color:#111;line-height:1.2;white-space:pre;overflow:hidden}
.pdg .apdl-v{font:600 16px "Segoe UI","Malgun Gothic","Noto Sans KR",sans-serif;padding:8px;line-height:1.25;overflow:hidden}
.pdg .apdl-v.two{font-size:14px;padding:4px 7px}
.pdg .apdl-code{position:absolute;font:14.5px/21px "Segoe UI","Malgun Gothic","Noto Sans KR",sans-serif;white-space:pre;overflow:hidden;padding:4px 7px;color:#111}
.pdg .apdl-code b{font-weight:400;color:#1a3cff}
.pdg .apdl-sp{position:absolute;background:#fff;border:1px solid #9a9a9a;font-size:15px;padding:3px 8px}
.pdg .apdl-sp::after{content:"▴\\A▾";white-space:pre;position:absolute;right:4px;top:2px;font-size:9px;line-height:11px;color:#555}
.pdg .apdl-win{position:absolute;background:#fff;border:1px solid #9aa0a6;border-radius:6px;box-shadow:0 18px 40px -12px #0006;overflow:hidden;z-index:12;visibility:hidden}
.pdg .apdl-win .wt{height:30px;background:#f3f3f3;border-bottom:1px solid #ddd;display:flex;align-items:center;padding:0 10px;font-size:13px;gap:8px}
.pdg .apdl-f{display:flex;align-items:center;gap:9px;height:26px;padding:0 12px;font-size:13.5px}
.pdg .apdl-f.on{background:#cce4f7}
.pdg .apdl-f i{width:13px;height:16px;border:1px solid #8a8a8a;border-radius:2px;background:#fff;flex:none}
.pdg .apdl-f i.d{background:#f3d27a;border-color:#c9a64a}
.pdg .apdl-sh{position:absolute;left:0;right:0;bottom:0;height:26px;background:#f3f3f3;border-top:1px solid #d6d6d6;display:flex;font-size:12px}
.pdg .apdl-sh span{padding:5px 14px;border-right:1px solid #d6d6d6;color:#555}
.pdg .apdl-sh span.on{background:#fff;color:#2f7a4f;font-weight:600;border-bottom:2px solid #2f7a4f}
.pdg .apdl-fade{position:absolute;left:0;top:30px;right:0;bottom:0;background:#f0f0f0;opacity:0;z-index:18;pointer-events:none}
</style>
    <div class="tb"><span class="ic"></span>APDL Seismic Analysis<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
    ${tabs.map((s, i) => `<div class="apdl-tab" id="tab${i}" style="left:${tx[i][0]}px;width:${tx[i][1]}px">${s}</div>`).join('')}
    <div class="apdl-pn"></div>
    ${ab(905, 46, 'Ver. 1.0', 'apdl-l sm')}<div class="qb" style="left:985px;top:36px;width:52px;height:30px">${L('Info', '정보')}</div>
    <div class="apdl-p" id="p0">
      ${ab(22, 76, L('1. Select the gravity (vertical) direction', '1. 중력(수직)방향을 선택하세요'))}
      ${rd(46, 102, 'X', 'rx')}${rd(46, 126, 'Y', 'ry')}${rd(46, 150, 'Z', 'rz')}
      ${ab(22, 186, L('2. Load FE model (.dat file)', '2. 유한요소모델 불러오기 (dat 파일)'))}
      ${qb(46, 210, 210, L('Load', '불러오기'), 'a-load')}
      ${ab(22, 262, L('3. Select analyses to run', '3. 수행할 해석을 선택하세요'))}
      ${rd(46, 288, L('Modal analysis', '모드 해석'), 'c1', 0, 1)}${rd(46, 312, L('Response spectrum analysis', '응답스펙트럼 해석'), 'c2', 0, 1)}${rd(46, 336, L('Time history analysis', '시간이력 해석'), 'c3', 0, 1)}
      ${ab(318, 76, L('Status', '상태창'))}${box(314, 96, 262, 530, 'gbx')}
      ${stl.map((s, i) => box(322, 104 + 50 * i, 106, 40, 'apdl-gl', '', s) + box(436, 104 + 50 * i, 132, 40, 'vbx apdl-v', 'st' + i)).join('')}
      ${box(588, 96, 536, 530, 'gbx')}${cvs('cvm', 596, 104, 520, 514)}
      <div class="busy" id="bz0" style="left:640px;top:330px;width:330px"><b>${L('Reading', '읽는 중')}</b> · cabinet_model.dat → NBLOCK · EBLOCK<div class="bar"><i></i></div></div>
      <div class="apdl-win" id="dlg" style="left:380px;top:150px;width:420px;height:290px"><div class="wt">${L('Open', '열기')}<span style="margin-left:auto;color:#777">✕</span></div>
        <div style="height:30px;border-bottom:1px solid #eee;display:flex;align-items:center;padding:0 12px;font-size:12.5px;color:#555">▸ model</div>
        ${['cabinet_model.dat', 'panel_model.dat', 'rack_model.dat'].map((f, i) => `<div class="apdl-f${i ? '' : ' fs'}"><i></i>${f}</div>`).join('')}
        ${ab(14, 206, L('File name', '파일 이름') + ' :', 'apdl-l sm')}<div class="apdl-sp" id="fname" style="left:96px;top:200px;width:200px;height:26px;font-size:13px;padding:3px 7px"></div><div class="apdl-sp" style="left:304px;top:200px;width:102px;height:26px;font-size:12px;padding:4px 7px">*.dat</div>
        <div class="qb" id="a-open" style="left:224px;top:242px;width:88px;height:30px">${L('Open', '열기')}</div><div class="qb" style="left:318px;top:242px;width:88px;height:30px">${L('Cancel', '취소')}</div></div>
    </div>
    <div class="apdl-p" id="p1">
      ${ab(22, 76, L('Modal settings', '모드 해석 설정'))}${box(18, 98, 250, 262, 'gbx')}
      ${ab(44, 116, L('1. Modes', '1. 탐색'))}<div class="apdl-sp" style="left:150px;top:110px;width:100px;height:28px">10</div>
      ${ab(34, 154, L('2. Select constraints', '2. 구속자유도를 선택하세요'))}${box(30, 178, 226, 86, 'gbx')}${ab(40, 186, L('DOF', '구속자유도'), 'apdl-l sm')}
      ${rd(130, 184, 'Free-Free')}${rd(130, 210, 'UX, UY, UZ')}${rd(130, 236, 'All Fixed', '', 1)}
      <div class="apdl-l" style="left:34px;top:280px;width:228px;overflow:hidden">${L('3. Select the solver', '3. 모드 해석 알고리즘을 선택하세요')}</div>${box(30, 306, 226, 32, 'gbx')}${ab(40, 313, L('Solver', '알고리즘'), 'apdl-l sm')}${rd(130, 312, 'Block Lanczos', '', 1)}
      ${qb(18, 590, 122, L('Run Modal', '모드 해석 실행'), 'a-runm')}${qb(148, 590, 120, fold, 'a-fold1')}
      ${ab(282, 78, L('APDL modal code', 'APDL 모드 해석 코드 보기'), 'apdl-l sm')}${box(278, 96, 244, 530, 'gbx')}<div class="apdl-code" id="code1" style="left:279px;top:97px;width:242px;height:528px"></div>
      ${ab(536, 76, L('Mode results', '모드 결과'))}${box(532, 96, 240, 300, 'gbx')}
      ${FQ.map((f, i) => box(540, 104 + 48 * i, 104, 40, 'apdl-gl', '', L('Mode ' + (i + 1), (i + 1) + '차 모드')) + box(652, 104 + 48 * i, 112, 40, 'vbx apdl-v', 'f' + i)).join('')}
      ${ab(536, 406, L('Global mode results', '전역 모드 결과'))}${box(532, 430, 240, 196, 'gbx')}
      ${['X', 'Y', 'Z'].map((d, i) => box(540, 440 + 60 * i, 30, 50, 'apdl-gl', '', d) + box(578, 440 + 60 * i, 94, 50, 'vbx apdl-v two', 'g' + i) + box(678, 440 + 60 * i, 86, 50, 'vbx apdl-v two', 'gm' + i)).join('')}
      ${[0, 1, 2, 3].map(i => { const x = 782 + 176 * (i % 2), y = 94 + 270 * (i >> 1); return ab(x + 2, y - 18, L('Mode ' + (i + 1), (i + 1) + '차 모드'), 'apdl-l sm') + box(x, y, 166, 250, 'gbx') + cvs('mv' + i, x + 8, y + 8, 150, 234) }).join('')}
      <div class="busy" id="bz1" style="left:560px;top:250px;width:330px"><b>ANSYS Batch</b> · Block Lanczos · nMode = 10<div class="bar"><i></i></div></div>
    </div>
    <div class="apdl-p" id="p2">
      ${ab(22, 76, L('Response spectrum settings', '응답스펙트럼 해석 설정'))}${box(18, 98, 250, 330, 'gbx')}
      ${ab(40, 116, L('Damping', '감쇠'), 'apdl-l sm')}<div class="apdl-sp" style="left:140px;top:110px;width:110px;height:28px">0.03</div>
      ${ab(34, 160, L('Select mode combination', '모드조합 방법을 선택하세요'))}${box(30, 184, 226, 74, 'gbx')}${ab(38, 192, L('Method', '모드조합'), 'apdl-l sm')}
      ${rd(130, 190, 'SRSS', '', 1)}${rd(130, 216, 'CQC')}
      ${qb(18, 590, 122, L('Run Spectrum', '스펙트럼 해석 실행'), 'a-runs')}${qb(148, 590, 120, fold, 'a-fold2')}
      ${tblH('rh', 96)}${tblH('rv', 364)}
      ${ab(470, 78, L('APDL spectrum code', 'APDL 응답스펙트럼 해석 코드 보기'), 'apdl-l sm')}${box(466, 96, 202, 530, 'gbx')}<div class="apdl-code" id="code2" style="left:467px;top:97px;width:200px;height:528px"></div>
      ${ab(680, 76, L('Spectrum result sets', '스펙트럼 해석 Set 저장 번호'))}${box(676, 96, 206, 300, 'gbx')}
      ${setl.map((s, i) => box(684, 104 + 48 * i, 98, 40, 'apdl-gl', '', s) + box(788, 104 + 48 * i, 86, 40, 'vbx apdl-v', 's' + i)).join('')}
      ${ab(680, 406, L('Spectrum stress results', '스펙트럼 해석 응력 결과'))}${box(676, 430, 206, 196, 'gbx')}
      ${setl.slice(0, 3).map((s, i) => box(684, 442 + 60 * i, 98, 46, 'apdl-gl', '', s) + box(788, 442 + 60 * i, 86, 46, 'vbx apdl-v', 'r' + i)).join('')}
      ${box(892, 96, 236, 300, 'gbx')}${cvs('cvs', 896, 100, 228, 292)}
      <div class="busy" id="bz2" style="left:520px;top:250px;width:330px"><b>ANSYS Batch</b> · Spectrum <span id="bzd">X</span> · SRSS<div class="bar"><i></i></div></div>
      <div class="xl" id="xl" style="left:${XL.x}px;top:${XL.y}px;width:336px;height:482px;z-index:12;visibility:hidden"><div class="xt"><i></i>rrs_h_v.xlsx</div>
        <div class="xc xh" style="top:30px;left:0">${['', 'A', 'B', 'C', 'D', 'E'].map((c, i) => `<span style="width:${[28, 62, 72, 24, 62, 72][i]}px">${c}</span>`).join('')}</div>
        ${Array.from({ length: 19 }, (_, r) => `<div class="xc" style="top:${52 + r * 21}px;left:0;height:21px">${[r + 1, r ? HZ[r - 1].toFixed(1) : 'Hz', r ? RH[r - 1].toFixed(2) : 'H [G]', '', r ? HZ[r - 1].toFixed(1) : 'Hz', r ? RV[r - 1].toFixed(2) : 'V [G]'].map((v, i) => `<span style="width:${[28, 62, 72, 24, 62, 72][i]}px;padding:1px 6px${i && r ? ';text-align:right' : ''}">${v}</span>`).join('')}</div>`).join('')}
        <div class="sel" style="display:none"></div><div class="apdl-sh"><span>OBE 2%</span><span class="on">SSE 3%</span></div></div>
    </div>
    <div class="apdl-win" id="ex" style="left:380px;top:170px;width:400px;height:236px"><div class="wt"><i style="width:14px;height:12px;background:#f3d27a;border-radius:2px"></i>${L('Output folder', '출력 폴더')}<span style="margin-left:auto;color:#777">✕</span></div>
      <div style="padding-top:6px">${files.map((f, i) => `<div class="apdl-f"><i></i>${f}</div>`).join('')}</div></div>
    <div class="apdl-fade" id="fade"></div>`;
  }

  /* ── 캔버스: 모델(프리셋), Mode Shape 4개, RRS 그래프 ── */
  let E = {}, g = {}, lk = {};
  const ctx = id => { const c = E.root.querySelector('#' + id), x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); return x };
  function drawModel(fr) {
    const key = fr.toFixed(3); if (lk.m === key) return; lk.m = key;
    const c = g.m; c.fillStyle = '#fff'; c.fillRect(0, 0, 520, 514); if (fr <= 0) return;
    const P2 = p => prj(p, 236, 262, .205), n = fr * M.length * 1.15;
    c.lineCap = 'round';
    M.forEach((m, i) => { const u = Math.min(1, n - i); if (u <= 0) return; const q = m.p.slice(0, Math.max(2, Math.ceil(u * (m.p.length - 1)) + 1)).map(P2);
      c.strokeStyle = { c: '#2f5fd8', s: '#4caf5f', b: '#d68a2c' }[m.k]; c.lineWidth = m.k === 'b' ? 3.6 : 4.2; c.beginPath(); q.forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p)); c.stroke() });
    const a = span(fr, .8, 1); if (a <= 0) return; c.globalAlpha = a;
    MASS.forEach(p => { const [x, y] = P2(p); c.fillStyle = '#8a4fc8'; c.beginPath(); c.arc(x, y, 7.5, 0, 7); c.fill() });
    CR.forEach(([x0, y0]) => { const [x, y] = P2([x0, y0, 0]); c.fillStyle = '#e8161b'; c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x - 8, y + 9); c.lineTo(x + 8, y + 9); c.closePath(); c.fill() });
    c.globalAlpha = 1;
  }
  function drawMode(i, amp, al) {
    const key = amp.toFixed(3) + '|' + al.toFixed(2); if (lk['v' + i] === key) return; lk['v' + i] = key;
    const c = g.v[i]; c.globalAlpha = 1; c.fillStyle = '#fff'; c.fillRect(0, 0, 150, 234); if (al <= 0) return;
    c.globalAlpha = al; c.fillStyle = '#222'; c.font = '8.5px "DejaVu Sans",Arial,sans-serif'; c.textAlign = 'center'; c.fillText(`MODE ${i + 1}    ${FQ[i].toFixed(2)} Hz`, 75, 12);
    const k = .074, cx = 68, cy = 134, A = 230 * amp;
    c.strokeStyle = '#c4c4c4'; c.lineWidth = .7; c.setLineDash([2, 2]);
    M.forEach(m => { c.beginPath(); [m.p[0], m.p[m.p.length - 1]].map(p => prj(p, cx, cy, k)).forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p)); c.stroke() });
    c.setLineDash([]); c.lineWidth = 2; c.lineCap = 'round';
    M.forEach((m, a) => { const u = U[i][a], q = m.p.map((p, j) => prj([p[0] + A * u[j][0], p[1] + A * u[j][1], p[2] + A * u[j][2]], cx, cy, k));
      for (let j = 1; j < q.length; j++) { c.strokeStyle = jet((Math.hypot(...u[j]) + Math.hypot(...u[j - 1])) / 2); c.beginPath(); c.moveTo(...q[j - 1]); c.lineTo(...q[j]); c.stroke() } });
  }
  function drawChart(fr) {
    const key = fr.toFixed(3); if (lk.c === key) return; lk.c = key;
    const c = g.c; c.fillStyle = '#fff'; c.fillRect(0, 0, 228, 292); if (fr <= 0) return;
    const ax = { l: 38, r: 218, t: 26, b: 246 }, lx = f => ax.l + Math.log(f / .5) / Math.log(100) * (ax.r - ax.l), ly = a => ax.b - a / 5.5 * (ax.b - ax.t);
    c.font = '10.5px "DejaVu Sans",Arial,sans-serif'; c.fillStyle = '#000'; c.textAlign = 'center'; c.fillText('RRS (SSE 3 %)', (ax.l + ax.r) / 2, 16);
    c.font = '9px "DejaVu Sans",Arial,sans-serif'; c.strokeStyle = '#d0d0d0'; c.lineWidth = .7;
    [.5, 1, 2, 5, 10, 20, 50].forEach(f => { c.beginPath(); c.moveTo(lx(f), ax.t); c.lineTo(lx(f), ax.b); c.stroke(); c.fillText(String(f), lx(f), ax.b + 12) });
    c.textAlign = 'right'; for (let a = 0; a <= 5; a++) { c.beginPath(); c.moveTo(ax.l, ly(a)); c.lineTo(ax.r, ly(a)); c.stroke(); c.fillText(String(a), ax.l - 5, ly(a) + 3) }
    c.strokeStyle = '#000'; c.lineWidth = .9; c.strokeRect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t);
    c.textAlign = 'center'; c.font = '9.5px "DejaVu Sans",Arial,sans-serif'; c.fillText('Frequency [Hz]', (ax.l + ax.r) / 2, ax.b + 27);
    c.save(); c.translate(11, (ax.t + ax.b) / 2); c.rotate(-Math.PI / 2); c.fillText('Acceleration [G]', 0, 0); c.restore();
    const fm = .5 * Math.pow(100, Math.min(1, fr / .7));
    c.save(); c.beginPath(); c.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); c.clip();
    [[RH, '#1f3cff'], [RV, '#ff7f0e']].forEach(([R, col]) => { c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); let f = .5; c.moveTo(lx(f), ly(R[0]));
      for (let i = 1; i < HZ.length && HZ[i] <= fm; i++) c.lineTo(lx(HZ[i]), ly(R[i])); c.lineTo(lx(fm), ly(Sa(R, fm))); c.stroke() });
    const mk = span(fr, .72, 1);
    if (mk > 0) { c.globalAlpha = mk; c.setLineDash([4, 3]); c.strokeStyle = '#e8161b'; c.lineWidth = 1;
      FQ.slice(0, 3).forEach(f => { c.beginPath(); c.moveTo(lx(f), ax.b); c.lineTo(lx(f), ly(Sa(RH, f))); c.stroke() }); c.setLineDash([]);
      c.fillStyle = '#e8161b'; c.beginPath(); c.arc(lx(FQ[0]), ly(SA1), 3.2, 0, 7); c.fill() }
    c.restore();
    if (mk > 0) { c.globalAlpha = mk; c.fillStyle = '#e8161b'; c.font = '9.5px "DejaVu Sans",Arial,sans-serif'; const s = `Mode 1: ${FQ[0]} Hz → ${SA1.toFixed(2)} G`, w = c.measureText(s).width; c.fillStyle = '#ffffffee'; c.fillRect(ax.r - w - 7, ly(.2) - 10, w + 6, 13); c.fillStyle = '#e8161b'; c.textAlign = 'right'; c.fillText(s, ax.r - 4, ly(.2)) }
    c.globalAlpha = 1; c.textAlign = 'left'; c.font = '9px "DejaVu Sans",Arial,sans-serif';
    [['H', '#1f3cff'], ['V', '#ff7f0e']].forEach(([s, col], i) => { const y = ax.t + 12 + i * 13; c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.moveTo(ax.l + 7, y - 3); c.lineTo(ax.l + 22, y - 3); c.stroke(); c.fillStyle = '#000'; c.fillText(s, ax.l + 26, y) });
  }

  function mount(gui) {
    const q = s => gui.querySelector(s), qa = s => [...gui.querySelectorAll(s)];
    E = { root: gui, tab: [0, 1, 2].map(i => q('#tab' + i)), p: [0, 1, 2].map(i => q('#p' + i)), rz: q('#rz'), c1: q('#c1'), c2: q('#c2'), st: [0, 1, 2, 3, 4, 5, 6].map(i => q('#st' + i)),
      dlg: q('#dlg'), fs: q('#dlg .fs'), fname: q('#fname'), bz: [0, 1, 2].map(i => q('#bz' + i)), bzb: [0, 1, 2].map(i => q('#bz' + i + ' .bar i')), bzd: q('#bzd'),
      code1: q('#code1'), code2: q('#code2'), f: FQ.map((_, i) => q('#f' + i)), gg: [0, 1, 2].map(i => q('#g' + i)), gm: [0, 1, 2].map(i => q('#gm' + i)),
      rh: q('#rh'), rv: q('#rv'), rhm: q('#rhm'), rvm: q('#rvm'), sb: qa('#p2 .tbl .sb i'), s: [0, 1, 2, 3, 4, 5].map(i => q('#s' + i)), r: [0, 1, 2].map(i => q('#r' + i)),
      xl: q('#xl'), sel: q('#xl .sel'), ex: q('#ex'), fade: q('#fade') };
    g = { m: ctx('cvm'), v: [0, 1, 2, 3].map(i => ctx('mv' + i)), c: ctx('cvs') }; lk = {}; memo = {};
  }
  let memo = {};
  const put = (k, el, f, v) => { if (memo[k] !== v) { memo[k] = v; f(el, v) } };
  const txt = (k, el, v) => put(k, el, (e, s) => { e.textContent = s }, v);
  const htm = (k, el, v) => put(k, el, (e, s) => { e.innerHTML = s }, v);
  const cls = (k, el, c, on) => put(k, el, e => e.classList.toggle(c, on), on);
  const win = (el, a, dx, dy) => { el.style.visibility = a > 0 ? 'visible' : 'hidden'; el.style.opacity = a; el.style.transform = `translate(${dx}px,${dy}px)` };
  const busy = (i, t, [a, b]) => { const on = t >= a && t < b; E.bz[i].style.opacity = on ? Math.min(1, (t - a) * 8, (b - t) * 8) : 0; E.bzb[i].style.width = span(t, a, b) * 100 + '%' };
  const rows = (R, n) => Array.from({ length: n }, (_, i) => `<div class="r" style="top:${31 + i * 31}px"><span style="width:24px">${i + 1}</span><span style="width:70px">${HZ[i].toFixed(1)}</span><span style="width:68px">${R[i].toFixed(2)}</span></div>`).join('');

  function render(t) {
    const rs = t >= tm.reset;                      // 처음 상태로 돌아감(반복 재생 이음새)
    const tab = rs || t < tm.tab1 ? 0 : t < tm.tab2 ? 1 : 2;
    E.tab.forEach((e, i) => cls('tab' + i, e, 'on', i === tab)); E.p.forEach((e, i) => put('p' + i, e, (x, v) => { x.style.display = v }, i === tab ? 'block' : 'none'));
    /* 1. 프리셋: Z 선택 → 불러오기 → 파일 선택 → 상태 창 + 모델 그림 → 해석 체크 */
    cls('rz', E.rz, 'on', !rs && t >= tm.z); cls('c1', E.c1, 'on', !rs && t >= 4.45); cls('c2', E.c2, 'on', !rs && t >= 4.9);
    const di = ease(span(t, ...tm.dlg)), dout = ease(span(t, ...tm.dlgOut)); win(E.dlg, di * (1 - dout), 0, (1 - di) * 16);
    cls('fs', E.fs, 'on', t >= tm.fsel); txt('fn', E.fname, t >= tm.fsel ? 'cabinet_model.dat' : '');
    busy(0, t, tm.rd);
    const sv = rs ? -1 : t - tm.rd[1];
    const ST = [L('Found', '설치 확인'), null, null, 'OK', 'MPA', '21, 188', L('N/A', '현재 미구현')];
    ST.forEach((v, i) => { const on = sv >= i * .08; txt('st' + i, E.st[i], !on ? '' : i === 1 ? String(Math.round(217 * span(sv, .08, .4))) : i === 2 ? String(Math.round(240 * span(sv, .16, .48))) : v) });
    drawModel(rs ? 0 : span(t, ...tm.model));
    /* 2. 모드 해석: 코드 작성 → 실행(ANSYS Batch) → 고유진동수·전역 결과·Mode Shape */
    const nc = rs ? 0 : Math.round(span(t, ...tm.code1) * CODE1.length);
    htm('code1', E.code1, CODE1.slice(0, nc).join('\n'));
    busy(1, t, tm.bzM);
    FQ.forEach((f, i) => txt('f' + i, E.f[i], !rs && t >= tm.res + i * .1 ? f.toFixed(2) + ' Hz' : ''));
    const GL = [[1, '17.7663'], [2, '22.4891'], [9, '124.596']];
    GL.forEach(([m, f], i) => { const on = !rs && t >= tm.glob + i * .08; txt('g' + i, E.gg[i], on ? L('Mode ' + m, m + '차 모드') + '\n' + f : ''); txt('gm' + i, E.gm[i], on ? L('Total mass\nratio', '총\n질량비') : '') });
    if (tab === 1 || memo.mvTab !== tab) { memo.mvTab = tab;
      for (let i = 0; i < 4; i++) { const t0 = tm.mv + i * .15, al = rs ? 0 : span(t, t0, t0 + .35), ramp = ease(span(t, t0, t0 + .9)); drawMode(i, al > 0 ? ramp * Math.sin(2 * Math.PI * 1.1 * (t - t0) + Math.PI / 2) : 0, al) } }
    /* 3. 응답스펙트럼: Excel 의 H·V RRS 복사 → 표 두 개에 붙여넣기 → 실행 → Set 번호·응력·RRS 그래프 */
    const xi = ease(span(t, ...tm.xin)), xo = ease(span(t, ...tm.xout)); win(E.xl, rs ? 0 : xi * (1 - xo), (1 - xi) * 60, xo * 40);
    const sH = span(t, ...tm.selH), sV = span(t, ...tm.selV), rr = s => Math.max(1, Math.ceil(s * 18));
    const sel = t >= tm.selH[0] && t < 11.95 ? [28, 134, rr(sH), t >= 11.25] : t >= tm.selV[0] && t < 13.55 ? [186, 134, rr(sV), t >= 13.0] : null;
    put('sel', E.sel, (e, v) => { if (!v) { e.style.display = 'none'; return } const s = JSON.parse(v); Object.assign(e.style, { display: 'block', left: s[0] + 'px', top: 73 + 'px', width: s[1] + 'px', height: s[2] * 21 + 'px' }); e.classList.toggle('ants', s[3]) }, sel ? JSON.stringify(sel) : '');
    const fh = !rs && t >= tm.fillH, fv = !rs && t >= tm.fillV;
    htm('rh', E.rh, fh ? rows(RH, 6) : ''); htm('rv', E.rv, fv ? rows(RV, 6) : '');
    txt('rhm', E.rhm, fh ? L('Paste complete', '붙여넣기 완료') : ''); txt('rvm', E.rvm, fv ? L('Paste complete', '붙여넣기 완료') : '');
    put('sb0', E.sb[0], (e, v) => { e.style.display = v }, fh ? 'block' : 'none'); put('sb1', E.sb[1], (e, v) => { e.style.display = v }, fv ? 'block' : 'none');
    htm('code2', E.code2, rs ? '' : (CODE2().concat(fh ? FREQL : [])).join('\n'));
    busy(2, t, tm.bzS); txt('bzd', E.bzd, ['X', 'Y', 'Z'][Math.min(2, Math.floor(span(t, ...tm.bzS) * 3))]);
    E.s.forEach((e, i) => txt('s' + i, e, !rs && t >= tm.sets + i * .09 ? 'Set ' + (11 + i) : ''));
    E.r.forEach((e, i) => txt('r' + i, e, rs ? '' : t >= tm.str + i * .1 ? STRESS[i].toFixed(1) + ' MPa' : L('Waiting', '대기중')));
    if (tab === 2 || memo.chTab !== tab) { memo.chTab = tab; drawChart(rs ? 0 : span(t, ...tm.chart)) }
    /* 4. 폴더 열기 → 출력 파일 목록 → 처음 상태로 */
    const ei = ease(span(t, ...tm.ex)), eo = ease(span(t, ...tm.exOut)); win(E.ex, ei * (1 - eo), 0, (1 - ei) * 16);
    E.fade.style.opacity = t >= tm.fade[0] && t < tm.fade[1] ? 1 - Math.abs(t - tm.reset) / (tm.reset - tm.fade[0]) : 0;
  }
  return { follow: true, rate: .7, W, H, T, poster: 17.0, html, mount, render, cursor, clicks, keys };
});
