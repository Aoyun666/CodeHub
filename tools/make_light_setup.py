# -*- coding: utf-8 -*-
"""派生并编译「强制浅色」安装包，用于浅色界面截图核对。

做法：读 installer\CodeHub.iss，去掉 WizardStyle 里的 dynamic（否则跟随系统深色），
输出到 installer\out_light\CodeHub-Setup-light.exe，不动正式包。
用法：python tools/make_light_setup.py   然后运行 tools/drive13_light.py 截图。
"""
import io
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ISS = os.path.join(ROOT, "installer", "CodeHub.iss")
OUT_ISS = os.path.join(ROOT, "installer", "_light.iss")
ISCC = r"C:/Users/Administrator/AppData/Local/Programs/Inno Setup 6/ISCC.exe"


def main():
    src = io.open(ISS, encoding="utf-8").read()
    s = src.replace("OutputDir=out", "OutputDir=out_light")
    s = s.replace("OutputBaseFilename=CodeHub-Setup-{#AppVersion}", "OutputBaseFilename=CodeHub-Setup-light")
    s = s.replace("WizardStyle=modern dynamic includetitlebar", "WizardStyle=modern includetitlebar")
    io.open(OUT_ISS, "w", encoding="utf-8", newline="\r\n").write(s)
    r = subprocess.run([ISCC, OUT_ISS], cwd=os.path.join(ROOT, "installer"))
    return r.returncode


if __name__ == "__main__":
    sys.exit(main())
