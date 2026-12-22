# -*- coding: utf-8 -*-
"""把纯文本许可协议/说明转成 RTF，供 Inno Setup 的 LicenseFile / InfoAfterFile 使用。

要点：
1. 纯文本里的手动折行会被 RichEdit 当成硬换行，排版很碎 → 续行合并回同一段。
2. Inno Setup 在深色样式下会把 RTF 的颜色替换成深色样式配色，所以这里不写颜色表，
   只保留字体/字号/加粗，保证浅色与深色外观都可读。
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INST = os.path.join(ROOT, "installer")

RTF_HEAD = (r"{\rtf1\ansi\ansicpg936\deff0\deflang2052"
            r"{\fonttbl{\f0\fnil\fcharset134 Microsoft YaHei UI;}}"
            r"\viewkind4\uc1\pard\f0\fs19 ")

HEAD_RE = re.compile(r"^[一二三四五六七八九]、")
ITEM_RE = re.compile(r"^\d+[.、]\s*")


def esc(text):
    out = []
    for ch in text:
        o = ord(ch)
        if ch == "\\":
            out.append("\\\\")
        elif ch == "{":
            out.append("\\{")
        elif ch == "}":
            out.append("\\}")
        elif o < 128:
            out.append(ch)
        elif o <= 0xFFFF:
            out.append("\\u%d?" % (o if o < 32768 else o - 65536))
        else:
            o -= 0x10000
            hi = 0xD800 + (o >> 10)
            lo = 0xDC00 + (o & 0x3FF)
            out.append("\\u%d?\\u%d?" % (hi - 65536, lo - 65536))
    return "".join(out)


def blocks(lines):
    """把行切成块：('title'|'version'|'head'|'item'|'text', text)。续行合并进上一块。"""
    out = []
    fresh = True   # 上一个物理行是空行 → 下一行一定开新块
    for i, raw in enumerate(lines):
        s = raw.strip()
        if s == "":
            fresh = True
            continue
        if i == 0:
            out.append(["title", s])
        elif i == 1 and s.startswith("版本"):
            out.append(["version", s])
        elif HEAD_RE.match(s):
            out.append(["head", s])
        elif ITEM_RE.match(s):
            out.append(["item", s])
        elif (not fresh) and out and out[-1][0] in ("item", "text"):
            out[-1][1] += s          # 续行：直接拼接（中文无需空格）
        else:
            out.append(["text", s])
        fresh = False
    return out


def convert(src, dst):
    text = open(src, "r", encoding="utf-8").read().replace("\r\n", "\n")
    body = []
    for idx, (kind, s) in enumerate(blocks(text.split("\n"))):
        # 每个段落显式写段前间距：小节标题 8pt、其余 4pt，避免标题与正文糊在一起。
        # 注意控制字后必须留空格分隔，否则 "\sb60" 紧跟 "1." 会被读成控制字 "\sb601"。
        gap = r"\sb0 " if idx == 0 else (r"\sb160 " if kind == "head" else r"\sb60 ")
        if kind == "title":
            body.append(r"\b\fs28 " + esc(s) + r"\b0\fs19\par" + "\n")
        elif kind == "head":
            body.append(gap + r"\b " + esc(s) + r"\b0\par" + "\n")
        else:
            body.append(gap + esc(s) + r"\par" + "\n")
    rtf = RTF_HEAD + "".join(body) + "}"
    with open(dst, "w", encoding="ascii", errors="strict") as f:
        f.write(rtf)
    print("wrote", dst, len(rtf), "bytes")


if __name__ == "__main__":
    convert(os.path.join(INST, "license.txt"), os.path.join(INST, "license.rtf"))
    convert(os.path.join(INST, "readme.txt"), os.path.join(INST, "readme.rtf"))
