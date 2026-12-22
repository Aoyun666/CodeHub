# -*- coding: utf-8 -*-
"""课程内容一致性自测（Playwright + Edge 打开本地页面）。

检查 17 门课程的数据完整性与渲染安全性：
1. 总量：17 门 / 115 章 / 396 题；
2. 结构：block 类型合法、table 行列对齐、列表为数组、quiz 答案下标有效、选项不重复；
3. 转义：tip/warn 走 innerHTML，只允许 <b></b> 标签，其它尖括号必须写成实体；
   其余 block（走 esc）不允许出现会被当标签渲染的 <b>/<i> 等；
4. 逐章渲染（Playwright + Edge）：正文里不得出现残留标签，tip/warn 渲染后不得丢字。
"""
import pathlib
import sys
import json

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
URL = (WEB / "index.html").as_uri()
EDGE = r"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"

FAILS = []


def chk(cond, msg):
    print(("  [OK]   " if cond else "  [FAIL] ") + msg)
    if not cond:
        FAILS.append(msg)


TYPES = {"h2", "h3", "p", "ul", "ol", "tip", "warn", "table", "code", "img"}
ALLOWED_TIP_TAGS = {"<b>", "</b>"}


def check_data(page):
    data = page.evaluate(r"""() => {
      const out = { courses: 0, chapters: 0, quiz: 0, issues: [], perCourse: [] };
      const types = new Set(['h2','h3','p','ul','ol','tip','warn','table','code','img']);
      Object.values(window.COURSES).forEach(c => {
        out.courses++;
        let ch = 0, q = 0;
        if (!c.name || !c.desc || !c.level || !c.badge) out.issues.push(c.id + ' 元信息缺失');
        c.chapters.forEach(chapter => {
          ch++;
          chapter.content.forEach(b => {
            if (!types.has(b.t)) out.issues.push(c.id + '/' + chapter.id + ' 未知块类型 ' + b.t);
            if (b.t === 'table') {
              if (!Array.isArray(b.head) || !Array.isArray(b.rows)) out.issues.push(c.id + '/' + chapter.id + ' 表格结构错误');
              else b.rows.forEach((r, i) => { if (r.length !== b.head.length) out.issues.push(c.id + '/' + chapter.id + ' 表格第 ' + i + ' 行列数不一致'); });
            }
            if ((b.t === 'ul' || b.t === 'ol') && !Array.isArray(b.v)) out.issues.push(c.id + '/' + chapter.id + ' 列表不是数组');
            if (b.t === 'code' && (typeof b.v !== 'string' || !b.v.trim())) out.issues.push(c.id + '/' + chapter.id + ' 代码块为空');
            if (b.t === 'img') {
              if (!b.src || typeof b.src !== 'string') out.issues.push(c.id + '/' + chapter.id + ' 图片缺 src');
              else if (!/^img\/[a-z]+\/[a-z0-9\-]+\.png$/.test(b.src)) out.issues.push(c.id + '/' + chapter.id + ' 图片路径不合法 ' + b.src);
              if (!b.cap || typeof b.cap !== 'string') out.issues.push(c.id + '/' + chapter.id + ' 图片缺图注');
              if (b.alt !== undefined && typeof b.alt !== 'string') out.issues.push(c.id + '/' + chapter.id + ' 图片 alt 非字符串');
            }
            if (b.t === 'tip' || b.t === 'warn') {
              const tags = b.v.match(/<[^>]*>/g) || [];
              tags.forEach(t => { if (t !== '<b>' && t !== '</b>') out.issues.push(c.id + '/' + chapter.id + ' tip/warn 含未转义标签 ' + t); });
              const stripped = b.v.replace(/<\/?b>/g, '');
              if (/[<>]/.test(stripped)) out.issues.push(c.id + '/' + chapter.id + ' tip/warn 含裸尖括号');
            } else if (b.t !== 'code') {
              const s = JSON.stringify(b);
              if (/<\/?(b|strong|i|em|br|span|u)>/i.test(s)) out.issues.push(c.id + '/' + chapter.id + ' 纯文本块含 HTML 标签');
            }
          });
          chapter.quiz.forEach(qq => {
            q++;
            if (!qq.q || !qq.explain) out.issues.push(c.id + '/' + chapter.id + ' 习题缺题干或解析');
            if (!Array.isArray(qq.options) || qq.options.length < 2) out.issues.push(c.id + '/' + chapter.id + ' 习题选项不足');
            if (!(Number.isInteger(qq.answer) && qq.answer >= 0 && qq.answer < qq.options.length)) out.issues.push(c.id + '/' + chapter.id + ' 答案下标越界');
            if (new Set(qq.options).size !== qq.options.length) out.issues.push(c.id + '/' + chapter.id + ' 选项重复：' + qq.q);
          });
        });
        out.chapters += ch; out.quiz += q;
        out.perCourse.push({ id: c.id, name: c.name, group: c.group || 'lang', chapters: ch, quiz: q });
      });
      return out;
    }""")
    chk(data["courses"] == 17, "课程 17 门（实际 %d）" % data["courses"])
    chk(data["chapters"] == 115, "章节 115 章（实际 %d）" % data["chapters"])
    chk(data["quiz"] == 396, "习题 396 道（实际 %d）" % data["quiz"])
    chk(len(data["issues"]) == 0, "数据结构问题 0 项（实际 %d）" % len(data["issues"]))
    for it in data["issues"][:20]:
        print("         -", it)
    for c in data["perCourse"]:
        print("         %-8s %-10s ch=%-3d quiz=%-3d" % (c["group"], c["id"], c["chapters"], c["quiz"]))


def check_render(page):
    res = page.evaluate(r"""() => {
      const leaks = [], lost = [];
      Object.values(window.COURSES).forEach(c => {
        c.chapters.forEach(ch => {
          const d = document.createElement('div');
          d.innerHTML = Views.renderBlocks(ch.content);
          d.querySelectorAll('pre').forEach(e => e.remove());
          d.querySelectorAll('p,h2,h3,li,td,th,div.tip,div.warn').forEach(e => {
            const t = e.textContent;
            if (/<\/?(b|strong|i|em|br|span|u)>/i.test(t)) leaks.push(c.id + '/' + ch.id + ' ' + t.slice(0, 60));
          });
          ch.content.forEach(b => {
            if (b.t !== 'tip' && b.t !== 'warn') return;
            const dd = document.createElement('div');
            dd.innerHTML = b.v;
            const want = b.v.replace(/<\/?b>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
            if (dd.textContent.replace(/\s+/g, '') !== want.replace(/\s+/g, '')) lost.push(c.id + '/' + ch.id + ' :: ' + b.v.slice(0, 60));
          });
        });
      });
      return { leaks, lost };
    }""")
    chk(len(res["leaks"]) == 0, "正文无残留 HTML 标签（实际 %d）" % len(res["leaks"]))
    for x in res["leaks"][:10]:
        print("         -", x)
    chk(len(res["lost"]) == 0, "tip/warn 渲染后不丢字（实际 %d）" % len(res["lost"]))
    for x in res["lost"][:10]:
        print("         -", x)


def check_images(page):
    """插图：文件存在、可解码、尺寸达标、figure 结构正确。"""
    res = page.evaluate(r"""async () => {
      const out = { total: 0, broken: [], small: [], nocap: [], badfig: [] };
      const urls = [];
      Object.values(window.COURSES).forEach(c => {
        c.chapters.forEach(ch => {
          ch.content.forEach(b => {
            if (b.t !== 'img') return;
            out.total++;
            urls.push({ cid: c.id, chid: ch.id, src: b.src, cap: b.cap });
            const d = document.createElement('div');
            d.innerHTML = Views.renderBlocks([b]);
            const fig = d.querySelector('figure.fig');
            const im = d.querySelector('figure.fig > img');
            const fc = d.querySelector('figure.fig > figcaption');
            if (!fig || !im || !fc || im.getAttribute('src') !== b.src) out.badfig.push(c.id + '/' + ch.id + ' ' + b.src);
          });
        });
      });
      // 逐张加载
      for (const u of urls) {
        const ok = await new Promise(resolve => {
          const img = new Image();
          img.onload = () => resolve({ ok: true, w: img.naturalWidth, h: img.naturalHeight });
          img.onerror = () => resolve({ ok: false, w: 0, h: 0 });
          img.src = u.src;
        });
        if (!ok.ok) out.broken.push(u.src);
        else if (ok.w < 500 || ok.h < 100) out.small.push(u.src + ' ' + ok.w + 'x' + ok.h);
        if (!u.cap || u.cap.length < 6) out.nocap.push(u.src);
      }
      return out;
    }""")
    chk(res["total"] >= 100, "插图数量 ≥ 100（实际 %d）" % res["total"])
    chk(len(res["broken"]) == 0, "插图全部可解码（实际损坏 %d）" % len(res["broken"]))
    for x in res["broken"][:10]:
        print("         -", x)
    chk(len(res["small"]) == 0, "插图尺寸达标（实际偏小 %d）" % len(res["small"]))
    for x in res["small"][:10]:
        print("         -", x)
    chk(len(res["nocap"]) == 0, "插图均有图注（实际缺 %d）" % len(res["nocap"]))
    chk(len(res["badfig"]) == 0, "figure/img/figcaption 结构正确（实际异常 %d）" % len(res["badfig"]))
    for x in res["badfig"][:10]:
        print("         -", x)


def main():
    from playwright.sync_api import sync_playwright
    errors = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=EDGE, headless=True)
        page = b.new_context(viewport={"width": 1400, "height": 900}).new_page()
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(URL)
        page.wait_for_timeout(700)
        check_data(page)
        check_render(page)
        check_images(page)
        b.close()
    chk(len(errors) == 0, "页面无 JS 报错（实际 %d）" % len(errors))
    print()
    if FAILS:
        print("FAILED %d:" % len(FAILS))
        for f in FAILS:
            print("  -", f)
        return 1
    print("ALL CONTENT TESTS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
