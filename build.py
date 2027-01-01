# -*- coding: utf-8 -*-
"""
leesunghyung.com 메뉴 반영 + 링크 검사 스크립트

사용법 (Windows):  저장소 폴더에서  python build.py
  - _common/menu-en.txt, menu-ko.txt, menu-zh.txt … (14개 언어) 로 모든 페이지의 상단 메뉴(PC 드롭다운 + 휴대폰 ☰ 시트)를 똑같이 넣습니다.
    메뉴 파일이 없는 언어는 건너뜁니다(그 언어에선 영어 메뉴가 보임).
  - home/ 폴더 파일(js·css) 주소 끝에 ?v=지문 을 붙여 휴대폰 캐시에 예전 파일이 남지 않게 합니다.
  - _common/seo.txt 로 페이지마다 검색·공유 정보(제목, 설명, 공유 미리보기 그림)와 방문자 수 집계(GoatCounter) 스크립트를 <head>에 넣고 sitemap.xml 을 만듭니다.
  - 원본은 _src/ 폴더의 .html 입니다(한 파일에 14개 언어 글이 같이 있음). 글은 여기만 고칩니다.
    이 원본으로 영어 페이지(맨 위 폴더)와 13개 언어 페이지(/ko/, /ja/ … 폴더)를 만듭니다. 페이지마다 그 언어 글만 들어갑니다. 만들어진 페이지는 직접 고치지 마세요.
  - 끝나면 깨진 링크·없는 이미지가 있는지 검사해서 알려줍니다.
  - 파이썬 기본 기능만 씁니다(설치할 것 없음). 인터넷·AI 사용 안 함.

페이지 안에서 <!-- [홈 메뉴 시작] --> ~ <!-- [홈 메뉴 끝] -->, <!-- [검색·공유 시작] --> ~ <!-- [검색·공유 끝] --> 사이는
이 스크립트가 덮어씁니다. 그 사이는 직접 고치지 마세요.
"""
import os, re, sys, glob, html, hashlib, json, datetime
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.abspath(__file__))
COMMON = os.path.join(ROOT, "_common")
SRC = os.path.join(ROOT, "_src")   # 원본 페이지(모든 언어). 밑줄로 시작하는 폴더라 웹사이트에는 올라가지 않음
LANGS = ["en", "ko", "zh", "ja", "es", "fr", "de", "vi", "hi", "ar", "bn", "id", "ms", "zt"]   # 사이트 언어 (en 이 기본, ar 은 오른쪽→왼쪽)
# E안 스타일 페이지(홈·내부 페이지)는 [홈 메뉴] 칸만 채웁니다. 모든 언어 메뉴를 다 넣고 언어 드롭다운으로 하나만 보임
# 지금 페이지는 <meta name="menu-here" content="파일이름"> 으로 알려줌 (계산과정 페이지는 부모 도구 이름)

# ── 0. 캐시 깨기: home/ 파일 주소 끝에 ?v=내용지문 을 붙임 ─────────────
# 파일 내용이 바뀌면 지문도 바뀌어서, 휴대폰·브라우저가 예전 파일을 붙잡고 있지 않고 새로 받습니다.
def file_ver(rel):
    full = os.path.join(ROOT, rel)
    return hashlib.sha1(open(full, "rb").read()).hexdigest()[:8] if os.path.isfile(full) else None

def add_versions(text, base=""):
    def sub(m):
        v = file_ver(os.path.normpath(os.path.join(base, m.group(2))))
        return m.group(1) + m.group(2) + (f"?v={v}" if v else "") + m.group(4)
    text = re.sub(r'((?:src|href)=")(home/[^"?#]+)(\?v=[^"]*)?(")', sub, text)
    return text

def version_css():
    for c in glob.glob(os.path.join(ROOT, "home", "*.css")):
        old = open(c, encoding="utf-8", newline="").read()
        new = re.sub(r'(url\()(\.\./images/[^)?"\']+)(\?v=[^)"\']*)?(\))',
                     lambda m: m.group(1) + m.group(2) + (f"?v={file_ver(os.path.normpath(os.path.join('home', m.group(2))))}" if file_ver(os.path.normpath(os.path.join('home', m.group(2)))) else "") + m.group(4), old)
        if new != old:
            open(c, "w", encoding="utf-8", newline="").write(new)

# ── 0-1. 잠시 뺀 페이지 (_common/seo.txt [사이트] off-pages) ─────────────
# 원본(_src/)과 메뉴 파일은 그대로 두고, 만들어지는 페이지에서만 뺍니다. off-pages 를 비우고 다시 실행하면 전부 되살아납니다.
OFF_PAGES = set()

def drop_off_buttons(text):
    """잠시 뺀 페이지로 가는 단추(<a class="btn …">)를 만들어지는 페이지에서 뺍니다. 원본에는 남아 있습니다."""
    for name in OFF_PAGES:
        text = re.sub(r'<a class="btn[^"]*" href="' + re.escape(name) + r'(?:#[^"]*)?">.*?</a>', "", text, flags=re.S)
    return text

def write_off_pages():
    """잠시 뺀 페이지의 주소(영어·언어 폴더)는 그 언어 홈으로 넘겨줌. 예전 링크나 검색으로 들어와도 빈 화면이 나오지 않게 함"""
    for name in sorted(OFF_PAGES):
        for l in LANGS:
            d = LANG_DIR[l] + "/" if l != "en" else ""
            new = (f'<!DOCTYPE html>\n<html lang="{HREFLANG[l]}"><head><meta charset="utf-8">\n<meta name="color-scheme" content="only light">\n'
                   f'<!-- 잠시 뺀 페이지입니다. 홈으로 넘겨줍니다. 되살리려면 _common/seo.txt 의 off-pages 에서 {name} 을 지우고 python build.py -->\n'
                   f'<title>Lee Sunghyung</title>\n<meta http-equiv="refresh" content="0; url=./">\n<link rel="canonical" href="{lang_url("index.html", l)}">\n'
                   f"<script>location.replace('./')</script>\n</head><body><a href=\"./\">Home</a></body></html>\n")
            out = os.path.join(ROOT, d, name)
            if not os.path.isfile(out) or open(out, encoding="utf-8", newline="").read() != new:
                open(out, "w", encoding="utf-8", newline="").write(new)
    if OFF_PAGES:
        print(f"잠시 뺀 페이지: {', '.join(sorted(OFF_PAGES))} (홈으로 넘겨줌)")

# ── 1. 메뉴 파일 읽기 (모든 언어 파일은 줄 수·링크가 영어 파일과 같아야 합니다) ─────────────────────────────────────────────
def read_menu(path):
    """menu-en.txt / menu-ko.txt 를 [(이름, 링크, [하위항목...]), ...] 로 읽습니다."""
    items = []
    for no, raw in enumerate(open(path, encoding="utf-8"), 1):
        line = raw.rstrip("\r\n")
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        is_child = line.lstrip().startswith("- ")
        text = line.strip()[2:] if is_child else line.strip()
        if "|" in text:
            name, href = [t.strip() for t in text.split("|", 1)]
        else:
            name, href = text.strip(), "#"
        if href in OFF_PAGES:      # 잠시 뺀 페이지는 메뉴·검색·홈 목록에서 빠짐
            continue
        if is_child:
            if not items:
                sys.exit(f"[오류] {os.path.basename(path)} {no}번째 줄: 하위 항목 위에 그룹이 없습니다.")
            items[-1][2].append((name, href))
        else:
            items.append((name, href, []))
    return items

def render_home_menu(items, lang, here="./"):
    """E안 상단 메뉴: PC는 드롭다운, 휴대폰은 ☰ 시트. 같은 메뉴 파일에서 만듭니다.
    here = 지금 페이지(메뉴에서 초록 LED·굵게 표시)"""
    esc = lambda x: html.escape(x, quote=False)
    nav, sheet = [f'<nav class="hnav l-{lang}">'], [f'<div class="l-{lang}">']
    for name, href, children in items:
        on = ' class="on"' if href == here else ''
        if children:
            cur = " cur" if any(h == here for _, h in children) else ""
            sub = "".join('<a href="' + html.escape(h) + '"' + (' class="on"' if h == here else '') + '>' + esc(n) + '</a>' for n, h in children)
            nav.append(f'<div class="dd{cur}"><button type="button">{esc(name)}</button><div class="pop">' + sub + '</div></div>')
            sheet.append(f'<div class="grp{cur}"><b>{esc(name)}</b>' + sub + '</div>')
        else:
            nav.append(f'<a href="{html.escape(href)}"{on}>{esc(name)}</a>')
            sheet.append(f'<a href="{html.escape(href)}"{on}>{esc(name)}</a>')
    return "".join(nav) + "</nav>", "".join(sheet) + "</div>"

# ── 2-1. 검색·공유 정보 (_common/seo.txt) ───────────────────────────
SITE = "https://www.leesunghyung.com/"

def read_seo(path):
    """seo.txt 를 {"사이트": {...}, "About.html": {"en":…, "ko":…}, …} 로 읽습니다."""
    data, cur = {}, None
    if not os.path.isfile(path):
        return data
    for no, raw in enumerate(open(path, encoding="utf-8"), 1):
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        m = re.match(r"^\[(.+)\]$", line)
        if m:
            cur = data.setdefault(m.group(1).strip(), {})
        elif "=" in line and cur is not None:
            k, v = line.split("=", 1)
            cur[k.strip()] = v.strip()
        else:
            sys.exit(f"[오류] seo.txt {no}번째 줄을 읽을 수 없습니다: {line}")
    return data

# ── 2-0. 언어별 주소 (검색 사이트가 언어마다 따로 찾을 수 있게) ─────────────
# 영어는 맨 위 폴더(지금 주소 그대로), 다른 언어는 언어 폴더: /ko/Floor-Response-Spectrum.html, /ja/ …
# 모두 build.py 가 원본(_src/ 폴더 .html)에서 통째로 만들어 덮어쓰므로 직접 고치지 마세요.
LANG_DIR = {"ko": "ko", "zh": "zh", "zt": "zh-tw", "ja": "ja", "es": "es", "fr": "fr", "de": "de", "vi": "vi",
            "hi": "hi", "ar": "ar", "bn": "bn", "id": "id", "ms": "ms"}
HREFLANG = {"en": "en", "ko": "ko", "zh": "zh-Hans", "zt": "zh-Hant", "ja": "ja", "es": "es", "fr": "fr", "de": "de",
            "vi": "vi", "hi": "hi", "ar": "ar", "bn": "bn", "id": "id", "ms": "ms"}
OG_LOCALE = {"en": "en_US", "ko": "ko_KR", "zh": "zh_CN", "zt": "zh_TW", "ja": "ja_JP", "es": "es_ES", "fr": "fr_FR",
             "de": "de_DE", "vi": "vi_VN", "hi": "hi_IN", "ar": "ar_AR", "bn": "bn_BD", "id": "id_ID", "ms": "ms_MY"}

def lang_url(name, lang="en"):
    """페이지의 언어별 전체 주소"""
    path = "" if name == "index.html" else name
    return SITE + (LANG_DIR[lang] + "/" if lang != "en" else "") + path

def read_i18n_seo():
    """_common/seo-i18n.json: 한국어·영어 외 12개 언어 설명(desc)과 홈 제목(title). 미리 번역해 둔 고정 문구"""
    import json
    f = os.path.join(COMMON, "seo-i18n.json")
    return json.load(open(f, encoding="utf-8")) if os.path.isfile(f) else {}

def home_titles():
    """홈 탭 제목: home/l10n.js 의 'Lee Sunghyung · Nuclear Equipment Seismic Qualification' 번역(화면에서 home.js 가 쓰는 것과 같게)"""
    key = "Lee Sunghyung · Nuclear Equipment Seismic Qualification"
    out = {"en": key, "ko": "이성형 · 원자력 기기 내진검증"}
    f = os.path.join(ROOT, "home", "l10n.js")
    if os.path.isfile(f):
        js = open(f, encoding="utf-8").read()
        for m in re.finditer(r"\n\s*(\w+): \{(.*)", js):
            t = re.search(re.escape('"' + key + '": "') + r'([^"]*)"', m.group(2))
            if t:
                out.setdefault(m.group(1), t.group(1))
    return out

def search_langs(seo):
    """검색·광고에 내보낼 언어 (_common/seo.txt [사이트] search-langs). 비우면 모든 언어"""
    want = seo.get("사이트", {}).get("search-langs", "").split()
    return [l for l in LANGS if l == "en" or not want or l in want]

def render_seo(name, text, seo, lang="en"):
    """<title>, 설명, canonical, 언어별 주소(hreflang), 공유 미리보기(og·twitter) 태그. 언어마다 그 언어 제목·설명만 넣습니다."""
    info, site = seo.get(name, {}), seo.get("사이트", {})
    a = lambda x: html.escape(x, quote=True)
    if name == "index.html":
        title = HOME_TITLES.get(lang) or HOME_TITLES["en"]
        og_title = title
    else:
        h = re.search(r'data-title-' + lang + r'="([^"]*)"', text) or re.search(r'data-title-en="([^"]*)"', text)
        title = html.unescape(h.group(1)) if h else name[:-5]
        og_title = re.sub(r" · (Lee Sunghyung|이성형)$", "", title)
    if lang in ("en", "ko"):
        desc = info.get(lang, "") or info.get("en", "")
    else:
        desc = I18N_SEO.get(lang, {}).get(name, {}).get("desc", "") or info.get("en", "")
    if not desc:
        print(f"  [경고] {name}: seo.txt 에 설명이 없습니다")
    img = "images/og/" + name[:-5] + ".jpg"
    if not os.path.isfile(os.path.join(ROOT, img)):
        img = "images/og/index.jpg"
    v = file_ver(img)
    img_url = SITE + img + (f"?v={v}" if v else "")
    url = lang_url(name, lang)
    out = [f"<title>{html.escape(title, quote=False)}</title>",
           f'<meta name="description" content="{a(desc)}">',
           f'<link rel="canonical" href="{url}">']
    # 언어별 주소: 같은 글의 다른 언어 판을 검색 사이트에 알려줌 (언어 메뉴도 이 목록으로 해당 주소로 이동)
    # search-langs 에 없는 언어는 hreflang 없이 넣음 (언어 메뉴가 주소를 찾는 데만 씀)
    shown = search_langs(seo)
    if lang not in shown:
        out.append('<meta name="robots" content="noindex, follow">')
    out.append("".join('<link rel="alternate" ' + (f'hreflang="{HREFLANG[l]}" ' if l in shown else "") + f'data-l="{l}" href="{lang_url(name, l)}">' for l in LANG_ORDER if l in LANGS)
               + f'<link rel="alternate" hreflang="x-default" href="{lang_url(name)}">')
    out += [f'<meta property="og:type" content="{"website" if name == "index.html" else "article"}">',
           '<meta property="og:site_name" content="Lee Sunghyung · 이성형">',
           f'<meta property="og:title" content="{a(og_title)}">',
           f'<meta property="og:description" content="{a(desc)}">',
           f'<meta property="og:url" content="{url}">',
           f'<meta property="og:image" content="{img_url}">',
           '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
           f'<meta property="og:image:alt" content="{a(og_title)}">',
           f'<meta property="og:locale" content="{OG_LOCALE[lang]}">' + "".join(f'<meta property="og:locale:alternate" content="{OG_LOCALE[l]}">' for l in LANG_ORDER if l in LANGS and l != lang),
           '<meta name="twitter:card" content="summary_large_image">']
    if site.get("goatcounter"):
        # 방문자 수 집계 (GoatCounter). 쿠키를 쓰지 않고, canonical 주소(언어별 주소) 단위로 집계됩니다
        out.append(f'<script data-goatcounter="https://{a(site["goatcounter"])}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>')
        out.append('<script src="home/visits.js" defer></script>')   # 바닥글에 오늘·전체 방문자 수 표시
    if site.get("adsense") and lang in shown:
        # 구글 애드센스(광고). 게시자 ID(ca-pub-숫자)만 넣으면 모든 페이지에 소유권 표시와 광고 코드가 들어갑니다.
        # 이 코드만으로는 광고가 보이지 않습니다. 광고는 애드센스 화면의 '광고 단위'를 페이지에 넣거나 '자동 광고'를 켤 때만 나옵니다
        pub = a(site["adsense"])
        out.append(f'<meta name="google-adsense-account" content="{pub}">')
        out.append(f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={pub}" crossorigin="anonymous"></script>')
    if name == "index.html" and lang == "en":
        if site.get("google"):
            out.append(f'<meta name="google-site-verification" content="{a(site["google"])}">')
        if site.get("naver"):
            out.append(f'<meta name="naver-site-verification" content="{a(site["naver"])}">')
        if site.get("bing"):
            out.append(f'<meta name="msvalidate.01" content="{a(site["bing"])}">')
    if name == "index.html":
        out.append('<script type="application/ld+json">{"@context":"https://schema.org","@graph":['
                   '{"@type":"WebSite","name":"Lee Sunghyung","alternateName":"이성형","url":"' + SITE + '","inLanguage":' + json_list([HREFLANG[l] for l in LANG_ORDER if l in LANGS]) + '},'
                   '{"@type":"Person","name":"Lee Sunghyung","alternateName":"이성형","url":"' + SITE + '",'
                   '"jobTitle":"Seismic Qualification Engineer","knowsAbout":["Seismic qualification of nuclear equipment","Floor response spectrum","ANSYS","Python"],'
                   '"sameAs":["https://github.com/Mandylee05"]}]}</script>')
    return "\n" + "\n".join(out) + "\n"

HOME_TITLES, I18N_SEO = {}, {}

def json_list(xs):
    import json
    return json.dumps(xs, ensure_ascii=False)

SEO_START = "<!-- [검색·공유 시작] 이 사이는 _common/seo.txt 로 build.py 가 자동으로 채웁니다. 직접 고치지 마세요 -->"
SEO_END = "<!-- [검색·공유 끝] -->"

def apply_seo(text, name, seo):
    if "[검색·공유 시작]" not in text:
        # 처음 한 번: 예전 제목·설명·og·canonical 태그를 걷어내고 그 자리에 칸을 만듭니다
        m = re.search(r"<title>.*?</title>\n?", text, re.S)
        if not m:
            print(f"  [경고] {name}: <title> 이 없어 검색·공유 정보를 건너뜀")
            return text
        text = text[:m.start()] + SEO_START + "\n" + SEO_END + "\n" + text[m.end():]
        text = re.sub(r'<meta (?:name="description"|property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\n?', "", text)
        text = re.sub(r'<link rel="canonical"[^>]*>\n?', "", text)
    return replace_region(text, "검색·공유", render_seo(name, text, seo), name)

# ── 2-3. 본문 끝 광고 칸 (구글 애드센스) ───────────────────────────
AD_START = "<!-- [광고 시작] 이 사이는 _common/seo.txt 의 adsense-slot 으로 build.py 가 자동으로 채웁니다. 직접 고치지 마세요 -->"
AD_END = "<!-- [광고 끝] -->"
AD_LABEL = {"en": "Advertisement", "ko": "광고", "zh": "广告", "ja": "広告", "es": "Publicidad", "fr": "Publicité",
            "de": "Anzeige", "vi": "Quảng cáo", "hi": "विज्ञापन", "ar": "إعلان",
            "bn": "বিজ্ঞাপন", "id": "Iklan", "ms": "Iklan", "zt": "廣告"}

def apply_ad(text, name, seo):
    """내부 페이지 본문 맨 끝에 애드센스 광고 단위 하나를 넣습니다.
    - '다음' 버튼 줄(.cta)이 있으면 그 위, 프로그램 페이지처럼 '자세한 설명 보기'(접힌 details)로 끝나면 그 아래, 아니면 본문 맨 끝
    - seo.txt [사이트] adsense-slot 이 비었거나, adsense-skip 에 적힌 페이지, 홈(index.html)은 칸을 넣지 않습니다
    - 실행할 때마다 예전 칸을 지우고 다시 넣으므로 여러 번 실행해도 같습니다"""
    site = seo.get("사이트", {})
    pub, slot = site.get("adsense", ""), site.get("adsense-slot", "")
    skip = set(site.get("adsense-skip", "").split()) | {"index.html"}
    text = re.sub(r"<!-- \[광고 시작\][^>]*-->.*?<!-- \[광고 끝\] -->\n?", "", text, flags=re.S)
    if not (pub and slot and name not in skip):
        return text
    m = re.search(r"<!-- 본문 끝 -->", text)
    if not m:
        return text
    body_end = m.start()
    a_end = text.rfind("</article>", 0, body_end)
    if a_end < 0:
        print(f"  [경고] {name}: 본문에 </article> 이 없어 광고 칸을 건너뜀")
        return text
    d_end = text.rfind("</details>", 0, body_end)
    if d_end > a_end:                       # 접힌 '자세한 설명' 아래 (접힌 칸 안에 넣으면 광고 폭이 0이 됨)
        at = d_end + len("</details>")
        at = at + 1 if text[at:at + 1] == "\n" else at
    else:
        cta = text.rfind('<div class="cta">', 0, a_end)
        at = cta if cta > text.rfind("</section>", 0, a_end) else a_end
    a = lambda x: html.escape(x, quote=True)
    label = "".join(f'<span class="l-{l}">{AD_LABEL[l]}</span>' for l in LANGS)
    ad = (AD_START + f'\n<aside class="adwrap"><span class="adlb">{label}</span>'
          f'<ins class="adsbygoogle" style="display:block" data-ad-client="{a(pub)}" data-ad-slot="{a(slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins>'
          '<script>(adsbygoogle = window.adsbygoogle || []).push({});</script></aside>\n' + AD_END + "\n")
    return text[:at] + ad + text[at:]

# ── 2-3-0. 제목 아래 수정일 한 줄 ───────────────────────────
UPD_START = "<!-- [수정일 시작] 이 사이는 build.py 가 자동으로 채웁니다. 날짜는 _common/dates.json 에 있습니다 -->"
UPD_END = "<!-- [수정일 끝] -->"
UPD_LABEL = {"en": "Updated {}", "ko": "{} 수정", "zh": "更新于 {}", "zt": "更新於 {}", "ja": "{} 更新", "es": "Actualizado: {}",
             "fr": "Mis à jour : {}", "de": "Aktualisiert: {}", "vi": "Cập nhật: {}", "hi": "अपडेट: {}", "ar": "آخر تحديث: {}",
             "bn": "হালনাগাদ: {}", "id": "Diperbarui: {}", "ms": "Dikemas kini: {}"}
DATES = os.path.join(COMMON, "dates.json")

def body_hash(text):
    """본문의 영어·한국어 글 지문. 메뉴·광고·이동 단추·태그 모양이 바뀌는 것은 글이 바뀐 것으로 보지 않습니다."""
    m = re.search(r"<!-- 본문 시작 -->(.*?)<!-- 본문 끝 -->", text, re.S)
    t = re.sub(r"<!-- \[(광고|주차 카드|수정일) 시작\].*?<!-- \[\1 끝\] -->", "", m.group(1) if m else "", flags=re.S)
    t = re.sub(r"<!--.*?-->|<(script|style)\b.*?</\1>", "", t, flags=re.S)
    t = re.sub(r'<div class="(?:crumb|hbtn|cta)">.*?</div>', "", t, flags=re.S)
    words = [re.sub(r"\s+", "", re.sub(r"<[^>]+>", "", keep_one_lang(t, l))) for l in ("en", "ko")]
    return hashlib.md5("\n".join(words).encode("utf-8")).hexdigest()[:12]

def apply_updated(text, name, seo, dates):
    """제목(h1) 바로 아래에 글을 마지막으로 고친 날을 넣습니다.
    - 본문 글이 지난번과 달라졌으면 그 페이지 날짜를 오늘(한국 시간)로 바꾸고, 같으면 그대로 둡니다
    - 홈과 seo.txt [사이트] date-skip 에 적은 페이지는 넣지 않습니다"""
    text = re.sub(r"<!-- \[수정일 시작\][^>]*-->.*?<!-- \[수정일 끝\] -->", "", text, flags=re.S)
    if name == "index.html" or name in seo.get("사이트", {}).get("date-skip", "").split():
        dates.pop(name, None)
        return text
    h1 = re.search(r'<section class="hero3">.*?</h1>', text, re.S)
    if not h1:
        print(f"  [경고] {name}: 제목(.hero3 h1)이 없어 수정일을 건너뜀")
        return text
    now = body_hash(text)
    if dates.get(name, {}).get("text") != now:
        day = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d")
        dates[name] = {"date": day, "text": now}
    d = dates[name]["date"]
    day = f'<time datetime="{d}" dir="ltr">{d}</time>'
    line = "".join(f'<span class="l-{l}">{UPD_LABEL[l].format(day)}</span>' for l in LANGS)
    return text[:h1.end()] + UPD_START + f'<p class="upd">{line}</p>' + UPD_END + text[h1.end():]

# ── 2-3-1. 교육 페이지 끝 주차 카드 (다른 주차로 이어 보기) ─────────────
def render_weeks(name):
    """메뉴 파일에서 ANSYS-Training-Week*.html 이 들어 있는 그룹을 찾아 카드로 만듭니다. 그림은 home/edu-guide.js 가 채웁니다."""
    esc = lambda x: html.escape(x, quote=False)
    menus = {}
    for l in LANGS:
        for title, _, children in read_menu(os.path.join(COMMON, f"menu-{l}.txt")):
            if any(h.startswith("ANSYS-Training-Week") for _, h in children):
                menus[l] = (title, children)
    span = lambda pick: "".join(f'<span class="l-{l}">{esc(pick(menus[l]))}</span>' for l in LANGS if l in menus)
    cards = ""
    for i, (_, href) in enumerate(menus["en"][1]):
        m = re.match(r"ANSYS-Training-Week(\d+)\.html$", href)
        if m:
            now = ' class="now" aria-current="page"' if href == name else ""
            cards += f'<li><a href="{href}"{now}><span class="pic" data-w="{m.group(1)}"></span><span class="tx">{span(lambda t: t[1][i][0])}</span></a></li>'
    return f'\n<section class="wks"><h2>{span(lambda t: t[0])}</h2><ol>{cards}</ol></section>\n'

# ── 2-3-2. 홈 아래 자료 목록 (메뉴 그룹 → 그림, 메뉴 이름, 그 페이지 소개글 앞 두 문장) ─────────────
# 글은 따로 쓰지 않습니다. 이름은 _common/menu-*.txt, 소개글은 각 페이지에서 가져오므로 그쪽을 고치고 build.py 를 실행하면 함께 바뀝니다.
#   소개글 = <p class="lead">. 다른 문단을 쓰려면 그 <p> 에 data-intro 를 붙입니다(여러 개면 이어 붙임).
#   그림   = images/list/페이지이름.jpg (560×350). 그림이 없는 페이지는 목록에서 빠집니다.
_SENT_END = re.compile(r'(?<=[.?!])(?=\s)|(?<=[^\W\d_)][.?!])(?=[A-Z가-힣])|(?<=\)[.?!])(?=[A-Z가-힣])|(?<=[。？！।])|(?<=؟)(?=\s)')

def intro_text(name, count=2):
    """페이지 소개글의 앞 문장 count 개를 언어별로 {언어: 글}"""
    text = open(os.path.join(SRC, name), encoding="utf-8").read()
    ps = re.findall(r'<p\b[^>]*\bdata-intro\b[^>]*>(.*?)</p>', text, re.S) or re.findall(r'<p class="lead">(.*?)</p>', text, re.S)[:1]
    out = {}
    for l in LANGS:
        got = [m.group(1) for m in (re.search(rf'<span class="l-{l}">(.*?)</span>(?=\s*(?:<span class="l-|$))', p, re.S) for p in ps) if m]
        if len(got) < len(ps) or not got:
            continue
        plain = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", re.sub(r"(?:<br\s*/?>)+", " ", " ".join(got))))).strip()
        parts = [x.strip() for x in _SENT_END.split(plain) if x.strip()]
        out[l] = ("" if l in ("zh", "zt", "ja") else " ").join(parts[:count])
    return out

def render_home_list():
    esc = lambda x: html.escape(x, quote=False)
    menus = {l: read_menu(os.path.join(COMMON, f"menu-{l}.txt")) for l in LANGS}
    span = lambda d: "".join(f'<span class="l-{l}">{esc(d[l])}</span>' for l in LANGS if l in d)
    out = ""
    for g, (_, top, children) in enumerate(menus["en"]):
        cards = ""
        for i, (_, href) in enumerate(children or [("", top)]):   # 하위 항목이 없는 메뉴(예: ANSYS 스크립트)는 그 페이지 하나를 카드로
            pic = f"images/list/{href[:-5]}.jpg"
            if not os.path.isfile(os.path.join(ROOT, pic)):
                continue
            cards += (f'<a href="{href}"><img src="{pic}" alt="" loading="lazy" width="560" height="350"><span class="tx"><b>'
                      + span({l: menus[l][g][2][i][0] if children else menus[l][g][0] for l in LANGS}) + '</b><span class="ds">' + span(intro_text(href)) + "</span></span></a>\n")
        if cards:
            out += f'<section><h2>{span({l: menus[l][g][0] for l in LANGS})}</h2><div>\n{cards}</div></section>\n'
    return f'\n<main class="hlist">\n{out}</main>\n'

# ── 2-4. 언어 고르기 칸(드롭다운)과 처음 언어 정하기 스크립트 ─────────────
# 언어를 더하거나 빼려면 위 LANGS 와 아래 LANG_NAMES 만 고치고 python build.py 를 실행합니다.
LANG_NAMES = {"en": "English", "ko": "한국어", "zh": "简体中文", "zt": "繁體中文", "ja": "日本語", "es": "Español", "fr": "Français",
              "de": "Deutsch", "vi": "Tiếng Việt", "id": "Bahasa Indonesia", "ms": "Bahasa Melayu",
              "hi": "हिन्दी", "bn": "বাংলা", "ar": "العربية"}
LANG_BADGE = {"zh": "简", "zt": "繁"}   # 배지 글자 (없으면 언어 코드 대문자)
LANG_ORDER = ["en", "ko", "zh", "zt", "ja", "es", "fr", "de", "vi", "id", "ms", "hi", "bn", "ar"]   # 메뉴에 보이는 순서
# 브라우저 언어가 영어이거나 사이트에 없는 언어일 때, 시간대(나라)로 고르는 언어. 외부 서비스 없이 브라우저 안에서만 판단
LANG_TZ = {"Asia/Dhaka": "bn", "Asia/Jakarta": "id", "Asia/Pontianak": "id", "Asia/Makassar": "id", "Asia/Jayapura": "id",
           "Asia/Kuala_Lumpur": "ms", "Asia/Kuching": "ms"}
GLOBE = ('<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path d="M1.8 8h12.4M8 1.8c1.8 1.9 2.6 3.9 2.6 6.2S9.8 12.3 8 14.2'
         'M8 1.8C6.2 3.7 5.4 5.7 5.4 8s.8 4.3 2.6 6.2"/></svg>')

def render_lang_picker():
    items = "".join(f'<button type="button" role="menuitemradio" data-l="{l}" lang="{l}"><span class="lc" aria-hidden="true">{LANG_BADGE.get(l, l.upper())}</span>'
                    f'<span class="ln">{LANG_NAMES[l]}</span></button>' for l in LANG_ORDER if l in LANGS)
    return (f'<div class="lang" id="lang"><button type="button" class="lcur" aria-haspopup="true" aria-expanded="false" aria-label="Language">'
            f'{GLOBE}<b></b><i aria-hidden="true">▾</i></button><div class="lpop" role="menu">{items}</div></div>')

def render_lang_boot(name):
    """영어 페이지: 처음 언어를 정해서, 영어가 아니면 그 언어 주소(/ko/ 등)로 넘김. 페이지에는 영어 글만 있음.
    넘길 때 ?lang= 만 빼고 나머지 주소(#위치, 광고·유입 표시)는 그대로 두고, 처음 들어온 경로는 방문 집계가 쓰도록 언어 페이지에 전해 줌"""
    import json
    page = "" if name == "index.html" else name
    js = ("(function(){var L=" + json.dumps(LANGS) + ",Z=" + json.dumps(LANG_TZ) + ",D=" + json.dumps(LANG_DIR) + ",h=document.documentElement,l=null,n,f,z='',i,c,q='';"
          "function C(s){s=(s||'').toLowerCase();return /^zh-(tw|hk|mo|hant)/.test(s)?'zt':s.slice(0,2)}"
          "try{l=C(new URLSearchParams(location.search).get('lang')||localStorage.getItem('langPick')||'')}catch(e){}"
          "if(L.indexOf(l)<0){l=null;n=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];"
          "f=C(n[0]);if(f!=='en'&&L.indexOf(f)>=0)l=f;"
          "if(!l){try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}l=Z[z]||null}"
          "if(!l)for(i=0;i<n.length;i++){c=C(n[i]);if(L.indexOf(c)>=0){l=c;break}}"
          "if(!l)l='en'}"
          "if(l==='en')return;"
          # 여기부터는 다른 언어 주소로 넘어가는 경우: 영어 글이 잠깐 보이거나, 방문·광고가 두 번 세어지지 않게 함
          "h.style.visibility='hidden';setTimeout(function(){h.style.visibility=''},3000);"
          "window.goatcounter={no_onload:true};(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;"
          "try{q=new URLSearchParams(location.search);q.delete('lang');q=q.toString();q=q?'?'+q:''}catch(e){}"
          "window.name='langRef:'+document.referrer;"      # 브라우저에 저장하지 않고 이 탭 안에서만 넘김 (언어 페이지가 읽고 바로 지움)
          "location.replace(D[l]+'/" + page + "'+q+location.hash)})();")
    return ("<script>/* 언어: 주소 ?lang=xx → 메뉴에서 직접 고른 언어 → 브라우저 첫 언어(영어 아닐 때) → 시간대로 본 나라(방글라데시·인도네시아·말레이시아)"
            " → 브라우저 다른 언어 → 영어. 중국어는 zh-TW·HK·MO·Hant 이면 번체(zt). 영어가 아니면 그 언어 주소로 넘김. build.py 가 LANGS 로 만듭니다 */" + js + "</script>")

def apply_lang(text, name):
    text, n1 = re.subn(r'<div class="lang" id="lang">.*?</div></div>', lambda m: render_lang_picker(), text, count=1, flags=re.S)
    text, n2 = re.subn(r'<script>/\* 언어: [^\n]*?</script>', lambda m: render_lang_boot(name), text, count=1)
    if not (n1 and n2):
        print(f"  [경고] {name}: 언어 칸({n1})·언어 스크립트({n2})를 못 찾음")
    return text

# ── 2-5. 원본(_src/)에서 언어별 페이지 만들기 (영어 = 맨 위 폴더, 나머지 = /ko/…, /ja/… ) ───────────────────────────
def render_lang_boot_fixed(lang):
    """언어 폴더 사본: 주소의 언어로 고정 (검색에서 들어온 사람·검색 로봇 모두 그 언어로 봄).
    영어 주소에서 넘어온 방문이면 처음 들어온 경로(langRef, 직접 들어왔으면 빈칸)를 방문 집계(GoatCounter)에 알려 줌"""
    t = ("var t=h.getAttribute('data-title-" + lang + "');if(t)document.title=t;"
         "if(window.name.indexOf('langRef:')===0){if(document.referrer.indexOf(location.origin+'/')===0)window.goatcounter={referrer:window.name.slice(8)};window.name=''}")
    return ("<script>/* 언어: 이 페이지는 언어 폴더 사본이라 언어가 정해져 있습니다. build.py 가 만듭니다 */"
            "(function(){var h=document.documentElement;h.lang='" + lang + "';h.dir='" + ("rtl" if lang == "ar" else "ltr") + "';" + t + "})();</script>")

_LANG_CLASS = re.compile(r'\bclass="([^"]*)"')
_VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

def _lang_elements(text):
    """class 에 l-xx 가 붙은 요소의 (시작, 끝, 언어 집합) 목록. 다른 l-xx 요소 안에 든 것은 빼고 바깥 것만.
    script·style·주석 안은 보지 않습니다."""
    # 태그를 앞에서부터 한 번만 훑으며 태그 이름별 깊이를 셉니다 (같은 이름의 닫는 태그로 짝을 찾음)
    tok = re.compile(r'<!--.*?-->|<(script|style)\b.*?</\1\s*>|<(/?)([a-zA-Z][\w-]*)\b([^>]*)>', re.S)
    lang_re = re.compile(r'\bl-(' + "|".join(LANGS) + r')\b')
    out, depth, cur = [], {}, None   # cur = (태그, 시작, 언어 집합, 그 태그 깊이)
    for m in tok.finditer(text):
        tag = m.group(3)
        if not tag:
            continue               # 주석·script·style
        tag = tag.lower()
        attrs = m.group(4)
        if m.group(2):             # 닫는 태그
            d = depth.get(tag, 0)
            if cur and cur[0] == tag and cur[3] == d:
                out.append((cur[1], m.end(), cur[2])); cur = None
            depth[tag] = max(d - 1, 0)
            continue
        if attrs.rstrip().endswith("/") or tag in _VOID:
            c = _LANG_CLASS.search(attrs) if cur is None else None      # 닫는 태그가 없는 것: <img class="l-ko" …> 처럼 언어별 그림
            ls = set(lang_re.findall(c.group(1))) if c else None
            if ls:
                out.append((m.start(), m.end(), ls))
            continue
        depth[tag] = depth.get(tag, 0) + 1
        if cur is None:
            c = _LANG_CLASS.search(attrs)
            if c:
                ls = set(lang_re.findall(c.group(1)))
                if ls:
                    cur = (tag, m.start(), ls, depth[tag])
    return out

def keep_one_lang(text, lang):
    """그 언어 글만 남깁니다(검색 로봇이 언어마다 다른 페이지로 보도록).
    나란히 붙은 l-en·l-ko·l-zh… 묶음에서 그 언어 것만 남기고, 그 언어 번역이 없는 묶음은 영어(l-en)를 남겨 .fb 로 보이게 합니다.
    원본(_src/)은 그대로 둡니다."""
    for _ in range(6):             # 안쪽에 든 묶음까지 차례로 정리 (바뀐 것이 없으면 끝)
        els = _lang_elements(text)
        if not els:
            break
        groups, cur = [], [els[0]]
        for e in els[1:]:
            if text[cur[-1][1]:e[0]].strip() == "":
                cur.append(e)
            else:
                groups.append(cur); cur = [e]
        groups.append(cur)
        cuts = []                  # (시작, 끝, 바꿀 글)
        for g in groups:
            has = any(lang in e[2] for e in g)
            for s, t, ls in g:
                if lang in ls:
                    continue
                if not has and "en" in ls:
                    head = text[s:text.index(">", s) + 1]
                    if not re.search(r'\bclass="[^"]*\bfb\b', head):
                        cuts.append((s, s + len(head), _LANG_CLASS.sub(lambda m: f'class="{m.group(1)} fb"', head, count=1)))
                    continue
                cuts.append((s, t, ""))
        if not cuts:
            break
        parts, last = [], 0
        for s, t, rep in sorted(cuts):
            parts += [text[last:s], rep]; last = t
        text = "".join(parts) + text[last:]
    return text

def make_copy(text, name, lang, seo, page_names):
    """원본에서 언어 폴더 페이지를 만듭니다.
    - 그 언어 글만 남김(keep_one_lang). 원본에는 모든 언어가 들어 있지만, 언어마다 같은 글이 다 들어 있으면 구글이 중복 페이지로 봅니다
    - <base href="../"> 로 그림·스크립트·웹앱 주소는 맨 위 폴더 것을 그대로 씀
    - 사이트 안 페이지 링크(메뉴·다음 버튼 등)는 같은 언어 폴더로, 페이지 안 #목차 링크는 이 페이지로"""
    d = LANG_DIR[lang] + "/"
    here = d + ("" if name == "index.html" else name)
    text = drop_off_buttons(keep_one_lang(text, lang))
    if lang not in search_langs(seo):   # 검색에 내보내지 않는 언어에는 광고도 넣지 않음
        text = re.sub(r"<!-- \[광고 시작\][^>]*-->.*?<!-- \[광고 끝\] -->\n?", "", text, flags=re.S)
    text = re.sub(r'<html lang="en"', f'<html lang="{lang}"' + (' dir="rtl"' if lang == "ar" else "") + f' data-lp="{d}"', text, count=1)
    text = re.sub(r'(<meta charset="[^"]*">)', r'\1<base href="../">', text, count=1)
    text = replace_region(text, "검색·공유", render_seo(name, text, seo, lang), name)
    text = re.sub(r'<script>/\* 언어: [^\n]*?</script>', lambda m: render_lang_boot_fixed(lang), text, count=1)
    def fix(m):
        h = m.group(2)
        if h.startswith("#"):
            h = here + h
        else:
            mm = re.match(r'^(?:\./|index\.html)?((?:\?[^"#]*)?(?:#[^"]*)?)$', h)
            if mm:
                h = d + mm.group(1)
            else:
                mm = re.match(r'^([\w-]+\.html)([?#][^"]*)?$', h)
                if mm and mm.group(1) in page_names:
                    h = d + h
        return m.group(1) + h + '"'
    text = re.sub(r'(<a\b[^>]*?\shref=")([^"]*)"', fix, text)
    return text

MADE = "<!-- build.py 가 _src/{name} 로 만든 영어 페이지입니다. 직접 고치지 마세요(다음 실행 때 지워짐). 고칠 곳은 _src/{name} 입니다 -->"
_OTHER_LANG = re.compile(r'\bclass="[^"]*\bl-(?:' + "|".join(l for l in LANGS if l != "en") + r')\b')

def make_english(text, name):
    """원본에서 영어 페이지(맨 위 폴더)를 만듭니다. 영어 글과 영어 제목만 남기고, 둘째 줄에 '만들어진 페이지' 표시를 넣습니다."""
    text = drop_off_buttons(keep_one_lang(text, "en"))
    text = re.sub(r"<html\b[^>]*>", lambda m: re.sub(r'\sdata-title-(?!en=)[\w-]+="[^"]*"', "", m.group(0)), text, count=1)
    head, body = text.split("\n", 1)
    return head + "\n" + MADE.format(name=name) + "\n" + body

def write_english(pages):
    made = 0
    for p in pages:
        name = os.path.basename(p)
        out = os.path.join(ROOT, name)
        new = make_english(open(p, encoding="utf-8").read(), name)
        old = open(out, encoding="utf-8", newline="").read() if os.path.isfile(out) else None
        if old is not None and _OTHER_LANG.search(old):   # 여러 언어가 든 예전 방식 파일 (예전 브랜치를 합쳤거나 예전 도구로 만든 경우)
            print(f"  [경고] {name}: 맨 위 폴더 파일에 여러 언어 글이 들어 있어 덮어쓰지 않았습니다. 새로 고친 문장이 있으면 _src/{name} 에 옮겨 적고, 맨 위 {name} 를 지운 뒤 다시 실행하세요")
            continue
        if new != old:
            open(out, "w", encoding="utf-8", newline="").write(new)
            made += 1
    print(f"영어 페이지: {len(pages)}개 확인, {made}개 갱신")

def check_sources(pages):
    """원본 폴더 점검: 만들어진 페이지(한 언어만 든 것)가 원본 자리에 들어왔으면 멈추고, 원본이 없는 페이지를 알려 줌"""
    bad = [os.path.basename(p) for p in pages if re.search(r'<!-- build\.py 가 _src/|<html[^>]*\sdata-lp="', open(p, encoding="utf-8").read()[:5000])]
    if bad:
        sys.exit(f"[오류] _src/ 에 만들어진 페이지가 들어 있습니다: {', '.join(bad)}\n       한 언어만 들어 있어 그대로 실행하면 다른 언어 글이 모두 사라집니다. 원본을 되돌리고(git checkout -- _src/파일이름), 고친 문장만 옮겨 적으세요.")
    names = {os.path.basename(p) for p in pages}
    left = {}
    for d in [""] + sorted(LANG_DIR.values()):
        for p in glob.glob(os.path.join(ROOT, d, "*.html")):
            name = os.path.basename(p)
            if name not in names and name not in OFF_PAGES and 'http-equiv="refresh"' not in open(p, encoding="utf-8").read():
                left.setdefault(name, []).append(d + "/" + name if d else name)
    for name, files in left.items():
        print(f"  [경고] {name}: _src/ 에 원본이 없습니다. 새 페이지면 _src/ 폴더로 옮기고, 없앤 페이지면 이 파일도 지우세요 → {', '.join(files)}")

def write_copies(pages, seo):
    names = {os.path.basename(p) for p in pages}
    made = 0
    for p in pages:
        name = os.path.basename(p)
        text = open(p, encoding="utf-8").read()
        for l in LANGS:
            if l == "en":
                continue
            out = os.path.join(ROOT, LANG_DIR[l], name)
            new = make_copy(text, name, l, seo, names)
            old = open(out, encoding="utf-8", newline="").read() if os.path.isfile(out) else None
            if new != old:
                os.makedirs(os.path.dirname(out), exist_ok=True)
                open(out, "w", encoding="utf-8", newline="").write(new)
                made += 1
    print(f"언어별 사본: {len(LANGS) - 1}개 언어, {made}개 갱신")

def fix_old_ko():
    """예전 한국어 주소(KO-….html)는 새 한국어 주소(/ko/…)로 넘겨줌"""
    for p in glob.glob(os.path.join(ROOT, "KO-*.html")):
        text = open(p, encoding="utf-8").read()
        m = re.search(r'url=(?:\./|ko/)?([\w-]*\.html|)(?:\?lang=ko)?"', text)
        if not m:
            continue
        target = "ko/" + m.group(1)
        full = SITE + target
        new = re.sub(r'url=[^"]*"', f'url={target}"', text)
        new = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{full}">', new)
        new = re.sub(r"location\.replace\('[^']*'", f"location.replace('{target}'", new)
        new = re.sub(r'<a href="[^"]*">', f'<a href="{target}">', new)
        if new != text:
            open(p, "w", encoding="utf-8", newline="").write(new)

# ── 2-2. sitemap.xml (검색 사이트가 읽는 페이지 목록) ───────────────
def git_date(rel):
    """그 페이지 파일(예: ko/About.html)이 마지막으로 바뀐 날"""
    try:
        import subprocess
        r = subprocess.run(["git", "log", "-1", "--format=%cs", "--", rel],
                           cwd=ROOT, capture_output=True, text=True, timeout=20)
        return r.stdout.strip() or None
    except Exception:
        return None

def write_sitemap(pages, seo):
    path = os.path.join(ROOT, "sitemap.xml")
    old = open(path, encoding="utf-8").read() if os.path.isfile(path) else ""
    old_dates = dict(re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", old))
    rows = []
    for p in pages:
        name = os.path.basename(p)
        for k, l in enumerate(l for l in LANG_ORDER if l in search_langs(seo)):   # 검색에 내보낼 언어 주소만
            d = git_date((LANG_DIR[l] + "/" if l != "en" else "") + name) or old_dates.get(lang_url(name, l))   # git 이 없는 PC에서는 예전 날짜 유지
            rows.append((0 if name == "index.html" else 1, name, k,
                         f"  <url><loc>{lang_url(name, l)}</loc>" + (f"<lastmod>{d}</lastmod>" if d else "") + "</url>"))
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
           + "\n".join(r[3] for r in sorted(rows)) + "\n</urlset>\n")
    if old != xml:
        open(path, "w", encoding="utf-8", newline="\n").write(xml)
    print(f"sitemap.xml: 페이지 {len(rows)}개")

# ── 2. 각 페이지에 메뉴 넣기 ─────────────────────────────────────
def replace_region(text, label, content, page):
    pat = re.compile(r"(<!-- \[" + label + r" 시작\][^>]*-->)(.*?)(<!-- \[" + label + r" 끝\] -->)", re.S)
    m = pat.search(text)
    if not m:
        print(f"  [경고] {page}: '{label}' 표시가 없어 건너뜀")
        return text
    return text[:m.start(2)] + content + text[m.end(2):]

def check_menus():
    """다른 언어 메뉴 파일의 링크·순서가 영어 메뉴와 같은지 확인"""
    links = lambda items: [(h, [c for _, c in ch]) for _, h, ch in items]
    base = links(read_menu(os.path.join(COMMON, "menu-en.txt")))
    for l in LANGS[1:]:
        f = os.path.join(COMMON, f"menu-{l}.txt")
        if os.path.isfile(f) and links(read_menu(f)) != base:
            print(f"  [경고] menu-{l}.txt: 링크나 순서가 menu-en.txt 와 다릅니다")

def main():
    seo = read_seo(os.path.join(COMMON, "seo.txt"))
    OFF_PAGES.update(seo.get("사이트", {}).get("off-pages", "").split())
    for name in sorted(OFF_PAGES):
        if name == "index.html" or not os.path.isfile(os.path.join(SRC, name)):
            sys.exit(f"[오류] seo.txt off-pages: {name} 은(는) 뺄 수 없습니다 (홈이거나 _src/ 에 없음)")
    check_menus()
    pages = sorted(p for p in glob.glob(os.path.join(SRC, "*.html")) if os.path.basename(p) not in OFF_PAGES)
    if not pages:
        sys.exit("[오류] _src/ 폴더에 원본 페이지가 없습니다.")
    moved = sorted(p for p in glob.glob(os.path.join(ROOT, "*.html")) if 'http-equiv="refresh"' in open(p, encoding="utf-8").read())   # 예전 주소를 넘겨주는 짧은 파일
    check_sources(pages)
    version_css()   # css 안 그림 주소 먼저 (css 지문이 이걸 반영하도록)
    HOME_TITLES.update(home_titles()); I18N_SEO.update(read_i18n_seo())
    dates = json.load(open(DATES, encoding="utf-8")) if os.path.isfile(DATES) else {}
    changed = 0
    for p in pages:
        name = os.path.basename(p)
        with open(p, encoding="utf-8", newline="") as f:
            old = f.read()
        new = old
        if "[홈 메뉴 시작]" in old:
            m = re.search(r'<meta name="menu-here" content="([^"]*)"', old)
            here = m.group(1) if m else "./"
            rendered = [render_home_menu(read_menu(os.path.join(COMMON, f"menu-{l}.txt")), l, here) for l in LANGS if os.path.isfile(os.path.join(COMMON, f"menu-{l}.txt"))]
            menu = ("\n    ".join(n for n, _ in rendered) + '\n    <div class="sheet" id="sheet"><div class="srbox"><input class="sr" type="search" aria-label="search"><div class="sres"></div></div>'
                    + "".join(sh for _, sh in rendered) + "</div>")
            new = replace_region(new, "홈 메뉴", "\n    " + menu + "\n    ", name)
        else:
            print(f"  [경고] {name}: [홈 메뉴] 표시가 없어 건너뜀")
        new = apply_seo(new, name, seo)
        new = apply_ad(new, name, seo)
        if "[주차 카드 시작]" in new:
            new = replace_region(new, "주차 카드", render_weeks(name), name)
        if "[홈 목록 시작]" in new:
            new = replace_region(new, "홈 목록", render_home_list(), name)
        new = apply_updated(new, name, seo, dates)
        new = apply_lang(new, name)
        new = add_versions(new)
        if new != old:
            with open(p, "w", encoding="utf-8", newline="") as f:
                f.write(new)
            changed += 1
    print(f"원본(_src) {len(pages)}개 확인, {changed}개 갱신")
    with open(DATES, "w", encoding="utf-8", newline="\n") as f:
        json.dump(dates, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write("\n")
    fix_old_ko()
    write_english(pages)
    write_copies(pages, seo)
    write_off_pages()
    write_sitemap(pages, seo)
    check_links(pages + moved)

# ── 3. 깨진 링크·이미지 검사 ────────────────────────────────────────
def check_links(pages):
    """원본과 넘김 파일의 링크를 봅니다. 원본의 주소는 맨 위 폴더 기준입니다(영어 페이지가 그 자리에 만들어지므로)"""
    problems = 0
    for p in pages:
        text = open(p, encoding="utf-8").read()
        refs = re.findall(r'(?:href|src|data-href)="([^"]+)"', text)
        refs += re.findall(r'url\(["\']?(images/[^"\')]+)', text)
        for r in set(refs):
            if re.match(r"^(https?:|mailto:|tel:|#|javascript:|data:|//)", r) or r in ("./", "/"):
                continue
            path = unquote(r.split("#")[0].split("?")[0])
            if path and not os.path.exists(os.path.join(ROOT, path)):
                print(f"  [깨진 링크] {os.path.basename(p)} → {r}")
                problems += 1
    for c in glob.glob(os.path.join(ROOT, "home", "*.css")):
        for r in set(re.findall(r'url\(["\']?(images/[^"\')]+)', open(c, encoding="utf-8").read())):
            if not os.path.exists(os.path.join(ROOT, unquote(r))):
                print(f"  [없는 이미지] {os.path.basename(c)} → {r}")
                problems += 1
    print("링크 검사: 문제 없음" if problems == 0 else f"링크 검사: 문제 {problems}건 (위 목록 확인)")

if __name__ == "__main__":
    main()
