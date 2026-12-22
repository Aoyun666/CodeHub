# CodeHub 编程学习

> 编程学习 · 积分成长 —— 一款离线可用的编程学习桌面应用。

仿照 Programming Hub 的交互形态（侧边栏 + 顶栏 + 卡片布局 + 紫蓝渐变美学），
用 **Python（pywebview + Edge WebView2）+ 本地静态 SPA** 实现，全中文界面，完全离线可用。
**无会员、无付费、无广告**：所有功能免费开放，学习赚积分，积分在商城兑换奖励。

> **声明**：积分商城中的所有物品仅作为学习过程中的**自我奖励**与象征性目标。作者是**为爱发电**，纯属个人兴趣开发，**不会真的给予或兑现任何兑换**。

## 功能特性

- **17 门课程 / 115 章 / 396 道课后习题**
  - 编程语言 5 门：C、C++、C#、Java、Rust（各 10 章）
  - 其他课程 12 门：高等数学、线性代数、概率论与数理统计、MySQL 数据库、Redis、Python、
    数据结构与算法、操作系统、计算机网络、Linux、Git、Web 前端开发
  - 课程内容参考菜鸟教程、B 站热门课程（宋浩老师等）与 Programiz / Tutorialspoint / MDN 等权威站点
- **积分系统**（克制版规则）
  - 学完一章 **+15** 积分
  - 做完一章的课后习题 **+15** 积分（每章限一次，重做/提分不重复发放）
  - 全站 115 章满打满算 **3450** 积分
  - 习题只记录最好成绩，重复刷同一题组不重复给分
- **积分商城**（21 件商品，全部用积分兑换）
  - 生活奖励 8 件：咖啡、休息 15 分钟、小零食、游戏时间、电影票、技术书籍、机械键盘、心愿硬件基金
  - **所有物品均为自我奖励，作者不会真的给予兑换**
  - 专属称号 10 个：卷王（2500）等，购买即佩戴，可随时切换
  - 虚拟特权 3 件：流光头像框、个性签名、神秘盲盒（200 积分随机返 40~360）
- **13 套主题皮肤**：默认、春、夏、秋、冬、春节、元宵、清明、端午、七夕、中秋、重阳、圣诞
  - 每套皮肤都有浅色 / 深色两套配色，深浅色自动适配
- **头像系统**：文字头像（1~2 个字）、12 个预设头像、上传自定义图片（自动裁成正方形并压缩到 256×256）
  - 文字 / 预设 / 图片三种形态可任意双向切换
- **约 114 张权威来源插图**：Programiz、MathsIsFun、Pro Git、Scaler、Tutorialspoint、MDN、菜鸟教程等
  - 白底 figure 卡片展示，点击可放大（lightbox）
- **其他**：学习进度、积分、成就、搜索、代码语法高亮（C/C++/C#/Java/Rust/SQL/Python/JS/HTML/CSS 等）

## 运行

### 方式一：直接运行安装包（推荐）

下载 Release 中的 `CodeHub-Setup-1.3.exe`，双击安装即可：

- 支持自定义安装路径
- 可选组件：CodeHub 主程序 / 使用说明与许可协议
- 可选开始菜单文件夹、桌面快捷方式、开机自启
- 自动检测 Microsoft Edge WebView2 Runtime
- 卸载时可选择保留学习数据

### 方式二：从源码运行

```bash
pip install pywebview
python app.py
```

需要 Windows 10/11 与 Microsoft Edge WebView2 Runtime（Windows 11 已内置）。

### 方式三：自行打包

```bash
pip install pyinstaller
pyinstaller --noconfirm --clean --windowed --onefile --name "CodeHub" ^
  --icon "icon.ico" --add-data "web;web" --add-data "icon.ico;." ^
  --hidden-import "webview.platforms.edgechromium" --collect-all "webview" app.py
```

## 目录结构

```
CodeHub/
├── app.py                  # 桌面应用入口（pywebview + 本地 HTTP 静态服务）
├── icon.ico / icon.png     # 应用图标
├── web/                    # 前端 SPA（无需构建）
│   ├── index.html
│   ├── css/app.css
│   ├── js/
│   │   ├── store.js        # 状态与积分系统（localStorage）
│   │   ├── views.js        # 各页面渲染（首页/课程/学习/习题/商城/我的/设置）
│   │   ├── app.js          # 路由与外壳
│   │   ├── ui.js           # 通用 UI 与语法高亮
│   │   ├── skins.js        # 13 套皮肤
│   │   └── avatar.js       # 头像系统
│   ├── data/               # 17 门课程 + 商城 + 预设头像数据
│   └── img/                # 约 114 张课程插图
├── installer/              # Inno Setup 安装包脚本与素材
│   ├── CodeHub.iss
│   ├── ChineseSimplified.isl
│   ├── assets/             # 安装向导多 DPI 贴图
│   ├── rows_files.inc
│   ├── readme.txt / readme.rtf
│   └── license.txt / license.rtf
├── tools/                  # 自测脚本与素材生成脚本
└── 插图清单与课程来源.md    # 114 张插图清单 + 17 门课程参考来源
```

## 数据存储

所有学习进度、积分、订单、皮肤与头像设置都保存在本机的
`%APPDATA%\CodeHub` 目录（WebView2 的 localStorage），**不会上传到网络**。

## 测试

`tools/` 下是开发时使用的自动化自测脚本（Playwright + Edge / WebView2 CDP）：

| 脚本 | 覆盖内容 |
|---|---|
| `content_test.py` | 内容完整性：17 门课程结构、396 题、114 图可解码/尺寸/图注、无 JS 报错 |
| `ui_test.py` | 核心流程：学习、习题、积分、商城、深浅色、响应式 |
| `other_courses_test.py` | 其他课程子目录、学习与积分、设置页统计 |
| `skin_test.py` | 13 套皮肤 × 深浅色、对比度与可读性 |
| `shop_avatar_test.py` | 商城购买/盲盒/称号佩戴、头像三种形态双向切换 |
| `drive13.py` | Inno 安装向导全流程（深色） |
| `drive13_light.py` | Inno 安装向导全流程（浅色） |
| `verify_installed_app.py` | 安装后 exe 通过 CDP 校验数据 |

> 这些脚本是开发/验收工具，路径按本机环境写成（Edge、Inno Setup 6、WebView2 调试端口 9333），
> 换机器运行时需要按实际路径调整。

## 说明

- 本项目为个人学习自用项目，课程内容与插图来源见 `插图清单与课程来源.md`。
- 课程内容仅用于辅助学习，不构成任何考试或认证依据。
- **积分商城免责声明**：商城中的所有物品（生活奖励、专属称号、虚拟特权）均为**自我奖励**，仅用于激励自己坚持学习，属于象征性奖励。作者**为爱发电**，不会真的给予或兑现任何实物、服务或权益。
