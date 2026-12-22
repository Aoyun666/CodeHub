# -*- coding: utf-8 -*-
"""CodeHub 皮肤系统自测：覆盖全部皮肤的浅/深色渲染、对比度、持久化与入口交互。"""
import json
import pathlib
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
OUT = ROOT / "screenshots" / "skins"
OUT.mkdir(parents=True, exist_ok=True)
URL = (WEB / "index.html").as_uri()
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

FAILS = []


def fail(msg):
    FAILS.append(msg)
    print("  [FAIL]", msg)


def ok(msg):
    print("  [OK]", msg)


# ---------- 对比度计算 ----------
def _lin(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4


def lum(hex_color):
    h = hex_color.lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return 0.2126 * _lin(r) + 0.7152 * _lin(g) + 0.0722 * _lin(b)


def contrast(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def read_skin_tokens(page, skin_id, dark):
    """在页面里套用指定皮肤 + 深浅色，读取计算后的 CSS 变量。"""
    return page.evaluate(
        """([id, dark]) => {
            document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
            const t = Skins.tokensFor(id, dark);
            const root = document.documentElement;
            for (const k in t) root.style.setProperty(k, t[k]);
            const cs = getComputedStyle(root);
            const keys = ['--bg','--panel','--panel-2','--panel-3','--text','--text-2','--text-3','--muted',
                          '--primary','--primary-2','--accent','--grad','--hero-grad','--shop-grad','--ring-grad',
                          '--border','--gold','--gold-soft','--primary-soft'];
            const out = {};
            keys.forEach(k => out[k] = cs.getPropertyValue(k).trim());
            return out;
        }""",
        [skin_id, dark],
    )


def main():
    page_errors = []
    console_msgs = []

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=EDGE, headless=True)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("pageerror", lambda e: page_errors.append("PAGEERROR: " + str(e)))
        page.on("console", lambda m: console_msgs.append(m.type + ": " + m.text) if m.type in ("error", "warning") else None)

        page.goto(URL)
        page.wait_for_timeout(700)

        # ---------- 1. 皮肤清单 ----------
        skins = page.evaluate("() => Skins.list.map(s => ({id:s.id,name:s.name,group:s.group}))")
        print("皮肤总数:", len(skins))
        for s in skins:
            print("   -", s["group"], s["id"], s["name"])
        if len(skins) != 13:
            fail("皮肤数量应为 13，实际 %d" % len(skins))
        else:
            ok("皮肤数量 13（默认 1 + 四季 4 + 传统节日 7 + 圣诞 1）")
        groups = {}
        for s in skins:
            groups.setdefault(s["group"], []).append(s["id"])
        need = {"四季": ["spring", "summer", "autumn", "winter"],
                "传统节日": ["springfestival", "lantern", "qingming", "dragonboat", "qixi", "midautumn", "chongyang"],
                "西方节日": ["christmas"]}
        for g, ids in need.items():
            if groups.get(g) != ids:
                fail("分组 %s 内容异常: %s" % (g, groups.get(g)))
        ok("四季 / 传统节日 / 圣诞 分组齐全")

        # ---------- 2. 每套皮肤 × 深浅色 的对比度 ----------
        print("\n对比度检查（正文/次要文字/弱文字 对 背景 与 面板）：")
        worst = 99
        for s in skins:
            for dark in (False, True):
                t = read_skin_tokens(page, s["id"], dark)
                pairs = [
                    ("正文/背景", t["--text"], t["--bg"]),
                    ("正文/面板", t["--text"], t["--panel"]),
                    ("次要/面板", t["--text-2"], t["--panel"]),
                    ("弱文字/面板", t["--text-3"], t["--panel"]),
                    ("弱文字/面板2", t["--text-3"], t["--panel-2"]),
                    ("主色/面板", t["--primary"], t["--panel"]),
                    ("金/面板", t["--gold"], t["--panel"]),
                ]
                for label, fg, bg in pairs:
                    c = contrast(fg, bg)
                    worst = min(worst, c)
                    need_c = 3.0 if label in ("弱文字/面板", "弱文字/面板2", "主色/面板", "金/面板") else 4.5
                    if c < need_c:
                        fail("%s %s %s 对比度 %.2f < %.1f (%s on %s)" % (
                            s["id"], "深色" if dark else "浅色", label, c, need_c, fg, bg))
                # 皮肤是否真的生效：背景不能等于默认值（默认皮肤除外）
                if s["id"] != "default" and not dark:
                    base = read_skin_tokens(page, "default", False)
                    if t["--bg"] == base["--bg"] and t["--primary"] == base["--primary"]:
                        fail("%s 未产生配色差异" % s["id"])
        ok("对比度检查完成，最低 %.2f" % worst)

        # ---------- 3. 逐套皮肤实际渲染 + 截图 ----------
        print("\n逐套皮肤渲染：")
        page.evaluate("() => { localStorage.removeItem('codehub_state_v1'); }")
        page.reload()
        page.wait_for_timeout(600)
        for s in skins:
            page.evaluate("(id) => Skins.set(id)", s["id"])
            page.wait_for_timeout(260)
            state = page.evaluate("""() => {
                const cs = getComputedStyle(document.documentElement);
                const hero = document.querySelector('.hero');
                const hcs = hero ? getComputedStyle(hero).backgroundImage : '';
                return {
                    attr: document.documentElement.getAttribute('data-skin'),
                    theme: document.documentElement.getAttribute('data-theme'),
                    bg: cs.getPropertyValue('--bg').trim(),
                    hero: hcs,
                    stored: (JSON.parse(localStorage.getItem('codehub_state_v1') || '{}').skin) || null,
                    heroText: document.querySelector('.hero h1') ? getComputedStyle(document.querySelector('.hero h1')).color : ''
                };
            }""")
            if state["attr"] != s["id"]:
                fail("%s data-skin 属性未更新: %s" % (s["id"], state["attr"]))
            if state["stored"] != s["id"] and not (s["id"] == "default" and state["stored"] is None):
                fail("%s 未写入 localStorage: %s" % (s["id"], state["stored"]))
            if "gradient" not in state["hero"]:
                fail("%s 首页主视觉背景不是渐变: %s" % (s["id"], state["hero"][:60]))
            page.screenshot(path=str(OUT / ("home_%s_light.png" % s["id"])))

            # 深色版本
            page.evaluate("() => { Store.setTheme('dark'); App.applyTheme(); }")
            page.wait_for_timeout(220)
            d = page.evaluate("""() => {
                const cs = getComputedStyle(document.documentElement);
                return { theme: document.documentElement.getAttribute('data-theme'),
                         bg: cs.getPropertyValue('--bg').trim(),
                         panel: cs.getPropertyValue('--panel').trim(),
                         text: cs.getPropertyValue('--text').trim() };
            }""")
            if d["theme"] != "dark":
                fail("%s 深色模式未生效" % s["id"])
            # 深色下背景必须真的变暗
            if lum(d["bg"]) > 0.12:
                fail("%s 深色背景过亮: %s" % (s["id"], d["bg"]))
            page.screenshot(path=str(OUT / ("home_%s_dark.png" % s["id"])))
            page.evaluate("() => { Store.setTheme('light'); App.applyTheme(); }")
            page.wait_for_timeout(160)
        ok("13 套皮肤 × 浅/深色 渲染与持久化通过")

        # ---------- 4. 刷新后保持 ----------
        page.evaluate("() => Skins.set('midautumn')")
        page.wait_for_timeout(200)
        page.reload()
        page.wait_for_timeout(700)
        after = page.evaluate("() => ({skin: document.documentElement.getAttribute('data-skin'), theme: Store.state.theme})")
        if after["skin"] != "midautumn":
            fail("刷新后皮肤未保持: %s" % after["skin"])
        else:
            ok("刷新后皮肤保持: %s" % after["skin"])
        page.screenshot(path=str(OUT / "persist_midautumn.png"))

        # ---------- 5. 顶栏皮肤选择器 ----------
        page.click("#skinBtn")
        page.wait_for_timeout(300)
        cnt = page.locator("#skinPop .skin-chip").count()
        if cnt != 13:
            fail("顶栏皮肤面板条目数 %d != 13" % cnt)
        else:
            ok("顶栏皮肤面板 13 条")
        page.screenshot(path=str(OUT / "popup.png"))
        page.click('#skinPop [data-skin="christmas"]')
        page.wait_for_timeout(320)
        cur = page.evaluate("() => ({skin: document.documentElement.getAttribute('data-skin'), stored: Store.state.skin})")
        if cur["skin"] != "christmas" or cur["stored"] != "christmas":
            fail("顶栏切换皮肤失败: %s" % cur)
        else:
            ok("顶栏切换皮肤成功 -> christmas")
        # 点击空白处应收起
        page.click("#pageTitle")
        page.wait_for_timeout(250)
        if page.evaluate("() => document.getElementById('skinPop').classList.contains('show')"):
            fail("点击空白处皮肤面板未收起")
        else:
            ok("点击空白处收起皮肤面板")
        page.screenshot(path=str(OUT / "popup_closed_christmas.png"))

        # ---------- 6. 设置页皮肤面板 ----------
        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        cards = page.locator("#skinPanel .skin-card").count()
        if cards != 13:
            fail("设置页皮肤卡片数 %d != 13" % cards)
        else:
            ok("设置页皮肤卡片 13 张")
        page.screenshot(path=str(OUT / "settings_skins.png"), full_page=False)
        page.click('#skinPanel [data-skin="spring"]')
        page.wait_for_timeout(300)
        st = page.evaluate("""() => ({
            skin: document.documentElement.getAttribute('data-skin'),
            current: document.querySelector('.skin-current').textContent,
            active: document.querySelectorAll('#skinPanel .skin-card.active').length,
            activeId: document.querySelector('#skinPanel .skin-card.active') ? document.querySelector('#skinPanel .skin-card.active').getAttribute('data-skin') : ''
        })""")
        if st["skin"] != "spring" or st["active"] != 1 or st["activeId"] != "spring":
            fail("设置页切换皮肤异常: %s" % st)
        else:
            ok("设置页切换皮肤成功 -> spring（%s）" % st["current"].strip())

        # 深色模式下再切皮肤，颜色要跟着换
        page.click("#themeSwitch")
        page.wait_for_timeout(300)
        page.click('#skinPanel [data-skin="winter"]')
        page.wait_for_timeout(300)
        t2 = page.evaluate("""() => { const cs = getComputedStyle(document.documentElement);
            return { theme: document.documentElement.getAttribute('data-theme'), skin: document.documentElement.getAttribute('data-skin'),
                     bg: cs.getPropertyValue('--bg').trim(), primary: cs.getPropertyValue('--primary').trim() }; }""")
        if t2["theme"] != "dark" or t2["skin"] != "winter":
            fail("深色下切皮肤异常: %s" % t2)
        else:
            ok("深色模式下切皮肤成功 -> winter (%s / %s)" % (t2["bg"], t2["primary"]))
        page.screenshot(path=str(OUT / "settings_winter_dark.png"))
        page.click("#themeSwitch")
        page.wait_for_timeout(250)

        # ---------- 7. 其它页面换肤（学习页/商城/个人中心） ----------
        for sid, route, name in [("springfestival", "#/learn/c/c1", "learn"),
                                 ("christmas", "#/shop", "shop"),
                                 ("qixi", "#/profile", "profile")]:
            page.evaluate("(id) => Skins.set(id)", sid)
            page.goto(URL + route)
            page.wait_for_timeout(500)
            page.screenshot(path=str(OUT / ("%s_%s.png" % (name, sid))))
            chk = page.evaluate("() => ({skin: document.documentElement.getAttribute('data-skin'), view: document.getElementById('view').children.length})")
            if chk["skin"] != sid or chk["view"] < 1:
                fail("%s 页面换肤失败: %s" % (route, chk))
        ok("学习页 / 商城 / 个人中心 换肤正常")

        # ---------- 8. 重置数据后皮肤回到默认 ----------
        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        page.click("#resetBtn")
        page.wait_for_timeout(300)
        page.click("#mOk")
        page.wait_for_timeout(500)
        rst = page.evaluate("() => ({skin: document.documentElement.getAttribute('data-skin'), theme: document.documentElement.getAttribute('data-theme'), stored: Store.state.skin})")
        if rst["skin"] != "default" or rst["theme"] != "light":
            fail("重置后未恢复默认皮肤: %s" % rst)
        else:
            ok("重置数据后皮肤恢复默认")

        # ---------- 9. 旧数据（无 skin 字段）兼容 ----------
        page.evaluate("""() => {
            const raw = JSON.parse(localStorage.getItem('codehub_state_v1') || '{}');
            delete raw.skin; raw.points = 88;
            localStorage.setItem('codehub_state_v1', JSON.stringify(raw));
        }""")
        page.reload()
        page.wait_for_timeout(700)
        old = page.evaluate("() => ({skin: document.documentElement.getAttribute('data-skin'), points: document.getElementById('pointsNum').textContent, hasSkins: !!window.Skins})")
        if old["skin"] != "default" or old["points"] != "88":
            fail("旧数据兼容失败: %s" % old)
        else:
            ok("旧数据（无 skin 字段）兼容正常，积分保留 88")

        # ---------- 10. 非法皮肤 id 兜底 ----------
        page.evaluate("() => { localStorage.setItem('codehub_state_v1', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('codehub_state_v1')||'{}'), {skin:'not-exist'}))); }")
        page.reload()
        page.wait_for_timeout(600)
        bad = page.evaluate("() => document.documentElement.getAttribute('data-skin')")
        if bad != "default":
            fail("非法皮肤 id 未兜底: %s" % bad)
        else:
            ok("非法皮肤 id 兜底为 default")

        browser.close()

    print("\nconsole errors/warnings:", json.dumps(console_msgs, ensure_ascii=False)[:1500])
    print("page errors:", page_errors)
    if page_errors:
        fail("存在页面异常: %s" % page_errors)
    if console_msgs:
        fail("控制台有报错/警告: %s" % console_msgs[:3])
    print("\n结果：%d 项失败" % len(FAILS))
    if FAILS:
        for f in FAILS:
            print(" -", f)
        sys.exit(1)
    print("ALL SKIN TESTS PASSED")


if __name__ == "__main__":
    main()
