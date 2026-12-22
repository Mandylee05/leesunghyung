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
    let S, gui, cur, rip, key, built = '', ov = null;   // ov: 휴대폰에서 위에 두는 전체 화면 {S, gui, cur, rip, box}
    function build() {
      P.small = innerWidth <= 700;
      const l = P.lang() + P.small; if (l === built) return; built = l;
      S = make(P); stage.innerHTML = ''; if (key) key.remove();
      const add = (S, to) => {
        const g = document.createElement('div'); g.className = 'pdg'; g.style.width = S.W + 'px'; g.style.height = S.H + 'px';
        g.innerHTML = S.html() + CUR + '<div class="rip"></div><div class="key"></div>'; to.appendChild(g); return g
      };
      gui = add(S, stage); cur = gui.querySelector('.cur'); rip = gui.querySelector('.rip'); key = gui.querySelector('.key');
      view.querySelectorAll('.pd-ov').forEach(e => e.remove()); ov = null; root.classList.toggle('two', !!(P.small && S.follow));
      if (P.small && S.follow) {
        const o = document.createElement('div'); o.className = 'pd-ov'; o.setAttribute('aria-hidden', 'true'); view.appendChild(o);
        const S2 = make(P), g = add(S2, o); ov = { S: S2, el: o, gui: g, cur: g.querySelector('.cur'), rip: g.querySelector('.rip'), n: 0 };
        ov.box = document.createElement('div'); ov.box.className = 'pd-box'; o.appendChild(ov.box); S2.mount && S2.mount(g);
      }
      shots = P.small && S.follow ? plan() : [];
      if (ov) view.appendChild(key);   // 크게 보는 칸 아래쪽에 고정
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
      else { stage.style.left = stage.style.top = '0px'; view.style.height = Math.round(S.H * k) + (follow() ? GAP + MAG : 0) + 'px'; cam(true) }
      if (ov) { ov.gui.style.transform = `scale(${k})`; ov.el.style.height = Math.round(S.H * k) + 'px' }
    }
    /* 커서 위치: [시각, x, y] 표 사이를 부드럽게 */
    function cursorAt(t) {
      const K = S.cursor; if (t <= K[0][0]) return K[0];
      for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = P.ease((t - a[0]) / (b[0] - a[0])); return [t, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u] } }
      return K[K.length - 1];
    }
    /* 휴대폰에서 follow 장면(Workbench, 프로그램 페이지): 위에는 전체 화면을 그대로 두고, 아래 칸에 누르는 자리를 크게 보여 줌.
       확대·축소가 되풀이되면 어지러우므로 아래 칸의 배율은 고정(S.zoom)이고 천천히 옆으로만 옮김. 위쪽 네모 = 아래 칸이 보여 주는 자리.
       plan() 이 장면을 만들 때 한 번 [옮기는 시각, 왼쪽, 위] 표를 만듦. 누를 자리가 이미 보이면 옮기지 않고,
       STAY 초도 못 머물 자리는 건너뜀(그동안은 위 전체 화면에서 보임) */
    let K0 = 1, FULL = false, camKey = '', shots = [];
    const MAG = 270, GAP = 6, STAY = 2.4, follow = () => P.small && !FULL && S.follow, zoom = () => S.zoom || 2.3, rate = () => follow() && S.rate || 1;   // rate: 휴대폰에서만 천천히 재생
    function plan() {
      const r = S.rate || 1, k = (view.clientWidth || 340) / S.W * zoom(), vw = S.W / zoom(), vh = Math.min(S.H, MAG / k), M = 45, clicks = S.clicks.map(c => c[0]);
      /* 볼 자리 [시작, 끝, x, y]. 글자를 치는 키(\, Enter)는 커서가 비켜나 있으므로 마지막으로 누른 자리 */
      const at = (a, b, s) => { const c = cursorAt(s); return [a, b, c[1], c[2]] };
      let F = [...clicks.map(c => at(c, c, c)), ...(S.keys || []).map(k => at(k[0], k[1], /\+|Delete/.test(k[2]) ? k[0] : Math.max(0, ...clicks.filter(c => c < k[0]))))].sort((a, b) => a[0] - b[0]);
      for (;;) {
        const out = []; let v = null, end = 0;
        F.forEach((f, i) => {
          if (!v || f[2] < v[0] + M || f[2] > v[0] + vw - M || f[3] < v[1] + M * .5 || f[3] > v[1] + vh - M * .5) {
            /* 이어서 누를 자리들을 한 칸에 들어가는 만큼 묶어 가운데에 둠 */
            let x0 = f[2], x1 = f[2], y0 = f[3], y1 = f[3];
            for (let j = i + 1; j < F.length; j++) {
              const a = Math.min(x0, F[j][2]), b = Math.max(x1, F[j][2]), c = Math.min(y0, F[j][3]), d = Math.max(y1, F[j][3]);
              if (b - a > vw - 2 * M || d - c > vh - M) break;
              x0 = a; x1 = b; y0 = c; y1 = d;
            }
            v = [P.clamp((x0 + x1 - vw) / 2, 0, S.W - vw), P.clamp((y0 + y1 - vh) / 2, 0, S.H - vh)];
            out.push([out.length ? Math.max(end + .3 * r, f[0] - 1.4 * r) : 0, v[0], v[1], i]);
          }
          end = Math.max(end, f[1]);
        });
        /* 너무 짧은 자리가 있으면 앞뒤 중 누르는 일이 적은 쪽을 빼고 다시 계산 */
        const q = out.findIndex((s, n) => n < out.length - 1 && out[n + 1][0] - s[0] < STAY * r);
        if (q < 0) return out;
        const a = out[q][3], b = out[q + 1][3], e = q + 2 < out.length ? out[q + 2][3] : F.length, one = b - a <= e - b;
        F = F.filter((_, i) => one ? i < a || i >= b : i < b || i >= e);
      }
    }
    function cam(now) {
      if (!follow() || !shots.length) return;
      let s = shots[0]; for (const q of shots) if (t >= q[0]) s = q;
      const k = K0 * zoom(), top = Math.round(S.H * K0) + GAP, tf = `translate(${(-s[1] * k).toFixed(1)}px,${(-s[2] * k).toFixed(1)}px) scale(${k.toFixed(4)})`;
      if (tf === camKey) return;
      const tr = now || !camKey ? 'none' : 'transform 1.2s cubic-bezier(.45,0,.25,1)'; camKey = tf;
      stage.style.top = top + 'px';
      stage.style.transition = ov.box.style.transition = tr; stage.style.transform = tf;
      ov.box.style.width = S.W * K0 / zoom() + 'px'; ov.box.style.height = Math.min(S.H * K0, MAG / zoom()) + 'px';
      ov.box.style.transform = `translate(${(s[1] * K0).toFixed(1)}px,${(s[2] * K0).toFixed(1)}px)`;
    }
    let t = 0, playing = true, seen = false, last = 0, capOn = -1;
    /* 화면 하나 그리기: 장면 + 커서 + 클릭 물결 + 누른 단추 잠깐 파랗게 */
    function paint(S, gui, cur, rip) {
      S.render(t, gui);
      const c = cursorAt(t); cur.style.transform = `translate(${c[1] - 2}px,${c[2] - 2}px)`;
      let r = 0; gui.querySelectorAll('.press').forEach(e => e.classList.remove('press'));
      for (const k of S.clicks) { const d = t - k[0]; if (d >= 0 && d < .45) { const p = cursorAt(k[0]); rip.style.left = p[1] + 'px'; rip.style.top = p[2] + 'px'; r = 1 - d / .45; rip.style.transform = `scale(${.4 + d * 2.2})`; if (k[1] && d < .2) { const e = gui.querySelector(k[1]); e && e.classList.add('press') } } }
      rip.style.opacity = r;
    }
    function draw(force) {
      paint(S, gui, cur, rip); cam();
      if (ov && !FULL && (force || ++ov.n % 2)) paint(ov.S, ov.gui, ov.cur, ov.rip);   // 전체 화면은 두 번에 한 번만 그려 부담을 줄임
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
      if (playing && seen && !document.hidden) { t = S.step ? S.step(t, dt) : t + dt * rate(); if (t >= S.T) t = 0; draw() }   // 장면이 step 을 주면 시간 진행을 장면이 정함(직접 해보기 기다림)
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
