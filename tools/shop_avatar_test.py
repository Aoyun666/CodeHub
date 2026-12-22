# -*- coding: utf-8 -*-
"""CodeHub 积分商城 + 头像系统自测。

覆盖：
 1. 商城商品已全部“上架”（无“待定”文案），分类、价格、数量正确
 2. 「卷王」称号价格为 2500；称号商品 ≥ 8 个
 3. 盲盒：扣 200 分、随机返还 40~360 分，积分与记录正确
 4. 称号购买 → 佩戴 → 个人主页展示 → 切换佩戴 → 刷新保持
 5. 预设头像（12 个）：选择后侧边栏 + 个人主页 + 设置页三处同步
 6. 自定义头像上传：真实文件选择 → 压缩为 dataURL → 三处同步 → 刷新保持
 7. 非法文件（非图片）被拒绝
 8. 流光头像框：购买后头像带 has-frame
 9. 个性签名：购买后可编辑并显示
10. 旧数据（无新字段）兼容、重置数据恢复默认
"""
import base64
import json
import pathlib
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
OUT = ROOT / "screenshots" / "shop"
OUT.mkdir(parents=True, exist_ok=True)
URL = (WEB / "index.html").as_uri()
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

FAILS = []
TMP_IMG = ROOT / "screenshots" / "shop" / "_upload_test.png"
TMP_BAD = ROOT / "screenshots" / "shop" / "_upload_bad.txt"


def fail(msg):
    FAILS.append(msg)
    print("  [FAIL]", msg)


def ok(msg):
    print("  [OK]", msg)


def make_test_image():
    """生成一张 600x400 的测试图（非正方形，用来验证自动裁切 + 压缩）。"""
    from PIL import Image, ImageDraw
    im = Image.new("RGB", (600, 400), (40, 110, 220))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 300, 400], fill=(240, 180, 40))
    d.ellipse([150, 100, 450, 300], fill=(220, 60, 90))
    d.rectangle([250, 150, 350, 250], fill=(255, 255, 255))
    im.save(TMP_IMG)
    TMP_BAD.write_text("this is not an image", encoding="utf-8")


def main():
    page_errors = []
    console_msgs = []
    make_test_image()

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=EDGE, headless=True)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("pageerror", lambda e: page_errors.append("PAGEERROR: " + str(e)))
        page.on("console", lambda m: console_msgs.append(m.type + ": " + m.text) if m.type in ("error", "warning") else None)

        page.goto(URL)
        page.wait_for_timeout(600)
        page.evaluate("() => localStorage.removeItem('codehub_state_v1')")
        page.reload()
        page.wait_for_timeout(600)

        # ---------- 1. 商品数据 ----------
        print("1) 商品数据")
        items = page.evaluate("() => SHOP_ITEMS.map(i => ({id:i.id, name:i.name, desc:i.desc, price:i.price, type:i.type, limit:i.limit, emoji:i.emoji}))")
        print("   商品总数:", len(items))
        if len(items) < 20:
            fail("商品数量偏少：%d" % len(items))
        for it in items:
            if "待定" in it["desc"] or "待定" in it["name"]:
                fail("商品仍含「待定」文案: %s" % it["name"])
            if not it["desc"] or len(it["desc"]) < 10:
                fail("商品描述过短: %s" % it["name"])
            if not it["type"]:
                fail("商品缺少分类: %s" % it["name"])
        ok("商品 %d 件，全部已上架且无「待定」文案" % len(items))

        # 页面源码里也不应再有“待定”
        shop_html = page.evaluate("() => { location.hash='#/shop'; return ''; }")
        page.wait_for_timeout(400)
        body_text = page.inner_text("#view")
        if "待定" in body_text:
            fail("商城页面仍出现「待定」字样")
        else:
            ok("商城页面文本无「待定」")
        page.screenshot(path=str(OUT / "01_shop_all.png"), full_page=True)

        # ---------- 2. 称号 ----------
        print("2) 称号")
        titles = [i for i in items if i["type"] == "title"]
        print("   称号数量:", len(titles), "->", [t["name"] for t in titles])
        if len(titles) < 8:
            fail("称号数量不足 8 个：%d" % len(titles))
        else:
            ok("称号共 %d 个" % len(titles))
        juanwang = [t for t in items if t["id"] == "title"]
        if not juanwang:
            fail("找不到卷王称号")
        else:
            print("   卷王价格:", juanwang[0]["price"])
            if juanwang[0]["price"] != 2500:
                fail("卷王价格应为 2500，实际 %s" % juanwang[0]["price"])
            else:
                ok("卷王 = 2500 积分")
        prices = [t["price"] for t in titles]
        if len(set(prices)) != len(prices):
            fail("称号价格有重复: %s" % prices)
        else:
            ok("称号价格互不相同: %s" % sorted(prices))

        # ---------- 3. 分类筛选 ----------
        print("3) 分类筛选")
        cats = page.evaluate("() => SHOP_CATS.map(c => c.id)")
        print("   分类:", cats)
        for c in cats:
            page.click('#view [data-shopcat="%s"]' % c)
            page.wait_for_timeout(300)
            n = page.locator("#view .shop-card").count()
            expect = len(items) if c == "all" else len([i for i in items if i["type"] == c])
            if n != expect:
                fail("分类 %s 商品数 %d != %d" % (c, n, expect))
        ok("分类筛选数量正确")
        page.click('#view [data-shopcat="title"]')
        page.wait_for_timeout(350)
        page.screenshot(path=str(OUT / "02_shop_titles.png"), full_page=True)
        page.click('#view [data-shopcat="all"]')
        page.wait_for_timeout(300)

        # 给足积分用于后续购买
        page.evaluate("() => { Store.addPoints(20000, '测试充值'); }")
        page.wait_for_timeout(300)

        # ---------- 4. 盲盒 ----------
        print("4) 盲盒")
        page.evaluate("() => App.render()")
        page.wait_for_timeout(300)
        before = page.evaluate("() => Store.state.points")
        page.click('[data-buy="mystery"]')
        page.wait_for_timeout(300)
        page.click("#mOk")
        page.wait_for_timeout(600)
        after = page.evaluate("() => Store.state.points")
        prize = page.evaluate("() => { const o = Store.state.orders[0]; return o && o.prize; }")
        print("   积分 %d -> %d, 盲盒开出 %s" % (before, after, prize))
        if prize is None or prize < 40 or prize > 360:
            fail("盲盒返还积分不在 40~360: %s" % prize)
        if before - 200 + prize != after:
            fail("盲盒积分计算不对: %d - 200 + %s != %d" % (before, prize, after))
        else:
            ok("盲盒扣 200 返还 %s，积分正确" % prize)
        if page.locator("#mBoxOk").count() == 0:
            fail("盲盒结果弹窗未出现")
        else:
            page.screenshot(path=str(OUT / "03_mystery_result.png"))
            page.click("#mBoxOk")
            page.wait_for_timeout(400)
            ok("盲盒开奖弹窗正常")

        # ---------- 5. 称号购买 / 佩戴 / 展示 ----------
        print("5) 称号佩戴")
        page.click('#view [data-shopcat="title"]')
        page.wait_for_timeout(300)
        # 买「卷王」
        page.click('[data-buy="title"]')
        page.wait_for_timeout(300)
        page.click("#mOk")
        page.wait_for_timeout(500)
        st = page.evaluate("() => ({owned: Store.state.owned.includes('title'), pts: Store.state.points})")
        if not st["owned"]:
            fail("卷王未写入 owned")
        else:
            ok("卷王购买成功")
        # 称号买来即佩戴
        t = page.evaluate("() => Store.state.title")
        if t != "title":
            fail("购买称号后未自动佩戴: %s" % t)
        else:
            ok("购买后自动佩戴「卷王」")
        if page.locator('[data-wear="title"]').count() != 0:
            fail("已佩戴的称号仍显示佩戴按钮")
        page.screenshot(path=str(OUT / "04_title_bought.png"), full_page=True)
        page.screenshot(path=str(OUT / "05_title_wearing.png"), full_page=True)
        # 个人主页展示
        page.goto(URL + "#/profile")
        page.wait_for_timeout(500)
        pt = page.locator(".profile-title").inner_text() if page.locator(".profile-title").count() else ""
        print("   个人主页称号:", pt)
        if "卷王" not in pt:
            fail("个人主页未显示称号: %s" % pt)
        else:
            ok("个人主页显示称号「卷王」")
        page.screenshot(path=str(OUT / "06_profile_title.png"))

        # 换另一个称号佩戴
        page.goto(URL + "#/shop")
        page.wait_for_timeout(400)
        page.click('#view [data-shopcat="title"]')
        page.wait_for_timeout(300)
        page.click('[data-buy="title-arch"]')
        page.wait_for_timeout(300)
        page.click("#mOk")
        page.wait_for_timeout(500)
        t_auto = page.evaluate("() => Store.state.title")
        if t_auto != "title-arch":
            fail("购买新称号后未自动切换佩戴: %s" % t_auto)
        else:
            ok("购买「架构师预备役」后自动切换佩戴")
        # 手动切回已拥有的「卷王」
        page.click('[data-wear="title"]')
        page.wait_for_timeout(500)
        t2 = page.evaluate("() => Store.state.title")
        if t2 != "title":
            fail("手动切换佩戴失败: %s" % t2)
        else:
            ok("手动切回佩戴「卷王」成功")
        page.click('[data-wear="title-arch"]')
        page.wait_for_timeout(500)
        t2b = page.evaluate("() => Store.state.title")
        if t2b != "title-arch":
            fail("手动切换佩戴「架构师预备役」失败: %s" % t2b)
        else:
            ok("手动切回佩戴「架构师预备役」成功")
        # 刷新后保持
        page.reload()
        page.wait_for_timeout(700)
        t3 = page.evaluate("() => Store.state.title")
        if t3 != "title-arch":
            fail("刷新后称号未保持: %s" % t3)
        else:
            ok("刷新后称号保持")

        # ---------- 6. 预设头像 ----------
        print("6) 预设头像")
        presets = page.evaluate("() => PRESET_AVATARS.map(p => p.id)")
        print("   预设头像数量:", len(presets))
        if len(presets) != 12:
            fail("预设头像应为 12 个，实际 %d" % len(presets))
        else:
            ok("预设头像 12 个")
        page.goto(URL + "#/profile")
        page.wait_for_timeout(400)
        page.click("#profileAvatarBtn")
        page.wait_for_timeout(400)
        n_opts = page.locator(".av-opt").count()
        if n_opts != 12:
            fail("头像选择器选项数 %d != 12" % n_opts)
        else:
            ok("头像选择器 12 个选项")
        page.screenshot(path=str(OUT / "07_avatar_picker.png"))
        page.click('.av-opt[data-av-preset="cat"]')
        page.wait_for_timeout(600)
        # 三处同步：侧边栏 / 个人主页 / store
        sync = page.evaluate("""() => {
            const side = document.querySelector('#userAvatar .av-emoji');
            const prof = document.querySelector('.profile-avatar .av-emoji');
            return { side: side ? side.textContent : null, prof: prof ? prof.textContent : null,
                     preset: Store.state.avatarPreset, img: Store.state.avatarImage };
        }""")
        print("   同步:", sync)
        if sync["side"] != "🐱" or sync["prof"] != "🐱":
            fail("预设头像未同步到侧边栏/个人主页: %s" % sync)
        else:
            ok("预设头像（代码猫）已同步到侧边栏与个人主页")
        page.screenshot(path=str(OUT / "08_profile_preset_cat.png"))

        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        s_av = page.evaluate("() => { const e=document.querySelector('.setting-avatar .av-emoji'); return e?e.textContent:null; }")
        if s_av != "🐱":
            fail("设置页头像未同步: %s" % s_av)
        else:
            ok("设置页头像同步")
        page.screenshot(path=str(OUT / "09_settings_avatar.png"), full_page=False)

        # 刷新保持
        page.reload()
        page.wait_for_timeout(700)
        p2 = page.evaluate("() => ({preset: Store.state.avatarPreset, emoji: (document.querySelector('#userAvatar .av-emoji')||{}).textContent})")
        if p2["preset"] != "cat" or p2["emoji"] != "🐱":
            fail("刷新后预设头像未保持: %s" % p2)
        else:
            ok("刷新后预设头像保持")

        # ---------- 7. 自定义头像上传 ----------
        print("7) 自定义头像上传")
        page.goto(URL + "#/profile")
        page.wait_for_timeout(400)
        page.click("#profileAvatarBtn")
        page.wait_for_timeout(400)
        page.set_input_files("#avFile", str(TMP_IMG))
        page.wait_for_timeout(1200)
        up = page.evaluate("""() => {
            const img = document.querySelector('.profile-avatar .av-img');
            const side = document.querySelector('#userAvatar .av-img');
            return { hasImg: !!img, side: !!side, len: (Store.state.avatarImage||'').length,
                     prefix: (Store.state.avatarImage||'').slice(0,22), preset: Store.state.avatarPreset };
        }""")
        print("   上传结果:", up)
        if not up["hasImg"] or not up["side"]:
            fail("自定义头像未显示: %s" % up)
        if up["len"] > 260 * 1024:
            fail("上传头像体积超限: %d" % up["len"])
        if not up["prefix"].startswith("data:image/"):
            fail("头像不是 dataURL: %s" % up["prefix"])
        if up["preset"] != "":
            fail("上传后应清空预设头像")
        else:
            ok("自定义头像上传成功（%.0f KB），侧边栏与个人主页同步" % (up["len"] / 1024))
        page.screenshot(path=str(OUT / "10_profile_custom_avatar.png"))

        # 裁切为正方形校验
        dim = page.evaluate("""() => new Promise(res => {
            const img = new Image();
            img.onload = () => res({w: img.width, h: img.height});
            img.src = Store.state.avatarImage;
        })""")
        print("   压缩后尺寸:", dim)
        if dim["w"] != dim["h"]:
            fail("自定义头像未裁成正方形: %s" % dim)
        elif dim["w"] > 256:
            fail("自定义头像尺寸过大: %s" % dim)
        else:
            ok("自定义头像已裁为 %dx%d 正方形" % (dim["w"], dim["h"]))

        # 刷新保持
        page.reload()
        page.wait_for_timeout(800)
        keep = page.evaluate("() => ({hasImg: !!document.querySelector('#userAvatar .av-img'), len: (Store.state.avatarImage||'').length})")
        if not keep["hasImg"] or keep["len"] < 100:
            fail("刷新后自定义头像丢失: %s" % keep)
        else:
            ok("刷新后自定义头像保持（%.0f KB）" % (keep["len"] / 1024))

        # ---------- 8. 非法文件被拒绝 ----------
        print("8) 非法文件校验")
        page.click("#profileAvatarBtn")
        page.wait_for_timeout(400)
        page.set_input_files("#avFile", str(TMP_BAD))
        page.wait_for_timeout(700)
        bad = page.evaluate("() => ({hint: (document.getElementById('avUploadHint')||{}).textContent, hasImg: !!document.querySelector('#userAvatar .av-img')})")
        print("   提示:", bad)
        if "只能上传图片" not in (bad["hint"] or ""):
            fail("非图片文件未给出正确提示: %s" % bad)
        elif not bad["hasImg"]:
            fail("非法文件覆盖了原头像")
        else:
            ok("非图片文件被拒绝，原头像保留")
        page.screenshot(path=str(OUT / "11_avatar_bad_file.png"))
        page.click("#avClose")
        page.wait_for_timeout(300)

        # ---------- 9. 流光头像框 ----------
        print("9) 流光头像框")
        page.goto(URL + "#/shop")
        page.wait_for_timeout(400)
        page.click('#view [data-shopcat="virtual"]')
        page.wait_for_timeout(300)
        page.click('[data-buy="avatar"]')
        page.wait_for_timeout(300)
        page.click("#mOk")
        page.wait_for_timeout(600)
        framed = page.evaluate("""() => {
            const side = document.querySelector('#userAvatar');
            return { hasFrame: side ? side.classList.contains('has-frame') : false, owned: Store.state.owned.includes('avatar') };
        }""")
        print("   ", framed)
        if not framed["hasFrame"] or not framed["owned"]:
            fail("流光头像框未生效: %s" % framed)
        else:
            ok("流光头像框已生效")
        page.screenshot(path=str(OUT / "12_shop_virtual.png"), full_page=True)

        # ---------- 10. 个性签名 ----------
        print("10) 个性签名")
        page.click('[data-buy="signature"]')
        page.wait_for_timeout(300)
        page.click("#mOk")
        page.wait_for_timeout(600)
        page.goto(URL + "#/profile")
        page.wait_for_timeout(500)
        if page.locator("#signatureBox").count() == 0:
            fail("购买签名后个人主页没有签名栏")
        else:
            page.click("#signatureBox")
            page.wait_for_timeout(400)
            page.fill("#sigInput", "每天进步一点点，代码越写越顺")
            page.click("#sigSave")
            page.wait_for_timeout(600)
            sig = page.evaluate("() => ({state: Store.state.signature, shown: document.getElementById('signatureBox').textContent.trim()})")
            print("   ", sig)
            if sig["shown"] != "每天进步一点点，代码越写越顺":
                fail("签名未显示: %s" % sig)
            else:
                ok("个性签名保存并显示")
        page.screenshot(path=str(OUT / "13_profile_full.png"))

        # ---------- 11. 重置 ----------
        print("11) 重置与旧数据兼容")
        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        page.click("#resetBtn")
        page.wait_for_timeout(300)
        page.click("#mOk")
        page.wait_for_timeout(600)
        rst = page.evaluate("""() => ({
            pts: Store.state.points, preset: Store.state.avatarPreset, img: Store.state.avatarImage,
            title: Store.state.title, sig: Store.state.signature,
            hasFrame: document.querySelector('#userAvatar').classList.contains('has-frame'),
            sideText: (document.querySelector('#userAvatar .av-text')||{}).textContent
        })""")
        print("   ", rst)
        if rst["pts"] != 0 or rst["img"] != "" or rst["title"] != "" or rst["hasFrame"]:
            fail("重置后状态未清空: %s" % rst)
        else:
            ok("重置后头像/称号/签名/头像框全部恢复默认")

        # 旧数据（没有 avatarPreset / avatarImage / title / signature 字段）
        page.evaluate("""() => {
            const raw = JSON.parse(localStorage.getItem('codehub_state_v1') || '{}');
            delete raw.avatarPreset; delete raw.avatarImage; delete raw.title; delete raw.signature;
            raw.points = 66; raw.avatar = '码';
            localStorage.setItem('codehub_state_v1', JSON.stringify(raw));
        }""")
        page.reload()
        page.wait_for_timeout(700)
        old = page.evaluate("""() => ({
            pts: Store.state.points, text: (document.querySelector('#userAvatar .av-text')||{}).textContent,
            preset: Store.state.avatarPreset, img: Store.state.avatarImage
        })""")
        print("   ", old)
        if old["pts"] != 66 or old["text"] != "码":
            fail("旧数据兼容失败: %s" % old)
        else:
            ok("旧数据兼容：积分 66、文字头像「码」正常显示")

        # 只改昵称不应冲掉预设头像
        page.evaluate("() => { Store.setAvatarPreset('rocket'); }")
        page.reload()
        page.wait_for_timeout(700)
        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        page.fill("#nameInput", "火箭少年")
        page.click("#saveProfileBtn")
        page.wait_for_timeout(500)
        keep2 = page.evaluate("() => ({name: Store.state.name, preset: Store.state.avatarPreset})")
        if keep2["preset"] != "rocket":
            fail("只改昵称把预设头像冲掉了: %s" % keep2)
        else:
            ok("只改昵称不影响已选头像（%s / %s）" % (keep2["name"], keep2["preset"]))
        page.screenshot(path=str(OUT / "14_settings_nickname_keep.png"))

        # 输入新的头像文字应切回文字头像
        page.fill("#avatarInput", "牛")
        page.click("#saveProfileBtn")
        page.wait_for_timeout(500)
        switched = page.evaluate("() => ({preset: Store.state.avatarPreset, img: Store.state.avatarImage, text: (document.querySelector('#userAvatar .av-text')||{}).textContent})")
        if switched["preset"] != "" or switched["text"] != "牛":
            fail("改头像文字未切回文字头像: %s" % switched)
        else:
            ok("改头像文字后切回文字头像「牛」")

        # ---------- 12. 文字头像 ↔ 预设/图片 双向切换（回归：曾无法切回文字头像） ----------
        print("12) 文字头像切回")
        # 12.1 预设头像 → 选择器里点「使用文字头像」（不改字，直接切回）
        page.click("#avatarPickBtn")
        page.wait_for_timeout(400)
        page.click('.av-opt[data-av-preset="cat"]')
        page.wait_for_timeout(500)
        page.click("#avatarPickBtn")
        page.wait_for_timeout(400)
        page.click("#avUseText")
        page.wait_for_timeout(500)
        back1 = page.evaluate("() => ({preset: Store.state.avatarPreset, img: Store.state.avatarImage, av: Store.state.avatar, text: (document.querySelector('#userAvatar .av-text')||{}).textContent})")
        print("   ", back1)
        if back1["preset"] != "" or back1["img"] != "" or back1["text"] != "牛":
            fail("预设头像无法切回文字头像: %s" % back1)
        else:
            ok("预设头像 → 点「使用文字头像」切回文字头像「牛」")

        # 12.2 上传图片 → 选择器里输入新字点「应用」
        page.click("#avatarPickBtn")
        page.wait_for_timeout(400)
        page.set_input_files("#avFile", str(TMP_IMG))
        page.wait_for_timeout(900)
        img_on = page.evaluate("() => ({hasImg: !!Store.state.avatarImage, preset: Store.state.avatarPreset})")
        if not img_on["hasImg"]:
            fail("上传图片失败，无法验证切回文字头像: %s" % img_on)
        else:
            page.click("#avatarPickBtn")
            page.wait_for_timeout(400)
            page.fill("#avTextInput", "码")
            page.wait_for_timeout(200)
            preview = page.inner_text("#avTextPreview")
            page.click("#avTextApply")
            page.wait_for_timeout(500)
            back2 = page.evaluate("() => ({preset: Store.state.avatarPreset, img: Store.state.avatarImage, av: Store.state.avatar, text: (document.querySelector('#userAvatar .av-text')||{}).textContent})")
            print("   预览:", preview, "→", back2)
            if preview != "码" or back2["img"] != "" or back2["text"] != "码":
                fail("上传图片后无法切回文字头像: %s" % back2)
            else:
                ok("自定义图片 → 输入文字点「应用」切回文字头像「码」")

        # 12.3 设置页「设为头像」按钮
        page.goto(URL + "#/settings")
        page.wait_for_timeout(400)
        page.click("#avatarPickBtn")
        page.wait_for_timeout(400)
        page.click('.av-opt[data-av-preset="panda"]')
        page.wait_for_timeout(500)
        page.fill("#avatarInput", "学")
        page.click("#useTextAvatarBtn")
        page.wait_for_timeout(500)
        back3 = page.evaluate("() => ({preset: Store.state.avatarPreset, img: Store.state.avatarImage, av: Store.state.avatar, text: (document.querySelector('#userAvatar .av-text')||{}).textContent})")
        print("   ", back3)
        if back3["preset"] != "" or back3["text"] != "学":
            fail("设置页「设为头像」无法切回文字头像: %s" % back3)
        else:
            ok("设置页「设为头像」切回文字头像「学」")
        page.screenshot(path=str(OUT / "15_settings_text_avatar.png"))

        # 12.4 切回后刷新保持
        page.reload()
        page.wait_for_timeout(700)
        back4 = page.evaluate("() => ({preset: Store.state.avatarPreset, img: Store.state.avatarImage, av: Store.state.avatar, text: (document.querySelector('#userAvatar .av-text')||{}).textContent})")
        if back4["text"] != "学" or back4["preset"] != "" or back4["img"] != "":
            fail("切回文字头像后刷新未保持: %s" % back4)
        else:
            ok("切回文字头像后刷新保持")

        browser.close()

    # 清理临时文件
    for f in (TMP_IMG, TMP_BAD):
        try:
            f.unlink()
        except OSError:
            pass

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
    print("ALL SHOP & AVATAR TESTS PASSED")


if __name__ == "__main__":
    main()
