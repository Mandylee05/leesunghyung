# -*- coding: utf-8 -*-
"""
leesunghyung.com 공통 부분 반영 스크립트

사용법 (Windows):  저장소 폴더에서  python build.py
  - _common 폴더의 공통 부분(head, 머리글, 메뉴, 바닥글)을 모든 페이지(*.html)에 똑같이 넣습니다.
  - 끝나면 깨진 링크·없는 이미지가 있는지 검사해서 알려줍니다.
  - 파이썬 기본 기능만 씁니다(설치할 것 없음). 인터넷·AI 사용 안 함.

페이지 안에서 아래 표시 사이의 내용은 이 스크립트가 덮어씁니다. 그 사이는 직접 고치지 마세요.
  <!-- [공통 HEAD 시작] ... -->        ~ <!-- [공통 HEAD 끝] -->
  <!-- [공통 머리글 시작] ... -->      ~ <!-- [공통 머리글 끝] -->
  <!-- [공통 바닥글 시작] ... -->      ~ <!-- [공통 바닥글 끝] -->
"""
import os, re, sys, glob, html
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.abspath(__file__))
COMMON = os.path.join(ROOT, "_common")
SKIP = {"Home.html", "KO-Home.html"}   # 홈(./)으로 넘겨주는 짧은 파일이라 제외 (KO-Home.html 은 ./?lang=ko 로 이동)
# 홈 두 장은 E안 화면(home/ 폴더)이라 공통 머리글·바닥글 대신 [홈 메뉴] 칸만 채웁니다
HOME_PAGES = {"index.html": ("menu-en.txt", "menu-ko.txt")}   # 영어·한국어 메뉴를 둘 다 넣고 언어 버튼으로 하나만 보임

# ── 1. 메뉴 파일 읽기 ─────────────────────────────────────────────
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
        if is_child:
            if not items:
                sys.exit(f"[오류] {os.path.basename(path)} {no}번째 줄: 하위 항목 위에 그룹이 없습니다.")
            items[-1][2].append((name, href))
        else:
            items.append((name, href, []))
    return items

TOP_LINK = "u-button-style u-nav-link u-text-custom-color-1 u-text-hover-custom-color-3"
PLAIN_LINK = "u-button-style u-nav-link"

def render_menu(items, ul_class, top_link_class):
    """Nicepage 메뉴와 똑같은 HTML 을 만듭니다."""
    out = f'<ul role="menubar" class="{ul_class}">'
    for name, href, children in items:
        out += (f'<li role="none" class="u-nav-item"><a role="menuitem" class="{top_link_class}" '
                f'href="{html.escape(href)}">{html.escape(name, quote=False)}</a>')
        if children:
            out += (f'<div class="u-nav-popup"><ul role="menu" class="u-nav u-unstyled" '
                    f'aria-label="{html.escape(name)} menu">')
            for cname, chref in children:
                out += (f'<li role="none" class="u-nav-item"><a role="menuitem" class="{PLAIN_LINK}" '
                        f'href="{html.escape(chref)}">{html.escape(cname, quote=False)}</a>\n</li>')
            out += '</ul>\n</div>\n'
        else:
            out += '\n'
        out += '</li>'
    return out + '</ul>'

SIDE_UL = "u-align-center u-nav u-popupmenu-items u-text-active-custom-color-3 u-text-custom-color-2 u-text-hover-palette-1-base u-unstyled"

def build_header():
    tpl = open(os.path.join(COMMON, "header.html"), encoding="utf-8").read()
    en = read_menu(os.path.join(COMMON, "menu-en.txt"))
    ko = read_menu(os.path.join(COMMON, "menu-ko.txt"))
    parts = {
        "{{영어메뉴_위}}": render_menu(en, "u-nav u-unstyled", TOP_LINK),
        "{{영어메뉴_옆}}": render_menu(en, SIDE_UL + " u-nav-6", PLAIN_LINK),
        "{{한국어메뉴_위}}": render_menu(ko, "menu-ko u-nav u-unstyled", TOP_LINK),
        "{{한국어메뉴_옆}}": render_menu(ko, SIDE_UL + " u-nav-16", PLAIN_LINK),
    }
    for k, v in parts.items():
        tpl = tpl.replace(k, v)
    return tpl.strip("\r\n")

def read_common(name):
    return open(os.path.join(COMMON, name), encoding="utf-8").read().strip("\r\n")

def render_home_menu(items, lang):
    """홈(E안) 상단 메뉴: PC는 드롭다운, 휴대폰은 ☰ 시트. 같은 메뉴 파일에서 만듭니다."""
    esc = lambda x: html.escape(x, quote=False)
    here = {"en": "./", "ko": "KO-Home.html"}[lang]
    nav, sheet = [f'<nav class="hnav l-{lang}">'], [f'<div class="l-{lang}">']
    for name, href, children in items:
        on = ' class="on"' if href == here else ''
        if children:
            nav.append(f'<div class="dd"><button type="button">{esc(name)}</button><div class="pop">'
                       + "".join(f'<a href="{html.escape(h)}">{esc(n)}</a>' for n, h in children) + '</div></div>')
            sheet.append(f'<div class="grp"><b>{esc(name)}</b>'
                         + "".join(f'<a href="{html.escape(h)}">{esc(n)}</a>' for n, h in children) + '</div>')
        else:
            nav.append(f'<a href="{html.escape(href)}"{on}>{esc(name)}</a>')
            sheet.append(f'<a href="{html.escape(href)}"{on}>{esc(name)}</a>')
    return "".join(nav) + "</nav>", "".join(sheet) + "</div>"

# ── 2. 각 페이지에 공통 부분 넣기 ───────────────────────────────────
REGIONS = [("공통 HEAD", "head.html"), ("공통 머리글", None), ("공통 바닥글", "footer.html")]

def replace_region(text, label, content, page):
    pat = re.compile(r"(<!-- \[" + label + r" 시작\][^>]*-->)(.*?)(<!-- \[" + label + r" 끝\] -->)", re.S)
    m = pat.search(text)
    if not m:
        print(f"  [경고] {page}: '{label}' 표시가 없어 건너뜀")
        return text
    return text[:m.start(2)] + content + text[m.end(2):]

def main():
    head = "\n".join("    " + l.strip() for l in read_common("head.html").splitlines() if l.strip())
    common = {"공통 HEAD": "\n" + head + "\n    ",
              "공통 머리글": "\n" + build_header() + "\n",
              "공통 바닥글": "\n" + read_common("footer.html") + "\n"}
    pages = sorted(p for p in glob.glob(os.path.join(ROOT, "*.html")) if os.path.basename(p) not in SKIP)
    changed = 0
    for p in pages:
        name = os.path.basename(p)
        with open(p, encoding="utf-8", newline="") as f:
            old = f.read()
        new = old
        if name in HOME_PAGES:
            (ne, se), (nk, sk) = [render_home_menu(read_menu(os.path.join(COMMON, f)), l) for f, l in zip(HOME_PAGES[name], ("en", "ko"))]
            menu = (ne + "\n    " + nk + '\n    <div class="sheet" id="sheet"><div class="srbox"><input class="sr" type="search" aria-label="search"><div class="sres"></div></div>'
                    + se + sk + "</div>")
            new = replace_region(new, "홈 메뉴", "\n    " + menu + "\n    ", name)
        else:
            for label, _ in REGIONS:
                new = replace_region(new, label, common[label], name)
        if new != old:
            with open(p, "w", encoding="utf-8", newline="") as f:
                f.write(new)
            changed += 1
    print(f"페이지 {len(pages)}개 확인, {changed}개 갱신")
    check_links(pages)

# ── 3. 깨진 링크·이미지 검사 ────────────────────────────────────────
def check_links(pages):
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
    for c in glob.glob(os.path.join(ROOT, "*.css")):
        for r in set(re.findall(r'url\(["\']?(images/[^"\')]+)', open(c, encoding="utf-8").read())):
            if not os.path.exists(os.path.join(ROOT, unquote(r))):
                print(f"  [없는 이미지] {os.path.basename(c)} → {r}")
                problems += 1
    print("링크 검사: 문제 없음" if problems == 0 else f"링크 검사: 문제 {problems}건 (위 목록 확인)")

if __name__ == "__main__":
    main()
