# -*- coding: utf-8 -*-
"""其他课程（子目录）功能自测：Playwright + Edge 打开本地页面。

覆盖：
1. 侧边栏出现「其他课程」导航，点击进入 #/more；
2. 子目录页按 math / db / cs 三组渲染，12 门课程全部可进入；
3. 「课程」页仍只有 5 门编程语言，首页编程语言网格也是 5 门；
4. 其他课程章节学习 + 习题积分与编程语言一致（学完一章 +15、做完习题 +15）；
5. 其他课程详情页返回按钮回到「其他课程」而不是「课程」；
6. 设置页统计文案与真实数据一致（17 门 / 115 章 / 396 题）；
7. 首页有「其他课程」入口卡片。
"""
import sys
import pathlib
import json
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
OUT = ROOT / "screenshots" / "more"
OUT.mkdir(parents=True, exist_ok=True)
URL = (WEB / "index.html").as_uri()
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

FAILS = []


def chk(cond, msg):
    if cond:
        print("  [OK] " + msg)
    else:
        print("  [FAIL] " + msg)
        FAILS.append(msg)


def main():
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=EDGE, headless=True)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("pageerror", lambda e: errors.append("PAGEERROR: " + str(e)))
        page.goto(URL)
        page.wait_for_timeout(700)

        # 1. 数据统计
        stats = page.evaluate("""() => {
            const all = Object.values(window.COURSES);
            let ch = 0, quiz = 0;
            all.forEach(c => { ch += c.chapters.length; c.chapters.forEach(x => quiz += x.quiz.length); });
            return { courses: all.length, chapters: ch, quiz: quiz,
                     lang: Store.langCourses().length, other: Store.otherCourses().length };
        }""")
        print("stats:", json.dumps(stats))
        chk(stats["courses"] == 17, "总课程 17 门，实际 %d" % stats["courses"])
        chk(stats["chapters"] == 115, "总章节 115 章，实际 %d" % stats["chapters"])
        chk(stats["quiz"] == 396, "总习题 396 道，实际 %d" % stats["quiz"])
        chk(stats["lang"] == 5 and stats["other"] == 12, "5 门语言 + 12 门其他课程")

        # 2. 侧边栏导航
        nav = page.locator('.nav-item[data-view="more"]')
        chk(nav.count() == 1, "侧边栏存在「其他课程」导航")
        chk("其他课程" in nav.inner_text(), "导航文案为「其他课程」")

        # 3. 首页编程语言网格只有 5 门
        chk(page.locator(".lang-card").count() == 5, "首页编程语言网格 5 门，实际 %d" % page.locator(".lang-card").count())
        chk(page.locator(".other-entry").count() == 1, "首页存在「其他课程」入口卡片")
        page.screenshot(path=str(OUT / "01_home_entry.png"))

        # 4. 课程页仍只有 5 门
        page.goto(URL + "#/courses")
        page.wait_for_timeout(400)
        chk(page.locator(".course-card").count() == 5, "课程页 5 门语言，实际 %d" % page.locator(".course-card").count())
        chk(page.locator("[data-filter]").count() == 6, "课程页筛选 chips = 全部 + 5 语言")
        page.screenshot(path=str(OUT / "02_courses_5lang.png"))

        # 5. 进入其他课程子目录
        page.click('.nav-item[data-view="more"]')
        page.wait_for_timeout(500)
        chk(page.locator(".more-sec").count() == 3, "子目录 3 个分类分组，实际 %d" % page.locator(".more-sec").count())
        chk(page.locator(".more-sec .course-card").count() == 12, "子目录 12 门课程，实际 %d" % page.locator(".more-sec .course-card").count())
        titles = page.locator(".more-sec .course-title").all_inner_texts()
        print("  子目录课程:", " / ".join(titles))
        for must in ["高等数学", "线性代数", "MySQL 数据库", "Redis 缓存"]:
            chk(any(must in t for t in titles), "子目录含「%s」" % must)
        chk(page.locator(".nav-item.active").get_attribute("data-view") == "more", "导航高亮「其他课程」")
        page.screenshot(path=str(OUT / "03_more_light.png"))

        # 6. 进入高等数学详情页
        page.goto(URL + "#/course/math")
        page.wait_for_timeout(400)
        chk("高等数学" in page.locator(".course-hero h1").inner_text(), "高等数学详情页标题正确")
        chk(page.locator(".chapter-card").count() == 6, "高数 6 章")
        chk(page.locator(".nav-item.active").get_attribute("data-view") == "more", "高数详情页导航高亮「其他课程」")
        back = page.locator(".learn-top .back")
        chk("其他课程" in back.inner_text(), "返回按钮文案「返回其他课程」，实际「%s」" % back.inner_text())
        page.screenshot(path=str(OUT / "04_course_math.png"))
        back.click()
        page.wait_for_timeout(400)
        chk(page.url.endswith("#/more"), "点击返回回到 #/more，实际 %s" % page.url)

        # 7. 学习高数第一章 + 习题积分
        page.goto(URL + "#/learn/math/math1")
        page.wait_for_timeout(600)
        chk("函数与极限" in page.locator(".lesson-head h1").inner_text(), "高数第一章标题正确")
        chk(page.locator(".prose h2").count() > 0, "章节正文正常渲染")
        chk(page.locator(".code-block").count() > 0, "章节内代码/公式块正常渲染")
        page.screenshot(path=str(OUT / "05_learn_math.png"), full_page=False)
        page.click("#markDoneBtn")
        page.wait_for_timeout(500)
        chk(page.locator("#pointsNum").inner_text() == "15", "完成章节 +15，实际 %s" % page.locator("#pointsNum").inner_text())
        page.evaluate("""() => {
            const ch = window.COURSES.math.chapters[0];
            ch.quiz.forEach((q, i) => {
                const btn = document.querySelector('.quiz-opt[data-q="' + i + '"][data-o="' + q.answer + '"]');
                if (btn) btn.click();
            });
        }""")
        page.wait_for_timeout(150)
        page.click("#quizSubmitBtn")
        page.wait_for_timeout(600)
        pts = page.locator("#pointsNum").inner_text()
        nq = page.evaluate("() => window.COURSES.math.chapters[0].quiz.length")
        want = "30"
        chk(pts == want, "高数第一章学完并提交 %d 题习题后应为 %s 分（15+15），实际 %s" % (nq, want, pts))
        page.screenshot(path=str(OUT / "06_math_quiz.png"))
        page.click("#mClose")
        page.wait_for_timeout(250)

        # 8. 设置页统计文案
        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        about = page.locator("#view .card").last.inner_text()
        chk("版本 1.3" in about, "设置页版本号为 1.3")
        chk("115" in about and "396" in about, "设置页统计含 115 章节 / 396 习题")
        chk("17 门课程" in about, "设置页合计 17 门课程")
        page.screenshot(path=str(OUT / "07_settings_about.png"), full_page=True)

        # 9. 习题总览包含其他课程
        page.goto(URL + "#/exercises")
        page.wait_for_timeout(500)
        ex = page.locator("#view .section-title h2").all_inner_texts()
        chk(len(ex) == 17, "习题总览 17 个课程分组，实际 %d" % len(ex))

        # 10. 搜索其他课程
        page.goto(URL + "#/home")
        page.wait_for_timeout(300)
        page.fill("#searchInput", "极限")
        page.wait_for_timeout(600)
        chk(page.locator("#searchPanel .search-item").count() > 0, "搜索「极限」能命中高数内容")

        # 11. 深色 + 圣诞皮肤下的子目录页
        page.goto(URL + "#/settings")
        page.wait_for_timeout(300)
        page.click("#themeBtn")
        page.wait_for_timeout(300)
        page.evaluate("() => { Skins.set('christmas'); }")
        page.wait_for_timeout(300)
        page.goto(URL + "#/more")
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / "08_more_dark_christmas.png"))

        # 12. 窄屏
        page.set_viewport_size({"width": 420, "height": 820})
        page.goto(URL + "#/more")
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / "09_more_mobile.png"))

        browser.close()

    print("page errors:", errors)
    if errors:
        FAILS.append("page errors: %s" % errors)
    print("FAILS:", len(FAILS))
    if FAILS:
        for f in FAILS:
            print("  - " + f)
        sys.exit(1)
    print("ALL OTHER-COURSE TESTS PASSED")


if __name__ == "__main__":
    main()
