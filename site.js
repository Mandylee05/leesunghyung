/*
 * leesunghyung.com 공통 스크립트 (모든 페이지에서 불러옴)
 *  1. 한국어 페이지(KO-...)에서 왼쪽 위 로고를 누르면 한국어 홈(KO-Home.html)으로 가게 합니다.
 *  2. 홈 화면 프로젝트 카드처럼 옆으로 넘기는 목록을 마우스 휠로 한 칸씩 넘기게 합니다.
 * 둘 다 페이지가 다 읽힌 뒤(DOMContentLoaded) 실행됩니다.
 */
document.addEventListener('DOMContentLoaded', function () {

  // 1. 한국어 페이지: 로고 → 한국어 홈
  //    (페이지 안에 class="ko-page" 가 붙은 블록이 있으면 한국어 페이지로 봅니다)
  if (document.querySelector('.ko-page')) {
    document.querySelectorAll('.u-header [data-href="./"]').forEach(function (el) {
      el.setAttribute('data-href', 'KO-Home.html');
      el.setAttribute('title', '홈');
    });
  }

  // 2. 가로 카드 목록: 마우스 휠을 굴리면 카드 한 장씩 옆으로 넘김
  document.querySelectorAll('.u-layout-horizontal > .u-repeater').forEach(function (r) {
    if (r.dataset.wheelX) return;
    r.dataset.wheelX = '1';
    var busy = false;
    r.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;      // 원래 가로 스크롤이면 그대로 둠
      var d = e.deltaY > 0 ? 1 : -1;
      var max = r.scrollWidth - r.clientWidth;
      if (max <= 2) return;                                     // 넘길 카드가 없음
      if ((d > 0 && r.scrollLeft >= max - 2) || (d < 0 && r.scrollLeft <= 2)) return; // 끝에 닿으면 페이지 스크롤
      e.preventDefault();
      if (busy) return;
      busy = true;
      var it = r.querySelector('.u-repeater-item');
      var step = it ? it.getBoundingClientRect().width + parseFloat(getComputedStyle(r).columnGap || 0) : r.clientWidth / 3;
      r.scrollBy({ left: d * step, behavior: 'smooth' });
      setTimeout(function () { busy = false; }, 260);
    }, { passive: false });
  });
});
