/* leesunghyung.com 언어 공통 동작 (내부 페이지·홈 공용). home/l10n.js 다음, page.js·home.js 앞에 불러옵니다. 외부 서버·AI 없음 */
/* 언어 공통 동작: 언어 드롭다운, 번역이 빠진 글은 영어로 보이기(.fb) */
window.I18N = {
  /* l-en 뒤에 붙은 l-ko·l-zh… 묶음에 지금 언어가 없으면 영어(l-en)에 .fb 를 붙여서 보이게 함 */
  fallback: function (lang) {
    document.querySelectorAll('.fb').forEach(function (e) { e.classList.remove('fb') });
    if (lang === 'en') return;
    var re = /(^|\s)l-(ko|zh|zt|ja|es|fr|de|vi|hi|ar|bn|id|ms)(\s|$)/;
    document.querySelectorAll('.l-en').forEach(function (e) {
      var s = e.nextElementSibling, has = false;
      while (s && re.test(s.className)) { if (s.classList.contains('l-' + lang)) { has = true; break } s = s.nextElementSibling }
      if (!has) e.classList.add('fb');
    });
  },
  apply: function (lang) {
    var h = document.documentElement; h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    /* 주소에 ?lang= 이 있으면 같이 바꿔서, 새로고침해도 고른 언어 유지 */
    try { var u = new URL(location.href); if (u.searchParams.has('lang') && u.searchParams.get('lang') !== lang) { u.searchParams.set('lang', lang); history.replaceState(history.state, '', u) } } catch (e) {}
    this.fallback(lang);
    document.querySelectorAll('.lang .lpop button').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.l === lang ? 'true' : 'false') });
  },
  /* 드롭다운: 누르면 열기, 바깥 누르기·Esc 로 닫기, ↑↓ 로 이동 */
  picker: function (onPick) {
    var w = document.getElementById('lang'); if (!w) return;
    var cur = w.querySelector('.lcur'), items = [].slice.call(w.querySelectorAll('.lpop button'));
    var open = function (on, focus) { w.classList.toggle('open', on); cur.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on && focus) { var c = w.querySelector('.lpop button[aria-checked=true]') || items[0]; c.focus() } };
    cur.addEventListener('click', function (e) { e.stopPropagation(); document.body.classList.remove('menu'); open(!w.classList.contains('open'), e.detail === 0) });
    /* 메뉴에서 직접 고른 언어만 기억 (자동으로 정한 언어는 기억하지 않음 → 다음 방문에도 브라우저·나라 기준으로 다시 정함) */
    items.forEach(function (b) { b.addEventListener('click', function () { try { localStorage.setItem('langPick', b.dataset.l) } catch (e) {} open(false); onPick(b.dataset.l); cur.focus() }) });
    w.addEventListener('keydown', function (e) {
      var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!w.classList.contains('open')) { open(true, true); return }
        var n = (i < 0 ? 0 : i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items[n].focus() }
      else if (e.key === 'Escape' && w.classList.contains('open')) { e.stopPropagation(); open(false); cur.focus() }
      else if (e.key === 'Tab' && w.classList.contains('open') && i >= 0) open(false);
    });
    document.addEventListener('click', function (e) { if (!w.contains(e.target)) open(false) }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false) });
  }
};
