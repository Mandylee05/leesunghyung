/* 용접부 단면2차모멘트 재생 화면 (home/pdemo.js 엔진에 등록). 실제 프로그램(Python, Ver 1.0) 화면을 단순하게 다시 그린 것입니다.
   예제 = 계산과정 페이지 예제문제 2 와 같은 합성 값: 3면 용접(ㄷ자, 좌측 수직변) w 1,500 × d 1,200 mm, 필릿 8 mm, 단속 75-200
   계산은 tools/weld-moi-calculator.html 과 같은 선 방법(Line Method) 식으로 브라우저에서 직접 합니다(비드 정밀 적분). 회사 데이터 없음 */
PDEMO.register('weld', function (P) {
  const L = P.L, span = P.span, ease = P.ease;
  const W = 1200, H = 780, Y = 30;
  const MM_PER_FT = 304.8;
  const EX = { s: 8, l: 75, p: 200, w: 1500, d: 1200, pat: 2 };        // 예제 입력값(mm)

  /* ── 계산: tools/weld-moi-calculator.html 과 같은 식 ─────────────── */
  function g(x) {   // Python f"{x:g}"
    if (x === 0) return '0';
    const n = Math.floor(Math.log10(Math.abs(x)));
    if (n < -4 || n >= 6) { let [m, e] = x.toExponential(5).split('e'); m = m.replace(/\.?0+$/, ''); const k = +e; return `${m}e${k < 0 ? '-' : '+'}${String(Math.abs(k)).padStart(2, '0')}` }
    const s = x.toFixed(Math.max(0, 5 - n)); return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
  }
  function fx(x, n, grp = true) { let s = Math.abs(x).toFixed(n), [i, f] = s.split('.'); if (grp) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && /[1-9]/.test(s) ? '-' : '') + i + (f ? '.' + f : '') }
  function intervals(sp, l, p) {
    const half = sp / 2; if (l >= sp || 2 * l >= sp || l >= p) return [[0, half]];
    const gap = p - l, endIn = half - l, out = [[endIn, half]];
    for (let x = gap / 2; x + l <= endIn + 1e-9; x += p) out.push([x, x + l]);
    return out.sort((a, b) => b[1] - a[1]);
  }
  function side(sp, l, p) {
    const segs = intervals(sp, l, p); let eff = 0, Iown = 0;
    for (const [a, b] of segs) { eff += 2 * (b - a); Iown += (2 / 3) * (b ** 3 - a ** 3) }
    return { eff, Iown, n: 2 * segs.length, segs };
  }
  function compute(unit) {   // 3면_좌, 정밀 적분
    const k = unit === 'mm' ? 1 : 1 / MM_PER_FT, fd = unit === 'mm' ? 2 : 3;
    const w = EX.w * k, d = EX.d * k, t = .707 * EX.s * k, l = EX.l * k, p = EX.p * k;
    const Ws = side(w, l, p), Ds = side(d, l, p);
    const Lt = 2 * Ws.eff + Ds.eff, xbar = Ws.eff * w / Lt;
    const Ix = 2 * Ws.eff * (d / 2) ** 2 + Ds.Iown, Iz = 2 * (Ws.Iown + Ws.eff * (w / 2) ** 2) - Lt * xbar ** 2, J = Ix + Iz;
    const cz = d / 2, cx = w - xbar;
    return { unit, k, fd, w, d, t, Ws, Ds, Lt, xbar, Ix, Iz, J, cz, cx, Zx: Ix / cz, Zz: Iz / cx, n: 2 * Ws.n + Ds.n };
  }
  const R = { mm: compute('mm'), ft: compute('ft') };
  const F = (r, x) => fx(x, r.fd);

  /* ── 시간표(초) ─────────────────────────────────────────── */
  const T = 19;
  const tm = { pat: 1.0, s: [1.6, 1.8], l: [2.1, 2.5], p: [2.9, 3.4], w: [4.1, 4.7], d: [5.1, 5.7], enter: 5.9, num: [6.2, 7.0], bead: [6.2, 7.4], sheet: [6.6, 8.6], scroll: [9.3, 11.1],
    copy: 12.1, modal: [12.25, 13.25], ok: 13.1, doc: [13.5, 13.9], paste: 14.75, docOut: [15.9, 16.3], ft: 16.9, fade: [17.9, 18.5] };
  const BOOT = (tm.fade[0] + tm.fade[1]) / 2;          // 이 시각부터 처음 상태
  const RY = i => Y + 195 + i * 23, MY = i => Y + 335 + i * 23;   // 배치 형태·계산 방식 라디오 줄 위치
  const cursor = [[0, 800, 600], [.45, 800, 600], [.9, 34, RY(2) + 9], [1.3, 34, RY(2) + 9], [1.5, 70, Y + 132], [1.85, 70, Y + 132], [2.0, 212, Y + 132], [2.6, 212, Y + 132], [2.85, 342, Y + 132],
    [3.6, 342, Y + 132], [4.0, 228, Y + 399], [4.8, 228, Y + 399], [5.0, 228, Y + 431], [6.0, 228, Y + 431], [6.9, 700, Y + 520], [8.9, 700, Y + 520], [9.2, 840, Y + 560], [11.3, 840, Y + 560],
    [12.0, 1004, Y + 285], [12.4, 1004, Y + 285], [12.95, 912, Y + 398], [13.3, 912, Y + 398], [13.95, 960, Y + 530], [15.8, 960, Y + 530], [16.75, 290, Y + 54], [17.6, 290, Y + 54], [18.3, 800, 600], [19, 800, 600]];
  const clicks = [[tm.pat, '#w-pt2'], [1.5, '#w-s'], [2.0, '#w-l'], [2.85, '#w-p'], [4.05, '#w-w'], [5.05, '#w-d'], [tm.copy, '#w-btxt'], [tm.ok, '#w-ok'], [14.0], [tm.ft, '#w-uft']];
  const keys = [[tm.enter - .1, tm.enter + .4, 'Enter'], [14.2, 14.7, 'Ctrl + V']];

  /* ── 화면 글자 ─────────────────────────────────────────── */
  const PATS = () => [L('2-line weld - parallel to width (w)', '2줄 용접 - 너비(w) 변 평행 배치'), L('2-line weld - parallel to depth (d)', '2줄 용접 - 깊이(d) 변 평행 배치'),
    L('3-side weld - C shape (left vertical)', '3면 용접 - ㄷ자 배치 (좌측 수직변)'), L('3-side weld - reversed C (right vertical)', '3면 용접 - 역ㄷ자 배치 (우측 수직변)'), L('4-side all-around weld (closed)', '4면 전체 둘레 용접 (폐단면)')];
  const ROWS = () => [[L('X (horizontal)', 'X축 (수평)'), L('Moment of inertia (Ix)', '단면2차모멘트 (Ix)'), 'Ix', '³', '⁴'], [L('Z (horizontal)', 'Z축 (수평)'), L('Moment of inertia (Iz)', '단면2차모멘트 (Iz)'), 'Iz', '³', '⁴'],
    [L('Y (torsion)', 'Y축 (회전)'), L('Polar moment (Jy)', '극단면2차모멘트 (Jy)'), 'J', '³', '⁴'], [L('X (bending)', 'X축 (굽힘)'), L('Section modulus (Zx = Ix / cz)', '단면계수 (Zx = Ix / cz)'), 'Zx', '²', '³'],
    [L('Z (bending)', 'Z축 (굽힘)'), L('Section modulus (Zz = Iz / cx)', '단면계수 (Zz = Iz / cx)'), 'Zz', '²', '³']];
  const brk = r => L(`width ${r.Ws.n}×2 + depth ${r.Ds.n}`, `너비 ${r.Ws.n}개×2 + 깊이 ${r.Ds.n}개`);
  const ltStr = r => r.unit === 'mm' ? `${fx(r.Lt, 2)} mm` : `${fx(r.Lt, 3)} ft (${fx(r.Lt * MM_PER_FT, 0)} mm)`;
  const tdS = r => r.unit === 'mm' ? fx(r.t, 3, false) : fx(r.t, 5, false);

  /* 계산서 텍스트(복사 → Word 붙여넣기): 프로그램 plain_report_text 와 같은 문장 */
  function report(r) {
    const u = r.unit, dim = u === 'mm' ? `w = ${g(EX.w)} mm, d = ${g(EX.d)} mm` : `w = ${g(r.w)} ft (${g(EX.w)} mm), d = ${g(r.d)} ft (${g(EX.d)} mm)`;
    return [L(`[Weld moment of inertia summary - unit: ${u}]`, `[용접 단면2차모멘트 계산 요약 - 단위: ${u}]`),
      L('- Weld symbol: ', '- 용접 기호: ') + `${EX.s} ◣ ${EX.l}-${EX.p}`,
      L('- Pattern: ', '- 배치 형태: ') + `${PATS()[2]} (${dim})`,
      L('- Weld group centroid: from vertical line ', '- 용접군 도심 위치: 수직선으로부터 ') + `x̄ = w_eff·w/Lt = ${F(r, r.xbar)} ${u} (cx = ${F(r, r.cx)} ${u})`,
      L(`- Total weld beads: ${r.n}`, `- 총 용접 비드: ${r.n}개`) + ` (${brk(r)}), Lt = ${ltStr(r)}`,
      `- I_ux = ${F(r, r.Ix)} ${u}³  (c_z = ${g(r.cz)} ${u}, Z_ux = ${F(r, r.Zx)} ${u}²)`,
      `- I_uz = ${F(r, r.Iz)} ${u}³  (c_x = ${F(r, r.cx)} ${u}, Z_uz = ${F(r, r.Zz)} ${u}²)`,
      `- J_uy = ${F(r, r.J)} ${u}³`,
      L(`- Throat t = ${tdS(r)} ${u} applied: `, `- 목두께 t = ${tdS(r)} ${u} 반영: `) + `Ix = ${F(r, r.Ix * r.t)} ${u}⁴, Iz = ${F(r, r.Iz * r.t)} ${u}⁴, Jy = ${F(r, r.J * r.t)} ${u}⁴`];
  }

  /* Mathcad 형식 계산서(프로그램 4번 칸) */
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`, sb = (a, b) => `${a}<sub>${b}</sub>`;
  const sum = lo => `<span class="sm"><small>&nbsp;</small><span>∑</span><small>${lo}</small></span>`;
  const eq = (lhs, res) => `<div class="eq${res ? '' : ' nr'}"><span class="l">${lhs}</span>${res ? `<span class="fl"></span><span>=</span><span class="bx">${res}</span>` : ''}</div>`;
  const info = (k, v) => `<span class="k">${k}</span><span>:</span><span>${v}</span>`;
  function refSvg() {
    const Rc = '#E53935', D = '#666', x1 = 70, x2 = 132, y1 = 30, y2 = 104, xm = 101, ym = 67, gx = x1 + 21;
    const cen = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.2"/><path d="M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 0 0 ${cx - r},${cy} Z M${cx},${cy} L${cx},${cy + r} A${r},${r} 0 0 0 ${cx + r},${cy} Z" fill="#111"/>`;
    const ln = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${Rc}" stroke-width="3.2"/>`;
    return `<svg width="200" height="140" viewBox="0 0 200 140"><defs><marker id="weld-ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#555"/></marker></defs>
    <line x1="14" y1="68" x2="34" y2="68" stroke="#555" stroke-width="1.3" marker-end="url(#weld-ar)"/><text x="38" y="72" font-size="11" font-weight="700" fill="#555">X</text>
    <line x1="14" y1="68" x2="14" y2="48" stroke="#555" stroke-width="1.3" marker-end="url(#weld-ar)"/><text x="14" y="42" font-size="11" font-weight="700" fill="#555" text-anchor="middle">Z</text>${cen(14, 68, 4.2)}<text x="14" y="84" font-size="11" font-weight="700" fill="#333" text-anchor="middle">G</text>
    <line x1="${x1}" y1="${y1 - 3}" x2="${x1}" y2="${y1 - 16}" stroke="${D}"/><line x1="${x2}" y1="${y1 - 3}" x2="${x2}" y2="${y1 - 16}" stroke="${D}"/>
    <line x1="${xm - 9}" y1="${y1 - 11}" x2="${x1}" y2="${y1 - 11}" stroke="${D}" marker-end="url(#weld-ar)"/><line x1="${xm + 9}" y1="${y1 - 11}" x2="${x2}" y2="${y1 - 11}" stroke="${D}" marker-end="url(#weld-ar)"/><text x="${xm}" y="${y1 - 7}" font-size="12" font-weight="700" text-anchor="middle" fill="#111">w</text>
    <line x1="${x1 - 3}" y1="${y1}" x2="${x1 - 18}" y2="${y1}" stroke="${D}"/><line x1="${x1 - 3}" y1="${y2}" x2="${x1 - 18}" y2="${y2}" stroke="${D}"/>
    <line x1="${x1 - 12}" y1="${ym - 8}" x2="${x1 - 12}" y2="${y1}" stroke="${D}" marker-end="url(#weld-ar)"/><line x1="${x1 - 12}" y1="${ym + 8}" x2="${x1 - 12}" y2="${y2}" stroke="${D}" marker-end="url(#weld-ar)"/><text x="${x1 - 12}" y="${ym + 4}" font-size="12" font-weight="700" text-anchor="middle" fill="#111">d</text>
    <rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="none" stroke="#E0E0E0"/>${ln(x1, y1, x2, y1)}${ln(x1, y2, x2, y2)}${ln(x1, y1, x1, y2)}
    ${cen(gx, ym, 5)}<line x1="${gx}" y1="${ym + 5}" x2="${gx}" y2="${y2 + 22}" stroke="${D}"/><line x1="${x1}" y1="${y2 + 3}" x2="${x1}" y2="${y2 + 22}" stroke="${D}"/>
    <text x="${gx + 6}" y="${y2 + 20}" font-size="11" font-weight="700" font-family="Times New Roman,serif" fill="#111">x̄ = w²/L</text></svg>`;
  }
  function sheet(r) {
    const u = r.unit, F2 = x => F(r, x), Iux = sb('<b>I</b>', 'ux'), Iuz = sb('<b>I</b>', 'uz'), Juy = sb('<b>J</b>', 'uy'), Lt = sb('L', 't'), td = tdS(r);
    const rows = [`<b>L</b> &nbsp;=&nbsp; 2w + d`, `x̄ &nbsp;=&nbsp; ${fr('w²', 'L')} &nbsp;(${L('from left vertical', '좌측 수직선 기준')})`, `${Iux} &nbsp;=&nbsp; ${fr('d² (6w + d)', '12')}`, `${Iuz} &nbsp;=&nbsp; ${fr('w³ (w + 2d)', '3L')}`, `${Juy} &nbsp;=&nbsp; ${Iux} + ${Iuz}`];
    const dimv = v => u === 'mm' ? `${g(v)} mm` : `${g(v * r.k)} ft (${g(v)} mm)`;
    const beadSpec = L(`weld length l = <b>${EX.l} mm</b>, &nbsp;pitch p = <b>${EX.p} mm</b> &nbsp;(gap = ${EX.p - EX.l} mm, &nbsp;ratio η = ${fr(EX.l, EX.p)} = ${fx(EX.l / EX.p, 4, false)})`,
      `용접길이 l = <b>${EX.l} mm</b>, &nbsp;피치 p = <b>${EX.p} mm</b> &nbsp;(빈 간격 = ${EX.p - EX.l} mm, &nbsp;비율 η = ${fr(EX.l, EX.p)} = ${fx(EX.l / EX.p, 4, false)})`);
    let h = `<h3>${L('1. Reference formula (Line Method)', '1. 적용 단면2차모멘트 표준 공식 (Reference Formula - Line Method)')}</h3><div class="ref">${refSvg()}<div class="f">${rows.map(x => `<div class="row">${x}</div>`).join('')}</div></div>`;
    h += `<p class="sml">${L('※ Intermittent weld: the pitch ratio uses η = l / p in the formula above; the exact method integrates the real bead positions', '※ 단속 용접 시: 피치 비율 근사는 위 식에 η = l / p 적용, 정밀 적분은 실제 비드 구간 적분 적용')}</p>`;
    h += `<h3>${L('2. Weld &amp; Section Information', '2. 용접 제원 및 기하학적 조건 (Weld &amp; Section Information)')}</h3><div class="inf">`;
    h += info(L('Weld pattern', '용접 배치 형태'), `<b>${PATS()[2]}</b>`);
    h += info(L('Outer dimensions', '외형 치수'), `w = <b>${dimv(EX.w)}</b>&nbsp; (${L('X dir.', 'X방향')}), &nbsp; d = <b>${dimv(EX.d)}</b>&nbsp; (${L('Z dir.', 'Z방향')})`);
    h += info(L('Group centroid', '용접군 도심 위치'), `${L('from left vertical', '좌측 수직선 기준')} &nbsp;x̄ = ${fr('∑(Lᵢ · xᵢ)', Lt)} = ${fr(sb('w', 'eff'), Lt)} · w = <b>${F2(r.xbar)} ${u}</b> &nbsp;(${sb('c', 'x')} = w - x̄ = ${F2(r.cx)} ${u})`);
    h += info(L('Fillet leg', '필렛 용접 각장'), `s = <b>${EX.s} mm</b> &nbsp;→&nbsp; t = 0.707 · s = <b>${u === 'mm' ? `${td} mm` : `${td} ft (${fx(.707 * EX.s, 3, false)} mm)`}</b>`);
    h += info(L('Width side weld', '너비 변 용접'), beadSpec) + info(L('Depth side weld', '깊이 변 용접'), beadSpec);
    h += info(L('Beads / weld length', '총 비드 / 용접길이'), `N = <b>${r.n}${L('', ' 개')}</b> (${brk(r)}) &nbsp;→&nbsp; ${Lt} = <b>${ltStr(r)}</b>`);
    h += `</div><h3>${L(`3. Line-based moment of inertia and section modulus (${u}³, ${u}²)`, `3. 선(Line) 기준 단면2차모멘트 및 단면계수 산출 (단위: ${u}³, ${u}²)`)}</h3><h4>3.1 ${L('Bending about X-X axis', 'X-X 축 굽힘 (about X-X axis)')}</h4>`;
    h += eq(`${Iux} &nbsp;=&nbsp; ${sum('beads')} ∫ z<sup>2</sup> dL`, `${F2(r.Ix)} ${u}³`);
    h += eq(`${sb('<b>c</b>', 'z')} &nbsp;=&nbsp; ${fr('d', '2')} &nbsp;=&nbsp; ${g(r.cz)} ${u}`);
    h += eq(`${sb('<b>Z</b>', 'ux')} &nbsp;=&nbsp; ${fr(sb('I', 'ux'), sb('c', 'z'))} &nbsp;=&nbsp; ${fr(F2(r.Ix), g(r.cz))}`, `${F2(r.Zx)} ${u}²`);
    h += `<h4>3.2 ${L('Bending about Z-Z centroidal axis', 'Z-Z 축 굽힘 (about Z-Z centroidal axis)')}</h4>`;
    h += eq(`${Iuz} &nbsp;=&nbsp; ${sum('beads')} ∫ (x - x̄)<sup>2</sup> dL`, `${F2(r.Iz)} ${u}³`);
    h += eq(`${sb('<b>c</b>', 'x')} &nbsp;=&nbsp; w - x̄ &nbsp;=&nbsp; ${g(r.w)} - ${F2(r.xbar)} &nbsp;=&nbsp; ${F2(r.cx)} ${u}`);
    h += eq(`${sb('<b>Z</b>', 'uz')} &nbsp;=&nbsp; ${fr(sb('I', 'uz'), sb('c', 'x'))} &nbsp;=&nbsp; ${fr(F2(r.Iz), F2(r.cx))}`, `${F2(r.Zz)} ${u}²`);
    h += `<h4>3.3 ${L('Polar moment about Y-Y axis (twisting)', 'Y-Y 축 회전 / 비틀림 (Polar Moment of Inertia for Twisting)')}</h4>`;
    h += eq(`${Juy} &nbsp;=&nbsp; ${Iux} + ${Iuz} &nbsp;=&nbsp; ${F2(r.Ix)} + ${F2(r.Iz)}`, `${F2(r.J)} ${u}³`);
    h += `<h3>${L(`4. Actual section properties with throat t = ${td} ${u} (${u}⁴)`, `4. 이론 목두께(t = ${td} ${u}) 반영 실제 단면 특성 (단위: ${u}⁴)`)}</h3>`;
    for (const [a, b, v] of [[sb('<b>I</b>', 'x'), Iux, r.Ix], [sb('<b>I</b>', 'z'), Iuz, r.Iz], [sb('<b>J</b>', 'y'), Juy, r.J]]) h += eq(`${a} &nbsp;=&nbsp; ${b} · t &nbsp;=&nbsp; ${F2(v)} × ${td}`, `${F2(v * r.t)} ${u}⁴`);
    return h;
  }

  /* 용접 평면도(XZ): 비드를 실제 위치대로, 둘레 순서로 하나씩 */
  const DG = { x: 20, y: Y + 494, w: 390, h: 240 };
  const geo = (() => {
    const r = R.mm, cw = DG.w, chh = DG.h, sc = Math.min(Math.max(cw - 165, 80) / r.w, Math.max(chh - 110, 60) / r.d);
    const rw = r.w * sc, rh = r.d * sc, cx = cw / 2 - 10, cy = chh / 2 + 2, x1 = cx - rw / 2, x2 = cx + rw / 2, y1 = cy - rh / 2, y2 = cy + rh / 2;
    const segs = [];
    for (const [a, b] of r.Ws.segs) for (const yy of [y1, y2]) segs.push([cx + a * sc, yy, cx + b * sc, yy], [cx - b * sc, yy, cx - a * sc, yy]);
    for (const [a, b] of r.Ds.segs) segs.push([x1, cy + a * sc, x1, cy + b * sc], [x1, cy - b * sc, x1, cy - a * sc]);
    const ang = s => { const a = Math.atan2((s[1] + s[3]) / 2 - cy, (s[0] + s[2]) / 2 - cx); return (a + Math.PI * 1.5) % (Math.PI * 2) };   // 왼쪽 위부터 시계 방향
    segs.sort((p, q) => ang(p) - ang(q));
    return { sc, cx, cy, x1, x2, y1, y2, segs, gx: x1 + r.xbar * sc };
  })();
  function diagram(stage, nb, unit) {
    if (!stage) return '';
    const r = R[unit], { cx, cy, x1, x2, y1, y2, segs, gx } = geo, cw = DG.w, chh = DG.h;
    const T2 = (x, y, t, a = 'middle', st = '') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="12.5" fill="#111" ${st}>${t}</text>`;
    let o = `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="#F4F6F9" stroke="#999" stroke-width="2"/>
      <line x1="${cx}" y1="${y1 - 12}" x2="${cx}" y2="${y2 + 12}" stroke="#bbb" stroke-dasharray="6 3"/><line x1="${x1 - 12}" y1="${cy}" x2="${x2 + 12}" y2="${cy}" stroke="#bbb" stroke-dasharray="6 3"/>`;
    for (let i = 0; i < nb; i++) { const s = segs[i]; o += `<line x1="${s[0]}" y1="${s[1]}" x2="${s[2]}" y2="${s[3]}" stroke="#E53935" stroke-width="4"/>` }
    if (nb >= segs.length) o += `<line x1="${gx}" y1="${y1 - 10}" x2="${gx}" y2="${y2 + 10}" stroke="#1976D2" stroke-dasharray="4 2" stroke-width="1.5"/><circle cx="${gx}" cy="${cy}" r="3.5" fill="#1976D2" stroke="#fff"/>` + T2(gx + 7, cy - 7, `G (x̄=${g(r.xbar)})`, 'start', 'font-size="11" font-weight="700" fill="#1976D2"');
    o += T2(cx, y1 - 14, `w = ${g(r.w)} ${unit}`, 'middle', 'font-weight="700" fill="#1F4E79"') + T2(x2 + 8, cy + 4, `d = ${g(r.d)} ${unit}`, 'start', 'font-weight="700" fill="#1F4E79"');
    const ox = 26, oy = chh - 24;
    o += `<g stroke="#111" stroke-width="2"><line x1="${ox}" y1="${oy}" x2="${ox + 26}" y2="${oy}"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 26}"/></g><path d="M${ox + 30},${oy} l-7,-4 v8z M${ox},${oy - 30} l-4,7 h8z" fill="#111"/>` +
      T2(ox + 38, oy + 4, 'X', 'middle', 'font-weight="700"') + T2(ox, oy - 34, 'Z', 'middle', 'font-weight="700"') +
      `<circle cx="${ox}" cy="${oy}" r="5" fill="#fff" stroke="#D32F2F" stroke-width="2"/><circle cx="${ox}" cy="${oy}" r="2" fill="#D32F2F"/>` + T2(ox + 36, oy - 16, L('Y (rotation)', 'Y (회전축)'), 'middle', 'font-size="11" font-weight="700" fill="#D32F2F"');
    o += `<text x="${cw - 10}" y="18" text-anchor="end" font-size="12.5" fill="#E53935">■ ${L('Red: weld (intermittent beads)', '빨간선: 용접부 (단속 비드 배치)')}</text>`;
    if (nb >= segs.length) o += T2(cw - 10, chh - 26, L(`Total beads: ${r.n} (${brk(r)})`, `총 비드 수: ${r.n}개 (${brk(r)})`), 'end', 'font-weight="700" fill="#0F2C59"') +
      T2(cw - 10, chh - 10, L('Total weld length', '총 용접길이') + ' Lt = ' + (unit === 'mm' ? `${fx(r.Lt, 2)} mm` : `${fx(r.Lt, 3)} ft`), 'end');
    return `<svg width="${cw}" height="${chh}" viewBox="0 0 ${cw} ${chh}" font-family="Malgun Gothic,Noto Sans KR,sans-serif">${o}</svg>`;
  }

  /* ── HTML ─────────────────────────────────────────────── */
  const CSS = `<style>
  .pdg .weld-fs{position:absolute;border:1px solid #b9b5ae;border-radius:4px;background:#e8e6e2}
  .pdg .weld-lg{position:absolute;font-weight:700;font-size:15px;color:#1F4E79;white-space:nowrap}
  .pdg .weld-b{position:absolute;font-weight:700;font-size:13.5px;white-space:nowrap}
  .pdg .weld-h{position:absolute;font-size:12px;text-align:center;white-space:nowrap}
  .pdg .weld-note{position:absolute;font-size:11.5px;color:#666;white-space:nowrap}
  .pdg .weld-in{position:absolute;background:#fff;border:1px solid #9a9a9a;height:26px;padding:3px 8px;font-size:14px;line-height:18px;white-space:nowrap}
  .pdg .weld-in.c{text-align:center}
  .pdg .weld-in.foc{border-color:#1F4E79;box-shadow:0 0 0 2px #1F4E7933}
  .pdg .weld-in.foc::after{content:"";display:inline-block;width:1px;height:16px;background:#111;vertical-align:-3px;margin-left:1px}
  .pdg .weld-rd{position:absolute;display:flex;align-items:center;gap:7px;font-size:13.5px;white-space:nowrap}
  .pdg .weld-rd i{width:13px;height:13px;border-radius:50%;border:1px solid #777;background:#fff;position:relative;flex:none}
  .pdg .weld-rd.on i::after{content:"";position:absolute;left:3px;top:3px;width:5px;height:5px;border-radius:50%;background:#111}
  .pdg .weld-rd.ck i{border-radius:2px}.pdg .weld-rd.ck i::after{content:"✕";position:absolute;inset:0;font-size:10px;line-height:11px;text-align:center;font-weight:700}
  .pdg .weld-fs~.qb{white-space:nowrap}
  .pdg .weld-tb{position:absolute;border-collapse:collapse;background:#fff;font-size:13px;table-layout:fixed}
  .pdg .weld-tb th{background:#eeece8;border:1px solid #c9c6c0;font-weight:700;height:26px;padding:0 4px;white-space:nowrap;overflow:hidden}
  .pdg .weld-tb td{height:24px;padding:0 6px;white-space:nowrap;overflow:hidden}
  .pdg .weld-tb td.c{text-align:center}.pdg .weld-tb td.n{text-align:right;font-variant-numeric:tabular-nums}
  .pdg .weld-tb td.hl{background:#FFF8DC}
  .pdg .weld-dg{position:absolute;background:#fff;border:1px solid #d6d6d6}
  .pdg .weld-sh{position:absolute;border:1px solid #ccc;overflow:hidden;background-color:#fff;background-image:linear-gradient(#EDF4FA 1px,transparent 1px),linear-gradient(90deg,#EDF4FA 1px,transparent 1px);background-size:18px 18px}
  .pdg .weld-shi{position:absolute;left:0;top:0;width:720px;padding:4px 14px 14px;font-size:13px;line-height:1.45}
  .pdg .weld-shi h3{color:#1F4E79;font-size:14.5px;margin:10px 0 4px;border-bottom:1px solid #B8CCE4;padding-bottom:3px;white-space:nowrap}
  .pdg .weld-shi h4{font-size:13.5px;margin:7px 0 2px 4px;white-space:nowrap}
  .pdg .weld-shi .ref{display:flex;gap:10px;align-items:flex-start}
  .pdg .weld-shi .ref svg{flex:none}
  .pdg .weld-shi .ref .f{border-left:1px solid #D8E2EC;padding-left:18px;font:16px "Times New Roman","Noto Serif",serif}
  .pdg .weld-shi .ref .f .row{height:30px;line-height:30px;white-space:nowrap}
  .pdg .weld-shi .sml{font-size:11.5px;color:#555;margin:2px 0 0 18px;white-space:nowrap}
  .pdg .weld-shi .inf{display:grid;grid-template-columns:8.6em 10px auto;gap:1px 6px;font-size:12.5px;margin-left:8px;align-items:center;white-space:nowrap}
  .pdg .weld-shi .inf .k::before{content:"• "}
  .pdg .weld-shi .inf b{color:#0F2C59}
  .pdg .weld-shi .eq{display:grid;grid-template-columns:auto minmax(12px,1fr) 20px auto;align-items:center;margin:1px 0 1px 18px;width:660px;font:16px "Times New Roman","Noto Serif",serif;white-space:nowrap;min-height:33px}
  .pdg .weld-shi .eq .fl{border-bottom:1px dotted #c0c8d0;margin:0 8px}
  .pdg .weld-shi .eq.nr{display:block;width:auto}
  .pdg .weld-shi .eq .bx{background:#FFF8DC;border:1px solid #D4A017;padding:1px 10px;font-weight:700;color:#0B3D91;min-width:12.5em;text-align:right}
  .pdg .weld-shi .fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.8em;margin:0 3px;line-height:1.25}
  .pdg .weld-shi .fr>span:first-child{border-bottom:1px solid currentColor;padding:0 3px}
  .pdg .weld-shi .sm{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;margin:0 3px}
  .pdg .weld-shi .sm small{font:10.5px "Segoe UI",sans-serif}.pdg .weld-shi .sm span{font-size:1.5em}
  .pdg .weld-sb{position:absolute;width:14px;background:#f0f0f0;border-left:1px solid #d0d0d0}
  .pdg .weld-sb i{position:absolute;left:2px;right:2px;background:#c8c8c8;border-radius:2px}
  .pdg .weld-dlg{position:absolute;background:#fff;border:1px solid #9a9a9a;border-radius:6px;box-shadow:0 18px 40px -12px #0007;opacity:0;z-index:12;padding:16px 20px}
  .pdg .weld-dlg h5{margin:0 0 8px;font-size:15px;color:#1F4E79}.pdg .weld-dlg p{margin:0;font-size:13px}
  .pdg .weld-doc .xt{background:#2b579a}
  .pdg .weld-doc{background:#e9e9e9}
  .pdg .weld-pg{position:absolute;left:18px;right:18px;top:44px;bottom:0;background:#fff;box-shadow:0 0 0 1px #d4d4d4;padding:16px 22px;font:12.5px/1.75 "Malgun Gothic","Noto Sans KR",sans-serif;white-space:pre;overflow:hidden}
  .pdg .weld-pg .ln{opacity:0}
  .pdg .weld-fl{position:absolute;left:0;right:0;top:30px;bottom:0;background:#f0f0f0;opacity:0;z-index:16;pointer-events:none}
  </style>`;
  const TX = { x: 442, y: Y + 76, cols: [120, 228, 195, 195] };
  const SH = { x: 442, y: Y + 312, w: 724, h: 420 };
  const DLG = { x: 640, y: Y + 300, w: 330, h: 128 };
  const DOC = { x: 330, y: Y + 280, w: 800, h: 300 };
  function thead(u) { return `<colgroup>${TX.cols.map(c => `<col style="width:${c}px">`).join('')}</colgroup><tr><th>${L('Axis', '기준 축')}</th><th>${L('Item (symbol)', '항목 (기호)')}</th><th>${L('Line basis', '선(Line) 기준')} [${u}³ / ${u}²]</th><th>${L('With throat t', '목두께(t) 반영')} [${u}⁴ / ${u}³]</th></tr>` }
  function html() {
    const rd = (id, x, y, txt, on) => `<div class="weld-rd${on ? ' on' : ''}" id="${id}" style="left:${x}px;top:${y}px"><i></i>${txt}</div>`;
    const inp = (id, x, y, w, c) => `<div class="weld-in${c ? ' c' : ''}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px"></div>`;
    return CSS + `<div class="tb"><span class="ic"></span>${L('Weld Moment of Inertia Calculator', '용접 단면2차모멘트 계산기')}<span class="wb"><span>—</span><span>☐</span><span>✕</span></span></div>
    <div class="weld-lg" style="left:14px;top:${Y + 6}px">${L('1. Units and weld dimensions', '1. 단위계 및 용접·치수 입력')}</div>
    <div class="weld-fs" style="left:10px;top:${Y + 30}px;width:410px;height:426px"></div>
    <div class="weld-b" style="left:26px;top:${Y + 45}px;color:#1F4E79">${L('Unit system:', '단위계 선택:')}</div>
    ${rd('w-umm', 130, Y + 45, L('mm (millimeter)', 'mm (밀리미터)'), 1)}${rd('w-uft', 284, Y + 45, L('ft (feet)', 'ft (피트)'), 0)}
    <div class="ab" style="left:24px;top:${Y + 72}px;width:382px;height:1px;background:#b9b5ae"></div>
    <div class="weld-b" style="left:26px;top:${Y + 80}px">${L('Weld symbol (each entered in mm, as on drawing):', '용접 기호 제원 (도면 mm 기준 개별 입력):')}</div>
    <div class="weld-h" style="left:26px;top:${Y + 101}px;width:88px">${L('Leg s [mm]', '각장 s [mm]')}</div><div class="weld-h" style="left:150px;top:${Y + 101}px;width:124px">${L('Weld length l [mm]', '용접 길이 l [mm]')}</div><div class="weld-h" style="left:290px;top:${Y + 101}px;width:104px">${L('Pitch p [mm]', '피치 p [mm]')}</div>
    ${inp('w-s', 26, Y + 119, 88, 1)}<svg class="ab" style="left:122px;top:${Y + 121}px" width="30" height="22"><path d="M3 3 L3 19 L26 19 Z" fill="none" stroke="#E53935" stroke-width="2"/><line x1="3" y1="19" x2="15" y2="9" stroke="#E53935" stroke-width="1.5"/></svg>
    ${inp('w-l', 160, Y + 119, 104, 1)}<div class="ab" style="left:272px;top:${Y + 122}px;font-weight:700">–</div>${inp('w-p', 290, Y + 119, 104, 1)}
    <div class="weld-note" style="left:26px;top:${Y + 151}px">${L('※ For a continuous weld, leave [weld length l] and [pitch p] empty.', '※ 연속 용접일 경우 [용접 길이 l]과 [피치 p] 칸을 비워두세요.')}</div>
    <div class="weld-b" style="left:26px;top:${Y + 173}px">${L('Weld pattern:', '용접 배치 형태:')}</div>
    ${PATS().map((s, i) => rd('w-pt' + i, 28, RY(i), s, 0)).join('')}
    <div class="weld-b" style="left:26px;top:${Y + 313}px">${L('Intermittent weld method:', '단속 용접 계산 방식:')}</div>
    ${rd('w-m0', 28, MY(0), L('Exact bead positions (beads at both ends)', '실제 비드 위치 적분 (양 끝단 배치)'), 1)}${rd('w-m1', 28, MY(1), L('Simple pitch ratio approximation (η = l / p)', '단순 피치 비율 근사 (η = l / p)'), 0)}
    <div class="ab" style="left:26px;top:${Y + 390}px;font-size:13.5px">${L('Width w (X, mm):', '너비 w (X축, mm):')}</div>${inp('w-w', 160, Y + 386, 136, 0)}
    <div class="ab" style="left:26px;top:${Y + 422}px;font-size:13.5px">${L('Depth d (Z, mm):', '깊이 d (Z축, mm):')}</div>${inp('w-d', 160, Y + 418, 136, 0)}
    <div class="weld-lg" style="left:14px;top:${Y + 464}px">${L('2. Weld shape and coordinates (plan XZ)', '2. 용접 형상 및 좌표계 (평면도 XZ)')}</div>
    <div class="weld-fs" style="left:10px;top:${Y + 486}px;width:410px;height:256px"></div>
    <div class="weld-dg" id="w-dg" style="left:${DG.x}px;top:${DG.y}px;width:${DG.w}px;height:${DG.h}px"></div>
    <div class="ab" style="left:1010px;top:${Y + 14}px;font:14px Consolas,'JetBrains Mono',monospace">Ver. 1.0</div><div class="qb" style="left:1110px;top:${Y + 6}px;width:78px;height:32px">${L('Info', '정보')}</div>
    <div class="weld-lg" style="left:436px;top:${Y + 44}px">${L('3. Summary of moment of inertia and section modulus', '3. 단면2차모멘트 및 단면계수 계산 결과 요약')}</div>
    <div class="weld-fs" style="left:432px;top:${Y + 66}px;width:758px;height:162px"></div>
    <table class="weld-tb" id="w-tb" style="left:${TX.x}px;top:${TX.y}px;width:${TX.cols.reduce((a, b) => a + b)}px"></table>
    <div class="weld-lg" style="left:436px;top:${Y + 238}px">${L('4. Detailed equation sheet (Mathcad style)', '4. 상세 수식 계산서 (Mathcad Style Equation Sheet)')}</div>
    <div class="weld-fs" style="left:432px;top:${Y + 260}px;width:758px;height:482px"></div>
    <div class="weld-rd on ck" style="left:446px;top:${Y + 280}px"><i></i>${L('Show grid paper', '모눈종이 배경 표시')}</div>
    <div class="qb" id="w-btxt" style="left:944px;top:${Y + 270}px;width:120px;height:30px">${L('Copy sheet text', '계산서 텍스트 복사')}</div><div class="qb" style="left:1070px;top:${Y + 270}px;width:112px;height:30px">${L('Copy sheet image', '계산서 이미지 복사')}</div>
    <div class="weld-sh" id="w-sh" style="left:${SH.x}px;top:${SH.y}px;width:${SH.w}px;height:${SH.h}px"><div class="weld-shi" id="w-shi"></div></div>
    <div class="weld-sb" style="left:${SH.x + SH.w}px;top:${SH.y}px;height:${SH.h}px"><i id="w-sbi" style="display:none"></i></div>
    <div class="weld-dlg" id="w-dlg" style="left:${DLG.x}px;top:${DLG.y}px;width:${DLG.w}px;height:${DLG.h}px"><h5>${L('Copied', '복사 완료')}</h5><p>${L('The sheet text was copied to the clipboard.', '계산서 텍스트가 클립보드에 복사되었습니다.')}</p>
      <div class="qb" id="w-ok" style="left:${DLG.w - 96}px;top:${DLG.h - 44}px;width:76px;height:28px">${L('OK', '확인')}</div></div>
    <div class="xl weld-doc" id="w-doc" style="left:${DOC.x}px;top:${DOC.y}px;width:${DOC.w}px;height:${DOC.h}px"><div class="xt"><i></i>weld_report.docx - Word</div><div class="weld-pg" id="w-pg"></div></div>
    <div class="weld-fl" id="w-fl"></div>`;
  }

  /* ── 그리기 ───────────────────────────────────────────── */
  let E = {}, K = {};
  function mount(gui) {
    const q = s => gui.querySelector(s);
    E = { s: q('#w-s'), l: q('#w-l'), p: q('#w-p'), w: q('#w-w'), d: q('#w-d'), pt: [0, 1, 2, 3, 4].map(i => q('#w-pt' + i)), umm: q('#w-umm'), uft: q('#w-uft'), tb: q('#w-tb'), dg: q('#w-dg'),
      sh: q('#w-sh'), shi: q('#w-shi'), sbi: q('#w-sbi'), dlg: q('#w-dlg'), doc: q('#w-doc'), pg: q('#w-pg'), fl: q('#w-fl') };
    K = {}; shH = 0;
  }
  let shH = 0;
  const set = (k, v, fn) => { if (K[k] !== v) { K[k] = v; fn(v) } };
  const typed = (txt, a, b, t) => t < a ? '' : txt.slice(0, Math.ceil(span(t, a, b) * txt.length));
  function render(t) {
    const boot = t >= BOOT, on = !boot;              // on: 이번 반복의 입력이 살아 있음
    const unit = on && t >= tm.ft ? 'ft' : 'mm', r = R[unit];
    /* 입력칸 */
    const fld = { s: [String(EX.s), tm.s], l: [String(EX.l), tm.l], p: [String(EX.p), tm.p], w: [String(EX.w), tm.w], d: [String(EX.d), tm.d] };
    const focus = !on ? '' : t >= 1.5 && t < 2.0 ? 's' : t >= 2.0 && t < 2.85 ? 'l' : t >= 2.85 && t < 4.05 ? 'p' : t >= 4.05 && t < 5.05 ? 'w' : t >= 5.05 && t < tm.enter ? 'd' : '';
    for (const k in fld) { set('in' + k, on ? typed(fld[k][0], ...fld[k][1], t) : '', v => E[k].textContent = v); set('fo' + k, focus === k, v => E[k].classList.toggle('foc', v)) }
    set('pat', on && t >= tm.pat ? 2 : 0, v => E.pt.forEach((e, i) => e.classList.toggle('on', i === v)));
    set('unit', unit, v => { E.umm.classList.toggle('on', v === 'mm'); E.uft.classList.toggle('on', v === 'ft') });
    /* 결과 표: Enter 뒤 숫자가 올라가며 채워짐, ft 로 바꾸면 노랗게 깜빡 */
    const calc = on && t >= tm.num[0], nu = ease(span(t, ...tm.num)), hl = on && t >= tm.ft && t < tm.ft + .6;
    const tkey = `${calc}|${unit}|${calc ? nu.toFixed(3) : ''}|${hl}`;
    set('tb', tkey, () => { E.tb.innerHTML = thead(unit) + ROWS().map(([a, b, f, p1, p2]) => { const v = r[f] * nu; return `<tr><td class="c">${a}</td><td>${b}</td><td class="n${hl ? ' hl' : ''}">${calc ? `${F(r, v)}&nbsp; ${unit}${p1}` : ''}</td><td class="n${hl ? ' hl' : ''}">${calc ? `${F(r, v * r.t)}&nbsp; ${unit}${p2}` : ''}</td></tr>` }).join('') });
    /* 평면도: 비드가 둘레를 따라 하나씩 */
    const nb = calc ? Math.round(span(t, ...tm.bead) * geo.segs.length) : 0;
    set('dg', `${calc}|${nb}|${unit}`, () => E.dg.innerHTML = diagram(calc, nb, unit));
    /* 계산서: 위에서부터 나타남 → 아래로 스크롤 */
    const sv = on && t >= tm.sheet[0];
    set('sh', sv ? unit : '', v => { E.shi.innerHTML = v ? sheet(R[v]) : ''; shH = E.shi.scrollHeight });
    const rv = span(t, ...tm.sheet), maxS = Math.max(0, shH - SH.h), sc = on ? ease(span(t, ...tm.scroll)) * maxS : 0;
    E.shi.style.transform = `translateY(${-sc}px)`;
    E.shi.style.clipPath = sv ? `inset(0 0 ${Math.max(0, shH - sc - rv * SH.h)}px 0)` : '';
    if (sv && shH) { const th = SH.h * SH.h / shH; E.sbi.style.display = 'block'; E.sbi.style.height = th + 'px'; E.sbi.style.top = (maxS ? sc / maxS * (SH.h - th) : 0) + 'px' } else E.sbi.style.display = 'none';
    /* 복사 완료 대화상자 */
    const dm = tm.modal; E.dlg.style.opacity = t >= dm[0] && t < dm[1] ? Math.min(1, (t - dm[0]) * 8, (dm[1] - t) * 8) : 0;
    /* Word 창에 붙여넣기 */
    const in2 = ease(span(t, ...tm.doc)), out2 = ease(span(t, ...tm.docOut)), vis = in2 * (1 - out2);
    E.doc.style.opacity = vis; E.doc.style.visibility = vis > 0 ? 'visible' : 'hidden'; E.doc.style.transform = `translate(${(1 - in2) * 60}px,${out2 * 40}px)`;
    set('pgtxt', 1, () => E.pg.innerHTML = report(R.mm).map(s => `<div class="ln">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</div>`).join(''));
    const nl = t >= tm.paste ? Math.min(9, Math.floor((t - tm.paste) / .05) + 1) : 0;
    set('pgn', nl, v => [...E.pg.children].forEach((e, i) => e.style.opacity = i < v ? 1 : 0));
    /* 마지막: 처음 상태로 */
    const fa = tm.fade; E.fl.style.opacity = t >= fa[0] && t < fa[1] ? 1 - Math.abs(t - BOOT) / ((fa[1] - fa[0]) / 2) : 0;
  }
  return { follow: true, rate: .7, W, H, T, poster: 11.6, html, mount, render, cursor, clicks, keys };
});
