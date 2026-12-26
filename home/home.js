/* leesunghyung.com 홈 화면 동작 (index.html·KO-Home.html 공용)
   - 3D 시험장(lab.js) 상태를 받아 단계·LED·그래프를 갱신합니다.
   - 메뉴(☰)·검색·탭·확대 버튼을 처리합니다.
   - 계산은 모두 브라우저 안의 알고리즘(Newmark 적분)이며, 외부 서버·AI를 쓰지 않습니다. */
(function () {
  const $ = id => document.getElementById(id);
  let LANG = document.documentElement.lang || 'en', KO = LANG === 'ko', T;
  const TT = { ko: {
    steps: [['⇣', '입고'], ['⛟', '설치'], ['∿', 'Resonance search'], ['O', 'OBE'], ['S', 'SSE'], ['✓', '판정'], ['⇡', '반출']],
    now: ['시료 입고', '', '고유진동수 확인 (sine sweep)', '운전기준지진(OBE), FRS의 ½ · 실제 시험은 5회', '안전정지지진(SSE), 목표 FRS', '', '시료 반출'],
    ev: ['TRS가 FRS를 감싸는지 확인합니다 (시험 입력 조건)', '기능 확인: 시험 전·중·후 신호 이상·채터링이 없었는지 봅니다', '시험 후 육안검사: 볼트 풀림·손상을 확인합니다', '기능 정상 · 구조 건전성 이상 없음 → 합격'],
    fork: '시료 하역', spec: '시료 검사: 도면 대조, 볼트 수·크기 확인', rig: '인양 준비 (슬링 체결)', weigh: '인양 중 무게 측정', hoist: '내진테이블에 설치',
    bolt: '앵커 볼트 체결 (규정 토크)', wire: '계측 준비: 가속도계·기능 감시 신호 연결', unwire: '계측 장비 분리', unbolt: '앵커 볼트 해체',
    wait: '● 대기', inst: '● 설치 중', rs: '● Resonance search', shake: '● 가진 중 · ', done: '● 시험 완료',
    none: '찾는 페이지가 없습니다'
  }, en: {
    steps: [['⇣', 'Receiving'], ['⛟', 'Installation'], ['∿', 'Resonance search'], ['O', 'OBE'], ['S', 'SSE'], ['✓', 'Evaluation'], ['⇡', 'Shipping']],
    now: ['Specimen receiving', '', 'Natural frequency search (sine sweep)', 'Operating basis earthquake, ½ FRS · 5 runs in a real test', 'Safe shutdown earthquake, full FRS', '', 'Specimen shipping'],
    ev: ['Checking that TRS envelops FRS (input requirement)', 'Function check: no signal faults or chatter before, during, after', 'Post-test visual inspection: loose bolts, damage', 'Function normal, structure intact → pass'],
    fork: 'Unloading the specimen', spec: 'Specimen inspection (drawing, bolts)', rig: 'Rigging (slings)', weigh: 'Weighing during lift', hoist: 'Installing on the shake table',
    bolt: 'Anchor bolt torquing', wire: 'Instrumentation hookup', unwire: 'Removing instrumentation', unbolt: 'Removing anchor bolts',
    wait: '● Waiting', inst: '● Installing', rs: '● Resonance search', shake: '● Shaking · ', done: '● Test complete',
    none: 'No matching page'
  } };
  /* 한국어·영어 외 언어: 영어 문구를 home/l10n.js 번역표로 바꿈 (글자가 없는 값은 영어 그대로) */
  const mapT = (v, k) => typeof v === 'string' ? (/[A-Za-z]/.test(v) ? tr(v, k, LANG) : v) : v.map((x, i) => mapT(x, k[i]));
  const getT = l => { if (TT[l]) return TT[l]; const o = {}; for (const k in TT.en) o[k] = mapT(TT.en[k], TT.ko[k]); return o };
  const P = (en, ko) => tr(en, ko, LANG);
  /* 검색에 같이 나오는 Web App */
  const mkApps = () => [
    [P('Weld Moment of Inertia', '용접부 단면2차모멘트'), 'Weld-Moment-of-Inertia.html#block-5'], [P('FFT Analyzer', 'FFT 분석기'), 'FFT-Analyzer.html#webapp'],
    ['Coherence', 'Coherence.html#webapp'], [P('SRS Analysis Transfer', 'SRS 분석'), 'SRS-Analysis-Transfer.html#webapp']];

  /* 메뉴(☰) */
  $('mbtn').onclick = e => { e.stopPropagation(); document.body.classList.toggle('menu') };
  document.addEventListener('click', e => { if (!e.target.closest('.top')) document.body.classList.remove('menu') });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.body.classList.remove('menu'); document.querySelectorAll('.sres').forEach(r => r.classList.remove('show')) } });

  /* 검색: 메뉴에 있는 페이지 이름으로 찾기 */
  let PAGES = [];
  function mkPages() { PAGES = []; const seen = new Set();
  document.querySelectorAll((document.querySelector('.hnav.l-' + LANG) ? '.hnav.l-' + LANG : '.hnav.l-en') + ' a').forEach(a => { const h = a.getAttribute('href'); if (!h || seen.has(h)) return; seen.add(h); const g = a.closest('.dd'); PAGES.push({ name: a.textContent.trim(), grp: g ? g.querySelector('button').textContent.trim() : '', href: h }) });
  mkApps().forEach(p => PAGES.push({ name: p[0] + ' · Web App', grp: 'Web App', href: p[1] })) }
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
    LANG = l; KO = l === 'ko'; T = getT(l); I18N.apply(l);
    document.title = P('Lee Sunghyung · Nuclear Equipment Seismic Qualification', '이성형 · 원자력 기기 내진검증');
    document.querySelectorAll('.search input, .sheet input').forEach(i => i.placeholder = P('Search pages…', '페이지 찾기…'));
    document.querySelectorAll('.zoom button').forEach((b, i) => { if (ZT[i]) { const v = P(ZT[i][0], ZT[i][1]); b.title = v; b.setAttribute('aria-label', v) } });
    mkPages(); mkSteps(); last = 0;
  }
  I18N.picker(setLang);

  /* 3D 장면: 화면 폭에 따라 카메라 위치·확대 */
  let last = 0, S0 = null;
  const LO = { offset: [0, 0.16], minAsp: 0, uz: 1, onTick: null };
  const lay = () => { const m = innerWidth <= 1024; LO.offset = m ? [0, innerWidth <= 700 ? 0.06 : 0.02] : [0, 0.16]; LO.minAsp = m ? 1.25 : 0; LO.zoom = m ? (innerWidth <= 700 ? .72 : .88) : 1 };
  lay(); addEventListener('resize', lay);
  const Z = document.querySelectorAll('.zoom button');
  Z[0].onclick = () => LO.uz = Math.max(.55, LO.uz / 1.2); Z[1].onclick = () => LO.uz = Math.min(1.7, LO.uz * 1.2);
  Z[2].onclick = () => S0 && S0.restart(); Z[3].onclick = () => { LO.uz = 1; S0 && S0.resetView && S0.resetView() };
  LO.onTick = S => {
    S0 = S; const n = performance.now(); if (n - last < 120 && window.__LT === undefined) return; last = n;
    const st = S.stage, shaking = S.shaking, sweep = st === 2;
    T.steps.forEach((_, i) => { $('st' + i).className = 'st' + (i < st ? ' done' : i === st ? ' now' : '') });
    $('prog').style.width = (86 * st / 6) + '%';
    [...$('mSeg').children].forEach((e, i) => e.className = i < st ? 'done' : i === st ? 'now' : '');
    $('mStep').textContent = (st + 1) + '/7'; $('mName').textContent = T.steps[st][1];
    const L = { pwr: 1, hyd: st >= 2 && st <= 4, daq: S.t >= S.WIRE[0] && S.t < S.WIRE[1], run: shaking || sweep };
    document.querySelectorAll('.leds span').forEach(e => { const k = e.dataset.k; e.className = (L[k] ? 'on' : '') + (k === 'run' && L[k] ? ' blink' : '') });
    const pc = 'pill' + (shaking || sweep ? ' run' : ''), pt = shaking ? T.shake + S.lvl.toUpperCase() : sweep ? T.rs : st < 2 ? T.inst : T.done;
    $('pill2').className = pc; $('pill2').textContent = pt;
    const TE = S.TE, tt = S.t, now = st === 0 ? (tt < 5 ? T.now[0] : S.insp ? T.spec : T.fork) : st === 1 ? (tt >= S.BOLT[0] ? (tt >= 31 ? T.wire : T.bolt) : S.where === 'ground' ? T.rig : tt < 20.5 ? T.weigh : T.hoist) : st === 6 && tt < S.UNB[1] ? (tt < S.UNB[0] + 5.4 ? T.unwire : T.unbolt) : st === 5 ? T.ev[tt < TE + 2 ? 0 : tt < TE + 5 ? 1 : tt < TE + 9.6 ? 2 : 3] : T.now[st];
    $('tNow').textContent = now; $('mNow').textContent = now;
  };
  setLang(LANG);
  try { Lab.mount($('v3d'), LO) } catch (e) { document.body.classList.add('no3d'); console.warn(e) }
})();
