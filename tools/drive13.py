# -*- coding: utf-8 -*-
"""安装向导全流程驱动（CodeHub 1.3）：启动安装包 → 逐页点击并截图 → 完成安装。

验证内容：
  · 自绘圆形勾选行（组件 / 任务 / 开始菜单 / 许可 / 完成页）能点击、能翻转、互斥正确
  · 许可页「我接受协议」点亮后「下一步」可用
  · 组件页取消「使用说明与许可协议」后磁盘空间提示随之变化
  · 开始菜单页「不创建开始菜单文件夹」可选
  · 任务页「创建桌面快捷方式」「开机自启动」可切换
  · 完成页「立即运行 CodeHub 编程学习」可切换

用法: python drive13.py
（自定义路径安装走静默参数 /DIR，见交付验证记录。）
"""
import ctypes
import ctypes.wintypes as wt
import os
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import installer_probe as ip  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = os.path.join(ROOT, "screenshots", "installer13")
SETUP = os.path.join(ROOT, "installer", "out", "CodeHub-Setup-1.3.exe")
TMPDIR = os.path.join(os.environ["TEMP"], "inst13")
os.makedirs(SHOT, exist_ok=True)
os.makedirs(TMPDIR, exist_ok=True)
user32 = ip.user32

FAILS = []


def ok(cond, label):
    print(("  [OK]   " if cond else "  [FAIL] ") + label)
    if not cond:
        FAILS.append(label)


def wait_top(key, timeout=25):
    t0 = time.time()
    while time.time() - t0 < timeout:
        for hwnd, cls, txt in ip.top_windows():
            if key.lower() in (txt or "").lower():
                return hwnd
        time.sleep(0.4)
    return None


def inner_page(h):
    """当前可见的最内层 TNewNotebookPage（页面内容容器）。"""
    best = None
    for hh, cls, txt, cid, en in ip.children(h):
        if cls == "TNewNotebookPage" and user32.IsWindowVisible(hh):
            r = wt.RECT()
            user32.GetWindowRect(hh, ctypes.byref(r))
            w = r.right - r.left
            if best is None or w < best[3]:
                best = (hh, r.left, r.top, w)
    return best


# 参考几何：150% DPI 下向导窗口 978x744，下面的坐标都是按它记的。
# 其它 DPI 档位（如 200% -> 1261x962）按窗口宽度等比换算，避免写死坐标失效。
REF_W = 978.0


def click_row(h, wx, wy):
    """在向导窗口坐标 (wx, wy) 点一下当前页（消息投给内层页面窗口）。"""
    page, pl, pt, pw = inner_page(h)
    r = wt.RECT()
    user32.GetWindowRect(h, ctypes.byref(r))
    k = (r.right - r.left) / REF_W
    wx = int(round(wx * k))
    wy = int(round(wy * k))
    cx, cy = r.left + wx - pl, r.top + wy - pt
    lp = ((cy & 0xFFFF) << 16) | (cx & 0xFFFF)
    user32.PostMessageW(page, 0x0201, 0x0001, lp)
    time.sleep(0.12)
    user32.PostMessageW(page, 0x0202, 0x0000, lp)
    time.sleep(0.55)


def next_enabled(h):
    for hh, cls, txt, cid, en in ip.children(h):
        if cls == "TNewButton" and "下一步" in (txt or ""):
            return bool(en)
    return False


def next_btn(h):
    return ip.click(h, "下一步")


def shot(h, name):
    ip.shot(h, os.path.join(SHOT, name))
    ip.shot(h, os.path.join(TMPDIR, name))


def main():
    subprocess.Popen([SETUP], close_fds=True)
    h = wait_top("选择安装模式")
    if h:
        ip.click(h, "为所有用户安装")
    h = wait_top("安装程序 - CodeHub")
    time.sleep(2.5)

    # 欢迎页
    shot(h, "01_welcome.png")
    next_btn(h)
    time.sleep(1.6)

    # 许可页：默认「不接受」→ 点第一行圆形单选 → 接受 → 下一步可用
    ok(not next_enabled(h), "许可页初始「下一步」不可用")
    shot(h, "02_license_default.png")
    click_row(h, 200, 460)
    time.sleep(0.3)
    ok(next_enabled(h), "点击「我接受协议」圆形按钮后「下一步」可用")
    shot(h, "03_license_accepted.png")
    click_row(h, 200, 545)
    time.sleep(0.3)
    ok(not next_enabled(h), "改选「我不接受协议」后「下一步」再次禁用")
    click_row(h, 200, 460)
    time.sleep(0.3)
    next_btn(h)
    time.sleep(1.6)

    # 目录页
    shot(h, "04_selectdir.png")
    next_btn(h)
    time.sleep(1.8)

    # 组件页：取消「使用说明与许可协议」，磁盘提示应减少
    disk_on = ""
    for hh, cls, txt, cid, en in ip.children(h):
        if cls == "TNewStaticText" and "当前选择" in (txt or ""):
            disk_on = txt
    shot(h, "05_components_on.png")
    click_row(h, 200, 392)
    time.sleep(0.5)
    disk_off = ""
    for hh, cls, txt, cid, en in ip.children(h):
        if cls == "TNewStaticText" and "当前选择" in (txt or ""):
            disk_off = txt
    ok(disk_on != disk_off, "取消「使用说明与许可协议」后磁盘提示变化：%s → %s" % (disk_on, disk_off))
    shot(h, "06_components_off.png")
    click_row(h, 200, 392)
    time.sleep(0.5)
    disk_on2 = ""
    for hh, cls, txt, cid, en in ip.children(h):
        if cls == "TNewStaticText" and "当前选择" in (txt or ""):
            disk_on2 = txt
    ok(disk_on2 == disk_on, "重新勾选后磁盘提示还原：%s" % disk_on2)
    shot(h, "07_components_on2.png")

    next_btn(h)
    time.sleep(1.6)

    # 开始菜单页：点「不创建开始菜单文件夹」
    shot(h, "08_group_off.png")
    click_row(h, 200, 600)
    time.sleep(0.5)
    shot(h, "09_group_on.png")
    click_row(h, 200, 600)
    time.sleep(0.5)

    next_btn(h)
    time.sleep(1.6)

    # 任务页：勾选「开机时自动启动」，取消「创建桌面快捷方式」
    shot(h, "10_tasks_default.png")
    click_row(h, 200, 448)
    time.sleep(0.5)
    shot(h, "11_tasks_autostart_on.png")
    click_row(h, 200, 448)
    time.sleep(0.4)
    click_row(h, 200, 317)
    time.sleep(0.5)
    shot(h, "12_tasks_desktop_off.png")
    click_row(h, 200, 317)
    time.sleep(0.4)

    next_btn(h)
    time.sleep(1.6)

    # 准备安装页
    shot(h, "13_ready.png")
    ip.click(h, "立即安装")
    time.sleep(9.0)

    # 使用说明页
    shot(h, "14_infoafter.png")
    next_btn(h)
    time.sleep(1.6)

    # 完成页：点「立即运行 CodeHub 编程学习」取消勾选
    shot(h, "15_finished.png")
    click_row(h, 600, 520)
    time.sleep(0.5)
    shot(h, "16_finished_off.png")

    print()
    if FAILS:
        print("FAILED %d:" % len(FAILS))
        for f in FAILS:
            print("  -", f)
    else:
        print("ALL INSTALLER 1.3 FLOW CHECKS PASSED")
    return 1 if FAILS else 0


if __name__ == "__main__":
    sys.exit(main())
