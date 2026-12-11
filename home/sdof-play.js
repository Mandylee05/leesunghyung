/* 내진해석 페이지 '직접 해보기': 단자유도 진동자를 직접 당겼다 놓고, 바닥을 끌어 흔들어 보는 칸
   상대 운동방정식 ẍ + 2ζωn ẋ + ωn² x = −ẍ_base 를 브라우저에서 1 ms 간격으로 풉니다. */
(function () {
  var root = document.getElementById('sdof-play');
  if (!root) return;
  var cv = root.querySelector('.sdp-stage'), tc = root.querySelector('.sdp-trace');
  var g = cv.getContext('2d'), h = tc.getContext('2d');
  var iM = root.querySelector('[data-k="m"]'), iK = root.querySelector('[data-k="k"]');
  var oM = root.querySelector('[data-o="m"]'), oK = root.querySelector('[data-o="k"]');
  var oF = root.querySelector('[data-o="f"]'), oT = root.querySelector('[data-o="T"]');
  var zb = [].slice.call(root.querySelectorAll('[data-z]')), hints = root.querySelector('.sdp-hints');
  var m = 1, k = 40, z = 0.03;
  var x = 0, v = 0;               // 바닥에 대한 질량의 상대변위·상대속도 (m)
  var U = 0, Uv = 0, Ua = 0, Ut = 0;  // 바닥 변위·속도·가속도, 손이 끄는 목표 위치
  var mode = '', p0 = 0, U0 = 0, holdX = 0, lastPX = 0;
  var W = 0, H = 0, TW = 0, TH = 0, S = 600, dpr = 1;
  var hist = [], HN = 600, tAcc = 0, hit = 0;  // 10 s × 60 개
  var XM = 0.16, UM = 0.22;
  function wn() { return Math.sqrt(k / m); }
  function readout() {
    var f = wn() / 2 / Math.PI;
    oM.textContent = m.toFixed(1); oK.textContent = k.toFixed(0);
    oF.textContent = f.toFixed(2); oT.textContent = (1 / f).toFixed(2);
  }
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight; TW = tc.clientWidth; TH = tc.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; tc.width = TW * dpr; tc.height = TH * dpr;
    S = Math.min(600, W / 1.6);
  }
  // 그림 위치: 벽(바닥에 붙음) — 스프링·댐퍼 — 질량
  function geo() {
    var cx = W / 2 + U * S, fy = H - 46;
    var bw = Math.min(110, W * 0.2), bh = Math.min(84, H * 0.42);
    var mx = W / 2 + 0.06 * S + (U + x) * S;   // 질량 중심
    var wx = mx - x * S - XM * S - bw / 2 - 40;   // 벽 오른쪽 면 (멈춤 턱보다 왼쪽)
    return { fy: fy, bw: bw, bh: bh, mx: mx, wx: wx, cx: cx };
  }
  function spring(x1, x2, y, n, a) {
    g.beginPath(); g.moveTo(x1, y);
    var L = x2 - x1, e = Math.min(14, L * 0.12);
    g.lineTo(x1 + e, y);
    for (var i = 0; i < n; i++) g.lineTo(x1 + e + (L - 2 * e) * (i + 0.5) / n, y + (i % 2 ? a : -a));
    g.lineTo(x2 - e, y); g.lineTo(x2, y); g.stroke();
  }
  function damper(x1, x2, y) {
    var L = x2 - x1, cyl = Math.max(30, Math.min(64, L * 0.45)), cx0 = x1 + 10;
    g.beginPath(); g.moveTo(x1, y); g.lineTo(cx0, y); g.stroke();
    g.beginPath(); g.moveTo(cx0, y - 10); g.lineTo(cx0 + cyl, y - 10); g.moveTo(cx0, y + 10); g.lineTo(cx0 + cyl, y + 10); g.moveTo(cx0, y - 10); g.lineTo(cx0, y + 10); g.stroke();
    var px = Math.min(cx0 + cyl - 4, Math.max(cx0 + 6, x2 - L * 0.42));
    g.beginPath(); g.moveTo(px, y - 7); g.lineTo(px, y + 7); g.moveTo(px, y); g.lineTo(x2, y); g.stroke();
  }
  function draw() {
    var q = geo();
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    // 바닥
    var fx0 = q.cx - W * 0.62, fx1 = q.cx + W * 0.62;
    g.fillStyle = mode === 'floor' ? '#c3d2bf' : '#d3ddcf'; g.fillRect(fx0, q.fy, fx1 - fx0, 26);
    g.strokeStyle = '#7d8f83'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(fx0, q.fy); g.lineTo(fx1, q.fy); g.stroke();
    g.strokeStyle = '#a9b8ab'; g.lineWidth = 1;
    for (var hx = Math.floor((fx0 - q.cx) / 18) * 18 + q.cx; hx < fx1; hx += 18) { g.beginPath(); g.moveTo(hx, q.fy + 26); g.lineTo(hx + 14, q.fy + 4); g.stroke(); }
    // 기준선(바닥 처음 위치)
    g.strokeStyle = 'rgba(60,80,70,.25)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(W / 2 + 0.06 * S, 8); g.lineTo(W / 2 + 0.06 * S, H - 4); g.stroke(); g.setLineDash([]);
    // 멈춤 턱(질량이 움직일 수 있는 끝): 부딪히면 잠깐 붉게
    var r0 = W / 2 + 0.06 * S + U * S;
    g.fillStyle = hit ? '#c0612b' : '#7d8f83';
    [r0 - XM * S - q.bw / 2 - 7, r0 + XM * S + q.bw / 2].forEach(function (sx) { g.fillRect(sx, q.fy - 12, 7, 12); });
    if (hit) hit = Math.max(0, hit - 0.08);
    // 벽
    var wt = 16, top = q.fy - q.bh - 34;
    g.fillStyle = '#8fa294'; g.fillRect(q.wx - wt, top, wt, q.fy - top);
    // 스프링·댐퍼
    var x1 = q.wx, x2 = q.mx - q.bw / 2, ys = q.fy - q.bh * 0.72, yd = q.fy - q.bh * 0.28;
    g.strokeStyle = '#2b3a30'; g.lineWidth = 2.2; spring(x1, x2, ys, 10, 9);
    g.strokeStyle = '#55645a'; g.lineWidth = 2; damper(x1, x2, yd);
    // 질량 + 바퀴
    var mxL = q.mx - q.bw / 2, myT = q.fy - q.bh - 8;
    g.fillStyle = '#e9efe6'; g.strokeStyle = '#55645a'; g.lineWidth = 1.5;
    [mxL + q.bw * 0.25, mxL + q.bw * 0.75].forEach(function (rx) { g.beginPath(); g.arc(rx, q.fy - 4, 4, 0, 7); g.fill(); g.stroke(); });
    g.fillStyle = mode === 'mass' ? '#2f5d47' : '#3f6b55';
    g.beginPath(); if (g.roundRect) g.roundRect(mxL, myT, q.bw, q.bh, 8); else g.rect(mxL, myT, q.bw, q.bh); g.fill();
    g.fillStyle = '#f4f8f2'; g.font = 'italic 26px "Times New Roman",serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('m', q.mx, myT + q.bh / 2);
    g.fillStyle = '#2b3a30'; g.font = 'italic 18px "Times New Roman",serif';
    g.fillText('k', (x1 + x2) / 2, ys - 20); g.font = 'italic 16px "Times New Roman",serif'; g.fillText('c', x1 + 10 + Math.max(30, Math.min(64, (x2 - x1) * 0.45)) * 0.35, yd + 1);
    // 상대변위 화살표
    var a0 = W / 2 + 0.06 * S + U * S, a1 = q.mx;
    if (Math.abs(a1 - a0) > 3) {
      var ay = myT - 14; g.strokeStyle = '#c0612b'; g.fillStyle = '#c0612b'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(a0, ay - 6); g.lineTo(a0, ay + 6); g.moveTo(a0, ay); g.lineTo(a1, ay); g.stroke();
      var d = a1 > a0 ? 1 : -1; g.beginPath(); g.moveTo(a1, ay); g.lineTo(a1 - 8 * d, ay - 5); g.lineTo(a1 - 8 * d, ay + 5); g.fill();
      g.font = 'italic 16px "Times New Roman",serif'; g.fillText('x', (a0 + a1) / 2 - 6, ay - 12);
      g.font = '11px Inter,sans-serif'; g.fillText('rel', (a0 + a1) / 2 + 6, ay - 8);
    }
  }
  function drawTrace() {
    h.setTransform(dpr, 0, 0, dpr, 0, 0); h.clearRect(0, 0, TW, TH);
    var y0 = TH / 2, sy = (TH / 2 - 8) / (XM * 1.15);
    h.strokeStyle = '#dbe3d7'; h.lineWidth = 1;
    for (var s = 0; s <= 10; s++) { var gx = TW - s * TW / 10; h.beginPath(); h.moveTo(gx, 4); h.lineTo(gx, TH - 4); h.stroke(); }
    h.strokeStyle = '#aab6ad'; h.beginPath(); h.moveTo(0, y0); h.lineTo(TW, y0); h.stroke();
    function line(idx, col, wd) {
      h.strokeStyle = col; h.lineWidth = wd; h.beginPath();
      for (var i = 0; i < hist.length; i++) {
        var px = TW - (hist.length - 1 - i) * TW / HN, py = y0 - hist[i][idx] * sy;
        if (i) h.lineTo(px, py); else h.moveTo(px, py);
      }
      h.stroke();
    }
    line(1, '#9aa59e', 1.5); line(0, '#2f7d55', 2.2);
  }
  function step(dt) {
    var w = wn(), wf = 2 * Math.PI * 6, n = Math.max(1, Math.round(dt / 0.001)), d = dt / n;
    for (var i = 0; i < n; i++) {
      // 손이 끄는 바닥은 부드럽게 따라감(임계감쇠 2차 필터) → 바닥 가속도 Ua
      Ua = wf * wf * (Ut - U) - 2 * wf * Uv; Uv += Ua * d; U += Uv * d;
      if (mode === 'mass') { x = holdX - U; v = 0; smp(d); continue; }
      var a = -2 * z * w * v - w * w * x - Ua;
      v += a * d; x += v * d;
      if (x > XM) { x = XM; v = -0.3 * Math.abs(v); hit = 1; } if (x < -XM) { x = -XM; v = 0.3 * Math.abs(v); hit = 1; }
      smp(d);
    }
  }
  function smp(d) { tAcc += d; if (tAcc >= 1 / 60) { tAcc -= 1 / 60; hist.push([x, U]); if (hist.length > HN) hist.shift(); } }
  function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function onMass(p) { var q = geo(); return Math.abs(p.x - q.mx) < q.bw / 2 + 14 && p.y > q.fy - q.bh - 30 && p.y < q.fy + 4; }
  cv.addEventListener('pointerdown', function (e) {
    var p = pos(e); hints.classList.add('off');
    if (onMass(p)) { mode = 'mass'; holdX = U + x; p0 = p.x; U0 = holdX; }
    else { mode = 'floor'; p0 = p.x; U0 = Ut; }
    lastPX = p.x; cv.setPointerCapture(e.pointerId); e.preventDefault();
  });
  cv.addEventListener('pointermove', function (e) {
    if (!mode) return; var p = pos(e), d = (p.x - p0) / S;
    if (mode === 'mass') holdX = Math.max(U - XM, Math.min(U + XM, U0 + d));
    else Ut = Math.max(-UM, Math.min(UM, U0 + d));
  });
  function up() { if (mode === 'mass') v = 0; mode = ''; }   // 당긴 자리에서 속도 0으로 놓기
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  iM.addEventListener('input', function () { m = +iM.value; readout(); });
  iK.addEventListener('input', function () { k = +iK.value; readout(); });
  zb.forEach(function (b) { b.addEventListener('click', function () { z = +b.getAttribute('data-z'); zb.forEach(function (o) { o.classList.toggle('on', o === b); }); }); });
  root.querySelector('.sdp-reset').addEventListener('click', function () { x = v = U = Uv = Ua = Ut = 0; hist = []; });
  var vis = true, last = 0;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(root);
  function frame(ts) {
    requestAnimationFrame(frame);
    if (!vis) { last = 0; return; }
    var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
    if (cv.clientWidth !== W || tc.clientWidth !== TW) size();
    if (dt) {
      step(dt);
    }
    draw(); drawTrace();
  }
  size(); readout(); requestAnimationFrame(frame);
  window.__sdof = { set: function (a) { if ('x' in a) { x = a.x; v = 0; } if ('U' in a) Ut = a.U; }, get: function () { return { x: x, v: v, U: U, Ut: Ut, mode: mode, m: m, k: k, z: z }; } };
})();
