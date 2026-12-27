/* 품질공학 페이지: 13편을 번호와 제목으로 세우고, 누른 편의 애니메이션 하나만 펼친다
   그림 도구와 재생기 = home/qe/story.js, 편마다 이야기 = home/qe/ko|en/NN.js, 소리 = 같은 이름 .mp3
   한국어 페이지는 한국어판, 나머지 언어는 영어판을 보여 준다(그 언어 자막은 아직 없음) */
(() => {
const T = {
  en: ["Play", "Pause", "Sound", "Position", "Loading", "The animation could not be loaded. Close and open it again to retry.", "The sound could not be loaded, so only pictures and captions are shown. Press play again to retry."],
  ko: ["재생", "멈춤", "소리", "볼 위치", "불러오는 중", "애니메이션을 불러오지 못했습니다. 접었다가 다시 펼치면 한 번 더 불러옵니다.", "소리를 불러오지 못해 그림과 자막만 나옵니다. 재생을 다시 누르면 소리를 한 번 더 불러옵니다."],
  zt: ["播放", "暫停", "聲音", "播放位置", "載入中", "動畫載入失敗。請收合後重新展開。", "聲音載入失敗，只顯示畫面和字幕。再次按播放可重試。"],
  bn: ["চালান", "থামান", "শব্দ", "অবস্থান", "লোড হচ্ছে", "অ্যানিমেশন লোড হয়নি। বন্ধ করে আবার খুলুন।", "শব্দ লোড হয়নি, তাই শুধু ছবি ও লেখা দেখা যাবে। আবার চালালে নতুন করে চেষ্টা হবে।"],
  id: ["Putar", "Jeda", "Suara", "Posisi", "Memuat", "Animasi gagal dimuat. Tutup lalu buka lagi.", "Suara gagal dimuat, jadi hanya gambar dan teks. Tekan putar lagi untuk mencoba."],
  ms: ["Main", "Jeda", "Bunyi", "Kedudukan", "Memuatkan", "Animasi gagal dimuatkan. Tutup dan buka semula.", "Bunyi gagal dimuatkan, jadi hanya gambar dan sari kata. Tekan main sekali lagi untuk mencuba."],
  zh: ["播放", "暂停", "声音", "播放位置", "加载中", "动画加载失败。请收起后重新展开。", "声音加载失败，只显示画面和字幕。再次按播放可重试。"],
  ja: ["再生", "一時停止", "音", "再生位置", "読み込み中", "アニメーションを読み込めませんでした。閉じてからもう一度開いてください。", "音を読み込めないため、絵と字幕だけを表示します。もう一度再生を押すと再試行します。"],
  es: ["Reproducir", "Pausa", "Sonido", "Posición", "Cargando", "No se pudo cargar la animación. Ciérrala y ábrela de nuevo.", "No se pudo cargar el sonido; solo se ven imágenes y subtítulos. Pulsa reproducir otra vez para reintentarlo."],
  fr: ["Lecture", "Pause", "Son", "Position", "Chargement", "L’animation n’a pas pu être chargée. Refermez puis rouvrez-la.", "Le son n’a pas pu être chargé : seuls l’image et les sous-titres s’affichent. Relancez la lecture pour réessayer."],
  de: ["Abspielen", "Pause", "Ton", "Position", "Wird geladen", "Die Animation konnte nicht geladen werden. Bitte schließen und erneut öffnen.", "Der Ton konnte nicht geladen werden, es laufen nur Bild und Untertitel. Zum Wiederholen erneut abspielen."],
  vi: ["Phát", "Tạm dừng", "Âm thanh", "Vị trí", "Đang tải", "Không tải được hoạt hình. Hãy đóng rồi mở lại.", "Không tải được âm thanh nên chỉ có hình và phụ đề. Nhấn phát lại để thử lần nữa."],
  hi: ["चलाएँ", "रोकें", "आवाज़", "स्थिति", "लोड हो रहा है", "एनिमेशन लोड नहीं हुआ। बंद करके फिर खोलें।", "आवाज़ लोड नहीं हुई, इसलिए केवल चित्र और उपशीर्षक दिखेंगे। फिर से चलाएँ दबाएँ।"],
  ar: ["تشغيل", "إيقاف", "الصوت", "الموضع", "جارٍ التحميل", "تعذّر تحميل الرسوم المتحركة. أغلقها ثم افتحها من جديد.", "تعذّر تحميل الصوت، لذلك تظهر الصورة والترجمة فقط. اضغط تشغيل مرة أخرى للمحاولة."]
};
const $ = i => document.getElementById(i), lang = document.documentElement.lang, V = lang === 'ko' ? 'ko' : 'en', K = f => V === 'ko' ? f : 'E' + f, tx = T[lang] || T.en, got = {};
const js = f => got[f] ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'home/qe/' + f; s.onload = ok; s.onerror = () => { delete got[f]; s.remove(); no(); }; document.head.append(s); });
const top = (y, how = 'instant') => scrollTo({ top: y, behavior: how });
let now = '';
// 접으면 안을 통째로 비워서 그림과 소리가 함께 멈춘다
function set(f, on) {
  const i = $('L' + f), b = $('B' + f); i.classList.toggle('open', on); b.hidden = !on; i.querySelector('button').setAttribute('aria-expanded', on); b.replaceChildren(); if (!on) return;
  const s = document.createElement('div'); s.className = 'story'; s.innerHTML = '<div class="qst"></div><div class="qbar"></div>'; b.append(s);   // 그림이 뜨기 전에도 자리를 잡아 둔다
  js('story.js').then(() => V === 'en' && js('en.js')).then(() => js(`${V}/${f}.js`)).then(() => { if (s.isConnected) Story.mount(s, QS[K(f)], { vo: QS_TIME[K(f)], url: `home/qe/${V}/${f}.mp3` }, tx); }, () => { s.innerHTML = `<p class="cc">${tx[5]}</p>`; });
}
function open(f) {
  if (f === now) return; const was = now, row = $('L' + (f || was)), y0 = row.getBoundingClientRect().top; window.Story?.cur?.();
  if (was) set(was, false); if (f) set(f, true); now = f;
  // 위쪽 편이 접히며 화면이 튀지 않게 먼저 자리를 맞추고, 누른 제목을 메뉴 막대 바로 아래로 올린다
  const bar = document.querySelector('.top'), low = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight + 4, y = row.getBoundingClientRect().top; if (y0 > 0) top(scrollY + y - y0);
  if (f) row.style.setProperty('--used', low + row.firstElementChild.offsetHeight + 'px');
  if (f || y0 < low) top(scrollY + row.getBoundingClientRect().top - low, f && y0 > 0 && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant');
  row.querySelector('button').focus({ preventScroll: true });
}
// 다른 언어 페이지는 <base href="../"> 가 있어서 주소를 통째로 적는다. 처음 펼칠 때만 방문 기록을 남겨서, 휴대폰의 뒤로 가기가 펼친 편을 접게 한다
function pick(f) { try { history[now ? 'replaceState' : 'pushState'](null, '', location.pathname + location.search + (f ? '#e' + f : '')); } catch (e) {} open(f); }
document.querySelector('.qacc').onclick = ev => { const b = ev.target.closest('.qi>h2>button'); if (b) { const f = b.closest('.qi').id.slice(1); pick(f === now ? '' : f); } };
const show = () => { const f = location.hash.slice(2); open(/^#e\d\d$/.test(location.hash) && $('L' + f) ? f : ''); };
addEventListener('popstate', show); show();
})();
