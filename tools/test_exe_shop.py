# -*- coding: utf-8 -*-
"""exe 级验证：通过 CDP 操作真实打包后的 CodeHub 窗口，确认新版商城 / 称号 / 头像在 exe 内可用。

用法：
  $env:CODEHUB_DEBUG_PORT="9333"; .\\dist\\CodeHub.exe
  第一轮：python test_exe_shop.py 1
  第二轮（重启后）：python test_exe_shop.py 2
"""
import json
import sys
import time
import urllib.request

import websocket

PORT = 9333


def connect():
    with urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT, timeout=5) as r:
        targets = json.loads(r.read().decode("utf-8"))
    page = [t for t in targets if t.get("type") == "page"][0]
    return websocket.create_connection(page["webSocketDebuggerUrl"], timeout=15)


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
        r = self.call("Runtime.evaluate", {"expression": expr, "returnByValue": True, "awaitPromise": True})
        return r.get("result", {}).get("value")


def main(round_no):
    ws = connect()
    c = CDP(ws)
    time.sleep(1.2)
    if round_no == 1:
        info = c.eval("""(() => ({
            items: SHOP_ITEMS.length,
            titles: SHOP_ITEMS.filter(i => i.type === 'title').length,
            juanwang: SHOP_ITEMS.find(i => i.id === 'title').price,
            pending: JSON.stringify(SHOP_ITEMS).indexOf('待定'),
            presets: PRESET_AVATARS.length,
            hasAvatar: typeof Avatar !== 'undefined',
            shopText: (() => { location.hash='#/shop'; return ''; })()
        }))()""")
        time.sleep(0.8)
        shop_text = c.eval("document.getElementById('view').innerText")
        print("items/titles/juanwang/pending/presets:", info["items"], info["titles"], info["juanwang"], info["pending"], info["presets"])
        assert info["items"] == 21, info
        assert info["titles"] == 10, info
        assert info["juanwang"] == 2500, info
        assert info["pending"] == -1, "exe 内仍有「待定」文案"
        assert "待定" not in shop_text, "exe 商城页面仍显示待定"
        assert info["presets"] == 12 and info["hasAvatar"]
        print("EXE ROUND1 DATA OK")

        # 真实点击：给积分 → 买卷王 → 自动佩戴 → 换预设头像
        c.eval("Store.addPoints(6000, '测试'); App.render();")
        time.sleep(0.6)
        c.eval("document.querySelector('[data-buy=\"title\"]').click()")
        time.sleep(0.5)
        c.eval("document.getElementById('mOk').click()")
        time.sleep(0.8)
        st = c.eval("JSON.stringify({title: Store.state.title, pts: Store.state.points, owned: Store.state.owned})")
        print("after buy title:", st)
        assert '"title":"title"' in st, st

        c.eval("location.hash = '#/profile'")
        time.sleep(1.0)
        shown = c.eval("document.querySelector('.profile-title') ? document.querySelector('.profile-title').innerText : ''")
        print("profile title:", shown)
        assert "卷王" in shown

        c.eval("document.getElementById('profileAvatarBtn').click()")
        time.sleep(0.6)
        c.eval("document.querySelector('.av-opt[data-av-preset=\"robot\"]').click()")
        time.sleep(0.8)
        av = c.eval("JSON.stringify({preset: Store.state.avatarPreset, side: (document.querySelector('#userAvatar .av-emoji')||{}).textContent, prof: (document.querySelector('.profile-avatar .av-emoji')||{}).textContent})")
        print("avatar:", av)
        assert '"preset":"robot"' in av and "🤖" in av
        print("EXE ROUND1 INTERACTION OK")
    else:
        st = c.eval("JSON.stringify({title: Store.state.title, preset: Store.state.avatarPreset, pts: Store.state.points, side: (document.querySelector('#userAvatar .av-emoji')||{}).textContent})")
        print("after restart:", st)
        assert '"title":"title"' in st, st
        assert '"preset":"robot"' in st, st
        assert '"pts":3500' in st, st
        assert "🤖" in st, st
        print("EXE ROUND2 OK (shop/title/avatar persisted)")
    ws.close()


if __name__ == "__main__":
    main(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
