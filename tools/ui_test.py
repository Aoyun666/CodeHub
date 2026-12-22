# -*- coding: utf-8 -*-
"""CodeHub UI 自动化测试：用 Playwright + Edge 打开本地页面，验证核心流程并截图。"""
import os
import sys
import json
import pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
OUT = ROOT / "screenshots"
OUT.mkdir(exist_ok=True)
URL = (WEB / "index.html").as_uri()

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"


def main():
    errors = []
    console_logs = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=EDGE, headless=True)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("pageerror", lambda e: errors.append("PAGEERROR: " + str(e)))
        page.on("console", lambda m: console_logs.append(m.type + ": " + m.text) if m.type in ("error", "warning") else None)

        page.goto(URL)
        page.wait_for_timeout(600)
        assert page.locator("#pointsNum").inner_text() == "0", "initial points should be 0"
        page.screenshot(path=str(OUT / "01_home.png"))

        # 课程页
        page.goto(URL + "#/courses")
        page.wait_for_timeout(400)
        assert page.locator(".course-card").count() == 5, "should have 5 courses"
        page.screenshot(path=str(OUT / "02_courses.png"))

        # 进入 C 语言课程
        page.goto(URL + "#/course/c")
        page.wait_for_timeout(400)
        assert page.locator(".chapter-card").count() == 10, "C course should have 10 chapters"
        page.screenshot(path=str(OUT / "03_course_c.png"))

        # 进入第一章学习
        page.goto(URL + "#/learn/c/c1")
        page.wait_for_timeout(500)
        assert "认识 C 语言" in page.locator(".lesson-head h1").inner_text()
        page.screenshot(path=str(OUT / "04_learn.png"), full_page=False)

        # 完成章节 -> +15
        page.click("#markDoneBtn")
        page.wait_for_timeout(500)
        assert page.locator("#pointsNum").inner_text() == "15", "after chapter done should be 15, got " + page.locator("#pointsNum").inner_text()
        page.screenshot(path=str(OUT / "05_chapter_done.png"))

        # 做习题：全部选对
        page.evaluate("""() => {
            const ch = window.COURSES.c.chapters[0];
            ch.quiz.forEach((q, i) => {
                const btn = document.querySelector('.quiz-opt[data-q="' + i + '"][data-o="' + q.answer + '"]');
                if (btn) btn.click();
            });
        }""")
        page.wait_for_timeout(200)
        page.click("#quizSubmitBtn")
        page.wait_for_timeout(600)
        # 习题首次提交：+15，总积分 30
        pts = page.locator("#pointsNum").inner_text()
        print("points after quiz:", pts)
        assert pts == "30", "expected 30 points, got " + pts
        page.screenshot(path=str(OUT / "06_quiz_result.png"))
        page.click("#mClose")
        page.wait_for_timeout(300)

        # 重复提交同一习题（重做后全对）不应再加分
        page.click("#quizResetBtn")
        page.wait_for_timeout(200)
        page.evaluate("""() => {
            const ch = window.COURSES.c.chapters[0];
            ch.quiz.forEach((q, i) => {
                const btn = document.querySelector('.quiz-opt[data-q="' + i + '"][data-o="' + q.answer + '"]');
                if (btn) btn.click();
            });
        }""")
        page.click("#quizSubmitBtn")
        page.wait_for_timeout(400)
        pts2 = page.locator("#pointsNum").inner_text()
        print("points after redo:", pts2)
        assert pts2 == "30", "redo should not add points, got " + pts2
        page.click("#quizResetBtn")

        # 完成第二章（+15）+ 习题首次提交（+15，做错一题也发）
        page.goto(URL + "#/learn/c/c2")
        page.wait_for_timeout(400)
        page.click("#markDoneBtn")
        page.wait_for_timeout(400)
        page.evaluate("""() => {
            const ch = window.COURSES.c.chapters[1];
            ch.quiz.forEach((q, i) => {
                const ans = (i === 0) ? (q.answer + 1) % q.options.length : q.answer;
                const btn = document.querySelector('.quiz-opt[data-q="' + i + '"][data-o="' + ans + '"]');
                if (btn) btn.click();
            });
        }""")
        page.click("#quizSubmitBtn")
        page.wait_for_timeout(500)
        pts3 = page.locator("#pointsNum").inner_text()
        print("points after ch2 quiz (3/4):", pts3)
        assert pts3 == "60", "expected 60 points, got " + pts3
        page.click("#mClose")

        # 商城页
        page.goto(URL + "#/shop")
        page.wait_for_timeout(400)
        assert page.locator(".shop-card").count() == len(page.evaluate("() => SHOP_ITEMS"))
        page.screenshot(path=str(OUT / "07_shop.png"))

        # 先验证积分不足：60 分买不起 120 分的咖啡
        page.click('[data-buy="coffee"]')
        page.wait_for_timeout(300)
        pts_short = page.locator("#pointsNum").inner_text()
        assert pts_short == "60", "insufficient purchase should keep 60, got " + pts_short
        # 补 100 分测试积分后（160）兑换咖啡（120）-> 剩 40
        page.evaluate("() => { Store.addPoints(100, '测试补分'); App.render(); }")
        page.wait_for_timeout(300)
        page.click('[data-buy="coffee"]')
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / "08_shop_confirm.png"))
        page.click("#mOk")
        page.wait_for_timeout(500)
        pts4 = page.locator("#pointsNum").inner_text()
        print("points after buy coffee:", pts4)
        assert pts4 == "40", "expected 40 after buying coffee, got " + pts4
        page.screenshot(path=str(OUT / "09_shop_after.png"))

        # 积分不足购买
        page.click('[data-buy="keyboard"]')
        page.wait_for_timeout(300)
        # 由于积分不足按钮是 ghost 但依然可点击并弹 toast
        page.screenshot(path=str(OUT / "10_shop_insufficient.png"))

        # 个人中心
        page.goto(URL + "#/profile")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "11_profile.png"))

        # 深色模式
        page.click("#themeBtn")
        page.wait_for_timeout(300)
        page.goto(URL + "#/home")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "12_home_dark.png"))
        page.goto(URL + "#/learn/c/c3")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "13_learn_dark.png"))
        page.goto(URL + "#/shop")
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / "14_shop_dark.png"))

        # 习题总览
        page.goto(URL + "#/exercises")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "15_exercises.png"))

        # 设置页
        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "16_settings.png"))

        # 搜索
        page.click("#themeBtn")  # 回到浅色
        page.goto(URL + "#/home")
        page.wait_for_timeout(300)
        page.fill("#searchInput", "指针")
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / "17_search.png"))

        # 刷新后数据持久化
        page.reload()
        page.wait_for_timeout(600)
        pts5 = page.locator("#pointsNum").inner_text()
        print("points after reload:", pts5)
        assert pts5 == "40", "state should persist after reload"

        # 响应式（窄屏）
        page.set_viewport_size({"width": 420, "height": 800})
        page.goto(URL + "#/home")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "18_mobile.png"))

        browser.close()

    print("console errors/warnings:", json.dumps(console_logs, ensure_ascii=False)[:2000])
    print("page errors:", errors)
    if errors:
        sys.exit(1)
    print("ALL UI TESTS PASSED")


if __name__ == "__main__":
    main()
