/* 홈: '내진시험 | 내진해석' 전환 (index.html)
   - 내진해석을 고르면 tools/seismic-analysis-sim/ 화면(해석 프로그램 모양 학습용 모사)을 iframe 으로 띄웁니다.
   - 그 화면이 보내는 단계(0~8)를 받아 해석 순서 LED, 요약 카드, FRS 그래프를 갱신합니다.
   - 값은 tools/seismic-analysis-sim/rs.json (가상 캐비닛, 학습용 예시). 외부 서버·AI 없음 */
(function () {
  const $ = id => document.getElementById(id), B = document.body, SIMURL = 'tools/seismic-analysis-sim/index.html';
  if (!$('vana')) return;
  const SYM = ['✎', '◇', '▦', '⊥', '∿', '▤', 'Σ', 'σ', '✓'];
  const NAME = {
    en: ['Drawing', '3D model', 'Mesh', 'Supports', 'Modal', 'RRS input', 'Response spectrum', 'Stress', 'Evaluation'],
    ko: ['도면', '3D 형상', 'Mesh', '경계조건', 'Modal 해석', 'RRS 입력', '응답스펙트럼', '응력', '판정'],
    zh: ['图纸', '三维模型', 'Mesh', '边界条件', 'Modal 分析', 'RRS 输入', '响应谱分析', '应力', '判定'],
    ja: ['図面', '3D形状', 'Mesh', '境界条件', 'Modal解析', 'RRS入力', '応答スペクトル', '応力', '判定'],
    es: ['Plano', 'Modelo 3D', 'Mesh', 'Apoyos', 'Modal', 'Entrada RRS', 'Espectro de respuesta', 'Tensiones', 'Evaluación'],
    fr: ['Plan', 'Modèle 3D', 'Mesh', 'Appuis', 'Modal', 'Entrée RRS', 'Spectre de réponse', 'Contraintes', 'Évaluation'],
    de: ['Zeichnung', '3D-Modell', 'Mesh', 'Lagerung', 'Modal', 'RRS-Eingabe', 'Antwortspektrum', 'Spannungen', 'Bewertung'],
    vi: ['Bản vẽ', 'Mô hình 3D', 'Mesh', 'Điều kiện biên', 'Modal', 'Nhập RRS', 'Phổ phản ứng', 'Ứng suất', 'Đánh giá'],
    hi: ['ड्रॉइंग', '3D मॉडल', 'Mesh', 'सीमा शर्तें', 'Modal', 'RRS इनपुट', 'रिस्पॉन्स स्पेक्ट्रम', 'प्रतिबल', 'मूल्यांकन'],
    ar: ['المخطط', 'نموذج ثلاثي الأبعاد', 'Mesh', 'شروط الحدود', 'Modal', 'إدخال RRS', 'طيف الاستجابة', 'الإجهادات', 'التقييم'],
    bn: ['ড্রয়িং', '3D মডেল', 'Mesh', 'বাউন্ডারি কন্ডিশন', 'Modal', 'RRS ইনপুট', 'রেসপন্স স্পেকট্রাম', 'স্ট্রেস', 'মূল্যায়ন'],
    id: ['Gambar', 'Model 3D', 'Mesh', 'Kondisi batas', 'Modal', 'Input RRS', 'Spektrum respons', 'Tegangan', 'Evaluasi'],
    zt: ['圖面', '3D 模型', 'Mesh', '邊界條件', 'Modal 分析', 'RRS 輸入', '反應譜分析', '應力', '判定'],
    ms: ['Lukisan', 'Model 3D', 'Mesh', 'Keadaan sempadan', 'Modal', 'Input RRS', 'Spektrum sambutan', 'Tegasan', 'Penilaian']
  };
  const W = {
    pass: { en: 'Pass', ko: '합격', zh: '合格', ja: '合格', es: 'Aprobado', fr: 'Conforme', de: 'Bestanden', vi: 'Đạt', hi: 'पास', ar: 'مقبول', bn: 'উত্তীর্ণ', id: 'Lulus', ms: 'Lulus', zt: '合格' },
    run: { en: 'solving', ko: '계산 중', zh: '计算中', ja: '計算中', es: 'calculando', fr: 'calcul', de: 'Berechnung', vi: 'đang tính', hi: 'गणना जारी', ar: 'قيد الحساب', bn: 'গণনা চলছে', id: 'menghitung', ms: 'mengira', zt: '計算中' },
    eval: { en: 'evaluating', ko: '판정 중', zh: '判定中', ja: '判定中', es: 'evaluando', fr: 'évaluation', de: 'Bewertung', vi: 'đang đánh giá', hi: 'मूल्यांकन जारी', ar: 'قيد التقييم', bn: 'মূল্যায়ন চলছে', id: 'mengevaluasi', ms: 'menilai', zt: '判定中' },
    modes: { en: ' modes', ko: '개 모드', zh: ' 个模态', ja: ' モード', es: ' modos', fr: ' modes', de: ' Moden', vi: ' mode', hi: ' मोड', ar: ' أنماط', bn: ' টি মোড', id: ' mode', ms: ' mod', zt: ' 個振態' }
  };
  const lang = () => { const l = document.documentElement.lang || 'en'; return NAME[l] ? l : 'en' };
  const w = k => W[k][lang()] || W[k].en;
  let RS = null, I = 0, CAP = '', DONE = false, loaded = false;
  fetch('tools/seismic-analysis-sim/rs.json').then(r => r.json()).then(j => { RS = j; paint() }).catch(() => {});
  const ifr = $('aif'), post = m => { try { ifr.contentWindow && ifr.contentWindow.postMessage(Object.assign({ src: 'home' }, m), '*') } catch (e) {} };

  /* 단계 표시 */
  $('aSeg').innerHTML = '<i></i>'.repeat(9);
  function mkSteps() { const n = NAME[lang()]; $('asteps').querySelectorAll('.st').forEach(e => e.remove()); $('asteps').insertAdjacentHTML('beforeend', n.map((s, i) => `<div class="st" id="ast${i}"><i>${SYM[i]}</i>${s}</div>`).join('')) }
  function paint() {
    const n = NAME[lang()];
    n.forEach((_, k) => { const e = $('ast' + k); if (e) e.className = 'st' + (k < I || (DONE && k === I) ? ' done' : k === I ? ' now' : '') });
    $('aprog').style.width = (89 * I / 8) + '%';
    B.classList.toggle('adraw', I === 0 && B.classList.contains('ana'));   // 도면 단계: 오른쪽 카드를 살짝 뒤로 (home.css)
    [...$('aSeg').children].forEach((e, k) => e.className = k < I ? 'done' : k === I ? 'now' : '');
    $('aStep').textContent = (I + 1) + '/9'; $('aName').textContent = n[I]; $('aNow').textContent = CAP; $('aNow2').textContent = CAP;
    const ok = (id, v, on) => { $(id).textContent = v; $(id).parentNode.classList.toggle('on', !!on) };
    if (RS) {
      const m1 = RS.modes[0], sf = Math.min(...RS.parts.map(p => Math.min(p[5], p[7] ?? p[5]))), bsf = Math.min(RS.bolt.sf, RS.bolt.obe ? RS.bolt.obe.sf : 99);   // 안전율 = 허용응력 ÷ 계산응력 (OBE·SSE 중 작은 값)
      $('aF1').textContent = I >= 4 ? m1[1].toFixed(2) + ' Hz X' : '—';
      $('aSm').textContent = I >= 7 ? RS.smax.toFixed(1) + ' MPa' : '—';
      ok('aV1', I > 4 ? RS.modes.length + w('modes') : I === 4 ? w('run') : '—', I > 4);
      ok('aV2', I > 6 ? RS.umax_mm.toFixed(1) + ' mm' : I === 6 ? w('run') : '—', I > 6);
      ok('aV3', I >= 8 ? sf.toFixed(1) : I === 7 ? RS.smax.toFixed(1) + ' MPa' : '—', I >= 8);
      ok('aV4', I >= 8 ? bsf.toFixed(1) : '—', I >= 8);
      $('aVd').textContent = I >= 8 && DONE ? w('pass') : I >= 8 ? w('eval') : '—'; $('aVd').parentNode.classList.toggle('on', I >= 8 && DONE);
    }
    drawR();
  }
  /* 입력 FRS (지붕 ±15 %, 3 %) + 고유진동수 세로선 */
  function drawR() {
    const c = $('aR'); if (!c || !RS || !c.offsetParent) return; const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); if (!r.width) return; c.width = r.width * d; c.height = r.height * d;
    const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0);
    const css = k => getComputedStyle(B).getPropertyValue(k).trim(), L = 30, Tp = 8, Bm = 16, Wd = r.width - L - 4, H = r.height - Tp - Bm, m = 4;
    const X = f => L + Math.log(f / 0.5) / Math.log(100) * Wd, Y = v => Tp + H - Math.min(v, m) / m * H, T = RS.frs;
    const sa = f => { for (let i = 0; i < T.length - 1; i++) { const a = T[i], b = T[i + 1]; if (f <= b[0]) { const u = Math.log(f / a[0]) / Math.log(b[0] / a[0]); return Math.exp(Math.log(a[1]) + u * (Math.log(b[1]) - Math.log(a[1]))) } } return T[T.length - 1][1] };
    x.font = '10px Inter'; x.fillStyle = css('--mute') || '#8a929a'; x.strokeStyle = css('--line') || '#e3e6ea'; x.lineWidth = 1; x.textAlign = 'right'; x.textBaseline = 'middle';
    for (let v = 0; v <= m; v += 2) { x.beginPath(); x.moveTo(L, Y(v)); x.lineTo(L + Wd, Y(v)); x.stroke(); x.fillText(v ? v + ' g' : '0', L - 4, Y(v)) }
    x.textAlign = 'center'; x.textBaseline = 'top'; for (const f of [0.5, 1, 5, 10, 50]) x.fillText(f + (f == 50 ? ' Hz' : ''), Math.min(X(f), L + Wd - 12), Tp + H + 3);
    x.setLineDash([4, 3]); x.strokeStyle = css('--ink') || '#16181b'; x.lineWidth = 1.4; x.beginPath(); for (let i = 0; i <= 80; i++) { const f = 0.5 * Math.pow(100, i / 80); i ? x.lineTo(X(f), Y(sa(f))) : x.moveTo(X(f), Y(sa(f))) } x.stroke(); x.setLineDash([]);
    // RRS OBE = SSE x ½ (예시, 내진시험 화면과 같은 가정)
    x.setLineDash([1.5, 2.5]); x.strokeStyle = '#7d8790'; x.lineWidth = 1.3; x.beginPath(); for (let i = 0; i <= 80; i++) { const f = 0.5 * Math.pow(100, i / 80); i ? x.lineTo(X(f), Y(sa(f) / 2)) : x.moveTo(X(f), Y(sa(f) / 2)) } x.stroke(); x.setLineDash([]);
    x.font = '600 9.5px Inter'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = css('--ink') || '#16181b'; x.fillText('SSE', X(5.6), Y(3.3)); x.fillStyle = '#7d8790'; x.fillText('OBE', X(5.6), Y(1.65)); x.font = '10px Inter';
    if (I < 4) return;
    RS.modes.forEach(md => { const f = md[1], big = Math.max(...md[2]) > 10; x.strokeStyle = big ? '#c8553d' : '#c9cfd6'; x.lineWidth = big ? 1.4 : 1; x.beginPath(); x.moveTo(X(f), Tp); x.lineTo(X(f), Tp + H); x.stroke();
      if (I >= 5) { x.fillStyle = big ? '#c8553d' : '#9aa3ab'; x.beginPath(); x.arc(X(f), Y(sa(f)), big ? 3.4 : 2.4, 0, 7); x.fill() } });
  }
  /* 크기 맞추기: 프로그램 화면을 가상 크기로 그리고 줄여서 보여 줌 */
  /* 크기 맞추기: 프로그램 창을 가상 크기(VW x VH)로 그대로 그리고, 칸에 맞게 줄여서 가운데에 둠 (창 안 요소는 빼지 않음) */
  const VW = 1280, VH = 780, fr = $('vfr');
  function fit() {
    const full = fr.classList.contains('vmax') || document.fullscreenElement === fr || document.webkitFullscreenElement === fr;
    const cw = fr.clientWidth, ch = fr.clientHeight; if (!cw || !ch) return;
    const s = Math.min(full ? 1.2 : 1, cw / VW, ch / VH);   // 창이 최소 VW x VH 는 되게, 남는 쪽은 창을 넓혀 채움
    ifr.style.width = Math.round(cw / s) + 'px'; ifr.style.height = Math.round(ch / s) + 'px'; ifr.style.transform = `scale(${s})`;
    // PC 전체 배경일 때: 프로그램 위에 뜬 카드들의 사각형(프로그램 화면 px)을 보내면, 프로그램이 가리지 않는 가장 넓은 빈 곳 가운데에 모델을 놓음
    const cards = [];
    if (!full && innerWidth > 1024 && B.classList.contains('ana')) {
      const f = ifr.getBoundingClientRect();
      document.querySelectorAll('.top,.hello,.zoom,.vfs,#aside,.tools,#atrack').forEach(e => { const b = e.getBoundingClientRect(); if (b.width && b.height && getComputedStyle(e).display !== 'none') cards.push([(b.left - f.left) / s, (b.top - f.top) / s, (b.right - f.left) / s, (b.bottom - f.top) / s].map(Math.round)) });
    }
    post({ cmd: 'safe', cards });
  }
  /* 크게 보기: 전체 화면(되면 가로로), 안 되면 화면 가득 */
  const fsb = document.createElement('button'); fsb.type = 'button'; fsb.className = 'vfs'; fsb.setAttribute('aria-label', 'Full screen'); fsb.textContent = '⛶'; fr.appendChild(fsb);
  fsb.onclick = () => {
    const on = document.fullscreenElement === fr || document.webkitFullscreenElement === fr || fr.classList.contains('vmax');
    if (on) { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); fr.classList.remove('vmax'); B.classList.remove('vmaxon'); setTimeout(fit, 120); return }
    const rq = fr.requestFullscreen || fr.webkitRequestFullscreen;
    if (rq) { Promise.resolve(rq.call(fr)).then(() => { try { screen.orientation.lock('landscape').catch(() => {}) } catch (e) {} setTimeout(fit, 150) }).catch(() => { fr.classList.add('vmax'); B.classList.add('vmaxon'); fit() }) }
    else { fr.classList.add('vmax'); B.classList.add('vmaxon'); fit() }
  };
  ifr.addEventListener('load', () => setTimeout(fit, 50));
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => setTimeout(fit, 120)));
  /* 전환 */
  function setMode(m, push) {
    const ana = m === 'ana'; B.classList.toggle('ana', ana);
    document.querySelectorAll('.modesw button').forEach(b => { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-selected', b.dataset.m === m) });
    if (ana && !loaded) { loaded = true; ifr.src = SIMURL + '?embed=1&lang=' + lang() }
    post({ cmd: ana ? 'play' : 'pause' });
    if (push) { try { history.replaceState(null, '', location.pathname + location.search + (ana ? '#analysis' : '')) } catch (e) {} }
    requestAnimationFrame(() => { fit(); paint() });
  }
  document.querySelectorAll('.modesw button').forEach(b => b.onclick = () => setMode(b.dataset.m, true));
  /* 확대 카드: 내진해석에서는 확대·축소·다시 재생·처음 시점을 프로그램 3D 화면에 보냄 */
  const zoom = document.querySelector('.zoom');
  if (zoom) zoom.addEventListener('click', e => { if (!B.classList.contains('ana')) return; const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); const k = [...zoom.querySelectorAll('button')].indexOf(b); if (k === 2) { DONE = false; post({ cmd: 'restart' }) } else if (k >= 0) post({ cmd: ['zin', 'zout', '', 'home'][k] }) }, true);
  addEventListener('message', e => { const d = e.data || {}; if (d.src !== 'ana' || e.source !== ifr.contentWindow) return; if (d.i !== I) DONE = false; I = d.i | 0; CAP = d.cap || ''; if (d.done) DONE = true; paint() });
  new MutationObserver(() => { mkSteps(); paint(); post({ lang: lang() }) }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  addEventListener('resize', () => { if (B.classList.contains('ana')) { fit(); drawR() } });
  mkSteps(); paint();
  if (/^#analysis$/.test(location.hash) || /[?&]mode=analysis\b/.test(location.search)) setMode('ana');
})();
