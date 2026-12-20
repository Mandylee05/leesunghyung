/* leesunghyung.com 홈 화면 동작 (index.html·KO-Home.html 공용)
   - 3D 시험장(lab.js) 상태를 받아 단계·LED·그래프를 갱신합니다.
   - 메뉴(☰)·검색·탭·확대 버튼을 처리합니다.
   - 계산은 모두 브라우저 안의 알고리즘(Newmark 적분)이며, 외부 서버·AI를 쓰지 않습니다. */
(function () {
  const $ = id => document.getElementById(id);
  let LANG = document.documentElement.lang || 'en', KO = LANG === 'ko', T, LISTS;
  const TT = { ko: {
    steps: [['⇣', '입고'], ['⛟', '설치'], ['∿', 'Resonance search'], ['O', 'OBE'], ['S', 'SSE'], ['✓', '판정'], ['⇡', '반출']],
    now: ['시료 입고', '', '고유진동수 확인 (sine sweep)', '운전기준지진(OBE), FRS의 ½ · 실제 시험은 5회', '안전정지지진(SSE), 목표 FRS', '', '시료 반출'],
    ev: ['TRS가 FRS를 감싸는지 확인합니다 (시험 입력 조건)', '기능 확인: 시험 전·중·후 신호 이상·채터링이 없었는지 봅니다', '시험 후 육안검사: 볼트 풀림·손상을 확인합니다', '기능 정상 · 구조 건전성 이상 없음 → 합격'],
    fork: '시료 하역', spec: '시료 검사: 도면 대조, 볼트 수·크기 확인', rig: '인양 준비 (슬링 체결)', weigh: '인양 중 무게 측정', hoist: '내진테이블에 설치',
    bolt: '앵커 볼트 체결 (규정 토크)', wire: '계측 준비: 가속도계·기능 감시 신호 연결', unwire: '계측 장비 분리', unbolt: '앵커 볼트 해체',
    wait: '● 대기', inst: '● 설치 중', rs: '● Resonance search', shake: '● 가진 중 · ', done: '● 시험 완료',
    now1: '현재 ', env: '✓ 포락', mon: '모니터링 중', chk: '확인 중', fnOk: '✓ 정상', next: '시험 후', insp: '검사 중', inOk: '✓ 이상 없음', testing: '시험 중', evaluating: '판정 중', pass: '합격', mx: ' 최대',
    thLive: '내진테이블 X · 캐비닛 상단 X · 최근 2.4 s', thAll: 'SSE 입력 전체 X',
    open: '열기 ↗', read: '보기 →', web: '<u>Web App</u> 브라우저에서 바로 계산', none: '찾는 페이지가 없습니다'
  }, en: {
    steps: [['⇣', 'Receiving'], ['⛟', 'Installation'], ['∿', 'Resonance search'], ['O', 'OBE'], ['S', 'SSE'], ['✓', 'Evaluation'], ['⇡', 'Shipping']],
    now: ['Specimen receiving', '', 'Natural frequency search (sine sweep)', 'Operating basis earthquake, ½ FRS · 5 runs in a real test', 'Safe shutdown earthquake, full FRS', '', 'Specimen shipping'],
    ev: ['Checking that TRS envelops FRS (input requirement)', 'Function check: no signal faults or chatter before, during, after', 'Post-test visual inspection: loose bolts, damage', 'Function normal, structure intact → pass'],
    fork: 'Unloading the specimen', spec: 'Specimen inspection (drawing, bolts)', rig: 'Rigging (slings)', weigh: 'Weighing during lift', hoist: 'Installing on the shake table',
    bolt: 'Anchor bolt torquing', wire: 'Instrumentation hookup', unwire: 'Removing instrumentation', unbolt: 'Removing anchor bolts',
    wait: '● Waiting', inst: '● Installing', rs: '● Resonance search', shake: '● Shaking · ', done: '● Test complete',
    now1: '', env: '✓ enveloped', mon: 'monitoring', chk: 'checking', fnOk: '✓ normal', next: 'after test', insp: 'inspecting', inOk: '✓ no damage', testing: 'testing', evaluating: 'evaluating', pass: 'Pass', mx: ' max',
    thLive: 'table X · cabinet top X · last 2.4 s', thAll: 'full SSE input X',
    open: 'Open ↗', read: 'Read →', web: '<u>Web App</u> runs in the browser', none: 'No matching page'
  } };
  /* 한국어·영어 외 언어: 영어 문구를 home/l10n.js 번역표로 바꿈 (글자가 없는 값은 영어 그대로) */
  const mapT = (v, k) => typeof v === 'string' ? (/[A-Za-z]/.test(v) ? tr(v, k, LANG) : v) : v.map((x, i) => mapT(x, k[i]));
  const getT = l => { if (TT[l]) return TT[l]; const o = {}; for (const k in TT.en) o[k] = mapT(TT.en[k], TT.ko[k]); return o };
  const P = (en, ko) => tr(en, ko, LANG);
  /* 프로젝트 목록 (홈 오른쪽 아래 카드). 그림은 images/home/ */
  /* 교육자료 탭: 메뉴 'ANSYS 교육' 그룹의 주차 이름을 그 언어 그대로 가져옴(메뉴 파일만 고치면 같이 바뀜) */
  const weekName = n => { const a = document.querySelector('.sheet .l-' + LANG + ' a[href$="ANSYS-Training-Week' + n + '.html"]') || document.querySelector('.sheet .l-en a[href$="ANSYS-Training-Week' + n + '.html"]'); return a ? a.textContent.trim() : 'Week ' + n };
  const mkTraining = () => { const out = []; for (let n = 1; n <= 8; n++) out.push({ wk: 1, sym: String(n), name: weekName(n), sub: 'ANSYS · ' + (n <= 5 ? 'APDL' : 'Workbench'), href: 'ANSYS-Training-Week' + n + '.html' }); return out };
  const mkLists = () => ({
    training: mkTraining(),
    projects: [
      { web: 1, name: P('Weld Moment of Inertia', '용접부 단면2차모멘트'), href: 'Weld-Moment-of-Inertia.html#block-5' },
      { web: 1, ic: 'fft', name: P('FFT Analyzer', 'FFT 분석기'), href: 'FFT-Analyzer.html#webapp' },
      { web: 1, ic: 'coh', name: 'Coherence', href: 'Coherence.html#webapp' },
      { web: 1, ic: 'srs', name: P('SRS Analysis Transfer', 'SRS 분석'), href: 'SRS-Analysis-Transfer.html#webapp' },
      { ic: 'rrs', name: P('RRS Verification', 'RRS 검증'), sub: 'Spectrum · Python', href: 'RRS-Verification.html' },
      { ic: 'apdl', name: P('APDL Seismic Analysis', 'APDL 내진해석'), sub: 'ANSYS · APDL', href: 'APDL-Seismic-Analysis.html' },
      { ic: 'nodal', name: P('Extract Nodal Load', 'Nodal Load 추출'), sub: 'ANSYS · Python', href: 'Extract-Nodal-Load.html' },
      { ic: 'modal', name: P('Modal to Word', 'Modal 결과 Word 변환'), sub: 'ANSYS · Python', href: 'Modal-to-Word.html' },
      { ic: 'autoplot', name: P('AutoPlot Excel to Word', 'AutoPlot Excel→Word'), sub: 'Calculation · Python', href: 'AutoPlot-Excel-to-Word.html' },
      { ic: 'mathcad', name: P('PyMathcad Worksheet', 'PyMathcad Worksheet'), sub: 'Calculation · Python', href: 'PyMathcad-Worksheet.html' }
    ],
    background: [
      { sym: '∿', name: P('Seismic Analysis', '내진해석'), sub: P('Response spectrum and time history', 'Response spectrum과 Time history'), href: 'Seismic-Analysis.html' },
      { sym: '▤', name: P('Floor Response Spectrum', '층응답스펙트럼(FRS)'), sub: P('3-story building example', '3층 건물 예제'), href: 'Floor-Response-Spectrum.html' },
      { sym: '≈', name: 'Coherence', sub: P('Statistical independence of input motions', '입력 지진파의 통계적 독립성'), href: 'Coherence.html' },
      { sym: '◎', name: P('SRS Analysis Transfer', 'SRS 분석'), sub: P('Shock response spectrum', 'Shock response spectrum'), href: 'SRS-Analysis-Transfer.html' }
    ],
    download: [
      { sym: '⇩', name: P('Download', '다운로드'), sub: P('Programs and example files', '프로그램과 예제 파일'), href: 'Download.html' },
      { sym: 'i', name: P('About', '소개'), sub: P('Who runs this site', '이 사이트를 만든 사람'), href: 'About.html' }
    ]
  });
  const row = t => t.web
    ? `<a class="trow web" href="${t.href}">${t.ic ? `<img src="images/home/ic_${t.ic}.png" alt="">` : '<span class="wi">⌗</span>'}<div><b>${t.name}</b><small>${T.web}</small></div><em>${T.open}</em></a>`
    : `<a class="trow" href="${t.href}">${t.ic ? `<img src="images/home/ic_${t.ic}.png" alt="">` : `<span class="wi sym${t.wk ? ' wk' : ''}">${t.sym}</span>`}<div><b>${t.name}</b><small>${t.sub}</small></div><em>${T.read}</em></a>`;
  let showTab = function (k) { $('tl').innerHTML = LISTS[k].map(row).join(''); document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.k === k)) }
  document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => showTab(b.dataset.k));
  let tab = 'training';
  /* 목록이 카드 안에서 잘릴 때 아래쪽을 흐리게 해서 스크롤할 수 있음을 보여 줌(끝까지 내리면 사라짐) */
  const tlEl = $('tl'), tlEnd = () => tlEl.classList.toggle('end', tlEl.scrollTop + tlEl.clientHeight >= tlEl.scrollHeight - 4);
  tlEl.addEventListener('scroll', tlEnd, { passive: true }); addEventListener('resize', tlEnd);
  const _show = showTab; showTab = k => { tab = k; _show(k); tlEl.scrollTop = 0; tlEnd() };

  /* 메뉴(☰) */
  $('mbtn').onclick = e => { e.stopPropagation(); document.body.classList.toggle('menu') };
  document.addEventListener('click', e => { if (!e.target.closest('.top')) document.body.classList.remove('menu') });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.body.classList.remove('menu'); document.querySelectorAll('.sres').forEach(r => r.classList.remove('show')) } });

  /* 검색: 메뉴에 있는 페이지 이름으로 찾기 */
  let PAGES = [];
  function mkPages() { PAGES = []; const seen = new Set();
  document.querySelectorAll((document.querySelector('.hnav.l-' + LANG) ? '.hnav.l-' + LANG : '.hnav.l-en') + ' a').forEach(a => { const h = a.getAttribute('href'); if (!h || seen.has(h)) return; seen.add(h); const g = a.closest('.dd'); PAGES.push({ name: a.textContent.trim(), grp: g ? g.querySelector('button').textContent.trim() : '', href: h }) });
  LISTS.projects.filter(p => p.web).forEach(p => PAGES.push({ name: p.name + ' · Web App', grp: 'Web App', href: p.href })) }
  const norm = s => s.toLowerCase().replace(/[\s\-·()→]/g, '');
  const ph = document.querySelector('.search input');
   document.querySelector('.search').addEventListener('click', () => ph.focus()); document.querySelectorAll('.sheet input').forEach(i => i.placeholder = ph.placeholder);
  document.querySelectorAll('.search input, .sheet input').forEach(inp => {
    const box = inp.parentElement.querySelector('.sres');
    const run = () => { const q = norm(inp.value); if (!q) { box.classList.remove('show'); return }
      const hit = PAGES.filter(p => norm(p.name + p.grp).includes(q)).slice(0, 8);
      box.innerHTML = hit.length ? hit.map((p, i) => `<a href="${p.href}"${i ? '' : ' class="hi"'}>${p.name}<small>${p.grp}</small></a>`).join('') : `<p>${T.none}</p>`; box.classList.add('show') };
    inp.addEventListener('input', run); inp.addEventListener('focus', run);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = box.querySelector('a'); if (a) location.href = a.getAttribute('href') } });
    inp.addEventListener('blur', () => setTimeout(() => box.classList.remove('show'), 200));
  });

  /* 시험 단계 표시 */
  $('mSeg').innerHTML = '<i></i>'.repeat(7);
  function mkSteps() { $('steps').querySelectorAll('.st').forEach(e => e.remove()); $('steps').insertAdjacentHTML('beforeend', T.steps.map((s, i) => `<div class="st" id="st${i}"><i>${s[0]}</i>${s[1]}</div>`).join('')) }
  /* 언어 바꾸기: 한 페이지 안에서 14개 언어 (선택은 브라우저에 기억). 번역이 없는 글은 영어로 보임 */
  const ZT = [['Zoom in', '확대'], ['Zoom out', '축소'], ['Replay', '다시 재생'], ['Reset view', '시점 초기화']];
  function setLang(l) {
    if (LANGS.indexOf(l) < 0) l = 'en';
    LANG = l; KO = l === 'ko'; T = getT(l); LISTS = mkLists(); I18N.apply(l);
    document.title = P('Lee Sunghyung · Nuclear Equipment Seismic Qualification', '이성형 · 원자력 기기 내진검증');
    document.querySelectorAll('.search input, .sheet input').forEach(i => i.placeholder = P('Search pages…', '페이지 찾기…'));
    document.querySelectorAll('.zoom button').forEach((b, i) => { if (ZT[i]) { const v = P(ZT[i][0], ZT[i][1]); b.title = v; b.setAttribute('aria-label', v) } });
    showTab(tab); mkPages(); mkSteps(); last = 0;
  }
  I18N.picker(setLang);

  /* 목표 FRS: 사이트 FRS 페이지 3층 건물 예제 Roof FRS (±15 % 확폭, 3 %), X·Y 같은 값. OBE 구간은 ½ */
  const RP = FRSREC.f.map((f, i) => [f, FRSREC.sa[i]]);
  const frs = f => { for (let i = 0; i < RP.length - 1; i++) { const [a, b] = [RP[i], RP[i + 1]]; if (f <= b[0]) { const u = Math.log(f / a[0]) / Math.log(b[0] / a[0]); return Math.exp(Math.log(a[1]) + u * (Math.log(b[1]) - Math.log(a[1]))) } } return RP[RP.length - 1][1] };
  function cv(id) { const c = $(id), r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); c.width = r.width * d; c.height = r.height * d; const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return [x, r] }
  function drawR(S) {
    const [x, r] = cv('cR'), k = S.lvl === 'obe' ? .5 : 1, L = 30, Tp = 6, B = 16, W = r.width - L - 4, H = r.height - Tp - B, m = k < 1 ? 2.4 : 4.8;
    const X = f => L + Math.log(f / 0.5) / Math.log(100) * W, Y = v => Tp + H - Math.min(v, m) / m * H;
    x.font = '10px Inter'; x.fillStyle = (getComputedStyle(document.body).getPropertyValue('--mute').trim()||'#8a929a'); x.strokeStyle = (getComputedStyle(document.body).getPropertyValue('--line').trim()||'#e3e6ea'); x.lineWidth = 1; x.textAlign = 'right'; x.textBaseline = 'middle';
    for (let v = 0; v <= m + 1e-9; v += m / 3) { x.beginPath(); x.moveTo(L, Y(v)); x.lineTo(L + W, Y(v)); x.stroke(); x.fillText(v ? (+v.toFixed(1)) + ' g' : '0', L - 4, Y(v)) }
    x.textAlign = 'center'; x.textBaseline = 'top'; for (const f of [0.5, 1, 5, 10, 50]) x.fillText(f + (f == 50 ? ' Hz' : ''), Math.min(X(f), L + W - 12), Tp + H + 3);
    x.setLineDash([4, 3]); x.strokeStyle = (getComputedStyle(document.body).getPropertyValue('--ink').trim()||'#16181b'); x.lineWidth = 1.4; x.beginPath(); for (let i = 0; i <= 80; i++) { const f = 0.5 * Math.pow(100, i / 80); i ? x.lineTo(X(f), Y(frs(f) * k)) : x.moveTo(X(f), Y(frs(f) * k)) } x.stroke(); x.setLineDash([]);
    if (!S.shaking && !S.final) return; const FR = Cabinet.FR, G = S.G;
    for (const [a, col] of [[S.SY.mx, '#3f6fb5'], [S.SX.mx, '#c8553d']]) { x.strokeStyle = col; x.lineWidth = 1.8; x.beginPath(); FR.forEach((f, j) => { j ? x.lineTo(X(f), Y(a[j] / G)) : x.moveTo(X(f), Y(a[j] / G)) }); x.stroke() }
  }
  function drawT(S) {
    const [x, r] = cv('cT'), L = 30, W = r.width - L - 4, H = r.height - 14, mid = 7 + H / 2;
    x.font = '10px Inter'; x.fillStyle = (getComputedStyle(document.body).getPropertyValue('--mute').trim()||'#8a929a'); x.strokeStyle = (getComputedStyle(document.body).getPropertyValue('--line').trim()||'#e3e6ea'); x.lineWidth = 1; x.textAlign = 'right'; x.textBaseline = 'middle';
    let A, B, m = .5;
    if (S.final) { const X = FRSREC.x, pk = Math.max(...X.map(Math.abs)); let e = X.length - 1; while (e > 0 && Math.abs(X[e]) < .03 * pk) e--; A = X.slice(0, e + 1).filter((_, i) => i % 4 === 0); B = null; $('thL').textContent = T.thAll }
    else { const n = 240; A = []; B = []; for (let i = 0; i < n; i++) { const j = (S.hI - n + i + S.HN) % S.HN; A.push(S.shaking ? S.hG[j] : 0); B.push(S.shaking ? S.hT[j] : 0) } $('thL').textContent = T.thLive }
    for (const v of A) m = Math.max(m, Math.abs(v)); if (B) for (const v of B) m = Math.max(m, Math.abs(v)); m = Math.ceil(m);
    for (const v of [-m, 0, m]) { const y = mid - v / m * H / 2; x.beginPath(); x.moveTo(L, y); x.lineTo(L + W, y); x.stroke(); x.fillText(v ? v + ' g' : '0', L - 4, y) }
    const line = (a, col, lw) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); a.forEach((v, i) => { const px = L + i / (a.length - 1) * W, py = mid - v / m * H / 2; i ? x.lineTo(px, py) : x.moveTo(px, py) }); x.stroke() };
    line(A, '#9aa3ab', 1.1); if (B) line(B, '#c8553d', 1.4);
  }

  /* 3D 장면: 화면 폭에 따라 카메라 위치·확대 */
  let last = 0, S0 = null;
  const LO = { offset: [-0.08, 0.16], minAsp: 0, uz: 1, onTick: null };
  const lay = () => { const m = innerWidth <= 1024; LO.offset = m ? [0, innerWidth <= 700 ? 0.06 : 0.02] : [-0.08, 0.16]; LO.minAsp = m ? 1.25 : 0; LO.zoom = m ? (innerWidth <= 700 ? .72 : .88) : 1 };
  lay(); addEventListener('resize', lay);
  const Z = document.querySelectorAll('.zoom button');
  Z[0].onclick = () => LO.uz = Math.max(.55, LO.uz / 1.2); Z[1].onclick = () => LO.uz = Math.min(1.7, LO.uz * 1.2);
  Z[2].onclick = () => S0 && S0.restart(); Z[3].onclick = () => { LO.uz = 1; S0 && S0.resetView && S0.resetView() };
  LO.onTick = S => {
    S0 = S; const n = performance.now(); if (n - last < 120 && window.__LT === undefined) return; last = n;
    const st = S.stage, G = S.G, shaking = S.shaking, sweep = st === 2;
    T.steps.forEach((_, i) => { $('st' + i).className = 'st' + (i < st ? ' done' : i === st ? ' now' : '') });
    $('prog').style.width = (86 * st / 6) + '%';
    [...$('mSeg').children].forEach((e, i) => e.className = i < st ? 'done' : i === st ? 'now' : '');
    $('mStep').textContent = (st + 1) + '/7'; $('mName').textContent = T.steps[st][1];
    const L = { pwr: 1, hyd: st >= 2 && st <= 4, daq: S.t >= S.WIRE[0] && S.t < S.WIRE[1], run: shaking || sweep };
    document.querySelectorAll('.leds span').forEach(e => { const k = e.dataset.k; e.className = (L[k] ? 'on' : '') + (k === 'run' && L[k] ? ' blink' : '') });
    const pc = 'pill' + (shaking || sweep ? ' run' : ''), pt = shaking ? T.shake + S.lvl.toUpperCase() : sweep ? T.rs : st < 2 ? T.inst : T.done;
    for (const id of ['pill', 'pill2']) { $(id).className = pc; $(id).textContent = pt }
    $('sD').textContent = (shaking ? S.dTop : S.final ? S.peakD : 0).toFixed(2) + ' mm' + (S.final ? T.mx : '');
    const TE = S.TE, tt = S.t, now = st === 0 ? (tt < 5 ? T.now[0] : S.insp ? T.spec : T.fork) : st === 1 ? (tt >= S.BOLT[0] ? (tt >= 31 ? T.wire : T.bolt) : S.where === 'ground' ? T.rig : tt < 20.5 ? T.weigh : T.hoist) : st === 6 && tt < S.UNB[1] ? (tt < S.UNB[0] + 5.4 ? T.unwire : T.unbolt) : st === 5 ? T.ev[tt < TE + 2 ? 0 : tt < TE + 5 ? 1 : tt < TE + 9.6 ? 2 : 3] : T.now[st];
    $('tNow').textContent = now; $('mNow').textContent = now;
    /* 판정: TRS ≥ FRS 는 시험 입력 조건, 합격은 DBE 전·중·후 기능 정상 + 시험 후 육안검사 이상 없음 */
    const t = S.t, ok = (id, v, on) => { $(id).textContent = v; $(id).parentNode.classList.toggle('on', !!on) };
    let p = 0;
    if (shaking || S.final) {
      const k = S.lvl === 'obe' ? .5 : 1; let n = 0; Cabinet.FR.forEach((f, j) => { if (Math.min(S.SX.mx[j], S.SY.mx[j]) / G >= frs(f) * k) n++ });
      p = Math.round(n / Cabinet.FR.length * 100);
      $('sA').textContent = (S.peakG > 0.01 ? S.peakT / S.peakG : 0).toFixed(2) + '×';
    } else $('sA').textContent = '0.00×';
    const fnDone = st === 6 || (st === 5 && t >= TE + 5), inDone = st === 6 || (st === 5 && t >= TE + 9.6);
    ok('v1', S.final ? (p === 100 ? T.env : p + '%') : shaking ? T.now1 + p + '%' : '—', S.final && p === 100);
    ok('v2', fnDone ? T.fnOk : st === 5 ? T.chk : st >= 2 ? T.mon : '—', fnDone);
    ok('v3', inDone ? T.inOk : st === 5 && t >= TE + 5 ? T.insp : st === 5 ? T.next : '—', inDone);
    const pass = inDone && p === 100;
    $('vd').textContent = pass ? T.pass : st === 5 ? T.evaluating : st >= 2 && st <= 4 ? T.testing : '—';
    $('vd').parentNode.classList.toggle('on', pass);
    drawR(S); drawT(S);
  };
  setLang(LANG);
  try { Lab.mount($('v3d'), LO) } catch (e) { document.body.classList.add('no3d'); console.warn(e) }
})();
