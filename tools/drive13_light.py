# -*- coding: utf-8 -*-
"""浅色模式逐页截图：验证自绘圆形勾选行在浅色主题下的观感。"""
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
SETUP = os.path.join(ROOT, "installer", "out_light", "CodeHub-Setup-light.exe")
os.makedirs(SHOT, exist_ok=True)
user32 = ip.user32


def wait_top(key, timeout=25):
    t0 = time.time()
    while time.time() - t0 < timeout:
        for hwnd, cls, txt in ip.top_windows():
            if key.lower() in (txt or "").lower():
                return hwnd
        time.sleep(0.4)
    return None


def inner_page(h):
    best = None
    for hh, cls, txt, cid, en in ip.children(h):
        if cls == "TNewNotebookPage" and user32.IsWindowVisible(hh):
            r = wt.RECT()
            user32.GetWindowRect(hh, ctypes.byref(r))
            w = r.right - r.left
            if best is None or w < best[3]:
                best = (hh, r.left, r.top, w)
    return best


# 参考几何：150% DPI 下向导窗口 978x744，坐标按它记录；其它档位等比换算。
REF_W = 978.0


def click_row(h, wx, wy):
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


def shot(h, name):
    ip.shot(h, os.path.join(SHOT, name))


subprocess.Popen([SETUP], close_fds=True)
h = wait_top("选择安装模式")
if h:
    ip.click(h, "为所有用户安装")
h = wait_top("安装程序 - CodeHub")
time.sleep(2.5)
shot(h, "L01_welcome.png")
ip.click(h, "下一步")
time.sleep(1.6)
shot(h, "L02_license_default.png")
click_row(h, 200, 460)
shot(h, "L03_license_accepted.png")
ip.click(h, "下一步")
time.sleep(1.6)
shot(h, "L04_selectdir.png")
ip.click(h, "下一步")
time.sleep(1.8)
shot(h, "L05_components_on.png")
click_row(h, 200, 392)
shot(h, "L06_components_off.png")
click_row(h, 200, 392)
ip.click(h, "下一步")
time.sleep(1.6)
shot(h, "L07_group.png")
click_row(h, 200, 600)
shot(h, "L08_group_on.png")
click_row(h, 200, 600)
ip.click(h, "下一步")
time.sleep(1.6)
shot(h, "L09_tasks.png")
click_row(h, 200, 448)
shot(h, "L10_tasks_autostart.png")
click_row(h, 200, 448)
ip.click(h, "下一步")
time.sleep(1.6)
shot(h, "L11_ready.png")
ip.click(h, "立即安装")
time.sleep(9.0)
shot(h, "L12_infoafter.png")
ip.click(h, "下一步")
time.sleep(1.6)
shot(h, "L13_finished.png")
subprocess.run(["taskkill", "/F", "/IM", "CodeHub-Setup-light.tmp"], capture_output=True)
subprocess.run(["taskkill", "/F", "/IM", "CodeHub-Setup-light.exe"], capture_output=True)
print("light done")
