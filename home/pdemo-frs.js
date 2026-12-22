/* 층응답스펙트럼(FRS) 구하는 과정 3D 재생 (home/pdemo.js 엔진에 등록, three.js r128 로컬). 외부 서버·AI 없음
   예제 = 이 페이지의 3층 전단 건물: 층 질량 800·800·600 t, 고유진동수 4.5·11.1·16.0 Hz, Rayleigh Damping 7 %(1·3차 모드),
          Newmark-β 평균가속도법(γ = 1/2, β = 1/4), Δt = 0.001 s
   지반운동 = 20 s, PGA 0.30 g 합성파 (home/frs-anim-data.js)
   지붕 절대가속도를 0.5~50 Hz(1/12 Octave, 81개) Damping 3 % 단자유도(SDOF) 진동자에 넣고(구간 선형 입력의 정확해 점화식),
   각 진동자의 최대 절대가속도를 모은 것이 원 FRS, 피크를 ±15 % 넓힌 것이 설계 FRS 입니다. 모든 값은 브라우저에서 직접 계산합니다.
   화면의 움직임(지반·층 변위, 진동자 흔들림)은 보기 쉽게 크게 키워 그렸습니다. 그래프 값은 키우지 않은 실제 계산값입니다. */
(function () {
  const P = window.PDEMO; if (!P) return;
  const DT = .001, N = 20000, G = 9.80665, ST = 10, NF = N / ST;   // 화면용 프레임 = 10 ms
  const FR = []; for (let k = 0; k < 80; k++) FR.push(.5 * Math.pow(2, k / 12)); FR.push(50);
  const NO = FR.length, J424 = 37, ZS = .03;
  /* 파형을 그리는 대표 진동자 8개 (나머지 73개는 최대값 점만) */
  const SEL = [1, 13, 25, 33, 37, 45, 57, 80], COLW = 500;
  const W = 1200, H = 720;
  /* 시간표 (재생 초) */
  const TQ0 = 6, TQ1 = 34, TQ2 = 38, T_RAW0 = 38.4, T_RAW1 = 41.2, T_BR0 = 43, T_BR1 = 47.5, T_GR = 50, T_END = 70, Z0 = 55.2;   // Z0~67.2 = ZPA 장면
  const tau = t => t < TQ0 ? 0 : t < TQ1 ? (t - TQ0) * .5 : t < TQ2 ? 14 + (t - TQ1) * 1.5 : 20;
  /* 장면 안 글자 14개 언어 (영어 원문 → 언어별). 공학 용어(FRS·SDOF·RS·Damping)와 식은 영어 그대로 */
  const TX = {"3-story shear building": {"zh": "三层剪切型建筑", "zt": "三層剪力型建築", "ja": "3階建てせん断型建物", "es": "Edificio de cortante de 3 plantas", "fr": "Bâtiment à cisaillement de 3 étages", "de": "3-geschossiges Schubgebäude", "vi": "Nhà khung cắt 3 tầng", "hi": "3-मंज़िला शियर भवन", "bn": "৩-তলা শিয়ার ভবন", "id": "Gedung geser 3 lantai", "ms": "Bangunan ricih 3 tingkat", "ar": "مبنى قصّ من 3 طوابق"}, "81 oscillators": {"zh": "81 个振子", "zt": "81 個振子", "ja": "振動子 81 個", "es": "81 osciladores", "fr": "81 oscillateurs", "de": "81 Schwinger", "vi": "81 bộ dao động", "hi": "81 ऑसिलेटर", "bn": "81টি অসিলেটর", "id": "81 osilator", "ms": "81 pengayun", "ar": "81 مذبذبًا"}, "Acceleration time history": {"zh": "加速度时程", "zt": "加速度時間歷程", "ja": "加速度時刻歴", "es": "Historia temporal de aceleración", "fr": "Historique d’accélération", "de": "Beschleunigungszeitverlauf", "vi": "Lịch sử thời gian gia tốc", "hi": "त्वरण time history", "bn": "ত্বরণ time history", "id": "Riwayat waktu percepatan", "ms": "Sejarah masa pecutan", "ar": "السجل الزمني للتسارع"}, "Drag to rotate": {"zh": "拖动旋转", "zt": "拖曳旋轉", "ja": "ドラッグで回転", "es": "Arrastre para girar", "fr": "Faites glisser pour tourner", "de": "Zum Drehen ziehen", "vi": "Kéo để xoay", "hi": "घुमाने के लिए खींचें", "bn": "ঘোরাতে টানুন", "id": "Seret untuk memutar", "ms": "Seret untuk memutar", "ar": "اسحب للتدوير"}, "Ground RS": {"zh": "地面 RS", "zt": "地表 RS", "ja": "地盤 RS", "es": "RS del suelo", "fr": "RS du sol", "de": "Boden-RS", "vi": "RS nền", "hi": "भूमि RS", "bn": "ভূমি RS", "id": "RS tanah", "ms": "RS tanah", "ar": "RS الأرض"}, "Ground": {"zh": "地面", "zt": "地表", "ja": "地盤", "es": "Suelo", "fr": "Sol", "de": "Boden", "vi": "Nền", "hi": "भूमि", "bn": "ভূমি", "id": "Tanah", "ms": "Tanah", "ar": "الأرض"}, "Peak of each SDOF (3 %)": {"zh": "各 SDOF 的最大值 (3 %)", "zt": "各 SDOF 的最大值 (3 %)", "ja": "各 SDOF の最大値 (3 %)", "es": "Máximo de cada SDOF (3 %)", "fr": "Maximum de chaque SDOF (3 %)", "de": "Maximum jedes SDOF (3 %)", "vi": "Giá trị lớn nhất của mỗi SDOF (3 %)", "hi": "हर SDOF का अधिकतम (3 %)", "bn": "প্রতিটি SDOF-এর সর্বোচ্চ (3 %)", "id": "Puncak tiap SDOF (3 %)", "ms": "Puncak setiap SDOF (3 %)", "ar": "قمة كل SDOF (<bdi>3 %</bdi>)"}, "Roof FRS (raw)": {"zh": "屋顶 FRS（原始）", "zt": "屋頂 FRS（原始）", "ja": "屋上 FRS（元）", "es": "FRS de cubierta (original)", "fr": "FRS de toiture (brut)", "de": "Dach-FRS (roh)", "vi": "FRS mái (gốc)", "hi": "छत FRS (मूल)", "bn": "ছাদ FRS (মূল)", "id": "FRS atap (asli)", "ms": "FRS bumbung (asal)", "ar": "FRS السطح (الأصلي)"}, "Roof FRS (±15 %)": {"zh": "屋顶 FRS（±15 %）", "zt": "屋頂 FRS（±15 %）", "ja": "屋上 FRS（±15 %）", "es": "FRS de cubierta (±15 %)", "fr": "FRS de toiture (±15 %)", "de": "Dach-FRS (±15 %)", "vi": "FRS mái (±15 %)", "hi": "छत FRS (±15 %)", "bn": "ছাদ FRS (±15 %)", "id": "FRS atap (±15 %)", "ms": "FRS bumbung (±15 %)", "ar": "FRS السطح (<bdi>±15 %</bdi>)"}, "Roof input / SDOF responses": {"zh": "屋顶输入 / SDOF 响应", "zt": "屋頂輸入 / SDOF 反應", "ja": "屋上入力 / SDOF 応答", "es": "Entrada en cubierta / respuestas SDOF", "fr": "Entrée en toiture / réponses SDOF", "de": "Dachanregung / SDOF-Antworten", "vi": "Đầu vào mái / phản ứng SDOF", "hi": "छत इनपुट / SDOF प्रतिक्रिया", "bn": "ছাদ ইনপুট / SDOF প্রতিক্রিয়া", "id": "Input atap / respons SDOF", "ms": "Input bumbung / tindak balas SDOF", "ar": "مدخل السطح / استجابات SDOF"}, "Roof": {"zh": "屋顶", "zt": "屋頂", "ja": "屋上", "es": "Cubierta", "fr": "Toiture", "de": "Dach", "vi": "Mái", "hi": "छत", "bn": "ছাদ", "id": "Atap", "ms": "Bumbung", "ar": "السطح"}, "ground": {"zh": "地面", "zt": "地表", "ja": "地盤", "es": "suelo", "fr": "sol", "de": "Boden", "vi": "nền", "hi": "भूमि", "bn": "ভূমি", "id": "tanah", "ms": "tanah", "ar": "الأرض"}, "mass m · spring k · damping c": {"zh": "质量 m · 弹簧 k · 阻尼 c", "zt": "質量 m · 彈簧 k · 阻尼 c", "ja": "質量 m · ばね k · 減衰 c", "es": "masa m · resorte k · amortiguamiento c", "fr": "masse m · ressort k · amortissement c", "de": "Masse m · Feder k · Dämpfung c", "vi": "khối lượng m · lò xo k · cản c", "hi": "द्रव्यमान m · स्प्रिंग k · डैम्पिंग c", "bn": "ভর m · স্প্রিং k · ড্যাম্পিং c", "id": "massa m · pegas k · redaman c", "ms": "jisim m · spring k · redaman c", "ar": "الكتلة m · النابض k · التخميد c"}, "roof": {"zh": "屋顶", "zt": "屋頂", "ja": "屋上", "es": "cubierta", "fr": "toiture", "de": "Dach", "vi": "mái", "hi": "छत", "bn": "ছাদ", "id": "atap", "ms": "bumbung", "ar": "السطح"}, "Roof FRS · Damping 3 %": {"zh": "屋顶 FRS · Damping 3 %", "zt": "屋頂 FRS · Damping 3 %", "ja": "屋上 FRS · Damping 3 %", "es": "FRS de cubierta · Damping 3 %", "fr": "FRS de toiture · Damping 3 %", "de": "Dach-FRS · Damping 3 %", "vi": "FRS mái · Damping 3 %", "hi": "छत FRS · Damping 3 %", "bn": "ছাদ FRS · Damping 3 %", "id": "FRS atap · Damping 3 %", "ms": "FRS bumbung · Damping 3 %", "ar": "FRS السطح · Damping 3 %"}, "Roof input": {"zh": "屋顶输入", "zt": "屋頂輸入", "ja": "屋上入力", "es": "Entrada en cubierta", "fr": "Entrée en toiture", "de": "Dachanregung", "vi": "Đầu vào mái", "hi": "छत इनपुट", "bn": "ছাদ ইনপুট", "id": "Input atap", "ms": "Input bumbung", "ar": "مدخل السطح"}, "time →": {"zh": "时间 →", "zt": "時間 →", "ja": "時間 →", "es": "tiempo →", "fr": "temps →", "de": "Zeit →", "vi": "thời gian →", "hi": "समय →", "bn": "সময় →", "id": "waktu →", "ms": "masa →", "ar": "الزمن →"}, "Roof peak acceleration": {"zh": "屋顶最大加速度", "zt": "屋頂最大加速度", "ja": "屋上の最大加速度", "es": "Aceleración máx. de cubierta", "fr": "Accél. max. de toiture", "de": "Max. Dachbeschleunigung", "vi": "Gia tốc lớn nhất của mái", "hi": "छत का अधिकतम त्वरण", "bn": "ছাদের সর্বোচ্চ ত্বরণ", "id": "Percepatan puncak atap", "ms": "Pecutan puncak bumbung", "ar": "أقصى تسارع للسطح"}, "peak": {"zh": "最大值", "zt": "最大值", "ja": "最大値", "es": "máx.", "fr": "max.", "de": "Max.", "vi": "lớn nhất", "hi": "अधिकतम", "bn": "সর্বোচ্চ", "id": "puncak", "ms": "puncak", "ar": "القيمة القصوى"}};
  const TL = (en, ko, lg) => lg === 'ko' ? ko : lg === 'en' ? en : (TX[en] && TX[en][lg]) || en;
  /* 44초 재생: 화면 시각(새) → 장면 시각(70초 기준) 구간별 선형 변환 */
  const TM = [[0, 0], [4, 6], [5.5, 9], [6.3, 10.6], [9.5, 13.4], [11, 15.6], [19.5, 34], [21, 38], [23, 41.2], [26, 47.5], [27.5, 50.5], [30, 55.2], [42, 67.2], [44, 70]];
  const OT = t => { if (t <= 0) return 0; for (let i = 1; i < TM.length; i++) if (t <= TM[i][0]) { const [a0, b0] = TM[i - 1], [a1, b1] = TM[i]; return b0 + (b1 - b0) * (t - a0) / (a1 - a0) } return 70 };
  const NT = o => { for (let i = 1; i < TM.length; i++) if (o <= TM[i][1]) { const [a0, b0] = TM[i - 1], [a1, b1] = TM[i]; return a0 + (a1 - a0) * (o - b0) / (b1 - b0) } return 44 };

  /* 진동자 하나의 스프링·댐퍼 조각 위치 (전단 변형: 높이 비율만큼 옆으로 밀림) */
  const _q = { v: null };
  function oscDraw(S, j, x0, y0, off, H, r, sel) { sdDraw(S.T3, S.sim, j * S.NSEG, S.NSEG, x0, y0, off, H, r, sel, 1) }
  /* 스프링(지그재그)·댐퍼(피스톤) 한 쌍: 아래 (x0,y0) → 위 (x0+off, y0+H), k = 크기 배율 */
  function sdDraw(T3, mesh, n0, NS, x0, y0, off, H, r, sel, k, zz) {
    if (!_q.v) _q.v = { m: new T3.Matrix4(), q: new T3.Quaternion(), up: new T3.Vector3(0, 1, 0), d: new T3.Vector3(), p: new T3.Vector3(), s: new T3.Vector3() };
    const V = _q.v; let n = n0;
    let bx = 0; const P = (s, dx, z) => [x0 + bx + off * s + dx, y0 + H * s, z];
    const seg = (a, b, rr) => { V.d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = V.d.length() || 1e-4; V.d.multiplyScalar(1 / l);
      V.q.setFromUnitVectors(V.up, V.d); V.p.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); V.s.set(rr || r, l + (rr || r) * .6, rr || r);
      V.m.compose(V.p, V.q, V.s); mesh.setMatrixAt(n++, V.m) };
    const zc = zz !== undefined ? zz : k > 1 ? 0 : .5;
    if (!sel) { seg(P(0, 0, zc), P(1, 0, zc)); while (n < n0 + NS) { V.m.makeScale(0, 0, 0); mesh.setMatrixAt(n++, V.m) } return }
    const zs = zc, zd = zc, xs = -.034 * k, xd = .036 * k, a = .022 * k;
    bx = xs; let prev = P(0, 0, zs), q = P(.14, 0, zs); seg(prev, q); prev = q;
    for (let i = 1; i <= 7; i++) { const s = .14 + .66 * i / 8; q = P(s, (i % 2 ? 1 : -1) * a, zs); seg(prev, q); prev = q }
    q = P(.8, 0, zs); seg(prev, q); seg(q, P(1, 0, zs));
    bx = xd; const w = .02 * k; seg(P(0, 0, zd), P(.3, 0, zd)); seg(P(.3, -w, zd), P(.3, w, zd)); seg(P(.3, -w, zd), P(.66, -w, zd)); seg(P(.3, w, zd), P(.66, w, zd));
    seg(P(.52, -w * .7, zd), P(.52, w * .7, zd), r * 1.3); seg(P(.52, 0, zd), P(1, 0, zd));
    bx = 0; seg(P(1, xs - .01 * k, zc), P(1, xd + .01 * k, zc), r * 1.2); seg(P(0, xs - .01 * k, zc), P(0, xd + .01 * k, zc), r * 1.2);
    while (n < n0 + NS) { V.m.makeScale(0, 0, 0); mesh.setMatrixAt(n++, V.m) }
  }


  /* ---------- 계산 (한 번만) ---------- */
  let C = null;
  function sdofCoef(f, z) {
    const w = 2 * Math.PI * f, q1 = Math.sqrt(1 - z * z), wd = w * q1, E = Math.exp(-z * w * DT), S = Math.sin(wd * DT), Cc = Math.cos(wd * DT), q = z / q1;
    const t1 = (2 * z * z - 1) / (w * w * DT), t2 = 2 * z / (w * w * w * DT), w2 = 1 / (w * w);
    return { w, z, a11: E * (q * S + Cc), a12: E * S / wd, a21: -w / q1 * E * S, a22: E * (Cc - q * S),
      b11: E * ((t1 + z / w) * S / wd + (t2 + w2) * Cc) - t2, b12: -E * (t1 * S / wd + t2 * Cc) - w2 + t2,
      b21: E * ((t1 + z / w) * (Cc - q * S) - (t2 + w2) * (wd * S + z * w * Cc)) + w2 / DT, b22: -E * (t1 * (Cc - q * S) - t2 * (wd * S + z * w * Cc)) - w2 / DT };
  }
  function calc() {
    if (C) return C;
    /* 지반 가속도 (m/s²). 0 초에는 정지, 첫 값은 t = Δt */
    const s = atob(window.FRSAG), ag = new Float64Array(N + 1);
    for (let i = 0; i < N; i++) { let v = s.charCodeAt(2 * i) | s.charCodeAt(2 * i + 1) << 8; if (v > 32767) v -= 65536; ag[i + 1] = v * 1e-5 * G }
    /* 3층 전단 건물: Newmark-β 평균가속도법 */
    const m = [800e3, 800e3, 600e3], k = [3227397326.77, 2579320679.53, 1812857259.61], al = 3.089488190231827, be = .001086911806417008;
    const K = [[k[0] + k[1], -k[1], 0], [-k[1], k[1] + k[2], -k[2]], [0, -k[2], k[2]]];
    const Cm = K.map((r, i) => r.map((v, j) => be * v + (i === j ? al * m[i] : 0)));
    const a0 = 4 / (DT * DT), a1 = 2 / DT, Ke = K.map((r, i) => r.map((v, j) => v + a1 * Cm[i][j] + (i === j ? a0 * m[i] : 0)));
    const inv = (A) => { const [a, b, c] = A[0], [d, e, f] = A[1], [g, h, i] = A[2], D = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
      return [[(e * i - f * h) / D, (c * h - b * i) / D, (b * f - c * e) / D], [(f * g - d * i) / D, (a * i - c * g) / D, (c * d - a * f) / D], [(d * h - e * g) / D, (b * g - a * h) / D, (a * e - b * d) / D]] };
    const Ki = inv(Ke);
    let u = [0, 0, 0], v = [0, 0, 0], a = [0, 0, 0];
    const aR = new Float64Array(N + 1), UF = new Float32Array(3 * (NF + 1));   // 지붕 절대가속도, 층 상대변위(10 ms)
    for (let n = 1; n <= N; n++) {
      const pe = [0, 0, 0];
      for (let i = 0; i < 3; i++) {
        let s1 = -m[i] * ag[n] + m[i] * (a0 * u[i] + 4 / DT * v[i] + a[i]);
        for (let j = 0; j < 3; j++) s1 += Cm[i][j] * (a1 * u[j] + v[j]);
        pe[i] = s1;
      }
      const u1 = [0, 1, 2].map(i => Ki[i][0] * pe[0] + Ki[i][1] * pe[1] + Ki[i][2] * pe[2]);
      for (let i = 0; i < 3; i++) { const du = u1[i] - u[i], v1 = a1 * du - v[i], ac = a0 * du - 4 / DT * v[i] - a[i]; u[i] = u1[i]; v[i] = v1; a[i] = ac }
      aR[n] = a[2] + ag[n];
      if (n % ST === 0) for (let i = 0; i < 3; i++) UF[3 * (n / ST) + i] = u[i];
    }
    /* 지반 변위 (보기용): 두 번 적분 후 2차 추세 빼기 */
    const vg = new Float64Array(N + 1), dg = new Float64Array(N + 1);
    for (let n = 1; n <= N; n++) vg[n] = vg[n - 1] + (ag[n] + ag[n - 1]) * DT / 2;
    detr(vg); for (let n = 1; n <= N; n++) dg[n] = dg[n - 1] + (vg[n] + vg[n - 1]) * DT / 2; detr(dg);
    const UG = new Float32Array(NF + 1); for (let i = 0; i <= NF; i++) UG[i] = dg[i * ST];
    /* SDOF 진동자 81개: 지붕(원 FRS, 화면용 상대변위·절대가속도·누적 최대) + 지반(비교용 지반 스펙트럼) */
    const UO = new Float32Array(NO * (NF + 1)), AO = new Float32Array(NO * (NF + 1)), RM = new Float32Array(NO * (NF + 1)), GRS = new Float64Array(NO);
    const WMN = SEL.map(() => new Float32Array(COLW)), WMX = SEL.map(() => new Float32Array(COLW)), RTN = SEL.map(() => new Float32Array(NF + 1));
    for (let j = 0; j < NO; j++) {
      const c = sdofCoef(FR[j], ZS);
      for (const src of [aR, ag]) {
        let uu = 0, vv = 0, pk = 0, pn = 0; const roof = src === aR, si = roof ? SEL.indexOf(j) : -1;
        for (let n = 0; n < N; n++) {
          const p = src[n], p1 = src[n + 1], u1 = c.a11 * uu + c.a12 * vv + c.b11 * p + c.b12 * p1; vv = c.a21 * uu + c.a22 * vv + c.b21 * p + c.b22 * p1; uu = u1;
          const as = -(2 * c.z * c.w * vv + c.w * c.w * uu), aa = Math.abs(as); if (aa > pk) { pk = aa; pn = n + 1 }
          if (si >= 0) { const k = Math.min(COLW - 1, Math.floor(n * COLW / N)), g = as / G; if (g < WMN[si][k]) WMN[si][k] = g; if (g > WMX[si][k]) WMX[si][k] = g }
          if (roof && (n + 1) % ST === 0) { const f = (n + 1) / ST, o = j * (NF + 1) + f; UO[o] = uu; AO[o] = aa / G; RM[o] = pk / G; if (si >= 0) RTN[si][f] = pn * DT }
        }
        if (!roof) GRS[j] = pk / G;
      }
    }
    const raw = []; for (let j = 0; j < NO; j++) raw.push(RM[j * (NF + 1) + NF]);
    /* ±w 확장: f/(1+w) ~ f/(1-w) 안의 원본 최대값 (격자점 + 양 끝은 log-log 보간) */
    const rawAt = f => { if (f <= FR[0]) return raw[0]; if (f >= FR[NO - 1]) return raw[NO - 1]; let i = 0; while (FR[i + 1] < f) i++; const u = Math.log(f / FR[i]) / Math.log(FR[i + 1] / FR[i]); return Math.exp(lerp(Math.log(raw[i]), Math.log(raw[i + 1]), u)) };
    const brd = w => FR.map(f => { const a = f / (1 + w), b = f / (1 - w); return Math.max(rawAt(a), rawAt(b), ...raw.filter((_, i) => FR[i] >= a && FR[i] <= b)) });
    /* 시간이력 그림용 (칸마다 최소·최대, g) */
    const COLS = 340, thG = [], thR = []; let pga = 0, pfa = 0;
    for (let c = 0; c < COLS; c++) {
      let g0 = 1e9, g1 = -1e9, r0 = 1e9, r1 = -1e9; const n0 = 1 + Math.floor(c * N / COLS), n1 = Math.floor((c + 1) * N / COLS);
      for (let n = n0; n <= n1; n++) { const g = ag[n] / G, r = aR[n] / G; g0 = Math.min(g0, g); g1 = Math.max(g1, g); r0 = Math.min(r0, r); r1 = Math.max(r1, r) }
      thG.push([g0, g1]); thR.push([r0, r1]);
    }
    const IMN = new Float32Array(COLW), IMX = new Float32Array(COLW);
    for (let n = 1; n <= N; n++) { const k = Math.min(COLW - 1, Math.floor((n - 1) * COLW / N)), r = aR[n] / G; if (r < IMN[k]) IMN[k] = r; if (r > IMX[k]) IMX[k] = r }
    const runG = new Float32Array(NF + 1), runR = new Float32Array(NF + 1);
    for (let n = 1; n <= N; n++) { pga = Math.max(pga, Math.abs(ag[n]) / G); pfa = Math.max(pfa, Math.abs(aR[n]) / G); if (n % ST === 0) { runG[n / ST] = pga; runR[n / ST] = pfa } }
    let ugm = 0, urm = 0; for (let i = 0; i <= NF; i++) { ugm = Math.max(ugm, Math.abs(UG[i])); urm = Math.max(urm, Math.abs(UF[3 * i + 2])) }
    C = { UF, UG, UO, AO, RM, WMN, WMX, RTN, IMN, IMX, GRS: [...GRS], raw, b1: brd(.075), b2: brd(.15), thG, thR, runG, runR, pga, pfa, ugm, urm };
    window.__frsAnim = { raw: C.raw, b2: C.b2, grs: C.GRS, pga, pfa, FR };   // 화면 확인용(검증 스크립트)
    return C;
  }
  function detr(x) {   // 최소제곱 2차 추세 빼기
    const n = x.length; let S = [0, 0, 0, 0, 0], B = [0, 0, 0];
    for (let i = 0; i < n; i++) { const t = i / n; let p = 1; for (let k = 0; k < 5; k++) { S[k] += p; p *= t } B[0] += x[i]; B[1] += x[i] * t; B[2] += x[i] * t * t }
    const A = [[S[0], S[1], S[2]], [S[1], S[2], S[3]], [S[2], S[3], S[4]]];
    const det = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
    const D = det(A), c = [0, 1, 2].map(k => det(A.map((r, i) => r.map((v, j) => j === k ? B[i] : v))) / D);
    for (let i = 0; i < n; i++) { const t = i / n; x[i] -= c[0] + c[1] * t + c[2] * t * t }
  }

  /* ---------- 3D 장면 (한 번만 만들고, 언어가 바뀌면 글자 그림만 다시) ---------- */
  const XL = -4.8, XR = 4.8, X = f => XL + (XR - XL) * Math.log(f / .5) / Math.log(100);
  /* 그래프판 x: 카메라(지붕 보기)에서 봤을 때 점이 각 진동자 바로 위에 오도록 원근 비율만큼 넓힘 */
  const KB = 1, XB = f => X(f) * KB;
  const YS = [0, 2.1, 4.2, 6.3], BY0 = YS[3] + 3.45, GY = .88, BZ = -9.4, ZW0 = -.35, ZW1 = -8.9, XIN = 5.75;   // 파형 기준선(0 g) 높이, 1 g = 0.88, 그래프판 z, 파형 시작·끝 z(0 → 20 s), 입력 파형 x
  const ZT = tt => ZW0 + (ZW1 - ZW0) * tt / 20;
  const lerp = (a, b, u) => a + (b - a) * u, ss = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u) };
  const col3 = f => { const u = Math.log(f / .5) / Math.log(100), A = [[.30, .50, .70], [.36, .62, .44], [.85, .55, .24]];
    const s = u < .5 ? u / .5 : (u - .5) / .5, a = u < .5 ? A[0] : A[1], b = u < .5 ? A[1] : A[2]; return [0, 1, 2].map(i => lerp(a[i], b[i], s)) };
  let R = null, SC = null;
  /* 마우스·손가락 드래그로 돌려 보기 (홈 내진시험과 같은 방식): 좌우 = 방위각, 위아래(마우스만) = 높이각, ⌂ = 원위치 */
  const UA = { yaw: 0, pit: 0, ty: 0, tp: 0, x: null, y: 0, y0: 0, p0: 0, id: null, moved: 0, redraw: null };
  function scene3() {
    if (SC) return SC;
    const T3 = window.THREE;
    R = new T3.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    R.setPixelRatio(1); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFSoftShadowMap;
    R.domElement.className = 'fx3';
    const cv = R.domElement; cv.style.touchAction = 'pan-y'; cv.style.cursor = 'grab';
    cv.addEventListener('pointerdown', e => { if (e.button) return; UA.x = e.clientX; UA.y = e.clientY; UA.y0 = UA.ty; UA.p0 = UA.tp; UA.id = e.pointerId; UA.moved = 0; UA.mouse = e.pointerType === 'mouse'; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing' });
    cv.addEventListener('pointermove', e => { if (UA.x === null || e.pointerId !== UA.id) return; const w = cv.getBoundingClientRect().width || 600, dx = e.clientX - UA.x, dy = e.clientY - UA.y;
      UA.moved = Math.max(UA.moved, Math.hypot(dx, dy)); UA.ty = Math.max(-1.1, Math.min(1.1, UA.y0 - dx / w * 2.6)); if (UA.mouse) UA.tp = Math.max(-.32, Math.min(.5, UA.p0 + dy / w * 1.8)); UA.redraw && UA.redraw() });
    const up = e => { if (e.pointerId !== UA.id) return; UA.x = null; UA.id = null; cv.style.cursor = 'grab' };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('click', e => { if (UA.moved > 6) e.stopPropagation() });   // 드래그였으면 재생·멈춤 안 바뀜
    const sc = new T3.Scene(); sc.background = new T3.Color(0xe6ebe3);
    const cam = new T3.PerspectiveCamera(34, W / H, .1, 200);
    sc.add(new T3.HemisphereLight(0xffffff, 0xb3baad, .72));
    const sun = new T3.DirectionalLight(0xfffbf2, .62); sun.position.set(-9, 20, 13); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); sun.shadow.bias = -.0006; sc.add(sun);
    const MC = {}, M = (c, o = {}) => { const k = c + JSON.stringify(o); return MC[k] || (MC[k] = new T3.MeshStandardMaterial(Object.assign({ color: c, roughness: .82, metalness: .04 }, o))) };
    const bx = (w, h, d, x, y, z, c, par, o = {}) => { const m = new T3.Mesh(new T3.BoxGeometry(w, h, d), M(c, o)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; par.add(m); return m };
    /* 땅 (지반운동으로 통째로 흔들림) */
    const site = new T3.Group(); sc.add(site);
    const gnd = new T3.Mesh(new T3.PlaneGeometry(80, 80), M(0xb7c0b0)); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; site.add(gnd);
    for (let i = -20; i <= 20; i++) { bx(80, .004, .03, 0, .002, i * 2, 0xa9b3a2, site); bx(.03, .004, 80, i * 2, .002, 0, 0xa9b3a2, site) }
    bx(11.6, .14, 4.8, 0, .07, 0, 0x9aa395, site);
    /* 건물: 층 바닥판 3개 + 기둥 */
    const bld = new T3.Group(); site.add(bld);
    const slabs = [], cols = [];
    for (let i = 1; i <= 3; i++) { const s = bx(10.7, .28, 3.9, 0, YS[i] - .14, 0, i === 3 ? 0xd3d8cc : 0xdcded5, bld); slabs.push(s) }
    for (let i = 0; i < 3; i++) for (const x of [-4.95, -1.65, 1.65, 4.95]) for (const z of [-1.6, 1.6]) {
      const c = bx(.26, 1, .26, x, 0, z, 0xb9bfb5, bld); c.userData = { i, x, z }; cols.push(c);
    }
    /* 질량 글자 (800 t 등) */
    const tex = (w, h, draw) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); draw(g, w, h); const t = new T3.CanvasTexture(cv); t.anisotropy = 4; return t };
    const label = (txt, x, y, z, sz, par) => {
      const t = tex(256, 96, (g, w, h) => { g.fillStyle = 'rgba(245,247,241,.92)'; g.beginPath(); g.roundRect ? g.roundRect(4, 8, w - 8, h - 16, 18) : g.rect(4, 8, w - 8, h - 16); g.fill(); g.fillStyle = '#2e3a31'; g.font = '600 50px Inter, "Noto Sans KR", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2) });
      const sp = new T3.Sprite(new T3.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(sz * 2.67, sz, 1); sp.position.set(x, y, z); sp.renderOrder = 5; par.add(sp); return sp;
    };
    const mlab = [800, 800, 600].map((v, i) => label(v + ' t', 6.35, YS[i + 1] - .15, 0, .5, bld));
    /* 건물 간단 모델(질량·스프링·댐퍼): 처음에 잠깐 건물 대신 보여 줌 */
    const smod = new T3.Group(); site.add(smod); smod.visible = false;
    const smat = new T3.MeshStandardMaterial({ color: 0x3e4a41, roughness: .6, transparent: true, opacity: 0 }), mmat = new T3.MeshStandardMaterial({ color: 0x7fa08a, roughness: .5, transparent: true, opacity: 0 });
    const ssim = new T3.InstancedMesh(new T3.BoxGeometry(1, 1, 1), smat, 3 * 19); ssim.frustumCulled = false; smod.add(ssim);
    const smass = [1, 2, 3].map(i => { const m = new T3.Mesh(new T3.BoxGeometry(2.4, .46, 1.3), mmat); m.position.set(0, YS[i], 0); m.castShadow = true; smod.add(m); return m });
    const slab = [800, 800, 600].map((v, i) => label('m' + '₁₂₃'[i] + ' ' + v + ' t', -2.55, YS[i + 1], 0, .62, smod))
      .concat([0, 1, 2].map(i => label('k' + '₁₂₃'[i] + ' · c' + '₁₂₃'[i], 1.55, (YS[i] + YS[i + 1]) / 2 + .1, 0, .58, smod)));
    /* 진동자(풍선) 81개: 받침 + 막대(스프링·감쇠) + 공(질량) */
    const osc = [];
    const ballG = new T3.SphereGeometry(.058, 16, 12), baseG = new T3.BoxGeometry(.11, .05, .1);
    /* 스프링(지그재그)·댐퍼(피스톤) 기호: 가는 막대 조각을 InstancedMesh 하나로 (진동자마다 NSEG 조각) */
    const NSEG = 19, sim = new T3.InstancedMesh(new T3.BoxGeometry(1, 1, 1), new T3.MeshStandardMaterial({ color: 0xffffff, roughness: .6, metalness: .05 }), NO * NSEG);
    sim.castShadow = true; sim.frustumCulled = false; bld.add(sim);
    for (let j = 0; j < NO; j++) {
      const f = FR[j], L = .42 + .82 * (1 - Math.log(f / .5) / Math.log(100)), c = col3(f), cc = new T3.Color(c[0], c[1], c[2]);
      const base = new T3.Mesh(baseG, M(0x5a625c)); base.position.set(X(f), YS[3] + .025, .5); bld.add(base);
      const sel = SEL.includes(j), c0 = sel ? cc : new T3.Color(0xb3bcb0), lc = sel ? new T3.Color(0x3e4a41) : new T3.Color(0x7d877f);
      for (let k = 0; k < NSEG; k++) sim.setColorAt(j * NSEG + k, lc);
      const bm = new T3.MeshStandardMaterial({ color: c0, roughness: .45, metalness: .05, emissive: c0, emissiveIntensity: 0 });
      const ball = new T3.Mesh(ballG, bm); ball.castShadow = true; if (sel) ball.scale.setScalar(1.55); bld.add(ball);
      osc.push({ f, L, ball, bm, x: X(f), sel });
    }
    sim.instanceColor.needsUpdate = true;
    /* 그래프판 (세상에 고정, 흔들리지 않음) */
    const board = new T3.Group(); sc.add(board);
    const bw = 11.8, bh = 4.75, bcx = 0, bcy = BY0 + 1.62;
    const bmat = new T3.MeshBasicMaterial({ transparent: true, opacity: 1, depthWrite: false });
    const bpl = new T3.Mesh(new T3.PlaneGeometry(bw, bh), bmat); bpl.position.set(bcx, bcy, BZ); bpl.renderOrder = 0; board.add(bpl);
    const bars = [], dots = [];
    const barG = new T3.BoxGeometry(.045, 1, .01), dotG = new T3.SphereGeometry(.05, 12, 10);
    for (let j = 0; j < NO; j++) {
      const c = col3(FR[j]), cc = new T3.Color(c[0], c[1], c[2]);
      const b = new T3.Mesh(barG, new T3.MeshBasicMaterial({ color: cc, transparent: true, opacity: .38, depthWrite: false })); b.position.set(XB(FR[j]), BY0, BZ + .02); b.renderOrder = 1; board.add(b); bars.push(b);
      const sel = SEL.includes(j), d = new T3.Mesh(dotG, new T3.MeshBasicMaterial({ color: sel ? cc : new T3.Color(0x8d998f), transparent: true })); d.position.set(XB(FR[j]), BY0, BZ + .05); d.renderOrder = 4; if (sel) d.scale.setScalar(1.9); board.add(d); dots.push(d);
    }
    /* 선(리본): 원 FRS 파랑, 설계 FRS 빨강 점선, 지반 회색 */
    const lineMat = c => new T3.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false, side: T3.DoubleSide });
    const mkLine = (c, z, o) => { const m = new T3.Mesh(new T3.BufferGeometry(), lineMat(c)); m.position.z = z; m.renderOrder = o; board.add(m); return m };
    const lnRaw = mkLine(0x3f6fb5, BZ + .07, 3), lnBr = mkLine(0xc8553d, BZ + .085, 5), lnG = mkLine(0x8f99a2, BZ + .06, 2);
    /* 파형 띠: 대표 진동자 8개 + 지붕 입력(빨강). 칸마다 최소~최대를 잇는 띠, 재생 시간만큼 그림 */
    const waves = [], band = (x, mn, mx, color) => {
      const pos = new Float32Array(COLW * 2 * 3), idx = [];
      for (let k = 0; k < COLW; k++) { const z = ZT((k + .5) * 20 / COLW); let a = mn[k], b = mx[k]; if (b - a < .03) { const m = (a + b) / 2; a = m - .015; b = m + .015 }
        pos.set([x, BY0 + a * GY, z, x, BY0 + b * GY, z], k * 6); if (k) { const i = 2 * k; idx.push(i - 2, i - 1, i, i - 1, i + 1, i) } }
      const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setIndex(idx);
      const m = new T3.Mesh(g, new T3.MeshBasicMaterial({ color, side: T3.DoubleSide, transparent: true, opacity: .92 })); m.renderOrder = 6; sc.add(m); return m };
    const base0 = (x, color) => { const g = new T3.BufferGeometry().setFromPoints([new T3.Vector3(x, BY0, ZW0), new T3.Vector3(x, BY0, ZW1)]); const l = new T3.Line(g, new T3.LineBasicMaterial({ color, transparent: true, opacity: .35 })); sc.add(l); return l };
    const C0 = calc();
    SEL.forEach((j, i) => { const c = col3(FR[j]), cc = new T3.Color(c[0], c[1], c[2]);
      const pk = new T3.Mesh(new T3.SphereGeometry(.085, 14, 10), new T3.MeshBasicMaterial({ color: cc, transparent: true })); pk.renderOrder = 8; sc.add(pk);
      const pl = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3()]), new T3.LineDashedMaterial({ color: cc, dashSize: .18, gapSize: .12, transparent: true }));
      const tl = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3()]), new T3.LineDashedMaterial({ color: 0x7d8a80, dashSize: .08, gapSize: .08, transparent: true, opacity: .7 }));
      sc.add(pl); sc.add(tl); waves.push({ j, x: X(FR[j]), m: band(X(FR[j]), C0.WMN[i], C0.WMX[i], cc), b0: base0(X(FR[j]), cc), pk, pl, tl }) });
    const win = band(XIN, C0.IMN, C0.IMX, new T3.Color(0xd6453d)), b0in = base0(XIN, 0xd6453d);
    SC = { T3, sc, cam, sun, site, bld, smod, smat, mmat, ssim, smass, slab, slabs, cols, osc, sim, NSEG, board, bpl, bmat, bars, dots, lnRaw, lnBr, lnG, tex, mlab, bw, bh, bcx, bcy, waves, win, b0in };
    return SC;
  }
  /* 리본 선: 점 [x,y] 목록 → 폭 w 삼각형 띠. dash = [선, 빈칸] 길이 */
  function ribbon(mesh, pts, w, dash) {
    const T3 = SC.T3, pos = [];
    const seg = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2;
      pos.push(a[0] + nx, a[1] + ny, 0, a[0] - nx, a[1] - ny, 0, b[0] + nx, b[1] + ny, 0, b[0] + nx, b[1] + ny, 0, a[0] - nx, a[1] - ny, 0, b[0] - nx, b[1] - ny, 0);
      // 이음매 둥글게 대신 짧은 사각 덧대기
      pos.push(b[0] - w / 2, b[1] - w / 2, 0, b[0] + w / 2, b[1] - w / 2, 0, b[0] + w / 2, b[1] + w / 2, 0, b[0] - w / 2, b[1] - w / 2, 0, b[0] + w / 2, b[1] + w / 2, 0, b[0] - w / 2, b[1] + w / 2, 0) };
    if (!dash) for (let i = 0; i < pts.length - 1; i++) seg(pts[i], pts[i + 1]);
    else { let on = true, left = dash[0];
      for (let i = 0; i < pts.length - 1; i++) { let a = pts[i]; const b = pts[i + 1]; let l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        while (l > 1e-9) { const d = Math.min(l, left), u = d / l, c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; if (on) seg(a, c); a = c; l -= d; left -= d; if (left <= 1e-9) { on = !on; left = dash[on ? 0 : 1] } } } }
    mesh.geometry.dispose(); const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); mesh.geometry = g;
  }
  /* 그래프판 배경 그림 (격자·축 글자) */
  function drawBoard(lang) {
    const S = SC, PX = 200, cw = Math.round(S.bw * PX), ch = Math.round(S.bh * PX);
    const wx = x => (x - (S.bcx - S.bw / 2)) * PX, wy = y => (S.bcy + S.bh / 2 - y) * PX;
    const t = S.tex(cw, ch, (g) => {
      g.fillStyle = 'rgba(251,252,248,.94)'; g.beginPath(); g.roundRect ? g.roundRect(0, 0, cw, ch, 36) : g.rect(0, 0, cw, ch); g.fill();
      g.strokeStyle = '#d4ddd0'; g.lineWidth = 4; g.stroke();
      g.font = '500 30px Inter, "Noto Sans KR", sans-serif'; g.fillStyle = '#707e73'; g.textBaseline = 'middle'; g.textAlign = 'right';
      for (let v = 0; v <= 4; v++) { const y = wy(BY0 + v * GY); g.strokeStyle = v ? '#e2e8de' : '#9aa59b'; g.lineWidth = v ? 3 : 4; g.beginPath(); g.moveTo(wx(XL * KB), y); g.lineTo(wx(XR * KB), y); g.stroke(); g.fillText(v + ' g', wx(XL * KB) - 14, y) }
      g.textAlign = 'center'; g.textBaseline = 'top';
      for (const f of [.5, 1, 2, 5, 10, 20, 50]) { const x = wx(XB(f)); g.strokeStyle = '#e2e8de'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, wy(BY0)); g.lineTo(x, wy(BY0 + 4 * GY)); g.stroke(); g.fillText(f, x, wy(BY0) + 10) }
      g.textAlign = 'right'; g.fillText('Hz', wx(XR * KB) + 4, wy(BY0) + 46);
      g.fillStyle = '#2e3a31'; g.font = '600 38px Inter, "Noto Sans KR", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText(TL('Roof FRS · Damping 3 %', '지붕 FRS · Damping 3 %', lang), wx(XL * KB), wy(BY0 + 4 * GY) - 44);
      g.setLineDash([10, 10]); g.strokeStyle = '#b9c0c8'; g.lineWidth = 3; g.font = '500 28px Inter, sans-serif'; g.fillStyle = '#8a929a'; g.textAlign = 'center';
      [[4.5, 'f1'], [11.1, 'f2'], [16, 'f3']].forEach(([f, n]) => { const x = wx(XB(f)); g.beginPath(); g.moveTo(x, wy(BY0)); g.lineTo(x, wy(BY0 + 3.85 * GY)); g.stroke(); g.fillText(n, x + 22, wy(BY0 + 3.85 * GY)) });
    });
    if (S.bmat.map) S.bmat.map.dispose(); S.bmat.map = t; S.bmat.needsUpdate = true;
    const mk = (txt, col, x, y, z, h) => { const T3 = S.T3, cw2 = 640, t2 = S.tex(cw2, 120, g => { g.font = '600 52px Inter, "Noto Sans KR", sans-serif'; g.fillStyle = col; g.textBaseline = 'middle'; g.fillText(txt, 8, 62) });
      const sp = new T3.Sprite(new T3.SpriteMaterial({ map: t2, transparent: true, depthTest: false })); sp.scale.set(h * cw2 / 120, h, 1); sp.position.set(x, y, z); sp.center.set(0, .5); sp.renderOrder = 9; S.sc.add(sp); return sp };
    (S.lab2 || []).forEach(sp => { S.sc.remove(sp); sp.material.map.dispose() });
    S.lab2 = [mk(TL('Roof input', '지붕 입력', lang), '#c0392f', XIN - .1, BY0 + .3, ZW0 + 1.1, .42),
      mk(TL('time →', '시간 →', lang), '#707e73', XIN - .5, BY0 - .9, ZW1 + 2.6, .36)];
    /* ZPA 장면 글자·점선 */
    const cs = f => { const c = col3(f); return `rgb(${c.map(v => Math.round(v * 255 * .85)).join(',')})` };
    (S.zlab || []).forEach(sp => { S.sc.remove(sp); sp.material.map.dispose() });
    S.zlab = [mk('50 Hz', cs(50), X(50) - .3, BY0 + .75, ZW0 - .3, .42), mk('4.24 Hz', cs(FR[J424]), X(FR[J424]) - .5, BY0 + 3.35, ZW0 - .3, .42)];
    if (!S.zl) { const T3 = S.T3, C = calc(), dl = (col) => { const l = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3()]), new T3.LineDashedMaterial({ color: col, dashSize: .16, gapSize: .1, transparent: true, depthTest: false })); l.renderOrder = 9; S.sc.add(l); return l };
      const set = (l, a, b) => { l.geometry.setFromPoints([new T3.Vector3(...a), new T3.Vector3(...b)]); l.computeLineDistances() };
      const yP = BY0 + C.pfa * GY, yN = BY0 - C.pfa * GY;
      S.zl = [dl(0xc0392f), dl(0xc0392f), dl(0xc0392f), dl(0xc0392f), dl(0xc0392f)];
      set(S.zl[0], [XIN + .06, yP, ZW0], [XIN + .06, yP, ZW1]); set(S.zl[1], [XIN + .06, yN, ZW0], [XIN + .06, yN, ZW1]); set(S.zl[2], [XB(FR[73]), yP, BZ + .05], [XB(50) + .35, yP, BZ + .05]); set(S.zl[3], [XIN - .4, yP, ZW0], [XIN - .4, yP, ZW1]); set(S.zl[4], [XIN - .4, yN, ZW0], [XIN - .4, yN, ZW1]);
      let kp = 0, vp = 0; for (let k = 0; k < COLW; k++) { const v = Math.max(Math.abs(C.IMN[k]), Math.abs(C.IMX[k])); if (v > vp) { vp = v; kp = k } }
      S.zpk = [XIN, BY0 + (Math.abs(C.IMX[kp]) >= Math.abs(C.IMN[kp]) ? 1 : -1) * C.pfa * GY, ZT((kp + .5) * 20 / COLW)] }
  }

  /* ---------- 카메라 (재생 초, 위치, 바라보는 곳) ---------- */
  /* 건물 전체 → 왼쪽 앞 위에서 비스듬히(파형이 뒤로 뻗는 모습) → 정면(파형이 그래프판에 겹쳐 보임) → 건물 전체 */
  const CK = [[0, [10.5, 7.2, 20.5], [0, 4.4, 0]], [1.5, [6.4, 5.6, 13.2], [0, 3.5, 0]], [5.0, [6.4, 5.6, 13.2], [0, 3.5, 0]], [6, [8.4, 6.6, 21], [0, 4.4, 0]], [9.0, [8.4, 6.6, 21], [0, 4.4, 0]], [10.6, [.15, 7.35, 3.6], [-.25, 6.85, .5]], [13.4, [.05, 7.3, 3.45], [-.25, 6.85, .5]], [15.6, [10.4, 14.0, 7.6], [-1.1, 8.8, -4.1]],
    [36.5, [9.2, 13.4, 8.8], [-1.1, 8.8, -4.1]], [41, [0, 11.8, 3.6], [0, 11.3, -9.4]], [55.2, [0, 11.8, 3.6], [0, 11.3, -9.4]], [57.6, [11.6, 13.6, 5.2], [2.0, 9.9, -4.6]], [59.6, [11.6, 13.6, 5.2], [2.0, 9.9, -4.6]], [61, [11.6, 13.1, 3.6], [4.5, 9.9, -4.4]], [63.4, [11.6, 13.1, 3.6], [4.5, 9.9, -4.4]], [65, [4.6, 11.0, -2.6], [3.4, 10.4, -9.4]], [67.2, [4.6, 11.0, -2.6], [3.4, 10.4, -9.4]], [70, [10.5, 7.2, 20.5], [0, 4.4, 0]]];
  function camAt(t) {
    for (let i = 0; i < CK.length - 1; i++) { const a = CK[i], b = CK[i + 1]; if (t <= b[0]) { const u = ss((t - a[0]) / (b[0] - a[0])); return [0, 1, 2].map(k => [lerp(a[1][k], b[1][k], u), lerp(a[2][k], b[2][k], u)]) } }
    const l = CK[CK.length - 1]; return [0, 1, 2].map(k => [l[1][k], l[2][k]]);
  }

  P.register('frs', function (P) {
    const lang = P.lang(), L = (en, ko) => lang === 'ar' ? '<bdi dir="rtl">' + TL(en, ko, lang) + '</bdi>' : TL(en, ko, lang), c = calc(), S = scene3(), T3 = S.T3;
    drawBoard(lang);
    let th, thx, info, leg, tag, pk, spd, gui0, k0 = 0;
    const html = () => `
      <div class="fxv"></div>
      <div class="fxc fx-th"><div class="fx-h"><b>${L('Acceleration time history', '가속도 시간이력')}</b><span class="fx-t"></span></div><canvas width="696" height="152"></canvas>
        <div class="fx-rw"><span><i style="background:#4a72b8"></i>${L('Ground', '지반')} <em class="fx-g">0.00 g</em></span><span><i style="background:#e07b39"></i>${L('Roof', '지붕')} <em class="fx-r">0.00 g</em></span></div></div>
      <div class="fxc fx-info">
        <b>${L('3-story shear building', '3층 전단 건물')}</b>
        <p>m = 800 · 800 · 600 t</p><p>f = 4.5 · 11.1 · 16.0 Hz</p><p>Rayleigh Damping 7 %</p><p>Newmark-β, Δt = 0.001 s</p></div>
      <div class="fxc fx-leg">
        <p><i class="ln" style="background:linear-gradient(90deg,#d6453d 0 30%,transparent 30% 40%,#5c9e70 40%)"></i>${L('Roof input / SDOF responses', '지붕 입력 / 진동자 응답')}</p>
        <p class="l0"><i class="dot"></i>${L('Peak of each SDOF (3 %)', '진동자별 최대값 (3 %)')}</p>
        <p class="l1"><i class="ln" style="background:#3f6fb5"></i>${L('Roof FRS (raw)', '지붕 FRS (원본)')}</p>
        <p class="l2"><i class="ln dash"></i>${L('Roof FRS (±15 %)', '지붕 FRS (±15 %)')}</p>
        <p class="l3"><i class="ln" style="background:#8f99a2"></i>${L('Ground RS', '지반 RS')}</p></div>
      <svg class="fx-ld" viewBox="0 0 ${W} ${H}"><line stroke="#2e3a31" stroke-width="2.5"/><circle r="5" fill="none" stroke="#2e3a31" stroke-width="2.5"/></svg><div class="fx-tag"><b>SDOF</b> ${L('mass m · spring k · damping c', '질량 m · 스프링 k · 감쇠 c')}<br><i class="fx-eq">m ü + c u̇ + k u = − m ü<sub>${L('roof', '지붕')}</sub></i><br><i class="fx-eq">f = (1/2π) √(k/m)</i><br><span>f = 0.5 ~ 50 Hz, ${L('81 oscillators', '81개')}</span></div>
      <div class="fx-pk"></div><div class="fx-br"></div><div class="fx-z fx-z1"></div><div class="fx-z fx-z2"></div><div class="fx-pk fx-z3"></div>
      <div class="fx-spd"></div><button type="button" class="fx-home" aria-label="Reset view">⌂</button><div class="fx-hint">⟲ ${L('Drag to rotate', '드래그해서 돌려 보기')}</div>`;
    function mount(gui) {
      gui0 = gui; gui.querySelector('.fxv').appendChild(R.domElement);
      th = gui.querySelector('.fx-th canvas'); thx = th.getContext('2d');
      const hb = gui.querySelector('.fx-home'); hb.onclick = e => { e.stopPropagation(); UA.ty = UA.tp = 0; UA.redraw && UA.redraw() };
      info = gui.querySelector('.fx-info'); leg = gui.querySelector('.fx-leg'); tag = gui.querySelector('.fx-tag'); pk = gui.querySelector('.fx-pk'); spd = gui.querySelector('.fx-spd');
    }
    const proj = (x, y, z) => { const v = new T3.Vector3(x, y, z).project(S.cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H] };
    let lastT = 0, rq = 0;
    UA.redraw = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; render(lastT); if (Math.abs(UA.ty - UA.yaw) + Math.abs(UA.tp - UA.pit) > 1e-3) UA.redraw() }) };
    function render(t) {
      lastT = t; t = OT(t);
      /* 해상도: 카드 크기 × 화면 배율 */
      const k = (gui0.getBoundingClientRect().width / W) * (window.devicePixelRatio || 1), pr = Math.max(.6, Math.min(2, k));
      if (Math.abs(pr - k0) > .08) { k0 = pr; R.setPixelRatio(pr); R.setSize(W, H, false) }
      const ta = tau(t), fi = Math.min(NF, ta * 100), i0 = Math.floor(fi), i1 = Math.min(NF, i0 + 1), fu = fi - i0;
      const at = (A, j, n) => A[j * (NF + 1) + n], li = (A, j) => lerp(at(A, j, i0), at(A, j, i1), fu);
      /* 흔들림: 지반 변위 → 땅 전체, 층 상대변위 → 바닥판·기둥, 진동자 상대변위 → 막대 기울기 */
      const gd = lerp(c.UG[i0], c.UG[i1], fu) / c.ugm * .22, gb = .34 / c.urm;
      S.site.position.x = gd;
      const uf = [0, lerp(c.UF[3 * i0], c.UF[3 * i1], fu) * gb, lerp(c.UF[3 * i0 + 1], c.UF[3 * i1 + 1], fu) * gb, lerp(c.UF[3 * i0 + 2], c.UF[3 * i1 + 2], fu) * gb];
      S.slabs.forEach((s, i) => s.position.x = uf[i + 1]);
      { const so = ss((t - 1.3) / .6) * (1 - ss((t - 5.0) / .6)); S.smod.visible = so > .01; S.bld.visible = so < .7;
        if (S.smod.visible) { S.smat.opacity = so; S.mmat.opacity = so; S.slab.forEach(l => l.material.opacity = so);
          S.smass.forEach((m, i) => m.position.x = uf[i + 1]);
          for (let i = 0; i < 3; i++) sdDraw(S.T3, S.ssim, i * 19, 19, uf[i], YS[i] + (i ? .23 : .14), uf[i + 1] - uf[i], YS[i + 1] - YS[i] - (i ? .46 : .37), .06, true, 5.2);
          S.ssim.instanceMatrix.needsUpdate = true } }
      const mo = 1 - ss((t - 8.4) / 1.4) + ss((t - 68) / 1.5); S.mlab.forEach((s, i) => { s.position.x = 6.35 + uf[i + 1]; s.material.opacity = Math.min(1, mo); s.visible = mo > .01 });
      for (const cl of S.cols) { const { i, x } = cl.userData, h = YS[i + 1] - YS[i] - .28, d = uf[i + 1] - uf[i], y0 = YS[i] + (i ? 0 : .14);
        const hh = YS[i + 1] - .28 - y0; cl.scale.y = Math.hypot(hh, d); cl.position.set(x + (uf[i] + uf[i + 1]) / 2, y0 + hh / 2, cl.userData.z); cl.rotation.z = -Math.atan2(d, hh) }
      for (let j = 0; j < NO; j++) {
        const o = S.osc[j], u = li(c.UO, j), off = o.L * .36 * Math.tanh(u / .04), bx0 = o.x + uf[3], by0 = YS[3] + .07;
        const byp = by0 + o.L, bxp = bx0 + off; o.ball.position.set(bxp, byp + .045, .5);
        oscDraw(S, j, bx0, by0, off, o.L, o.sel ? .011 : .012, o.sel);
        o.bm.emissiveIntensity = o.sel ? Math.min(1.3, li(c.AO, j) / 1.6) * (ta > 0 && ta < 20 ? 1 : 0) : 0;
      }
      S.sim.instanceMatrix.needsUpdate = true;
      /* 그래프판: 보이기, 막대·점 = 누적 최대 */
      const bo = ss((t - 8.6) / 2) * (1 - ss((t - 67.4) / 1.8)); S.bmat.opacity = bo; S.board.visible = bo > .01;
      const rawOn = ss((t - T_RAW0) / (T_RAW1 - T_RAW0)), brU = (t - T_BR0) / (T_BR1 - T_BR0), grOn = ss((t - T_GR) / 1.6);
      for (let j = 0; j < NO; j++) {
        const v = t >= TQ2 ? c.raw[j] : li(c.RM, j), y = BY0 + v * GY;
        S.bars[j].visible = false;
        S.dots[j].position.y = y; S.dots[j].material.opacity = bo;
      }
      /* 파형: 재생 시간만큼 뒤쪽으로 그려지고, 지금까지의 최대값 점 → 점선으로 그래프판까지 */
      const wf = 1 - .9 * ss((t - 38.8) / 2), wo = ss((t - 9.6) / 1.4) * (1 - ss((t - 67.4) / 1.5)) * wf, ncol = Math.floor(Math.min(1, ta / 20) * COLW), T3 = S.T3;
      /* ZPA 장면: 4.24 Hz(공진)·50 Hz·지붕 입력만 다시 진하게, 50 Hz 파형은 입력 파형 위로 옮겨 겹침 */
      const zIn = ss((t - Z0 - .3) / 1.2) * (1 - ss((t - 63.6) / .8)), z424 = zIn * (1 - ss((t - 59.2) / .8)), zSl = ss((t - 59.2) / 1.6) * (1 - ss((t - 66.6) / .5));
      const wOf = j => j === NO - 1 ? Math.max(wo, zIn) : j === J424 ? Math.max(wo, z424) : wo * (1 - zIn * .85);
      const setW = (m, o) => { m.visible = o > .01 && ncol > 1; m.material.opacity = .92 * o; m.geometry.setDrawRange(0, Math.max(0, ncol - 1) * 6) };
      const wIn = Math.max(wo, zIn); (S.lab2 || []).forEach(sp => { sp.visible = wIn > .01; sp.material.opacity = wIn });
      setW(S.win, wIn); S.b0in.visible = wIn > .01; S.b0in.material.opacity = .35 * wIn;
      S.zlab.forEach((sp, k) => { const o = (k ? z424 : zIn) * ss((t - 57.1) / .6); sp.visible = o > .01; sp.material.opacity = o; if (!k) sp.position.x = X(50) - .3 + (XIN - .42 - X(50)) * zSl });
      const wp = new T3.Vector3();
      S.waves.forEach((w, i) => { const wo2 = wOf(w.j), dx = w.j === NO - 1 ? (XIN - .42 - w.x) * zSl : 0; setW(w.m, wo2); w.m.position.x = dx; w.b0.visible = wo2 > .01; w.b0.material.opacity = .35 * wo2;
        const v = t >= TQ2 ? c.raw[w.j] : li(c.RM, w.j), tp = c.RTN[i][Math.min(NF, t >= TQ2 ? NF : i0)], y = BY0 + v * GY, z = ZT(tp), on1 = wo2 > .01 && v > .004;
        w.pk.visible = w.pl.visible = on1; w.pk.position.set(w.x + dx, y, z); w.pk.material.opacity = wo2;
        if (on1) { const a = w.pl.geometry.attributes.position; a.setXYZ(0, w.x + dx, y, z); a.setXYZ(1, w.x + dx, y, BZ + .06); a.needsUpdate = true; w.pl.computeLineDistances(); w.pl.material.opacity = wo2 * (t >= TQ2 ? .55 : .9) * (1 - zIn * .7) }
        S.osc[w.j].ball.getWorldPosition(wp); w.tl.visible = wo > .01 && t < Z0; if (w.tl.visible) { const a = w.tl.geometry.attributes.position; a.setXYZ(0, wp.x, wp.y + .09, wp.z); a.setXYZ(1, w.x, BY0, ZW0); a.needsUpdate = true; w.tl.computeLineDistances(); w.tl.material.opacity = .7 * wo * (t < 10 || t > 15 ? 1 : ss((t - 13.6) / 1)) } });
      /* 원 FRS 선: 왼쪽부터 그려짐 */
      const nR = Math.floor(rawOn * (NO - 1)), ptsR = [];
      for (let j = 0; j <= nR; j++) ptsR.push([XB(FR[j]), BY0 + c.raw[j] * GY]);
      if (rawOn > 0 && rawOn < 1 && nR < NO - 1) { const u = rawOn * (NO - 1) - nR; ptsR.push([lerp(XB(FR[nR]), XB(FR[nR + 1]), u), BY0 + lerp(c.raw[nR], c.raw[nR + 1], u) * GY]) }
      S.lnRaw.visible = rawOn > 0 && bo > .01; if (S.lnRaw.visible) ribbon(S.lnRaw, ptsR, .045); S.lnRaw.material.opacity = bo;
      /* ±15 %: 원본 → ±7.5 % → ±15 % 순서로 넓어짐 */
      S.lnBr.visible = brU > 0 && bo > .01;
      if (S.lnBr.visible) { const u = Math.min(1, Math.max(0, brU)) * 2, a = u < 1 ? c.raw : c.b1, b = u < 1 ? c.b1 : c.b2, w = ss(u < 1 ? u : u - 1);
        ribbon(S.lnBr, FR.map((f, j) => [XB(f), BY0 + lerp(a[j], b[j], w) * GY]), .05, [.16, .1]); S.lnBr.material.opacity = bo }
      S.lnG.visible = grOn > 0 && bo > .01; if (S.lnG.visible) { ribbon(S.lnG, FR.map((f, j) => [XB(f), BY0 + c.GRS[j] * GY]), .035); S.lnG.material.opacity = grOn * bo }
      { const zL = ss((t - 60.8) / .8) * (1 - ss((t - 63.6) / .8)), zB = ss((t - 64.6) / .8) * (1 - ss((t - 67.4) / 1));
        S.zl.forEach((l, k) => { const o = k === 2 ? zB : zL; l.visible = o > .01; l.material.opacity = o }) }
      /* 카메라 */
      const cm = camAt(t); UA.yaw += (UA.ty - UA.yaw) * .25; UA.pit += (UA.tp - UA.pit) * .25; if (Math.abs(UA.ty - UA.yaw) + Math.abs(UA.tp - UA.pit) < 1e-3) { UA.yaw = UA.ty; UA.pit = UA.tp }
      { const q = [cm[0][1], cm[1][1], cm[2][1]], v = [cm[0][0] - q[0], cm[1][0] - q[1], cm[2][0] - q[2]], r = Math.hypot(...v), az = Math.atan2(v[0], v[2]) + UA.yaw, el = Math.min(1.25, Math.max(.03, Math.asin(v[1] / r) + UA.pit));
        S.cam.position.set(q[0] + r * Math.cos(el) * Math.sin(az), q[1] + r * Math.sin(el), q[2] + r * Math.cos(el) * Math.cos(az)); S.cam.lookAt(q[0], q[1], q[2]) }
      S.cam.updateMatrixWorld();
      R.render(S.sc, S.cam);
      /* 겹침 글자 */
      const on = (e, v) => { e.style.opacity = v; e.style.visibility = v > .01 ? 'visible' : 'hidden' };
      on(info, 1 - ss((t - 8.6) / 1.2) + ss((t - 68.4) / 1.2)); on(leg, ss((t - 15.5) / 1.2) * (1 - ss((t - Z0 - .2) / 1.2)));
      leg.querySelector('.l1').style.opacity = rawOn > 0 ? 1 : .25; leg.querySelector('.l2').style.opacity = brU > 0 ? 1 : .25; leg.querySelector('.l3').style.opacity = grOn > 0 ? 1 : .25;
      const thOn = ss((t - 5.2) / 1) * (1 - ss((t - 10.6) / 1)); on(gui0.querySelector('.fx-th'), thOn);
      if (thOn > .01) drawTH(ta);
      /* SDOF 설명 꼬리표: 4.24 Hz 진동자 */
      const tg = ss((t - 10.8) / .6) * (1 - ss((t - 14.2) / .6)); on(tag, tg); const ld = gui0.querySelector('.fx-ld'); on(ld, tg);
      if (tg > .01) { /* 글자 = 진동자 제자리(흔들림 없음), 지시선 = 지금 질량 위치 */
        const o = S.osc[J424], p = proj(o.x, YS[3] + .07 + o.L + .045, .5), bp = new S.T3.Vector3(); o.ball.getWorldPosition(bp); const q = proj(bp.x, bp.y, bp.z);
        const tx = p[0] + 150, ty = p[1] - 200; tag.style.left = tx + 'px'; tag.style.top = ty + 'px';
        const ln = ld.querySelector('line'), ci = ld.querySelector('circle'), ax = tx + 30, ay = ty + (tag.offsetHeight || 100), dx = q[0] - ax, dy = q[1] - ay, dd = Math.hypot(dx, dy) || 1, rr = 26;
        ln.setAttribute('x1', ax); ln.setAttribute('y1', ay); ln.setAttribute('x2', q[0] - dx / dd * rr); ln.setAttribute('y2', q[1] - dy / dd * rr); ci.setAttribute('cx', q[0]); ci.setAttribute('cy', q[1]); ci.setAttribute('r', rr) }
      const po = ss((t - T_RAW1) / .8) * (1 - ss((t - 55.4) / 1.5)); on(pk, po);
      if (po > .01) { const p = proj(XB(FR[J424]), BY0 + c.raw[J424] * GY, BZ); pk.style.left = p[0] + 'px'; pk.style.top = p[1] + 'px'; pk.innerHTML = `<b>${FR[J424].toFixed(2)} Hz · ${c.raw[J424].toFixed(2)} g</b>` + (t >= T_GR + 1 ? `<span>${L('ground', '지반')} ${c.GRS[J424].toFixed(2)} g · ×${(c.raw[J424] / c.GRS[J424]).toFixed(1)}</span>` : '') }
      { const z1 = gui0.querySelector('.fx-z1'), z2 = gui0.querySelector('.fx-z2'), z3 = gui0.querySelector('.fx-z3'), zL = ss((t - 61) / .7) * (1 - ss((t - 63.6) / .7)), zB = ss((t - 65) / .7) * (1 - ss((t - 67.4) / 1));
        on(z1, zL); on(z2, zL); on(z3, zB); const a80 = c.raw[NO - 1].toFixed(2), pf = c.pfa.toFixed(2);
        if (zL > .01) { const p = proj(...S.zpk); for (const z of [z1, z2]) { z.style.left = p[0] + 'px'; z.style.top = p[1] + 'px' }
          z1.innerHTML = `${L('Roof peak acceleration', '지붕 최대 가속도')} <b>${pf} g</b>`; z2.innerHTML = `50 Hz SDOF ${L('peak', '최대')} <b>${a80} g</b>` }
        if (zB > .01) { const p = proj(XB(50), BY0 + c.raw[NO - 1] * GY, BZ); z3.style.left = p[0] + 'px'; z3.style.top = p[1] + 'px'; z3.innerHTML = `<b>ZPA ${a80} g</b><span>≈ ${L('Roof peak acceleration', '지붕 최대 가속도')} ${pf} g</span>` } }
      const br = gui0.querySelector('.fx-br'), bvis = ss((t - T_BR0) / .6) * (1 - ss((t - T_GR + .5) / .8)); on(br, bvis);
      if (bvis > .01) { const yy = BY0 + c.raw[J424] * GY + .3, a = proj(XB(FR[J424] * .85), yy, BZ), b = proj(XB(FR[J424] * 1.15), yy, BZ); br.style.left = a[0] + 'px'; br.style.top = a[1] + 'px'; br.style.width = (b[0] - a[0]) + 'px'; br.innerHTML = '<span>±15 %</span>' }
      on(gui0.querySelector('.fx-home'), Math.abs(UA.ty) + Math.abs(UA.tp) > .02 ? 1 : 0); on(gui0.querySelector('.fx-hint'), ss((t - 14.6) / .6) * (1 - ss((t - 19.5) / .6)) * (Math.abs(UA.ty) + Math.abs(UA.tp) > .02 ? 0 : 1));
      { const nt = NT(t), sp = (tau(OT(nt + .05)) - tau(OT(nt - .05))) / .1; spd.textContent = ta > 0 && ta < 20 ? '× ' + (Math.round(sp * 10) / 10).toFixed(1) : '' } on(spd, ta > 0 && ta < 20 ? 1 : 0);
    }
    function drawTH(ta) {
      const g = thx, w = 696, h = 152, x0 = 4, x1 = w - 4, n = c.thG.length, yc = [h * .25, h * .75], sy = 66;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#e2e8de'; g.lineWidth = 2; for (const y of yc) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke() }
      const m = Math.floor(Math.min(1, ta / 20) * n);
      [[c.thG, '#4a72b8', 0], [c.thR, '#e07b39', 1]].forEach(([A, col, r]) => { g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
        for (let i = 0; i < m; i++) { const x = x0 + (x1 - x0) * i / n; g.moveTo(x, yc[r] - A[i][1] * sy); g.lineTo(x, yc[r] - A[i][0] * sy) } g.stroke() });
      if (ta > 0) { const x = x0 + (x1 - x0) * Math.min(1, ta / 20); g.strokeStyle = '#2e3a31'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 2); g.lineTo(x, h - 2); g.stroke() }
      const f = Math.min(NF, Math.round(ta * 100));
      gui0.querySelector('.fx-g').textContent = 'max ' + c.runG[f].toFixed(2) + ' g'; gui0.querySelector('.fx-r').textContent = 'max ' + c.runR[f].toFixed(2) + ' g';
      gui0.querySelector('.fx-t').textContent = 't = ' + ta.toFixed(1) + ' s';
    }
    return { W, H, T: NT(T_END), poster: +NT(52).toFixed(2), html, mount, render, cursor: [[0, -60, -60]], clicks: [], keys: [] };
  });
})();
