/* 프로그램 화면 재생(애니메이션) 공용 엔진. 외부 서버·AI 없이 브라우저 안에서만 동작합니다.
   페이지의 <section class="pd" data-demo="fft"> 를 찾아, home/pdemo-<이름>.js 에 등록된 장면을 15~20초 동안 반복 재생합니다.
   - 장면(scene)은 가상 크기(W×H px) 화면을 만들고, render(t) 로 t초 때 모습을 그립니다(시간만 알면 같은 그림 → 단계 클릭으로 바로 이동 가능)
   - 커서 이동(cursor), 클릭(clicks), 단축키 표시(keys)는 표로 적으면 엔진이 그립니다
   - 자막(.pd-cap data-t0 data-t1)과 단계 동그라미(.pd-st data-t0)는 페이지 HTML 에 14개 언어로 들어 있고, 여기서는 켜고 끄기만 합니다
   - 화면에 보일 때만 재생, ⏸/▶ ⟲ ⛶ 단추, 동작 줄이기 설정이면 멈춘 채 결과 화면을 보여 줍니다 */
(function () {
  const P = window.PDEMO = window.PDEMO || { scenes: {} };
  P.register = (name, fn) => { P.scenes[name] = fn };
  P.clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  P.ease = u => { u = P.clamp(u, 0, 1); return u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u) };
  P.span = (t, a, b) => P.clamp((t - a) / (b - a), 0, 1);
  P.lang = () => { const l = document.documentElement.lang || 'en'; return l };
  P.L = (en, ko) => P.lang() === 'ko' ? ko : en;   // 프로그램 화면 안 글자: 한국어 화면이면 실제 프로그램처럼 한국어, 그 밖엔 영어

  const CUR = '<svg class="cur" viewBox="0 0 22 30"><path d="M2 2v22l6-5.5 4 9 3.6-1.6-4-8.8H20z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  function init(root) {
    const make = P.scenes[root.dataset.demo]; if (!make) return;
    const view = root.querySelector('.pd-view'), stage = root.querySelector('.pd-stage');
    const caps = [...root.querySelectorAll('.pd-cap')], sts = [...root.querySelectorAll('.pd-st')];
    const prog = root.querySelector('.pd-prog'), tEl = root.querySelector('.pd-time');
    const bPlay = root.querySelector('[data-a=play]'), bFull = root.querySelector('[data-a=full]');
    const END = parseFloat(root.dataset.end || '1e9');
    let S, gui, cur, rip, key, built = '';
    function build() {
      P.small = innerWidth <= 700;
      const l = P.lang() + P.small; if (l === built) return; built = l;
      S = make(P); stage.innerHTML = ''; if (key) key.remove();
      gui = document.createElement('div'); gui.className = 'pdg'; gui.style.width = S.W + 'px'; gui.style.height = S.H + 'px';
      gui.innerHTML = S.html() + CUR + '<div class="rip"></div><div class="key"></div>';
      stage.appendChild(gui); cur = gui.querySelector('.cur'); rip = gui.querySelector('.rip'); key = gui.querySelector('.key');
      /* 확대할 때 [시작, 끝, 배율, 자리를 읽을 시각]. 붙여넣기·지우기·입력은 빈 칸이 넓어서 조금만 확대해 둘레도 보이게(바로 앞 클릭도 같은 배율).
         글자를 치는 키(\, Enter)는 커서가 비켜나 있으므로 마지막으로 누른 자리를 봄 */
      const ks = (S.keys || []).map(k => [k[0], k[1], / C$|Click/.test(k[2]) ? Z : Z2, /\+|Delete/.test(k[2]) ? k[0] : Math.max(0, ...S.clicks.map(c => c[0]).filter(c => c < k[0]))]);
      foci = [...S.clicks.map(c => { const k = ks.find(k => k[2] === Z2 && k[0] > c[0] - .3 && k[0] < c[0] + 1); return [c[0], c[0], k ? Z2 : Z, c[0]] }), ...ks].sort((a, b) => a[0] - b[0]);
      if (P.small && S.follow) view.appendChild(key);   // 확대해도 단축키 표시는 화면 안에 남게
      S.mount && S.mount(gui); fit(); draw(true);
    }
    /* 크기 맞추기: 카드 폭(크게 보기면 화면 전체)에 맞춰 줄이기 */
    function fit() {
      if (!S) return;
      const full = root.classList.contains('full');
      const w = view.clientWidth, h = full ? view.clientHeight : 1e9, k = Math.min(w / S.W, h / S.H);
      K0 = k; FULL = full;
      stage.style.transition = 'none'; stage.style.transform = `scale(${k})`; camKey = '';
      if (full) { stage.style.left = (w - S.W * k) / 2 + 'px'; stage.style.top = (view.clientHeight - S.H * k) / 2 + 'px'; view.style.height = '' }
      else { stage.style.left = stage.style.top = '0px'; view.style.height = Math.round(S.H * k * (follow() ? 1.35 : 1)) + 'px'; cam(true) }
    }
    /* 커서 위치: [시각, x, y] 표 사이를 부드럽게 */
    function cursorAt(t) {
      const K = S.cursor; if (t <= K[0][0]) return K[0];
      for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = P.ease((t - a[0]) / (b[0] - a[0])); return [t, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u] } }
      return K[K.length - 1];
    }
    /* 휴대폰에서 follow 장면(Workbench, 프로그램 페이지): 누르거나 단축키를 쓰기 직전부터 직후까지 그 자리를 확대하고, 그 밖에는 전체 화면을 보여 줌.
       확대 중심은 움직이는 커서가 아니라 누를 자리라서 화면이 흔들리지 않음 */
    let K0 = 1, FULL = false, camKey = '', foci = [];
    const Z = 2.5, Z2 = 1.6, PRE = 1.3, POST = .3, follow = () => P.small && !FULL && S.follow;
    function cam(now) {
      if (!follow()) return;
      const c = foci.find(c => c[1] >= t - POST), z = c && c[0] <= t + PRE ? c[2] : 1;
      const w = view.clientWidth, h = Math.round(S.H * K0 * 1.35), k = K0 * z, a = z > 1 ? cursorAt(c[3]) : [0, 0, 0];
      const x = z > 1 ? P.clamp(w / 2 - a[1] * k, w - S.W * k, 0) : 0, y = z > 1 ? P.clamp(h / 2 - a[2] * k, h - S.H * k, 0) : (h - S.H * k) / 2;
      const tf = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(4)})`;
      if (tf === camKey) return;
      stage.style.transition = now || !camKey ? 'none' : 'transform .6s cubic-bezier(.4,0,.2,1)'; camKey = tf;
      stage.style.transform = tf;
    }
    let t = 0, playing = true, seen = false, last = 0, capOn = -1;
    function draw(force) {
      S.render(t, gui);
      cam(); const c = cursorAt(t); cur.style.transform = `translate(${c[1] - 2}px,${c[2] - 2}px)`;
      /* 클릭: 물결 + 누른 단추 잠깐 파랗게 */
      let r = 0; gui.querySelectorAll('.press').forEach(e => e.classList.remove('press'));
      for (const k of S.clicks) { const d = t - k[0]; if (d >= 0 && d < .45) { const p = cursorAt(k[0]); rip.style.left = p[1] + 'px'; rip.style.top = p[2] + 'px'; r = 1 - d / .45; rip.style.transform = `scale(${.4 + d * 2.2})`; if (k[1] && d < .2) { const e = gui.querySelector(k[1]); e && e.classList.add('press') } } }
      rip.style.opacity = r;
      /* 단축키 */
      let kk = null; for (const k of S.keys || []) if (t >= k[0] && t < k[1]) kk = k;
      if (kk) { key.innerHTML = kk[2].split('+').map(s => '<kbd>' + s.trim() + '</kbd>').join('+'); key.style.opacity = Math.min(1, (t - kk[0]) * 6, (kk[1] - t) * 6) } else key.style.opacity = 0;
      /* 자막·단계 */
      let ci = -1; caps.forEach((e, i) => { if (t >= +e.dataset.t0 && t < +e.dataset.t1) ci = i });
      if (ci !== capOn || force) { caps.forEach((e, i) => e.classList.toggle('on', i === ci)); capOn = ci }
      let si = -1; sts.forEach((e, i) => { if (t >= +e.dataset.t0) si = i });
      const all = t >= END;
      sts.forEach((e, i) => { e.classList.toggle('done', i < si || all); e.classList.toggle('now', i === si && !all) });
      const n = sts.length; if (prog) prog.style.width = n > 1 ? `calc(${(all ? n - 1 : Math.max(si, 0)) / n * 100}%)` : '0';
      if (tEl) tEl.textContent = fmt(t) + ' / ' + fmt(S.T);
    }
    function setPlay(on) { playing = on; root.classList.toggle('run', on && seen); if (bPlay) { bPlay.textContent = on ? '❚❚' : '▶'; bPlay.setAttribute('aria-label', on ? 'Pause' : 'Play') } }
    function tick(now) {
      const dt = Math.min(.1, (now - last) / 1000 || 0); last = now;
      if (playing && seen && !document.hidden) { t = S.step ? S.step(t, dt) : t + dt; if (t >= S.T) t = 0; draw() }   // 장면이 step 을 주면 시간 진행을 장면이 정함(직접 해보기 기다림)
      requestAnimationFrame(tick);
    }
    build();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { t = S.poster || 0; playing = false; draw(true) }
    setPlay(playing);
    new IntersectionObserver(es => { seen = es[0].isIntersecting; root.classList.toggle('run', playing && seen) }, { threshold: .25 }).observe(view);
    new ResizeObserver(fit).observe(view);
    new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (bPlay) bPlay.onclick = e => { e.stopPropagation(); setPlay(!playing) };
    view.onclick = () => setPlay(!playing);
    const rs = root.querySelector('[data-a=restart]'); if (rs) rs.onclick = e => { e.stopPropagation(); t = 0; draw(true); setPlay(true) };
    sts.forEach(e => e.onclick = () => { t = parseFloat(e.dataset.jump || e.dataset.t0); draw(true); setPlay(true) });
    const full = on => { root.classList.toggle('full', on); document.body.classList.toggle('pd-lock', on); if (bFull) bFull.textContent = on ? '✕' : '⛶'; fit() };
    if (bFull) bFull.onclick = e => { e.stopPropagation(); full(!root.classList.contains('full')) };
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('full')) full(false) });
    root.pdSeek = s => { t = s; draw(true); setPlay(false) };   // 화면 확인용(스크린샷 스크립트)
    requestAnimationFrame(n => { last = n; tick(n) });
  }
  const go = () => document.querySelectorAll('.pd[data-demo]').forEach(init);
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
