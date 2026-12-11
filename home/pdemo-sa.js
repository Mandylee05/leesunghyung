/* 내진해석 흐름 3D 재생: 운동방정식 → 고유진동수 → 감쇠 → 다자유도 → 고유치 문제(모드) → 모드 좌표 → FRS → 조합
   (home/pdemo.js 엔진에 등록, three.js r128 로컬). 외부 서버·AI 없음
   예제 = 이 페이지의 4자유도 캐비닛: m = 250·120·100·80 kg(아래→위), k = 2.5E7·1.2E6·8.0E5·5.0E5 N/m,
          설계 FRS(SSE, Damping 3 %, ZPA 0.5 g @ 33 Hz), 모드 조합 CQC(ζ = 3 %) + Missing mass, 방향 SRSS.
   고유진동수·Mode Shape·Effective Mass·Sa·밑단 전단력은 모두 브라우저에서 직접 계산합니다(Jacobi 고유치 해법).
   1·2·3단계의 단자유도 진동자와 모드 흔들림은 보기 쉽게 크게, 느리게(표시용 진동수) 그렸습니다. */
(function () {
  const P = window.PDEMO; if (!P) return;
  const W = 1200, H = 720, T_END = 66, G = 9.81, BWID = 540;
  /* 장면 안 글자 14개 언어 (영어 원문 → 언어별). 공학 용어·식은 영어 그대로 */
  const TX = {"relative displacement": {"zt": "相對位移", "bn": "আপেক্ষিক সরণ", "id": "perpindahan relatif", "ms": "anjakan relatif", "zh": "相对位移", "ja": "相対変位", "es": "desplazamiento relativo", "fr": "déplacement relatif", "de": "Relativverschiebung", "vi": "chuyển vị tương đối", "hi": "सापेक्ष विस्थापन", "ar": "الإزاحة النسبية"}, "pull and release": {"zt": "拉動後放手", "bn": "টেনে ছেড়ে দেওয়া", "id": "tarik dan lepas", "ms": "tarik dan lepas", "zh": "拉动后松手", "ja": "引いて放す", "es": "tirar y soltar", "fr": "tirer et lâcher", "de": "auslenken und loslassen", "vi": "kéo rồi thả", "hi": "खींचकर छोड़ना", "ar": "اسحب ثم اترك"}, "Cabinet 550 kg": {"zt": "機櫃 550 kg", "bn": "ক্যাবিনেট 550 kg", "id": "Kabinet 550 kg", "ms": "Kabinet 550 kg", "zh": "机柜 550 kg", "ja": "キャビネット 550 kg", "es": "Armario 550 kg", "fr": "Armoire 550 kg", "de": "Schrank 550 kg", "vi": "Tủ 550 kg", "hi": "कैबिनेट 550 kg", "ar": "خزانة 550 kg"}, "rigid": {"zt": "剛體", "bn": "অনমনীয়", "id": "kaku", "ms": "tegar", "zh": "刚体", "ja": "剛体", "es": "rígido", "fr": "rigide", "de": "starr", "vi": "cứng", "hi": "कठोर", "ar": "صلب"}, "Design FRS · SSE · Damping 3 %": {"zt": "設計 FRS · SSE · Damping 3 %", "bn": "ডিজাইন FRS · SSE · Damping 3 %", "id": "FRS desain · SSE · Damping 3 %", "ms": "FRS reka bentuk · SSE · Damping 3 %", "zh": "设计 FRS · SSE · Damping 3 %", "ja": "設計 FRS · SSE · Damping 3 %", "es": "FRS de diseño · SSE · Damping 3 %", "fr": "FRS de conception · SSE · Damping 3 %", "de": "Bemessungs-FRS · SSE · Damping 3 %", "vi": "FRS thiết kế · SSE · Damping 3 %", "hi": "डिज़ाइन FRS · SSE · Damping 3 %", "ar": "FRS التصميمي · SSE · Damping 3 %"}, "Base shear, X direction (N)": {"zt": "X 方向底部剪力 (N)", "bn": "X দিকের ভিত্তি শিয়ার (N)", "id": "Geser dasar, arah X (N)", "ms": "Ricih tapak, arah X (N)", "zh": "X 方向底部剪力 (N)", "ja": "X 方向の基部せん断力 (N)", "es": "Cortante en la base, dirección X (N)", "fr": "Effort tranchant à la base, direction X (N)", "de": "Fußschubkraft, X-Richtung (N)", "vi": "Lực cắt chân đế, phương X (N)", "hi": "आधार अपरूपण बल, X दिशा (N)", "ar": "قوة القص عند القاعدة، اتجاه X (N)"}, "X total": {"zt": "X 合計", "bn": "X মোট", "id": "Total X", "ms": "Jumlah X", "zh": "X 合计", "ja": "X 合計", "es": "Total X", "fr": "Total X", "de": "Summe X", "vi": "Tổng X", "hi": "X कुल", "ar": "مجموع X"}, "3 directions": {"zt": "三個方向", "bn": "তিন দিক", "id": "3 arah", "ms": "3 arah", "zh": "三个方向", "ja": "3方向", "es": "3 direcciones", "fr": "3 directions", "de": "3 Richtungen", "vi": "3 phương", "hi": "3 दिशाएँ", "ar": "3 اتجاهات"}, "each mode = independent SDOF": {"zt": "每個 Mode = 獨立的 SDOF", "bn": "প্রতিটি Mode = স্বাধীন SDOF", "id": "tiap Mode = SDOF mandiri", "ms": "setiap Mode = SDOF bebas", "zh": "每个 Mode = 独立的 SDOF", "ja": "モードごとに独立した SDOF", "es": "cada modo = SDOF independiente", "fr": "chaque mode = SDOF indépendant", "de": "jede Mode = unabhängiger SDOF", "vi": "mỗi Mode = SDOF độc lập", "hi": "हर Mode = स्वतंत्र SDOF", "ar": "كل Mode = SDOF مستقل"}, "no damping": {"zt": "無阻尼", "bn": "ড্যাম্পিং নেই", "id": "tanpa redaman", "ms": "tanpa redaman", "zh": "无阻尼", "ja": "減衰なし", "es": "sin amortiguamiento", "fr": "sans amortissement", "de": "ohne Dämpfung", "vi": "không cản", "hi": "अवमंदन नहीं", "ar": "بلا تخميد"}, "inertia force": {"zt": "慣性力", "bn": "জড়তা বল", "id": "gaya inersia", "ms": "daya inersia", "zh": "惯性力", "ja": "慣性力", "es": "fuerza de inercia", "fr": "force d’inertie", "de": "Trägheitskraft", "vi": "lực quán tính", "hi": "जड़त्व बल", "ar": "قوة القصور الذاتي"}, "floor": {"zt": "地板", "bn": "মেঝে", "id": "lantai", "ms": "lantai", "zh": "地面", "ja": "床", "es": "suelo", "fr": "sol", "de": "Boden", "vi": "sàn", "hi": "फ़र्श", "ar": "الأرضية"}, "Forces on the mass (Newton's 2nd law)": {"zt": "作用在質量上的力（牛頓第二定律）", "bn": "ভরের উপর বল (Newton-এর ২য় সূত্র)", "id": "Gaya pada massa (hukum ke-2 Newton)", "ms": "Daya pada jisim (hukum ke-2 Newton)", "zh": "作用在质量上的力（牛顿第二定律）", "ja": "質量にはたらく力（ニュートンの第2法則）", "es": "Fuerzas sobre la masa (2.ª ley de Newton)", "fr": "Forces sur la masse (2e loi de Newton)", "de": "Kräfte auf die Masse (2. Newtonsches Gesetz)", "vi": "Các lực tác dụng lên khối lượng (định luật 2 Newton)", "hi": "द्रव्यमान पर लगने वाले बल (Newton का दूसरा नियम)", "ar": "القوى المؤثرة على الكتلة (قانون نيوتن الثاني)"}, "Move the terms to the left": {"zt": "移項", "bn": "পদ বাঁদিকে সরানো", "id": "Pindahkan suku ke kiri", "ms": "Pindahkan sebutan ke kiri", "zh": "移项", "ja": "移項", "es": "Pasar los términos a la izquierda", "fr": "Passer les termes à gauche", "de": "Terme nach links bringen", "vi": "Chuyển vế sang trái", "hi": "पदों को बाईं ओर ले जाएँ", "ar": "نقل الحدود إلى اليسار"}, "Substitute ẍ_abs = ẍ_rel + ẍ_base": {"zt": "代入：ẍ_abs = ẍ_rel + ẍ_base", "bn": "প্রতিস্থাপন: ẍ_abs = ẍ_rel + ẍ_base", "id": "Substitusi: ẍ_abs = ẍ_rel + ẍ_base", "ms": "Penggantian: ẍ_abs = ẍ_rel + ẍ_base", "zh": "代入：ẍ_abs = ẍ_rel + ẍ_base", "ja": "代入：ẍ_abs = ẍ_rel + ẍ_base", "es": "Sustituir: ẍ_abs = ẍ_rel + ẍ_base", "fr": "Substituer : ẍ_abs = ẍ_rel + ẍ_base", "de": "Einsetzen: ẍ_abs = ẍ_rel + ẍ_base", "vi": "Thế: ẍ_abs = ẍ_rel + ẍ_base", "hi": "प्रतिस्थापन: ẍ_abs = ẍ_rel + ẍ_base", "ar": "التعويض: ẍ_abs = ẍ_rel + ẍ_base"}, "Expand": {"zt": "展開", "bn": "বিস্তার করা", "id": "Jabarkan", "ms": "Kembangkan", "zh": "展开", "ja": "展開", "es": "Desarrollar", "fr": "Développer", "de": "Ausmultiplizieren", "vi": "Khai triển", "hi": "प्रसार करें", "ar": "الفك"}, "Move to the right: floor acceleration becomes a force": {"zt": "移到右邊：地板加速度變成力", "bn": "ডানদিকে সরানো: মেঝের ত্বরণ বল হয়ে যায়", "id": "Pindah ke kanan: percepatan lantai menjadi gaya", "ms": "Pindah ke kanan: pecutan lantai menjadi daya", "zh": "移到右边：地面加速度变成力", "ja": "右辺へ移項：床の加速度が力になります", "es": "Pasar a la derecha: la aceleración del suelo se convierte en fuerza", "fr": "Passer à droite : l’accélération du sol devient une force", "de": "Nach rechts bringen: Bodenbeschleunigung wird zur Kraft", "vi": "Chuyển sang phải: gia tốc sàn trở thành lực", "hi": "दाईं ओर ले जाएँ: फ़र्श का त्वरण बल बन जाता है", "ar": "النقل إلى اليمين: تسارع الأرضية يصبح قوة"}, "Free vibration: c = 0, ẍ_base = 0": {"zt": "自由振動：c = 0，ẍ_base = 0", "bn": "মুক্ত কম্পন: c = 0, ẍ_base = 0", "id": "Getaran bebas: c = 0, ẍ_base = 0", "ms": "Getaran bebas: c = 0, ẍ_base = 0", "zh": "自由振动：c = 0，ẍ_base = 0", "ja": "自由振動：c = 0、ẍ_base = 0", "es": "Vibración libre: c = 0, ẍ_base = 0", "fr": "Vibration libre : c = 0, ẍ_base = 0", "de": "Freie Schwingung: c = 0, ẍ_base = 0", "vi": "Dao động tự do: c = 0, ẍ_base = 0", "hi": "मुक्त कंपन: c = 0, ẍ_base = 0", "ar": "الاهتزاز الحر: c = 0, ẍ_base = 0"}, "Divide both sides by m": {"zt": "兩邊 ÷ m", "bn": "দুই পক্ষ ÷ m", "id": "Bagi kedua ruas dengan m", "ms": "Bahagi kedua-dua belah dengan m", "zh": "两边 ÷ m", "ja": "両辺 ÷ m", "es": "Dividir ambos lados entre m", "fr": "Diviser les deux membres par m", "de": "Beide Seiten ÷ m", "vi": "Chia hai vế cho m", "hi": "दोनों पक्ष ÷ m", "ar": "قسمة الطرفين على m"}, "Let k / m = ωₙ²": {"zt": "令 k / m = ωₙ²", "bn": "k / m = ωₙ² ধরি", "id": "Misalkan k / m = ωₙ²", "ms": "Andaikan k / m = ωₙ²", "zh": "令 k / m = ωₙ²", "ja": "k / m = ωₙ² とおく", "es": "Sea k / m = ωₙ²", "fr": "Posons k / m = ωₙ²", "de": "Setze k / m = ωₙ²", "vi": "Đặt k / m = ωₙ²", "hi": "k / m = ωₙ² रखें", "ar": "لتكن k / m = ωₙ²"}, "Solution: it keeps swinging": {"zt": "解：持續擺動", "bn": "সমাধান: দুলতেই থাকে", "id": "Solusi: terus berayun", "ms": "Penyelesaian: terus berayun", "zh": "解：持续摆动", "ja": "解：揺れ続けます", "es": "Solución: sigue oscilando", "fr": "Solution : elle oscille indéfiniment", "de": "Lösung: schwingt weiter", "vi": "Nghiệm: dao động mãi", "hi": "हल: हिलता ही रहता है", "ar": "الحل: يستمر في الاهتزاز"}, "Natural frequency and period": {"zt": "自然頻率與週期", "bn": "স্বাভাবিক কম্পাঙ্ক ও পর্যায়কাল", "id": "Frekuensi alami dan periode", "ms": "Frekuensi tabii dan tempoh", "zh": "固有频率与周期", "ja": "固有振動数と周期", "es": "Frecuencia natural y periodo", "fr": "Fréquence propre et période", "de": "Eigenfrequenz und Periode", "vi": "Tần số riêng và chu kỳ", "hi": "प्राकृतिक आवृत्ति और आवर्तकाल", "ar": "التردد الطبيعي والزمن الدوري"}, "Back to the equation of motion": {"zt": "回到運動方程式", "bn": "আবার গতির সমীকরণে", "id": "Kembali ke persamaan gerak", "ms": "Kembali kepada persamaan gerakan", "zh": "回到运动方程", "ja": "運動方程式に戻る", "es": "Volvamos a la ecuación de movimiento", "fr": "Retour à l’équation du mouvement", "de": "Zurück zur Bewegungsgleichung", "vi": "Quay lại phương trình chuyển động", "hi": "फिर गति समीकरण पर", "ar": "العودة إلى معادلة الحركة"}, "Substitute c = 2ζωₙm, k = ωₙ²m": {"zt": "代入：c = 2ζωₙm，k = ωₙ²m", "bn": "প্রতিস্থাপন: c = 2ζωₙm, k = ωₙ²m", "id": "Substitusi: c = 2ζωₙm, k = ωₙ²m", "ms": "Penggantian: c = 2ζωₙm, k = ωₙ²m", "zh": "代入：c = 2ζωₙm，k = ωₙ²m", "ja": "代入：c = 2ζωₙm、k = ωₙ²m", "es": "Sustituir: c = 2ζωₙm, k = ωₙ²m", "fr": "Substituer : c = 2ζωₙm, k = ωₙ²m", "de": "Einsetzen: c = 2ζωₙm, k = ωₙ²m", "vi": "Thế: c = 2ζωₙm, k = ωₙ²m", "hi": "प्रतिस्थापन: c = 2ζωₙm, k = ωₙ²m", "ar": "التعويض: c = 2ζωₙm, k = ωₙ²m"}, "Divide both sides by m: standard form": {"zt": "兩邊 ÷ m：標準形式", "bn": "দুই পক্ষ ÷ m: আদর্শ রূপ", "id": "Bagi kedua ruas dengan m: bentuk standar", "ms": "Bahagi kedua-dua belah dengan m: bentuk piawai", "zh": "两边 ÷ m：标准形式", "ja": "両辺 ÷ m：標準形", "es": "Dividir ambos lados entre m: forma estándar", "fr": "Diviser les deux membres par m : forme standard", "de": "Beide Seiten ÷ m: Normalform", "vi": "Chia hai vế cho m: dạng chuẩn", "hi": "दोनों पक्ष ÷ m: मानक रूप", "ar": "قسمة الطرفين على m: الصيغة القياسية"}, "Let x₁ = x_rel, x₂ = ẋ_rel: first-order system": {"zt": "令 x₁ = x_rel，x₂ = ẋ_rel：一階方程組", "bn": "x₁ = x_rel, x₂ = ẋ_rel ধরি: প্রথম ক্রমের ব্যবস্থা", "id": "Misalkan x₁ = x_rel, x₂ = ẋ_rel: sistem orde pertama", "ms": "Andaikan x₁ = x_rel, x₂ = ẋ_rel: sistem peringkat pertama", "zh": "令 x₁ = x_rel，x₂ = ẋ_rel：一阶方程组", "ja": "x₁ = x_rel、x₂ = ẋ_rel とおく：1階の連立式", "es": "Sea x₁ = x_rel, x₂ = ẋ_rel: sistema de primer orden", "fr": "Posons x₁ = x_rel, x₂ = ẋ_rel : système du premier ordre", "de": "Setze x₁ = x_rel, x₂ = ẋ_rel: System erster Ordnung", "vi": "Đặt x₁ = x_rel, x₂ = ẋ_rel: hệ bậc nhất", "hi": "x₁ = x_rel, x₂ = ẋ_rel रखें: प्रथम-कोटि प्रणाली", "ar": "لتكن x₁ = x_rel, x₂ = ẋ_rel: منظومة من الدرجة الأولى"}, "MDOF: m, c, k become matrices M, C, K": {"zt": "MDOF：m、c、k 變成矩陣 M、C、K", "bn": "MDOF: m, c, k হয় ম্যাট্রিক্স M, C, K", "id": "MDOF: m, c, k menjadi matriks M, C, K", "ms": "MDOF: m, c, k menjadi matriks M, C, K", "zh": "MDOF：m、c、k 变成矩阵 M、C、K", "ja": "MDOF：m、c、k が行列 M、C、K に", "es": "MDOF: m, c, k pasan a ser matrices M, C, K", "fr": "MDOF : m, c, k deviennent les matrices M, C, K", "de": "MDOF: m, c, k werden zu Matrizen M, C, K", "vi": "MDOF: m, c, k thành ma trận M, C, K", "hi": "MDOF: m, c, k बनते हैं आव्यूह M, C, K", "ar": "MDOF: تصبح m وc وk مصفوفات M وC وK"}, "Free vibration: C = 0, ẍ_base = 0": {"zt": "自由振動：C = 0，ẍ_base = 0", "bn": "মুক্ত কম্পন: C = 0, ẍ_base = 0", "id": "Getaran bebas: C = 0, ẍ_base = 0", "ms": "Getaran bebas: C = 0, ẍ_base = 0", "zh": "自由振动：C = 0，ẍ_base = 0", "ja": "自由振動：C = 0、ẍ_base = 0", "es": "Vibración libre: C = 0, ẍ_base = 0", "fr": "Vibration libre : C = 0, ẍ_base = 0", "de": "Freie Schwingung: C = 0, ẍ_base = 0", "vi": "Dao động tự do: C = 0, ẍ_base = 0", "hi": "मुक्त कंपन: C = 0, ẍ_base = 0", "ar": "الاهتزاز الحر: C = 0, ẍ_base = 0"}, "Substitute x = φ sin ωt (ẍ = −ω² φ sin ωt)": {"zt": "代入 x = φ sin ωt（ẍ = −ω² φ sin ωt）", "bn": "x = φ sin ωt বসান (ẍ = −ω² φ sin ωt)", "id": "Substitusi x = φ sin ωt (ẍ = −ω² φ sin ωt)", "ms": "Gantikan x = φ sin ωt (ẍ = −ω² φ sin ωt)", "zh": "代入 x = φ sin ωt（ẍ = −ω² φ sin ωt）", "ja": "x = φ sin ωt を代入（ẍ = −ω² φ sin ωt）", "es": "Sustituir x = φ sin ωt (ẍ = −ω² φ sin ωt)", "fr": "Substituer x = φ sin ωt (ẍ = −ω² φ sin ωt)", "de": "x = φ sin ωt einsetzen (ẍ = −ω² φ sin ωt)", "vi": "Thế x = φ sin ωt (ẍ = −ω² φ sin ωt)", "hi": "x = φ sin ωt प्रतिस्थापित करें (ẍ = −ω² φ sin ωt)", "ar": "التعويض x = φ sin ωt (ẍ = −ω² φ sin ωt)"}, "Factor out, divide by sin ωt: eigenvalue problem": {"zt": "提出公因式，除以 sin ωt：特徵值問題", "bn": "উৎপাদক করে sin ωt দিয়ে ভাগ: আইগেনমান সমস্যা", "id": "Faktorkan, bagi dengan sin ωt: masalah nilai eigen", "ms": "Faktorkan, bahagi dengan sin ωt: masalah nilai eigen", "zh": "提取公因式，除以 sin ωt：特征值问题", "ja": "くくり出して sin ωt で割る：固有値問題", "es": "Sacar factor común y dividir entre sin ωt: problema de valores propios", "fr": "Factoriser et diviser par sin ωt : problème aux valeurs propres", "de": "Ausklammern, durch sin ωt teilen: Eigenwertproblem", "vi": "Đặt thừa số chung, chia cho sin ωt: bài toán trị riêng", "hi": "गुणनखंड निकालें, sin ωt से भाग दें: आइगेनमान समस्या", "ar": "إخراج العامل المشترك والقسمة على sin ωt: مسألة القيم الذاتية"}, "For φ ≠ 0": {"zt": "要使 φ ≠ 0", "bn": "φ ≠ 0 হতে হলে", "id": "Agar φ ≠ 0", "ms": "Supaya φ ≠ 0", "zh": "要使 φ ≠ 0", "ja": "φ ≠ 0 となるには", "es": "Para φ ≠ 0", "fr": "Pour φ ≠ 0", "de": "Für φ ≠ 0", "vi": "Để φ ≠ 0", "hi": "φ ≠ 0 के लिए", "ar": "لكي تكون φ ≠ 0"}, "Back to the MDOF equation": {"zt": "回到 MDOF 方程式", "bn": "আবার MDOF সমীকরণে", "id": "Kembali ke persamaan MDOF", "ms": "Kembali kepada persamaan MDOF", "zh": "回到 MDOF 方程", "ja": "MDOF の式に戻る", "es": "Volvamos a la ecuación MDOF", "fr": "Retour à l’équation MDOF", "de": "Zurück zur MDOF-Gleichung", "vi": "Quay lại phương trình MDOF", "hi": "फिर MDOF समीकरण पर", "ar": "العودة إلى معادلة MDOF"}, "Substitute x = Σ φⱼ qⱼ (modal coordinates)": {"zt": "代入 x = Σ φⱼ qⱼ（模態座標）", "bn": "x = Σ φⱼ qⱼ বসান (মডাল স্থানাঙ্ক)", "id": "Substitusi x = Σ φⱼ qⱼ (koordinat modal)", "ms": "Gantikan x = Σ φⱼ qⱼ (koordinat mod)", "zh": "代入 x = Σ φⱼ qⱼ（模态坐标）", "ja": "x = Σ φⱼ qⱼ を代入（モード座標）", "es": "Sustituir x = Σ φⱼ qⱼ (coordenadas modales)", "fr": "Substituer x = Σ φⱼ qⱼ (coordonnées modales)", "de": "x = Σ φⱼ qⱼ einsetzen (modale Koordinaten)", "vi": "Thế x = Σ φⱼ qⱼ (tọa độ Mode)", "hi": "x = Σ φⱼ qⱼ प्रतिस्थापित करें (Mode निर्देशांक)", "ar": "التعويض x = Σ φⱼ qⱼ (الإحداثيات المودية)"}, "Multiply by φᵢᵀ (orthogonality: terms with j ≠ i = 0)": {"zt": "左乘 φᵢᵀ（正交性：j ≠ i 的項 = 0）", "bn": "φᵢᵀ দিয়ে গুণ (লম্বতা: j ≠ i পদ = 0)", "id": "Kalikan dengan φᵢᵀ (ortogonalitas: suku j ≠ i = 0)", "ms": "Darab dengan φᵢᵀ (ortogonaliti: sebutan j ≠ i = 0)", "zh": "左乘 φᵢᵀ（正交性：j ≠ i 的项 = 0）", "ja": "φᵢᵀ を掛ける（直交性：j ≠ i の項 = 0）", "es": "Multiplicar por φᵢᵀ (ortogonalidad: términos con j ≠ i = 0)", "fr": "Multiplier par φᵢᵀ (orthogonalité : termes j ≠ i = 0)", "de": "Mit φᵢᵀ multiplizieren (Orthogonalität: Terme mit j ≠ i = 0)", "vi": "Nhân với φᵢᵀ (trực giao: các số hạng j ≠ i = 0)", "hi": "φᵢᵀ से गुणा करें (लंबकोणीयता: j ≠ i वाले पद = 0)", "ar": "الضرب في φᵢᵀ (التعامد: حدود j ≠ i = 0)"}, "Divide by φᵢᵀMφᵢ: an independent SDOF for each mode": {"zt": "÷ φᵢᵀMφᵢ：每個 Mode 一個獨立的 SDOF", "bn": "÷ φᵢᵀMφᵢ: প্রতিটি Mode-এর জন্য স্বাধীন SDOF", "id": "÷ φᵢᵀMφᵢ: SDOF mandiri untuk tiap Mode", "ms": "÷ φᵢᵀMφᵢ: SDOF bebas bagi setiap Mode", "zh": "÷ φᵢᵀMφᵢ：每个 Mode 一个独立的 SDOF", "ja": "÷ φᵢᵀMφᵢ：モードごとに独立した SDOF", "es": "÷ φᵢᵀMφᵢ: un SDOF independiente por cada modo", "fr": "÷ φᵢᵀMφᵢ : un SDOF indépendant pour chaque mode", "de": "÷ φᵢᵀMφᵢ: ein unabhängiger SDOF je Mode", "vi": "÷ φᵢᵀMφᵢ: một SDOF độc lập cho mỗi Mode", "hi": "÷ φᵢᵀMφᵢ: हर Mode के लिए स्वतंत्र SDOF", "ar": "÷ φᵢᵀMφᵢ: SDOF مستقل لكل Mode"}, "Participation factor and effective mass": {"zt": "參與係數與 Effective mass", "bn": "অংশগ্রহণ গুণক ও Effective mass", "id": "Faktor partisipasi dan Effective mass", "ms": "Faktor penyertaan dan Effective mass", "zh": "参与系数与 Effective mass", "ja": "参加係数と Effective mass", "es": "Factor de participación y Effective mass", "fr": "Facteur de participation et Effective mass", "de": "Anregungsfaktor und Effective mass", "vi": "Hệ số tham gia và Effective mass", "hi": "सहभागिता गुणांक और Effective mass", "ar": "معامل المشاركة وEffective mass"}, "Drag left and right to shake the floor": {"zt": "左右拖曳來搖晃地板", "bn": "মেঝে কাঁপাতে বাঁয়ে-ডানে টানুন", "id": "Seret ke kiri dan kanan untuk mengguncang lantai", "ms": "Seret ke kiri dan kanan untuk menggegarkan lantai", "zh": "左右拖动，让楼面晃动", "ja": "左右にドラッグして床を揺らしてください", "es": "Arrastre a izquierda y derecha para sacudir el piso", "fr": "Faites glisser à gauche et à droite pour secouer le plancher", "de": "Nach links und rechts ziehen, um den Boden zu schütteln", "vi": "Kéo sang trái, phải để rung sàn", "hi": "फर्श हिलाने के लिए बाएँ-दाएँ खींचें", "ar": "اسحب يمينًا ويسارًا لهزّ الأرضية"}, "Pull the mass and let it go": {"zt": "拉開質量後放手", "bn": "ভরটিকে টেনে ছেড়ে দিন", "id": "Tarik massa lalu lepaskan", "ms": "Tarik jisim dan lepaskannya", "zh": "拉开质量后松手", "ja": "質量を引っ張って放してください", "es": "Tire de la masa y suéltela", "fr": "Tirez la masse puis relâchez-la", "de": "Masse auslenken und loslassen", "vi": "Kéo khối lượng rồi thả ra", "hi": "द्रव्यमान को खींचकर छोड़ें", "ar": "اسحب الكتلة ثم اتركها"}, "Play automatically": {"zt": "自動播放", "bn": "স্বয়ংক্রিয়ভাবে চালান", "id": "Putar otomatis", "ms": "Main secara automatik", "zh": "自动播放", "ja": "自動再生", "es": "Reproducir automáticamente", "fr": "Lecture automatique", "de": "Automatisch abspielen", "vi": "Tự động chạy", "hi": "अपने-आप चलाएँ", "ar": "تشغيل تلقائي"}, "mass m · spring k · damping c": {"zh": "质量 m · 弹簧 k · 阻尼 c", "zt": "質量 m · 彈簧 k · 阻尼 c", "ja": "質量 m · ばね k · 減衰 c", "es": "masa m · resorte k · amortiguamiento c", "fr": "masse m · ressort k · amortissement c", "de": "Masse m · Feder k · Dämpfung c", "vi": "khối lượng m · lò xo k · cản c", "hi": "द्रव्यमान m · स्प्रिंग k · डैम्पिंग c", "bn": "ভর m · স্প্রিং k · ড্যাম্পিং c", "id": "massa m · pegas k · redaman c", "ms": "jisim m · spring k · redaman c", "ar": "الكتلة m · النابض k · التخميد c"}, "Drag to rotate": {"zh": "拖动旋转", "zt": "拖曳旋轉", "ja": "ドラッグで回転", "es": "Arrastre para girar", "fr": "Faites glisser pour tourner", "de": "Zum Drehen ziehen", "vi": "Kéo để xoay", "hi": "घुमाने के लिए खींचें", "bn": "ঘোরাতে টানুন", "id": "Seret untuk memutar", "ms": "Seret untuk memutar", "ar": "اسحب للتدوير"}, "time →": {"zh": "时间 →", "zt": "時間 →", "ja": "時間 →", "es": "tiempo →", "fr": "temps →", "de": "Zeit →", "vi": "thời gian →", "hi": "समय →", "bn": "সময় →", "id": "waktu →", "ms": "masa →", "ar": "الزمن →"}};
  const KO = { 'relative displacement': '상대변위', 'pull and release': '당겼다 놓기', 'Cabinet 550 kg': '캐비닛 550 kg', 'rigid': '강체', 'Design FRS · SSE · Damping 3 %': '설계 FRS · SSE · Damping 3 %',
    'Base shear, X direction (N)': 'X 방향 밑단 전단력 (N)', 'X total': 'X 합계', '3 directions': '세 방향', 'each mode = independent SDOF': '모드마다 독립된 SDOF', 'no damping': '감쇠 없음', 'inertia force': '관성력', 'floor': '바닥',
    'mass m · spring k · damping c': '질량 m · 스프링 k · 감쇠 c', 'Drag to rotate': '드래그해서 돌려 보기', 'time →': '시간 →', 'Drag left and right to shake the floor': '바닥을 좌우로 끌어서 흔들어 보세요', 'Pull the mass and let it go': '질량을 끌어 당겼다 놓아 보세요', 'Play automatically': '자동으로 보기' };
  const TL = (en, lg) => lg === 'ko' ? (KO[en] || en) : lg === 'en' ? en : (TX[en] && TX[en][lg]) || en;

  /* ---------- 예제 계산 (한 번만) ---------- */
  const MS = [250, 120, 100, 80], KS = [2.5e7, 1.2e6, 8e5, 5e5], ZS = .03, ZPA = .5, FZPA = 33;
  const FRSP = [[.5, .2], [2, .6], [4, 1.5], [15, 1.5], [33, .5], [100, .5]];
  const frs = f => { for (let i = 0; i < FRSP.length - 1; i++) { const [a, A] = FRSP[i], [b, B] = FRSP[i + 1]; if (f <= b) { const u = Math.log(f / a) / Math.log(b / a); return Math.exp(Math.log(A) + u * Math.log(B / A)) } } return .5 };
  let C = null;
  function calc() {
    if (C) return C;
    const n = 4, K = [...Array(n)].map(() => Array(n).fill(0));
    for (let i = 0; i < n; i++) { K[i][i] += KS[i]; if (i < n - 1) { K[i][i] += KS[i + 1]; K[i][i + 1] -= KS[i + 1]; K[i + 1][i] -= KS[i + 1] } }
    /* M^-1/2 K M^-1/2 대칭 고유치 문제 → Jacobi 회전 */
    const A = K.map((r, i) => r.map((v, j) => v / Math.sqrt(MS[i] * MS[j]))), V = [...Array(n)].map((_, i) => [...Array(n)].map((_, j) => +(i === j)));
    for (let sw = 0; sw < 60; sw++) {
      let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j]; if (off < 1e-18) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-30) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq }
        for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk }
        for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq }
      }
    }
    const md = [...Array(n)].map((_, j) => ({ w2: A[j][j], v: V.map(r => r[j]) })).sort((a, b) => a.w2 - b.w2);
    const Mt = MS.reduce((a, b) => a + b);
    const modes = md.map(o => {
      const ph = o.v.map((v, i) => v / Math.sqrt(MS[i]));   // 질량 정규화 Mode Shape
      const L = ph.reduce((s, p, i) => s + p * MS[i], 0), mm = ph.reduce((s, p, i) => s + p * p * MS[i], 0), gam = L / mm, me = gam * gam * mm;
      const pk = ph.reduce((a, p) => Math.abs(p) > Math.abs(a) ? p : a, 0), f = Math.sqrt(o.w2) / (2 * Math.PI);
      const rigid = f > FZPA, sa = rigid ? ZPA : frs(f);
      return { f, w: Math.sqrt(o.w2), gam, me, ratio: me / Mt, shape: ph.map(p => p / pk), sa, F: me * sa * G, rigid };
    });
    const per = modes.filter(m => !m.rigid);
    let cqc = 0; for (const a of per) for (const b of per) { const be = b.w / a.w, z = ZS; cqc += 8 * z * z * (1 + be) * Math.pow(be, 1.5) / ((1 - be * be) ** 2 + 4 * z * z * be * (1 + be) ** 2) * a.F * b.F }
    cqc = Math.sqrt(cqc);
    const srss = Math.sqrt(per.reduce((s, m) => s + m.F * m.F, 0)), mm = (Mt - per.reduce((s, m) => s + m.me, 0)) * ZPA * G, X = Math.hypot(cqc, mm);
    const Y = 3443, Z = 1888;   // 페이지 예제 표의 Y·Z 방향 값
    C = { modes, cqc, srss, mm, X, Y, Z, dir: Math.sqrt(X * X + Y * Y + Z * Z), Mt };
    window.__saAnim = C;   // 화면 확인용(검증 스크립트)
    return C;
  }

  /* ---------- 시간 도우미 ---------- */
  const lerp = (a, b, u) => a + (b - a) * u, ss = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u) }, win = (t, a, b, f = .6) => ss((t - a) / f) * (1 - ss((t - b) / f));
  const TAU = 2 * Math.PI, FV = .75, A0 = .62;   // 1~3단계 표시용 진동수(Hz)·당기는 양
  const free = (z, tau) => { if (tau < 0) return 1; const w = TAU * FV, q = Math.sqrt(1 - z * z); return Math.exp(-z * w * tau) * (Math.cos(w * q * tau) + z / q * Math.sin(w * q * tau)) };
  /* 1단계: 바닥 흔들림 → 상대변위 (표시용 SDOF, 수치 적분 한 번) */
  const S1 = (() => {
    const dt = 1 / 240, N = Math.round(7 / dt), xb = new Float32Array(N + 1), ab = new Float32Array(N + 1), u = new Float32Array(N + 1);
    const env = t => ss((t - .4) / 1.1) * (1 - ss((t - 5.2) / 1.2)), fb = .62;
    for (let i = 0; i <= N; i++) { const t = i * dt; xb[i] = env(t) * Math.sin(TAU * fb * t) }
    for (let i = 1; i < N; i++) ab[i] = (xb[i + 1] - 2 * xb[i] + xb[i - 1]) / (dt * dt);
    const w = TAU * .9, z = .07; let uu = 0, vv = 0;
    for (let i = 1; i <= N; i++) { for (let s = 0; s < 4; s++) { const a = -ab[i - 1] - 2 * z * w * vv - w * w * uu; vv += a * dt / 4; uu += vv * dt / 4 } u[i] = uu }
    let mx = 0, ma = 0; for (let i = 0; i <= N; i++) { mx = Math.max(mx, Math.abs(xb[i] + u[i])); ma = Math.max(ma, Math.abs(ab[i])) }
    const k = .62 / mx;
    const at = (A, t) => { const f = Math.min(N, Math.max(0, t / dt)), i = Math.floor(f), j = Math.min(N, i + 1); return lerp(A[i], A[j], f - i) };
    return { xb: t => at(xb, t) * k, u: t => at(u, t) * k, ab: t => at(ab, t) / ma };
  })();
  /* 진동자 3개 (1~3단계): 바닥 기준 위치 x, 상대변위 */
  const OX = [[0, 0], [0, 0], [3.3, 3.3]], XT0 = 15.2, XT1 = 16.3;
  function oscX(i, t) { if (i === 0) return lerp(0, -3.3, ss((t - XT0) / (XT1 - XT0))); return i === 1 ? 0 : 3.3 }
  const ZE = [0, .03, .2];
  /* 직접 해보기: 1단계 바닥 흔들기(사용자 드래그 → 실시간 계산), 2단계 질량 당겼다 놓기(놓은 거리 = 진폭) */
  const LV = { U: 0, Uv: 0, Ua: 0, Ut: 0, x: 0, v: 0, a1: true, a2: true, w1: 0, w2: 0, on1: false, go1: false, pull: false, px: 0, AU: A0, skip: false, mode: '', lt: 0, ppu: 100, t: 0 };
  function oscU(i, t) {
    if (i === 0) {
      if (t < 7) return (LV.on1 || LV.a1) ? LV.x : S1.u(t);
      if (t < 8) return ((LV.on1 || LV.a1) ? LV.x : S1.u(7)) * (1 - ss((t - 7) / .8));
      if (t < 15) return t < 9 ? (LV.w2 ? LV.px : A0 * ss((t - 8) / .8)) : LV.AU * free(0, t - 9);
      if (t < 17) return LV.AU * free(0, 6) * (1 - ss((t - 15) / .9));
    }
    if (t < 17) return 0;
    return t < 18 ? A0 * ss((t - 17) / .8) : A0 * free(ZE[i], t - 18);
  }
  const baseX = t => (LV.on1 || LV.a1) ? (t < 8 ? LV.U * (1 - ss((t - 7) / .8)) : 0) : t < 7 ? S1.xb(t) : 0;

  /* ---------- 3D 장면 ---------- */
  let R = null, SC = null; const NTR = 520;
  const UA = { yaw: 0, pit: 0, ty: 0, tp: 0, x: null, y: 0, y0: 0, p0: 0, id: null, moved: 0, redraw: null };
  const COL = { ink: 0x2e3a31, gr: 0x5c9e70, gray: 0x8f99a2, rd: 0xc8553d, bl: 0x3f6fb5, or: 0xe07b39 };
  const MCOL = [COL.gr, COL.bl, COL.or, COL.rd];
  /* 4자유도 막대 모델: 바닥 위 높이, 공 반지름 */
  const NY = [.14, 1.2, 2.2, 3.12, 3.98], NR = MS.map(m => .1 + .15 * Math.sqrt(m / 250));
  const SX = [-4.5, -1.5, 1.5, 4.5];                  // 모드 막대 4개 위치
  const LQ = [2.05, 1.8, 1.58, 1.38];                 // 모드 좌표 SDOF 높이
  const FV4 = [.62, .95, 1.3, 1.75];                  // 모드 흔들림 표시용 진동수(Hz)
  /* FRS 그래프판 */
  const FMIN = .5, FMAX = 60, BXL = -5.6, BXR = 5.6, BZ = -2.5, BY0 = .62, GY = 2.4;
  const XF = f => BXL + (BXR - BXL) * Math.log(f / FMIN) / Math.log(FMAX / FMIN), YF = a => BY0 + a * GY;
  function scene3() {
    if (SC) return SC;
    const T3 = window.THREE;
    R = new T3.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    R.setPixelRatio(1); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFSoftShadowMap;
    const cv = R.domElement; cv.style.touchAction = 'pan-y'; cv.style.cursor = 'grab';
    cv.addEventListener('pointerdown', e => { if (e.button) return;
      const act = LV.w2 ? 'mass' : (LV.w1 || (LV.on1 && LV.t < 6.6)) ? 'floor' : '';
      if (act) { LV.mode = act; LV.cx = e.clientX; LV.U0 = LV.Ut; LV.p0 = LV.px; LV.pull = act === 'mass'; LV.id = e.pointerId; UA.moved = 99; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; e.preventDefault(); return }
      UA.x = e.clientX; UA.y = e.clientY; UA.y0 = UA.ty; UA.p0 = UA.tp; UA.id = e.pointerId; UA.moved = 0; UA.mouse = e.pointerType === 'mouse'; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing' });
    cv.addEventListener('pointermove', e => {
      if (LV.mode && e.pointerId === LV.id) { const r = cv.getBoundingClientRect(), d = (e.clientX - LV.cx) * (W / (r.width || W)) / LV.ppu;
        if (LV.mode === 'floor') { LV.Ut = Math.max(-1.3, Math.min(1.3, LV.U0 + d)); if (Math.abs(d) > .04) LV.go1 = true }
        else LV.px = Math.max(-1.1, Math.min(1.1, LV.p0 + d));
        return }
      if (UA.x === null || e.pointerId !== UA.id) return; const w = cv.getBoundingClientRect().width || 600, dx = e.clientX - UA.x, dy = e.clientY - UA.y;
      UA.moved = Math.max(UA.moved, Math.hypot(dx, dy)); UA.ty = Math.max(-1.1, Math.min(1.1, UA.y0 - dx / w * 2.6)); if (UA.mouse) UA.tp = Math.max(-.32, Math.min(.5, UA.p0 + dy / w * 1.8)); UA.redraw && UA.redraw() });
    const up = e => { if (LV.mode && e.pointerId === LV.id) { if (LV.mode === 'mass') { if (Math.abs(LV.px) > .15) LV.rel = true; else LV.px = 0 } LV.mode = ''; LV.id = null; cv.style.cursor = 'grab'; return }
      if (e.pointerId !== UA.id) return; UA.x = null; UA.id = null; cv.style.cursor = 'grab' };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('click', e => { if (UA.moved > 6) e.stopPropagation() });
    const sc = new T3.Scene(); sc.background = new T3.Color(0xe6ebe3);
    const cam = new T3.PerspectiveCamera(34, W / H, .1, 200);
    sc.add(new T3.HemisphereLight(0xffffff, 0xb3baad, .74));
    const sun = new T3.DirectionalLight(0xfffbf2, .6); sun.position.set(-7, 16, 11); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 50 }); sun.shadow.bias = -.0006; sc.add(sun);
    const mat = (c, o = {}) => new T3.MeshStandardMaterial(Object.assign({ color: c, roughness: .6, metalness: .04, transparent: true }, o));
    const box = (w, h, d, x, y, z, m, par) => { const b = new T3.Mesh(new T3.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; (par || sc).add(b); return b };
    /* 바닥 */
    const gnd = new T3.Mesh(new T3.PlaneGeometry(80, 80), new T3.MeshStandardMaterial({ color: 0xc3cbbd, roughness: .9 })); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; sc.add(gnd);
    const gl = new T3.MeshBasicMaterial({ color: 0xb2bcab }); for (let i = -20; i <= 20; i++) { box(80, .003, .025, 0, .002, i * 2, gl); box(.025, .003, 80, i * 2, .002, 0, gl) }
    /* 스프링·댐퍼 조각 (InstancedMesh 하나): 한 쌍 = NSEG 조각 */
    const NSEG = 19, NPAIR = 3 + 16, sim = new T3.InstancedMesh(new T3.BoxGeometry(1, 1, 1), new T3.MeshStandardMaterial({ color: 0x3e4a41, roughness: .55 }), NPAIR * NSEG);
    sim.castShadow = true; sim.frustumCulled = false; sc.add(sim);
    const sball = (r, c) => { const m = new T3.Mesh(new T3.SphereGeometry(1, 28, 20), mat(c, { roughness: .42 })); m.scale.setScalar(r); m.castShadow = true; sc.add(m); return m };
    const pad = () => box(.66, .1, .46, 0, .05, 0, mat(0x5a625c));
    /* 1~3단계 진동자 3개 */
    const OC = [COL.gray, COL.gr, COL.rd];
    const osc = [0, 1, 2].map(i => ({ ball: sball(.27, i ? OC[i] : COL.gr), pad: pad() }));
    /* 변위 기록(바닥에 평평한 띠): 질량 높이에서 시간에 따라 뒤(-z)로 흘러감 */
    const trMat = c => new T3.MeshBasicMaterial({ color: c, transparent: true, side: T3.DoubleSide, depthWrite: false });
    const traces = [0, 1, 2].map(i => { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array(NTR * 18), 3)); const m = new T3.Mesh(g, trMat(OC[i])); m.renderOrder = 3; m.frustumCulled = false; sc.add(m);
      const bl = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3()]), new T3.LineDashedMaterial({ color: 0x7d8a80, dashSize: .12, gapSize: .1, transparent: true })); sc.add(bl);
      const pp = new T3.Mesh(new T3.PlaneGeometry(2.3, 1), new T3.MeshBasicMaterial({ color: 0xfbfcf8, transparent: true, depthWrite: false, side: T3.DoubleSide })); pp.rotation.x = -Math.PI / 2; pp.renderOrder = 1; sc.add(pp);
      return { m, bl, pp } });
    /* 주기 T 표시 */
    const tln = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3(), new T3.Vector3(), new T3.Vector3()]), new T3.LineBasicMaterial({ color: COL.ink, transparent: true })); sc.add(tln);
    /* 상대변위 기준선(바닥에서 수직 점선) */
    const xref = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3()]), new T3.LineDashedMaterial({ color: 0x6d7a70, dashSize: .1, gapSize: .08, transparent: true })); sc.add(xref);
    /* 화살표: 바닥 가속도(빨강), 관성력(주황) */
    const arB = new T3.ArrowHelper(new T3.Vector3(1, 0, 0), new T3.Vector3(), 1, COL.rd, .22, .16), arF = new T3.ArrowHelper(new T3.Vector3(1, 0, 0), new T3.Vector3(), 1, COL.or, .22, .16);
    [arB, arF].forEach(a => { a.line.material.linewidth = 3; sc.add(a) });
    /* 4자유도 막대 모델 4개 */
    const sticks = [0, 1, 2, 3].map(i => { const gh = new T3.Line(new T3.BufferGeometry().setFromPoints([0, 1, 2, 3, 4].map(() => new T3.Vector3())), new T3.LineDashedMaterial({ color: MCOL[i], dashSize: .1, gapSize: .07, transparent: true })); sc.add(gh);
      const ax = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3()]), new T3.LineDashedMaterial({ color: 0x7d8a80, dashSize: .08, gapSize: .08, transparent: true })); sc.add(ax);
      return { pad: pad(), balls: MS.map((m, j) => sball(NR[j], COL.gr)), gh, ax } });
    /* 캐비닛 윤곽 */
    const cab = new T3.Group(); sc.add(cab);
    const cbm = new T3.MeshStandardMaterial({ color: 0xdfe5da, transparent: true, opacity: .14, depthWrite: false, side: T3.DoubleSide });
    const cbg = new T3.BoxGeometry(1.5, 4.25, 1.0); const cb = new T3.Mesh(cbg, cbm); cb.position.y = .14 + 4.25 / 2; cab.add(cb);
    const ce = new T3.LineSegments(new T3.EdgesGeometry(cbg), new T3.LineBasicMaterial({ color: 0x6d7a70, transparent: true })); ce.position.copy(cb.position); cab.add(ce);
    /* FRS 그래프판 */
    const board = new T3.Group(); sc.add(board);
    const bw = BXR - BXL + 1.5, bh = GY * 1.75 + 1.25, bcx = (BXL + BXR) / 2 - .2, bcy = BY0 + bh / 2 - .58;
    const bmat = new T3.MeshBasicMaterial({ transparent: true, depthWrite: false });
    const bpl = new T3.Mesh(new T3.PlaneGeometry(bw, bh), bmat); bpl.position.set(bcx, bcy, BZ); bpl.renderOrder = 0; board.add(bpl);
    const zmat = new T3.MeshBasicMaterial({ color: COL.rd, transparent: true, opacity: .1, depthWrite: false });
    const zone = new T3.Mesh(new T3.PlaneGeometry(XF(FMAX) - XF(FZPA), GY * 1.75), zmat); zone.position.set((XF(FMAX) + XF(FZPA)) / 2, BY0 + GY * 1.75 / 2, BZ + .01); zone.renderOrder = 1; board.add(zone);
    const crv = new T3.Mesh(new T3.BufferGeometry(), new T3.MeshBasicMaterial({ color: COL.bl, transparent: true, depthWrite: false })); crv.position.z = BZ + .02; crv.renderOrder = 3; board.add(crv);
    const dots = [0, 1, 2, 3].map(i => { const d = new T3.Mesh(new T3.SphereGeometry(.09, 16, 12), new T3.MeshBasicMaterial({ color: MCOL[i], transparent: true })); d.renderOrder = 6; sc.add(d); return d });
    const vls = [0, 1, 2, 3].map(i => { const l = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(), new T3.Vector3()]), new T3.LineDashedMaterial({ color: MCOL[i], dashSize: .14, gapSize: .09, transparent: true })); sc.add(l); return l });
    const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.anisotropy = 4; return t };
    SC = { T3, sc, cam, sim, NSEG, osc, traces, tln, xref, arB, arF, sticks, cab, cbm, ce, board, bmat, bw, bh, bcx, bcy, zone, zmat, crv, dots, vls, tex };
    return SC;
  }
  /* 스프링(지그재그)·댐퍼(피스톤) 한 쌍: 아래 (x0,y0) → 위 (x1,y1), 깊이 z, k = 크기 배율, 안 보이면 vis = 0 */
  const _q = {};
  function sdDraw(pair, x0, y0, x1, y1, z, k, vis) {
    const S = SC, T3 = S.T3, mesh = S.sim; if (!_q.m) Object.assign(_q, { m: new T3.Matrix4(), q: new T3.Quaternion(), up: new T3.Vector3(0, 1, 0), d: new T3.Vector3(), p: new T3.Vector3(), s: new T3.Vector3() });
    let n = pair * S.NSEG; const n0 = n, off = x1 - x0, Hh = y1 - y0, r = .024 * vis;
    if (vis < .02 || Hh < .04) { while (n < n0 + S.NSEG) { _q.m.makeScale(0, 0, 0); mesh.setMatrixAt(n++, _q.m) } return }
    let bx = 0; const Pt = (s, dx) => [x0 + bx + off * s + dx, y0 + Hh * s, z];
    const seg = (a, b, rr) => { const V = _q; V.d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = V.d.length() || 1e-4; V.d.multiplyScalar(1 / l);
      V.q.setFromUnitVectors(V.up, V.d); V.p.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); V.s.set(rr || r, l + (rr || r) * .6, rr || r); V.m.compose(V.p, V.q, V.s); mesh.setMatrixAt(n++, V.m) };
    const xs = -.034 * k, xd = .036 * k, a = .022 * k, w = .02 * k;
    bx = xs; let pv = Pt(0, 0), q = Pt(.14, 0); seg(pv, q); pv = q;
    for (let i = 1; i <= 7; i++) { const s = .14 + .66 * i / 8; q = Pt(s, (i % 2 ? 1 : -1) * a); seg(pv, q); pv = q }
    q = Pt(.8, 0); seg(pv, q); seg(q, Pt(1, 0));
    bx = xd; seg(Pt(0, 0), Pt(.3, 0)); seg(Pt(.3, -w), Pt(.3, w)); seg(Pt(.3, -w), Pt(.66, -w)); seg(Pt(.3, w), Pt(.66, w));
    seg(Pt(.52, -w * .7), Pt(.52, w * .7), r * 1.3); seg(Pt(.52, 0), Pt(1, 0));
    bx = 0; seg(Pt(1, xs - .01 * k), Pt(1, xd + .01 * k), r * 1.2); seg(Pt(0, xs - .01 * k), Pt(0, xd + .01 * k), r * 1.2);
    while (n < n0 + S.NSEG) { _q.m.makeScale(0, 0, 0); mesh.setMatrixAt(n++, _q.m) }
  }
  function ribbon(mesh, pts, w) {   // 평평한 띠 (x-y 평면)
    const pos = []; const seg = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2;
      pos.push(a[0] + nx, a[1] + ny, 0, a[0] - nx, a[1] - ny, 0, b[0] + nx, b[1] + ny, 0, b[0] + nx, b[1] + ny, 0, a[0] - nx, a[1] - ny, 0, b[0] - nx, b[1] - ny, 0) };
    for (let i = 0; i < pts.length - 1; i++) seg(pts[i], pts[i + 1]);
    mesh.geometry.dispose(); const g = new SC.T3.BufferGeometry(); g.setAttribute('position', new SC.T3.Float32BufferAttribute(pos, 3)); mesh.geometry = g;
  }
  function drawBoard(lang) {
    const S = SC, PX = 190, cw = Math.round(S.bw * PX), ch = Math.round(S.bh * PX);
    const wx = x => (x - (S.bcx - S.bw / 2)) * PX, wy = y => (S.bcy + S.bh / 2 - y) * PX;
    const t = S.tex(cw, ch, g => {
      g.fillStyle = 'rgba(251,252,248,.95)'; g.beginPath(); g.roundRect ? g.roundRect(0, 0, cw, ch, 36) : g.rect(0, 0, cw, ch); g.fill(); g.strokeStyle = '#d4ddd0'; g.lineWidth = 4; g.stroke();
      g.font = '500 30px Inter, "Noto Sans KR", sans-serif'; g.fillStyle = '#707e73'; g.textBaseline = 'middle'; g.textAlign = 'right';
      for (const v of [0, .5, 1, 1.5]) { const y = wy(YF(v)); g.strokeStyle = v ? '#e2e8de' : '#9aa59b'; g.lineWidth = v ? 3 : 4; g.beginPath(); g.moveTo(wx(BXL), y); g.lineTo(wx(BXR), y); g.stroke(); g.fillText(v + ' g', wx(BXL) - 14, y) }
      g.textAlign = 'center'; g.textBaseline = 'top';
      for (const f of [.5, 1, 2, 5, 10, 20, 50]) { const x = wx(XF(f)); g.strokeStyle = '#e2e8de'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, wy(BY0)); g.lineTo(x, wy(YF(1.72))); g.stroke(); g.fillText(f, x, wy(BY0) + 10) }
      g.textAlign = 'right'; g.fillText('Hz', wx(BXR) + 6, wy(BY0) + 46);
      g.fillStyle = '#2e3a31'; g.font = '600 38px Inter, "Noto Sans KR", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText(TL('Design FRS · SSE · Damping 3 %', lang), wx(BXL), wy(YF(1.75)) - 30);
      g.font = '600 30px Inter, sans-serif'; g.fillStyle = '#c8553d'; g.textAlign = 'center'; g.fillText('ZPA 0.5 g', wx((XF(FZPA) + XF(FMAX)) / 2), wy(YF(1.62)));
    });
    if (S.bmat.map) S.bmat.map.dispose(); S.bmat.map = t; S.bmat.needsUpdate = true;
    const pts = []; for (let i = 0; i <= 160; i++) { const f = FMIN * Math.pow(FMAX / FMIN, i / 160); pts.push([XF(f), YF(frs(f))]) } ribbon(S.crv, pts, .05);
  }

  /* ---------- 카메라 (재생 초, 위치, 바라보는 곳) ---------- */
  const CK = [[0, [3.0, 3.1, 7.6], [0, 1.45, 0]], [6.6, [3.5, 3.3, 7.9], [0, 1.45, 0]], [8.6, [4.2, 6.6, 5.6], [0, 1.7, -2.2]], [14.6, [4.6, 6.9, 5.4], [0, 1.7, -2.5]],
    [16.6, [5.6, 9.0, 8.4], [0, 1.3, -2.6]], [23.8, [5.9, 9.2, 8.6], [0, 1.3, -2.6]], [25.6, [3.6, 4.0, 9.6], [0, 2.25, 0]], [30.3, [4.0, 4.2, 9.8], [0, 2.25, 0]],
    [32.2, [1.0, 3.9, 13.4], [0, 2.35, 0]], [47.4, [1.0, 3.9, 13.4], [0, 2.35, 0]], [49.6, [.9, 3.3, 13.2], [.5, 2.55, -1.1]], [56.6, [.9, 3.3, 13.2], [.5, 2.55, -1.1]],
    [58.4, [4.6, 3.5, 16.2], [4.3, 2.4, -1.1]], [66, [4.6, 3.5, 16.2], [4.3, 2.4, -1.1]]];
  function camAt(t) {
    for (let i = 0; i < CK.length - 1; i++) { const a = CK[i], b = CK[i + 1]; if (t <= b[0]) { const u = ss((t - a[0]) / (b[0] - a[0])); return [0, 1, 2].map(k => [lerp(a[1][k], b[1][k], u), lerp(a[2][k], b[2][k], u)]) } }
    const l = CK[CK.length - 1]; return [0, 1, 2].map(k => [l[1][k], l[2][k]]);
  }
  /* 장면별 식 (HTML) */
  const EQ = [[0, 7, '<i>m</i> ẍ<sub>rel</sub> + <i>c</i> ẋ<sub>rel</sub> + <i>k</i> x<sub>rel</sub> = − <i>m</i> ẍ<sub>base</sub>', 'x<sub>rel</sub> = {rd}'],
    [7, 15, 'ω<sub>n</sub> = √(<i>k</i> / <i>m</i>) ,&nbsp; f<sub>n</sub> = ω<sub>n</sub> / 2π', 'T = 1 / f<sub>n</sub>'],
    [15, 24, 'ẍ<sub>rel</sub> + 2ζω<sub>n</sub> ẋ<sub>rel</sub> + ω<sub>n</sub>² x<sub>rel</sub> = − ẍ<sub>base</sub>', 'c = 2ζω<sub>n</sub>m ,&nbsp; k = ω<sub>n</sub>²m ,&nbsp; ζ = c / (2√(km))'],
    [24, 30.5, '<span class="mb">M</span> ẍ + <span class="mb">C</span> ẋ + <span class="mb">K</span> x = − <span class="mb">M</span> r ẍ<sub>base</sub>', '<span class="mb">M</span> = diag(250, 120, 100, 80) kg'],
    [30.5, 42.5, '(<span class="mb">K</span> − ω² <span class="mb">M</span>) φ = 0', 'det(<span class="mb">K</span> − ω² <span class="mb">M</span>) = 0 → ω<sub>1</sub> … ω<sub>4</sub>'],
    [42.5, 48, 'q̈<sub>i</sub> + 2ζω<sub>i</sub> q̇<sub>i</sub> + ω<sub>i</sub>² q<sub>i</sub> = − Γ<sub>i</sub> ẍ<sub>base</sub>', 'x = Σ φ<sub>i</sub> q<sub>i</sub> ,&nbsp; ζ = 3 %'],
    [48, 57, 'F<sub>i</sub> = M<sub>eff,i</sub> · S<sub>a</sub>(f<sub>i</sub>)', 'M<sub>eff,i</sub> = Γ<sub>i</sub>² φ<sub>i</sub><sup>T</sup><span class="mb">M</span>φ<sub>i</sub>'],
    [57, 66.1, 'R<sub>X</sub> = √( R<sub>CQC</sub>² + R<sub>mm</sub>² )', 'R = √( R<sub>X</sub>² + R<sub>Y</sub>² + R<sub>Z</sub>² )']];
  const fmt = (v, lg) => { const s = Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); return lg === 'fr' ? s.replace(/,/g, ' ') : ['de', 'id', 'vi', 'es'].includes(lg) ? s.replace(/,/g, '.') : s };
  const dec = (v, n, lg) => { const s = v.toFixed(n); return ['de', 'fr', 'id', 'vi', 'es'].includes(lg) ? s.replace('.', ',') : s };

  /* ---------- 칠판(식 유도): 화면 시각(새) ↔ 장면 시각(원래 66초) ----------
     유도 구간(HOLD)마다 3D 장면은 느리게(rate) 흘러가고, 칠판에 식이 한 줄씩 쌓입니다 */
  const HOLD = [[2.0, 13, .3], [11.0, 12.5, .3], [20.0, 13.5, .3], [31.9, 13, 0], [44.2, 12.5, .3]];
  const HS = []; { let n = 0, o = 0; for (const [ho, d, r] of HOLD) { n += ho - o; HS.push(n); n += d; o = ho + r * d } }
  const OT = tn => { let n = 0, o = 0; for (const [ho, d, r] of HOLD) { if (tn < n + ho - o) return o + tn - n; n += ho - o; o = ho; if (tn < n + d) return o + r * (tn - n); n += d; o += r * d } return o + tn - n };
  const NT = to => { let n = 0, o = 0; for (const [ho, d, r] of HOLD) { if (to <= ho) return n + to - o; n += ho - o; o = ho; if (to <= ho + r * d && r > 0) return n + (to - ho) / r; n += d; o += r * d } return n + to - o };
  const TT = 66 + HOLD.reduce((s, h) => s + h[1] * (1 - h[2]), 0);
  /* 칠판 줄: [유도 번호(또는 null = 원래 시각), 나오는 시각, 메모(영어, 한국어), 토큰들, 옵션]
     토큰 "id:글자" — 같은 id 는 앞줄에서 날아와 이동(이항·치환), 없던 id 는 새로 나타나고, 다음 줄에 없는 id 는 앞줄에서 지워집니다(빨간 줄)
     글자 표기: _abc → 아래첨자, !sin → 바로 쓴 글자, *M* → 굵은 행렬, ~ → 띄어쓰기, br: → 줄바꿈 */
  const SDOF = 'm:m xr:ẍ_rel p1:+ c:c xd:ẋ_rel p2:+ k:k x:x_rel eq:= mn:− m2:m xb:ẍ_base';
  const MDOF = 'M:*M* xx:ẍ p1:+ C:*C* xd:ẋ p2:+ K:*K* x:x eq:= mn:− M2:*M* r:r xb:ẍ_base';
  const BL = [
    [0, .6, ['Forces on the mass (Newton\'s 2nd law)', '질량에 걸리는 힘 (Newton 제2법칙)'], 'm:m xa:ẍ_abs eq:= s1:− c:c xd:ẋ_rel s2:− k:k x:x_rel'],
    [0, 3.0, ['Move the terms to the left', '이항'], 'm:m xa:ẍ_abs p1:+ c:c xd:ẋ_rel p2:+ k:k x:x_rel eq:= z:0'],
    [0, 5.4, ['Substitute ẍ_abs = ẍ_rel + ẍ_base', '치환: ẍ_abs = ẍ_rel + ẍ_base'], 'm:m lp:( xr:ẍ_rel pb:+ xb:ẍ_base rp:) p1:+ c:c xd:ẋ_rel p2:+ k:k x:x_rel eq:= z:0'],
    [0, 7.8, ['Expand', '전개'], 'm:m xr:ẍ_rel p1:+ c:c xd:ẋ_rel p2:+ k:k x:x_rel pb:+ m2:m xb:ẍ_base eq:= z:0'],
    [0, 10.2, ['Move to the right: floor acceleration becomes a force', '이항: 바닥 가속도가 힘(관성력)이 됩니다'], SDOF, { box: 1 }],
    [1, .6, ['Free vibration: c = 0, ẍ_base = 0', '자유진동: c = 0, ẍ_base = 0'], 'm:m xr:ẍ_rel p2:+ k:k x:x_rel eq:= z:0'],
    [1, 3.0, ['Divide both sides by m', '양변 ÷ m'], 'xr:ẍ_rel p2:+ lp:( k:k sl:/ m:m rp:) x:x_rel eq:= z:0'],
    [1, 5.4, ['Let k / m = ωₙ²', 'k / m = ωₙ² 로 둡니다'], 'xr:ẍ_rel p2:+ w2:ωₙ² x:x_rel eq:= z:0'],
    [1, 7.8, ['Solution: it keeps swinging', '해: 같은 크기로 계속 흔들립니다'], 'x:x_rel eq:= A:A cs:!cos wt:ωₙt', { keep: 1 }],
    [1, 10.2, ['Natural frequency and period', '고유진동수와 주기'], 'wn:ωₙ e1:= sq:√(k~/~m) cm:, fn:fₙ e2:= w3:ωₙ~/~2π cm2:, T:T e3:= iT:1~/~fₙ', { box: 1, keep: 1 }],
    [2, .6, ['Back to the equation of motion', '다시 운동방정식에서'], SDOF, { fresh: 1 }],
    [2, 3.2, ['Substitute c = 2ζωₙm, k = ωₙ²m', '치환: c = 2ζωₙm , k = ωₙ²m'], 'm:m xr:ẍ_rel p1:+ c2:2ζωₙ mc:m xd:ẋ_rel p2:+ k2:ωₙ² mk:m x:x_rel eq:= mn:− m2:m xb:ẍ_base'],
    [2, 5.8, ['Divide both sides by m: standard form', '양변 ÷ m : 표준형'], 'xr:ẍ_rel p1:+ c2:2ζωₙ xd:ẋ_rel p2:+ k2:ωₙ² x:x_rel eq:= mn:− xb:ẍ_base', { box: 1 }],
    [2, 8.6, ['Let x₁ = x_rel, x₂ = ẋ_rel: first-order system', 'x₁ = x_rel , x₂ = ẋ_rel 로 치환: 1차 연립식'], 'd1:ẋ₁ e1:= x2a:x₂ br: d2:ẋ₂ eq:= n1:− c2:2ζωₙ x2:x₂ n2:− k2:ωₙ² x1:x₁ mn:− xb:ẍ_base'],
    [null, 25.0, ['MDOF: m, c, k become matrices M, C, K', '다자유도: m, c, k → 행렬 M, C, K'], MDOF, { fresh: 1, box: 1 }],
    [3, .6, ['Free vibration: C = 0, ẍ_base = 0', '자유진동: C = 0, ẍ_base = 0'], 'M:*M* xx:ẍ p2:+ K:*K* x:x eq:= z:0'],
    [3, 3.0, ['Substitute x = φ sin ωt (ẍ = −ω² φ sin ωt)', 'x = φ sin ωt 대입 (ẍ = −ω² φ sin ωt)'], 'nw:− w2:ω² M:*M* ph1:φ sn1:!sin~ωt p2:+ K:*K* ph2:φ sn2:!sin~ωt eq:= z:0'],
    [3, 5.6, ['Factor out, divide by sin ωt: eigenvalue problem', '묶고 sin ωt 로 나누기: 고유치 문제'], 'lp:( K:*K* nw2:− w2:ω² M:*M* rp:) ph1:φ eq:= z:0', { box: 1 }],
    [3, 8.2, ['For φ ≠ 0', 'φ ≠ 0 이려면'], 'dt:!det lp:( K:*K* nw2:− w2:ω² M:*M* rp:) eq:= z:0 ar:→ ws:ω₁,~ω₂,~ω₃,~ω₄'],
    [4, .6, ['Back to the MDOF equation', '다시 다자유도 식에서'], MDOF, { fresh: 1 }],
    [4, 3.0, ['Substitute x = Σ φⱼ qⱼ (modal coordinates)', 'x = Σ φⱼ qⱼ 대입 (모드 좌표)'], 'M:*M* s1:Σφⱼq̈ⱼ p1:+ C:*C* s2:Σφⱼq̇ⱼ p2:+ K:*K* s3:Σφⱼqⱼ eq:= mn:− M2:*M* r:r xb:ẍ_base'],
    [4, 5.6, ['Multiply by φᵢᵀ (orthogonality: terms with j ≠ i = 0)', '앞에 φᵢᵀ 곱하기 (직교성: j ≠ i 항 = 0)'], 't1:φᵢᵀ M:*M* f1:φᵢ q1:q̈ᵢ p1:+ t2:φᵢᵀ C:*C* f2:φᵢ q2:q̇ᵢ p2:+ t3:φᵢᵀ K:*K* f3:φᵢ q3:qᵢ br: eq:= mn:− t4:φᵢᵀ M2:*M* r:r xb:ẍ_base'],
    [4, 8.2, ['Divide by φᵢᵀMφᵢ: an independent SDOF for each mode', '÷ φᵢᵀMφᵢ : 모드마다 독립된 SDOF'], 'q1:q̈ᵢ p1:+ cz:2ζωᵢ q2:q̇ᵢ p2:+ kw:ωᵢ² q3:qᵢ eq:= mn:− G:Γᵢ xb:ẍ_base', { box: 1 }],
    [4, 10.4, ['Participation factor and effective mass', '참여계수와 Effective Mass'], 'G:Γᵢ e1:= gn:φᵢᵀ*M*r~/~φᵢᵀ*M*φᵢ cm:, me:M_eff,i e2:= g2:Γᵢ²~φᵢᵀ*M*φᵢ'],
  ].map(([d, at, note, s, o = {}]) => ({ t: d === null ? NT(at) : HS[d] + at, note, toks: s.split(' ').map(w => { const i = w.indexOf(':'); return { id: w.slice(0, i), h: w.slice(i + 1) } }), ...o }));
  const BV = tn => { const e3 = HS[3] + HOLD[3][1], e4 = HS[4] + HOLD[4][1]; return ss((tn - 1.2) / .8) * (1 - ss((tn - e3 - .2) / .9)) + ss((tn - NT(42.4)) / .9) * (1 - ss((tn - e4 - .2) / .9)) };
  const tokHtml = h => h.replace(/~/g, '&nbsp;').replace(/\*([^*]+)\*/g, '<span class="mb">$1</span>').replace(/^!(.*)$/, '<span class="up">$1</span>').replace(/_([^<]+)$/, '<sub>$1</sub>');
  const noteHtml = s => s.replace(/_(abs|rel|base)/g, '<sub>$1</sub>');

  P.register('sa', function (P) {
    const lang = P.lang(), L = (en, ko) => { const v = ko && lang === 'ko' ? ko : TL(en, lang); return lang === 'ar' ? '<bdi dir="rtl">' + v + '</bdi>' : v }, c = calc(), S = scene3(), T3 = S.T3;
    drawBoard(lang);
    const M = c.modes;
    let gui0, k0 = 0, eqs, lbs = {}, bars;
    const barRow = (id, lab, v, col) => `<div class="sa-br" data-b="${id}"><span>${lab}</span><i><b style="background:${col}"></b></i><em>${fmt(v, lang)} N</em></div>`;
    const html = () => `
      <div class="fxv"></div>
      <div class="sa-bd" dir="ltr"><div class="sa-bw"><div class="sa-bi">${BL.map((l, k) => `<div class="sa-nt" data-k="${k}">${noteHtml(L(l.note[0], l.note[1]))}</div><div class="sa-bx" data-k="${k}"></div>` + l.toks.filter(o => o.id !== 'br').map(o => `<span class="sa-tk" data-k="${k}" data-id="${o.id}">${tokHtml(o.h)}</span>`).join('')).join('')}</div></div></div>
      <div class="sa-bm" dir="ltr"></div>
      ${EQ.map((e, i) => `<div class="sa-eq" dir="ltr" data-i="${i}"><div>${e[2]}</div><small>${e[3].replace('{rd}', L('relative displacement'))}</small></div>`).join('')}
      <div class="fxc sa-info" data-i="0"><b>SDOF</b><p>${L('mass m · spring k · damping c')}</p></div>
      <div class="fxc sa-info" data-i="1"><b>4-DOF · ${dec(c.Mt, 0, lang)} kg</b><p>m = 250 · 120 · 100 · 80 kg</p><p>k = 2.5E7 · 1.2E6 · 8.0E5 · 5.0E5 N/m</p></div>
      <div class="fxc sa-bars">
        <b>${L('Base shear, X direction (N)')}</b>
        ${M.filter(m => !m.rigid).map((m, i) => barRow('m' + i, 'Mode ' + (i + 1), m.F, ['#5c9e70', '#3f6fb5', '#e07b39'][i])).join('')}
        ${barRow('cqc', 'CQC', c.cqc, '#2e3a31')}${barRow('mm', 'Missing mass', c.mm, '#c8553d')}${barRow('x', L('X total'), c.X, '#2e7d4f')}
        <div class="sa-dir"><span>${L('3 directions')}</span> X ${fmt(c.X, lang)} · Y ${fmt(c.Y, lang)} · Z ${fmt(c.Z, lang)} N</div>
        <div class="sa-tot">SRSS → <b>${fmt(c.dir, lang)} N</b></div></div>
      <div class="sa-lb" data-l="m"><i>m</i></div><div class="sa-lb" data-l="k"><i>k</i></div><div class="sa-lb" data-l="c"><i>c</i></div>
      <div class="sa-lb red" data-l="ab">${L('floor')} <i>ẍ<sub>base</sub></i></div><div class="sa-lb or" data-l="fi">${L('inertia force')} <i>−m ẍ<sub>base</sub></i></div>
      <div class="sa-lb" data-l="xr"><i>x<sub>rel</sub></i></div>
      <div class="sa-lb chip" data-l="pull">${L('pull and release')}</div><div class="sa-lb chip" data-l="nd">${L('no damping')} (c = 0)</div>
      <div class="sa-lb" data-l="T"><i>T = 1 / f<sub>n</sub></i></div><div class="sa-lb mute" data-l="time">${L('time →')}</div>
      ${['ζ = 0', 'ζ = 3 %', 'ζ = 20 %'].map((z, i) => `<div class="sa-lb z${i}" data-l="z${i}"><i>${z}</i></div>`).join('')}
      <div class="sa-lb mute" data-l="cab">${L('Cabinet 550 kg')}</div>
      ${MS.map((m, j) => `<div class="sa-lb" data-l="n${j}"><i>m</i><sub>${j + 1}</sub> ${m} kg</div>`).join('')}
      ${M.map((m, i) => `<div class="sa-lb md" data-l="md${i}" style="--c:${['#5c9e70', '#3f6fb5', '#e07b39', '#c8553d'][i]}"><b>Mode ${i + 1}</b><span>${dec(m.f, 2, lang)} Hz</span><span class="r">${dec(m.ratio * 100, 1, lang)} %</span></div>`).join('')}
      ${M.map((m, i) => `<div class="sa-lb sa" data-l="sa${i}" style="--c:${['#5c9e70', '#3f6fb5', '#e07b39', '#c8553d'][i]}"><b>${dec(m.sa, 2, lang)} g</b>${m.rigid ? ' <span>' + L('rigid') + '</span>' : ''}<em>${fmt(m.F, lang)} N</em></div>`).join('')}
      <div class="sa-lb go" data-l="go1"><b>↔</b> ${L('Drag left and right to shake the floor')}</div><div class="sa-lb go" data-l="go2"><b>↔</b> ${L('Pull the mass and let it go')}</div>
      <div class="sa-lb hand h1" data-l="h1"><span class="rp"></span><span class="hd"><svg viewBox="0 0 40 48" width="46" height="55"><g fill="#2e3a31" stroke="#2e3a31" stroke-width="4" stroke-linejoin="round"><rect x="14" y="2" width="9" height="26" rx="4.5"/><rect x="21" y="15" width="8" height="14" rx="4"/><rect x="27" y="18" width="7" height="13" rx="3.5"/><rect x="8" y="21" width="27" height="22" rx="9"/><ellipse cx="9" cy="30" rx="6.5" ry="4.2" transform="rotate(-35 9 30)"/></g><g fill="#fff"><rect x="14" y="2" width="9" height="26" rx="4.5"/><rect x="21" y="15" width="8" height="14" rx="4"/><rect x="27" y="18" width="7" height="13" rx="3.5"/><rect x="8" y="21" width="27" height="22" rx="9"/><ellipse cx="9" cy="30" rx="6.5" ry="4.2" transform="rotate(-35 9 30)"/></g></svg></span></div><div class="sa-lb hand h2" data-l="h2"><span class="rp"></span><span class="hd"><svg viewBox="0 0 40 48" width="46" height="55"><g fill="#2e3a31" stroke="#2e3a31" stroke-width="4" stroke-linejoin="round"><rect x="14" y="2" width="9" height="26" rx="4.5"/><rect x="21" y="15" width="8" height="14" rx="4"/><rect x="27" y="18" width="7" height="13" rx="3.5"/><rect x="8" y="21" width="27" height="22" rx="9"/><ellipse cx="9" cy="30" rx="6.5" ry="4.2" transform="rotate(-35 9 30)"/></g><g fill="#fff"><rect x="14" y="2" width="9" height="26" rx="4.5"/><rect x="21" y="15" width="8" height="14" rx="4"/><rect x="27" y="18" width="7" height="13" rx="3.5"/><rect x="8" y="21" width="27" height="22" rx="9"/><ellipse cx="9" cy="30" rx="6.5" ry="4.2" transform="rotate(-35 9 30)"/></g></svg></span></div>
      <button type="button" class="sa-skip">${L('Play automatically')} ▶</button>
      <div class="sa-lb chip" data-l="ind">${L('each mode = independent SDOF')}</div>
      <button type="button" class="fx-home" aria-label="Reset view">⌂</button><div class="fx-hint">⟲ ${L('Drag to rotate')}</div>`;
    /* 칠판 배치: 줄마다 토큰 위치를 숨은 칸에서 재고(글꼴 그대로), 그리기는 위치만 옮김 */
    let BD = null;
    function boardInit(gui) {
      BD = { el: gui.querySelector('.sa-bd'), inner: gui.querySelector('.sa-bi'), meas: gui.querySelector('.sa-bm'), tk: [], nt: [], bx: [], L: [] };
      gui.querySelectorAll('.sa-tk').forEach(e => { const k = +e.dataset.k; (BD.tk[k] = BD.tk[k] || {})[e.dataset.id] = e });
      gui.querySelectorAll('.sa-nt').forEach(e => BD.nt[+e.dataset.k] = e); gui.querySelectorAll('.sa-bx').forEach(e => BD.bx[+e.dataset.k] = e);
      boardMeasure();
    }
    function boardMeasure() {
      const m = BD.meas; m.innerHTML = BL.map(l => '<div class="ml">' + l.toks.reduce((a, o) => { if (o.id === 'br') a.push([]); else a[a.length - 1].push(o); return a }, [[]])
        .map(r => '<div class="mr">' + r.map(o => `<span class="sa-tk" data-id="${o.id}">${tokHtml(o.h)}</span>`).join('') + '</div>').join('') + '</div>').join('');
      const IW = BWID - 34, NH = 24, GAP = 16; let y = 6;
      [...m.querySelectorAll('.ml')].forEach((ml, k) => {
        const rows = [...ml.querySelectorAll('.mr')], rw = Math.max(...rows.map(r => r.scrollWidth)), sc = Math.min(1, IW / rw), pos = {};
        let ry = 0; rows.forEach(r => { r.querySelectorAll('.sa-tk').forEach(e => pos[e.dataset.id] = [e.offsetLeft * sc, y + NH + (ry + e.offsetTop) * sc]); ry += r.offsetHeight });
        const h = NH + ry * sc; BD.L[k] = { y, h, pos, sc, w: rw * sc, eh: ry * sc }; y += h + GAP;
      });
    }
    function boardDraw(tn, bv) {
      if (!BD) return; const { el, inner } = BD, on = (e, v) => { e.style.opacity = v; e.style.visibility = v > .01 ? 'visible' : 'hidden' };
      on(el, bv); el.style.transform = `translateX(${-(1 - bv) * 60}px)`; if (bv < .01) return;
      const WH = el.clientHeight - 28; let c = -1; BL.forEach((l, k) => { if (tn >= l.t) c = k });
      const S_ = k => k < 0 ? 0 : Math.max(0, BD.L[k].y + BD.L[k].h - WH + 8);
      const uc = c < 0 ? 0 : ss((tn - BL[c].t) / 1.1); inner.style.transform = `translateY(${-lerp(S_(c - 1), S_(c), uc)}px)`;
      BL.forEach((l, k) => {
        const G = BD.L[k], vis = tn >= l.t - .01, u = ss((tn - l.t) / 1.1), nx = BL[k + 1], dn = nx && tn >= nx.t ? ss((tn - nx.t) / .8) : 0;
        const src = k > 0 && !l.fresh ? BD.L[k - 1] : null, dim = 1 - .55 * dn;
        on(BD.nt[k], vis ? u * dim : 0); BD.nt[k].style.transform = `translateY(${G.y}px)`;
        const bx = BD.bx[k]; on(bx, vis && l.box ? ss((tn - l.t - 1) / .5) * dim : 0);
        if (l.box) { bx.style.transform = `translate(-7px,${G.y + 24 - 4}px)`; bx.style.width = Math.min(G.w + 14, BWID - 50) + 'px'; bx.style.height = (G.eh + 8) + 'px' }
        for (const o of l.toks) { if (o.id === 'br') continue;
          const e = BD.tk[k][o.id], p = G.pos[o.id], f = src && src.pos[o.id];
          if (!vis) { on(e, 0); continue }
          const x = f ? lerp(f[0], p[0], u) : p[0], y = f ? lerp(f[1], p[1], u) : p[1] + 10 * (1 - u), sc = f ? lerp(src.sc, G.sc, u) : G.sc;
          const gone = nx && !nx.fresh && !nx.keep && dn > .02 && !nx.toks.some(q => q.id === o.id);
          e.style.transform = `translate(${x}px,${y}px) scale(${sc})`; on(e, (f ? 1 : u) * dim * (gone ? 1 - .25 * dn : 1));
          e.classList.toggle('mv', !!f && u < .999 && Math.hypot(f[0] - p[0], f[1] - p[1] - (G.y - src.y)) > 6); e.classList.toggle('nw', !f && !l.fresh && u < .999 && k > 0); e.classList.toggle('x', gone);
        }
      });
    }
    function mount(gui) {
      gui0 = gui; gui.querySelector('.fxv').appendChild(R.domElement);
      gui.querySelector('.fx-home').onclick = e => { e.stopPropagation(); UA.ty = UA.tp = 0; UA.redraw && UA.redraw() };
      gui.querySelector('.sa-skip').onclick = e => { e.stopPropagation(); LV.skip = true; LV.a1 = LV.a2 = false; LV.w1 = LV.w2 = 0; LV.on1 = false };
      gui.querySelector('.sa-skip').onpointerdown = e => e.stopPropagation();
      eqs = [...gui.querySelectorAll('.sa-eq')]; boardInit(gui); document.fonts && document.fonts.ready.then(() => { boardMeasure(); render(lastT) });
      gui.querySelectorAll('.sa-lb').forEach(e => lbs[e.dataset.l] = e); bars = gui.querySelector('.sa-bars');
    }
    const V3 = new T3.Vector3(), proj = (x, y, z) => { V3.set(x, y, z).project(S.cam); return [(V3.x + 1) / 2 * W, (1 - V3.y) / 2 * H] };
    let lastT = 0, rq = 0;
    UA.redraw = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; render(lastT); if (Math.abs(UA.ty - UA.yaw) + Math.abs(UA.tp - UA.pit) > 1e-3) UA.redraw() }) };
    const vis = (o, v) => { o.visible = v > .01; if (o.material) { o.material.opacity = v } };
    function render(t) {
      lastT = t; const tn = t; t = OT(tn); const bv = BV(tn); LV.t = t;
      const k = (gui0.getBoundingClientRect().width / W) * (window.devicePixelRatio || 1), pr = Math.max(.6, Math.min(2, k));
      if (Math.abs(pr - k0) > .08) { k0 = pr; R.setPixelRatio(pr); R.setSize(W, H, false) }
      const LB = [];   // [이름, x, y, z, 보이기, dx, dy]
      /* ── 1~3단계: 진동자 3개 ── */
      const oOn = [1 - ss((t - 24) / .8), ss((t - 16) / .8) * (1 - ss((t - 24) / .8)), ss((t - 16) / .8) * (1 - ss((t - 24) / .8))];
      const xb = baseX(t), L0 = 2.15, y0 = .1;
      for (let i = 0; i < 3; i++) {
        const o = S.osc[i], v = oOn[i], x = oscX(i, t) + (i === 0 ? xb : 0), u = oscU(i, t);
        vis(o.ball.material, v); o.ball.visible = v > .01; o.pad.visible = v > .01; o.pad.material.opacity = v;
        o.pad.position.x = x; o.ball.position.set(x + u, y0 + L0 + .27, 0);
        sdDraw(i, x, y0, x + u, y0 + L0, 0, 5.2, v);
        if (i === 0) LB.push(['m', x + u + .34, y0 + L0 + .27, 0, win(t, .3, 6.6)], ['k', x - .36 + u * .5, y0 + L0 * .5, 0, win(t, .3, 6.6)], ['c', x + .36 + u * .5, y0 + L0 * .5, 0, win(t, .3, 6.6)]);
      }
      /* 화살표 (1단계) */
      { const ab = (LV.on1 || LV.a1) ? Math.max(-1.1, Math.min(1.1, LV.Ua / 14)) : S1.ab(t), on = (LV.w1 ? 1 : win(t, .6, 6.4)) * (t < 7 ? 1 : 0), la = Math.abs(ab) * 1.1;
        S.arB.visible = S.arF.visible = on > .01 && la > .06;
        if (S.arB.visible) { const d = Math.sign(ab); S.arB.setDirection(V3.set(d, 0, 0)); S.arB.setLength(la, .2, .15); S.arB.position.set(xb - d * la / 2, .18, .55);
          S.arF.setDirection(V3.set(-d, 0, 0)); S.arF.setLength(la * .9, .2, .15); const bp = S.osc[0].ball.position; S.arF.position.set(bp.x + d * la * .45, bp.y + .5, 0) }
        LB.push(['ab', xb, .1, .9, on], ['fi', S.osc[0].ball.position.x, S.osc[0].ball.position.y + .78, 0, on]);
        /* 상대변위 기준선 */
        const xo = win(t, 3.6, 6.6); vis(S.xref.material, xo * .9); S.xref.visible = xo > .01;
        if (S.xref.visible) { const a = S.xref.geometry.attributes.position; a.setXYZ(0, xb, y0, 0); a.setXYZ(1, xb, y0 + L0 + .55, 0); a.needsUpdate = true; S.xref.computeLineDistances();
          LB.push(['xr', (xb + S.osc[0].ball.position.x) / 2, y0 + L0 - .45, 0, xo]) } }
      /* 변위 기록: 질량 높이에서 뒤로 흘러감 */
      const VZ = .85, yb = y0 + L0 + .27, yT = yb - .3;
      const trWin = i => i === 0 ? (t < 16 ? [9, 15, win(t, 9.05, 15.2, .4)] : [18, 24, win(t, 18.05, 24, .5)]) : [18, 24, win(t, 18.05, 24, .5)];
      for (let i = 0; i < 3; i++) {
        const tr = S.traces[i], [t0] = trWin(i), on = trWin(i)[2] * oOn[i], x0 = oscX(i, t);
        tr.m.visible = on > .01; tr.m.material.opacity = on * .95; tr.bl.visible = on > .01; tr.bl.material.opacity = on * .6;
        const po = Math.max(win(t, 8.6, 15.4, .6) * (i === 0 ? 1 : 0), win(t, 16.6, 24.2, .6)) * oOn[i]; tr.pp.visible = po > .01; tr.pp.material.opacity = .82 * po;
        if (tr.pp.visible) { tr.pp.scale.y = 6.4 * VZ; tr.pp.position.set(x0, yb - .32, .35 - 3.2 * VZ) }
        if (!tr.m.visible) continue;
        const te = Math.min(t, t0 + 7), n = Math.max(2, Math.min(NTR, Math.floor((te - t0) * 60) + 1)), pos = tr.m.geometry.attributes.position.array, w = .045;
        const pt = j => { const tau = t0 + (te - t0) * j / (n - 1); return [x0 + oscU(i, tau), -(t - tau) * VZ] };
        let p0 = pt(0), q = 0;
        for (let j = 1; j < n; j++) { const p1 = pt(j), dx = p1[0] - p0[0], dz = p1[1] - p0[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l * w, nz = dx / l * w;
          pos.set([p0[0] + nx, yT, p0[1] + nz, p0[0] - nx, yT, p0[1] - nz, p1[0] + nx, yT, p1[1] + nz, p1[0] + nx, yT, p1[1] + nz, p0[0] - nx, yT, p0[1] - nz, p1[0] - nx, yT, p1[1] - nz], q); q += 18; p0 = p1 }
        tr.m.geometry.setDrawRange(0, q / 3); tr.m.geometry.attributes.position.needsUpdate = true;
        const a = tr.bl.geometry.attributes.position; a.setXYZ(0, x0, yT - .01, .3); a.setXYZ(1, x0, yT - .01, -(te - t0) * VZ - .3); a.needsUpdate = true; tr.bl.computeLineDistances();
        if (i < 3 && t > 16) LB.push(['z' + i, oscX(i, t), yb + .72, 0, on]);
      }
      LB.push(['time', S.osc[0].ball.position.x - 1.45, yT, -3.6, win(t, 10, 14.8) * .9 + win(t, 19, 23.6) * 0]);
      /* 주기 T 표시: 기록의 첫 두 봉우리 사이 */
      { const on = win(t, 11, 14.8, .5); S.tln.visible = on > .01; S.tln.material.opacity = on;
        if (on > .01) { const Tp = 1 / FV, za = -(t - 9) * VZ, zb = -(t - 9 - Tp) * VZ, xa = A0 + .28, a = S.tln.geometry.attributes.position;
          a.setXYZ(0, xa - .1, yT, za); a.setXYZ(1, xa, yT, za); a.setXYZ(2, xa, yT, zb); a.setXYZ(3, xa - .1, yT, zb); a.needsUpdate = true; LB.push(['T', xa + .1, yT, (za + zb) / 2, on, 8, 0]) } }
      LB.push(['go1', xb, .02, 1.25, LV.w1 && !LV.go1 ? 1 : 0, 0, 26], ['go2', S.osc[0].ball.position.x + .4, yb - .2, 0, LV.w2 && !LV.mode ? 1 : 0, 190, 0]);
      LB.push(['h1', xb, .06, .25, LV.w1 && !LV.go1 && !LV.mode ? 1 : 0], ['h2', S.osc[0].ball.position.x, yb, 0, LV.w2 && !LV.mode ? 1 : 0]);   /* 끌 대상 위 손가락 힌트 */
      LB.push(['pull', S.osc[0].ball.position.x + .2, yb + .62, 0, win(t, 8, 9.6, .4) + win(t, 17, 18.6, .4) * 0], ['nd', S.osc[0].ball.position.x, yb + .62, 0, win(t, 9.8, 14.8, .5)]);
      /* ── 4~8단계: 4자유도 막대 → 모드 → 모드 SDOF ── */
      const stOn = [ss((t - 24.6) / 1), ss((t - 30.6) / .8), ss((t - 30.6) / .8), ss((t - 30.6) / .8)], sp = ss((t - 30.6) / 1.3);
      const mph = ss((t - 42.6) / 1.5), slide = ss((t - 48.4) / 1.3);
      const amp = i => { const a = 31.9 + 2.5 * i; return t < 41.9 ? (t < a ? 0 : t < a + 2.5 ? ss((t - a) / .5) : .4 + .6 * (1 - ss((t - a - 2.5) / .6))) : .75 };
      const xb4 = .1 * win(t, 25.8, 30.2, .8) * Math.sin(TAU * .62 * t);
      for (let i = 0; i < 4; i++) {
        const st = S.sticks[i], on = stOn[i] * (t < 24.6 ? 0 : 1), mi = M[i];
        const xs = lerp(lerp(0, SX[i], sp), XF(mi.f), slide), xbase = xs + (i === 0 ? xb4 : 0), zs = lerp(0, BZ + 1.05, slide);
        st.pad.visible = on > .01; st.pad.material.opacity = on; st.pad.position.set(xbase, .05, zs);
        const col = new T3.Color(COL.gr).lerp(new T3.Color(MCOL[i]), ss((t - 31) / 1));
        /* 마디 변위 */
        let d;
        if (t < 30.6) { const e = win(t, 25.8, 30.2, .8); d = [0, 1, 2, 3].map(j => e * (.32 * M[0].shape[j] * Math.sin(TAU * .62 * t - .5) + .07 * M[1].shape[j] * Math.sin(TAU * .95 * t))) }
        else d = [0, 1, 2, 3].map(j => .7 * amp(i) * mi.shape[j] * Math.sin(TAU * FV4[i] * (t - 31.9 - 2.5 * i)));
        const qd = .3 * Math.sin(TAU * FV4[i] * (t - 31.9 - 2.5 * i)) * (1 - .5 * ss((t - 57) / 1.5));
        const ny = [NY[0]], nx = [xbase];
        for (let j = 0; j < 4; j++) { ny.push(lerp(NY[j + 1], LQ[i], mph)); nx.push(xbase + lerp(d[j], qd, mph)) }
        const rq = .14 + .32 * Math.sqrt(mi.ratio);
        for (let j = 0; j < 4; j++) {
          const b = st.balls[j], r = lerp(NR[j], j === 3 ? rq : rq * .96, mph); b.visible = on > .01; b.material.opacity = on; b.material.color.copy(col);
          b.scale.setScalar(r); b.position.set(nx[j + 1], ny[j + 1], zs);
          const lo = j ? ny[j] + NR[j - 1] * (1 - mph) : ny[0], hi = ny[j + 1] - (j === 3 || mph < 1 ? lerp(NR[j], 0, mph) : 0);
          sdDraw(3 + i * 4 + j, nx[j], lo, nx[j + 1], j === 0 ? ny[1] - lerp(NR[0], rq, mph) : hi, zs, lerp(3.6, 4.4, mph), on * (j && mph > .9 ? 0 : 1));
        }
        { const go = on * (t < 30.6 ? 0 : 1) * Math.min(1, amp(i) * 1.6) * (1 - mph), ga = st.gh.geometry.attributes.position, xa = st.ax.geometry.attributes.position;
          st.gh.visible = st.ax.visible = go > .01; st.gh.material.opacity = go; st.ax.material.opacity = go * .7;
          if (go > .01) { ga.setXYZ(0, xbase, NY[0], zs); for (let j = 0; j < 4; j++) ga.setXYZ(j + 1, xbase + .7 * mi.shape[j], NY[j + 1], zs); ga.needsUpdate = true; st.gh.computeLineDistances();
            xa.setXYZ(0, xbase, NY[0], zs); xa.setXYZ(1, xbase, NY[4] + .3, zs); xa.needsUpdate = true; st.ax.computeLineDistances() } }
        if (i === 0) MS.forEach((_, j) => LB.push(['n' + j, nx[j + 1] + NR[j] + .12, ny[j + 1], 0, win(t, 25.4, 30.6, .6), 0, 0]));
        LB.push(['md' + i, xs, -.05, zs + .6, ss((t - (31.9 + 2.5 * i)) / .6) * (1 - ss((t - 47.6) / .8)) * (t < 41.9 && (t < 31.9 + 2.5 * i || t > 34.4 + 2.5 * i) ? .45 : 1), 0, 14]);
        /* FRS 읽기: 진동자 → 그래프 점 */
        const tr0 = 50 + 1.7 * i, g = ss((t - tr0) / .9), top = [xs, LQ[i] + rq + .02, zs], dot = [XF(mi.f), YF(mi.sa), BZ + .03];
        const vl = S.vls[i]; vl.visible = g > .01 && t < 66; vl.material.opacity = Math.min(1, g * 1.5);
        if (vl.visible) { const a = vl.geometry.attributes.position; a.setXYZ(0, ...top); a.setXYZ(1, lerp(top[0], dot[0], g), lerp(top[1], dot[1], g), lerp(top[2], dot[2], g)); a.needsUpdate = true; vl.computeLineDistances() }
        const dt_ = ss((t - tr0 - .8) / .4); S.dots[i].visible = dt_ > .01; S.dots[i].material.opacity = dt_; S.dots[i].position.set(...dot);
        LB.push(['sa' + i, dot[0], dot[1], dot[2], dt_ * (1 - .35 * ss((t - 57) / 1)), 0, -14]);
      }
      S.sim.instanceMatrix.needsUpdate = true;
      LB.push(['ind', 0, 3.5, 0, win(t, 44.2, 47.8, .6)]);
      /* 캐비닛 윤곽 */
      { const v = win(t, 24.8, 31, 1); S.cab.visible = v > .01; S.cbm.opacity = .16 * v; S.ce.material.opacity = .55 * v; S.cab.position.x = xb4; LB.push(['cab', xb4, 4.62, 0, v]) }
      /* FRS 그래프판 */
      { const v = ss((t - 47.6) / 1); S.board.visible = v > .01; S.bmat.opacity = v; S.crv.material.opacity = v; S.zmat.opacity = .1 * v * ss((t - 54.6) / .6) + .04 * v }
      /* 카메라 */
      const cm = camAt(t); UA.yaw += (UA.ty - UA.yaw) * .25; UA.pit += (UA.tp - UA.pit) * .25; if (Math.abs(UA.ty - UA.yaw) + Math.abs(UA.tp - UA.pit) < 1e-3) { UA.yaw = UA.ty; UA.pit = UA.tp }
      { const q = [cm[0][1], cm[1][1], cm[2][1]], v = [cm[0][0] - q[0], cm[1][0] - q[1], cm[2][0] - q[2]], r = Math.hypot(...v) * (1 + bv * (t > 30.4 ? .62 + .1 * ss((t - 42.4) / 1) : .42)), az = Math.atan2(v[0], v[2]) + UA.yaw, el = Math.min(1.25, Math.max(.03, Math.asin(v[1] / r) + UA.pit));
        S.cam.position.set(q[0] + r * Math.cos(el) * Math.sin(az), q[1] + r * Math.sin(el), q[2] + r * Math.cos(el) * Math.cos(az)); S.cam.lookAt(q[0], q[1], q[2]) }
      { const off = Math.round(bv * (BWID + 18) / 2); if (off > 0) S.cam.setViewOffset(W, H, -off, 0, W, H); else S.cam.clearViewOffset() }
      S.cam.updateMatrixWorld(); R.render(S.sc, S.cam);
      { const a = proj(0, 2.4, 0), b = proj(1, 2.4, 0); LV.ppu = Math.max(20, Math.abs(b[0] - a[0])) }
      /* 겹침 글자 */
      const on = (e, v) => { e.style.opacity = v; e.style.visibility = v > .01 ? 'visible' : 'hidden' };
      eqs.forEach((e, i) => { const [a, b] = EQ[i]; on(e, win(t, a + .25, b - .15, .45) * (1 - bv)) });
      boardDraw(tn, bv);
      gui0.querySelectorAll('.sa-info').forEach(e => on(e, (e.dataset.i === '0' ? win(t, .3, 6.8) : win(t, 25, 42.3)) * (1 - bv)));
      const shown = new Set();
      for (const [n, x, y, z, v, dx = 0, dy = 0] of LB) { const e = lbs[n]; if (!e) continue; shown.add(n); on(e, v); if (v > .01) { const p = proj(x, y, z); e.style.left = (p[0] + dx) + 'px'; e.style.top = (p[1] + dy) + 'px' } }
      for (const n in lbs) if (!shown.has(n)) on(lbs[n], 0);
      /* 막대그래프 (8단계) */
      on(bars, ss((t - 57) / .6));
      const bt = { m0: 57.4, m1: 57.8, m2: 58.2, cqc: 59.4, mm: 61.6, x: 62.6 }, mx = c.X * 1.05;
      bars.querySelectorAll('.sa-br').forEach(r => { const id = r.dataset.b, g = ss((t - bt[id]) / .8), v = id === 'cqc' ? c.cqc : id === 'mm' ? c.mm : id === 'x' ? c.X : M[+id[1]].F;
        r.style.opacity = g > .01 ? 1 : .18; r.querySelector('b').style.width = (g * v / mx * 100) + '%'; r.querySelector('em').style.opacity = ss((t - bt[id] - .5) / .4) });
      on(bars.querySelector('.sa-dir'), ss((t - 63.4) / .5)); on(bars.querySelector('.sa-tot'), ss((t - 64.2) / .5));
      on(gui0.querySelector('.fx-home'), Math.abs(UA.ty) + Math.abs(UA.tp) > .02 ? 1 : 0);
      on(gui0.querySelector('.fx-hint'), win(t, 24.6, 29) * (Math.abs(UA.ty) + Math.abs(UA.tp) > .02 ? 0 : 1)); on(gui0.querySelector('.sa-skip'), LV.w1 || LV.w2 ? 1 : 0); gui0.querySelector('.fx-hint').style.left = (W / 2 + bv * (BWID + 18) / 2) + 'px'; gui0.querySelector('.fx-home').style.left = (W / 2 + bv * (BWID + 18) / 2) + 'px';
    }
    /* 시간 진행(엔진이 매 프레임 부름): 기다림 장면에선 시간을 멈추고, 실시간 계산은 여기서 */
    const G1 = 1, G2 = NT(8), G9 = NT(9);
    function phys(dt) {
      const w = TAU * FV, z = .06, wf = TAU * 5, n = Math.max(1, Math.round(dt / .001)), d = dt / n;
      if (!LV.w1 && LV.t >= 6.6) LV.Ut = 0;
      for (let i = 0; i < n; i++) {
        LV.Ua = wf * wf * (LV.Ut - LV.U) - 2 * wf * LV.Uv; LV.Uv += LV.Ua * d; LV.U += LV.Uv * d;
        const a = -2 * z * w * LV.v - w * w * LV.x - LV.Ua; LV.v += a * d; LV.x += LV.v * d;
        if (Math.abs(LV.x) > 1.05) { LV.x = Math.sign(LV.x) * 1.05; LV.v *= -.3 }
      }
    }
    function step(tn, dt) {
      if (tn < LV.lt - .3 || tn === 0) {   // 처음으로 돌아가면 다시 기다림
        if (tn < G1 + .5 && !LV.skip) { LV.a1 = true; LV.on1 = false; LV.go1 = false; LV.U = LV.Uv = LV.Ua = LV.Ut = LV.x = LV.v = 0 }
        if (tn < G2 + .5 && !LV.skip) { LV.a2 = true; LV.AU = A0; LV.px = 0; LV.rel = false }
      }
      LV.w1 = LV.a1 && tn >= G1 && tn < G1 + .6 ? 1 : 0;
      LV.w2 = LV.a2 && tn >= G2 && tn < G2 + .6 ? 1 : 0;
      if (LV.w1 || (LV.on1 && OT(tn) < 8.2)) phys(dt);
      let nt = tn + dt;
      if (LV.w1) { if (LV.go1) { LV.a1 = false; LV.on1 = true; LV.w1 = 0 } else nt = tn }
      if (LV.w2) { if (LV.rel) { LV.a2 = false; LV.w2 = 0; LV.AU = LV.px; LV.rel = false; nt = G9 } else nt = tn }
      LV.lt = nt; return nt;
    }
    return { W, H, T: TT, poster: NT(64.6), html, mount, render, step, cursor: [[0, -60, -60]], clicks: [], keys: [] };
  });
})();
