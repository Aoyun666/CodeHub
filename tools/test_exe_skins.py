# -*- coding: utf-8 -*-
"""验证打包后的 exe 内含皮肤系统：通过 WebView2 远程调试端口操作真实窗口。

用法（需先设置 CODEHUB_DEBUG_PORT=9333 启动 exe）：
  1. python tools/test_exe_skins.py 1   # 检查皮肤清单、切换皮肤、检查真实计算颜色
  2. 关闭 exe 重新启动后再跑：
  2. python tools/test_exe_skins.py 2   # 确认皮肤与深浅色跨次启动保留
"""
import json
import sys
import time
import urllib.request

import websocket  # websocket-client

PORT = 9333


def connect():
    with urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT, timeout=5) as r:
        targets = json.loads(r.read().decode("utf-8"))
    page = [t for t in targets if t.get("type") == "page"][0]
    return websocket.create_connection(page["webSocketDebuggerUrl"], timeout=10)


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
        res = r.get("result", {})
        if res.get("subtype") == "error":
            raise RuntimeError(res.get("description"))
        return res.get("value")


def main(round_no):
    ws = connect()
    cdp = CDP(ws)
    time.sleep(1.2)

    if round_no == 1:
        # 清一次状态，保证从干净状态开始
        cdp.eval("localStorage.removeItem('codehub_state_v1'); location.reload()")
        time.sleep(2.0)

        skins = cdp.eval("JSON.stringify(Skins.list.map(s => s.id))")
        ids = json.loads(skins)
        print("skins in exe:", len(ids), ids)
        assert len(ids) == 13, "exe 内皮肤数量应为 13，实际 %d" % len(ids)
        for need in ("spring", "summer", "autumn", "winter", "springfestival", "christmas"):
            assert need in ids, "缺少皮肤 " + need

        # 逐套切换，读真实计算后的背景色，确认不是“只改了个名字”
        seen = {}
        for sid in ids:
            cdp.eval("Skins.set('%s')" % sid)
            time.sleep(0.25)
            v = cdp.eval("JSON.stringify({skin: document.documentElement.getAttribute('data-skin'), bg: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(), stored: Store.state.skin, deco: getComputedStyle(document.querySelector('.hero-tag'),'::after').content})")
            info = json.loads(v)
            assert info["skin"] == sid, "data-skin 未更新: %s" % info
            assert info["stored"] == sid, "Store 未写入: %s" % info
            seen[sid] = info["bg"]
        uniq = len(set(seen.values()))
        print("unique --bg values:", uniq, "/", len(seen))
        assert uniq == 13, "13 套皮肤的背景色应互不相同，实际只有 %d 种" % uniq

        # 深色 + 圣诞，留作下一轮验证
        cdp.eval("Skins.set('christmas'); Store.setTheme('dark'); App.applyTheme();")
        time.sleep(0.4)
        st = cdp.eval("JSON.stringify({skin: document.documentElement.getAttribute('data-skin'), theme: document.documentElement.getAttribute('data-theme'), bg: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()})")
        print("state before exit:", st)
        info = json.loads(st)
        assert info["skin"] == "christmas" and info["theme"] == "dark"
        print("ROUND1 OK")
    else:
        st = cdp.eval("JSON.stringify({skin: document.documentElement.getAttribute('data-skin'), theme: document.documentElement.getAttribute('data-theme'), bg: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(), stored: Store.state.skin})")
        print("state after restart:", st)
        info = json.loads(st)
        assert info["skin"] == "christmas", "重启后皮肤未保留: %s" % info
        assert info["theme"] == "dark", "重启后深色模式未保留: %s" % info
        assert info["stored"] == "christmas"
        assert info["bg"].lower() == "#08120f", "重启后圣诞深色背景色不对: %s" % info["bg"]
        print("ROUND2 OK (skin persistence confirmed)")
    ws.close()


if __name__ == "__main__":
    main(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
