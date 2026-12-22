# -*- coding: utf-8 -*-
"""验证打包后的 exe：通过 WebView2 远程调试端口操作真实窗口，确认学习数据跨次启动保留。

用法：
  1. 设置环境变量 WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=9333 后启动 exe
  2. 运行本脚本：第一轮完成章节，第二轮确认积分仍在
"""
import json
import sys
import time
import urllib.request

import websocket  # websocket-client

PORT = 9333


def get_targets():
    with urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT, timeout=5) as r:
        return json.loads(r.read().decode("utf-8"))


def connect():
    targets = get_targets()
    page = [t for t in targets if t.get("type") == "page"][0]
    ws = websocket.create_connection(page["webSocketDebuggerUrl"], timeout=10)
    return ws


class CDP:
    def __init__(self, ws):
        self.ws = ws
        self.id = 0

    def call(self, method, params=None):
        self.id += 1
        self.ws.send(json.dumps({"id": self.id, "method": method, "params": params or {}}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == self.id:
                return msg.get("result", {})

    def eval(self, expr):
        r = self.call("Runtime.evaluate", {"expression": expr, "returnByValue": True})
        return r.get("result", {}).get("value")


def main(round_no):
    ws = connect()
    cdp = CDP(ws)
    time.sleep(1)
    pts = cdp.eval("document.getElementById('pointsNum').textContent")
    print("round", round_no, "points =", pts)
    if round_no == 1:
        assert pts == "0", "first launch should start at 0, got " + str(pts)
        cdp.eval("location.hash = '#/learn/c/c1'")
        time.sleep(1.5)
        cdp.eval("document.getElementById('markDoneBtn').click()")
        time.sleep(1.5)
        pts2 = cdp.eval("document.getElementById('pointsNum').textContent")
        print("after mark done =", pts2)
        assert pts2 == "15", "expected 15, got " + str(pts2)
        # 全对习题
        cdp.eval("""(() => {
            const ch = window.COURSES.c.chapters[0];
            ch.quiz.forEach((q, i) => {
                const b = document.querySelector('.quiz-opt[data-q="' + i + '"][data-o="' + q.answer + '"]');
                if (b) b.click();
            });
        })()""")
        time.sleep(0.5)
        cdp.eval("document.getElementById('quizSubmitBtn').click()")
        time.sleep(1.0)
        pts3 = cdp.eval("document.getElementById('pointsNum').textContent")
        print("after quiz =", pts3)
        assert pts3 == "30", "expected 30, got " + str(pts3)
        print("ROUND1 OK")
    else:
        assert pts == "30", "after restart expected 30, got " + str(pts)
        done = cdp.eval("JSON.stringify(Object.keys(Store.state.completedChapters))")
        print("completedChapters =", done)
        assert "c/c1" in done
        print("ROUND2 OK (persistence confirmed)")
    ws.close()


if __name__ == "__main__":
    main(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
