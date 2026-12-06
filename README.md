# leesunghyung.com

개인 홈페이지 원본 파일입니다.
`main` 브랜치에 올리면 GitHub Pages가 바로 www.leesunghyung.com 에 반영합니다. (`CNAME` 파일은 지우면 안 됩니다)

예전에는 Nicepage에서 만들어 내보냈지만, 이제는 이 파일들을 직접 고쳐서 관리합니다.

## 어느 파일을 고치면 되나

| 고치고 싶은 것 | 고칠 파일 | 그다음 |
|---|---|---|
| 메뉴 항목 추가·이름 변경 (영어) | `_common/menu-en.txt` | `python build.py` |
| 메뉴 항목 추가·이름 변경 (한국어) | `_common/menu-ko.txt` | `python build.py` |
| 머리글 (로고, EN \| 한국어) | `_common/header.html` | `python build.py` |
| 바닥글 (Infomation, 메일, 저작권) | `_common/footer.html` | `python build.py` |
| 모든 페이지 공통 `<head>` (CSS·스크립트 불러오기) | `_common/head.html` | `python build.py` |
| 머리글·바닥글 모양, 사이트 전체에 적용할 CSS | `site.css` | 바로 반영 |
| 모든 페이지 공통 스크립트 (한국어 로고 링크, 카드 휠 넘김) | `site.js` | 바로 반영 |
| 한 페이지의 글·그림 | 그 페이지 `.html` (예: `About.html`, `KO-About.html`) | 바로 반영 |
| 한 페이지의 배치·글자 크기 | 그 페이지 `.css` (예: `About.css`) | 바로 반영 |
| 그림 파일 | `images/` 폴더에 넣고 `.html`에서 `images/파일이름` 으로 연결 | 바로 반영 |
| 용접 계산기 웹앱 | `tools/weld-moi-calculator.html` | 바로 반영 |

`nicepage.css`, `nicepage.js`, `jquery.js` 는 Nicepage 기본 틀입니다. 고치지 않습니다.

## build.py 쓰는 법

저장소 폴더에서 명령 프롬프트를 열고 아래 한 줄을 실행합니다.

```
python build.py
```

- `_common` 폴더의 공통 부분을 모든 페이지에 똑같이 넣어줍니다.
- 끝나면 깨진 링크나 없는 그림이 있는지 검사해서 알려줍니다.
- 파이썬 기본 기능만 씁니다. 따로 설치할 것은 없습니다.

각 페이지 안의 `<!-- [공통 ... 시작] -->` ~ `<!-- [공통 ... 끝] -->` 사이는 build.py가 덮어쓰는 자리입니다.
이 사이를 페이지에서 직접 고치면 다음 실행 때 지워지니, 꼭 `_common` 폴더 쪽을 고칩니다.

## 한국어·영어 페이지

- 영어 페이지: `About.html`, 한국어 페이지: `KO-About.html` 처럼 앞에 `KO-` 를 붙여 짝으로 둡니다.
  (예외: `Modern-Portfolio-Theory.html` 이 한국어판, `MPT-English.html` 이 영어판입니다)
- 한국어 페이지에는 블록 하나에 `ko-page` 클래스가 붙어 있습니다. 이 클래스가 있으면 한국어 메뉴가 보이고 로고가 한국어 홈으로 갑니다.
- 머리글에는 영어 메뉴와 한국어 메뉴가 둘 다 들어 있고, `site.css` 가 페이지에 맞는 쪽만 보여줍니다.

## 새 페이지 만들기

1. 모양이 비슷한 기존 페이지의 `.html` 과 `.css` 를 복사해서 새 이름으로 저장합니다. (예: `New-Tool.html`, `New-Tool.css`)
2. 새 `.html` 맨 위 `<title>` 과 `<!-- 이 페이지 전용 CSS -->` 아래 CSS 파일 이름을 새 이름으로 바꿉니다.
3. 본문 글·그림을 바꿉니다.
4. 메뉴에 넣으려면 `_common/menu-en.txt` (한국어면 `menu-ko.txt`) 에 한 줄 추가하고 `python build.py` 를 실행합니다.

## 홈 화면 (E안: 3D 내진시험장)

`index.html`(영어)과 `KO-Home.html`(한국어)은 다른 페이지와 달리 Nicepage 틀을 쓰지 않습니다.

| 고치고 싶은 것 | 고칠 파일 |
|---|---|
| 홈 문구 (제목, 설명, 버튼 이름) | `index.html`, `KO-Home.html` |
| 홈 모양 (배치, 색, 휴대폰 화면) | `home/home.css` |
| 홈 동작 (프로젝트 목록, 검색, 시험 단계 글) | `home/home.js` |
| 3D 시험장 장면·애니메이션 | `home/lab.js` |
| 가진 기록 (FRS 페이지 3층 건물 예제 Roof FRS에 맞춘 인공지진파) | `home/frs_record.js` |

- 홈 상단 메뉴도 `_common/menu-en.txt`, `menu-ko.txt` 에서 만들어집니다. 메뉴를 고친 뒤 `python build.py` 를 실행하면 홈에도 반영됩니다.
- 3D는 브라우저 안에서 Three.js(`home/three.min.js`, MIT 라이선스)로 그립니다. 진동 응답은 Newmark 적분으로 직접 계산하며, 외부 서버나 AI를 쓰지 않습니다.
- 3D가 안 되는 브라우저에서는 `images/home/lab-still.jpg` 정지 화면이 대신 보입니다.

## 올리기

GitHub Desktop에서 바뀐 파일을 확인하고 커밋한 뒤 Push origin 을 누릅니다.
1~2분 뒤 www.leesunghyung.com 에 반영됩니다.

## 기타 폴더

- `_unused-images/` : 지금 어느 페이지에서도 쓰지 않는 예전 그림 보관용입니다. 웹사이트에는 올라가지 않습니다.
- `_config.yml` : GitHub Pages가 README.md, build.py 를 웹사이트에 올리지 않게 하는 설정입니다.
