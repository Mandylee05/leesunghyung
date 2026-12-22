/* ANSYS 교육 페이지 재생 화면 공용 장면 (home/pdemo.js 엔진 위에서 동작). 로고·실제 화면 이미지 없이 직접 그립니다.
   배치: 왼쪽 = 그래픽 화면, 오른쪽 위 = 명령어 창, 오른쪽 아래 = 실행 과정 창 (휴대폰 700px 이하는 글자가 읽히게 그래픽 → 명령어 → 실행 과정 순서로 세로 배치)
   주차별 자료(home/pdemo-edu-w1.js …)가 PDEMO.edu(이름, 자료) 를 부릅니다.
   단계 설명 칸의 <div class="pshot" data-demo="이름" data-t="시각"></div> 에는 그 시각의 그래픽 화면을 정지 그림으로 넣습니다.
   자료: T 전체 길이, file 파일 이름, cmd [[입력 시작, 끝, 명령, [출력 줄]]], lay [[SVG, 나타남, 사라짐, 닦아내기 0/1]], seg [[시각, 단계 이름]], solve [[시작, 끝]] */
PDEMO.eduS = {};
PDEMO.eduLay = (S, t) => S.lay.filter(l => l[1] <= t && t < l[2]).map(l => l[0]).join('');
PDEMO.edu = function (name, S) {
  PDEMO.eduS[name] = S;
  PDEMO.register(name, function (P) {
    const span = P.span, sm = P.small, W = sm ? 500 : 1140, H = sm ? 781 : 640, T = S.T, CMD = S.cmd;
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const fmt = s => esc(s).replace(/^(.*\*{3,}.*)$/, '<b>$1</b>');
    const rows = sm ? 7 : 23, orow = sm ? 5 : 15;
    function html() {
      return `<style>
.pdg .cur{display:none}
.pdg{background:#e4e7e2;color:#111}
.pdg .e-win{position:absolute;border:1px solid #9aa19a;border-radius:6px;overflow:hidden;background:#fff;box-shadow:0 6px 16px -10px #0006}
.pdg .e-tt{height:26px;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:12.5px;font-weight:600;color:#2e3a31;background:#eef1ec;border-bottom:1px solid #cdd3cb}
.pdg .e-tt i{width:9px;height:9px;border-radius:50%;background:#5e7a64}
.pdg .e-tt span{margin-left:auto;font-weight:400;color:#707e73}
.pdg .e-g{left:8px;top:8px;width:684px;height:624px;background:#0b0d12;border-color:#3a3f48}
.pdg .e-g .e-tt{background:#1b1f27;color:#dfe3ea;border-color:#2c313b}
.pdg .e-g .e-tt span{color:#9aa3b5}
.pdg .e-g svg{position:absolute;left:0;top:26px}
.pdg .e-g text{font:13px Consolas,"JetBrains Mono",monospace}
.pdg .e-c{left:700px;top:8px;width:432px;height:352px}
.pdg .e-o{left:700px;top:368px;width:432px;height:264px}
.pdg .e-code{position:absolute;left:0;top:26px;right:0;bottom:0;padding:4px 0;font:12.5px/13.7px Consolas,"JetBrains Mono",monospace;white-space:pre;overflow:hidden}
.pdg .e-code div{padding:0 10px 0 34px;position:relative;color:#22302a;height:13.7px}
.pdg .e-code div::before{content:attr(data-n);position:absolute;left:0;width:24px;text-align:right;color:#a3ada5;font-size:11px}
.pdg .e-code div.dn{color:#66736a}
.pdg .e-code div.on{background:#e3efe0;color:#1c2a20;font-weight:600}
.pdg .e-code .cr{display:inline-block;width:7px;height:12px;background:#2e3a31;vertical-align:-2px;margin-left:1px}
.pdg .e-out{position:absolute;left:0;top:26px;right:0;bottom:0;padding:6px 10px;font:11.3px/15.2px Consolas,"JetBrains Mono",monospace;white-space:pre;overflow:hidden;color:#33403a;background:#fbfcf9}
.pdg .e-out b{font-weight:700;color:#4c6652}
.pdg .e-note{position:absolute;left:220px;top:250px;width:250px;background:#fff;border:1px solid #8f8f8f;box-shadow:0 12px 30px -10px #000a;font-size:13px;opacity:0}
.pdg .e-note .wt{background:#f3f3f3;border-bottom:1px solid #ddd;padding:4px 8px;font-size:12px}
.pdg .e-note .bd{padding:12px 14px;display:flex;gap:10px;align-items:center}
.pdg .e-note .bd b{width:22px;height:22px;border-radius:50%;background:#2f6fb5;color:#fff;display:grid;place-items:center;font-size:13px}
.pdg .e-bar{position:absolute;left:220px;top:300px;width:250px;height:12px;border:1px solid #888;background:#222;opacity:0}
.pdg .e-bar i{display:block;height:100%;width:0;background:#6fdc8c}
${sm ? `
.pdg.sm .e-g{left:6px;top:6px;width:488px;height:453px}
.pdg.sm .e-g>svg{width:488px;height:427px}
.pdg.sm .e-tt{font-size:15px}
.pdg.sm .e-c{left:6px;top:465px;width:488px;height:177px}
.pdg.sm .e-code{font-size:16.5px;line-height:20.5px}
.pdg.sm .e-code div{height:20.5px;padding-left:40px}
.pdg.sm .e-code div::before{font-size:14px;width:30px}
.pdg.sm .e-code .cr{height:16px}
.pdg.sm .e-o{left:6px;top:648px;width:488px;height:127px}
.pdg.sm .e-out{font-size:13.5px;line-height:18px}
.pdg.sm .e-g text{font-size:18px}
.pdg.sm .e-note{left:119px;top:180px}.pdg.sm .e-bar{left:119px;top:215px}` : ''}
</style>
<div class="e-win e-g"><div class="e-tt"><i></i>Graphics<span class="e-st"></span></div>
<svg width="684" height="598" viewBox="0 0 684 598"></svg>
<div class="e-bar"><i></i></div><div class="e-note"><div class="wt">Note</div><div class="bd"><b>i</b>Solution is done!</div></div></div>
<div class="e-win e-c"><div class="e-tt"><i></i>${P.L('Command input', '명령어 창')}<span>${S.file}</span></div><div class="e-code"></div></div>
<div class="e-win e-o"><div class="e-tt"><i></i>${P.L('Output', '실행 과정 창')}<span>Output</span></div><div class="e-out"></div></div>`;
    }
    let el = {};
    function mount(g) {
      g.classList.toggle('sm', sm);
      const q = s => g.querySelector(s);
      el = { code: q('.e-code'), out: q('.e-out'), st: q('.e-st'), bar: q('.e-bar'), note: q('.e-note'), lay: null };
      el.lines = Array.from({ length: rows }, () => el.code.appendChild(document.createElement('div')));
      /* 그림은 화면 가까이 왔을 때 채움(한 쪽에 예제가 여러 개라 처음 여는 속도를 위해) */
      const fill = () => { if (el.lay) return; const v = q('.e-g svg'); v.innerHTML = S.lay.map(l => `<g opacity="0">${l[0]}</g>`).join(''); el.lay = [...v.children]; render(now) };
      new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); fill() } }, { rootMargin: '900px 0px' }).observe(g);
    }
    let now = 0;
    function render(t) {
      now = t;
      /* 명령어 창: 끝난 줄은 흐리게, 입력 중인 줄은 강조 + 커서. 줄이 많으면 위로 밀어 올림 */
      let cur = 0; CMD.forEach((c, i) => { if (t >= c[0]) cur = i });
      const top = P.clamp(cur - rows + 2, 0, Math.max(0, CMD.length - rows));
      const out = [];
      CMD.forEach((c, i) => {
        if (t < c[1]) return;
        const L = c[3], sv = S.solve.find(s => Math.abs(s[0] - c[1]) < .01);
        out.push(...(sv ? L.slice(0, Math.ceil(L.length * span(t, sv[0], sv[1]))) : L));
      });
      el.lines.forEach((e, r) => {
        const i = r + top, c = CMD[i];
        e.dataset.n = c ? i + 1 : '';
        if (!c || t < c[0]) { e.textContent = ''; e.className = '' }
        else if (t >= c[1]) { e.textContent = c[2]; e.className = 'dn' }
        else { e.innerHTML = esc(c[2].slice(0, Math.round(c[2].length * span(t, c[0], c[1] - .1)))) + '<span class="cr"></span>'; e.className = 'on' }
      });
      el.out.innerHTML = out.slice(-orow).map(fmt).join('\n');
      let sg = ''; S.seg.forEach(s => { if (t >= s[0]) sg = s[1] }); el.st.textContent = sg;
      if (el.lay) S.lay.forEach((l, i) => {
        const e = el.lay[i], a = l[1], b = l[2];
        const v = l[3] ? (t >= a ? 1 : 0) : a <= 0 ? 1 : span(t, a, a + .35);
        e.setAttribute('opacity', (v * (1 - span(t, b, b + .35))).toFixed(2));
        if (l[3]) e.style.clipPath = `inset(0 0 0 ${((1 - span(t, a, a + .8)) * 100).toFixed(1)}%)`;
      });
      let ba = 0, bw = 0, no = 0;
      S.solve.forEach(s => { if (t >= s[0] && t < s[1]) { ba = 1; bw = span(t, s[0], s[1]) } if (t >= s[1] && t < s[1] + .9) no = 1 });
      el.bar.style.opacity = ba; el.bar.firstChild.style.width = bw * 100 + '%'; el.note.style.opacity = no;
    }
    return { stack: true, W, H, T, poster: T - .6, html, mount, render, cursor: [[0, 560, 70], [T, 560, 70]], clicks: [], keys: [] };
  });
};
(function () {
  const go = () => {
    const L = [...document.querySelectorAll('.pshot[data-demo]')]; if (!L.length) return;
    const o = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; o.unobserve(e.target);
      const S = PDEMO.eduS[e.target.dataset.demo]; if (!S) return;
      e.target.innerHTML = `<svg viewBox="0 0 684 598" role="img" aria-hidden="true">${PDEMO.eduLay(S, +e.target.dataset.t)}</svg>`;
    }), { rootMargin: '900px 0px' });
    L.forEach(e => o.observe(e));
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
