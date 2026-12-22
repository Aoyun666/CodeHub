# -*- coding: utf-8 -*-
"""打包后的 exe 级校验：启动 dist/CodeHub.exe，通过 CDP 检查「其他课程」是否可用。"""
import json
import subprocess
import time
import urllib.request
import pathlib
import sys

import websocket  # type: ignore

ROOT = pathlib.Path(__file__).resolve().parent.parent
EXE = ROOT / "dist" / "CodeHub.exe"
PORT = 9334

CHECK_JS = """
JSON.stringify((() => {
  const all = Object.values(window.COURSES || {});
  let ch = 0, quiz = 0;
  all.forEach(c => { ch += c.chapters.length; c.chapters.forEach(x => quiz += x.quiz.length); });
  const nav = document.querySelector('.nav-item[data-view="more"]');
  return {
    courses: all.length, chapters: ch, quiz: quiz,
    lang: window.Store ? Store.langCourses().length : -1,
    other: window.Store ? Store.otherCourses().length : -1,
    hasNav: !!nav,
    navText: nav ? nav.textContent.trim() : ''
  };
})())
"""

PAGE_JS = """
JSON.stringify({
  secs: document.querySelectorAll('.more-sec').length,
  cards: document.querySelectorAll('.more-sec .course-card').length,
  title: (document.querySelector('.page-title') || {}).textContent || ''
})
"""


def get_page():
    for _ in range(40):
        try:
            with urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT, timeout=5) as r:
                ts = [t for t in json.loads(r.read().decode("utf-8")) if t.get("type") == "page"]
                if ts:
                    return ts[0]
        except Exception:
            pass
        time.sleep(0.5)
    return None


def ev(ws, expr, mid):
    ws.send(json.dumps({"id": mid, "method": "Runtime.evaluate",
                        "params": {"expression": expr, "returnByValue": True, "awaitPromise": True}}))
    while True:
        msg = json.loads(ws.recv())
        if msg.get("id") == mid:
            return msg["result"]["result"].get("value")


def main():
    env = dict(**__import__("os").environ)
    env["CODEHUB_DEBUG_PORT"] = str(PORT)
    p = subprocess.Popen([str(EXE)], env=env)
    fails = []
    try:
        page = get_page()
        if not page:
            print("CDP not ready")
            return 1
        ws = websocket.create_connection(page["webSocketDebuggerUrl"], timeout=20)
        time.sleep(2)
        info = json.loads(ev(ws, CHECK_JS, 1))
        print("exe info:", json.dumps(info, ensure_ascii=False))
        if info["courses"] != 17: fails.append("courses=%s" % info["courses"])
        if info["chapters"] != 115: fails.append("chapters=%s" % info["chapters"])
        if info["quiz"] != 396: fails.append("quiz=%s" % info["quiz"])
        if info["lang"] != 5 or info["other"] != 12: fails.append("group split wrong")
        if not info["hasNav"] or "其他课程" not in info["navText"]: fails.append("nav missing")
        ev(ws, "location.hash = '#/more'; 'ok'", 2)
        time.sleep(1.2)
        pg = json.loads(ev(ws, PAGE_JS, 3))
        print("more page:", json.dumps(pg, ensure_ascii=False))
        if pg["secs"] != 3: fails.append("more sections=%s" % pg["secs"])
        if pg["cards"] != 12: fails.append("more cards=%s" % pg["cards"])
        if pg["title"] != "其他课程": fails.append("more title=%s" % pg["title"])
        ws.close()
    finally:
        try:
            p.terminate()
        except Exception:
            pass
        time.sleep(1)
        subprocess.run(["taskkill", "/F", "/T", "/PID", str(p.pid)],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if fails:
        print("FAILS:", fails)
        return 1
    print("EXE MORE-COURSE CHECK PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
