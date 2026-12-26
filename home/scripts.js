/* ANSYS 스크립트 페이지: 두 칸 한가운데의 재생 단추를 누르면 그 예제만 한 번 움직임. 왼쪽(기존)은 커서가 하나씩, 오른쪽(지금)은 한 번 눌러 모두.
   data-h: at = 항목마다 커서가 들르는 자리, order = 오른쪽이 켜지는 순서, n = 전체 개수.
   w = 왼쪽을 따로 움직일 때의 단계 [{p: 커서 자리들, on: 켤 항목 번호들, k: 그 단계 뒤의 개수}], wn = 왼쪽 전체 개수(없으면 n) */
(() => {
  const PLAY = { en: 'Play', ko: '재생', zt: '播放', bn: 'চালান', id: 'Putar', ms: 'Main', zh: '播放', ja: '再生', es: 'Reproducir', fr: 'Lire', de: 'Abspielen', vi: 'Phát', hi: 'चलाएँ', ar: 'تشغيل' };
  let cur = null;   /* 지금 움직이는 예제의 멈춤 함수. 한 번에 하나만 움직임 */
  document.querySelectorAll('.sx-s').forEach(s => {
    const H = JSON.parse(s.dataset.h), N = H.order.length, M = H.n, W = H.w || H.at.map((p, i) => ({ p, on: [i], k: (i + 1) * M / N })), WM = H.w && H.wn || M, S = W.length, two = s.querySelector('.sx-two'), [A, B] = s.querySelectorAll('.sx-b');
    if (!B.querySelector('.sx-p svg')) B.querySelector('.sx-p').append(A.querySelector('svg').cloneNode(true));   /* 오른쪽 그림이 따로 없으면 왼쪽과 같은 그림 */
    /* 커서는 그림 위에 따로 겹침: 커서가 움직일 때 그림 전체를 다시 그리지 않아 가벼움 */
    [A, B].forEach(e => { const g = e.querySelector('.hs'), c = g.cloneNode(false); c.classList.add('cur'); c.append(g.querySelector('.hc')); g.after(c) });
    const it = (e, i) => e.querySelector('[data-i="' + i + '"]'), all = e => e.querySelectorAll('.it');
    const set = (e, k, m) => { e.querySelector('.sx-bar i').style.transform = 'scaleX(' + k / m + ')'; e.querySelector('.sx-n').textContent = Math.round(k) + ' / ' + m };
    const mv = (e, p) => e.querySelector('.cur').style.transform = 'translate(' + p[0] / 4.4 + '%,' + p[1] / 2.62 + '%)';
    const clr = e => { all(e).forEach(x => x.classList.remove('on')); set(e, 0, e === A ? WM : M) };
    let t = []; const L = (ms, f) => t.push(setTimeout(f, ms)), D = Math.max(560, Math.min(1500, 12000 / S)), ck = B.querySelector('.ck');
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sx-play';
    btn.setAttribute('aria-label', (PLAY[document.documentElement.lang] || PLAY.en) + ': ' + [...s.querySelectorAll('h3 span')].filter(e => e.offsetWidth).map(e => e.textContent).join(''));
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'; two.append(btn);
    const end = () => { t.splice(0).forEach(clearTimeout); s.classList.remove('run'); if (cur === stop) cur = null };
    const stop = () => { end(); clr(A); clr(B); ck.classList.remove('on') };   /* 도중에 멈추면 처음 모습으로 */
    const run = () => {
      if (cur) cur(); stop(); cur = stop; B.classList.remove('off'); mv(A, W[0].p[0]); mv(B, [300, 200]); s.classList.add('run');
      L(350, () => mv(B, [220, 131])); L(950, () => ck.classList.add('on')); L(2300, () => B.classList.add('off'));
      H.order.forEach((i, k) => L(1100 + k * Math.min(80, 900 / N), () => { it(B, i).classList.add('on'); set(B, (k + 1) * M / N, M) }));
      W.forEach((q, i) => { q.p.forEach((p, k) => L(350 + i * D + k * D * .75 / q.p.length, () => mv(A, p))); L(350 + i * D + D * .82, () => { (q.on || []).forEach(j => it(A, j).classList.add('on')); set(A, q.k, WM) }) });
      L(Math.max(350 + S * D, 2300) + 700, end)   /* 끝나면 완성된 모습 그대로 두고 단추가 다시 나옴 */
    };
    btn.addEventListener('click', run);
    new IntersectionObserver(e => { if (cur === stop && !e[e.length - 1].isIntersecting) stop() }).observe(s)
  });
  /* 다운로드 표에서 Smart Imprint 로 들어오면 접힌 설명을 펼침 */
  const open = () => { const d = document.getElementById('smart-imprint'); if (d && location.hash.length > 1 && (location.hash === '#smart-imprint' || d.querySelector(CSS.escape ? '#' + CSS.escape(location.hash.slice(1)) : 'x'))) { d.open = true; (document.getElementById(location.hash.slice(1)) || d).scrollIntoView() } };
  addEventListener('hashchange', open); open()
})();
