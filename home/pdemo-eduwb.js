/* ANSYS 교육 6~8주차 재생 화면 장면 (home/pdemo.js 엔진, home/pdemo-edu.js 다음에 불러옴). 로고·실제 화면 이미지 없이 직접 그립니다.
   배치: 왼쪽 = 그래픽 화면, 오른쪽 위 = 작업 트리, 오른쪽 아래 = 선택한 항목의 설정 값
   주차별 자료가 PDEMO.eduwb(이름, 자료) 를 부릅니다.
   자료: T 길이, title 이름, lay [[SVG, 나타남, 사라짐, 닦아내기 0/1]], pane [[시각, 트리 제목]], tree [[깊이, 글, 그림, 나타남, 사라짐, [[시각, 상태]]]],
         ev [[시작, 선택 시각, 트리 번호, 하는 일, 설정 제목, [[이름, 값, 입력 시각|0]]]], cur [[시각, x, y]], clk [시각], solve [[시작, 끝]] */
PDEMO.eduwb = function (name, S) {
  PDEMO.eduS[name] = S;
  PDEMO.register(name, function (P) {
    const span = P.span, W = 1140, H = 640, T = S.T, TR = 17, DR = 13;
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const IC = {
      pj: '<rect x="2" y="2" width="12" height="12" rx="2" fill="#5e7a64"/><path d="M5 6h6M5 10h6" stroke="#fff" stroke-width="1.4"/>',
      geo: '<path d="M3 5l5-3 5 3v6l-5 3-5-3z" fill="#9cc3de" stroke="#2f5d7c"/><path d="M3 5l5 3 5-3M8 8v6" fill="none" stroke="#2f5d7c"/>',
      body: '<rect x="3" y="4" width="10" height="8" fill="#7fb08a" stroke="#34593d"/>',
      mat: '<circle cx="8" cy="8" r="5.5" fill="#d9a441" stroke="#7d5a14"/><path d="M5 8h6" stroke="#7d5a14"/>',
      cs: '<path d="M4 12V3M4 12h9M4 12l5-5" stroke="#2f5d7c" stroke-width="1.5" fill="none"/>',
      con: '<rect x="2" y="3" width="7" height="6" fill="#e7b4a2" stroke="#8c4b33"/><rect x="7" y="7" width="7" height="6" fill="#9cc3de" stroke="#2f5d7c"/>',
      mesh: '<path d="M2.5 2.5h11v11h-11zM2.5 6.2h11M2.5 9.8h11M6.2 2.5v11M9.8 2.5v11" fill="#eef4ea" stroke="#4c6652"/>',
      ana: '<path d="M2 13V8l4-4 4 4 4-5v10z" fill="#f0d9a8" stroke="#8a6a21"/>',
      set: '<circle cx="8" cy="8" r="4" fill="none" stroke="#556" stroke-width="2"/><path d="M8 1v3M8 12v3M1 8h3M12 8h3" stroke="#556" stroke-width="2"/>',
      bc: '<path d="M8 2v8M5 7l3 4 3-4M3 14h10" fill="none" stroke="#b3322a" stroke-width="1.7"/>',
      sol: '<circle cx="8" cy="8" r="6" fill="#cfe3c9" stroke="#4c6652"/><path d="M5 8l2 2.5L11.5 6" stroke="#34593d" fill="none" stroke-width="1.6"/>',
      inf: '<rect x="3" y="2" width="10" height="12" fill="#fff" stroke="#667"/><path d="M5 5h6M5 8h6M5 11h4" stroke="#667"/>',
      res: '<rect x="2" y="3" width="4" height="10" fill="#2a8be8"/><rect x="6" y="3" width="4" height="10" fill="#3cc83c"/><rect x="10" y="3" width="4" height="10" fill="#e5482e"/>',
      ns: '<path d="M2 4h8l4 4-4 4H2z" fill="#e9dcf3" stroke="#6b4a86"/>',
      cmd: '<rect x="2" y="3" width="12" height="10" fill="#2e3a31"/><path d="M4 6l2 2-2 2M8 10h4" stroke="#cfe3c9" fill="none"/>',
      par: '<path d="M4 13V3h5a3 3 0 010 6H4" fill="none" stroke="#2f5d7c" stroke-width="2"/>'
    };
    const ST = { q: '<i class="s q">?</i>', b: '<i class="s b">⚡</i>', ok: '<i class="s k">✓</i>' };
    function html() {
      return `<style>
.pdg{background:#e4e7e2;color:#111}
.pdg .w-win{position:absolute;border:1px solid #9aa19a;border-radius:6px;overflow:hidden;background:#fff;box-shadow:0 6px 16px -10px #0006}
.pdg .w-tt{height:26px;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:12.5px;font-weight:600;color:#2e3a31;background:#eef1ec;border-bottom:1px solid #cdd3cb;white-space:nowrap}
.pdg .w-tt i{width:9px;height:9px;border-radius:50%;background:#5e7a64;flex:none}
.pdg .w-tt span{margin-left:auto;font-weight:400;color:#707e73}
.pdg .w-g{left:8px;top:8px;width:684px;height:624px}
.pdg .w-g svg.gv{position:absolute;left:0;top:26px;background:linear-gradient(#dfe7ee,#fbfcfd)}
.pdg .w-g svg.gv text{font:13px Consolas,"JetBrains Mono",monospace}
.pdg .w-act{position:absolute;left:0;right:0;bottom:0;height:30px;line-height:30px;background:#2e3a31;color:#fff;font:600 12.6px/30px Consolas,"JetBrains Mono",monospace;padding:0 12px;white-space:pre;overflow:hidden}
.pdg .w-t{left:700px;top:8px;width:432px;height:340px}
.pdg .w-d{left:700px;top:356px;width:432px;height:276px}
.pdg .w-tr{position:absolute;left:0;top:26px;right:0;bottom:0;padding:4px 0;font:12.8px/18px "Segoe UI",Pretendard,sans-serif}
.pdg .w-tr div{height:18px;display:flex;align-items:center;gap:5px;white-space:nowrap;position:relative}
.pdg .w-tr div.on{background:#cfe0ef}
.pdg .w-tr svg{width:15px;height:15px;flex:none}
.pdg .w-tr .s{font:700 10px/12px sans-serif;width:12px;height:12px;border-radius:50%;text-align:center;flex:none;font-style:normal}
.pdg .w-tr .q{background:#2f6fb5;color:#fff}.pdg .w-tr .b{color:#c98a00}.pdg .w-tr .k{color:#2e8b3d}
.pdg .w-dt{position:absolute;left:0;top:26px;right:0;bottom:0;font:12.4px/18px "Segoe UI",Pretendard,sans-serif}
.pdg .w-dt div{height:18.4px;display:grid;grid-template-columns:200px 1fr;border-bottom:1px solid #e3e7e1;white-space:nowrap;overflow:hidden}
.pdg .w-dt div>b{font-weight:400;background:#f3f5f1;padding:0 8px;border-right:1px solid #e3e7e1;color:#3d4a41;overflow:hidden}
.pdg .w-dt div>span{padding:0 8px;overflow:hidden}
.pdg .w-dt div.ed>span{background:#fff4c2;font-weight:600}
.pdg .w-dt div.dn>span{font-weight:600;color:#1f4e79}
.pdg .w-dt div.tx{display:block;border:0;font:11px/18px Consolas,"JetBrains Mono",monospace;padding:0 8px;white-space:pre;color:#33403a}
.pdg .w-bar{position:absolute;left:212px;top:296px;width:260px;padding:10px 14px 12px;border:1px solid #8f8f8f;background:#fff;font-size:12.5px;box-shadow:0 12px 30px -10px #0008;opacity:0}
.pdg .w-bar u{display:block;height:10px;margin-top:7px;border:1px solid #9aa;background:#eef1ec;text-decoration:none}
.pdg .w-bar i{display:block;height:100%;width:0;background:#4f9a5f}
</style>
<div class="w-win w-g"><div class="w-tt"><i></i>${esc(S.title)}<span></span></div>
<svg class="gv" width="684" height="598" viewBox="0 0 684 598"></svg><div class="w-bar">Solving…<u><i></i></u></div><div class="w-act"></div></div>
<div class="w-win w-t"><div class="w-tt"><i></i><em style="font-style:normal" class="w-tn"></em></div><div class="w-tr"></div></div>
<div class="w-win w-d"><div class="w-tt"><i></i><em style="font-style:normal" class="w-dn"></em></div><div class="w-dt"></div></div>`;
    }
    let el = {}, now = 0;
    function mount(g) {
      const q = s => g.querySelector(s);
      el = { act: q('.w-act'), tn: q('.w-tn'), tr: q('.w-tr'), dn: q('.w-dn'), dt: q('.w-dt'), bar: q('.w-bar'), k: '', d: '' };
      const fill = () => { if (el.lay) return; const v = q('.gv'); v.innerHTML = S.lay.map(l => `<g opacity="0">${l[0]}</g>`).join(''); el.lay = [...v.children]; render(now) };
      new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); fill() } }, { rootMargin: '900px 0px' }).observe(g);
    }
    function render(t) {
      now = t;
      let e = S.ev[0], s = null; S.ev.forEach(x => { if (t >= x[0]) e = x; if (t >= x[1]) s = x });
      el.act.textContent = e[3];
      let p = ''; S.pane.forEach(x => { if (t >= x[0]) p = x[1] }); el.tn.textContent = p;
      /* 트리: 지금 보이는 항목만, 고른 줄 강조, 길면 위로 밀기 */
      const vis = []; S.tree.forEach((n, i) => { if (t >= n[3] && t < n[4]) vis.push(i) });
      const si = s ? vis.indexOf(s[2]) : -1, top = P.clamp(si - TR + 3, 0, Math.max(0, vis.length - TR));
      const h = vis.slice(top, top + TR).map(i => { const n = S.tree[i]; let st = ''; n[5].forEach(x => { if (t >= x[0]) st = x[1] }); return `<div class="${s && i === s[2] ? 'on' : ''}" style="padding-left:${8 + n[0] * 17}px">${st ? ST[st] : ''}<svg viewBox="0 0 16 16">${IC[n[2]] || ''}</svg>${esc(n[1])}</div>` }).join('');
      if (h !== el.k) el.tr.innerHTML = el.k = h;
      /* 설정 값: 입력하는 줄은 글자가 차례로 나타남 */
      let d = '';
      if (s) {
        const R = s[5], act = R.findIndex(r => r[2] && t < r[2] + .5), last = act < 0 ? 0 : act, dt = P.clamp(last - DR + 2, 0, Math.max(0, R.length - DR));
        d = R.slice(dt, dt + DR).map(r => {
          if (r[1] === null) return `<div class="tx">${esc(r[0])}</div>`;
          if (!r[2]) return `<div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`;
          const u = span(t, r[2], r[2] + .4), v = String(r[1]);
          return `<div class="${t < r[2] ? '' : t < r[2] + .5 ? 'ed' : 'dn'}"><b>${esc(r[0])}</b><span>${esc(v.slice(0, Math.round(v.length * u)))}</span></div>`;
        }).join('');
      }
      if (d !== el.d) el.dt.innerHTML = el.d = d;
      el.dn.textContent = s ? s[4] : '';
      if (el.lay) S.lay.forEach((l, i) => {
        const g = el.lay[i], a = l[1], b = l[2];
        g.setAttribute('opacity', ((l[3] ? (t >= a ? 1 : 0) : a <= 0 ? 1 : span(t, a, a + .3)) * (1 - span(t, b, b + .3))).toFixed(2));
        if (l[3]) g.style.clipPath = `inset(0 0 0 ${((1 - span(t, a, a + .8)) * 100).toFixed(1)}%)`;
      });
      let ba = 0, bw = 0; S.solve.forEach(x => { if (t >= x[0] && t < x[1]) { ba = 1; bw = span(t, x[0], x[1]) } });
      el.bar.style.opacity = ba; el.bar.querySelector('i').style.width = bw * 100 + '%';
    }
    return { W, H, T, poster: T - .6, html, mount, render, cursor: S.cur, clicks: S.clk.map(t => [t]), keys: [] };
  });
};
