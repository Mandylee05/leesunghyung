# leesunghyung.com

개인 홈페이지 원본 파일입니다.
`main` 브랜치에 올리면 GitHub Pages가 바로 www.leesunghyung.com 에 반영합니다. (`CNAME` 파일은 지우면 안 됩니다)

이 파일들을 직접 고쳐서 관리합니다.
모든 페이지가 E안 스타일(밝은 회색 바탕, 유리 카드, 초록 LED)입니다.

## 어느 파일을 고치면 되나

| 고치고 싶은 것 | 고칠 파일 | 그다음 |
|---|---|---|
| 메뉴 항목 추가·이름 변경 (영어) | `_common/menu-en.txt` | `python build.py` |
| 메뉴 항목 추가·이름 변경 (한국어) | `_common/menu-ko.txt` | `python build.py` |
| 메뉴 이름 (다른 언어) | `_common/menu-zh.txt` 등 | `python build.py` |
| 검색창·3D 홈 상태 문구 번역 | `home/l10n.js` | 바로 반영 |
| 한 페이지의 글·그림 | **`_src/` 폴더**의 그 페이지 `.html` (예: `_src/About.html`) | `python build.py` |
| 내부 페이지 모양 (카드, 목차, 표, 휴대폰 화면) | `home/page.css` | 바로 반영 |
| 내부 페이지 동작 (메뉴, 검색, 목차 LED, 그림 크게 보기) | `home/page.js` | 바로 반영 |
| 교육 페이지의 예제 표시줄, 페이지 끝 주차 카드 그림 (카드 글자는 메뉴 파일에서 옴) | `home/edu-guide.js` | `python build.py` |
| 언어 드롭다운, 번역 빠진 글 영어로 보이기 | `home/i18n.js` | 바로 반영 |
| 사이트 공통 모양 (상단 바, 색, 글꼴) | `home/home.css` | 바로 반영 |
| 품질공학 페이지 동작·모양 | `home/qe.js`, `home/qe.css` | `python build.py` |
| 품질공학 애니메이션 (그림 도구·재생기, 편마다 이야기와 소리) | `home/qe/` (`story.js`, `ko/01.js`·`ko/01.mp3`, `en/…`) | 바로 반영 |
| FRS 페이지의 3층 건물 예제 그래프 | `home/frs-chart.js` | 바로 반영 |
| 그림 파일 | `images/` 폴더에 넣고 `_src/` 의 `.html`에서 `images/파일이름` 으로 연결 | `python build.py` |
| 용접 계산기 웹앱 | `tools/weld-moi-calculator.html` | 바로 반영 |
| 검색 결과·공유 미리보기에 나오는 페이지 설명 | `_common/seo.txt` | `python build.py` |
| 홈 아래 자료 목록 (이름은 메뉴 파일, 글은 그 페이지 소개글에서 옴) | 그림만 `images/list/페이지이름.jpg` (560×350) | `python build.py` |
| 공유 미리보기 그림 (카카오톡·LinkedIn 썸네일) | `images/og/페이지이름.jpg` (1200×630) | `python build.py` |

## 원본과 만들어진 페이지

| 폴더 | 내용 | 직접 고치기 |
|---|---|---|
| `_src/` | **원본**. 한 파일에 14개 언어 글이 같이 들어 있음. 웹사이트에는 올라가지 않음(밑줄 폴더) | ○ 여기만 고침 |
| 맨 위 폴더 `.html` | 원본에서 만든 영어 페이지 (`www.leesunghyung.com/About.html`) | ✕ |
| `ko/`, `ja/` … | 원본에서 만든 다른 언어 페이지 (`www.leesunghyung.com/ko/About.html`) | ✕ |

- 웹사이트에 올라가는 페이지에는 주소마다 그 언어 글만 들어갑니다. 한 페이지에 14개 언어 글이 숨어 있으면 구글이 중복·저품질로 볼 수 있어서 나눴습니다(2026-12 애드센스 반려 뒤 정리).
- 맨 위 폴더 `.html` 둘째 줄에 '만들어진 페이지' 표시가 있습니다. 직접 고치면 다음 `build.py` 실행 때 지워집니다.
- 만들어진 페이지에는 한 언어만 들어 있으니, 파일째 `_src/` 로 복사하지 않습니다(다른 언어 글이 사라집니다). 고친 문장만 옮겨 적습니다. 잘못 복사하면 `build.py` 가 멈추고 알려 줍니다.
- 페이지를 없앨 때는 `_src/`, 맨 위 폴더, 언어 폴더의 같은 파일을 모두 지웁니다. 남은 파일은 `build.py` 가 알려 줍니다.
- 페이지를 잠시 뺄 때는 파일을 지우지 않고 `_common/seo.txt` 의 `off-pages =` 에 파일 이름을 적고 `python build.py` 를 실행합니다. 메뉴·검색·그 페이지로 가는 단추·sitemap 에서 빠지고, 주소는 홈으로 넘어갑니다. 이름을 지우고 다시 실행하면 그대로 되살아납니다. (지금 뺀 페이지: `Download.html`, 2027-01)
- PC에서 미리 볼 때는 저장소 폴더에서 `python -m http.server` 를 실행하고 `http://localhost:8000` 을 엽니다.
- `KO-About.html` 같은 짧은 넘김 파일은 원본 없이 맨 위 폴더에만 있습니다.

## build.py 쓰는 법

저장소 폴더에서 명령 프롬프트를 열고 아래 한 줄을 실행합니다.

```
python build.py
```

- `_src/` 원본으로 영어 페이지(맨 위 폴더)와 13개 언어 페이지(`ko/` 등)를 만듭니다.
- 언어별 메뉴 파일로 모든 페이지의 상단 메뉴(PC 드롭다운, 휴대폰 ☰ 메뉴)를 똑같이 넣어줍니다.
- 지금 보고 있는 페이지가 들어 있는 메뉴 그룹에 초록 LED가 켜집니다.
- `_common/seo.txt` 의 설명으로 페이지마다 제목·설명·공유 미리보기 태그를 넣고, `sitemap.xml`(검색 사이트용 페이지 목록)을 새로 만듭니다.
- 끝나면 깨진 링크나 없는 그림이 있는지 검사해서 알려줍니다.
- 파이썬 기본 기능만 씁니다. 따로 설치할 것은 없습니다.

각 페이지 안의 `<!-- [홈 메뉴 시작] -->` ~ `<!-- [홈 메뉴 끝] -->`, `<!-- [검색·공유 시작] -->` ~ `<!-- [검색·공유 끝] -->` 사이는 build.py가 덮어쓰는 자리입니다.
이 사이를 원본에서 직접 고치면 다음 실행 때 지워지니, 꼭 메뉴 파일·`seo.txt` 쪽을 고칩니다.

## 검색 등록 (구글·네이버)

- `robots.txt` 와 `sitemap.xml` 이 있어서, 검색 사이트에 `https://www.leesunghyung.com/sitemap.xml` 만 제출하면 됩니다.
- 소유권 확인 코드는 `_common/seo.txt` 맨 위 `[사이트]` 의 `google =`, `naver =` 뒤에 넣고 `python build.py` 를 실행하면 홈(index.html)에 들어갑니다.
- 페이지 제목은 검색 로봇용으로 영어·한국어를 같이 적어 두고(예: `Seismic Analysis · 내진해석 | Lee Sunghyung 이성형`), 화면에서는 고른 언어로 바뀝니다.

## 제목 아래 수정일

- 글이 있는 페이지는 제목 바로 아래에 마지막으로 글을 고친 날이 나옵니다. 날짜는 `_common/dates.json` 에 있습니다.
- 본문의 영어·한국어 글이 바뀐 상태로 `python build.py` 를 실행하면 그 페이지 날짜가 그날로 바뀝니다. 메뉴·광고·모양만 바뀌면 날짜는 그대로입니다.
- 날짜를 넣지 않을 페이지는 `_common/seo.txt` 의 `date-skip =` 에 적습니다. 홈은 늘 빠집니다.

## 방문자 수 (GoatCounter)

- 무료 집계 서비스 GoatCounter 를 씁니다. 쿠키를 쓰지 않아 동의 창이 필요 없습니다.
- 계정 이름은 `_common/seo.txt` `[사이트]` 의 `goatcounter =` 뒤에 있고, `python build.py` 를 실행하면 27쪽 모든 페이지 `<head>` 에 집계 스크립트가 들어갑니다. 비우면 집계를 멈춥니다.
- 바닥글에 오늘(한국 시간)·전체 방문자 수가 나옵니다(`home/visits.js`, GoatCounter 설정 "Allow adding visitor counts" 켜져 있어야 함, 숫자는 최대 4시간 늦게 반영).
- 통계는 `https://계정이름.goatcounter.com` 에서 로그인해서 봅니다(휴대폰 브라우저도 됨). `?lang=` 언어 주소는 같은 페이지로 묶여 집계됩니다.

## 광고 (Google AdSense)

- 게시자 ID는 `_common/seo.txt` `[사이트]` 의 `adsense = ca-pub-…` 에 있고, `python build.py` 를 실행하면 모든 페이지 `<head>` 에 애드센스 소유권 표시(meta)와 광고 코드가 들어갑니다. 비우면 광고 코드를 모두 뺍니다.
- 광고는 내부 페이지 본문 끝 한 곳에만 나옵니다('다음' 버튼 위, 프로그램 페이지는 '자세한 설명 보기' 아래). `seo.txt` 의 `adsense-slot =`(광고 단위 번호)으로 `build.py` 가 `<!-- [광고 시작] -->` 칸을 채웁니다. 홈은 늘 빠지고, `adsense-skip =` 에 적은 페이지(소개·다운로드·개인정보처리방침)도 빠집니다. 광고가 안 채워지면 칸이 보이지 않습니다.
- 애드센스 화면의 '자동 광고'는 꺼 둡니다(켜면 홈 등 아무 데나 광고가 붙습니다).
- `ads.txt`(맨 위 폴더)에 같은 게시자 ID가 있어야 합니다. `leesunghyung.com/ads.txt` 는 GitHub Pages가 `www.leesunghyung.com/ads.txt` 로 넘겨줍니다.
- 개인정보처리방침은 `Privacy.html`(14개 언어)이고, 모든 페이지 바닥글 © 옆에 링크가 있습니다. 원본은 다른 페이지처럼 `_src/Privacy.html` 이고 거기서 고칩니다(처음 만들 때 쓴 `privacy_gen.py` 는 10개 언어짜리 옛 도구라 다시 실행하지 않습니다).
- 유럽(EEA·영국·스위스) 방문자 동의 창은 애드센스 화면 [개인 정보 보호 및 메시지 → 유럽 규정] 에서 만듭니다(사이트 코드 변경 없음, 개인정보처리방침 주소 = `https://www.leesunghyung.com/Privacy.html`).

## 언어 (14개)

- 사이트 언어는 영어(en, 기본), 한국어(ko), 중국어 간체(zh), 중국어 번체(zt, 대만식 용어), 일본어(ja), 스페인어(es), 프랑스어(fr), 독일어(de), 베트남어(vi), 힌디어(hi), 아랍어(ar), 벵골어(bn, 방글라데시), 인도네시아어(id), 말레이어(ms, 말레이시아)입니다.
- 언어마다 주소가 따로 있습니다. 영어는 `/About.html`, 한국어는 `/ko/About.html` 입니다. 상단의 언어 드롭다운(🌐)에서 고르면 그 언어 주소로 이동하고, 직접 고른 언어만 브라우저에 기억됩니다(`langPick`).
- 검색(sitemap)과 광고에는 `_common/seo.txt` 의 `search-langs`(지금 en ko)만 내보냅니다. 나머지 언어 폴더는 언어 메뉴로 그대로 볼 수 있고, noindex 이며 광고 코드가 없습니다.
- 모든 언어 글은 원본(`_src/`) 한 파일에 같이 씁니다. `build.py` 가 페이지를 만들 때 그 언어 글만 남깁니다(번역이 없는 자리는 영어). 페이지마다 같은 14개 언어 글이 다 들어 있으면 구글이 중복으로 판단해 색인에서 빼기 때문입니다(2026-12 Search Console 확인).
- 언어 드롭다운은 국기 없이 '언어 코드 배지 + 그 언어로 쓴 이름'입니다. 칸과 처음 언어 스크립트는 `build.py` 의 `LANGS`·`LANG_NAMES`·`LANG_ORDER`·`LANG_TZ` 로 모든 페이지에 다시 써 넣으므로 페이지에서 직접 고치지 않습니다.
- 영어 글은 `<span class="l-en">…</span>`, 그 바로 뒤에 `<span class="l-ko">…</span>`, `<span class="l-zh">…</span>` … 순서로 이어서 씁니다. 숫자·그림처럼 모든 언어가 같은 것은 한 번만 씁니다.
- 어떤 언어 글이 빠져 있으면 그 자리에는 영어 글이 대신 보입니다. (`home/i18n.js`)
- 페이지 제목은 맨 위 `<html … data-title-en="…" data-title-ko="…" data-title-zh="…">` 에 언어별로 씁니다.
- 메뉴는 `_common/menu-en.txt`, `menu-ko.txt`, `menu-zh.txt` … 언어별 파일입니다. 줄 수와 링크는 영어 파일과 똑같이 맞추고 이름만 바꿉니다. 고친 뒤 `python build.py`.
- 검색창·3D 홈 상태 표시처럼 스크립트가 쓰는 문구는 `home/l10n.js` 번역표(영어 원문 → 각 언어)에 있습니다.
- 처음 들어오면 주소의 `?lang=xx` → 메뉴에서 직접 고른 언어 → 브라우저 첫 언어(영어가 아닐 때) → 시간대로 본 나라(방글라데시→bn, 인도네시아→id, 말레이시아→ms) → 브라우저의 다른 언어 → 영어 순서로 정합니다. 중국어는 브라우저 언어가 zh-TW·zh-HK·zh-MO·zh-Hant 이면 번체(zt), 나머지는 간체(zh)입니다. 영어 주소로 들어왔는데 정해진 언어가 영어가 아니면 그 언어 주소(`/ko/…`)로 넘어갑니다(`?lang=` 만 빼고 주소 뒤쪽은 그대로). 외부 서비스·IP 조회 없이 브라우저 안에서만 판단하고, 검색 로봇은 영어로 봅니다.
- 아랍어는 오른쪽→왼쪽(`dir="rtl"`)으로 배치됩니다. 숫자·그래프·수식 그림은 왼쪽→오른쪽 그대로입니다.
- 번역은 미리 만들어 파일에 넣어 둔 고정 글입니다. 사이트 안에서 자동 번역이나 AI는 쓰지 않습니다.
- 그림 속 글자는 영어(또는 원래 글자) 그대로입니다.
- 예전 한국어 주소(`KO-About.html` 등)와 `MPT-English.html` 은 새 페이지로 넘겨주는 짧은 파일만 남아 있습니다. 예전 링크가 깨지지 않게 지우지 않습니다.

## 새 페이지 만들기

1. `_src/` 폴더에서 모양이 비슷한 기존 페이지 `.html` 을 복사해서 새 이름으로 저장합니다. (예: `_src/New-Tool.html`)
2. 맨 위 `data-title-en`, `data-title-ko`(다른 언어 `data-title-zh` 등), `<meta name="menu-here">` 를 새 페이지에 맞게 바꾸고, `_common/seo.txt` 에 `[New-Tool.html]` 설명을 추가합니다. (제목·canonical·공유 태그는 build.py가 채웁니다)
3. `<!-- 본문 시작 -->` ~ `<!-- 본문 끝 -->` 사이의 글·그림을 바꿉니다. 카드 하나는 `<section class="card sec" id="이름">` 이고, 왼쪽 목차(`.toc`, 휴대폰은 `.mtoc`)에 `#이름` 링크를 넣습니다.
4. 메뉴에 넣으려면 `_common/menu-en.txt`, `menu-ko.txt` 와 다른 언어 메뉴 파일(`menu-zh.txt` 등)에 한 줄씩 추가하고 `python build.py` 를 실행합니다.

## 올리기

`_src/` 를 고쳤으면 `python build.py` 를 실행해, 함께 바뀐 영어 페이지와 언어 폴더까지 모두 커밋합니다.
GitHub Desktop에서 바뀐 파일을 확인하고 커밋한 뒤 Push origin 을 누릅니다.
1~2분 뒤 www.leesunghyung.com 에 반영됩니다.

## 기타 폴더

- `_src/`, `_common/` : 원본 페이지와 메뉴·검색 정보. 밑줄로 시작해서 웹사이트에는 올라가지 않습니다.
- `_config.yml` : GitHub Pages가 README.md, build.py 를 웹사이트에 올리지 않게 하는 설정입니다.
