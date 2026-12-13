/* leesunghyung.com 내부 페이지 공용 동작 (E안 스타일)
   메뉴(☰)·검색·언어 전환(14개 언어 드롭다운)·목차 초록 LED(지금 보는 곳)·그림 크게 보기
   외부 서버·AI 없이 브라우저 안에서만 동작합니다. */
(function () {
  const $ = id => document.getElementById(id), H = document.documentElement;
  let LANG = H.lang || 'en';
  const T = (en, ko) => tr(en, ko, LANG);
  /* 메뉴(☰) */
  const mb = $('mbtn');
  if (mb) mb.onclick = e => { e.stopPropagation(); document.body.classList.toggle('menu') };
  document.addEventListener('click', e => { if (!e.target.closest('.top')) document.body.classList.remove('menu') });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.body.classList.remove('menu'); closeL(); document.querySelectorAll('.sres').forEach(r => r.classList.remove('show')) } });
  /* 검색: 메뉴에 있는 페이지 이름으로 찾기 */
  let PAGES = [];
  function mkPages() {
    PAGES = []; const seen = new Set();
    const nav = document.querySelector('.hnav.l-' + LANG) ? '.hnav.l-' + LANG : '.hnav.l-en';
    document.querySelectorAll(nav + ' a').forEach(a => { const h = a.getAttribute('href'); if (!h || seen.has(h)) return; seen.add(h); const g = a.closest('.dd'); PAGES.push({ name: a.textContent.trim(), grp: g ? g.querySelector('button').textContent.trim() : '', href: h }) });
    PAGES.push({ name: T('Weld Moment of Inertia · Web App', '용접부 단면2차모멘트 · Web App'), grp: 'Web App', href: 'Weld-Moment-of-Inertia.html#block-5' });
    PAGES.push({ name: T('FFT Analyzer', 'FFT 분석기') + ' · Web App', grp: 'Web App', href: 'FFT-Analyzer.html#webapp' });
    PAGES.push({ name: 'Coherence · Web App', grp: 'Web App', href: 'Coherence.html#webapp' });
    PAGES.push({ name: T('SRS Analysis Transfer', 'SRS 분석') + ' · Web App', grp: 'Web App', href: 'SRS-Analysis-Transfer.html#webapp' });
  }
  const norm = s => s.toLowerCase().replace(/[\s\-·()→]/g, '');
  const ph = document.querySelector('.search input');
  if (ph) document.querySelector('.search').addEventListener('click', () => ph.focus());
  document.querySelectorAll('.search input, .sheet input').forEach(inp => {
    const box = inp.parentElement.querySelector('.sres');
    const run = () => { const q = norm(inp.value); if (!q) { box.classList.remove('show'); return }
      const hit = PAGES.filter(p => norm(p.name + p.grp).includes(q)).slice(0, 8);
      box.innerHTML = hit.length ? hit.map((p, i) => `<a href="${p.href}"${i ? '' : ' class="hi"'}>${p.name}<small>${p.grp}</small></a>`).join('') : `<p>${T('No matching page', '찾는 페이지가 없습니다')}</p>`; box.classList.add('show') };
    inp.addEventListener('input', run); inp.addEventListener('focus', run);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = box.querySelector('a'); if (a) location.href = a.getAttribute('href') } });
    inp.addEventListener('blur', () => setTimeout(() => box.classList.remove('show'), 200));
  });
  /* 언어 바꾸기 (선택은 브라우저에 기억). 번역이 없는 글은 영어로 보임 */
  function setLang(l) {
    if (LANGS.indexOf(l) < 0) l = 'en';
    LANG = l; I18N.apply(l);
    document.title = H.getAttribute('data-title-' + l) || H.getAttribute('data-title-en') || document.title;
    document.querySelectorAll('.search input, .sheet input').forEach(i => i.placeholder = T('Search pages…', '페이지 찾기…'));
    mkPages(); spy();
  }
  I18N.picker(setLang);
  /* 목차: 지금 보고 있는 구역에 초록 LED */
  const secs = [...document.querySelectorAll('article .sec[id]')];
  function spy() {
    if (!secs.length) return; let cur = secs[0].id;
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .35) cur = s.id;
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = secs[secs.length - 1].id;
    document.querySelectorAll('.toc a[href^="#"],.mtoc a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
    const m = document.querySelector('.mtoc a.on'); if (m && m.parentElement.scrollWidth > m.parentElement.clientWidth) { const p = m.parentElement; p.scrollLeft = m.offsetLeft - p.clientWidth / 2 + m.clientWidth / 2 }
  }
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy);
  /* 그림 크게 보기 */
  let lb = null;
  function closeL() { if (lb) { lb.remove(); lb = null } }
  document.addEventListener('click', e => {
    const im = e.target.closest('figure img'); if (!im || im.closest('a')) return;
    closeL(); lb = document.createElement('div'); lb.className = 'lbx'; lb.innerHTML = `<img src="${im.currentSrc || im.src}" alt="">`; lb.onclick = closeL; document.body.appendChild(lb);
  });
  setLang(LANG);
})();
