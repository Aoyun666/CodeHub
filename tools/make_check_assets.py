# -*- coding: utf-8 -*-
"""生成安装程序的「圆角卡片行 + 圆形勾选按钮」整行贴图，并输出 [Files] 清单。

每个可选项一行，整行画成一张 PNG（圆角卡片 + 圆形按钮 + 标题 + 徽标 + 右侧数值），
安装程序里每行只用一个 TBitmapImage，点击整行切换状态并换图 —— 不需要透明叠加、
不需要运行时排版。深浅色两套，按缩放档位各出一套，运行期取与实际缩放最接近的一档
1:1 贴图（控件尺寸 = 图片尺寸，不做任何重采样，文字不糊）。

输出：
  installer/assets/rows/r_{theme}_{scale}_{key}_{state}.png   卡片行（不透明）
  installer/assets/rows/h_{theme}_{scale}_{key}.png          分组标题（透明底）
  installer/rows_files.inc                                   [Files] 里的 dontcopy 条目

1x 设计基准：卡片宽 508（完成页 355）、高 44、圆角 12、圆形按钮直径 25（圆心 x=27），
标题 x=50，右侧数值右对齐，内边距 16。
"""
import io
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "installer", "assets", "rows")
INC = os.path.join(ROOT, "installer", "rows_files.inc")
os.makedirs(OUT, exist_ok=True)

SS = 4                                              # 超采样倍数
SCALES = [100, 125, 150, 160, 175, 200]
H = 44
HDR_H = 26
FONT = r"C:\Windows\Fonts\msyh.ttc"
FONT_B = r"C:\Windows\Fonts\msyhbd.ttc"

THEMES = {
    "light": {
        "off": {"fill": (255, 255, 255), "edge": (0xE3, 0xE1, 0xF3), "ring": (152, 148, 192),
                "ga": (0x6c, 0x5c, 0xe7), "gb": (0x8b, 0x7c, 0xff), "title": (26, 26, 48),
                "sub": (104, 106, 140), "badge_bg": (0xEC, 0xE8, 0xFF), "badge_tx": (0x5B, 0x4C, 0xD6),
                "hdr": (86, 88, 124)},
        "on":  {"fill": (0xF5, 0xF3, 0xFF), "edge": (0x8B, 0x7C, 0xFF), "ring": (152, 148, 192),
                "ga": (0x6c, 0x5c, 0xe7), "gb": (0x8b, 0x7c, 0xff), "title": (22, 18, 52),
                "sub": (96, 88, 156), "badge_bg": (0xE0, 0xD8, 0xFF), "badge_tx": (0x4B, 0x3C, 0xC8),
                "hdr": (86, 88, 124)},
        "dim": {"fill": (0xF7, 0xF7, 0xFC), "edge": (0xE6, 0xE4, 0xF2), "ring": (176, 172, 206),
                "ga": (0xB6, 0xAE, 0xEC), "gb": (0xC5, 0xBE, 0xF2), "title": (68, 68, 98),
                "sub": (134, 136, 166), "badge_bg": (0xEC, 0xEA, 0xF6), "badge_tx": (0x76, 0x72, 0x9A),
                "hdr": (86, 88, 124)},
    },
    "dark": {
        "off": {"fill": (0x15, 0x1A, 0x28), "edge": (0x27, 0x2E, 0x47), "ring": (108, 114, 158),
                "ga": (0x7c, 0x6c, 0xff), "gb": (0xa2, 0x8c, 0xff), "title": (228, 232, 246),
                "sub": (146, 154, 186), "badge_bg": (0x26, 0x24, 0x4C), "badge_tx": (0xB4, 0xA8, 0xFF),
                "hdr": (140, 148, 184)},
        "on":  {"fill": (0x1B, 0x1C, 0x3A), "edge": (0x6C, 0x5C, 0xE7), "ring": (108, 114, 158),
                "ga": (0x7c, 0x6c, 0xff), "gb": (0xa2, 0x8c, 0xff), "title": (240, 240, 255),
                "sub": (168, 164, 226), "badge_bg": (0x30, 0x2A, 0x66), "badge_tx": (0xC8, 0xBE, 0xFF),
                "hdr": (140, 148, 184)},
        "dim": {"fill": (0x13, 0x17, 0x23), "edge": (0x22, 0x28, 0x3D), "ring": (86, 92, 126),
                "ga": (0x4E, 0x47, 0x8C), "gb": (0x5D, 0x55, 0x9E), "title": (158, 164, 190),
                "sub": (112, 118, 146), "badge_bg": (0x20, 0x24, 0x38), "badge_tx": (0x8A, 0x86, 0xB6),
                "hdr": (140, 148, 184)},
    },
}

# key -> (宽度, 标题, 徽标, 右侧数值, 允许的状态)
ROWS = {
    "comp_main":      (508, "CodeHub 主程序", "必需", "16.5 MB", ["dim"]),
    "comp_docs":      (508, "使用说明与许可协议", "", "0.1 MB", ["off", "on"]),
    "task_desktop":   (508, "创建桌面快捷方式(D)", "", "", ["off", "on"]),
    "task_autostart": (508, "开机时自动启动 CodeHub（不推荐）", "", "", ["off", "on"]),
    "lic_yes":        (508, "我接受协议(A)", "", "", ["off", "on"]),
    "lic_no":         (508, "我不接受协议(D)", "", "", ["off", "on"]),
    "noicons":        (508, "不创建开始菜单文件夹(D)", "", "", ["off", "on"]),
    "run_app":        (355, "立即运行 CodeHub 编程学习", "", "", ["off", "on"]),
}

HDRS = {
    "shortcuts": "附加快捷方式：",
    "other": "其他任务：",
}


def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def render(theme, state, w, title, badge, sub):
    th = THEMES[theme][state]
    W, Hh = w * SS, H * SS
    img = Image.new("RGBA", (W, Hh), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    rad = 12 * SS
    bw = max(2, int(round(1.15 * SS)))
    d.rounded_rectangle([0, 0, W - 1, Hh - 1], radius=rad, fill=th["fill"])
    d.rounded_rectangle([bw // 2, bw // 2, W - 1 - bw // 2, Hh - 1 - bw // 2],
                        radius=max(1, rad - bw // 2), outline=th["edge"], width=bw)

    cx, cy, r = 27 * SS, Hh // 2, 12.5 * SS
    box = [cx - r, cy - r, cx + r, cy + r]
    ring_w = max(2, int(round(2.0 * SS)))

    if state == "off":
        d.ellipse(box, outline=th["ring"], width=ring_w)
    else:
        grad = Image.new("RGBA", (W, Hh), (0, 0, 0, 0))
        gp = grad.load()
        x0, x1 = max(0, int(cx - r) - 1), min(W - 1, int(cx + r) + 1)
        for y in range(Hh):
            col = lerp(th["ga"], th["gb"], y / max(1, Hh - 1))
            row = (col[0], col[1], col[2], 255)
            for x in range(x0, x1 + 1):
                gp[x, y] = row
        mask = Image.new("L", (W, Hh), 0)
        ImageDraw.Draw(mask).ellipse(box, fill=255)
        img.paste(grad, (0, 0), mask)
        pts = [(cx - r * 0.48, cy + r * 0.04),
               (cx - r * 0.13, cy + r * 0.39),
               (cx + r * 0.49, cy - r * 0.35)]
        lw = max(3, int(round(r * 0.27)))
        d.line(pts, fill=(255, 255, 255, 255), width=lw, joint="curve")
        rr = lw / 2.0
        for (px, py) in pts:
            d.ellipse([px - rr, py - rr, px + rr, py + rr], fill=(255, 255, 255, 255))

    f_title = ImageFont.truetype(FONT, int(round(13.5 * SS)))
    tx = 50 * SS
    bb = d.textbbox((0, 0), title, font=f_title)
    ty = (Hh - (bb[3] - bb[1])) / 2 - bb[1]
    d.text((tx, ty), title, font=f_title, fill=th["title"])
    x_after = tx + (bb[2] - bb[0])

    if badge:
        f_b = ImageFont.truetype(FONT_B, int(round(10.5 * SS)))
        b2 = d.textbbox((0, 0), badge, font=f_b)
        pw = (b2[2] - b2[0]) + 14 * SS
        ph = 18 * SS
        px0 = x_after + 10 * SS
        py0 = (Hh - ph) / 2
        d.rounded_rectangle([px0, py0, px0 + pw, py0 + ph], radius=ph / 2, fill=th["badge_bg"])
        d.text((px0 + 7 * SS - b2[0], py0 + (ph - (b2[3] - b2[1])) / 2 - b2[1]),
               badge, font=f_b, fill=th["badge_tx"])

    if sub:
        f_s = ImageFont.truetype(FONT, int(round(12.5 * SS)))
        b3 = d.textbbox((0, 0), sub, font=f_s)
        d.text((W - 16 * SS - (b3[2] - b3[0]) - b3[0],
                (Hh - (b3[3] - b3[1])) / 2 - b3[1]), sub, font=f_s, fill=th["sub"])

    return img


def render_hdr(theme, text, w=508):
    W, Hh = w * SS, HDR_H * SS
    img = Image.new("RGBA", (W, Hh), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT_B, int(round(12.5 * SS)))
    bb = d.textbbox((0, 0), text, font=f)
    d.text((2 * SS - bb[0], (Hh - (bb[3] - bb[1])) / 2 - bb[1]), text, font=f,
           fill=THEMES[theme]["off"]["hdr"] + (255,))
    return img


def main():
    for f in os.listdir(OUT):
        if f.endswith(".png"):
            os.remove(os.path.join(OUT, f))
    names = []
    for theme in ("light", "dark"):
        for s in SCALES:
            for key, (w, title, badge, sub, states) in ROWS.items():
                base = render(theme, states[0], w, title, badge, sub)
                for st in states:
                    img = base if st == states[0] else render(theme, st, w, title, badge, sub)
                    tw, th_ = max(1, round(w * s / 100)), max(1, round(H * s / 100))
                    nm = "r_%s_%d_%s_%s.png" % (theme, s, key, st)
                    img.resize((tw, th_), Image.LANCZOS).save(os.path.join(OUT, nm))
                    names.append(nm)
            for key, text in HDRS.items():
                base = render_hdr(theme, text)
                tw, th_ = max(1, round(508 * s / 100)), max(1, round(HDR_H * s / 100))
                nm = "h_%s_%d_%s.png" % (theme, s, key)
                base.resize((tw, th_), Image.LANCZOS).save(os.path.join(OUT, nm))
                names.append(nm)

    lines = ["; 由 tools/make_check_assets.py 自动生成，勿手改",
             "; 自绘圆形勾选行的贴图（仅解压到临时目录供脚本加载，不复制到安装目录）"]
    for nm in names:
        lines.append('Source: "assets\\rows\\%s"; Flags: dontcopy noencryption' % nm)
    io.open(INC, "w", encoding="utf-8", newline="\r\n").write("\n".join(lines) + "\n")
    total = sum(os.path.getsize(os.path.join(OUT, n)) for n in names)
    print("rows:", len(names), "bytes:", total, "inc:", INC)


if __name__ == "__main__":
    main()
