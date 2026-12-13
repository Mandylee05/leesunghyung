/* 바닥글 방문자 수 (GoatCounter 공개 집계, 쿠키 없음)
   - 오늘(UTC 날짜 = 한국 오전 9시부터)·전체 방문자 수를 .foot 안 저작권 문구 옆에 넣습니다.
   - 계정 주소는 <head> 의 data-goatcounter 스크립트에서 읽습니다(_common/seo.txt 의 goatcounter = 계정이름).
   - GoatCounter 설정의 "Allow adding visitor counts on your website" 가 켜져 있어야 숫자가 옵니다. 실패하면 아무것도 안 보입니다.
   - GoatCounter 가 숫자를 최대 4시간 캐시하므로 방금 들어온 방문은 조금 늦게 반영될 수 있습니다. */
(function () {
  var L = {en:["Today","Total"], ko:["오늘","전체"], zh:["今日","总计"], ja:["今日","累計"], es:["Hoy","Total"],
           fr:["Aujourd’hui","Total"], de:["Heute","Gesamt"], vi:["Hôm nay","Tổng"], hi:["आज","कुल"], ar:["اليوم","الإجمالي"], bn:["আজ","মোট"], id:["Hari ini","Total"], ms:["Hari ini","Jumlah"], zt:["今日","總計"]};
  function run() {
    var s = document.querySelector("script[data-goatcounter]"), foot = document.querySelector(".foot");
    if (!s || !foot || foot.querySelector(".vc")) return;
    var base = s.getAttribute("data-goatcounter").replace(/\/count$/, "/counter/TOTAL.json");
    // GoatCounter 공개 카운터는 start·end 를 UTC 날짜(하루 단위)로만 받습니다. 시간 단위 지정이 안 되므로
    // '오늘' = UTC 오늘(한국 시간 오전 9시부터)로 셉니다. 예전처럼 한국 날짜를 넣으면 0~9시 사이엔 아직 안 온 날짜라 0이 나오고,
    // 그 0이 서버·브라우저에 최대 4시간 캐시돼 하루 내내 0으로 보이는 문제가 있었습니다(2026-12-13 확인).
    // 캐시: GoatCounter 는 주소(start·end)별로 최대 4시간 캐시합니다. end 가 미래이면 값이 같으므로
    // end 를 '내일 + 지금 시(0~23)일'로 매시간 바꿔, 숫자가 늦어도 1시간 안에 새로 반영되게 합니다.
    var now = new Date(), d = function (x) { return x.toISOString().slice(0, 10); };
    var today = d(now), end = d(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1 + now.getUTCHours())));
    function get(url) {
      return fetch(url, {mode: "cors"}).then(function (r) {
        if (r.status === 404) return {count: "0"};          // 해당 기간 방문이 아직 없음
        if (!r.ok) throw new Error(r.status);
        return r.json();
      });
    }
    // 전체 = 집계 시작(2026-12-08) 전 날짜 2026-12-01 부터
    Promise.all([get(base + "?start=" + today + "&end=" + end), get(base + "?start=2026-12-01&end=" + end)]).then(function (d) {
      var t = String(d[0].count).replace(/ |\s/g, ","), a = String(d[1].count).replace(/ |\s/g, ",");
      var el = document.createElement("span");
      el.className = "vc";
      el.innerHTML = Object.keys(L).map(function (k) {
        return '<span class="l-' + k + '">' + L[k][0] + " <b>" + t + "</b> · " + L[k][1] + " <b>" + a + "</b></span>";
      }).join("");
      var mail = foot.querySelector("a[href^='mailto:']");
      foot.insertBefore(el, mail || null);
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
