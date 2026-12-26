/* ANSYS 스크립트 페이지: 화면에 보이면 저절로 되풀이. 왼쪽(기존)은 커서가 하나씩, 오른쪽(지금)은 한 번 눌러 모두 */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.sx-s').forEach(s => {
    const H = JSON.parse(s.dataset.h), N = H.at.length, M = H.n, [A, B] = s.querySelectorAll('.sx-b');
    B.querySelector('.sx-p').append(A.querySelector('svg').cloneNode(true));
    const it = (e, i) => e.querySelector('[data-i="' + i + '"]'), all = e => e.querySelectorAll('.it');
    const set = (e, k) => { e.querySelector('.sx-bar i').style.transform = 'scaleX(' + k / N + ')'; e.querySelector('.sx-n').textContent = Math.round(k * M / N) + ' / ' + M };
    const mv = (e, p) => e.querySelector('.hc').style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
    const clr = e => { all(e).forEach(x => x.classList.remove('on')); set(e, 0) };
    if (RM) { [A, B].forEach(e => { all(e).forEach(x => x.classList.add('on')); set(e, N) }); return }
    let t = [], on = false; const L = (ms, f) => t.push(setTimeout(f, ms)), D = Math.max(560, Math.min(1500, 12000 / N)), ck = B.querySelector('.ck');
    const stop = () => t.splice(0).forEach(clearTimeout);
    const run = () => {
      stop(); B.classList.remove('off'); clr(A); clr(B); mv(A, H.at[0][0]); mv(B, [300, 200]); ck.classList.remove('on');
      L(350, () => mv(B, [220, 131])); L(950, () => ck.classList.add('on')); L(2300, () => B.classList.add('off'));
      H.order.forEach((i, k) => L(1100 + k * Math.min(80, 900 / N), () => { it(B, i).classList.add('on'); set(B, k + 1) }));
      H.at.forEach((q, i) => { q.forEach((p, k) => L(350 + i * D + k * D * .75 / q.length, () => mv(A, p))); L(350 + i * D + D * .82, () => { it(A, i).classList.add('on'); set(A, i + 1) }) });
      L(350 + N * D + 2600, run)
    };
    new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v === on) return; on = v; v ? run() : stop() }, { threshold: .35 }).observe(s)
  });
  /* 다운로드 표에서 Smart Imprint 로 들어오면 접힌 설명을 펼침 */
  const open = () => { const d = document.getElementById('smart-imprint'); if (d && location.hash.length > 1 && (location.hash === '#smart-imprint' || d.querySelector(CSS.escape ? '#' + CSS.escape(location.hash.slice(1)) : 'x'))) { d.open = true; (document.getElementById(location.hash.slice(1)) || d).scrollIntoView() } };
  addEventListener('hashchange', open); open()
})();
