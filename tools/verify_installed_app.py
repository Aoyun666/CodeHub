# -*- coding: utf-8 -*-
"""安装后回归：通过 CDP 校验已安装 exe 的数据与界面是否正常。"""
import json
import time
import urllib.request

import websocket  # type: ignore

JS = """
JSON.stringify({
  courses: Object.keys(COURSES).length,
  chapters: Object.values(COURSES).reduce((a,c)=>a+c.chapters.length,0),
  quiz: Object.values(COURSES).reduce((a,c)=>a+c.chapters.reduce((b,ch)=>b+(ch.quiz?ch.quiz.length:0),0),0),
  shop: SHOP_ITEMS.length,
  titles: SHOP_ITEMS.filter(i=>i.type==='title').length,
  juanwang: (SHOP_ITEMS.find(i=>i.name==='卷王')||{}).price,
  avatars: PRESET_AVATARS.length,
  skins: Object.keys(Skins.list||Skins).length,
  theme: document.documentElement.getAttribute('data-theme'),
  title: document.title
})
"""


def targets():
    with urllib.request.urlopen("http://127.0.0.1:9333/json", timeout=10) as r:
        return json.loads(r.read().decode("utf-8"))


def main():
    ts = [t for t in targets() if t.get("type") == "page"]
    ws = websocket.create_connection(ts[0]["webSocketDebuggerUrl"], timeout=20)
    ws.send(json.dumps({"id": 1, "method": "Runtime.evaluate",
                        "params": {"expression": JS, "returnByValue": True}}))
    while True:
        msg = json.loads(ws.recv())
        if msg.get("id") == 1:
            print(msg["result"]["result"]["value"])
            break
    ws.close()


if __name__ == "__main__":
    main()
