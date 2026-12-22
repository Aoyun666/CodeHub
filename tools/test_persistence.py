# -*- coding: utf-8 -*-
"""验证 pywebview(EdgeChromium) + storage_path 下 localStorage 持久化。"""
import os
import sys
import time
import threading
import webview

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

import app as appmod  # noqa: E402


def run_round(tag, action):
    server, port = appmod.start_server(os.path.join(ROOT, "web"))
    url = "http://127.0.0.1:%d/index.html" % port
    storage = os.path.join(appmod.data_dir(), "storage_test")
    os.makedirs(storage, exist_ok=True)

    win = webview.create_window("CodeHubTest", url=url, width=1000, height=700)
    result = {}

    def worker():
        time.sleep(4)
        try:
            action(win, result)
        except Exception as e:
            result["error"] = repr(e)
        finally:
            win.destroy()

    webview.start(worker, gui="edgechromium", private_mode=False, storage_path=storage)
    try:
        server.shutdown()
    except Exception:
        pass
    print(tag, "=>", result)
    return result


def round1(win, result):
    pts0 = win.evaluate_js("document.getElementById('pointsNum').textContent")
    win.evaluate_js("location.hash = '#/learn/c/c1'")
    time.sleep(1.0)
    win.evaluate_js("document.getElementById('markDoneBtn').click()")
    time.sleep(1.0)
    pts1 = win.evaluate_js("document.getElementById('pointsNum').textContent")
    result["pts0"] = pts0
    result["pts1"] = pts1


def round2(win, result):
    result["pts"] = win.evaluate_js("document.getElementById('pointsNum').textContent")
    result["done"] = win.evaluate_js("JSON.stringify(Object.keys(Store.state.completedChapters))")


if __name__ == "__main__":
    # 每次测试前清空测试存储，避免上一轮结果干扰
    import shutil
    shutil.rmtree(os.path.join(appmod.data_dir(), "storage_test"), ignore_errors=True)
    r1 = run_round("round1", round1)
    r2 = run_round("round2", round2)
    ok = (r1.get("pts0") == "0" and r1.get("pts1") == "15" and r2.get("pts") == "15")
    print("PERSISTENCE OK" if ok else "PERSISTENCE FAILED")
    sys.exit(0 if ok else 1)
