# -*- coding: utf-8 -*-
"""生成 CodeHub 安装包所需的品牌图片资源（左侧横幅 / 右上角小图 / 页面背景）。

左侧横幅分深/浅两套，各自与向导背景同源，避免"亮色海报贴在深色背景上"的割裂感：
  - dark ：底色取自 WizardBackColorDynamicDark (#0d1018)，顶部紫光 + 底部青光，浅灰紫文字；
  - light：底色取自 WizardBackColor (#f4f6fb)，顶部淡紫 + 底部淡青，深墨色文字。
两套排版一致，只换配色，保证跨主题风格统一。
输出到 installer/assets/，文件名带尺寸，供 Inno Setup 多 DPI 选择。
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "installer", "assets")
os.makedirs(OUT, exist_ok=True)

ICON = os.path.join(ROOT, "icon.png")
F_CN_B = r"C:\Windows\Fonts\msyhbd.ttc"
F_CN = r"C:\Windows\Fonts\msyh.ttc"
F_EN_B = r"C:\Windows\Fonts\segoeuib.ttf"
F_EN = r"C:\Windows\Fonts\segoeui.ttf"
F_MONO = r"C:\Windows\Fonts\consola.ttf"

# 主程序品牌色（web/css/app.css 的 --grad）
C1 = (0x6c, 0x5c, 0xe7)
C2 = (0x8b, 0x7c, 0xff)
C3 = (0x00, 0xb8, 0xd9)

LEFT_SIZES = [(202, 386), (269, 515), (336, 643), (403, 772), (430, 824), (534, 1022)]
SMALL_SIZES = [58, 77, 97, 116, 124, 143, 159]
BACK_SIZES = [(596, 432), (796, 576), (994, 720), (1193, 864), (1272, 922), (1471, 1066), (1630, 1148)]

# 与 CodeHub.iss 的 WizardBackColor / WizardBackColorDynamicDark 保持一致
BG_LIGHT = (0xf4, 0xf6, 0xfb)
BG_DARK = (0x0d, 0x10, 0x18)

# 左侧横幅两套主题的配色表
THEMES = {
    False: {   # light
        "bg": BG_LIGHT,
        "glow_top": (0xe6, 0xe0, 0xff), "glow_top_a": 0.95,
        "glow_bottom": (0xd8, 0xf6, 0xff), "glow_bottom_a": 0.95,
        "glow_mid": (255, 255, 255), "glow_mid_a": 0.0,
        "card_bg": (255, 255, 255, 255), "card_edge": (0, 0, 0, 0),
        "shadow": (20, 10, 80, 60),
        "title": (28, 26, 52), "title_a": 255,
        "title_shadow": (26, 16, 84, 0),
        "sub": (74, 70, 108), "sub_a": 240,
        "line": (108, 92, 231, 90),
        "chip_fill": (255, 255, 255, 210), "chip_line": (108, 92, 231, 110),
        "chip_txt": (44, 40, 80, 250),
        "code_fill": (255, 255, 255, 235), "code_line": (108, 92, 231, 86),
        "code_txt": (52, 46, 98, 242),
        "lang": (108, 104, 142, 220),
    },
    True: {    # dark
        "bg": BG_DARK,
        "glow_top": C1, "glow_top_a": 0.42,
        "glow_bottom": C3, "glow_bottom_a": 0.20,
        "glow_mid": C2, "glow_mid_a": 0.12,
        "card_bg": (22, 26, 44, 255), "card_edge": (255, 255, 255, 46),
        "shadow": (0, 0, 0, 130),
        "title": (236, 238, 250), "title_a": 250,
        "title_shadow": (0, 0, 0, 90),
        "sub": (176, 182, 208), "sub_a": 215,
        "line": (255, 255, 255, 70),
        "chip_fill": (255, 255, 255, 22), "chip_line": (139, 124, 255, 120),
        "chip_txt": (232, 232, 250, 245),
        "code_fill": (10, 14, 30, 150), "code_line": (139, 124, 255, 80),
        "code_txt": (206, 210, 236, 235),
        "lang": (150, 156, 186, 215),
    },
}


def font(path, size):
    return ImageFont.truetype(path, int(size))


def add_radial(arr, cx, cy, radius, color, alpha, power=2.0):
    """在 float 数组上叠加径向柔光（alpha 为中心强度）"""
    h, w = arr.shape[:2]
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt((xs - cx) ** 2 + (ys - cy) ** 2) / radius
    a = np.clip(1 - d, 0, 1) ** power * alpha
    for ch in range(3):
        arr[..., ch] = arr[..., ch] * (1 - a) + color[ch] * a
    return arr


def add_linear_glow(arr, cx, cy, rx, ry, color, alpha, power=2.0):
    """椭圆径向柔光，用于左侧横幅里的大面积紫/青晕染"""
    h, w = arr.shape[:2]
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((xs - cx) / rx) ** 2 + ((ys - cy) / ry) ** 2)
    a = np.clip(1 - d, 0, 1) ** power * alpha
    for ch in range(3):
        arr[..., ch] = arr[..., ch] * (1 - a) + color[ch] * a
    return arr


def to_img(arr):
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")


# ------------------------------------------------------------------ 左侧横幅
def _left_base(w, h, th):
    """该主题的底图（float 数组）：与右侧页面背景同源。

    关键：右侧 30% 宽度内把光晕平滑淡出到 0，使左图右缘严格等于
    WizardBackColor（#0d1018 / #f4f6fb），与右侧页面背景无缝衔接，
    不会出现"彩色块贴在深色底上"的边界线。
    """
    bg = np.array(th["bg"], dtype=np.float32)
    arr = np.zeros((h, w, 3), dtype=np.float32)
    arr[...] = bg
    arr = add_linear_glow(arr, w * 0.42, -h * 0.04, w * 1.05, h * 0.44,
                          th["glow_top"], th["glow_top_a"], power=1.8)
    arr = add_linear_glow(arr, w * 0.34, h * 1.02, w * 0.95, h * 0.40,
                          th["glow_bottom"], th["glow_bottom_a"], power=2.0)
    if th["glow_mid_a"] > 0:
        arr = add_linear_glow(arr, w * 0.78, h * 0.50, w * 0.45, h * 0.28,
                              th["glow_mid"], th["glow_mid_a"], power=2.0)

    # 边缘淡出遮罩（smoothstep）：右缘 + 底缘 + 顶缘
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    tx = np.clip((w - xs) / (w * 0.34), 0.0, 1.0)
    ty = np.clip(ys / (h * 0.10), 0.0, 1.0) * np.clip((h - ys) / (h * 0.14), 0.0, 1.0)
    t = tx * ty
    mask = (t * t * (3.0 - 2.0 * t))[..., None]
    arr = bg + (arr - bg) * mask
    return arr


def make_left(dark=False, base_w=534, base_h=1022):
    """以 534x1022 为基准绘制（2 倍超采样），再降采样到各 DPI 尺寸。
    所有半透明元素都画在独立图层上再 alpha_composite，避免直接画在 RGBA 上导致半透明失效。"""
    th = THEMES[dark]
    S = 2
    w, h = base_w * S, base_h * S
    img = to_img(_left_base(w, h, th)).convert("RGBA")

    def layer():
        return Image.new("RGBA", (w, h), (0, 0, 0, 0))

    # 图标卡片阴影 + 圆角卡片
    card = int(w * 0.30)
    cx = (w - card) // 2
    cy = int(h * 0.115)
    shadow = layer()
    ImageDraw.Draw(shadow).rounded_rectangle(
        [cx, cy + int(w * 0.022), cx + card, cy + card + int(w * 0.022)],
        radius=int(card * 0.30), fill=th["shadow"])
    shadow = shadow.filter(ImageFilter.GaussianBlur(w * 0.028))
    img = Image.alpha_composite(img, shadow)

    cardl = layer()
    ImageDraw.Draw(cardl).rounded_rectangle([cx, cy, cx + card, cy + card],
                                            radius=int(card * 0.30), fill=th["card_bg"],
                                            outline=th["card_edge"], width=max(2, int(w * 0.003)))
    img = Image.alpha_composite(img, cardl)
    icon = Image.open(ICON).convert("RGBA").resize((int(card * 0.80), int(card * 0.80)), Image.LANCZOS)
    img.alpha_composite(icon, (cx + (card - icon.width) // 2, cy + (card - icon.height) // 2))

    ov = layer()
    d = ImageDraw.Draw(ov)

    def center_text(y_top, text, f, fill, shadow=False):
        bb = d.textbbox((0, 0), text, font=f)
        tw = bb[2] - bb[0]
        x = (w - tw) / 2 - bb[0]
        if shadow:
            d.text((x, y_top + w * 0.010), text, font=f, fill=th["title_shadow"])
        d.text((x, y_top), text, font=f, fill=fill)
        return bb

    # 主标题
    f_title = font(F_EN_B, w * 0.185)
    bb = d.textbbox((0, 0), "CodeHub", font=f_title)
    title_h = bb[3] - bb[1]
    ty = h * 0.395
    center_text(ty - bb[1], "CodeHub", f_title, th["title"] + (th["title_a"],),
                shadow=th["title_shadow"][3] > 0)

    # 副标题
    f_sub = font(F_CN_B, w * 0.070)
    bb = d.textbbox((0, 0), "编程学习 · 积分成长", font=f_sub)
    sy = ty + title_h + h * 0.028
    center_text(sy - bb[1], "编程学习 · 积分成长", f_sub, th["sub"] + (th["sub_a"],))

    # 分隔线
    ly = int(sy + (bb[3] - bb[1]) + h * 0.030)
    d.rounded_rectangle([w * 0.40, ly, w * 0.60, ly + max(3, int(w * 0.008))], radius=9,
                        fill=th["line"])

    # 特性胶囊
    chips = ["17 课程", "115 章节", "396 习题"]
    chip_f = font(F_CN_B, w * 0.048)
    gap = w * 0.026
    pad = w * 0.052
    widths = []
    for c in chips:
        b2 = d.textbbox((0, 0), c, font=chip_f)
        widths.append(b2[2] - b2[0])
    ch_h = int(w * 0.128)
    total = sum(widths) + pad * len(chips) + gap * (len(chips) - 1)
    x = (w - total) / 2
    cy2 = int(ly + h * 0.040)
    for c, tw in zip(chips, widths):
        cw = tw + pad
        d.rounded_rectangle([x, cy2, x + cw, cy2 + ch_h], radius=ch_h // 2, fill=th["chip_fill"],
                            outline=th["chip_line"], width=max(2, int(w * 0.004)))
        b2 = d.textbbox((0, 0), c, font=chip_f)
        d.text((x + (cw - tw) / 2 - b2[0], cy2 + (ch_h - (b2[3] - b2[1])) / 2 - b2[1]), c, font=chip_f,
               fill=th["chip_txt"])
        x += cw + gap

    # 代码片段（装饰卡片）
    code_lines = ["while (learning) {", "    points += 10;", "    level++;", "}"]
    cf = font(F_MONO, w * 0.050)
    code = "\n".join(code_lines)
    b3 = d.multiline_textbbox((0, 0), code, font=cf, spacing=int(w * 0.034))
    cw_, ch_ = b3[2] - b3[0], b3[3] - b3[1]
    px = (w - cw_) / 2
    py = cy2 + ch_h + h * 0.050
    d.rounded_rectangle([px - w * 0.065, py - w * 0.050, px + cw_ + w * 0.065, py + ch_ + w * 0.055],
                        radius=int(w * 0.050), fill=th["code_fill"], outline=th["code_line"],
                        width=max(2, int(w * 0.003)))
    d.multiline_text((px - b3[0], py - b3[1]), code, font=cf, fill=th["code_txt"],
                     spacing=int(w * 0.034))

    # 底部语言列表
    f_lang = font(F_CN, w * 0.048)
    lang_line = "C · C++ · C# · Java · Rust · 高数 · 数据库"
    bb = d.textbbox((0, 0), lang_line, font=f_lang)
    center_text(h * 0.935 - (bb[3] - bb[1]) / 2 - bb[1], lang_line, f_lang,
                th["lang"])

    img = Image.alpha_composite(img, ov).convert("RGB")

    out = []
    suffix = "dark" if dark else "light"
    for (tw, thh) in LEFT_SIZES:
        r = img.resize((tw, thh), Image.LANCZOS)
        p = os.path.join(OUT, "left_%s_%dx%d.png" % (suffix, tw, thh))
        r.save(p)
        out.append(p)
    return out


# ------------------------------------------------------------------ 右上角小图
def make_small():
    base = 318
    icon = Image.open(ICON).convert("RGBA").resize((base, base), Image.LANCZOS)
    out = []
    for s in SMALL_SIZES:
        r = icon.resize((s, s), Image.LANCZOS)
        p = os.path.join(OUT, "small_%d.png" % s)
        r.save(p)
        out.append(p)
    return out


# ------------------------------------------------------------------ 页面背景
def make_back(w, h, dark):
    if dark:
        base = BG_DARK
        arr = np.zeros((h, w, 3), dtype=np.float32)
        arr[..., 0], arr[..., 1], arr[..., 2] = BG_DARK
        arr = add_radial(arr, w * 0.88, -h * 0.05, w * 0.75, (108, 92, 231), 0.26)
        arr = add_radial(arr, -w * 0.05, h * 1.02, w * 0.65, (0, 184, 217), 0.16)
    else:
        base = BG_LIGHT
        arr = np.zeros((h, w, 3), dtype=np.float32)
        arr[..., 0], arr[..., 1], arr[..., 2] = BG_LIGHT
        arr = add_radial(arr, w * 0.88, -h * 0.05, w * 0.75, (0xe6, 0xe0, 0xff), 0.95)
        arr = add_radial(arr, -w * 0.05, h * 1.02, w * 0.65, (0xd8, 0xf6, 0xff), 0.95)
    # 左缘淡出到纯底色：左侧横幅覆盖约 33% 宽度，其右缘正是该底色，
    # 故在 0~32% 保持纯底色、32%~48% 平滑过渡到光晕，两侧严格衔接
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    t = np.clip((xs - w * 0.32) / (w * 0.16), 0.0, 1.0)
    mask = (t * t * (3.0 - 2.0 * t))[..., None]
    arr = np.array(base, dtype=np.float32) + (arr - np.array(base, dtype=np.float32)) * mask
    return to_img(arr)


def make_backs():
    out = []
    for (w, h) in BACK_SIZES:
        for dark in (False, True):
            img = make_back(w, h, dark)
            name = "back_%s_%dx%d.png" % ("dark" if dark else "light", w, h)
            p = os.path.join(OUT, name)
            img.save(p)
            out.append(p)
    return out


def main():
    a = make_left(dark=False)
    a += make_left(dark=True)
    b = make_small()
    c = make_backs()
    print("left:", len(a), "small:", len(b), "back:", len(c))


if __name__ == "__main__":
    main()
