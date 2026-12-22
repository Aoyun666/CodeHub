# -*- coding: utf-8 -*-
"""探测/驱动 Inno Setup 安装向导窗口：列出窗口与子控件、点击按钮、PrintWindow 截图。

用法:
  python installer_probe.py list                  # 列出可见顶层窗口
  python installer_probe.py dump "<标题关键字>"   # 列出该窗口所有子控件
  python installer_probe.py click "<标题关键字>" "<按钮文字关键字>"
  python installer_probe.py shot "<标题关键字>" out.png
"""
import ctypes
import ctypes.wintypes as wt
import sys
import time

user32 = ctypes.windll.user32
gdi32 = ctypes.windll.gdi32
try:
    ctypes.windll.shcore.SetProcessDpiAwareness(2)
except Exception:
    pass

EnumProc = ctypes.WINFUNCTYPE(ctypes.c_bool, wt.HWND, wt.LPARAM)


def text_of(hwnd):
    n = user32.GetWindowTextLengthW(hwnd)
    buf = ctypes.create_unicode_buffer(n + 1)
    user32.GetWindowTextW(hwnd, buf, n + 1)
    return buf.value


def cls_of(hwnd):
    buf = ctypes.create_unicode_buffer(256)
    user32.GetClassNameW(hwnd, buf, 256)
    return buf.value


def top_windows():
    out = []

    def cb(hwnd, lparam):
        if user32.IsWindowVisible(hwnd):
            out.append((hwnd, cls_of(hwnd), text_of(hwnd)))
        return True

    user32.EnumWindows(EnumProc(cb), 0)
    return out


def children(hwnd, deep=True):
    out = []

    def cb(h, lparam):
        out.append((h, cls_of(h), text_of(h), user32.GetDlgCtrlID(h),
                    bool(user32.IsWindowEnabled(h))))
        return True

    if deep:
        user32.EnumChildWindows(hwnd, EnumProc(cb), 0)
    else:
        # 仅直接子窗口
        def cb2(h, lparam):
            out.append((h, cls_of(h), text_of(h), user32.GetDlgCtrlID(h),
                        bool(user32.IsWindowEnabled(h))))
            return True
        user32.EnumChildWindows(hwnd, EnumProc(cb2), 0)
    return out


def find_top(key):
    key_l = key.lower()
    for hwnd, cls, txt in top_windows():
        if key_l in (txt or "").lower():
            return hwnd
    return None


def shot(hwnd, out):
    from PIL import Image
    rect = wt.RECT()
    user32.GetWindowRect(hwnd, ctypes.byref(rect))
    w, h = rect.right - rect.left, rect.bottom - rect.top
    hdc_win = user32.GetWindowDC(hwnd)
    hdc_mem = gdi32.CreateCompatibleDC(hdc_win)
    hbmp = gdi32.CreateCompatibleBitmap(hdc_win, w, h)
    gdi32.SelectObject(hdc_mem, hbmp)
    # flag 0：让窗口自行绘制（RichEdit 在 flag=2 下会画成白底，与实际显示不一致）
    ok = user32.PrintWindow(hwnd, hdc_mem, 0)
    class BMIH(ctypes.Structure):
        _fields_ = [("biSize", wt.DWORD), ("biWidth", wt.LONG), ("biHeight", wt.LONG),
                    ("biPlanes", wt.WORD), ("biBitCount", wt.WORD), ("biCompression", wt.DWORD),
                    ("biSizeImage", wt.DWORD), ("biXPelsPerMeter", wt.LONG), ("biYPelsPerMeter", wt.LONG),
                    ("biClrUsed", wt.DWORD), ("biClrImportant", wt.DWORD)]
    bmi = BMIH()
    bmi.biSize = ctypes.sizeof(BMIH)
    bmi.biWidth = w
    bmi.biHeight = -h
    bmi.biPlanes = 1
    bmi.biBitCount = 32
    buf = ctypes.create_string_buffer(w * h * 4)
    gdi32.GetDIBits(hdc_mem, hbmp, 0, h, buf, ctypes.byref(bmi), 0)
    img = Image.frombuffer("RGBA", (w, h), buf, "raw", "BGRA", 0, 1)
    img.convert("RGB").save(out)
    gdi32.DeleteObject(hbmp)
    gdi32.DeleteDC(hdc_mem)
    user32.ReleaseDC(hwnd, hdc_win)
    print("shot ok=%s %sx%s -> %s" % (ok, w, h, out))


BUTTON_CLASSES = ("tnewbutton", "tbutton", "tbitbtn", "button", "tnewradiobutton",
                  "tnewcheckbox", "tradiobutton", "tcheckbox")


def click(hwnd, label_key):
    k = label_key.lower()
    for h, cls, txt, cid, enabled in children(hwnd):
        if not enabled or not txt:
            continue
        c = cls.lower()
        if k in txt.lower() and any(c == b or c.endswith(b) for b in BUTTON_CLASSES):
            user32.PostMessageW(h, 0x00F5, 0, 0)
            print("clicked:", cls, "|", txt)
            return True
    print("NOT FOUND:", label_key)
    return False


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else "list"
    if cmd == "list":
        for hwnd, cls, txt in top_windows():
            print(hex(hwnd), cls, "|", txt[:80])
    elif cmd == "dump":
        hwnd = find_top(sys.argv[2])
        print("hwnd:", hwnd)
        if hwnd:
            for h, cls, txt, cid, en in children(hwnd):
                print(hex(h), cid, "en=%d" % en, cls, "|", txt[:100].replace("\n", "\\n"))
    elif cmd == "click":
        hwnd = find_top(sys.argv[2])
        print("hwnd:", hwnd)
        if hwnd:
            click(hwnd, sys.argv[3])
    elif cmd == "shot":
        hwnd = find_top(sys.argv[2])
        print("hwnd:", hwnd)
        if hwnd:
            shot(hwnd, sys.argv[3])


if __name__ == "__main__":
    main()
