# -*- coding: utf-8 -*-
"""CodeHub 编程学习 —— 桌面应用入口（pywebview + 本地静态服务）"""
import os
import sys
import ctypes
import socket
import threading
import functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

import webview


APP_NAME = "CodeHub"
APP_TITLE = "CodeHub · 编程学习"
APP_DIR_NAME = "CodeHub"


def resource_dir():
    """打包后资源位于 PyInstaller 临时解包目录；开发时位于脚本目录。"""
    if getattr(sys, "frozen", False):
        return getattr(sys, "_MEIPASS", os.path.dirname(sys.executable))
    return os.path.dirname(os.path.abspath(__file__))


def data_dir():
    base = os.environ.get("APPDATA") or os.path.expanduser("~")
    d = os.path.join(base, APP_DIR_NAME)
    os.makedirs(d, exist_ok=True)
    return d


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):  # 静默日志
        pass

    def end_headers(self):
        # 禁止缓存，保证更新后立即生效
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def bind_server(web_root):
    """优先使用固定端口，保证 localStorage 的源（origin）稳定，学习进度才能跨次启动保留。
    固定端口被占用时顺延尝试后续端口，全部不可用时退回系统分配端口。"""
    handler = functools.partial(QuietHandler, directory=web_root)
    for port in range(38271, 38291):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", port), handler)
            return server, port
        except OSError:
            continue
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    return server, server.server_address[1]


def start_server(web_root):
    server, port = bind_server(web_root)
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server, port


def set_dark_titlebar(dark):
    """让 Windows 窗口标题栏跟随深色/浅色主题。"""
    try:
        user32 = ctypes.windll.user32
        dwmapi = ctypes.windll.dwmapi
        hwnd = user32.FindWindowW(None, APP_TITLE)
        if not hwnd:
            return
        value = ctypes.c_int(1 if dark else 0)
        # DWMWA_USE_IMMERSIVE_DARK_MODE: Win10 2004+ 为 20，更早版本为 19
        for attr in (20, 19):
            dwmapi.DwmSetWindowAttribute(hwnd, attr, ctypes.byref(value), ctypes.sizeof(value))
        # 触发一次重绘，让标题栏立即刷新
        user32.RedrawWindow(hwnd, None, None, 0x0001 | 0x0002 | 0x0400 | 0x0080)
    except Exception:
        pass


class Api:
    """暴露给前端 JS 的桥接方法。"""

    def set_dark(self, dark):
        set_dark_titlebar(bool(dark))
        return True


def main():
    web_root = os.path.join(resource_dir(), "web")
    if not os.path.isdir(web_root):
        raise SystemExit("未找到 web 资源目录: " + web_root)

    server, port = start_server(web_root)
    url = "http://127.0.0.1:%d/index.html" % port

    storage = os.path.join(data_dir(), "storage")
    os.makedirs(storage, exist_ok=True)

    icon_path = os.path.join(resource_dir(), "icon.ico")
    window = webview.create_window(
        APP_TITLE,
        url=url,
        js_api=Api(),
        width=1380,
        height=880,
        min_size=(900, 620),
        background_color="#f4f6fb",
        text_select=True,
        confirm_close=False,
    )

    def on_closed():
        try:
            server.shutdown()
        except Exception:
            pass

    window.events.closed += on_closed

    # 仅测试用：设置 CODEHUB_DEBUG_PORT 环境变量可开启 WebView2 远程调试端口
    debug_port = os.environ.get("CODEHUB_DEBUG_PORT")
    if debug_port and debug_port.isdigit():
        webview.settings["REMOTE_DEBUGGING_PORT"] = int(debug_port)

    webview.start(
        gui="edgechromium",
        debug=False,
        private_mode=False,
        storage_path=storage,
        icon=icon_path if os.path.exists(icon_path) else None,
    )


if __name__ == "__main__":
    main()
