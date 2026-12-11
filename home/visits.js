/* 바닥글 방문자 수 (GoatCounter 공개 집계, 쿠키 없음)
   - 오늘(한국 시간 기준)·전체 방문자 수를 .foot 안 저작권 문구 옆에 넣습니다.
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
    // 한국 시간 기준 오늘·내일 날짜(2026-12-08 형식). end 를 꼭 붙입니다:
    // GoatCounter 는 주소(start·end)별로 숫자를 최대 4시간 캐시하므로, 날마다 새 주소가 되게 해서 어제 캐시된 숫자가 남지 않게 합니다
    var k = new Date(Date.now() + 9 * 3600e3), d = function (x) { return x.toISOString().slice(0, 10); };
    var today = d(k), tomorrow = d(new Date(k.getTime() + 86400e3));
    function get(url) {
      return fetch(url, {mode: "cors"}).then(function (r) {
        if (r.status === 404) return {count: "0"};          // 해당 기간 방문이 아직 없음
        if (!r.ok) throw new Error(r.status);
        return r.json();
      });
    }
    // 전체 = 집계 시작(2026-12-08) 전 날짜 2026-12-01 부터
    Promise.all([get(base + "?start=" + today + "&end=" + tomorrow), get(base + "?start=2026-12-01&end=" + tomorrow)]).then(function (d) {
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
