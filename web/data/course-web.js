/* ================= Web 前端基础 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.web = {
  id: 'web',
  name: 'Web 前端基础',
  badge: 'WEB',
  group: 'other',
  cat: 'cs',
  desc: 'HTML 搭骨架、CSS 做样式、JavaScript 加交互，从零构建一个能跑在浏览器里的网页。',
  level: '计算机专业基础',
  chapters: [
    {
      id: 'web1', title: 'HTML 基础', duration: '15 分钟',
      intro: 'HTML 是网页的骨架，它用标签描述页面里有什么内容。本章从最基本的文档结构讲起，介绍常用文本标签、链接、图片、列表和表格，最后了解 HTML5 新增的语义化标签和表单。',
      content: [
        { t: 'h2', v: 'HTML 是什么' },
        { t: 'p', v: 'HTML 全称超文本标记语言（HyperText Markup Language），它不是编程语言，而是一种标记语言：用一对对标签把内容包起来，告诉浏览器这段内容是标题、段落还是图片。浏览器读到标签后，按照规则把它渲染成我们看到的页面。' },
        { t: 'ul', v: ['HTML 负责页面的结构（有什么内容），CSS 负责表现（长什么样），JavaScript 负责行为（能做什么交互）。', 'HTML 标签通常成对出现，由开始标签和结束标签组成，内容写在中间。', '也有少数标签是单标签，不需要结束标签，例如换行、图片、输入框等。', '标签可以嵌套，但必须正确闭合，不能交叉嵌套，例如先开 A 再开 B，就要先关 B 再关 A。'] },
        { t: 'h2', v: '第一个网页' },
        { t: 'p', v: '一个标准的 HTML 文档由文档类型声明、根元素、头部和主体四部分组成。头部里的内容不会显示在页面上，主要用来描述页面信息；主体里的内容才是用户能看到的部分。' },
        { t: 'code', lang: 'html', label: 'index.html', v: '<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>我的第一个网页</title>\n</head>\n<body>\n    <h1>你好，世界！</h1>\n    <p>这是我用 HTML 写的第一个页面。</p>\n</body>\n</html>' },
        { t: 'table', head: ['组成部分', '作用'], rows: [['文档类型声明', '告诉浏览器这是 HTML5 文档，必须写在第一行'], ['html 元素', '整个文档的根元素，lang 属性指定页面语言'], ['head 元素', '页面头部，包含字符集、视口、标题、样式和脚本引用'], ['meta charset', '指定字符编码为 UTF-8，避免中文乱码'], ['title 元素', '显示在浏览器标签页上的标题'], ['body 元素', '页面主体，所有可见内容都写在这里']] },
        { t: 'h2', v: '常用文本标签' },
        { t: 'code', lang: 'html', label: '文本与排版', v: '<h1>一级标题</h1>\n<h2>二级标题</h2>\n<h3>三级标题</h3>\n\n<p>这是一个段落，段落之间会自动换行并留出间距。</p>\n\n<p>段落里可以包含 <strong>加粗强调</strong>、<em>斜体强调</em>、\n<mark>高亮标记</mark> 和 <span>行内容器</span>。</p>\n\n<!-- 这是 HTML 注释，不会显示在页面上 -->\n\n<p>第一行<br>第二行</p>\n\n<hr>' },
        { t: 'ul', v: ['标题标签 h1 到 h6：数字越小级别越高，一个页面通常只用一个 h1，有利于搜索引擎优化。', '段落标签 p：表示一段文字，浏览器会自动在段落前后添加间距。', 'strong 与 b：都表示加粗，strong 语义上表示重要内容；em 与 i：都表示斜体，em 表示强调。', 'br 是换行，hr 是水平分割线，两者都是单标签。', 'div 是块级容器，独占一行；span 是行内容器，不会换行，常用来给一小段文字单独设置样式。'] },
        { t: 'h2', v: '链接、图片与列表' },
        { t: 'code', lang: 'html', label: '超链接与图片', v: '<!-- 跳转到其他页面，target="_blank" 表示在新标签页打开 -->\n<a href="https://www.example.com" target="_blank">访问示例网站</a>\n\n<!-- 跳转到页面内的锚点 -->\n<a href="#section2">跳到第二部分</a>\n\n<!-- 图片：src 是路径，alt 是图片加载失败时的替代文字 -->\n<img src="images/logo.png" alt="网站标志" width="200">\n\n<!-- 图片也可以作为链接 -->\n<a href="index.html">\n    <img src="images/home.png" alt="返回首页">\n</a>' },
        { t: 'code', lang: 'html', label: '有序列表与无序列表', v: '<!-- 无序列表 -->\n<ul>\n    <li>HTML 结构</li>\n    <li>CSS 样式</li>\n    <li>JavaScript 交互</li>\n</ul>\n\n<!-- 有序列表 -->\n<ol>\n    <li>打开浏览器</li>\n    <li>输入网址</li>\n    <li>按回车访问</li>\n</ol>\n\n<!-- 列表可以嵌套 -->\n<ul>\n    <li>前端\n        <ul>\n            <li>HTML</li>\n            <li>CSS</li>\n        </ul>\n    </li>\n    <li>后端</li>\n</ul>' },
        { t: 'img', src: 'img/web/web-links-directory.png', alt: '用相对路径链接到同一个目录下的其他页面', cap: '用相对路径链接到同一个目录下的其他页面' },
        { t: 'h2', v: '表格' },
        { t: 'code', lang: 'html', label: '表格结构', v: '<table border="1">\n    <thead>\n        <tr>\n            <th>课程</th>\n            <th>难度</th>\n        </tr>\n    </thead>\n    <tbody>\n        <tr>\n            <td>HTML</td>\n            <td>入门</td>\n        </tr>\n        <tr>\n            <td>JavaScript</td>\n            <td>进阶</td>\n        </tr>\n    </tbody>\n</table>' },
        { t: 'ul', v: ['table 是表格，tr 是一行，td 是一个单元格，th 是表头单元格（默认加粗居中）。', 'thead、tbody、tfoot 分别表示表头、表体和表尾，便于样式设置和无障碍访问。', 'colspan 属性用于跨列合并单元格，rowspan 用于跨行合并单元格。', '表格只用于展示二维数据，不要用来做页面布局，页面布局应该使用 CSS 的弹性盒或网格。'] },
        { t: 'h2', v: '语义化标签与表单' },
        { t: 'p', v: 'HTML5 新增了一批语义化标签，用它们代替一堆无意义的 div，可以让代码结构更清晰，也有利于搜索引擎和屏幕阅读器理解页面。' },
        { t: 'code', lang: 'html', label: '语义化结构', v: '<body>\n    <header>页头，通常放 logo 和导航</header>\n    <nav>导航栏</nav>\n    <main>\n        <article>\n            <h2>文章标题</h2>\n            <section>文章的某一节内容</section>\n        </article>\n        <aside>侧边栏</aside>\n    </main>\n    <footer>页脚，通常放版权信息</footer>\n</body>' },
        { t: 'code', lang: 'html', label: '常用表单元素', v: '<form action="/login" method="post">\n    <label for="username">用户名</label>\n    <input type="text" id="username" name="username" placeholder="请输入用户名" required>\n\n    <label for="password">密码</label>\n    <input type="password" id="password" name="password" required>\n\n    <input type="email" name="email" placeholder="邮箱">\n    <input type="checkbox" name="agree"> 同意用户协议\n\n    <select name="city">\n        <option value="bj">北京</option>\n        <option value="sh">上海</option>\n    </select>\n\n    <textarea name="remark" rows="4" placeholder="备注"></textarea>\n    <button type="submit">登录</button>\n</form>' },
        { t: 'table', head: ['input 的 type 值', '作用'], rows: [['text', '单行文本输入框'], ['password', '密码输入框，内容显示为圆点'], ['email', '邮箱输入框，提交时自动校验格式'], ['number', '数字输入框，可限制范围和步长'], ['checkbox', '复选框，可多选'], ['radio', '单选框，同一 name 互斥'], ['file', '文件选择'], ['submit / button', '提交按钮 / 普通按钮']] },
        { t: 'tip', v: '<b>小提示：</b>写 HTML 时标签名和属性名都建议使用小写，属性值用双引号括起来。label 的 for 属性要和对应 input 的 id 一致，这样点击文字也能聚焦到输入框，对手机端体验尤其重要。' }
      ],
      quiz: [
        { q: '在 HTML 文档中，用于指定页面字符编码、避免中文乱码的标签是？', options: ['<title>', '<meta charset="UTF-8">', '<link rel="stylesheet">', '<body>'], answer: 1, explain: 'meta 标签的 charset 属性指定字符编码，设为 UTF-8 可以正确显示中文；title 是页面标题，不是编码设置。' },
        { q: '下列哪个标签表示行内容器，不会独占一行？', options: ['div', 'p', 'span', 'h1'], answer: 2, explain: 'span 是行内元素，只占据内容本身的宽度；div、p、h1 都是块级元素，会独占一行。' },
        { q: '要让图片加载失败时显示替代文字，应该使用 img 标签的哪个属性？', options: ['title', 'src', 'alt', 'name'], answer: 2, explain: 'alt 属性是图片的替代文本，图片无法显示时浏览器会展示它，同时也有利于无障碍阅读和搜索引擎优化。' }
      ]
    },
    {
      id: 'web2', title: 'CSS 样式与布局', duration: '18 分钟',
      intro: 'CSS 决定网页长什么样。本章从选择器和盒模型这两个基础概念讲起，然后介绍最常用的 Flex 弹性布局与 Grid 网格布局，最后讲响应式设计与移动端适配的基本思路。',
      content: [
        { t: 'h2', v: 'CSS 的三种引入方式' },
        { t: 'p', v: 'CSS 全称层叠样式表（Cascading Style Sheets），用来给 HTML 元素设置颜色、字体、尺寸、位置等外观样式。它有三种引入方式：行内样式、内部样式表和外部样式表，实际项目推荐使用外部样式表，便于复用和缓存。' },
        { t: 'code', lang: 'html', label: '三种引入方式', v: '<!-- 1. 行内样式：直接写在标签的 style 属性里，优先级最高 -->\n<p style="color: red; font-size: 16px;">红色文字</p>\n\n<!-- 2. 内部样式表：写在 head 里的 style 标签中 -->\n<head>\n    <style>\n        p { color: blue; }\n    </style>\n</head>\n\n<!-- 3. 外部样式表：最推荐，单独放在 css 文件中 -->\n<link rel="stylesheet" href="css/style.css">' },
        { t: 'h2', v: '选择器' },
        { t: 'code', lang: 'css', label: 'style.css', v: '/* 标签选择器：选中所有段落 */\np { color: #333; line-height: 1.6; }\n\n/* 类选择器：选中 class 为 card 的元素，最常用 */\n.card { background: #fff; border-radius: 8px; }\n\n/* ID 选择器：选中 id 为 header 的元素，一个页面中应唯一 */\n#header { height: 60px; }\n\n/* 后代选择器：选中 .nav 内部的所有 a 标签 */\n.nav a { color: #fff; text-decoration: none; }\n\n/* 子选择器：只选中 .nav 的直接子元素 a */\n.nav > a { font-weight: bold; }\n\n/* 伪类：鼠标悬停时的样式 */\n.btn:hover { background: #1e6fff; }\n\n/* 伪元素：在元素前添加内容 */\n.card::before { content: ""; display: block; height: 4px; }' },
        { t: 'table', head: ['选择器', '写法', '说明'], rows: [['标签选择器', 'p', '选中所有同名标签'], ['类选择器', '.card', '选中所有 class 含 card 的元素，可复用'], ['ID 选择器', '#header', '选中 id 为 header 的唯一元素'], ['后代选择器', '.nav a', '选中后代中的匹配元素'], ['并集选择器', 'h1, h2', '同时选中多个选择器'], ['伪类选择器', 'a:hover', '选中处于特定状态的元素']] },
        { t: 'p', v: '当多条规则同时作用于同一个元素时，CSS 会按优先级决定最终效果。优先级从高到低依次是：行内样式、ID 选择器、类选择器、标签选择器，同级别时后写的覆盖先写的。在属性值后加感叹号加 important 可以强制最高优先级，但应尽量避免使用。' },
        { t: 'h2', v: '盒模型' },
        { t: 'p', v: '页面上每个元素都可以看作一个矩形盒子，由内向外依次是内容区、内边距、边框和外边距。理解盒模型是掌握布局的关键，元素的宽度计算、间距控制都依赖它。' },
        { t: 'code', lang: 'css', label: '盒模型相关属性', v: '.box {\n    width: 200px;              /* 内容区宽度 */\n    height: 100px;             /* 内容区高度 */\n    padding: 20px;             /* 内边距：内容与边框之间的距离 */\n    border: 1px solid #ccc;    /* 边框：宽度 样式 颜色 */\n    margin: 10px auto;         /* 外边距：盒子与其他元素的距离，auto 可水平居中 */\n    box-sizing: border-box;    /* 让 width 包含 padding 和 border，推荐 */\n}\n\n/* 标准盒模型下实际宽度 = width + padding + border */\n/* 设置 border-box 后实际宽度就等于 width，布局更好算 */' },
        { t: 'ul', v: ['padding 和 margin 都可以分别设置上下左右四个方向，如 padding-top、margin-left。', '块级元素设置 margin: 0 auto 可以在父容器中水平居中。', '相邻块级元素的上下 margin 会合并取较大值，称为外边距塌陷，需要注意。', 'display 属性可以改变元素类型：block 块级、inline 行内、inline-block 行内块、none 隐藏。'] },
        { t: 'img', src: 'img/web/web-box-model.png', alt: 'CSS 盒模型：内容、内边距、边框、外边距四层', cap: 'CSS 盒模型：内容、内边距、边框、外边距四层' },
        { t: 'h2', v: 'Flex 弹性布局' },
        { t: 'p', v: '弹性盒布局是现代网页布局的首选方案，给容器设置 display: flex 后，它的直接子元素就变成弹性项目，可以方便地实现水平垂直居中、等分排列、自动换行等效果。' },
        { t: 'code', lang: 'css', label: 'Flex 布局示例', v: '/* 容器属性 */\n.container {\n    display: flex;\n    flex-direction: row;      /* 主轴方向：row 水平，column 垂直 */\n    justify-content: center;  /* 主轴对齐：center 居中，space-between 两端对齐 */\n    align-items: center;      /* 交叉轴对齐：center 垂直居中 */\n    gap: 16px;                /* 项目之间的间距 */\n    flex-wrap: wrap;          /* 允许换行 */\n    height: 300px;\n}\n\n/* 项目属性 */\n.item {\n    flex: 1;                  /* 平分剩余空间，相当于 flex-grow: 1 */\n    flex: 0 0 200px;          /* 不放大不缩小，固定 200px 宽 */\n    align-self: flex-end;     /* 单独设置该项目在交叉轴上的对齐 */\n}' },
        { t: 'code', lang: 'css', label: '经典的居中写法', v: '/* 水平垂直居中，最常用的写法 */\n.center {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 100vh;\n}\n\n/* 导航栏：左 logo 右菜单 */\n.navbar {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 0 24px;\n    height: 60px;\n}' },
        { t: 'img', src: 'img/web/web-flex.png', alt: 'Flex 布局：主轴与交叉轴上的对齐方式', cap: 'Flex 布局：主轴与交叉轴上的对齐方式' },
        { t: 'h2', v: 'Grid 网格布局与定位' },
        { t: 'code', lang: 'css', label: 'Grid 布局', v: '.grid {\n    display: grid;\n    /* 三列等宽，每列最小 150px，自动填充 */\n    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n    grid-template-rows: auto;\n    gap: 20px;\n}\n\n/* 指定某个元素跨越两列 */\n.grid .wide {\n    grid-column: span 2;\n}' },
        { t: 'table', head: ['position 值', '含义'], rows: [['static', '默认值，正常文档流'], ['relative', '相对自身原位置偏移，仍占据原来的空间'], ['absolute', '相对最近的已定位祖先元素定位，脱离文档流'], ['fixed', '相对浏览器视口定位，滚动页面时位置不变'], ['sticky', '在滚动到临界点前表现为 relative，之后表现为 fixed']] },
        { t: 'img', src: 'img/web/web-grid-lines.png', alt: 'Grid 布局：行、列与网格线编号', cap: 'Grid 布局：行、列与网格线编号' },
        { t: 'h2', v: '响应式与媒体查询' },
        { t: 'p', v: '同一份网页需要在手机、平板、电脑上都能正常显示，这就是响应式设计。常用手段包括使用相对单位、设置视口标签、以及用媒体查询针对不同屏幕宽度写不同样式。' },
        { t: 'code', lang: 'css', label: '媒体查询', v: '/* 默认样式：桌面端 */\n.container {\n    width: 1200px;\n    margin: 0 auto;\n}\n\n/* 屏幕宽度小于等于 768px 时生效，一般是手机 */\n@media (max-width: 768px) {\n    .container {\n        width: 100%;\n        padding: 0 12px;\n    }\n    .navbar {\n        flex-direction: column;\n    }\n}\n\n/* 使用相对单位，让尺寸随屏幕缩放 */\nhtml { font-size: 16px; }\n.title { font-size: 1.5rem; }   /* 1.5 倍根元素字号 */\n.wrap { width: 100%; max-width: 1200px; }' },
        { t: 'tip', v: '<b>小提示：</b>新手最推荐在全局样式里先写 box-sizing: border-box，这样设置的宽度就包含内边距和边框，计算布局不容易出错。另外，一定要给移动端页面加上 viewport 的 meta 标签，否则手机上会按桌面宽度缩小显示，字会小得看不清。' }
      ],
      quiz: [
        { q: '在 CSS 中，要让一个 div 内的子元素水平垂直居中，使用 Flex 布局应该怎么设置容器？', options: ['display: flex; justify-content: center; align-items: center;', 'display: block; margin: 0 auto;', 'position: relative; left: 50%;', 'float: left;'], answer: 0, explain: 'justify-content 控制主轴（默认水平）对齐，align-items 控制交叉轴（默认垂直）对齐，两者都设为 center 即可实现水平垂直居中。' },
        { q: '关于 CSS 盒模型，设置 box-sizing: border-box 后，元素的 width 指的是什么？', options: ['仅内容区的宽度', '内容区加内边距的宽度', '内容区加内边距加边框的宽度', '内容区加内边距加边框加外边距的宽度'], answer: 2, explain: 'border-box 让 width 包含内容区、内边距和边框，不包含外边距；默认的 content-box 则只包含内容区。' },
        { q: '下列哪种选择器的优先级最高？', options: ['标签选择器 p', '类选择器 .card', 'ID 选择器 #header', '通配符选择器 *'], answer: 2, explain: '优先级从高到低依次是行内样式、ID 选择器、类选择器、标签选择器、通配符，所以 ID 选择器在选项中最高的。' }
      ]
    },
    {
      id: 'web3', title: 'JavaScript 基础', duration: '18 分钟',
      intro: 'JavaScript 是网页的大脑，它让页面能响应用户操作、动态修改内容、与服务器交换数据。本章介绍变量与数据类型、函数、数组与对象、条件循环以及 ES6 的常用新特性。',
      content: [
        { t: 'h2', v: 'JavaScript 是什么' },
        { t: 'p', v: 'JavaScript 是一门运行在浏览器中的脚本语言，最初只是用来做表单验证，现在已经发展为可以写前端、后端、移动应用、桌面应用的通用语言。在网页中，它通过 script 标签引入，可以操作页面元素、监听用户事件、发起网络请求。' },
        { t: 'ul', v: ['JavaScript 是弱类型、动态类型的解释型语言，变量不需要声明类型。', '它是单线程的，通过事件循环和异步回调来处理耗时操作，不会阻塞页面。', '浏览器中通过 script 标签引入，可以写在 head 或 body 中，也可以引入外部 js 文件。', '调试时按 F12 打开开发者工具，在 Console 面板可以查看输出和报错信息。'] },
        { t: 'code', lang: 'html', label: '引入 JavaScript', v: '<!-- 内部脚本，建议放在 body 末尾，保证元素已加载 -->\n<body>\n    <button id="btn">点我</button>\n\n    <script>\n        const btn = document.getElementById("btn");\n        btn.onclick = function () {\n            alert("你点击了按钮");\n        };\n    </script>\n</body>\n\n<!-- 外部脚本 -->\n<script src="js/main.js"></script>' },
        { t: 'img', src: 'img/web/web-js-browser.png', alt: '浏览器由渲染引擎和 JavaScript 引擎组成', cap: '浏览器由渲染引擎和 JavaScript 引擎组成' },
        { t: 'img', src: 'img/web/web-js-execution.png', alt: '页面加载后 JavaScript 的执行顺序', cap: '页面加载后 JavaScript 的执行顺序' },
        { t: 'h2', v: '变量与数据类型' },
        { t: 'code', lang: 'js', label: '变量与类型', v: '// 声明变量：const 声明常量，let 声明可变的变量，推荐优先用 const\nconst PI = 3.14159;\nlet count = 0;\ncount = count + 1;\n\n// 基本数据类型\nlet str = "你好";          // 字符串 string\nlet num = 42;              // 数字 number\nlet flag = true;           // 布尔 boolean\nlet empty = null;          // 空值 null\nlet undef;                 // 未定义 undefined\n\n// 模板字符串，可以嵌入变量\nconst name = "小明";\nconsole.log("你好，" + name);\nconsole.log("你好，" + name + "，你有 " + count + " 条消息");\n\n// 判断类型\nconsole.log(typeof str);   // string\nconsole.log(typeof num);   // number\nconsole.log(Array.isArray([1, 2]));  // true' },
        { t: 'table', head: ['数据类型', '说明', '示例'], rows: [['string', '字符串，单双引号或反引号包裹', '"hello"'], ['number', '数字，包括整数和浮点数', '42、3.14'], ['boolean', '布尔值', 'true、false'], ['null', '表示空值，需主动赋值', 'let a = null'], ['undefined', '声明但未赋值的变量', 'let b'], ['object', '对象，包括数组、函数等', '{ name: "小明" }']] },
        { t: 'p', v: '注意 JavaScript 是弱类型语言，使用加号时如果有一边是字符串，另一边会被自动转换成字符串再拼接。所以数字相加和字符串拼接要小心区分，必要时用 Number 函数显式转换类型。' },
        { t: 'h2', v: '函数与箭头函数' },
        { t: 'code', lang: 'js', label: '函数定义与调用', v: '// 函数声明\nfunction add(a, b) {\n    return a + b;\n}\n\n// 函数表达式\nconst sub = function (a, b) {\n    return a - b;\n};\n\n// 箭头函数：ES6 新增，写法更简洁\nconst multiply = (a, b) => a * b;\nconst square = x => x * x;\n\nconsole.log(add(1, 2));        // 3\nconsole.log(multiply(3, 4));   // 12\n\n// 默认参数\nfunction greet(name = "访客") {\n    return "你好，" + name;\n}\nconsole.log(greet());          // 你好，访客\n\n// 箭头函数与普通函数的重要区别：箭头函数没有自己的 this' },
        { t: 'h2', v: '数组与对象' },
        { t: 'code', lang: 'js', label: '数组常用方法', v: 'const list = [1, 2, 3, 4, 5];\n\nconsole.log(list.length);          // 5\nconsole.log(list[0]);              // 1\n\n// 遍历的几种方式\nfor (let i = 0; i < list.length; i++) {\n    console.log(list[i]);\n}\nlist.forEach(function (item, index) {\n    console.log(index, item);\n});\n\n// map：把每个元素映射成新值，返回新数组\nconst doubled = list.map(n => n * 2);      // [2, 4, 6, 8, 10]\n\n// filter：过滤出满足条件的元素\nconst evens = list.filter(n => n % 2 === 0);  // [2, 4]\n\n// reduce：把数组归约成一个值\nconst sum = list.reduce((total, n) => total + n, 0);  // 15\n\n// push 添加、pop 删除末尾元素\nlist.push(6);\nconst last = list.pop();' },
        { t: 'code', lang: 'js', label: '对象与解构', v: '// 对象：键值对的集合\nconst user = {\n    name: "小明",\n    age: 18,\n    hobbies: ["编程", "篮球"],\n    sayHi: function () {\n        console.log("我是" + this.name);\n    }\n};\n\n// 访问属性\nconsole.log(user.name);\nconsole.log(user["age"]);\nuser.sayHi();\n\n// 解构赋值：一次性取出多个属性\nconst { name, age } = user;\nconsole.log(name, age);\n\n// 展开运算符：复制或合并对象与数组\nconst copy = { ...user, age: 20 };\nconst merged = [...user.hobbies, "音乐"];' },
        { t: 'h2', v: '条件判断与循环' },
        { t: 'code', lang: 'js', label: '流程控制', v: 'const score = 85;\n\nif (score >= 90) {\n    console.log("优秀");\n} else if (score >= 60) {\n    console.log("及格");\n} else {\n    console.log("不及格");\n}\n\n// 三元运算符\nconst result = score >= 60 ? "及格" : "不及格";\n\n// for 循环\nfor (let i = 1; i <= 5; i++) {\n    console.log(i);\n}\n\n// for...of 遍历数组的值\nfor (const item of [1, 2, 3]) {\n    console.log(item);\n}\n\n// for...in 遍历对象的键\nfor (const key in user) {\n    console.log(key, user[key]);\n}\n\n// while 循环\nlet n = 0;\nwhile (n < 3) {\n    n++;\n}' },
        { t: 'ul', v: ['判断相等时推荐使用三个等号，它会同时比较值和类型，避免隐式类型转换带来的坑。', '逻辑运算符与或非使用两个和号、两个竖线和感叹号，短路特性常用于设置默认值。', '空值合并运算符两个问号表示仅当左侧为 null 或 undefined 时取右侧值。', '可选链操作符是一个点前面加问号，用于安全访问可能为空的嵌套属性。'] },
        { t: 'tip', v: '<b>小提示：</b>学习 JavaScript 时要尽早习惯用浏览器开发者工具的 Console 面板：把想验证的代码直接敲进去回车就能看到结果，报错信息也会显示在这里。调试时可以在代码里打断点，一步步查看变量的值，比反复打印高效得多。' }
      ],
      quiz: [
        { q: '在 JavaScript 中，下列哪个关键字用于声明一个不能被重新赋值的常量？', options: ['var', 'let', 'const', 'static'], answer: 2, explain: 'const 声明常量，一旦赋值就不能再指向其他值；let 和 var 声明的是可变变量。' },
        { q: '表达式 typeof "hello" 的结果是？', options: ['string', 'number', 'object', 'boolean'], answer: 0, explain: 'typeof 运算符返回数据类型的字符串名称，字符串的类型是 string。' },
        { q: '要过滤数组中的偶数，下列哪个数组方法最合适？', options: ['map', 'filter', 'forEach', 'push'], answer: 1, explain: 'filter 根据回调函数的返回值筛选元素并返回新数组；map 用于映射转换，forEach 只是遍历，push 用于添加元素。' }
      ]
    },
    {
      id: 'web4', title: 'DOM 与事件', duration: '17 分钟',
      intro: 'JavaScript 之所以能让网页“动起来”，靠的就是 DOM 和事件。本章讲解如何用 JS 查找和修改页面元素、动态创建节点，以及如何监听和处理用户的各种操作事件，最后介绍事件冒泡与委托。',
      content: [
        { t: 'h2', v: '什么是 DOM' },
        { t: 'p', v: 'DOM 全称文档对象模型（Document Object Model），浏览器会把 HTML 文档解析成一棵由节点组成的树，每个标签、每段文字都是一个节点，JavaScript 通过操作这些节点对象来动态改变页面。' },
        { t: 'code', lang: 'js', label: 'DOM 树结构示意', v: 'document\n  └── html\n       ├── head\n       │    └── title  "我的网页"\n       └── body\n            ├── h1     "标题"\n            └── ul\n                 ├── li  "第一项"\n                 └── li  "第二项"\n\n说明：\n- document 是整棵树的入口对象\n- 每个元素节点都有 tagName、id、className、textContent 等属性\n- 修改节点属性，页面会立即重新渲染' },
        { t: 'h2', v: '查找元素' },
        { t: 'code', lang: 'js', label: '选择器查找', v: '// 根据 id 查找，返回单个元素\nconst box = document.getElementById("box");\n\n// 根据 CSS 选择器查找，返回第一个匹配的元素\nconst title = document.querySelector(".title");\nconst btn = document.querySelector("#submit");\n\n// 根据 CSS 选择器查找所有匹配元素，返回 NodeList\nconst items = document.querySelectorAll(".item");\n\n// NodeList 可以转成数组再使用数组方法\nconst arr = Array.from(items);\narr.forEach(el => console.log(el.textContent));\n\n// 注意：NodeList 是类数组，只有 length 和 forEach，没有 map 和 filter' },
        { t: 'h2', v: '修改元素' },
        { t: 'code', lang: 'js', label: '读写内容、属性与样式', v: 'const el = document.querySelector("#box");\n\n// 读写文本内容，会转义 HTML，安全\nel.textContent = "新的内容";\nconsole.log(el.textContent);\n\n// 读写 HTML 内容，会解析标签，注意 XSS 风险\nel.innerHTML = "<strong>加粗文字</strong>";\n\n// 读写普通属性\nel.setAttribute("data-id", "1001");\nconsole.log(el.getAttribute("data-id"));\nel.removeAttribute("data-id");\n\n// 修改样式\nel.style.color = "red";\nel.style.fontSize = "20px";\n\n// 通过切换类名控制样式，推荐做法\nel.classList.add("active");\nel.classList.remove("hidden");\nel.classList.toggle("dark");\nel.classList.contains("active");' },
        { t: 'table', head: ['属性/方法', '作用'], rows: [['textContent', '读写纯文本内容，不解析 HTML 标签'], ['innerHTML', '读写 HTML 内容，会解析标签'], ['value', '读写表单输入框的值'], ['style', '读写行内样式，属性名用驼峰写法'], ['classList', '操作元素类名，提供 add、remove、toggle、contains'], ['dataset', '读写以 data 开头的自定义属性']] },
        { t: 'h2', v: '创建与删除节点' },
        { t: 'code', lang: 'js', label: '动态增删元素', v: 'const list = document.querySelector("#list");\n\n// 创建新元素\nconst li = document.createElement("li");\nli.textContent = "新的一项";\nli.className = "item";\n\n// 追加到父元素末尾\nlist.appendChild(li);\n\n// 插入到某个元素之前\nconst first = list.firstElementChild;\nlist.insertBefore(li, first);\n\n// 删除元素\nli.remove();\n// 老写法：list.removeChild(li);\n\n// 替换元素\nconst newItem = document.createElement("li");\nnewItem.textContent = "替换后的内容";\nlist.replaceChild(newItem, first);' },
        { t: 'h2', v: '事件监听' },
        { t: 'p', v: '事件是用户或浏览器触发的动作，比如点击、输入、滚动、页面加载完成。用 addEventListener 给元素绑定事件处理函数，事件发生时函数就会被调用，并且会收到一个事件对象，里面包含事件的各种信息。' },
        { t: 'code', lang: 'js', label: 'addEventListener 用法', v: 'const btn = document.querySelector("#btn");\n\n// 绑定点击事件\nbtn.addEventListener("click", function (event) {\n    console.log("点击了按钮");\n    console.log(event.target);       // 触发事件的元素\n    console.log(event.clientX, event.clientY);  // 鼠标坐标\n});\n\n// 使用箭头函数简写\nbtn.addEventListener("click", () => {\n    alert("你好");\n});\n\n// 输入框实时监听\nconst input = document.querySelector("#username");\ninput.addEventListener("input", (e) => {\n    console.log("当前输入：" + e.target.value);\n});\n\n// 表单提交时阻止默认跳转\nconst form = document.querySelector("#loginForm");\nform.addEventListener("submit", (e) => {\n    e.preventDefault();\n    console.log("阻止了表单默认提交");\n});\n\n// 页面加载完成后再执行\nwindow.addEventListener("load", () => {\n    console.log("页面所有资源加载完毕");\n});' },
        { t: 'table', head: ['常见事件', '触发时机'], rows: [['click', '鼠标点击元素时'], ['input', '输入框内容发生变化时，实时触发'], ['change', '输入框失去焦点且内容变化，或下拉框选项变化'], ['submit', '表单提交时'], ['focus / blur', '元素获得 / 失去焦点时'], ['keydown / keyup', '键盘按下 / 松开时'], ['scroll', '页面或元素滚动时'], ['DOMContentLoaded', 'DOM 解析完成，无需等待图片等资源']] },
        { t: 'h2', v: '事件冒泡与事件委托' },
        { t: 'p', v: '事件冒泡是指一个元素上的事件会向上传播给父元素、祖先元素，直到 document。利用这个特性可以做事件委托：只在父元素上绑定一个监听器，统一处理所有子元素的事件，既节省内存，也能处理动态新增的元素。' },
        { t: 'code', lang: 'js', label: '事件委托示例', v: 'const list = document.querySelector("#list");\n\n// 只在 ul 上绑定一次事件，处理所有 li 的点击\nlist.addEventListener("click", (e) => {\n    if (e.target.tagName === "LI") {\n        console.log("点击了：" + e.target.textContent);\n        e.target.classList.toggle("done");\n    }\n});\n\n// 阻止事件继续冒泡\nelem.addEventListener("click", (e) => {\n    e.stopPropagation();\n});\n\n// 阻止默认行为，例如链接跳转\nelem.addEventListener("click", (e) => {\n    e.preventDefault();\n});' },
        { t: 'tip', v: '<b>小提示：</b>用 JS 操作元素前一定要确保元素已经加载完成，否则会报空指针错误。解决方法有两种：把 script 放在 body 的最后，或者把代码放进 DOMContentLoaded 事件里。另外，修改元素内容优先用 textContent 而不是 innerHTML，可以避免用户输入的内容被当成标签执行，防止 XSS 攻击。' }
      ],
      quiz: [
        { q: '要查找页面上所有 class 为 item 的元素，应该使用哪个方法？', options: ['document.getElementById("item")', 'document.querySelector(".item")', 'document.querySelectorAll(".item")', 'document.getElementsByTagName("item")'], answer: 2, explain: 'querySelectorAll 返回所有匹配的元素；querySelector 只返回第一个，getElementById 按 id 查找，getElementsByTagName 按标签名查找。' },
        { q: '事件委托的实现依赖于事件的什么特性？', options: ['事件冒泡', '事件捕获', '事件循环', '事件队列'], answer: 0, explain: '事件委托利用事件冒泡，子元素的事件会向上传播到父元素，因此只需在父元素上绑定一个监听器就能处理所有子元素的事件。' },
        { q: '在表单的 submit 事件处理函数中，要阻止表单的默认提交行为，应该调用什么方法？', options: ['event.stopPropagation()', 'event.preventDefault()', 'return true', 'event.cancel()'], answer: 1, explain: 'preventDefault 阻止元素的默认行为；stopPropagation 是阻止事件冒泡，两者作用不同。' }
      ]
    },
    {
      id: 'web5', title: '前后端交互与 HTTP', duration: '17 分钟',
      intro: '现代网页的数据几乎都来自服务器。本章讲解浏览器与服务器之间如何通过 HTTP 通信，重点介绍 fetch 发起请求、Promise 与 async/await 处理异步，以及 JSON 数据格式和常见跨域问题。',
      content: [
        { t: 'h2', v: '前后端分离与 HTTP 通信' },
        { t: 'p', v: '在前后端分离的架构中，前端负责页面展示与交互，后端负责数据和业务逻辑。两者通过 HTTP 协议通信：前端发出请求，后端处理并返回 JSON 数据，前端再把数据渲染到页面上。整个过程中，浏览器与服务器之间传输的都是文本格式的 HTTP 报文。' },
        { t: 'code', lang: 'text', label: '一次前后端交互', v: '浏览器（前端）                      服务器（后端）\n   |                                  |\n   |  GET /api/users HTTP/1.1         |\n   |  Host: api.example.com           |\n   | -------------------------------> |\n   |                                  |  查询数据库\n   |                                  |  组装 JSON\n   |  HTTP/1.1 200 OK                 |\n   |  Content-Type: application/json  |\n   | <------------------------------- |\n   |  [{ "id": 1, "name": "小明" }]    |\n   |                                  |\n   |  JS 解析 JSON -> 渲染到页面       |' },
        { t: 'table', head: ['请求方法', '作用', '常见场景'], rows: [['GET', '获取资源', '查询用户列表、获取文章详情'], ['POST', '提交数据，创建资源', '登录、注册、发布文章'], ['PUT', '更新整个资源', '修改用户全部信息'], ['PATCH', '局部更新资源', '只修改昵称'], ['DELETE', '删除资源', '删除一条记录']] },
        { t: 'h2', v: 'JSON 数据格式' },
        { t: 'p', v: 'JSON 是一种轻量级的数据交换格式，它用键值对表示对象、用方括号表示数组，语法与 JavaScript 对象字面量非常相似，几乎所有编程语言都支持读写 JSON。' },
        { t: 'code', lang: 'js', label: 'JSON 与 JS 对象互转', v: '// 后端返回的 JSON 字符串\nconst text = "{\\"id\\": 1, \\"name\\": \\"小明\\", \\"tags\\": [\\"前端\\", \\"编程\\"]}";\n\n// JSON 字符串转对象\nconst user = JSON.parse(text);\nconsole.log(user.name);       // 小明\nconsole.log(user.tags[0]);    // 前端\n\n// 对象转 JSON 字符串\nconst json = JSON.stringify({ id: 2, name: "小红" });\nconsole.log(json);            // {"id":2,"name":"小红"}\n\n// 注意：JSON 的键必须用双引号，值不能是函数或 undefined' },
        { t: 'h2', v: 'fetch 发起请求' },
        { t: 'p', v: 'fetch 是浏览器原生提供的网络请求 API，它返回一个 Promise 对象。使用 fetch 的基本步骤是：发起请求、拿到响应对象、判断请求是否成功、再把响应体解析成 JSON 或其他格式。' },
        { t: 'code', lang: 'js', label: 'fetch 发送 GET 请求', v: '// 发送 GET 请求\nfetch("https://api.example.com/users")\n    .then(response => {\n        // 注意：即使返回 404，response.ok 为 false 但不会自动 reject\n        if (!response.ok) {\n            throw new Error("请求失败，状态码：" + response.status);\n        }\n        return response.json();   // 解析响应体为 JSON，返回新的 Promise\n    })\n    .then(data => {\n        console.log("获取到的数据：", data);\n    })\n    .catch(error => {\n        console.error("出错了：", error.message);\n    });' },
        { t: 'code', lang: 'js', label: 'fetch 发送 POST 请求', v: 'fetch("https://api.example.com/login", {\n    method: "POST",\n    headers: {\n        "Content-Type": "application/json"\n    },\n    body: JSON.stringify({\n        username: "xiaoming",\n        password: "123456"\n    })\n})\n    .then(res => res.json())\n    .then(data => {\n        if (data.code === 0) {\n            localStorage.setItem("token", data.token);\n            console.log("登录成功");\n        } else {\n            console.log("登录失败：" + data.message);\n        }\n    });' },
        { t: 'h2', v: 'Promise 与 async/await' },
        { t: 'p', v: '异步操作是 JavaScript 的核心难点。Promise 表示一个未来才会完成的操作，它有三种状态：等待中、已完成、已失败。async 和 await 是 Promise 的语法糖，让异步代码写起来像同步代码一样清晰。' },
        { t: 'code', lang: 'js', label: 'async/await 写法', v: '// 用 async 声明异步函数，函数返回值会被包装成 Promise\nasync function loadUsers() {\n    try {\n        const response = await fetch("https://api.example.com/users");\n        if (!response.ok) {\n            throw new Error("状态码 " + response.status);\n        }\n        const data = await response.json();\n        renderUsers(data);\n    } catch (error) {\n        console.error("加载失败：", error.message);\n    } finally {\n        console.log("请求结束，无论成功失败都执行");\n    }\n}\n\n// 并发请求，提高效率\nasync function loadAll() {\n    const [users, articles] = await Promise.all([\n        fetch("/api/users").then(r => r.json()),\n        fetch("/api/articles").then(r => r.json())\n    ]);\n    console.log(users, articles);\n}' },
        { t: 'ul', v: ['await 只能在 async 函数内部使用，它会暂停当前函数的执行，等待 Promise 完成。', 'await 不会阻塞整个线程，页面仍然可以正常响应其他操作。', 'Promise.all 等待所有请求完成，任何一个失败就整体失败；Promise.allSettled 则等待全部完成并返回每个的结果。', '用 try catch 捕获异步操作中的错误，避免出现未处理的异常。'] },
        { t: 'h2', v: '状态码与跨域问题' },
        { t: 'table', head: ['状态码', '含义', '前端处理'], rows: [['200', '请求成功', '正常解析数据'], ['301 / 302', '永久 / 临时重定向', '浏览器自动跳转'], ['304', '资源未修改', '使用本地缓存'], ['400', '请求参数有误', '检查提交的数据格式'], ['401', '未登录或 token 失效', '跳转到登录页'], ['403', '已登录但没有权限', '提示无权限'], ['404', '接口或资源不存在', '检查请求地址'], ['500', '服务器内部错误', '提示稍后重试并上报']] },
        { t: 'p', v: '跨域是指浏览器的同源策略限制：协议、域名、端口三者任一不同就是跨域，此时页面发出的请求会被浏览器拦截。解决方式主要是两种：由后端在响应头中设置允许跨域的来源，或者开发环境用开发服务器的代理转发请求。' },
        { t: 'code', lang: 'text', label: '跨域判断示例', v: '当前页面地址：https://www.example.com/index.html\n\nhttps://www.example.com/api    同源（协议、域名、端口都相同）\nhttp://www.example.com/api     跨域（协议不同）\nhttps://api.example.com/data   跨域（域名不同）\nhttps://www.example.com:8080   跨域（端口不同）\n\n后端解决方案（在响应头中设置）：\n  Access-Control-Allow-Origin: https://www.example.com\n  Access-Control-Allow-Methods: GET, POST, PUT, DELETE\n  Access-Control-Allow-Headers: Content-Type, Authorization' },
        { t: 'h2', v: '前端数据存储' },
        { t: 'ul', v: ['localStorage：持久化存储，关闭浏览器后数据仍在，容量约 5MB，只能存字符串。', 'sessionStorage：会话级存储，关闭标签页后清空，用法与 localStorage 相同。', 'Cookie：由服务器下发，每次请求自动携带，容量仅 4KB 左右，常用于保存登录凭证。', '存对象时要用 JSON.stringify 转成字符串，读取时再用 JSON.parse 转回对象。'] },
        { t: 'code', lang: 'js', label: 'localStorage 基本用法', v: '// 保存字符串\nlocalStorage.setItem("token", "abc123");\n\n// 读取\nconst token = localStorage.getItem("token");\n\n// 保存对象\nlocalStorage.setItem("user", JSON.stringify({ name: "小明", age: 18 }));\nconst user = JSON.parse(localStorage.getItem("user"));\n\n// 删除与清空\nlocalStorage.removeItem("token");\nlocalStorage.clear();' },
        { t: 'tip', v: '<b>小提示：</b>fetch 只有在网络中断或跨域被拦截时才会进入 catch，服务器返回 404 或 500 时 Promise 依然是成功的，所以一定要判断 response.ok 或用状态码区分处理，这是新手最常忽略的坑。另外，密码和敏感数据千万不要存在 localStorage 里。' }
      ],
      quiz: [
        { q: '在 fetch 请求中，服务器返回 404 状态码时，Promise 的状态是？', options: ['自动 reject，进入 catch', '仍然 resolve，需要通过 response.ok 或 status 判断', '程序直接报错停止运行', '自动重试请求'], answer: 1, explain: 'fetch 只在网络错误或跨域失败时 reject，HTTP 错误码仍然会 resolve，必须手动检查 response.ok 或 status。' },
        { q: '要把 JavaScript 对象转换成 JSON 字符串，应该使用哪个方法？', options: ['JSON.parse()', 'JSON.stringify()', 'Object.toString()', 'JSON.toString()'], answer: 1, explain: 'JSON.stringify 把对象序列化为 JSON 字符串，JSON.parse 则是把 JSON 字符串解析为对象。' },
        { q: '下列哪种情况不属于跨域？', options: ['协议不同', '域名不同', '端口不同', '路径不同但协议、域名、端口都相同'], answer: 3, explain: '同源策略只看协议、域名、端口三项，三项都相同就是同源，路径不同不算跨域。' }
      ]
    }
  ]
};
