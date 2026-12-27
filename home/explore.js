/* leesunghyung.com 홈 탐색 지도 (index.html, 3D 화면 바로 아래 #xmap)
   - 북 배경 이론 · 동 Spectrum/계산 도구 · 남 ANSYS 교육 · 서 ANSYS 도구/스크립트. 가운데가 홈(내진시험장)
   - 페이지 이름·소개·그림은 아래 홈 목록(.hlist, build.py 가 메뉴로 만듦)에서 읽습니다. 메뉴에 페이지를 더하면 건물도 하나 늘어납니다.
   - 새 건물의 간판 그림은 G 에 넣습니다(없으면 글줄 모양). 외부 서버·AI 없음 */
(function () {
  const stage = document.getElementById('xmap'), hl = document.querySelector('.hlist'); if (!stage || !hl) return;
  const $ = (s, r = stage) => r.querySelector(s), $$ = (s, r = stage) => [...r.querySelectorAll(s)];
  /* [지도 이름, 북, 동, 남, 서, 홈, 가운데 이름, 동쪽 구역, 서쪽 구역, N주차, 페이지 열기, 닫기, 확대, 축소, 전체 보기] */
  const TX = {
    en: ['Site map', 'N', 'E', 'S', 'W', 'Home', 'Seismic test lab · Home', 'Spectrum · Calculation', 'ANSYS Tools · Scripts', 'Week #', 'Open this page', 'Close', 'Zoom in', 'Zoom out', 'Show all'],
    ko: ['탐색 지도', '북', '동', '남', '서', '홈', '내진시험장 · 홈', 'Spectrum·계산 도구', 'ANSYS 도구·스크립트', '#주차', '이 페이지 열기', '닫기', '확대', '축소', '전체 보기'],
    zh: ['网站地图', '北', '东', '南', '西', '首页', '抗震试验室 · 首页', 'Spectrum·计算工具', 'ANSYS 工具·脚本', '第#周', '打开此页面', '关闭', '放大', '缩小', '显示全部'],
    zt: ['網站地圖', '北', '東', '南', '西', '首頁', '耐震試驗室 · 首頁', 'Spectrum·計算工具', 'ANSYS 工具·腳本', '第#週', '開啟此頁面', '關閉', '放大', '縮小', '顯示全部'],
    ja: ['サイトマップ', '北', '東', '南', '西', 'ホーム', '耐震試験場 · ホーム', 'Spectrum・計算ツール', 'ANSYSツール・スクリプト', '第#週', 'このページを開く', '閉じる', '拡大', '縮小', '全体表示'],
    es: ['Mapa del sitio', 'N', 'E', 'S', 'O', 'Inicio', 'Laboratorio sísmico · Inicio', 'Spectrum · Cálculo', 'Herramientas y scripts ANSYS', 'Semana #', 'Abrir esta página', 'Cerrar', 'Acercar', 'Alejar', 'Ver todo'],
    fr: ['Plan du site', 'N', 'E', 'S', 'O', 'Accueil', 'Laboratoire sismique · Accueil', 'Spectrum · Calcul', 'Outils et scripts ANSYS', 'Semaine #', 'Ouvrir cette page', 'Fermer', 'Zoom avant', 'Zoom arrière', 'Tout afficher'],
    de: ['Seitenkarte', 'N', 'O', 'S', 'W', 'Start', 'Erdbebenlabor · Start', 'Spectrum · Berechnung', 'ANSYS-Werkzeuge · Skripte', 'Woche #', 'Seite öffnen', 'Schließen', 'Vergrößern', 'Verkleinern', 'Alles zeigen'],
    vi: ['Bản đồ trang web', 'B', 'Đ', 'N', 'T', 'Chủ', 'Phòng thử kháng chấn · Trang chủ', 'Spectrum · Tính toán', 'Công cụ và script ANSYS', 'Tuần #', 'Mở trang này', 'Đóng', 'Phóng to', 'Thu nhỏ', 'Xem tất cả'],
    id: ['Peta situs', 'U', 'T', 'S', 'B', 'Awal', 'Lab uji seismik · Beranda', 'Spectrum · Perhitungan', 'Alat dan skrip ANSYS', 'Minggu #', 'Buka halaman ini', 'Tutup', 'Perbesar', 'Perkecil', 'Tampilkan semua'],
    ms: ['Peta laman', 'U', 'T', 'S', 'B', 'Utama', 'Makmal ujian seismik · Utama', 'Spectrum · Pengiraan', 'Alat dan skrip ANSYS', 'Minggu #', 'Buka halaman ini', 'Tutup', 'Zum masuk', 'Zum keluar', 'Papar semua'],
    hi: ['साइट मैप', 'उ', 'पू', 'द', 'प', 'होम', 'भूकंपीय परीक्षण लैब · होम', 'Spectrum · गणना', 'ANSYS टूल्स · स्क्रिप्ट', 'सप्ताह #', 'यह पेज खोलें', 'बंद करें', 'ज़ूम इन', 'ज़ूम आउट', 'सब दिखाएँ'],
    bn: ['সাইট ম্যাপ', 'উ', 'পূ', 'দ', 'প', 'হোম', 'সিসমিক পরীক্ষাগার · হোম', 'Spectrum · গণনা', 'ANSYS টুল · স্ক্রিপ্ট', 'সপ্তাহ #', 'এই পেজ খুলুন', 'বন্ধ করুন', 'বড় করুন', 'ছোট করুন', 'সব দেখান'],
    ar: ['خريطة الموقع', 'شمال', 'شرق', 'جنوب', 'غرب', 'الرئيسية', 'مختبر الاختبار الزلزالي · الرئيسية', 'Spectrum · الحساب', 'أدوات وسكربتات ANSYS', 'الأسبوع #', 'افتح هذه الصفحة', 'إغلاق', 'تكبير', 'تصغير', 'عرض الكل']
  };
  let X = TX.en;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  /* 지금 언어로 보이는 글만 읽음 (.l-xx 가운데 화면에 나오는 것) */
  const read = e => { if (!e) return ''; const s = [...e.children].filter(c => /(^| )l-/.test(c.className)); if (!s.length) return e.textContent.trim(); const v = s.find(c => getComputedStyle(c).display !== 'none') || s[0]; return v.textContent.trim() };

  /* ---------- 그리기 도구 ---------- */
  const rc = (x, y, w, h, f, r = 0, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
  const ln = (d, c, w, a = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
  /* 상자: (x,y)=앞면 왼쪽 아래, 앞면 + 윗면 + 그림자 */
  const box = (x, y, w, d, h, c) => `<path d="M${x + w} ${y}l${h * .45} ${-d * .3}v${-d * .7}h${-h * .45}z" fill="#2e3a31" opacity=".16"/>` + rc(x, y - h - d, w, d, c[0]) + rc(x, y - h, w, h, c[1]);
  const C = { cream:['#f3f1e4','#d9d8c8'], sage:['#a9bfa8','#7f9a82'], steel:['#c3c9c4','#98a29b'], clay:['#e2b795','#c08f6b'], sand:['#eadfb9','#c9bb8b'], dark:['#7c8b80','#59685e'] };
  /* 간판 그림: 60x36 안에서 */
  const G = {
   'Seismic-Analysis':'M10 32V20M10 20V10M24 32V6M24 6l12 26M36 32h16M44 32V14', 'Floor-Response-Spectrum':'M4 30h8l6-20h12l6 10h8l12 6',
   'Coherence':'M4 10l6 4 6-6 6 8 6-10 6 6 6-3 6 4 10-4M4 26l6 4 6-6 6 8 6-10 6 6 6-3 6 4 10-4', 'SRS-Analysis-Transfer':'M4 32L30 6l26 10',
   'FFT-Analyzer':'M8 32V22M18 32V6M28 32V18M38 32V26M48 32V14', 'RRS-Verification':'M4 30L16 10h22l18 14M4 34l14-14 8 5 8-8 22 14',
   'APDL-Seismic-Analysis':'M8 10l8 8-8 8M24 28h26', 'Extract-Nodal-Load':'M18 4v24M10 20l8 9 8-9M34 32h20M34 24h20M34 16h20', 'Modal-to-Word':'M4 18c8-20 16-20 24 0s16 20 28 0',
   'Ansys-Scripts':'M20 8L8 18l12 10M40 8l12 10-12 10M34 4l-8 28', 'Weld-Moment-of-Inertia':'M12 6h36M12 30h36M30 6v24', 'AutoPlot-Excel-to-Word':'M4 32V8M4 32h22M8 26l6-8 6 4 6-12M36 18h16M46 11l7 7-7 7',
   'PyMathcad-Worksheet':'M8 10h18M17 4v12M36 6l12 12M48 6L36 18M8 28h40', 'Modern-Portfolio-Theory':'M6 6v26h48M12 28c2-14 14-20 38-20',
   'Quality-Engineering':'M4 32h52M6 30c14 0 14-24 24-24s10 24 24 24M30 12v20'
  };
  function bld(id, x, y, kind) {           // x = 가운데, y = 앞면 바닥
    if (id === 'Floor-Response-Spectrum') {
      let s = box(x - 44, y, 88, 26, 96, C.cream);
      for (let f = 0; f < 3; f++) { s += rc(x - 44, y - 96 + f * 32, 88, 5, '#8aa08c'); for (let k = 0; k < 4; k++) s += rc(x - 36 + k * 20, y - 84 + f * 32, 12, 14, '#6d8472', 2); }
      return s;
    }
    if (id === 'Seismic-Analysis') {
      let s = box(x - 52, y, 46, 24, 88, C.steel) + rc(x - 46, y - 80, 34, 30, '#eef1ea', 3) + ln(`M${x - 42} ${y - 60}l8-10 6 7 6-9 6 12`, '#c8553d', 2.5) + rc(x - 46, y - 42, 34, 34, '#87938a', 2);
      s += rc(x + 6, y - 8, 44, 8, C.dark[1], 3) + ln(`M${x + 28} ${y - 8}C${x + 28} ${y - 40} ${x + 34} ${y - 70} ${x + 44} ${y - 98}`, '#4c6652', 4);
      for (const [a, b] of [[28, -36], [34, -67], [44, -98]]) s += `<circle cx="${x + a}" cy="${y + b}" r="9" fill="#e2b795" stroke="#8f6646" stroke-width="2"/>`;
      return s;
    }
    if (id.startsWith('ANSYS-Training')) {
      const n = +id.slice(-1), c = n < 6 ? C.sage : C.sand, h = 34 + n * 3;
      return box(x - 40, y, 80, 28, h, c) + rc(x - 7, y - h - 34, 14, 8, c[1]) + `<circle cx="${x}" cy="${y - h / 2}" r="16" fill="#f5f7f1"/><text x="${x}" y="${y - h / 2 + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#2e3a31">${n}</text>`;
    }
    const c = kind === 1 ? C.steel : kind === 2 ? C.clay : kind === 3 ? C.sand : C.sage, h = 50;
    return box(x - 44, y, 88, 28, h, c) + rc(x - 40, y - h + 28, 14, 22, '#59685e', 2) + rc(x - 18, y - h + 30, 52, 10, '#eef1ea', 2)
      + rc(x - 26, y - h - 22, 4, 12, '#59685e') + rc(x + 22, y - h - 22, 4, 12, '#59685e') + rc(x - 36, y - h - 62, 72, 44, '#f5f7f1', 5, 'stroke="#59685e" stroke-width="2.5"')
      + `<g transform="translate(${x - 30} ${y - h - 58})">${ln(G[id] || 'M8 10h44M8 18h44M8 26h28', '#4c6652', 3.4)}</g>`;
  }
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="7" cy="1" rx="17" ry="6" fill="#2e3a31" opacity=".13"/><rect x="-3" y="-10" width="6" height="11" fill="#8a7560"/><path d="M-15-10L0-46 15-10z" fill="#86a386"/><path d="M0-46L15-10H3z" fill="#6f8d71"/></g>`;
  const lab3 = (x, y) => {               // 가운데 내진시험장
    let s = rc(x - 86, y - 74, 172, 92, '#b9c2ba', 6) + rc(x - 58, y - 50, 116, 56, '#87938a', 4);
    s += rc(x - 82, y - 112, 9, 118, '#d9a92e') + rc(x + 73, y - 112, 9, 118, '#d9a92e');
    s += `<g class="shk">${box(x - 42, y - 6, 84, 30, 8, C.steel)}${box(x - 20, y - 20, 40, 14, 66, C.cream)}${rc(x - 14, y - 80, 28, 18, '#6d8472', 2)}${rc(x - 14, y - 56, 28, 28, '#c3cbbd', 2)}</g>`;
    return s + rc(x - 88, y - 124, 176, 14, '#e6b93c', 3) + rc(x - 88, y - 110, 176, 5, '#b98d22');
  };

  /* ---------- 자료: 홈 목록에서 읽기 ---------- */
  const WK = /^ANSYS-Training-Week(\d+)$/;
  const HOMEOF = { 'Seismic-Analysis': 'N', 'Ansys-Scripts': 'W3', 'APDL-Seismic-Analysis': 'W0', 'ANSYS-Training-Week1': 'S', 'Weld-Moment-of-Inertia': 'E2', 'Coherence': 'E1' };
  let P = {}, SEC = [];
  function data() {
    P = {}; SEC = [];
    hl.querySelectorAll('section').forEach(s => {
      const ids = [...s.querySelectorAll('a')].map(a => { const id = a.getAttribute('href').split('/').pop().replace(/\.html$/, ''); P[id] = { name: read(a.querySelector('b')), desc: read(a.querySelector('.ds')), href: a.getAttribute('href'), img: a.querySelector('img').getAttribute('src') }; return id });
      const at = HOMEOF[ids.find(i => HOMEOF[i])] || 'E2';
      SEC.push({ at: at[0], kind: +(at[1] || 0), name: read(s.querySelector('h2')), ids });
    });
  }

  /* ---------- 배치 ---------- */
  const COLS = { l: { N: 3, W: 2, E: 4, S: 4 }, p: { N: 3, W: 1, E: 2, S: 4 } };
  function layout(p) {
    const regs = ['N', 'E', 'S', 'W'].map(k => { const g = SEC.filter(s => s.at === k); return { k, g, name: k === 'E' ? X[7] : k === 'W' ? X[8] : g.map(s => s.name).join(' · ') } }).filter(r => r.g.length);
    const R = p ? { N: [170, 60, 660, 280], W: [20, 440, 230, 0], E: [540, 440, 440, 0], S: [100, 0, 800, 0] } : { N: [500, 30, 600, 250], W: [40, 300, 450, 0], E: [1080, 300, 650, 0], S: [470, 0, 660, 0] };
    const pitch = p ? 240 : 195, nodes = [], c = COLS[p ? 'p' : 'l'];
    const put = (r, y0, step) => { const b = R[r.k], cw = b[2] / c[r.k]; let row = 0;
      if (p && r.k === 'E') r.g.forEach((s, j) => s.ids.forEach((id, i) => { nodes.push({ id, kind: s.kind, reg: r.k, x: b[0] + cw * (j + .5), y: b[1] + y0 + step * i, cw }); row = Math.max(row, i + 1) }));
      else { let i = 0; r.g.forEach(s => { s.ids.forEach(id => { nodes.push({ id, kind: s.kind, reg: r.k, x: b[0] + cw * (i % c[r.k] + .5), y: b[1] + y0 + step * (i / c[r.k] | 0), cw }); i++ }); if (r.k === 'E') i = Math.ceil(i / c.E) * c.E }); row = Math.ceil(i / c[r.k]) }
      return row };
    const by = k => regs.find(r => r.k === k);
    let mid = 0; for (const k of ['W', 'E']) if (by(k)) mid = Math.max(mid, put(by(k), p ? 178 : 155, pitch));
    R.W[3] = R.E[3] = (p ? 208 : 155) + pitch * (mid - 1) + 80;
    if (by('N')) put(by('N'), p ? 195 : 170, 180);
    R.S[1] = R.W[1] + R.W[3] + (p ? 90 : 15);
    const sr = by('S') ? put(by('S'), p ? 165 : 128, p ? 190 : 164) : 1; R.S[3] = (p ? 165 : 128) + (p ? 190 : 164) * (sr - 1) + 84;
    regs.forEach(r => r.r = R[r.k]);
    const cx = p ? 395 : 800, cy = R.W[1] + R.W[3] / 2 - (p ? 0 : 15);
    return { w: p ? 1000 : 1770, h: R.S[1] + R.S[3] + 40, p, regs, nodes, R, cx, cy };
  }
  function picture(L) {
    const { w, h, p, regs, nodes, R, cx, cy } = L;
    let s = rc(-1500, -1500, w + 3000, h + 3000, '#d3ddcd'), g = '';
    for (let i = -1520; i < w + 1500; i += 80) g += `M${i} -1500V${h + 1500}`; for (let i = -1520; i < h + 1500; i += 80) g += `M-1500 ${i}H${w + 1500}`; s += ln(g, '#5e7a64', 1.5, 'opacity=".1"');   // 연한 색 대신 투명도: 휴대폰이 화면을 강제로 어둡게 바꿔도 선이 튀지 않음
    const road = (a, b, c, d) => [['#b9c4b5', 52, ''], ['#aab6a7', 40, ''], ['#f3f1e4', 3, 'stroke-dasharray="16 16"']].map(q => ln(`M${a} ${b}L${c} ${d}`, q[0], q[1], q[2] + ' style="stroke-linecap:butt"')).join('');
    s += road(cx, R.N[1] + 100, cx, R.S[1] + 100) + road(R.W[0] + 100, cy, R.E[0] + 100, cy);
    const isl = (r, c) => rc(r[0] + 6, r[1] + 16, r[2], r[3], '#2e3a31', 34, 'opacity=".13"') + rc(r[0], r[1] + 10, r[2], r[3], c[1], 32) + rc(r[0], r[1], r[2], r[3], c[0], 32) + rc(r[0] + 12, r[1] + 12, r[2] - 24, r[3] - 24, 'none', 22, 'stroke="#fff" stroke-opacity=".5" stroke-width="2.5"');
    const col = { N: ['#e4e8d6', '#bcc5ad'], E: ['#dde3de', '#b3beb6'], S: ['#dbe6d5', '#adbfa8'], W: ['#e9e3d0', '#c4bb9f'] };
    for (const a of regs) s += `<g data-r="${a.k}">${isl(a.r, col[a.k])}</g>`;
    s += isl([cx - 110, cy - 95, 220, 190], ['#eef1ea', '#bcc7bb']);
    /* 교육 구역: 1주차부터 이어지는 길 */
    const wk = nodes.filter(n => n.reg === 'S'); let d = '';
    wk.forEach((n, i) => { const y = n.y + 8, q = wk[i - 1]; if (!q) d = `M${n.x} ${y}`; else if (q.y === n.y) d += `H${n.x}`; else { const m = n.y - 108; d += `C${q.x + 100} ${q.y + 8} ${q.x + 100} ${m} ${q.x} ${m}H${n.x}C${n.x - 100} ${m} ${n.x - 100} ${y} ${n.x} ${y}` } });
    if (d) s += ln(d, '#f8f6ea', 12);
    const b = R.S[1], T = p ? [[90, 120], [150, 190], [70, 260], [880, 110], [930, 210], [840, 290], [330, 430], [470, 400], [50, b + 80], [45, b + 260], [955, b + 120], [950, b + 300], [320, b - 90], [480, b - 190], [310, 600]]
      : [[430, 100], [380, 190], [480, 235], [1140, 100], [1230, 180], [1330, 110], [1480, 200], [200, 170], [110, 240], [1620, 150], [260, b + 120], [380, b + 70], [150, b + 270], [330, b + 250], [90, b + 110], [1260, b + 100], [1400, b + 190], [1220, b + 300], [1560, b + 120], [1660, b + 270], [600, 375], [985, 370], [600, cy + 160], [990, cy + 165]];
    s += T.map((t, i) => tree(t[0], t[1], 1 + i % 3 * .18)).join('');
    s += nodes.slice().sort((a, b) => a.y - b.y).map(n => `<g data-n="${n.id}">${rc(n.x - 56, n.y - 122, 112, 142, 'transparent')}${bld(n.id, n.x, n.y, n.kind)}</g>`).join('');
    return s + lab3(cx, cy + 50);
  }

  /* ---------- 화면 ---------- */
  stage.innerHTML = '<svg aria-hidden="true"><g></g></svg><div class="xl"></div><div class="xz"><button type="button">＋</button><button type="button">－</button><button type="button">⌂</button></div><div class="xc">' + ['N', 'W', 'C', 'E', 'S'].map(d => `<button type="button" data-d="${d}"></button>`).join('') + '</div><aside class="xp" hidden></aside>';
  const cam = $('svg g'), lab = $('.xl'), pan = $('.xp'), pad = $('.xc'), zb = $$('.xz button');
  const vw = () => stage.clientWidth, vh = () => stage.clientHeight, phone = () => innerWidth <= 760;
  let L, act = null, sel = null, S = { x: 0, y: 0, s: 1 }, raf = 0, els = [], over = true;
  function view() {
    cam.setAttribute('transform', `translate(${vw() / 2 - S.x * S.s} ${vh() / 2 - S.y * S.s}) scale(${S.s})`);
    for (const e of els) {
      let x = (e.x - S.x) * S.s + vw() / 2;
      if (!e.id && over && phone()) { const w = (e.w = e.w || e.el.firstChild.offsetWidth) / 2 + 5; x = Math.min(vw() - w, Math.max(w, x)) }   // 휴대폰: 긴 구역 이름이 잘리지 않게 안쪽으로
      e.el.style.transform = `translate(${x}px,${(e.y - S.y) * S.s + vh() / 2 + (e.id ? 12 * S.s : 0)}px)`;
      if (e.id) { e.el.firstChild.style.maxWidth = Math.min(180, e.cw * S.s - 4) + 'px'; e.el.classList.toggle('off', e.cw * S.s < (L.p ? 62 : 92) || !!(L.p && act && e.reg !== act)) }
      else e.el.classList.toggle('off', !!(L.p && act && e.k !== act));   // 좁은 화면에서 구역을 열면 그 구역 이름만
    }
  }
  function go(t, snap) {
    cancelAnimationFrame(raf); if (snap || matchMedia('(prefers-reduced-motion:reduce)').matches) { S = t; view(); return }
    const a = S, t0 = performance.now();
    const f = now => { const k = Math.min(1, Math.max(0, (now - t0) / 520)), e = 1 - (1 - k) ** 3; S = { x: a.x + (t.x - a.x) * e, y: a.y + (t.y - a.y) * e, s: a.s * (t.s / a.s) ** e }; view(); if (k < 1) raf = requestAnimationFrame(f) };
    raf = requestAnimationFrame(f);
  }
  /* 목록 칸이 가리는 만큼 비켜서 맞춤 */
  function fit(r, open) {
    const pr = open && !phone() ? 340 : 0, pb = phone() ? (open ? vh() * .41 : 50) : 0, s = Math.min((vw() - pr - 24) / r[2], (vh() - pb - 24) / r[3], 1.5);
    return { x: r[0] + r[2] / 2 + pr / 2 / s, y: r[1] + r[3] / 2 + pb / 2 / s, s };
  }
  const all = () => fit([0, 0, L.w, L.h]), reg = k => L.regs.find(r => r.k === k), DN = k => X[' NESW'.indexOf(k)];
  function mark() {
    $$('button', pad).forEach(b => b.classList.toggle('on', b.dataset.d === act));
    els.forEach(e => e.el.classList.toggle('on', e.id ? e.id === sel : !!e.k && e.k === act));
    const a = act && reg(act); pan.hidden = !a; stage.classList.toggle('open', !!a); if (!a) return;
    const q = sel && P[sel];
    pan.innerHTML = `<header><h3>${esc(DN(a.k))} · ${esc(a.name)}</h3><button type="button" class="xx" aria-label="${esc(X[11])}">×</button></header>`
      + (q ? `<div class="xi"><img src="${q.img}" alt=""><div><b>${esc(q.name)}</b><p>${esc(q.desc)}</p><a href="${q.href}">${esc(X[10])}</a></div></div>` : '')
      + a.g.map(s => (a.g.length > 1 ? `<div class="xg">${esc(s.name)}</div>` : '') + s.ids.map(id => `<button type="button" class="xr${id === sel ? ' on' : ''}" data-id="${id}">${esc(P[id].name)}</button>`).join('')).join('');
    pan.scrollTop = 0; more();
  }
  /* 목록이 더 있으면 아래쪽을 흐리게 */
  const more = () => pan.classList.toggle('more', pan.scrollTop + pan.clientHeight < pan.scrollHeight - 6);
  pan.addEventListener('scroll', more, { passive: true });
  const zone = k => { const r = reg(k).r; return fit(L.p ? [r[0], r[1] - 45, r[2], r[3] + 60] : r, true) };   // 위쪽 구역 이름표 자리까지
  function region(k) { if (!reg(k)) return; act = k; sel = null; over = false; mark(); go(zone(k)) }
  function node(id) { const k = L.nodes.find(n => n.id === id).reg, was = act; act = k; sel = id; over = false; mark(); if (was !== k) go(zone(k)) }
  function home() { act = sel = null; over = true; mark(); go(all()) }
  function build() {
    X = TX[document.documentElement.lang] || TX.en; data(); L = layout(vw() / vh() < 1); stage.classList.toggle('p', L.p);
    stage.setAttribute('aria-label', X[0]); zb.forEach((b, i) => { b.title = X[12 + i]; b.setAttribute('aria-label', X[12 + i]) });
    $$('button', pad).forEach(b => b.textContent = b.dataset.d === 'C' ? X[5] : DN(b.dataset.d));
    cam.innerHTML = picture(L); lab.textContent = ''; els = [];
    const add = (o, cls, html, f) => { const el = document.createElement(f ? 'button' : 'div'); if (f) { el.type = 'button'; el.onclick = f } el.className = cls; el.innerHTML = `<span>${html}</span>`; lab.append(el); els.push({ ...o, el }) };
    for (const n of L.nodes) { const w = WK.exec(n.id); add(n, 'xn', esc(w ? X[9].replace('#', w[1]) : P[n.id].name), () => node(n.id)) }
    for (const a of L.regs) add({ x: a.r[0] + a.r[2] / 2, y: a.r[1] + 6, k: a.k }, 'xa', esc(L.p && a.k === 'W' ? a.g[0].name : a.name), () => region(a.k));
    add({ x: L.cx, y: L.cy - 93 }, 'xa xh', esc(L.p ? X[5] : X[6]));
    act = sel = null; over = true; mark(); go(all(), true);
  }

  /* ---------- 입력 ---------- */
  pad.onclick = e => { const b = e.target.closest('button'); if (b) b.dataset.d === 'C' ? home() : region(b.dataset.d) };
  pan.onclick = e => { const r = e.target.closest('.xr'); if (r) node(r.dataset.id); else if (e.target.closest('.xx')) home() };
  const lim = s => Math.min(3, Math.max(all().s * .8, s));
  const clamp = () => { S = { s: S.s, x: Math.min(L.w, Math.max(0, S.x)), y: Math.min(L.h, Math.max(0, S.y)) } };
  const zoomAt = (px, py, k) => { cancelAnimationFrame(raf); over = false; const s = lim(S.s * k), a = px - vw() / 2, b = py - vh() / 2; S = { s, x: a / S.s + S.x - a / s, y: b / S.s + S.y - b / s }; clamp(); view() };
  zb.forEach((b, i) => b.onclick = () => { if (i === 2) return home(); over = false; go({ ...S, s: lim(S.s * (i ? 1 / 1.4 : 1.4)) }) });
  /* 휠은 페이지 스크롤에 양보하고, Ctrl(터치패드 벌리기)일 때만 확대 */
  stage.addEventListener('wheel', e => { if (!e.ctrlKey || e.target.closest('.xp')) return; e.preventDefault(); const r = stage.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * .004)) }, { passive: false });
  const pts = new Map(); let moved = 0, downT = null;
  stage.addEventListener('pointerdown', e => { if (e.button || e.target.closest('.xp,.xc,.xz,.xl button')) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) { moved = 0; downT = e.target } stage.setPointerCapture(e.pointerId) });
  stage.addEventListener('pointermove', e => {
    const o = pts.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
    if (pts.size === 1) { moved += Math.hypot(n[0] - o[0], n[1] - o[1]); if (moved > 5) { cancelAnimationFrame(raf); over = false; stage.classList.add('drag'); S = { s: S.s, x: S.x - (n[0] - o[0]) / S.s, y: S.y - (n[1] - o[1]) / S.s }; clamp(); view() } }
    else { const q = [...pts].find(a => a[0] !== e.pointerId)[1], r = stage.getBoundingClientRect(), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; moved = 99; zoomAt((n[0] + q[0]) / 2 - r.left, (n[1] + q[1]) / 2 - r.top, d(n, q) / d(o, q)) }
    pts.set(e.pointerId, n);
  });
  const up = e => { if (!pts.delete(e.pointerId)) return; stage.classList.remove('drag'); if (moved > 5 || e.type !== 'pointerup' || !downT) return; const n = downT.closest('[data-n]'), r = downT.closest('[data-r]'); if (n) node(n.dataset.n); else if (r) region(r.dataset.r) };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  /* 지도를 고른 뒤 화살표 키: 게임처럼 그 방향 구역으로. 반대 방향·Esc 는 전체 보기 */
  stage.addEventListener('keydown', e => {
    if (e.key === 'Escape' && act) { home(); stage.focus(); return }
    if (e.target.closest('.xp')) return; const d = { ArrowUp: 'N', ArrowDown: 'S', ArrowLeft: 'W', ArrowRight: 'E' }[e.key]; if (!d) return;
    e.preventDefault(); act && { N: 'S', S: 'N', E: 'W', W: 'E' }[act] === d ? home() : region(d);
  });
  let pw = 0;
  new ResizeObserver(() => { if (!vw()) return; if (!L || (vw() / vh() < 1) !== L.p) build(); else if (over) go(all(), true); else if (act && vw() !== pw) go(zone(act), true); else view(); pw = vw() }).observe(stage);
  new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  build();
})();
