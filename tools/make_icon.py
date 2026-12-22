# -*- coding: utf-8 -*-
"""生成应用图标 icon.ico（渐变圆角方块 + 代码括号）"""
import os
import math
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def lerp(c1, c2, t):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))


def make(size=512):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    # 渐变背景（对角：紫 -> 青）
    grad = Image.new("RGBA", (size, size))
    px = grad.load()
    c1 = (124, 92, 255)
    c2 = (34, 211, 238)
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2 * size - 2)
            r, g, b = lerp(c1, c2, t)
            px[x, y] = (r, g, b, 255)
    # 圆角遮罩
    mask = Image.new("L", (size, size), 0)
    md = ImageDraw.Draw(mask)
    radius = int(size * 0.27)
    md.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    img.paste(grad, (0, 0), mask)

    d = ImageDraw.Draw(img)
    w = int(size * 0.075)
    # 左尖括号 <
    d.line([(size * 0.36, size * 0.32), (size * 0.19, size * 0.5), (size * 0.36, size * 0.68)],
           fill=(255, 255, 255, 255), width=w, joint="curve")
    # 右尖括号 >
    d.line([(size * 0.64, size * 0.32), (size * 0.81, size * 0.5), (size * 0.64, size * 0.68)],
           fill=(255, 255, 255, 255), width=w, joint="curve")
    # 中间斜杠 /
    d.line([(size * 0.57, size * 0.27), (size * 0.43, size * 0.73)],
           fill=(255, 255, 255, 235), width=int(w * 0.86))

    # 端点圆角修饰
    for (x, y) in [(size * 0.36, size * 0.32), (size * 0.36, size * 0.68),
                   (size * 0.64, size * 0.32), (size * 0.64, size * 0.68),
                   (size * 0.19, size * 0.5), (size * 0.81, size * 0.5)]:
        r = w // 2
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, 255))
    return img


def main():
    base = make(512)
    ico_path = os.path.join(ROOT, "icon.ico")
    png_path = os.path.join(ROOT, "icon.png")
    base.save(png_path)
    base.save(ico_path, sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    print("icon saved:", ico_path, png_path)


if __name__ == "__main__":
    main()
